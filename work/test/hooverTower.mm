// Drive the actual JavaScriptCore walker, camera and moving car on the
// shipped triangles. No display, Metal allocations or clock waits.
#include "../mac/Renderer.hh"
#include "../mac/CampusReader.hh"
#include <cstdio>

struct TowerWalk {
 City& city;
 float dt,clock=30,highest=0,peak=0;
 int flags,n=0,cabinFrames=0;
 float2 origin={-1696.246852f,874.962832f};
 const float angle=-1.986021522f;
 const float2 u={cosf(angle),sinf(angle)},v={-u.y,u.x};
 float2 point(float x,float z){return origin+u*x+v*z;}
 float2 local(float2 p){return {dot(p-origin,u),dot(p-origin,v)};}
 void check(bool ok,const char* what){
  if(ok)return;
  auto p=local(city.p.pos().xz);
  fprintf(stderr,"%s at local %.3f, %.3f   y %.3f   t %.3f   %s\n",what,p.x,p.y,
          city.p.y,clock-30,city.where.UTF8String);
  throw std::runtime_error(what);
 }
 void checkLift(float3 p){
  city.actors(clock);
  int parts=0,lamps=0,left=0,right=0;
  for(auto& a:city.traffic){
   if(a.key<160||a.key>163)continue;
   auto rp=local({a.x,a.z});
   float u=rp.x+3.358f,v=rp.y+22.677f;
   float level=p.y-1.636f;
   check(a.kind==7&&fabsf(a.angle-angle)<.0001f,"Car alignment");
   if(a.key==160){
    check(fabsf(a.y-level)<.005f&&hypotf(u,v)<.004f,"Car floor detached");
    parts++;
   }else if(a.key==163){
    float offset=.923f*(.5f-(level-6.045f)/59.4943f);
    check(fabsf(v-.735f)<.001f&&fabsf(a.y-level)<.005f&&
          fabsf(u-offset)<.002f,"Floor indicator");
    lamps++;
   }else{
    float opening=fabsf(u)-.284f;
    check(opening>-.001f&&opening<.509f,"Door out of range");
    if(std::min(fabsf(level-6.045f),fabsf(level-65.5393f))>.01f)
     check(opening<.003f,"Car opened between floors");
    if(a.key==161){check(u<0,"Reversed left door");left++;}
    else {check(u>0,"Reversed right door");right++;}
   }
  }
  check(parts==1&&lamps==1&&left==3&&right==3,"Incomplete elevator");
 }
 void tick(float fwd=0,float yaw=0,float tilt=0){
  @autoreleasepool{
   float3 prev=city.p.pos(),oldEye=city.lens().pos();
   bool third=city.third;
   float fov=city.lens().fov;
   city.tick(dt,0,fwd,yaw,tilt,flags,1);
   clock+=dt;n++;
   float3 p=city.p.pos(),eye=city.lens().pos();
   check(simd_all(simd_abs(eye)<1e4f)&&simd_all(simd_abs(p)<1e4f),"Nonfinite position");
   check(length(p.xz-prev.xz)<13.f*dt+.002f,"Jump in car");
   check(fabsf(p.y-prev.y)<10.11f*dt+.004f,"Discontinuous floor");
   if(city.tower!=City::outside){
    check(!city.cycling,"Riding indoors");
    flags&=~1;
   }
   highest=std::max(highest,p.y);
   if(third!=city.third&&city.tower!=City::outside){
    check(length(eye-oldEye)<8.f*dt+.052f,"Eye jumped at car entrance");
    check(fabsf(city.lens().fov-fov)<.21f,"Field of view jumped at car entrance");
   }
   if(city.tower==City::cabin){
    peak=std::max(peak,length(eye-oldEye));
    auto at=local(eye.xz);
    check(!city.third&&fabsf(at.x+3.358f)<.53f&&fabsf(at.y+22.677f)<.53f,
          "Eye escaped the cabin");
    check(!city.foot&&city.p.speed<.01f,"Walking during ride");
    checkLift(p);
    cabinFrames++;
   }
   if(city.tower==City::belfry){
    check(p.y>67.12f&&p.y<67.25f,"Lost the deck");
    check(eye.y>65.65f&&eye.y<71.7f,"Camera through the floor");
   }
  }
 }
 void to(float x,float z){
  const float2 target=point(x,z);
  for(int i=0;i<7.f/dt;i++){
   auto d=target-city.p.pos().xz;
   if(length(d)<.124f)return;
   float t=atan2f(d.y,d.x)-city.p.a;
   tick(1,atan2f(sinf(t),cosf(t)));
  }
  check(false,"Walk obstructed");
 }
 void board(bool up){
  for(int i=0;i<5.f/dt&&city.tower!=City::cabin;i++)tick(1);
  check(city.tower==City::cabin,"No car");
  for(int i=0;i<13.f/dt&&city.tower==City::cabin;i++)tick();
  check(city.tower==(up?City::belfry:City::lobby),"Wrong stop");
  check(cosf(city.p.a-angle-float(M_PI_2))>.999f,"Facing away from door");
  for(int i=0;i<.44f/dt;i++)tick();
  check(city.tower==(up?City::belfry:City::lobby),"Returned without leaving car");
 }
 void guideDown(){
  int goal=0;
  for(NSDictionary* t in city.targets){if([t[@"id"] isEqualToString:@"hoover"])break;goal++;}
  check(goal<city.targets.count,"Missing Hoover Tower on map");
  double time=seconds();
  check(city.guide(goal)==1,"No exit route from tower");
  double ms=1e3*(seconds()-time);
  printf("Guide %zu waypoints in %.1f ms from %s\n",city.route.count,ms,city.where.UTF8String);
  for(int i=0;i<87.f/dt&&city.guiding;i++)tick();
  float2 goalP={[city.targets[goal][@"x"] floatValue],[city.targets[goal][@"z"] floatValue]};
  check(!city.guiding&&city.tower==City::outside&&length(city.p.pos().xz-goalP)<.7f,"Guide failed to leave tower");
 }
 void gallery(float sign){
  // Walk both aisles past the benches and inspect the wall displays.
  to(sign*7.06f,-8.737f);
  check(city.tower==City::lobby,"Lost the gallery floor");
  check([city.where containsString:sign<0?@"Herbert Hoover":@"Lou Henry"],"Wrong gallery name");
  to(sign*12.8f,-8.701f);to(sign*14.534f,-8.495f);
  to(sign*14.534f,-11.717f);to(sign*10.286f,-11.717f);
  to(sign*10.286f,-8.737f);to(0,-8.737f);
 }
 void exitGallery(float sign,float z){
  float2 pos=point(0,-8.737f);
  city.view(pos.x,pos.y,angle,.03f);
  city.tick(dt,0,0,0,0,flags,1);
  // Approach the cases on foot. Never seed a position closer to the
  // glass than the player's actual body can reach.
  to(sign*7.06f,-8.737f);to(sign*14.545f,-8.703f);to(sign*14.545f,z);
  check(city.tower==City::lobby,"Outside the exhibits");
  guideDown();
 }
 void visit(){
  auto start=point(-.402f,.14f);
  city.view(start.x,start.y,angle-float(M_PI_2),.03f);
  // Equip the bicycle before measuring frame-to-frame motion.
  city.tick(dt,0,0,0,0,flags,1);
  to(-.403f,-4);to(0,-8.45f);
  gallery(-1.f);gallery(1.f);
  to(0,-15.445f);to(-3.358f,-18.689f);to(-3.358f,-20.31f);
  board(true);
  to(-3.358f,-19.782f);to(-1.283f,-18.27f);
  for(int i=0;i<8;i++){
   float a=float(i*M_PI_4),s=sinf(a),c=cosf(a);
   for(float r:{4.764f,6.21f,4.764f})to(-1.283f+s*r,-22.677f+c*r);
  }
  if(dt>.025f){
   guideDown();
  }else{
   to(-1.283f,-18.27f);to(-3.358f,-19.782f);to(-3.358f,-20.451f);
   board(false);
   to(-3.358f,-18.69f);to(0,-15.445f);to(0,-8.45f);
   if(dt<.013f)guideDown();
   else {to(.409f,-3);to(.409f,.168f);}
  }
  check(city.tower==City::outside,"Still inside after exiting");
  check(cabinFrames*dt>=21.5f&&cabinFrames*dt<21.9f,"Wrong travel time");
  printf("%.0f Hz, %d frames, %.2fs riding, high %.2f, peak %.3fm in car\n",
         1/dt,n,dt*cabinFrames,highest,peak);
 }
};
int main(int argc,char**argv){
 @autoreleasepool{try{
  NSString* base=argc>1?[NSString stringWithUTF8String:argv[1]]:@"build/ready";
  City city(nil,base);
  city.campusRoute.open(base);
  loadSurvey(mapFile(base,@"campus.bin"),city.campus);
  loadPlants(mapFile(base,@"grove.bin"),city.campus);
  campusParking(base,city.campus);
  for(int hz:{30,93,60}){
   TowerWalk trip{city,1.f/hz};
   trip.flags=hz==30?0:16|(hz==93);
   trip.visit();
   if(hz==60){trip.exitGallery(-1,-10.645f);trip.exitGallery(1,-13.268f);}
  }
 }catch(const std::exception& e){fprintf(stderr,"%s\n",e.what());return 1;}}
}
