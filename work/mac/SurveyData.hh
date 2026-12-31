#pragma once
#include "CampusWalk.hh"
#include "MeshPlanes.hh"
#include <cstring>

// The offline tools and Metal load the same files. Share range checks,
// material numbering and mesh strides at the point of decoding.
struct SurveyCursor {
 const unsigned char *begin=nullptr,*end=nullptr;
 SurveyCursor()=default;
 SurveyCursor(const unsigned char* p,size_t size):begin(p),end(p+size){}
 explicit SurveyCursor(NSData* data):SurveyCursor((const unsigned char*)data.bytes,data.length){}
 const unsigned char* take(size_t n){
  if(n>size_t(end-begin))fail(@"Incomplete Stanford survey");
  auto at=begin;begin+=n;return at;
 }
 template<class T>T read(){T value;memcpy(&value,take(sizeof(value)),sizeof(value));return value;}
 void finish()const{if(begin!=end)fail(@"Unexpected bytes after survey");}
};

struct CampusData {
 struct Picture {int group,layer;const unsigned char* bytes;size_t length;};
 struct Tile {
  uint32_t n,m;
  float3 lo,hi;
  const unsigned char *vertices,*indices;
  void validate(const Vertex* v,const uint32_t* index,uint32_t lines)const{
   for(uint32_t j=0;j<m;j++)if(index[j]>=n)fail(@"Campus index is out of bounds");
   for(uint32_t j=0;j<n;j++)
    if(unsigned((v[j].mat+64)*256+v[j].ao)>=lines)fail(@"Unknown Stanford material");
  }
 };
 SurveyCursor src;
 bool planar=false;
 vector<uint32_t> scratch;
 uint32_t count,lines;
 array<uint32_t,4> lengths;
 const unsigned char* materials;
 vector<Picture> pictures;
 static_assert(sizeof(CampusWalk::Surface)==32);
 explicit CampusData(NSData* data):src(data){
  const auto* tag=src.take(8);
  planar=!memcmp(tag,"OVAL0003",8);
  const bool aligned=planar||!memcmp(tag,"OVAL0002",8);
  if(!aligned&&memcmp(tag,"OVAL0001",8))fail(@"Unknown campus file");
  count=src.read<uint32_t>();auto width=src.read<uint32_t>();lines=src.read<uint32_t>();
  if(count>16000||!width||!lines||lines>16384)fail(@"Invalid campus index");
  lengths=src.read<array<uint32_t,4>>();
  materials=src.take(lines*sizeof(CampusWalk::Surface));
  for(int bank=0;bank<4;bank++){
   if(lengths[bank]>2048)fail(@"Too many textures in campus file");
   for(uint32_t layer=0;layer<lengths[bank];layer++){
    auto size=src.read<uint32_t>();
    pictures.push_back({bank,int(layer),src.take(size),size});
   }
  }
  // Version 2 and later round the image section up to a 32-bit boundary.
  if(aligned)src.take(-size_t(src.begin-(const unsigned char*)data.bytes)&3u);
 }
 // Metal immediately copies each tile and reuses the scratch buffer.
 // CPU floor queries retain pointers across tiles, so their owner keeps
 // decoded rows alive. Aligned classic surveys borrow mapped bytes.
 Tile tile(CampusWalk* owner=nullptr){
  src.read<int32_t>(); // survey cell
  auto n=src.read<uint32_t>(),m=src.read<uint32_t>();
  if(!n||!m||m%3||n>8000000||m>24000000)fail(@"Invalid campus tile dimensions");
  auto s=src.read<array<float,6>>();
  auto vertices=src.take(n*sizeof(Vertex));
  auto indices=src.take(m*4);
  if(planar||uintptr_t(vertices)%alignof(Vertex)){
   auto& rows=owner?owner->surveyTiles.emplace_back():scratch;
   rows.resize(7*n+m);
   if(planar){
    MeshPlanes::decodeRows<7>(rows.data(),vertices,n);
    MeshPlanes::decode(rows.data()+7*n,indices,m);
   }else memcpy(rows.data(),vertices,rows.size()*4);
   vertices=reinterpret_cast<const uint8_t*>(rows.data());
   indices=vertices+n*sizeof(Vertex);
  }
  return {n,m,{s[0],s[1],s[2]},{s[3],s[4],s[5]},vertices,indices};
 }
};
