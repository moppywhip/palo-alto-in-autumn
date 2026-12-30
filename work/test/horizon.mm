// Check the actual cache used by the renderer against an independent
// dense line-of-sight scan. The two walkers see different occluding hills.
#include "../mac/Renderer.hh"
static float summit(const int16_t* grid,float3 eye,float turn){
 float high=-1;
 for(int j=0;j<=6612;j++){
  float d=1000+j*8;
  float u=1023.5f+(eye.x+cosf(turn)*d)/56.f,v=1023.5f+(eye.z+sinf(turn)*d)/56.f;
  int x=int(u),z=int(v);
  if(x<0||x>2046||z<0||z>2046)return 1;
  auto p=grid+2048*z+x;
  float a=v-z,b=u-x;
  float y=.1f*((1-b)*(p[0]*(1-a)+a*p[2048])+b*(p[1]*(1-a)+a*p[2049]));
  high=std::max(high,(y-eye.y)/d-d/14840000.f);
 }
 return high;
}
int main(){
 @autoreleasepool{try{
  auto d=MTLCreateSystemDefaultDevice();if(!d)return 2;
  auto q=[d newCommandQueue];NSError* error=nil;
  auto source=[@"#include <metal_stdlib>\nusing namespace metal;\n" stringByAppendingString:[readFile(@"build/ready",@"Uniform.inc") stringByAppendingString:readFile(@"build/ready",@"autumn.metal")]];
  auto lib=[d newLibraryWithSource:source options:nil error:&error];
  if(!lib)fail(error.localizedDescription);
  Horizon survey;
  survey.setup(d,lib,@"build/ready");
  NSData* input=[NSData dataWithContentsOfFile:@"build/ready/peninsula.dem"];
  constexpr size_t w=Horizon::bearings,h=Horizon::ranges;
  Buffer result=buffer(d,8*w*h,@"Vista check");
  constexpr size_t rows=Horizon::rows;
  Buffer detail=buffer(d,8*w*rows,@"Angular terrain cache");
  int time=0;
  double last=-1;
  for(auto eye:{float3{0,1.7,0},float3{-484,1.7,1104},float3{557,54,-68},float3{223,-4,-709},
                float3{-1728,69,879},float3{-1728,69,879},float3{-1728,69,879},float3{-1728,69,879}}){
   int mode=time++%4;
   const auto& sky=timesOfDay[mode];
   Frame f={};f.eyeTime=vec4(eye);f.sun=vec4(normalize(sky.angle));
   f.sky=vec4(sky.sky);f.day=vec4(sky.direct);f.horizon=vec4(sky.horizon);
   f.zenith=vec4(sky.zenith);f.fog=vec4(sky.fog);f.mood={sky.dusk,sky.gold,sky.warmth,1.f};
   Cmd cmd=[q commandBuffer];Coder enc=[cmd computeCommandEncoder];
   [enc setBytes:&f length:sizeof(f) atIndex:0];
   survey.prepare(enc,f,mode);
   [enc endEncoding];
   auto e=[cmd blitCommandEncoder];
   [e copyFromTexture:survey.ridge sourceSlice:0 sourceLevel:0 sourceOrigin:MTLOriginMake(0,0,0) sourceSize:MTLSizeMake(w,h,1) toBuffer:result destinationOffset:0 destinationBytesPerRow:8*w destinationBytesPerImage:8*w*h];
   [e copyFromTexture:survey.hills sourceSlice:0 sourceLevel:0 sourceOrigin:MTLOriginMake(0,0,0) sourceSize:MTLSizeMake(w,rows,1) toBuffer:detail destinationOffset:0 destinationBytesPerRow:8*w destinationBytesPerImage:8*w*rows];
   [e endEncoding];[cmd commit];[cmd waitUntilCompleted];
   if(cmd.error)fail(cmd.error.localizedDescription);
   auto p=static_cast<const __fp16*>(result.contents);
   float total=0,peak=0;
   double energy=0.;
   for(int i=0;i<w;i+=8){
    float high=-1;
    for(int band=0;band<h;band++){
     auto r=p+4*(i+w*band);
     if(!std::isfinite(r[0])||r[1]<1||r[1]>54||r[2]<0||r[2]>1)return 1;
     high=std::max(high,float(r[0]));
    }
    // Every elevation preserves the analytic crest, even above the
    // ridge. Toggling the sky from the same spot must refresh the light.
    auto hills=static_cast<const __fp16*>(detail.contents);
    for(size_t y=0;y<rows;y++){
     auto pixel=hills+4*(y*w+i);
     if(pixel[3]!=high)return 3;
     energy+=pixel[0]+pixel[1]+pixel[2];
     for(int k=0;k<3;k++)
      if(!std::isfinite(pixel[k])||pixel[k]<=0||pixel[k]>5)return 4;
    }
    float angle=float(i*(2*M_PI/w));
    float delta=fabsf(high-summit((const int16_t*)input.bytes,eye,angle));
    total+=delta;peak=std::max(peak,delta);
   }
   printf("Eye %g %g %g, slope error mean %.6f worst %.6f, %.3f ms GPU\n",eye.x,eye.y,eye.z,total*8/w,peak,1000*(cmd.GPUEndTime-cmd.GPUStartTime));
   if(peak>.002||total*8/w>.0003)return 1;
   if(!mode)last=-1;
   if(eye.y==69.f&&fabs(energy-last)<.001)return 5;
   last=energy;
  }
  return 0;
 }catch(std::exception& e){fprintf(stderr,"%s\n",e.what());return 1;}}
}
