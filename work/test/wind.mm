// Check the leaf motion vectors that the temporal reconstruction reads.
// With a fixed camera a wind-driven leaf may move several pixels. Its
// velocity should track the last pose and should not span the viewport.
#include "../mac/Renderer.hh"
#include <algorithm>
#include <cstdio>
static Buffer normals(Cmd cmd,Texture t){
 int w=int(t.width),h=int(t.height);
 auto data=buffer(t.device,w*h*8,@"Wind test normals");
 auto e=[cmd blitCommandEncoder];
 [e copyFromTexture:t sourceSlice:0 sourceLevel:0 sourceOrigin:MTLOriginMake(0,0,0) sourceSize:MTLSizeMake(w,h,1) toBuffer:data destinationOffset:0 destinationBytesPerRow:w*8 destinationBytesPerImage:w*h*8];
 [e endEncoding];return data;
}
int main(){
 @autoreleasepool{try{
  auto dev=MTLCreateSystemDefaultDevice();if(!dev)return 2;
  City city(dev,@"build/ready");Renderer r(dev,city);
  r.setQuality(3);r.jitter=false;
  const int w=1280,h=800;
  auto target=texture(dev,@"Wind tracking",w,h,Screen);
  struct Scene{float x,z,a,b;};
  int errors=0;
  for(Scene view:vector<Scene>{{43.8f,-8.36f,.98f,1.17f},{11.17f,835.69f,2.373f,1.132f},{51.613f,851.683f, -1.744f,.986f}}){
   city.view(view.x,view.z,view.a,view.b);
   for(int wind=0;wind<=1;wind++){
    r.wind=wind;r.invalidate();
    double sum=0,peak=0,peakMetric=0,err=0,frozen=0;
    int count=0,moving=0,bad=0,matched=0;
    vector<float> last(w*h,-1);
    for(int j=-4;j<=14;j++){@autoreleasepool{
     auto cmd=[r.queue commandBuffer];
     r.render(cmd,target,7.41f+j/24.f);
     Buffer depth=Renderer::readPixels(cmd,r.depth),flow=Renderer::readPixels(cmd,r.motion),mat=normals(cmd,r.shape),dye=Renderer::readPixels(cmd,r.color);
     [cmd commit];[cmd waitUntilCompleted];if(cmd.error)fail(cmd.error.localizedDescription);
     if(j<0)continue;
     auto uv=(const __fp16*)flow.contents,n=(const __fp16*)mat.contents;
     auto c=(const uint8_t*)dye.contents;
     vector<float> now(w*h,-1.f);
     for(int k=0;k<w*h;k++){
      int m=int(n[k*4+3]);
      if(m<99||m>124)continue;
      float x=float(uv[k*2])*w,y=float(uv[k*2+1])*h;
      double motion=hypot(x,y);
      if(!std::isfinite(motion))return 3;
      // A free leaf may sweep dozens of pixels within a metre of the
      // lens. Convert its displacement back to metres at the hit depth.
      auto& frame=r.previous;
      float z=frame.proj.y/(((const float*)depth.contents)[k]+frame.proj.x);
      double travel=motion*z/frame.up.w;
      peakMetric=std::max(peakMetric,travel);
      count++;moving+=motion>.008;bad+=travel>.27;sum+=motion;peak=std::max(peak,motion);
      float Y=c[k*4]*.2126f+c[k*4+1]*.7152f+c[k*4+2]*.0722f;
      now[k]=Y;
      if(motion<.51||motion>=32.||last[k]<0)continue;
      int X=int(roundf(k%w+x)),Z=int(roundf(k/w+y));
      if(X<0||Z<0||X>=w||Z>=h||last[X+w*Z]<0)continue;
      err+=fabs(Y-last[X+w*Z]);frozen+=fabs(Y-last[k]);matched++;
     }
     now.swap(last);
    }}
    printf("eye %.1f %.1f, wind %d, samples %d, moving %.3f%%, invalid %d, mean %.4f px, max %.4f px, %.4f m, matched %d, luma error %.2f -> %.2f\n",view.x,view.z,wind,count,100.*moving/count,bad,sum/count,peak,peakMetric,matched,frozen/std::max(1,matched),err/std::max(1,matched));fflush(stdout);
    if(count<2000||bad||(wind?moving<count*.39||matched<150||err>frozen:peak>.0001))errors++;
   }
  }
  return errors?1:0;
 }catch(const std::exception& e){fprintf(stderr,"Wind: %s\n",e.what());return 1;}}
}
