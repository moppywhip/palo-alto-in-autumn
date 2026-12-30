#pragma once
#include "Support.hh"
#include "CampusField.hh"

// Small patches stay in memory as the player walks through them. A
// seed belongs to a tree, so neither the camera nor a neighbouring tile
// can move a pile. See src/leaf.js for the leaf atlas and fold layout.
struct CampusLitter {
 using Ground=CampusField;
 struct Random {
  uint32_t state;
  uint32_t bits(){
   state^=state<<13;state^=state>>17;state^=state<<5;
   return state;
  }
  float operator()(){return (bits()>>8)*(1.f/16777216);}
  float range(float a,float b){return a+(b-a)*(*this)();}
 };
 struct Leaf {uint32_t image;float wide,length;uint32_t ink;};
 static Leaf species(uint32_t family,Random& r){
  // Plane, valley oak, pistache, golden fan, liquidambar, elm, plum,
  // coast live oak, eucalyptus and shed conifer sprays respectively.
  uint32_t m=r.bits()%3;
  switch(family){
   case 1:return {m==0?0u:m==1?2u:3u,1.f,.162f,0xc7812e};
   case 2:return {m==0?12u:m==1?13u:22u,.66f,.108f,0xb07839};
   case 3:return {m==0?19u:m==1?18u:20u,.51f,.074f,0xc34e21};
   case 4:return {26+m,1.061f,.096f,0xe4b331};
   case 5:return {29+m,1.041f,.138f,0xb64a24};
   case 6:return {m==1?14u:21u,.61f,.079f,0xd69832};
   case 7:return {m==1?14u:19u,.55f,.084f,0x943932};
   case 8:return {m==0?18u:m==1?19u:21u,.548f,.069f,0x926134};
   case 9:return {34+m%2,.249f,.162f,0x95713a};
   default:return {47+m%2,.48f,.103f,0x815930};
  }
 }
 struct Patch {
  vector<Vertex> v;
  vector<uint32_t> ix;
  LeafPatch leaves;
  void add(float3 p,float2 slope,Leaf a,Random& r){
   float t=r()*6.28318531f,c=cosf(t),s=sinf(t);
   float size=a.length*r.range(.76f,1.37f),width=size*a.wide*r.range(.827f,1.082f);
   float rise=r.range(.019f,.188f),curl=r.range(.031f,.194f),ridge=r.range(-.067f,.067f);
   float shade=r.range(.743f,1.087f);
   auto color=[&](uint32_t shift){
    return uint8_t(std::min(255.f,((a.ink>>shift)&255)*shade*r.range(.91f,1.081f)));
   };
   Vertex leaf={};
   leaf.red=color(16);leaf.green=color(8);leaf.blue=color(0);
   leaf.mat=a.image>=26?99:99+a.image;
   float bank=a.image<26?0.f:float((a.image-25)*2);
   float band=-2.f*(leaves.centers.size()+1);
   for(int j=-1;j<2;j++)for(int k=-1;k<2;k++){
    float u=k*width*.5f,w=j*size*.5f;
    float2 off={c*u-s*w,s*u+c*w};
    float h=curl*k*k+rise*j*j+ridge*j*k;
    uint32_t q=uint32_t(v.size());
    leaf.x=p.x+off.x;leaf.y=p.y+h*size+dot(slope,off);leaf.z=p.z+off.y;
    leaf.u=bank+.5f+.5f*k;leaf.v=band+.5f+.5f*j;
    leaf.ao=uint8_t(std::min(255.f,(.817f+h)*194.f));
    const float dx=-2.f*curl*k-ridge*j,dz=-2.f*rise*j-ridge*k;
    auto n=normalize(float3{c*dx-s*dz-slope.x,1.f,s*dx+c*dz-slope.y})*126.f;
    leaf.nx=roundf(n.x);leaf.ny=roundf(n.y);leaf.nz=roundf(n.z);
    v.push_back(leaf);
    if(j>-1&&k>-1)ix.insert(ix.end(),{q-4,q-3,q,q-4,q,q-1});
   }
   leaves.centers.push_back(float4{p.x,p.y,p.z,(size+width)*.5f});
   leaves.lo=simd_min(leaves.lo,p.xz);leaves.hi=simd_max(leaves.hi,p.xz);
  }
  void scatter(const Ground& field,float2 corner){
   float2 center=corner+2.f;
   for(auto& tree:field.trees){
    const auto& t=tree.stem;
    if(!t.family)continue;
    float radius=std::clamp(t.crown,1.935f,8.2f);
    float2 delta=t.origin.xz-center;
    if(dot(delta,delta)>sq(radius+5.52f))continue;
    // Replay the same small drifts in neighbouring tiles. Per-leaf
    // randomness uses a separate stream so rejection can't perturb it.
    Random wind={(tree.id+17u)*2654435761u};
    const int piles=int((t.family>=8?1.89f:2.48f)*radius*radius+17);
    for(int i=0;i<piles;i++){
     float a=wind()*6.28318531f;
     float reach=radius*sqrtf(wind());
     float2 middle=t.origin.xz+float2{cosf(a),sinf(a)}*reach+float2{.981f,.283f};
     int count=1+(wind.bits()%6);
     auto seed=wind.bits();
     if(simd_any(simd_abs(middle-center)>3.12f))continue;
     for(int j=0;j<count;j++){
      Random r={seed+uint32_t(j)*0x9e3779b1u};
      float u=r.range(-.796f,.796f),w=r.range(-.332f,.332f);
      float2 p=middle+float2{u-w*.374f,w+u*.374f};
      if(simd_any(p<corner)||simd_any(p>=corner+4.f))continue;
      if(length_squared(p-t.origin.xz)<sq(t.r+.054f))continue;
      const uint32_t plane=field.sample(p),use=Ground::kind(plane);
      if(use<Ground::lawn||use>Ground::street)continue;
      float h=Ground::surface(plane,p);
      if(fabsf(h-t.origin.y)>.827f)continue;
      // Walks are swept more frequently. Leaves collect in the lip
      // of the gutter, with only a few blown across the driving lane.
      float chance=use==Ground::lawn?.636f:use==Ground::rough?.951f:use==Ground::dirt?.724f:.329f;
      if(use==Ground::street){
       chance=.023f;
       // Keep probes inside this four-metre tile. Otherwise a tile
       // first seen at the outer edge sees a phantom curb wherever
       // the moving soil map ran out of samples.
       for(float2 side:{float2{.49f,0},float2{-.49f,0},float2{0,.49f},float2{0,-.49f}}){
        float2 probe=simd_clamp(p+side,corner+.01f,corner+3.99f);
        if(Ground::kind(field.sample(probe))!=use)chance=.381f;
       }
      }
      if(r()>chance)continue;
      float lift=use==Ground::lawn?.016f:use==Ground::rough?.011f:.003f;
      float2 slope=Ground::tilt(plane);
      if(length_squared(slope)>.134f)continue;
      Leaf leaf=species(t.family,r);
      add({p.x,h+lift+r()*.005f,p.y},slope,leaf,r);
     }
    }
   }
  }
  Geom make(GPU dev){
   if(v.empty())return {};
   auto g=make_shared<Mesh>();
   g->v=[dev newBufferWithBytes:v.data() length:v.size()*sizeof(Vertex) options:MTLResourceStorageModeShared];
   g->i=[dev newBufferWithBytes:ix.data() length:ix.size()*sizeof(uint32_t) options:MTLResourceStorageModeShared];
   if(!g->v||!g->i)fail(@"Insufficient memory for fallen leaves");
   g->num=uint32_t(v.size());g->count=uint32_t(ix.size());
   leaves.indices=g->count;leaves.campus=true;
   float3 low=leaves.centers[0].xyz,high=low;
   for(auto q:leaves.centers){low=simd_min(low,q.xyz);high=simd_max(high,q.xyz);}
   // Allow room for a shoe or wheel to throw a leaf beyond the patch.
   g->radius=.5f*length(high-low)+2.31f;
   g->center=.5f*(low+high);g->litter=std::move(leaves);
   return g;
  }
 };
 struct Tile {unsigned active;Geom mesh;};
 std::unordered_map<int,Tile> tiles;
 unsigned version=0;
 vector<Geom> nearby;
 void append(GPU dev,vector<Geom>& blocks,const Ground& field,unsigned generation){
  if(version!=generation){
   version=generation;nearby.clear();
   if(field.live)for(int z=field.z0;z<field.z0+Ground::span;z+=4)for(int x=field.x0;x<field.x0+Ground::span;x+=4){
    int key=CampusWalk::key(x/4,z/4);
    auto [it,newTile]=tiles.try_emplace(key);
    Tile& t=it->second;
    if(newTile){
     Patch patch;
     patch.scatter(field,{float(x),float(z)});
     t.mesh=patch.make(dev);
    }
    if(t.mesh)nearby.push_back(t.mesh);
    t.active=generation;
   }
   std::erase_if(tiles,[=](auto& t){return t.second.active!=generation;});
  }
  blocks.insert(blocks.end(),nearby.begin(),nearby.end());
 }
};
