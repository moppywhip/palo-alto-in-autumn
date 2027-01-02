#pragma once
#include "Support.hh"

// Bound each little volume in the current camera and composite into HDR.
// In particular there is no full-screen pass on an empty street.
struct Steam {
 vector<float4> rest;
 void load(NSString* base){
  NSData* data=[NSData dataWithContentsOfFile:path(base,@"hot.bin")];
  if(data.length%sizeof(float4)||data.length<3*sizeof(float4))
   fail(@"Missing hot drink positions. Rebuild the scene.");
  rest.resize(data.length/sizeof(float4));
  memcpy(rest.data(),data.bytes,data.length);
  for(auto p:rest)if(!std::isfinite(p.x+p.y+p.z+p.w)||p.w<=0||p.w>2)
   fail(@"Invalid hot drink position.");
 }
 static float3 joint(const float* j,float3 v){
  return {j[0]*v.x+j[1]*v.y+j[2]*v.z+j[3],j[4]*v.x+j[5]*v.y+j[6]*v.z+j[7],j[8]*v.x+j[9]*v.y+j[10]*v.z+j[11]};
 }
 static float3 place(const Actor& a,float3 p){
  float c=cosf(a.angle),s=sinf(a.angle);
  return float3{a.x,a.y,a.z}+a.scale*float3{c*p.x-s*p.z,p.y,s*p.x+c*p.z};
 }
 // Position and density, height, base radius, phase and breeze response.
 template<class Fn> void sources(City& city,const Frame& f,Fn emit){
  const float3 eye=vec3(f.eyeTime);
  auto near=[&](float3 p){auto d=p-eye;return dot(d,d)<11.f*11.f;};
  for(const auto& a:city.traffic){
   if((a.key==38||a.key==39)&&a.kind==5&&near(float3{a.x,a.y+1.2f,a.z})){
    auto landmark=rest[a.key-38];
    auto* wrist=city.joints.data()+int(a.data[3])*4+14*12;
    float3 p=place(a,joint(wrist,vec3(landmark)));
    // Cut off at the spout before the lip seals it. Local X is the
    // outward lid normal. No mist through the character's face.
    float heat=curve(.987f,.9997f,wrist[4]);
    if(heat>0)emit(p,landmark.w*heat,.155f,.0064f,3.137f*a.x+1.181f*a.z,1.f);
   }
   if(a.kind==8&&a.key==171&&near(float3{a.x,a.y,a.z})){
    emit(place(a,{.036f,.081f,-.047f}),.53f,.158f,.013f,2.14f*a.z,.096f);
   }
   // A wisp above each cup of green tea at Odori. The first stool
   // has its cup on the right to leave the end of the counter clear.
   if(a.kind==8&&(a.key==168||a.key==169)&&near(float3{a.x,a.y,a.z})){
    const auto tea=place(a,{a.key==168?.202f:-.202f,.074f,-.088f});
    emit(tea,.36f,.142f,.0103f,1.643f*a.x+.75f*a.z,.09f);
   }
   if(a.kind==8&&a.key>=150&&a.key<=155&&near(float3{a.x,a.y,a.z})){
    // Height and horizontal offsets on the six actual dishes. Twin
    // sources on the bao follow the two sides of the platter.
    const float4 dish[]={{-.061,.081,.013,.494},{.03,.081,.02,.401},
      {-.061,.08,0,.924},{.02,.137,-.031,.594},{0,.098,0,1.17},{.038,.047,.008,.672}};
    const auto t=dish[a.key-150];
    emit(place(a,vec3(t)),t.w,.214f,.021f,1.94f*a.key,.163f);
    if(a.key==154)emit(place(a,{.031,.096,-.027}),.64f,.151f,.012f,7.441f,.204f);
    if(a.key==152)emit(place(a,{.056,.077,.017}),.763f,.147f,.018f,3.41f,.163f);
   }
  }
  // Robot at 170 University. Its cup travels on joint six, even
  // through the pickup. Only appear after the hot water flows.
  if(near(vec3(rest[2]))&&city.joints.size()>=11*12){
   float t=fmodf(f.eyeTime.w,42.f);
   float heat=curve(9.58f,12.22f,t)*(1.f-curve(35.1f,36.79f,t));
   if(heat>0)emit(joint(city.joints.data()+6*12,vec3(rest[2])),heat*rest[2].w,.164f,.019f,2.04f,.19f);
  }
  for(size_t i=3;i<rest.size();i++){
   auto p=vec3(rest[i]);
   if(!near(p))continue;
   bool pastry=rest[i].w<.5f;
   emit(p,rest[i].w,pastry?.103f:.173f,pastry?.018f:.013f,1.237f*p.x-2.531f*p.z,.27f);
  }
 }
 void draw(Coder e,Compute program,City& city,Frame& f,Texture hdr,Texture panes,Texture sunlight){
  int W=int(hdr.width),H=int(hdr.height);
  auto drawOne=[&](float3 p,float density,float height,float radius,float phase,float wind){
   const float d=length(p-vec3(f.eyeTime));
   density*=1.f-curve(4.f,9.6f,d);
   if(density<.002f||dot(p-vec3(f.eyeTime),vec3(f.forward))<-.27f)return;
   const float r=height*.66f+radius;
   float x0=1,y0=1,x1=0,y1=0;
   // A source beside the camera can straddle the eye plane without
   // covering any pixels. Cull against the homogeneous frustum first,
   // reserving a full-frame ray test for a real close-up.
   int outside=31;
   bool crosses=false;
   for(int i=0;i<8;i++){
    float4 clip=f.clip*vec4(p+float3{i&1?r:-r,i&2?height:0.f,i&4?r:-r});
    outside&=(clip.x < -clip.w?1:0)|(clip.x > clip.w?2:0)|
             (clip.y < -clip.w?4:0)|(clip.y > clip.w?8:0)|(clip.w<=.001f?16:0);
    if(clip.w<=.001f){crosses=true;continue;}
    float x=.5f+.5f*clip.x/clip.w,y=.5f-.5f*clip.y/clip.w;
    x0=std::min(x,x0);x1=std::max(x,x1);y0=std::min(y,y0);y1=std::max(y,y1);
   }
   if(outside)return;
   if(crosses){x0=y0=0;x1=y1=1;}
   if(x0>=1||y0>=1||x1<=0||y1<=0)return;
   int x=std::max(0,int(x0*W)-1),y=std::max(0,int(y0*H)-1);
   int w=std::min(W,int(x1*W)+2)-x,h=std::min(H,int(y1*H)+2)-y;
   const float4 data[]={vec4(p,density),{height,radius,phase,wind},{float(x),float(y),0,0}};
   [e setBytes:data length:sizeof(data) atIndex:1];
   [e setTexture:hdr atIndex:0];[e setTexture:panes atIndex:1];[e setTexture:sunlight atIndex:2];
   dispatch(e,program,w,h);
  };
  sources(city,f,drawOne);
 }
};
