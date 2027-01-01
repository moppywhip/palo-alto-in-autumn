// Project the same physical points into each frame. A screen-space
// difference would count the pan, sunlight and occlusion as flicker.
// test/caltrainSweep.js supplies the camera and reference positions.
#include "../mac/Renderer.hh"
#include <iostream>

static constexpr int w=1216,h=760;
static float2 projected(float4 clip,const Frame& f){
 return {(clip.x/clip.w*.5f+.5f-f.shake.x)*w,(.5f-clip.y/clip.w*.5f-f.shake.y)*h};
}
static Buffer finishes(Cmd cmd,Texture shape){
 auto data=buffer(shape.device,w*h*8,@"Train material labels");
 auto e=[cmd blitCommandEncoder];
 [e copyFromTexture:shape sourceSlice:0 sourceLevel:0 sourceOrigin:MTLOriginMake(0,0,0)
   sourceSize:MTLSizeMake(w,h,1) toBuffer:data destinationOffset:0
   destinationBytesPerRow:w*8 destinationBytesPerImage:w*h*8];
 [e endEncoding];
 return data;
}
int main(){
 @autoreleasepool{try{
  auto d=MTLCreateSystemDefaultDevice();
  if(!d)fail(@"No Metal device");
  City city(d,@"build/ready");
  Renderer r(d,city);r.light(0);r.setQuality(3);
  auto target=texture(d,@"Caltrain stairwell",w,h,Screen);
  city.view(-225.5958f,-26.9734f,.0044f,-.025f,false);
  setvbuf(stdout,nullptr,_IOLBF,0);
  std::ios::sync_with_stdio(false);
  std::cin.tie(nullptr);
  vector<float2> previous;
  vector<float> error;
  int frame=0,pass,i,n,cover,wrong=0;
  float time;
  while(std::cin>>pass>>i>>time){@autoreleasepool{
   Player& p=city.p;
   std::cin>>p.x>>p.y>>p.z>>p.a>>p.b>>cover>>n;
   if(pass!=frame/52||i!=frame%52||cover<1||n<=cover||n>512)
    fail(@"Invalid stair camera sequence");
   p.fov=76;
   vector<float3> points(n);
   for(auto& v:points){
    float x,y,z;
    if(!(std::cin>>x>>y>>z))fail(@"Missing stair sample");
    v={x,y,z};
   }
   if(!i){r.invalidate();previous.assign(n,{});error.clear();wrong=0;}
   if(n!=int(previous.size()))fail(@"Changed sample count during pan");
   auto cmd=[r.queue commandBuffer];
   r.render(cmd,target,time,0,0,!i);
   auto motion=Renderer::readPixels(cmd,r.velocity);
   auto depth=Renderer::readPixels(cmd,r.depth);
   auto labels=finishes(cmd,r.shape);
   [cmd commit];[cmd waitUntilCompleted];
   if(cmd.error)fail(cmd.error.localizedDescription);
   if(!frame++)city.async();
   const auto& f=r.previous;
   const auto flow=(const __fp16*)motion.contents;
   for(int j=0;j<n;j++){
    float4 pos=f.clip*vec4(points[j]-vec3(f.eyeTime),0);
    if(pos.w<=.05f)fail(@"Stair sample behind camera");
    auto here=projected(pos,f),expected=previous[j]-here;
    previous[j]=here;
    if(i<12)continue;
    int x=floorf(here.x+f.shake.x*w),y=floorf(here.y+f.shake.y*h);
    if(x<0||y<0||x>=w||y>=h)continue;
    int k=x+y*w;
    // A handrail or nosing can pass between the camera and the tread.
    float z=f.proj.y/(((const float*)depth.contents)[k]+f.proj.x);
    if(fabsf(z-pos.w)>.037f)continue;
    int material=int(((const __fp16*)labels.contents)[4*k+3]);
    if(material!=(j<cover?18:17))wrong++;
    float2 actual={w*flow[2*k],h*flow[2*k+1]};
    error.push_back(length(expected-actual));
   }
   if(i==51){
    if(int(error.size())<36*n)fail(@"Lost sight of stair finishes");
    std::sort(error.begin(),error.end());
    float p99=error[error.size()*99/100];
    printf("Stair sweep %d, %zu visible, %d wrong finish, motion p99 %.3f px\n",
           pass,error.size(),wrong,p99);
    if(wrong)fail(@"Conflicting cabinet or riser surface");
    if(!(p99<.25f))fail(@"Motion follows the wrong pose on the train");
   }
  }}
  if(frame!=6*52)fail(@"Expected six Caltrain sweeps");
  return 0;
 }catch(const std::exception& e){fprintf(stderr,"%s\n",e.what());return 1;}}
}
