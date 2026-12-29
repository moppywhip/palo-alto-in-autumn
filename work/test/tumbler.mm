// Render through a filled glass from a seated eye, then move in an arc.
// Check the actual optical interface and radiance before tone mapping.
//   sh mac/compile test/tumbler.mm -o build/tumbler && build/tumbler
#include "../mac/Renderer.hh"
#include <cassert>
struct Reading { int water=0,air=0,top=0;double light=0; };
static Reading sampleGlass(Renderer& r,Texture target,float3 center,float yaw,float pitch,bool bottle){
 @autoreleasepool{
  float d=bottle?.506f:.417f;
  // The camera can lean over a table. Constraining the test lens to a
  // walkable spot on the floor would push it away from the setting.
  r.city.p.x=center.x-d*cosf(yaw);
  r.city.p.z=center.z-d*sinf(yaw);
  r.city.p.a=yaw;r.city.p.b=-pitch;
  r.city.p.y=center.y+d*tanf(pitch);
  r.city.p.fov=bottle?36:26;
  auto c=[r.queue commandBuffer];
  r.render(c,target,51.67f);
  int w=(int)r.windows.width,h=(int)r.windows.height;
  assert(r.hdr.width==w&&r.hdr.height==h);
  int stride=(w+31)&~31;
  Buffer b=buffer(r.dev,16*stride*h,@"Glass and radiance");
  auto blit=[c blitCommandEncoder];
  for(int j:{0,1}){
   Texture t=j?r.hdr:r.windows;
   [blit copyFromTexture:t sourceSlice:0 sourceLevel:0 sourceOrigin:MTLOriginMake(0,0,0)
     sourceSize:MTLSizeMake(w,h,1) toBuffer:b destinationOffset:j*8*stride*h
     destinationBytesPerRow:stride*8 destinationBytesPerImage:stride*h*8];
  }
  [blit endEncoding];
  [c commit];[c waitUntilCompleted];
  if(c.error)fail(c.error.localizedDescription);
  const auto* q=(const uint32_t*)b.contents;
  const auto* hdr=(const __fp16*)(q+stride*h*2);
  Reading m;
  // Crop to this glass, ignoring other place settings across the table.
  for(int y=h/4;y<h*3/4;y++)for(int x=w/3;x<2*w/3;x++){
   int i=y*stride+x;
   if(!(q[2*i+1]&0x80000000u)||!(q[2*i]&65535u)||(q[2*i]&65535u)>(bottle?195:109))continue;
   if((q[2*i+1]&0x40000000u)==0){m.air++;continue;}
   if(bool(q[2*i]&0x1000000u)==bottle)continue;
   m.water++;
   unsigned ny=(q[2*i+1]>>10)&1023u;
   if(ny>1004)m.top++;
   if(bottle){
    // The last three bits of the normal are the fill level. Only a
    // cylindrical wall and a flat top are submerged on this vessel.
    assert((ny&~7u)==504||(ny&~7u)==1016);
   }
   for(int j=0;j<3;j++){
    float v=hdr[i*4+j];
    assert(std::isfinite(v)&&v>=0.f&&v<48.f);
    m.light+=v;
   }
  }
  if(m.water<1650||m.air<600)fprintf(stderr,"view %.4f %.4f %.4f %.4f %.4f, %d surface, %d water, %d air, %dx%d\n",r.city.p.x,r.city.p.y,r.city.p.z,r.city.p.a,r.city.p.b,m.top,m.water,m.air,w,h);
  assert(m.water>1600&&m.air>550);
  m.light/=3.*m.water;
  assert(m.light>.004);
  return m;
 }
}
static void orbit(Renderer& r,Texture target,const char* label,float3 p,float yaw,bool bottle=false){
 int water=0,top=0,empty=0;
 double prev=-1,step=0,mean=0;
 r.city.view(p.x,p.z,yaw,-.17f);r.invalidate();
 constexpr int count=41;
 for(int i=0;i<count;i++){
  float t=i/float(count-1);
  auto v=sampleGlass(r,target,p,yaw+.38f*(t-.5f),.17f+t*.611f,bottle);
  water+=v.water;empty+=v.air;top+=v.top;
  if(prev>0)step=std::max(step,std::abs(v.light-prev));
  prev=v.light;
  mean+=prev/count;
 }
 printf("%s, %d frames, %d filled pixels (%d top), %d above water, radiance %.5f max change %.5f\n",label,count,water,top,empty,mean,step);
 fflush(stdout);
 assert(top>1800&&step<mean*.36);
}
int main(){@autoreleasepool{try{
 GPU d=MTLCreateSystemDefaultDevice();if(!d)return 2;
 City city(d,@"build/ready");Renderer r(d,city);
 r.setQuality(3);r.jitter=false;
 Texture target=texture(d,@"Tumbler",960,608,Screen);
 orbit(r,target,"Local Union",float3{136.438f,.96f,-10.921f},-1.16f);
 orbit(r,target,"Wildseed",float3{-339.35228f,1.086f,730.49381f},-.661f);
 orbit(r,target,"Parklet",float3{134.66843f,1.047f,-6.109f},1.65f,true);
 return 0;
 }catch(const std::exception& e){fprintf(stderr,"%s\n",e.what());return 1;}}}
