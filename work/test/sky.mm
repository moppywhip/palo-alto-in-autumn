// Sample a full hemisphere at equal solid angles. This has no camera,
// buildings or temporal accumulation. Compare direct and reflected clouds,
// frozen and drifting coverage, framerate continuity and all four presets.
#include "../mac/Renderer.hh"
#include <cstdio>
static const char* probe=R"SKY(
kernel void inspectSky(constant Frame& f [[buffer(0)]],device float4* pixels [[buffer(1)]],
 texture3d<half> field [[texture(0)]],uint2 id [[thread_position_in_grid]]){
 float y=.095f+.905f*(float(id.y)+.5f)/float(f.viewRect.y);
 float a=(float(id.x)+.5f)*6.283185307f/f.viewRect.x;
 float t=sqrt(1.f-y*y);
 float3 dir=float3(cos(a)*t,y,sin(a)*t);
 float4 v=cumulus(dir,f.eyeTime.xyz,field,f,false);
 float4 w=cumulus(dir,f.eyeTime.xyz,field,f,true);
 float3 rgb=skyColor(dir,f,field);
 pixels[id.x+id.y*uint(f.viewRect.x)]=float4(v.a,w.a,dot(rgb,float3(.2126,.7152,.0722)),v.r);
}
)SKY";
int main(){
 @autoreleasepool{try{
  auto d=MTLCreateSystemDefaultDevice();if(!d)return 2;
  auto q=[d newCommandQueue];NSError* e=nil;
  auto src=[@"#include <metal_stdlib>\nusing namespace metal;\n" stringByAppendingString:[readFile(@"build/ready",@"Uniform.inc") stringByAppendingString:readFile(@"build/ready",@"autumn.metal")]];
  auto lib=[d newLibraryWithSource:[src stringByAppendingString:[NSString stringWithUTF8String:probe]] options:nil error:&e];
  if(!lib)fail(e.localizedDescription);
  Clouds cloud;
  cloud.setup(d,lib);
  Frame prev={};
  prev.eyeTime.w=78;prev.breeze.x=34;
  if(breeze(81,false,prev,true)!=34||breeze(81,true,prev,true)!=37)return 1;
  auto sample=program(d,lib,@"inspectSky");
  constexpr int w=768,h=192,N=w*h;
  auto out=buffer(d,N*sizeof(float4),@"Hemispherical sky samples");
  auto read=[&](int preset,float t,bool wind=true,float x=0.f){
   auto& s=timesOfDay[preset];
   Frame f={};
   f.horizon=vec4(s.horizon);f.zenith=vec4(s.zenith);f.sky=vec4(s.sky);f.day=vec4(s.direct);
   f.fog=vec4(s.fog);f.mood={s.dusk,s.gold,s.warmth,wind?1.f:0.f};
   f.sun=vec4(normalize(s.angle));f.eyeTime={x,1.778f,0.f,t};
   f.breeze.x=breeze(t,wind,prev,false);
   f.viewRect={float(w),float(h),1.f/w,1.f/h};f.film.w=3.f;
   Cmd cmd=[q commandBuffer];Coder enc=[cmd computeCommandEncoder];
   [enc setBytes:&f length:sizeof(f) atIndex:0];
   cloud.prepare(enc,preset);
   [enc setTexture:cloud.light atIndex:0];[enc setBuffer:out offset:0 atIndex:1];
   dispatch(enc,sample,w,h);
   [enc endEncoding];[cmd commit];[cmd waitUntilCompleted];
   if(cmd.error)fail(cmd.error.localizedDescription);
   auto p=static_cast<const float4*>(out.contents);
   return vector<float4>(p,p+N);
  };
  auto change=[&](const vector<float4>& a,const vector<float4>& b,int k){
   double total=0;
   for(int i=0;i<N;i++)total+=fabs(a[i][k]-b[i][k]);
   return total/N;
  };
  auto start=read(1,0);
  double coverage=0,opaque=0,refl=0;
  for(auto v:start){coverage+=v.x;opaque+=v.x>.945f;refl+=fabs(v.x-v.y);}
  printf("Average optical coverage %.3f, opaque %.3f, reflection disagreement %.4f\n",coverage/N,opaque/N,refl/N);
  if(coverage/N<.048||coverage/N>.645||opaque/N>.32||refl/N>.03)return 1;
  auto next=change(start,read(1,1.f/60),0);
  auto later=change(start,read(1,90),0);
  auto frozen=change(start,read(1,90,false),0);
  auto shift=change(start,read(1,0,true,.04f),0);
  printf("60 Hz step %.6f, 90 s drift %.4f, wind off %.7f, 4 cm motion %.6f\n",next,later,frozen,shift);
  if(next>.003||shift>.003||later<.036||frozen>1.e-6)return 1;
  for(int m=0;m<4;m++){
   auto sampled=read(m,0);
   double sum=0;
   for(auto v:sampled){
    for(int j=0;j<4;j++)if(!std::isfinite(v[j])||v[j]<0)return 1;
    sum+=v.z;
   }
   auto delta=change(start,sampled,3);
   printf("%s, mean %.3f, direct difference %.4f\n",timesOfDay[m].name.UTF8String,sum/N,delta);
   if(change(start,sampled,0)>.00001||(m!=1&&delta<=.001))return 1;
  }
  return 0;
 }catch(std::exception& ex){fprintf(stderr,"%s\n",ex.what());return 1;}}
}
