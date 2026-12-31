#pragma once
#include <compression.h>
#include <cstring>
#include "MeshPlanes.hh"

// Immutable, lossless output from the scene compiler. Store geometry
// before Metal buffer construction so a build can run without a GPU.
// The live scene compiler remains available at every unlisted location.
struct MeshArchive {
 enum Family:uint32_t {Plant=1,Actor=2,Tree=3,Block=4,Survey=5};
 static constexpr uint32_t format=0x32474150; // PAG2
 static constexpr uint32_t legacy=0x31474150; // PAG1
 bool planar=false;
 struct Header {uint32_t magic,entries;uint8_t key[32];};
 struct Item {
  uint32_t family,key,lod,n,m,extra;
  uint64_t offset,size;
  size_t words()const{return size_t(n)*7+m+extra;}
  bool valid()const{
   if(family==Survey)return !key&&!lod&&!n&&!m&&extra>=2&&extra<12000000;
   if(family==Block&&(extra%9||lod>=3))return false;
   if(family==Tree&&(extra%7||lod>=3))return false;
   if((family==Plant||family==Actor)&&extra)return false;
   return family>=Plant&&family<=Survey&&key<100000&&lod<5&&n<16000000&&
          m<64000000&&m%3==0&&extra<12000000&&(n>0||!m);
  }
  uint64_t index()const{return (uint64_t(family)<<40)|(uint64_t(key)<<8)|lod;}
 };
 struct Record {
  Item item={};
  // 5 position/UV channels, RGBA, packed normals and material, indices.
  vector<uint32_t> data;
  const uint32_t* channel(int k)const{return data.data()+size_t(k)*item.n;}
  const uint32_t* indices()const{return channel(7);}
  const float* extras()const{return item.extra?reinterpret_cast<const float*>(indices()+item.m):nullptr;}
 };
 NSData* file=nil;
 std::unordered_map<uint64_t,Item> directory;
 bool active()const{return file!=nil&&!directory.empty();}
 void open(NSString* root){
  NSData* key=[NSData dataWithContentsOfFile:path(root,@"mesh-key")];
  if(key.length!=32)return;
  NSData* bytes=[NSData dataWithContentsOfFile:path(root,@"streets.pack") options:NSDataReadingMappedIfSafe error:nil];
  if(bytes.length<sizeof(Header))return;
  Header h;memcpy(&h,bytes.bytes,sizeof(h));
  if((h.magic!=format&&h.magic!=legacy)||memcmp(h.key,key.bytes,32))return;
  const auto end=bytes.length;
  if(!h.entries||h.entries>60000||sizeof(Header)+h.entries*sizeof(Item)>end)return;
  uint64_t low=sizeof(Header)+h.entries*sizeof(Item);
  const auto src=(const uint8_t*)bytes.bytes+sizeof(Header);
  std::unordered_map<uint64_t,Item> entries;
  for(unsigned i=0;i<h.entries;i++){
   Item a;memcpy(&a,src+i*sizeof(Item),sizeof(a));
   if(!a.valid()||a.offset<low||a.offset>end||a.size>end-a.offset||(!a.size)!=(!a.words())||a.size>a.words()*4+4096)return;
   if(!entries.emplace(a.index(),a).second)return;
   low=a.offset+a.size;
  }
  if(low!=end)return;
  planar=h.magic==format;
  file=bytes;directory=std::move(entries);
 }
 NSString* survey()const{
  Record r;
  if(!read(Survey,0,0,r)||r.item.n||r.item.m||r.item.extra<2)return nil;
  size_t n=r.data.front();
  if(n==0||n>(r.item.extra-1)*4)return nil;
  return [[NSString alloc]initWithBytes:r.data.data()+1 length:n encoding:NSUTF8StringEncoding];
 }
 bool read(Family family,uint32_t key,uint32_t lod,Record& out)const{
  Item which={family,key,lod};
  auto it=directory.find(which.index());
  if(it==directory.end())return false;
  const auto entry=it->second;
  Record r;r.item=entry;
  const auto words=entry.words();
  if(words){
   const auto in=(const uint8_t*)file.bytes+entry.offset;
   vector<uint8_t> raw(words*4);
   if(compression_decode_buffer(raw.data(),raw.size(),in,entry.size,nullptr,COMPRESSION_LZFSE)!=raw.size())return false;
   r.data.resize(words);
   const uint8_t* p=raw.data();
   using namespace MeshPlanes;
   const auto n=entry.n,m=entry.m;
   auto v=r.data.data();
   if(planar){
    for(int k=0;k<5;k++)decode(v+n*k,p+4*n*k,n);
    for(int k=5;k<7;k++)decode<1,Mode::Bytes>(v+n*k,p+4*n*k,n);
    decode(v+7*n,p+28*n,m);
   }else{
    for(int k=0;k<5;k++)decode<1,Mode::Delta>(v+n*k,p+4*n*k,n);
    memcpy(v+5*n,p+20*n,8*n);
    decode<1,Mode::Delta>(v+7*n,p+28*n,m);
   }
   if(entry.extra){
    const auto tail=p+28*n+4*m;
    auto dest=v+7*n+m;
    if(planar&&entry.family==Block)decodeRows<9,Mode::Bytes>(dest,tail,entry.extra/9);
    else memcpy(dest,tail,4*entry.extra);
   }
   for(size_t j=0;j<entry.m;j++)if(r.indices()[j]>=entry.n)return false;
  }
  out=std::move(r);
  return true;
 }
};
