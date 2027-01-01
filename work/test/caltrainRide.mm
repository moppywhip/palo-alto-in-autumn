// Exercise the same JSCore calls that service the platform key, rider's
// camera and moving mesh. This also catches stale or truncated tick arrays
// between the packaged scene and native crossing hardware.
#include "../mac/Renderer.hh"

struct Journey {
 City& c;
 float time=57.0f;
 void frame(float dt=1.f/30,float x=0,float z=0,float yaw=0){
  @autoreleasepool{
   c.tick(dt,x,z,yaw,0,16);
   time+=dt;
   c.actors(time);
  }
 }
 void platform(int from){
  NSString *key=from==3?@"walk:rail-palo":@"walk:rail-cal";
  int i=0;
  for(NSDictionary* t in c.targets){
   if([t[@"id"] isEqual:key])break;
   i++;
  }
  if(i>=c.targets.count)fail(@"Missing Explore stop for Caltrain");
  c.go(i);c.actors(time);frame();
  if(c.platform!=from||c.shuttle||c.seated)fail(@"Missing platform on arrival");
  if(!c.boarding){
   c.waitForCaltrain(time);
   const float offset=c.railOffset;
   if(!(offset>=0&&offset<207.f))fail(@"Service clock out of range");
   for(int n=0;n<1400&&!c.boarding;n++){
    frame();
    if(n==5)c.waitForCaltrain(time);
    if(fabsf(c.railOffset-offset)>.0003f)fail(@"Changed the selected train while waiting");
   }
  }
  if(!c.boarding)fail(@"Train did not call at this stop");
 }
 void start(int from){
  platform(from);
  if(!c.boarding||!c.sit()||!c.seated||c.shuttle!=7-from||c.atPlatform!=from)
   fail(@"Could not board Caltrain at open doors");
 }
 // Ordinary keyboard movement, with no seat command for boarding or
 // alighting. Both Explore targets face the forward door of car four.
 void walk(int from){
  platform(from);
  auto move=[&](int n,float x=0,float z=0){
   for(int i=0;i<n;i++)frame(1.f/30,x,z);
  };
  move(58,0,1);
  if(c.trainCar!=4||c.third||c.shuttle!=7-from||c.p.y<2.45f||c.p.y>2.55f)fail(@"Walk-in boarding failed");
  move(74,1);
  if(![c.trainLevel isEqual:@"Landing"])fail(@"No level landing at the stair turn");
  move(21,0,-1);
  move(128,-1);
  move(10);
  if(![c.trainLevel isEqual:@"Upper level"]||c.windowSeat!=1||c.p.y<4.55f||c.p.y>4.65f)
   fail(@"Could not reach the upper window row");
  const float seatZ=c.p.z;
  if(!c.sit())fail(@"Could not take the upper window seat");
  move(40);
  if(c.windowSeat!=2||c.p.y>4.27f||c.p.y<4.19f)fail(@"Upper seat height incorrect");
  c.coachView();
  float3 arm={};float drift=0;
  int count=0;
  float loaded=-1e6f;
  while(c.shuttle&&c.atPlatform!=7-from&&count<5600){
   if(c.dev&&fabsf(c.p.z-loaded)>16.f){c.load(90,3,true);loaded=c.p.z;}
   frame();
   if(!c.third||c.trainCar!=4||c.windowSeat!=2)fail(@"Lost upper ride");
   auto off=c.lens().pos()-c.p.pos();
   if(count>0)drift=std::max(drift,length(off-arm));
   arm=off;count++;
  }
  if(count>=5600||fabsf(c.p.z-seatZ)<2580||drift>.07f)fail(@"Upper deck journey failed");
  c.coachView();frame();
  // The train waits for a passenger to return downstairs, even when
  // the nominal departure would have gone past the playable area.
  move(410);
  if(c.atPlatform!=7-from||!c.shuttle)fail(@"Lost arrival while upstairs");
  if(!c.sit())fail(@"Could not leave window seat");
  move(40);
  const float inward=from==3?-.001f:float(M_PI);
  frame(1.f/30,0,0,inward-c.p.a);
  move(128,1);move(8);
  if(![c.trainLevel isEqual:@"Landing"])fail(@"Could not come back downstairs");
  move(22,0,1);move(74,-1);move(10);
  if(!c.atTrainDoor)fail(@"No way off train at lower door");
  move(62,0,-1);
  if(c.seated||c.shuttle||c.trainCar||c.platform||fabsf(c.p.y-2.091f)>.052f)
   fail(@"Walk-out alighting failed");
  printf("Walked %d to %d via upper deck, %d exterior frames, drift %.4f m, exit %.2f %.2f\n",
         from,7-from,count,drift,c.p.x,c.p.z);
 }
 void ride(int from,bool skip){
  start(from);
  const float began=time,offset=c.railOffset;
  float travel=0,dy=0,step=0,far=0,side=0;
  int count=0,exterior=0;
  bool left=false,doors=false;
  float3 prior={};float maxDrift=0,loaded=-1e6f;
  while(c.shuttle&&time<began+195.f){
   float3 last=c.p.pos();
   if(c.dev&&fabsf(last.z-loaded)>16.f){
    c.load(90,3,true);loaded=last.z;
   }
   if(count==175||(doors&&c.third))c.coachView();
   frame();
   if(!c.shuttle)break;
   if(!c.atPlatform)left=true;
   if(c.atPlatform==7-from)doors=true;
   if(skip&&time>began+21.f){
    if(!left||c.atPlatform||c.sit()||c.seated||c.shuttle)fail(@"Skipping did not alight");
    if(fabsf(c.railOffset-offset)<.01f)fail(@"Skip did not update the crossing clock");
    frame();
    break;
   }
   if(c.third)exterior++;
   const float ds=length(last.xz-c.p.pos().xz);
   dy=std::max(dy,fabsf(c.p.y-last.y));step=std::max(step,ds);
   travel+=ds;
   float dist=999.f,lateral=0;
   float3 center={};
   for(auto& a:c.traffic)if(a.kind==4&&a.key==18){
    float dx=c.p.x-a.x,dz=c.p.z-a.z;
    float gap=hypotf(dx,dz);
    if(gap>=dist)continue;
    dist=gap;center={a.x,a.y+2.118f,a.z};
    lateral=fabsf(dz*cosf(a.angle)-dx*sinf(a.angle));
   }
   if(c.third){
    float3 arm=c.lens().pos()-center;
    if(fabsf(length(arm)-23.19f)>.012f)fail(@"Train camera pulled in");
    if(exterior>1)maxDrift=std::max(maxDrift,length(arm-prior));
    prior=arm;
   }
   // Both trains pass one another near the middle of the trip.
   if(left&&!doors)side=std::max(side,lateral);
   far=std::max(far,dist);
   if(dist>12.f)fail(@"Middle carriage missing beneath passenger");
   count++;
  }
  printf("Caltrain %d to %d%s, %.2fs, %d frames, %d outside, %.1fm travelled, peak %.3f m/step, %.3f m vertical, %.3f m offset, %.3f m from carriage centre\n",
         from,7-from,skip?" (skip)":"",time-began,count,exterior,travel,step,dy,side,far);
  printf("Largest frame-to-frame camera shift relative to train %.4f m\n",maxDrift);
  if(maxDrift>.07f)fail(@"Unstable exterior camera");
  if(!left||c.seated||c.shuttle||c.platform||fabsf(c.p.z-(from==3?2601.187f:-32.21f))>8.52f||
      (from==3?c.p.x> -198.3f:c.p.x< -209.2f)){
   fail([NSString stringWithFormat:@"Arrival at station failed at %.3f, %.3f (platform %d)",c.p.x,c.p.z,c.platform]);
  }
  // The return trip departs on the other side. On arrival the rider
  // must be on this train's platform, away from the reverse service.
  if(skip)return;
  if(!doors||exterior<720||travel<2580||travel>2690||step>.81f||dy>.132f||side>1.51f)
   fail(@"Unstable or incomplete Caltrain ride");
 }
};
int main(int argc,char** argv){
 @autoreleasepool{try{
  setvbuf(stdout,nullptr,_IOLBF,0);
  // Pass the resource folder followed by --scenery to load the actual
  // collision meshes while travelling through every catenary portal.
  bool scenery=argc>2&&!strcmp(argv[2],"--scenery");
  auto dev=scenery?MTLCreateSystemDefaultDevice():nil;
  if(scenery&&!dev)fail(@"Metal device unavailable");
  City city(dev,argc<2?@"build/ready":[NSString stringWithUTF8String:argv[1]]);
  std::unique_ptr<Renderer> renderer;
  if(scenery)renderer=std::make_unique<Renderer>(dev,city);
  Journey rail{city};
  rail.walk(3);
  rail.walk(4);
  rail.ride(3,false);
  rail.ride(4,false);
  rail.ride(3,true);
  rail.ride(4,true);
  rail.start(3);city.go(0);rail.frame();
  if(city.seated||city.shuttle||city.platform)fail(@"Fast travel left passenger on train");
  puts("Caltrain service clock, ride, platform and controls passed");return 0;
 }catch(const std::exception& e){fprintf(stderr,"Caltrain test failed: %s\n",e.what());return 1;}}
}
