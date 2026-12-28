// Run the production temporal filter on a synthetic spoke passing a
// two-tone wall. Include stationary changes in coverage like thin branches.
//   sh mac/compile test/reveal.mm -o build/reveal && build/reveal
#include "../mac/Support.hh"
#include <cstdio>
int main(){
 @autoreleasepool{try{
  auto d=MTLCreateSystemDefaultDevice();if(!d)return 2;
  NSString *folder=@"build/ready";
  auto src=[@"#include <metal_stdlib>\nusing namespace metal;\n" stringByAppendingString:[readFile(folder,@"Uniform.inc") stringByAppendingString:readFile(folder,@"autumn.metal")]];
  NSError *error=nil;
  auto library=[d newLibraryWithSource:src options:nil error:&error];
  if(!library)fail(error.localizedDescription);
  auto shader=program(d,library,@"accumulate");
  auto queue=[d newCommandQueue];
  constexpr int w=96,h=32;
  using Pixel=simd_half4;
  auto now=texture(d,@"Wall",w,h,HDR,RW,Shared);
  auto past=texture(d,@"History",w,h,HDR,RW,Shared);
  auto output=texture(d,@"Result",w,h,HDR,RW,Shared);
  auto velocity=texture(d,@"Motion",w,h,MTLPixelFormatRG16Float,RW,Shared);
  const auto region=MTLRegionMake2D(0,0,w,h);
  vector<Pixel> wall(w*h),prev(w*h),pixels(w*h);
  vector<simd_half2> flow(w*h);
  Frame f={};
  f.viewRect={float(w),float(h),1.f/w,1.f/h};
  f.up.w=.5f*h/tanf(radians(60.f)*.5f);
  for(int quality=0;quality<4;quality++){
   f.eyeTime.x=0;
   std::fill(flow.begin(),flow.end(),simd_half2{0,0});
   for(int y=0;y<h;y++)for(int x=0;x<w;x++){
    int k=y*w+x;
    float v=(x+y)%2?.85f:.33f;
    wall[k]=simd_half4{(_Float16)v,(_Float16)(v*.87f),(_Float16)(v*.63f),17};
    prev[k]=wall[k];
    // The two left bars change depth when the bike moves and when
    // jitter reveals a static surface through a branch respectively.
    if((x>8&&x<20)||(x>30&&x<42))prev[k]=simd_half4{.05,.02,.03,(_Float16)(x<20?-3:3)};
    // The leading edge of the same wheel moved into this column.
    if(x>52&&x<64){wall[k]=simd_half4{.05,.02,.03,-3};flow[k].x=-.025;}
    // The last strip of moving pixels stays on the same surface.
    if(x>74&&x<86){wall[k].w=-3;prev[k].w=-3;prev[k].x*=.93;}
   }
   [now replaceRegion:region mipmapLevel:0 withBytes:wall.data() bytesPerRow:w*sizeof(Pixel)];
   [past replaceRegion:region mipmapLevel:0 withBytes:prev.data() bytesPerRow:w*sizeof(Pixel)];
   [velocity replaceRegion:region mipmapLevel:0 withBytes:flow.data() bytesPerRow:w*sizeof(simd_half2)];
   auto run=[&](bool history){
    f.film={1,0,history?1.f:0.f,float(quality)};
    auto cmd=[queue commandBuffer];auto e=[cmd computeCommandEncoder];
    [e setBytes:&f length:sizeof(f) atIndex:0];
    int i=0;for(auto t:{now,past,velocity,output})[e setTexture:t atIndex:i++];
    dispatch(e,shader,w,h);[e endEncoding];[cmd commit];[cmd waitUntilCompleted];
    if(cmd.error)fail(cmd.error.localizedDescription);
    [output getBytes:pixels.data() bytesPerRow:w*sizeof(Pixel) fromRegion:region mipmapLevel:0];
    for(int k=0;k<w*h;k++)if(wall[k].w!=pixels[k].w)fail(@"Lost a depth or motion sign");
   };
   run(false);
   if(memcmp(pixels.data(),wall.data(),w*h*sizeof(Pixel))!=0)fail(@"History entered a cut");
   run(true);
   auto mean=[&](int x0){
    float sum=0;
    for(int y=2;y<h-2;y++)for(int x=x0;x<x0+8;x++)sum+=pixels[y*w+x].x;
    return sum/(h-4)/8;
   };
   float covered=mean(11),staticEdge=mean(33),leading=mean(55),same=mean(77),wallMean=mean(20);
   printf("%d wall %.4f, after moving spoke %.4f, stationary branch %.4f, incoming spoke %.4f, matched motion %.4f\n",
    quality,wallMean,covered,staticEdge,leading,same);
   if(fabsf(covered-wallMean)>.047f||fabsf(leading-.05f)>.009f)fail(@"Moving foreground ghost");
   if(staticEdge>.32f||same<.51f||same>.575f)fail(@"Lost stable surface history");
   // A two-pixel pan across the same branch, first around an unmoving
   // eye, then with 19 cm of travel. The second view reveals the wall.
   for(auto &p:flow)p.x=2.f/w;
   [velocity replaceRegion:region mipmapLevel:0 withBytes:flow.data() bytesPerRow:w*sizeof(simd_half2)];
   run(true);
   float pan=mean(31),spoke=mean(9);
   f.eyeTime.x=.19f;
   run(true);
   float reveal=mean(31);
   printf("Static edge during turn %.4f, after translation %.4f, moving spoke %.4f\n",pan,reveal,spoke);
   // Keep the turn near the stable edge. Once the depth planes diverge,
   // the wall must account for the majority of the recovered contrast.
   if(fabsf(pan-staticEdge)>.061f||reveal<(staticEdge+wallMean)*.5f||fabsf(spoke-wallMean)>.047f)
    fail(@"Wrong coverage on a turn or a reveal");
  }
  return 0;
 }catch(const std::exception& e){fprintf(stderr,"Temporal check: %s\n",e.what());return 1;}}
}
