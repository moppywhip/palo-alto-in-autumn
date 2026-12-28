// Check the production lens on a stepped depth target, independently of
// scene shading. Compile with sh mac/compile test/cameraLens.mm -o build/lens
#include "../mac/CameraLens.hh"
int main(){
 @autoreleasepool{try{
  auto d=MTLCreateSystemDefaultDevice();if(!d)return 2;
  NSString *folder=@"build/ready";
  auto src=[@"#include <metal_stdlib>\nusing namespace metal;\n" stringByAppendingString:[readFile(folder,@"Uniform.inc") stringByAppendingString:readFile(folder,@"autumn.metal")]];
  NSError *error=nil;
  auto lib=[d newLibraryWithSource:src options:nil error:&error];
  if(!lib)fail(error.localizedDescription);
  CameraLens lens;lens.setup(d,lib);
  auto queue=[d newCommandQueue];
  constexpr int w=939,h=777;
  using Pixel=simd_half4;
  auto input=texture(d,@"Depth steps",w,h,HDR,RW,Shared);
  auto output=texture(d,@"Viewfinder",w,h,HDR,RW,Shared);
  auto region=MTLRegionMake2D(0,0,w,h);
  vector<Pixel> pattern(w*h),photo(w*h);
  Frame f={};f.viewRect={float(w),float(h),1.f/w,1.f/h};
  f.up.w=.5f*h/tanf(radians(35.f)*.5f);
  f.shake.w=1.f/60;
  auto take=[&](){
   [input replaceRegion:region mipmapLevel:0 withBytes:pattern.data() bytesPerRow:w*sizeof(Pixel)];
   auto cmd=[queue commandBuffer];auto e=[cmd computeCommandEncoder];
   [e setBytes:&f length:sizeof(f) atIndex:0];
   lens.develop(e,input,output);[e endEncoding];[cmd commit];[cmd waitUntilCompleted];
   if(cmd.error)fail(cmd.error.localizedDescription);
   [output getBytes:photo.data() bytesPerRow:w*sizeof(Pixel) fromRegion:region mipmapLevel:0];
   for(int k=0;k<w*h;k++){
    if(photo[k].w!=pattern[k].w)fail(@"Lens changed depth or the sign of a moving object");
    for(int n=0;n<3;n++)if(!(photo[k][n]>=0&&photo[k][n]<=1.001f))fail(@"Bad sample");
   }
   return *(const float4*)lens.setting.contents;
  };
  for(int y=0;y<h;y++)for(int x=0;x<w;x++){
   int i=y*w+x;
   bool near=x<320;
   _Float16 ink=y<540?(_Float16)(near?1:0):(_Float16)((x/3)%2);
   pattern[i]={ink,.25,(_Float16)(1-ink),(_Float16)(near?-.625:5)};
  }
  auto mean=[&](int x){
   float s=0;for(int y=8;y<500;y++)s+=photo[y*w+x].x;
   return s/492;
  };
  auto contrast=[&](int x0){
   float s=0;
   for(int y=586;y<696;y++)for(int x=x0;x<x0+130;x++)s+=fabsf(photo[y*w+x].x-.5f);
   return s/(110*130);
  };
  for(int quality:{0,1,2,3}){
   f.film={1,0,0,float(quality)};
   lens.select(2);lens.automatic();
   auto setting=take();
   float step=0;
   for(int x=295;x<340;x++)step=std::max(step,fabsf(mean(x)-mean(x+1)));
   float left=contrast(56),right=contrast(501);
   printf("quality %d autofocus %.3fm, near contrast %.3f far %.3f, edge %.3f",quality,1/setting.x,left,right,step);
   printf("\n");
   if(step>.12f||fabsf(mean(320)-.5f)>.136f)fail(@"Hard edge on defocused foreground");
   if(fabsf(setting.x-.2f)>.001f||left>.11f||right<.49f)fail(@"Missed far target");
   lens.lock({.16f,.69f});auto close=take();
   if(fabsf(close.x-1.6f)>.001f||contrast(56)<.49f||contrast(501)>.11f)fail(@"Missed near target");
   float leak=mean(320);
   printf("close %.3fm, colour beyond silhouette %.4f\n",1/close.x,leak);
   if(leak>.012f||mean(319)<.985f)fail(@"A sharp foreground leaked across the edge");
   lens.select(1);lens.point={.7f,.5f};f.film.z=1;
   auto locked=take();
   if(locked.x!=close.x||locked.w<5.f||locked.y>close.y*.33f)fail(@"Focus lock lost across aperture change");
   lens.automatic();auto again=take();
   if(again.x!=setting.x)fail(@"Did not resume autofocus");
   lens.stop();
   if(lens.aperture||lens.held||lens.behind||lens.ahead||lens.circles)fail(@"Lens remained active");
  }
  return 0;
 }catch(const std::exception& e){fprintf(stderr,"%s\n",e.what());return 1;}}
}
