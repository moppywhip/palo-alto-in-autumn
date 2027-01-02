// Isolate spray from the rest of the scene. Same-time repeats must be
// deterministic even after a seek. Motion should redistribute light across
// the water, never blink a whole curtain off or overwrite view depth.
#include "../mac/Support.hh"
#include "../mac/Fountain.hh"

static constexpr int w=576,h=360;
static Frame lens(float3 eye,float3 dir){
 Frame f={};
 constexpr float near=.053f,far=750.f,a=near/(far-near),b=near*far/(far-near);
 constexpr float ty=.427f,tx=ty*w/h;
 auto clip=float4x4{float4{1/tx,0,0,0},float4{0,1/ty,0,0},float4{0,0,a,-1},float4{0,0,b,0}};
 f.clip=clip*viewFrom(eye,dir);
 f.proj={a,b,near,far};
 f.viewRect={w,h,1.f/w,1.f/h};
 f.up.w=.5f*h/ty;
 f.eyeTime=vec4(eye);
 f.sun=vec4(normalize(float3{.4f,1.f,.5f}));
 f.day={1.2f,1.08f,.923f,1.f};
 f.sky={.29f,.44f,.83f,1.f};
 f.horizon={.56f,.66f,.76f,1.f};
 return f;
}

struct Sample {
 vector<float> light;
 float total=0;
 float delta(const Sample& last)const{
  float sum=0;
  for(size_t i=0;i<light.size();i++)sum+=fabsf(light[i]-last.light[i]);
  return sum/std::max(total,1.f);
 }
};

int main(){
 @autoreleasepool{try{
  GPU dev=MTLCreateSystemDefaultDevice();
  if(!dev)fail(@"No Metal device");
  auto src=[@"#include <metal_stdlib>\nusing namespace metal;\n" stringByAppendingString:
            [readFile(@"build/ready",@"Uniform.inc") stringByAppendingString:readFile(@"build/ready",@"autumn.metal")]];
  NSError* err=nil;
  auto lib=[dev newLibraryWithSource:src options:nil error:&err];
  if(!lib)fail(err.localizedDescription);
  Fountain spray;spray.make(dev,lib);
  Queue queue=[dev newCommandQueue];
  auto hdr=texture(dev,@"Spray colour",w,h,HDR,Target);
  auto depth=texture(dev,@"Occluder",w,h,Depth,Target);
  auto ds=[MTLDepthStencilDescriptor new];ds.depthWriteEnabled=NO;
  ds.depthCompareFunction=MTLCompareFunctionGreater;
  auto test=[dev newDepthStencilStateWithDescriptor:ds];
  auto pixels=buffer(dev,w*h*8,@"Spray samples");
  auto draw=[&](Frame f,float t,bool hidden=false){
   @autoreleasepool{
    f.eyeTime.w=t;
    auto cmd=[queue commandBuffer];
    auto d=[MTLRenderPassDescriptor renderPassDescriptor];
    auto a=d.colorAttachments[0];
    a.texture=hdr;a.loadAction=MTLLoadActionClear;a.storeAction=MTLStoreActionStore;
    a.clearColor=MTLClearColorMake(0.,0.,0.,7.75);
    d.depthAttachment.texture=depth;
    d.depthAttachment.loadAction=MTLLoadActionClear;
    d.depthAttachment.storeAction=MTLStoreActionStore;
    d.depthAttachment.clearDepth=hidden?1.:0.;
    [[cmd renderCommandEncoderWithDescriptor:d] endEncoding];
    spray.draw(spray.visible(f),cmd,f,hdr,depth,test);
    auto blit=[cmd blitCommandEncoder];
    [blit copyFromTexture:hdr sourceSlice:0 sourceLevel:0 sourceOrigin:MTLOriginMake(0,0,0)
            sourceSize:MTLSizeMake(w,h,1) toBuffer:pixels destinationOffset:0
            destinationBytesPerRow:w*8 destinationBytesPerImage:w*h*8];
    [blit endEncoding];[cmd commit];[cmd waitUntilCompleted];
    if(cmd.error)fail(cmd.error.localizedDescription);
    Sample s;
    s.light.resize(w*h);
    auto p=(const __fp16*)pixels.contents;
    for(int i=0;i<w*h;i++,p+=4){
     if(float(p[3])!=7.75f)fail(@"Spray overwrote depth in HDR alpha");
     float e=float(p[0])+float(p[1])+float(p[2]);
     if(!std::isfinite(e)||e<0)fail(@"Invalid spray radiance");
     s.light[i]=e;s.total+=e;
    }
    return s;
   }
  };
  const float3 claw={-2079.081f,13.26f,901.078f},urn={-2099.656f,11.79f,852.685f};
  const auto v=normalize(float3{.397239f,0,.917715f});
  auto check=[&](Frame f,unsigned want,const char* name){
   if(spray.visible(f)!=want)fail(@"Wrong fountain in view");
   auto first=draw(f,23.f),last=first;
   float lo=first.total,hi=lo,maxJump=0,minMotion=1;
   for(int i=1;i<=90;i++){
    auto s=draw(f,23.f+i/60.f);
    lo=std::min(lo,s.total);hi=std::max(hi,s.total);
    maxJump=std::max(maxJump,fabsf(s.total-last.total)/std::max(s.total,1.f));
    minMotion=std::min(minMotion,s.delta(last));
    last=std::move(s);
   }
   printf("%s 90 intervals, light %.1f..%.1f, peak change %.2f%%, least motion %.4f\n",
          name,lo,hi,100*maxJump,minMotion);
   if(lo<30||maxJump>.04f||hi>lo*1.12f||minMotion<.003f)fail(@"Missing, unstable or frozen spray");
   if(draw(f,23.f).delta(first)>.00001f)fail(@"Water changed on replay");
   if(draw(f,23.f,true).total!=0)fail(@"Spray crossed the depth buffer");
  };
  check(lens(urn+v*6.4f,-v),Fountain::oldUnion,"Old Union");
  check(lens(claw-v*14.f,v),Fountain::white,"White Plaza");
  if(spray.visible(lens(claw+v*8.f,-v))!=(Fountain::oldUnion|Fountain::white)||
     spray.visible(lens(claw+v*8.f,v))||spray.visible(lens(claw+v*160.f,-v)))fail(@"Fountain culling");
  return 0;
 }catch(const std::exception& e){fprintf(stderr,"Fountain check failed: %s\n",e.what());return 1;}}
}
