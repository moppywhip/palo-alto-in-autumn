#pragma once
#include <compression.h>
#include <cstring>

// Immutable, lossless output from the scene compiler. Store geometry
// before Metal buffer construction so a build can run without a GPU.
// The live scene compiler remains available at every unlisted location.
struct MeshArchive {
 enum Family:uint32_t {Plant=1,Actor=2,Tree=3,Block=4,Survey=5};
 static constexpr uint32_t format=0x31474150; // PAG1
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
  if(h.magic!=format||memcmp(h.key,key.bytes,32))return;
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
  file=bytes;directory=std::move(entries);
 }
 NSString* survey()const{
  Record r;
  if(!read(Survey,0,0,r)||r.item.n||r.item.m||r.item.extra<2)return nil;
  size_t n=r.data.front();
  if(n==0||n>(r.item.extra-1)*4)return nil;
  return [[NSString alloc]initWithBytes:r.data.data()+1 length:n encoding:NSUTF8StringEncoding];
 }
 // Float and colour words are grouped by component for compression.
 // A short signed difference represents most consecutive index pairs.
 static void decodePlane(uint32_t* data,const uint8_t*& src,size_t n){
  uint32_t prev=0;
  for(size_t j=0;j<n;j++){
   uint32_t w=uint32_t(src[j])|uint32_t(src[n+j])<<8|uint32_t(src[2*n+j])<<16|uint32_t(src[3*n+j])<<24;
   data[j]=prev+=w;
  }
  src+=4*n;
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
   if(entry.n){
    for(int i=0;i<5;i++)decodePlane(r.data.data()+entry.n*i,p,entry.n);
    memcpy(r.data.data()+5*entry.n,p,8*entry.n);p+=8*entry.n;
   }
   decodePlane(r.data.data()+7*entry.n,p,entry.m);
   if(entry.extra)memcpy(r.data.data()+7*entry.n+entry.m,p,4*entry.extra);
   for(size_t j=0;j<entry.m;j++)if(r.indices()[j]>=entry.n)return false;
  }
  out=std::move(r);
  return true;
 }
};
