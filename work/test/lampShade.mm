// Native regression for the two light histories. Same camera, time and
// ray sequence on every replay, so the skinned-actor delta is measurable.
#include "../mac/Renderer.hh"
#include <cassert>
using Field=std::vector<float>;
static Field capture(Renderer& r,unsigned launch,int frames,bool moving,bool dump=false){
 r.moving.enabled=moving;
 r.frames=launch;
 r.invalidate();
 Field last;
 @autoreleasepool{
  int w=1152,h=720;
  Texture target=texture(r.dev,@"Lamp test",w,h,Screen);
  for(int j=0;j<frames;j++){@autoreleasepool{
   Cmd cmd=[r.queue commandBuffer];
   r.render(cmd,target,51.67f);
   Texture t=r.lampShade[1];
   const int W=(int)t.width,H=(int)t.height,N=W*H;
   Buffer result=nil;
   assert(W==384&&H==240);
   if(j==frames-1){
    result=buffer(r.dev,N*2,@"Sampled lamp field");
    auto e=[cmd blitCommandEncoder];
    [e copyFromTexture:t sourceSlice:0 sourceLevel:0 sourceOrigin:MTLOriginMake(0,0,0) sourceSize:MTLSizeMake(W,H,1) toBuffer:result destinationOffset:0 destinationBytesPerRow:W*2 destinationBytesPerImage:N*2];
    [e endEncoding];
   }
   [cmd commit];[cmd waitUntilCompleted];
   if(cmd.error)fail(cmd.error.localizedDescription);
   if(!result)continue;
   auto p=(const __fp16*)result.contents;
   last.assign(p,p+N);
   for(float x:last)assert(std::isfinite(x)&&x>=0.f&&x<=1.f);
   if(dump){
    std::vector<uint32_t> pixels;
    for(float x:last)pixels.push_back(0xff000000+int((1-x)*255)*0x010101);
    writePixels(@"test/lampMap.png",W,H,pixels.data(),4*W);
   }
  }}
 }
 return last;
}
static double mean(const Field& v){
 double sum=0;
 for(float x:v)sum+=x;
 return sum/v.size();
}
static double difference(const Field& a,const Field& b){
 assert(a.size()==b.size()&&a.size());
 double sum=0;
 for(size_t i=0;i<a.size();i++)sum+=std::abs(a[i]-b[i]);
 return sum/a.size();
}
int main(int argc,char**){@autoreleasepool{try{
 GPU d=MTLCreateSystemDefaultDevice();if(!d)return 2;
 City city(d,@"build/ready");Renderer r(d,city);
 r.setQuality(3);r.jitter=false;
 city.view(134.937,-26.744,1.563,-.254);city.p.fov=54;
 auto a=capture(r,32,32,true,argc>1);
 auto b=capture(r,32,32,false);
 auto fixed=capture(r,32,32,true);
 auto second=capture(r,96,32,true);
 double actor=difference(a,b),noise=difference(a,second),repeat=difference(a,fixed);
 printf("Local Union %.4f mean, actor delta %.5f, repeat %.5f, 2nd sequence %.5f\n",mean(a),actor,repeat,noise);
 fflush(stdout);
 assert(mean(a)>.03&&mean(a)<.85);
 assert(actor>.001&&actor>repeat*3);
 assert(noise<.085);
 city.view(-342.291f,728.327f,.586f,-.23f);city.p.fov=59;
 auto w=capture(r,128,32,true);
 printf("Wildseed %.4f mean\n",mean(w));
 assert(mean(w)>.02&&mean(w)<.85);
 // A cut to the open sky must not retain any old lamp shadows.
 city.view(133,0,1.57f,1.46f);
 auto sky=capture(r,168,1,true);
 printf("Sky after cut %.4f mean\n",mean(sky));
 assert(mean(sky)<.0001);
 return 0;
 }catch(const std::exception& e){fprintf(stderr,"%s\n",e.what());return 1;}}}
