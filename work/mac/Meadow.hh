#pragma once
#include "CampusField.hh"
// A moving 32 m square seed bed sampled in world coordinates at 32 texels/m.
// Recompute in four-metre steps. Path triangles mask the lawn
// below them, so clumps also respect the surveyed corners and garden walks.
struct Meadow {
 static constexpr int pitch=32,span=32,size=span*pitch;
 struct Tile{int x,z,u,v;};
 struct Seed{int2 tile;float y,r;};
 static_assert(CampusField::pitch*2==pitch&&CampusField::span==span);
 Buffer sites[3],map[3],soil[3];
 CampusField field;
 Texture shelter[3];
 Pipeline render;
 vector<uint8_t> dirt;
 vector<Seed> seeds;
 int originX=9999,originZ=9999;
 unsigned generation=0,version[3]={};
 bool dirty=true;
 size_t tufts=0;
 void setup(GPU dev,id<MTLLibrary> library){
  render=pipeline(dev,library,@"grassVertex",@"grassShade",false);
  for(int i=0;i<3;i++){
   sites[i]=buffer(dev,span*span*sizeof(Tile),@"Lawn tiles");
   map[i]=buffer(dev,size*size,@"Lawn and paving");
   soil[i]=buffer(dev,CampusField::size*CampusField::size*sizeof(uint32_t),@"Campus lawn planes");
   auto desc=[MTLTextureDescriptor texture2DDescriptorWithPixelFormat:MTLPixelFormatRG8Unorm
       width:CampusField::size height:CampusField::size mipmapped:false];
   desc.storageMode=Shared;desc.usage=MTLTextureUsageShaderRead;
   shelter[i]=[dev newTextureWithDescriptor:desc];
   shelter[i].label=@"Oak canopy and trunk contact";
  }
  dirt.resize(size*size);
 }
 void raster(const MeadowPatch& patch){
  if(patch.right<originX||patch.left>=originX+span||patch.bottom<originZ||patch.top>=originZ+span)return;
  float2 offset={float(originX),float(originZ)};
  float2 a=(patch.a-offset)*float(pitch)-.5f;
  float2 b=(patch.b-offset)*float(pitch)-.5f;
  float2 c=(patch.c-offset)*float(pitch)-.5f;
  if(a.y>b.y)std::swap(a,b);
  if(b.y>c.y)std::swap(b,c);
  if(a.y>b.y)std::swap(a,b);
  if(c.y-a.y<.00001f)return;
  auto drawHalf=[&](float2 u,float2 v){
   int z0=std::max(0,int(ceilf(u.y))),z1=std::min(size,int(ceilf(v.y)));
   if(z0>=z1||v.y-u.y<.00001f)return;
   float dx=(c.x-a.x)/(c.y-a.y),step=(v.x-u.x)/(v.y-u.y);
   for(int z=z0;z<z1;z++){
    float x=a.x+dx*(float(z)-a.y),X=u.x+step*(float(z)-u.y);
    int left=std::max(0,int(ceilf(std::min(x,X)))),right=std::min(size,int(ceilf(std::max(x,X))));
    if(right<=left)continue;
    uint8_t* row=dirt.data()+z*size;
    if(patch.type==255)memset(row+left,255,right-left);
    else for(int i=left;i<right;i++)row[i]=std::max(row[i],patch.type);
   }
  };
  drawHalf(a,b);drawHalf(b,c);
 }
 void refresh(const vector<Geom>& blocks,float3 eye,CampusWalk* campus=nullptr){
  int x=int(roundf(eye.x*.25f))*4-span/2,z=int(roundf(eye.z*.25f))*4-span/2;
  // A slow orbit across the same grid line must not keep rebuilding
  // the ground. The 13.46 m outer fade stays inside the window.
  if(!dirty&&fabsf(eye.x-originX-span/2)<=2.36f&&fabsf(eye.z-originZ-span/2)<=2.36f)return;
  dirty=false;originX=x;originZ=z;
  memset(dirt.data(),0,dirt.size());
  for(const auto& g:blocks){
   if(fabsf(g->center.x-eye.x)>g->radius+span||fabsf(g->center.z-eye.z)>g->radius+span)continue;
   for(auto& patch:g->meadow)raster(patch);
  }
  field.rebuild(campus,x,z);
  seeds.clear();
  for(int v=0;v<span;v++)for(int u=0;u<span;u++){
   int total=0;
   float lo=1000,hi=-1000;
   for(int y=0;y<pitch;y+=2){
    const uint8_t *src=dirt.data()+size*(pitch*v+y)+pitch*u;
    if(!field.live){
     for(int t=0;t<pitch;t+=2)total+=int(src[t]>0&&src[t]<5);
     continue;
    }
    const uint32_t *camp=field.cover.data()+CampusField::size*((pitch*v+y)/2)+pitch*u/2;
    for(int t=0;t<pitch;t+=2){
     float h=.124f;
     if(!src[t]){
      const auto plane=camp[t/2],k=CampusField::kind(plane);
      if(k!=CampusField::lawn&&k!=CampusField::rough)continue;
      h=CampusField::height(plane);
     }else if(src[t]>=5)continue;
     total++;
     lo=std::min(lo,h);hi=std::max(hi,h);
    }
   }
   if(total<2)continue;
   if(!field.live)lo=hi=.103f;
   seeds.push_back({int2{u,v},.5f*(lo+hi)+.04f,.791f+(hi-lo)*.5f});
  }
  generation++;
 }
 void publish(int slot){
  if(version[slot]==generation)return;
  memcpy(map[slot].contents,dirt.data(),dirt.size());
  if(field.live){
   constexpr auto n=CampusField::size;
   memcpy(soil[slot].contents,field.cover.data(),n*n*sizeof(uint32_t));
   [shelter[slot] replaceRegion:MTLRegionMake2D(0,0,n,n) mipmapLevel:0
              withBytes:field.shade.data() bytesPerRow:n*sizeof(CampusField::Shelter)];
  }
  version[slot]=generation;
 }
 void bind(Encoder e,int slot,bool enabled){
  float2 corner=enabled&&field.live?float2{float(originX),float(originZ)}:float2{1.e5f,1.e5f};
  [e setFragmentTexture:shelter[slot] atIndex:9];
  [e setFragmentBytes:&corner length:sizeof(corner) atIndex:6];
 }
 size_t paint(Encoder e,int slot,const Frame& f,const Frustum& frustum){
  tufts=0;
  if(seeds.empty())return 0;
  Tile* t=(Tile*)sites[slot].contents;
  int cursor=0,calls=0;
  // Use nested prefixes of the same pseudorandom sequence. Additional
  // shoots start below the surface and ease out over a few metres.
  for(int level=0;level<3;level++){
   int first=cursor;
   for(auto seed:seeds){
    int x=originX+seed.tile.x,z=originZ+seed.tile.y;
    float3 center={float(x)+.5f,seed.y,float(z)+.5f};
    auto d=center-f.eyeTime.xyz;
    float dd=simd_length_squared(d);
    if(dd>13.4f*13.4f||!frustum.sees(center,seed.r))continue;
    int lod=dd<5.74f*5.74f?0:dd<9.05f*9.05f?1:2;
    if(lod!=level)continue;
    // The soil map is needed only over the Stanford survey. The
    // upper bit is outside the 1024 by 1024 city mask.
    t[cursor++]={x,z,seed.tile.x*pitch+(field.live?1024:0),seed.tile.y*pitch};
   }
   if(first==cursor)continue;
   // Ultra keeps the same seeds at each range but draws one triangle
   // per blade. Cinema bends the near blades at their midpoint.
   bool simple=f.film.w<2.5f;
   int shape=simple?1:level;
   int stalks=level==0?(simple?781:1816):level==1?354:108;
   int corners=shape==0?27:9;
   [e setRenderPipelineState:render];
   [e setVertexBuffer:sites[slot] offset:sizeof(Tile)*first atIndex:0];
   [e setVertexBuffer:map[slot] offset:0 atIndex:5];
   [e setVertexBytes:&shape length:sizeof(shape) atIndex:6];
   [e setVertexBuffer:soil[slot] offset:0 atIndex:7];
   [e setVertexTexture:shelter[slot] atIndex:0];
   [e drawPrimitives:MTLPrimitiveTypeTriangle vertexStart:0 vertexCount:stalks*corners instanceCount:cursor-first];
   calls++;tufts+=size_t(stalks)*(cursor-first)*corners/9;
  }
  return calls;
 }
};
