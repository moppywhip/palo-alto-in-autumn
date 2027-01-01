#pragma once
#include "SceneTypes.hh"
#include <cstring>

// The two edges of each surveyed wire travel through the same grade
// corrections, block cache and LOD selection as its supporting hardware.
// Decode one four-vertex Batch.quad into a centreline for the renderer.
struct Cable {
 static constexpr signed char material=-41; // M.CABLE
 float4 start,end; // xyz in street space, radius and packed RGB respectively
 static Cable read(const Vertex* v,const uint32_t* indices,int left){
  const uint32_t j=indices[0];
  if(left<6||indices[1]!=j+1||indices[2]!=j+2||indices[3]!=j||
     indices[4]!=j+2||indices[5]!=j+3||v[j+1].mat!=material||
     v[j+2].mat!=material||v[j+3].mat!=material)
   throw std::runtime_error("Malformed cable ribbon.");
  auto& first=v[j];
  float3 a=(first.pos()+v[j+3].pos())*.5f;
  float3 b=(v[j+1].pos()+v[j+2].pos())*.5f;
  float radius=length(first.pos()-v[j+3].pos())*.5f;
  unsigned rgb=(first.red<<16)|(first.green<<8)|first.blue;
  return {{a.x,a.y,a.z,radius},{b.x,b.y,b.z,float(rgb)}};
 }
 // Opaque indices stay first for the visibility and shadow passes.
 // Glass still follows them contiguously, even in a block with all
 // three kinds of surface. The cable pass draws its own triangles.
 static void split(const Vertex* p,const uint32_t* src,uint32_t* out,uint32_t& count,
                   uint32_t& panes,vector<Cable>& cables){
  uint32_t head=0,tail=count;
  for(uint32_t j=0;j<count;j+=3){
   auto m=p[src[j]].mat;
   if(m==material){
    cables.push_back(read(p,src+j,count-j));
    j+=3;
   }else if(m==78){
    tail-=3;memcpy(out+tail,src+j,12);
   }else{
    memcpy(out+head,src+j,12);head+=3;
   }
  }
  panes=count-tail;
  if(panes&&head<tail)memmove(out+head,out+tail,panes*sizeof(uint32_t));
  count=head;
 }
};
static_assert(sizeof(Cable)==2*sizeof(float4));
