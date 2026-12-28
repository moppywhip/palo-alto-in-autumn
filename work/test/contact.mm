// Camera-space regression for the Cinema occlusion pass. A foreground
// panel on the right sits just above a flat wall. Its contact darkens the
// wall on the left. There must be no shadow printed on the nearer panel.
//   sh mac/compile test/contact.mm -o build/contact && build/contact
#include "../mac/Support.hh"
static void test(GPU dev,Queue queue,Compute draw,Compute resolve,int w,int h,float offset){
 const int stride=(w+63)&~63;
 auto norm=buffer(dev,8*stride*h,@"Normals");
 auto depth=buffer(dev,4*stride*h,@"Depth");
 auto out=buffer(dev,8*w*h,@"Contact samples");
 auto shape=texture(dev,@"Normal plane",w,h,HDR,MTLTextureUsageShaderRead);
 auto z=texture(dev,@"Thin step",w,h,Depth,MTLTextureUsageShaderRead);
 auto low=texture(dev,@"Contact", (w+1)/2,(h+1)/2);
 Frame f={};
 f.forward={0,0,1,0};f.up={0,.5f,0,float(h)};
 f.right={.5f*w/h,0,0,float(w)/h};f.viewRect={float(w),float(h),1.f/w,1.f/h};
 f.proj={.0001f,.06f,.06f,600.f};
 for(int j=0;j<h;j++)for(int i=0;i<w;i++){
  auto p=(__fp16*)norm.contents+(j*stride+i)*4;
  p[0]=p[1]=0;p[2]=-1;p[3]=14;
  float d=2.25f-(i<w/2?0.f:offset);
  ((float*)depth.contents)[j*stride+i]=f.proj.y/d-f.proj.x;
 }
 @autoreleasepool{
  Cmd cmd=[queue commandBuffer];
  auto copy=[cmd blitCommandEncoder];
  for(int d:{0,1}){
   int bpp=d?4:8;
   [copy copyFromBuffer:d?depth:norm sourceOffset:0 sourceBytesPerRow:stride*bpp
    sourceBytesPerImage:stride*bpp*h sourceSize:MTLSizeMake(w,h,1)
    toTexture:d?z:shape destinationSlice:0 destinationLevel:0 destinationOrigin:MTLOriginMake(0,0,0)];
  }
  [copy endEncoding];[cmd commit];[cmd waitUntilCompleted];
  if(cmd.error)fail(cmd.error.localizedDescription);
 }
 double near=0,edge=0,far=0,front=0,count[4]={};
 for(int phase=0;phase<16;phase++)@autoreleasepool{
  f.shake.z=phase+1;
  auto cmd=[queue commandBuffer];
  Coder e=[cmd computeCommandEncoder];
  [e setBytes:&f length:sizeof(f) atIndex:0];
  [e setTexture:shape atIndex:0];[e setTexture:z atIndex:1];[e setTexture:low atIndex:2];
  dispatch(e,draw,(w+1)/2,(h+1)/2);
  [e setBuffer:out offset:0 atIndex:1];
  dispatch(e,resolve,w,h);
  [e endEncoding];
  [cmd commit];[cmd waitUntilCompleted];
  if(cmd.error)fail(cmd.error.localizedDescription);
  const float* p=(float*)out.contents;
  for(int y=0;y<h;y++)for(int x=0;x<w;x++){
   float a=p[2*(y*w+x)],v=p[2*(y*w+x)+1];
   if(!(a>=0.f&&a<=1.001f&&v>=0.f&&v<=1.001f))fail(@"Invalid occlusion");
   if(y<h/4||y>=3*h/4)continue;
   const int j=w/2-x;
   if(j<=0){front+=a;count[3]++;}
   if(j>2&&j<10){near+=a;count[0]++;}
   if(j>=h/15&&j<h/13){edge+=a;count[1]++;}
   if(j>w/3){far+=a;count[2]++;}
  }
 }
 near/=count[0];edge/=count[1];far/=count[2];front/=count[3];
 printf("%dx%d, height %.3f m. Contact %.4f, edge %.4f, far %.4f, front %.4f\n",w,h,offset,near,edge,far,front);
 if(!(front>.996&&far>.997))fail(@"Occlusion crossed a depth boundary");
 if(!offset&&near<.997)fail(@"Flat surface self-shadow");
 if(offset>.1f&&!(near<.855&&edge>near+.096&&far>edge))fail(@"Lost shadow at panel");
}
int main(){
 @autoreleasepool{try{
  auto d=MTLCreateSystemDefaultDevice();if(!d)return 2;
  auto root=@"build/ready";
  auto src=[@"#include <metal_stdlib>\nusing namespace metal;\n" stringByAppendingString:
   [readFile(root,@"Uniform.inc") stringByAppendingString:readFile(root,@"autumn.metal")]];
  src=[src stringByAppendingString:@R"(
kernel void inspect(constant Frame& f [[buffer(0)]],device float2* out [[buffer(1)]],
 depth2d<float> depth [[texture(1)]],texture2d<half,access::read> detail [[texture(2)]],uint2 k [[thread_position_in_grid]]){
 float2 uv=(float2(k)+.5f)*f.viewRect.zw;
 float z=eyeZ(depth.sample(pointClamp,uv),f);
 float2 q=contactAt(k,viewRay(uv,f),z,float3(0,0,-1),f,detail);
 out[k.y*uint(f.viewRect.x)+k.x]=float2(mix(1.f,q.x,q.y),q.y);
}
)"];
  NSError* err=nil;
  auto lib=[d newLibraryWithSource:src options:nil error:&err];
  if(!lib)fail(err.localizedDescription);
  auto q=[d newCommandQueue];auto draw=program(d,lib,@"sampleContact"),look=program(d,lib,@"inspect");
  test(d,q,draw,look,448,288,0.f);
  test(d,q,draw,look,720,480,.145f);
  test(d,q,draw,look,1151,647,.15f);
  return 0;
 }catch(const std::exception& e){fprintf(stderr,"Contact: %s\n",e.what());return 1;}}
}
