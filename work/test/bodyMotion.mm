// Sample lit pedestrian materials on the avenues in the same order as
// presented. Hold the camera still so all motion comes from the cast.
// Compile with sh mac/compile test/bodyMotion.mm -o build/bodyMotion.
#include "../mac/Renderer.hh"
#include <algorithm>
#include <cstdio>

static Buffer shapeBuffer(Cmd cmd,Texture t){
 int w=int(t.width),h=int(t.height);
 auto data=buffer(t.device,w*h*8,@"Cast test normals");
 auto e=[cmd blitCommandEncoder];
 [e copyFromTexture:t sourceSlice:0 sourceLevel:0 sourceOrigin:MTLOriginMake(0,0,0)
   sourceSize:MTLSizeMake(w,h,1) toBuffer:data destinationOffset:0
   destinationBytesPerRow:w*8 destinationBytesPerImage:w*h*8];
 [e endEncoding];return data;
}
struct Result{
 long samples=0,visible=0,guests=0,history=0,moving=0;
 double before=0,after=0,maxTravel=0;
 void report()const{
  printf("  %ld guests  %ld with history  %ld pixels  %ld moving, %ld pairs, max %.3f m, absolute difference %.3f -> %.3f\n",
   guests,history,visible,moving,samples,maxTravel,before/std::max(1L,samples),after/std::max(1L,samples));
  fflush(stdout);
 }
};
int main(){
 @autoreleasepool{try{
  auto dev=MTLCreateSystemDefaultDevice();if(!dev)return 2;
  City city(dev,@"build/ready");Renderer r(dev,city);
  r.setQuality(3);r.jitter=false;r.wind=false;
  const int w=1408,h=880;
  auto target=texture(dev,@"Body reprojection",w,h,Screen);
  struct Scene{float x,z,a,b;};
  Result total{};
  for(Scene view:vector<Scene>{{42.8f,-10.3f,.017f,-.171f},{7.18f,21.f,-.937f,-.229f},
             {119.45f,9.29f,.075f,-.113f},{-476.6f,952.f,.032f,-.093f}}){
   city.view(view.x,view.z,view.a,view.b);r.invalidate();
   Result result{};
   vector<float> last(w*h,-1);
   for(int i=-3;i<32;i++){@autoreleasepool{
    auto cmd=[r.queue commandBuffer];
    r.render(cmd,target,6.1f+i/30.f);
    Buffer depth=Renderer::readPixels(cmd,r.depth),flow=Renderer::readPixels(cmd,r.motion);
    Buffer shape=shapeBuffer(cmd,r.shape),dye=Renderer::readPixels(cmd,r.color);
    [cmd commit];[cmd waitUntilCompleted];if(cmd.error)fail(cmd.error.localizedDescription);
    if(i<0)continue;
    for(auto &a:city.traffic)if(a.kind==5&&hypotf(a.x-view.x,a.z-view.z)<35.f){
     result.guests++;if(a.data[0]>1.5f)result.history++;
    }
    auto mv=(const __fp16*)flow.contents,n=(const __fp16*)shape.contents;
    auto c=(const uint8_t*)dye.contents;
    vector<float> now(w*h,-1.f);
    for(int k=0;k<w*h;k++){
     int m=int(n[k*4+3]);
     if(m!=75&&m!=76&&m!=77)continue;
     result.visible++;
     float x=float(mv[k*2])*w,y=float(mv[k*2+1])*h;
     double motion=hypot(x,y);
     if(!std::isfinite(motion))return 3;
     auto& f=r.previous;
     float z=f.proj.y/(((const float*)depth.contents)[k]+f.proj.x);
     result.maxTravel=std::max(result.maxTravel,motion*z/f.up.w);
     const float Y=c[k*4]*.2126f+c[k*4+1]*.7152f+c[k*4+2]*.0722f;
     now[k]=Y;
     if(motion<=.5)continue;
     result.moving++;
     if(last[k]<0)continue;
     int X=int(roundf(k%w+x)),Z=int(roundf(k/w+y));
     if(X<0||Z<0||X>=w||Z>=h||last[X+w*Z]<0)continue;
     result.after+=fabs(Y-last[X+w*Z]);result.before+=fabs(Y-last[k]);result.samples++;
    }
    now.swap(last);
   }}
   printf("camera %.1f %.1f",view.x,view.z);result.report();
   total.samples+=result.samples;total.visible+=result.visible;total.moving+=result.moving;
   total.before+=result.before;total.after+=result.after;
   total.maxTravel=std::max(total.maxTravel,result.maxTravel);
   total.history+=result.history;total.guests+=result.guests;
  }
  printf("combined");total.report();
  if(total.guests<500||total.history<total.guests*.94||total.samples<5000||total.after>total.before*.78)return 4;
  return 0;
 }catch(const std::exception& e){fprintf(stderr,"Motion: %s\n",e.what());return 1;}}
}

