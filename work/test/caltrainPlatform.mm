// Replay each opening of both seven-car trains on the game's own
// moving clock. Obtain every door centre from the drawn coach transform,
// including the reversed model on the rear cab and the track curvature.
#include "../mac/Renderer.hh"

struct PlatformWalk {
 City& city;
 float time=0;
 int frames=0,doors=0;
 float entry=0,exit=0,nearby=99;
 static constexpr float dt=1.f/60;
 void tick(float x=0,float z=0){
  @autoreleasepool {
   city.tick(dt,x,z,0,0,16);
   city.actors(time+=dt);
   frames++;
  }
 }
 void check(int from){
  float due=from==3?6.f:123.52348f;
  const float station=from==3?-32.21f:2601.2f;
  time=due;
  NSString* key=from==3?@"walk:rail-palo":@"walk:rail-cal";
  int index=0;
  for(NSDictionary* t in city.targets){
   if([t[@"id"] isEqual:key])break;
   index++;
  }
  if(index==city.targets.count)fail(@"Missing station");
  city.go(index);city.actors(time);tick();
  if(city.dev)city.load(160,3,true);
  std::vector<Actor> cars;
  for(auto& a:city.traffic){
   if(a.kind==4&&fabsf(a.z-station)<82&&a.data[1]>.999f)cars.push_back(a);
  }
  if(cars.size()!=7)fail([NSString stringWithFormat:@"Found %lu vehicles on platform %d",cars.size(),from]);
  for(const auto& c:cars){
   if(fabsf(c.data[7]-(c.key==16?6.07f:5.25f))>.0001f)fail(@"Unregistered entrance");
   const float yaw=c.angle+(c.data[3]<0?float(M_PI):0),U=cosf(yaw),V=sinf(yaw);
   for(const float side:{-1.f,1.f}){
    for(const float look:{0.f,1.57f,3.14159f}){
     auto pos=[&](float offset){
      return float2{c.x+side*c.data[7]*U-offset*V,c.z+side*c.data[7]*V+offset*U};
     };
     time=due-3.42f;
     auto start=pos(3.054f);
     city.view(start.x,start.y,yaw-float(M_PI)*.5f+look,-.024f);
     city.actors(time);
     for(int j=0;j<11;j++)tick();
     if(!city.boarding||city.platform!=from)fail(@"No open door");
     float closest=99.f,a=0,b=0;
     auto walk=[&](float sign,float& high){
      float3 cam=city.lens().pos();
      tick(-sign*sinf(look),sign*cosf(look));
      high=std::max(high,length(city.lens().pos()-cam));
      if(!city.shuttle){
       const auto q=city.lens().pos();
       closest=std::min(closest,(q.z-c.z)*U-(q.x-c.x)*V);
      }
     };
     for(int i=0;i<103;i++)walk(1,a);
     if(!city.trainCar||city.third||city.p.y<2.45f||!city.atPlatform)
      fail([NSString stringWithFormat:@"No entry at station %d, %.3f yaw %.2f, player %.2f %.2f",from,start.y,look,city.p.x,city.p.z]);
     // Keep moving for a short time after the third-person view
     // returns. The last correction can otherwise outlast this test.
     for(int i=0;i<166;i++)walk(-1,b);
     if(city.shuttle||city.trainCar||!city.third||fabsf(city.p.y-2.091f)>.1f)
      fail([NSString stringWithFormat:@"No exit at station %d, %.3f yaw %.2f",from,start.y,look]);
     if(closest<1.68f||a>.222f||b>.222f)
      printf("Check %d z %.2f yaw %.2f, entry %.3f exit %.3f clearance %.3f\n",from,start.y,look,a,b,closest);
     entry=std::max(entry,a);exit=std::max(exit,b);nearby=std::min(nearby,closest);doors++;
    }
   }
  }
  printf("Station %d, total %d crossings %d frames, largest step %.3f on and %.3f off, camera %.3f from track\n",from,doors,frames,entry,exit,nearby);
 }
};

int main(int argc,char** argv){
 @autoreleasepool {
  setvbuf(stdout,nullptr,_IOLBF,0);
  auto dev=MTLCreateSystemDefaultDevice();
  if(!dev)fail(@"No Metal device for platform test");
  City city(dev,argc<2?@"build/ready":[NSString stringWithUTF8String:argv[1]]);
  auto render=std::make_unique<Renderer>(dev,city);
  PlatformWalk walk{city};
  walk.check(3);
  walk.check(4);
  if(walk.doors!=84)fail(@"Some doorways were skipped");
  if(walk.entry>.223f||walk.exit>.223f)fail(@"Platform camera jumped");
  if(walk.nearby<1.72f)fail(@"Platform camera crossed the side of the train");
 }
}
