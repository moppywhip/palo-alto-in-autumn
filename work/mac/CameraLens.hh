#pragma once
#include "Support.hh"
// The scene has already been resolved at this point. Disable depth of
// field on foot and keep both sharp history surfaces intact for the next
// frame. Only the viewfinder and the actual photograph use this pass.
struct CameraLens {
 int aperture=0;
 bool held=false,request=false,first=true;
 float2 point={.5f,.5f};
 Compute meter,split,gather,finish;
 Buffer setting;
 Texture circles,behind,ahead;
 void setup(GPU dev,id<MTLLibrary> lib){
  meter=program(dev,lib,@"meterFocus");
  split=program(dev,lib,@"lensCircles");
  gather=program(dev,lib,@"lensGather");
  finish=program(dev,lib,@"lensResolve");
  setting=buffer(dev,sizeof(float4),@"Lens distance and aperture");
 }
 void automatic(){
  point={.5f,.5f};held=false;request=false;first=true;
 }
 void select(int index){
  aperture=std::clamp(index,0,2);
  if(!aperture)automatic();
 }
 void lock(float2 pos){
  if(!aperture)select(1);
  point=pos;held=true;request=true;
 }
 void stop(){
  select(0);
  circles=behind=ahead=nil;
 }
 // Project the centre of the player's animated head at eye height.
 // The same depth samples as a manual click then pick the visible
 // surface. An off-screen face leaves focus on the middle of the frame.
 static float3 portrait(const City& city,const Frame& f){
  if(city.atTable()&&city.third)for(const auto& a:city.traffic){
   if(a.kind!=5||a.key!=64||a.data[1]<.52f)continue;
   auto head=city.joints.data()+int(a.data[3])*4+12;
   auto row=[&](int j){return a.scale*(head[j]*.024f+head[j+1]*1.590f+head[j+3]);};
   float x=row(0),z=row(8),u=cosf(a.angle),v=sinf(a.angle);
   auto q=f.clip*float4{a.x+u*x-v*z,a.y+row(4),a.z+v*x+u*z,1};
   if(q.w>.24f&&fabsf(q.x)<q.w*.98f&&fabsf(q.y)<q.w*.98f)
    return {.5f+.5f*q.x/q.w,.5f-.5f*q.y/q.w,q.w};
  }
  return {.5f,.5f,0};
 }
 void develop(Coder e,Texture scene,Texture output){
  const int w=(int)scene.width,h=(int)scene.height;
  const int x=(w+1)/2,y=(h+1)/2;
  if(!circles||circles.width!=x||circles.height!=y){
   auto d=scene.device;
   circles=texture(d,@"Lens radii",x,y);
   behind=texture(d,@"Background",x,y);
   ahead=texture(d,@"Near occluders",x,y);
  }
  float4 control={point.x,point.y,aperture==1?5.6f:1.8f,held?(request?2.f:3.f):first?1.f:0.f};
  request=first=false;
  [e setBytes:&control length:sizeof(control) atIndex:1];
  [e setBuffer:setting offset:0 atIndex:2];
  [e setTexture:scene atIndex:0];
  dispatch(e,meter,1,1);
  [e setTexture:circles atIndex:1];
  dispatch(e,split,x,y);
  [e setTexture:circles atIndex:0];
  [e setTexture:behind atIndex:1];
  [e setTexture:ahead atIndex:2];
  dispatch(e,gather,x,y);
  [e setTexture:scene atIndex:0];
  [e setTexture:output atIndex:3];
  dispatch(e,finish,w,h);
 }
};
