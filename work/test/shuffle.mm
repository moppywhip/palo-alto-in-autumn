// Real stream, normal controls, close-up view of University between
// Emerson and Ramona. Optional 1280x800 BGRA movie frames on stdout.
#include "../mac/Renderer.hh"
#include "../mac/Audio.hh"
#include <cstdio>
static void require(bool ok,const char* issue){if(!ok)throw std::runtime_error(issue);}
static void checks(City& city){
 Audio sound;
 for(int i=0;i<8;i++){
  NSString *file=path(city.base,[NSString stringWithFormat:@"leaf%d.aif",i]);
  AVAudioFile *a=[[AVAudioFile alloc] initForReading:[NSURL fileURLWithPath:file] error:nullptr];
  require(a&&a.length>7800&&a.length<19200&&a.processingFormat.sampleRate==24000,"Missing dry leaf sound");
 }
 require(sound.soundFor(0,false,0)==-1,"Silent step made sound");
 require(sound.soundFor(.4f,false,.1)<5&&sound.soundFor(.7f,false,.18)<0,"Overlapping step sounds");
 require(sound.soundFor(.9f,true,.35)>=5&&sound.soundFor(1.6f,false,.7)>=5,"Wrong sound for a pile");
 // Two paving triangles, next to a bare road at y=0. Check both halves
 // of the quad, step up from the road and step down over the kerb.
 Leaves leaves;auto& floor=leaves.floor;
 floor.origin={-16,-16};
 floor.add({{0,-2},{2,-2},{2,2},0,2,-2,2,255,.144f,.152f,.152f});
 floor.add({{0,-2},{2,2},{0,2},0,2,-2,2,255,.144f,.152f,.144f});
 require(fabsf(floor.at({1,.95})-.148f)<1e-5f&&fabsf(floor.at({1,-1})-.148f)<1e-5f,"Grade discontinuity");
 require(floor.at({-.1,0})==0&&floor.at({17,0})<0,"Road or grid boundary");
 for(int hz:{20,30,60,120}){
  LooseBlade a,b;
  a.pos={-.03f,.015f,0};a.velocity={2,0,.4};
  b.pos={.03f,.152f,0};b.velocity={-2,.08f,.32};
  const float4 origin={.03,.152,0,.124};
  for(int i=0;i<hz*2;i++){
   leaves.advance(a,origin,1.f/hz);leaves.advance(b,origin,1.f/hz);
   require(a.pos.x<0,"Leaf climbed curb face");
   require(b.pos.y>=.0136f,"Leaf went below road");
  }
  require(a.asleep&&b.asleep&&a.pos.z>0&&b.pos.x<-.12f&&b.pos.y<.023f,"Unsettled at curb");
 }
 // Re-create a fallen actor at its original coordinates each frame,
 // as the emitter does. A second shoe can kick the new resting point.
 constexpr float dt=1.f/60;
 city.p.x=0;city.p.z=0;
 Actor a={73,.42f,.153f,0,0,0xbbaa99,.174f,3};
 auto toe=[&](float x,float z){
  leaves.trail={{{x-.074f,.179f,z},{x+.014f,.176f,z},{1,0},4.2f,false,true}};
 };
 toe(a.x,0);
 auto run=[&](float dt){
  city.traffic={a};leaves.landed(city,dt);
  const auto& r=city.traffic[0];
  return float3{r.x,r.y,r.z};
 };
 float3 first=run(dt);
 require(leaves.landings==1&&first.x>a.x&&city.dryLeaves>.1f,"Did not kick a newly fallen leaf");
 leaves.trail.clear();
 require(length(run(0)-first)<1.e-6f,"Simulation advanced when paused");
 auto q=first;
 for(int i=0;i<100;i++){
  auto prev=q;q=run(dt);
  const auto& r=city.traffic[0];
  require(length(prev-float3{r.data[4],r.data[5],r.data[6]})<1.e-6f,"Lost the last kick pose");
 }
 require(q.x>a.x+.14f&&q.y<.167f,"Fallen leaf did not stay down");
 toe(q.x,q.z);run(dt);require(leaves.footprints==2,"Second kick missed");
 city.traffic.clear();leaves.landed(city,dt);
 require(leaves.deposits.empty(),"Expired actor kept a pose");
 fprintf(stderr,"Curb, landing, pause, second kick, retirement and eight audio checks passed.\n");
}
int main(int argc,char** argv){
 @autoreleasepool{try{
  auto dev=MTLCreateSystemDefaultDevice();if(!dev)return 2;
  City city(dev,@"build/ready");Renderer r(dev,city);
  checks(city);
  r.setQuality(3);
  const int w=1280,h=800;
  auto target=texture(dev,@"Paving",w,h,Screen);
  const bool record=argc>1;
  for(int route:{0,1,2}){
   bool bike=route==1;
   float x=route==0?17.16f:route==1?43.31f:-13.00f;
   float z=route==0?-8.1f:route==1?-8.18f:-7.78f;
   city.view(x-(bike?6.5f:2.55f),z,0,.132f);
   r.invalidate();
   int flags=route==2?0:16|int(bike);
   float far=0,up=0;
   int brushed=r.leaves.brushed,prior=r.leaves.footprints+r.leaves.rolling;
   int poses=0,moving=0,sounds=0;
   for(int frame=-12;frame<150;frame++){@autoreleasepool{
    float dt=1.f/48;
    city.tick(dt,0,frame>=0&&frame<(bike?63:115),0,0,flags);
    city.third=true;city.observer=city.p;
    city.observer.x=x+.61f;city.observer.z=z-1.526f;city.observer.y=.788f;
    city.observer.a=1.9518f;city.observer.b=-.3297f;city.observer.fov=46;
    auto command=[r.queue commandBuffer];
    r.render(command,target,128.26f+route*10+dt*frame);
    sounds+=city.dryLeaves>0;
    for(const auto& q:r.leaves.poses){
     float travel=length(q.center.xyz-q.past.xyz);
     require(travel<.173f,"Jump in loose leaf trajectory");
     require(fabsf(length(q.rotation)-1.f)<.00005f,"Rotation is not a unit quaternion");
     require(q.center.y>=0&&q.center.y<.72f,"Loose leaf left the ground layer");
     if(travel>0)++moving;
     if(simd_all(simd_abs(q.origin.xz-float2{x,z})<1.5f)){
      far=std::max(far,length(q.center.xz-q.origin.xz));up=std::max(up,q.center.y-q.origin.y);
     }
     poses++;
    }
    Buffer pixels=record&&frame>=0&&route<2?Renderer::readPixels(command,target):nil;
    [command commit];[command waitUntilCompleted];
    if(command.error)fail(command.error.localizedDescription);
    if(pixels)fwrite(pixels.contents,w*h*4,1,stdout);
   }}
   int n=r.leaves.footprints+r.leaves.rolling-prior;
   fprintf(stderr,"Route %d x %.3f z %.3f, %d displaced (%d by player), %d positions (%d moving), %d contact frames, peak %.3f m across and %.3f m up\n",
    route,city.p.x,city.p.z,int(r.leaves.brushed)-brushed,n,poses,moving,sounds,far,up);
   require(n>0&&sounds>0,"No player interaction");
   require(poses&&moving>9&&up>.012f&&far>.058f,"No visible movement");
  }
  return 0;
 }catch(const std::exception& e){fprintf(stderr,"Pavement: %s\n",e.what());return 1;}}
}
