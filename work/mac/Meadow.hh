#pragma once
// A moving 32 m square seed bed sampled in world coordinates at 32 texels/m.
// Recompute on whole-metre boundaries only. Path triangles mask the lawn
// below them, so clumps also respect the surveyed corners and garden walks.
struct Meadow {
 static constexpr int pitch=32,span=32,size=span*pitch;
 struct Tile{int x,z,u,v;};
 Buffer sites[3],map[3];
 Pipeline render;
 vector<uint8_t> dirt;
 vector<int2> seeds;
 int originX=9999,originZ=9999;
 unsigned generation=0,version[3]={};
 bool dirty=true;
 size_t tufts=0;
 void setup(GPU dev,id<MTLLibrary> library){
  render=pipeline(dev,library,@"grassVertex",@"grassShade",false);
  for(int i=0;i<3;i++){
   sites[i]=buffer(dev,span*span*sizeof(Tile),@"Lawn tiles");
   map[i]=buffer(dev,size*size,@"Lawn and paving");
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
 void refresh(const vector<Geom>& blocks,float3 eye){
  int x=int(floorf(eye.x))-span/2,z=int(floorf(eye.z))-span/2;
  if(!dirty&&abs(x-originX)<3&&abs(z-originZ)<3)return;
  dirty=false;originX=x;originZ=z;
  memset(dirt.data(),0,dirt.size());
  for(const auto& g:blocks){
   if(fabsf(g->center.x-eye.x)>g->radius+span||fabsf(g->center.z-eye.z)>g->radius+span)continue;
   for(auto& patch:g->meadow)raster(patch);
  }
  seeds.clear();
  for(int v=0;v<span;v++)for(int u=0;u<span;u++){
   int total=0;
   for(int y=0;y<pitch;y+=2){
    const uint8_t *src=dirt.data()+size*(pitch*v+y)+pitch*u;
    for(int t=0;t<pitch;t+=2)total+=int(src[t]>0&&src[t]<5);
   }
   if(total>=2)seeds.push_back(int2{u,v});
  }
  generation++;
 }
 size_t paint(Encoder e,int slot,const Frame& f,const Frustum& frustum){
  tufts=0;
  if(seeds.empty())return 0;
  if(version[slot]!=generation){
   memcpy(map[slot].contents,dirt.data(),dirt.size());
   version[slot]=generation;
  }
  Tile* t=(Tile*)sites[slot].contents;
  int cursor=0,calls=0;
  // Use nested prefixes of the same pseudorandom sequence. Additional
  // shoots start below the surface and ease out over a few metres.
  for(int level=0;level<3;level++){
   int first=cursor;
   for(auto seed:seeds){
    int x=originX+seed.x,z=originZ+seed.y;
    float3 center={float(x)+.5f,.143f,float(z)+.5f};
    auto d=center-f.eyeTime.xyz;
    float dd=simd_length_squared(d);
    if(dd>13.4f*13.4f||!frustum.sees(center,.791f))continue;
    int lod=dd<5.74f*5.74f?0:dd<9.05f*9.05f?1:2;
    if(lod!=level)continue;
    t[cursor++]={x,z,seed.x*pitch,seed.y*pitch};
   }
   if(first==cursor)continue;
   int stalks=level==0?1816:level==1?354:108;
   int corners=level==0?27:9;
   [e setRenderPipelineState:render];
   [e setVertexBuffer:sites[slot] offset:sizeof(Tile)*first atIndex:0];
   [e setVertexBuffer:map[slot] offset:0 atIndex:5];
   [e setVertexBytes:&level length:sizeof(level) atIndex:6];
   [e drawPrimitives:MTLPrimitiveTypeTriangle vertexStart:0 vertexCount:stalks*corners instanceCount:cursor-first];
   calls++;tufts+=size_t(stalks)*(cursor-first)*corners/9;
  }
  return calls;
 }
};
