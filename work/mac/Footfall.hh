#pragma once
// In an arcade or beneath a tree there is no direct sun shadow. Accumulate
// short-range contact for shoes and bicycle tyres on a small world aligned
// patch of pavement. The stamp follows each ankle, even during a turn.
struct Footfall {
 static constexpr int size=768, scale=16;
 Texture fields[3];
 vector<uint8_t> coverage;
 int ox,oz;
 void setup(GPU d){
  coverage.resize(size*size);
  for(auto& tex:fields)tex=texture(d,@"Ground contact",size,size,MTLPixelFormatR8Unorm,MTLTextureUsageShaderRead,MTLStorageModeShared);
 }
 void stamp(float x,float z,float u,float v,float w,float h,float weight){
  if(weight<=.001f)return;
  x=x*scale-ox-.5f;z=z*scale-oz-.5f;w*=scale;h*=scale;
  int r=ceilf(std::max(w,h));
  int x0=std::max(0,int(x)-r),x1=std::min(size,int(x)+r+2);
  int z0=std::max(0,int(z)-r),z1=std::min(size,int(z)+r+2);
  for(int j=z0;j<z1;j++)for(int i=x0;i<x1;i++){
   float a=((i-x)*u+(j-z)*v)/w,b=((j-z)*u-(i-x)*v)/h;
   float f=std::max(0.f,1-a*a-b*b);
   auto& p=coverage[j*size+i];
   p+=uint8_t(weight*f*f*(255-p));
  }
 }
 void place(const Actor& a,const float* palette){
  float x=a.x,z=a.z,u=cosf(a.angle),v=sinf(a.angle);
  const auto s=a.scale;
  if(a.key==65||(a.key>=40&&a.key<=43)){
   for(float d:{-.552f,.552f})stamp(x+d*s*u,z+d*s*v,u,v,.241f,.127f,.54f);
   stamp(x,z,u,v,1.25f,.409f,.193f);return;
  }
  stamp(x,z,u,v,.812f,.578f,.231f);
  for(int j=0;j<2;j++){
   auto m=palette+12*(j?11:5);
   float f=(m[0]*.062f+m[2]*(j?.089f:-.089f)+m[3])*s;
   float y=(m[4]*.062f+m[6]*(j?.089f:-.089f)+m[7])*s;
   float t=(m[8]*.062f+m[10]*(j?.089f:-.089f)+m[11])*s;
   float strength=.71f*(1-curve(.004f,.153f,y));
   stamp(x+f*u-t*v,z+f*v+t*u,u,v,.266f*s+y,.152f*s+y,strength);
  }
 }
 void update(const City& city,int slot){
  ox=floorf(city.p.x*scale)-size/2;oz=floorf(city.p.z*scale)-size/2;
  std::fill(coverage.begin(),coverage.end(),0);
  for(const auto& a:city.traffic){
   if(a.kind==5&&fabsf(a.x-city.p.x)<24&&fabsf(a.z-city.p.z)<24)
    place(a,city.joints.data()+int(a.data[3])*4);
  }
  [fields[slot] replaceRegion:MTLRegionMake2D(0,0,size,size) mipmapLevel:0 withBytes:coverage.data() bytesPerRow:size];
 }
};
