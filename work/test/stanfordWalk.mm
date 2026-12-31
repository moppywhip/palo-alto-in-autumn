// Run third-person controls against the packaged survey with no window.
// Accept an explicit sequence of waypoints or ask the in-game guide.
// Compile with -DAUTUMN_TRAVEL_RENDERER to compare with full renderer setup.
#ifdef AUTUMN_TRAVEL_RENDERER
#include "../mac/Renderer.hh"
#else
#include "../mac/Stanford.hh"
#include "../mac/CampusReader.hh"

// Travel needs the same CampusWalk, parked vehicles and City::clearance
// geometry as Renderer, but never draws. Borrow the mapped survey and
// retain only reordered index buffers for tiles with clear glass.
struct TravelScene {
 vector<vector<uint32_t>> indices;
 void floors(CampusWalk& walk,NSData* data){
  CampusData survey(data);
  walk.surfaces.resize(survey.lines);
  memcpy(walk.surfaces.data(),survey.materials,survey.lines*sizeof(CampusWalk::Surface));
  walk.survey=data;
  auto& src=survey.src;
  if(uintptr_t(src.begin)%alignof(Vertex)){
   // Legacy OVAL0001 files can end the image section between words.
   walk.survey=[NSData dataWithBytes:src.begin length:src.end-src.begin];
   src=SurveyCursor(walk.survey);
  }
  walk.runs.reserve(1070000);
  walk.cells.reserve(204000);
  for(uint32_t i=0;i<survey.count;i++){
   const auto tile=survey.tile();
   auto v=(const Vertex*)tile.vertices;
   auto ix=(const uint32_t*)tile.indices;
   tile.validate(v,ix,survey.lines);
   // Stanford::load moves glass to the end, preserving both orders.
   // Replicate that before addFloor groups triangles into 16-face runs.
   vector<uint32_t> panes;
   for(auto it=ix;it<ix+tile.m;it+=3){
    const auto& a=v[*it];
    if(walk.surfaces[(int(a.mat)+64)*256+a.ao].detail==Stanford::clearGlass){
     if(panes.empty())indices.emplace_back(ix,it);
     panes.insert(panes.end(),it,it+3);
    }else if(!panes.empty())indices.back().insert(indices.back().end(),it,it+3);
   }
   if(!panes.empty()){
    indices.back().insert(indices.back().end(),panes.begin(),panes.end());
    ix=indices.back().data();
   }
   walk.addFloor(v,ix,tile.m);
  }
  src.finish();
 }
 void load(City& city){
  auto base=city.base;
  if([NSFileManager.defaultManager fileExistsAtPath:path(base,@"grove.bin")])
   loadPlants(mapFile(base,@"grove.bin"),city.campus);
  if([NSFileManager.defaultManager fileExistsAtPath:path(base,@"campus.bin")]){
   floors(city.campus,mapFile(base,@"campus.bin"));
   if(!city.campus.paths.empty())campusParking(city.base,city.campus,&city.parked);
  }
  // City::clearance tests model 10*key+1 for parked and moving cars.
  // Keep every catalog entry at that level, including shuttles.
  constexpr int level=1;
  for(NSNumber* ident in city.catalog)@autoreleasepool{
   int key=ident.intValue;
   MeshArchive::Record src;
   auto shape=city.archive.read(MeshArchive::Actor,key,level,src)?city.mesh(nil,&src):
     city.mesh([city.game invokeMethod:@"asset" withArguments:@[ident,@(level)]]);
   if(key<12){
    auto file=mapFile(base,[NSString stringWithFormat:@"%02d.car",key]);
    shape=vehicleMesh(city.dev,file,key,level,shape);
   }
   city.models[key*10+level]=shape;
  }
 }
};
#endif
#include <iomanip>
#include <sstream>
#include <iostream>
static int trip(City& city,const std::string& input){
 std::istringstream in(input);
 std::string name,target;int bike,hz,goal=-1;float x,z;
 if(!(in>>name)||name[0]=='#')return 0;
 auto bad=[&](const char *why){fprintf(stderr,"%s: %s (%s)\n",name.c_str(),why,target.c_str());return 1;};
 if(!(in>>bike>>hz>>std::quoted(target)>>x>>z)||hz<10||hz>240||(bike!=0&&bike!=1))
  return bad("invalid trip");
 // Names stay stable as the directory grows. Numeric indices are still
 // useful for ad hoc probes against an older app.
 if(target!="-1"){
  if(!target.empty()&&target.find_first_not_of("0123456789")==std::string::npos){
   const auto n=std::strtoul(target.c_str(),nullptr,10);
   if(n>=city.targets.count)return bad("destination out of range");
   goal=int(n);
  }else{
   NSString *key=[NSString stringWithUTF8String:target.c_str()];
   for(NSUInteger i=0;i<city.targets.count;i++)if([city.targets[i][@"id"] isEqualToString:key]){
    if(goal>=0)return bad("duplicate destination");
    goal=int(i);
   }
   if(goal<0)return bad("unknown destination");
  }
 }
 vector<float2> route={float2{x,z}};
 while((in>>std::ws)&&!in.eof()){
  if(!(in>>x>>z))return bad("invalid waypoint");
  route.push_back(float2{x,z});
 }
 if((goal<0)==(route.size()==1))return bad("expected a destination or explicit waypoints");
 auto a=route.front();float dt=1.f/hz;int flags=16|(bike?1:0);
 city.view(a.x,a.y,2.768f,.075f);city.load(50,3,true);
 for(int i=0;i<12;i++)city.tick(dt,0,0,0,0,flags,1);
 if(goal>=0){
  double time=seconds();
  if(city.guide(goal)!=1){printf("%s %d could not plan trip to %d\n",name.c_str(),bike,goal);return 1;}
  printf("  %s guide %.1fms %zu waypoints, %.1fm\n",name.c_str(),(seconds()-time)*1e3,city.route.count,city.total);
  if(getenv("AUTUMN_PRINT_ROUTE")){
   NSData* data=[NSJSONSerialization dataWithJSONObject:city.route options:0 error:nil];
   printf("%s %.*s\n",name.c_str(),int(data.length),(const char*)data.bytes);
   return 0;
  }
  a={[city.targets[goal][@"x"] floatValue],[city.targets[goal][@"z"] floatValue]};
  route.push_back(a);
 }
 float distance=0,dy=0,eye=0,stall=0;float2 prev=city.p.pos().xz;
 int n=0,step=1;auto start=seconds();
 double worst=0;
 // A continuous clock keeps the traffic light phase, passing cars and
 // waiting times consistent through a sequence of short crossing tests.
 static double trafficClock=81;
 const bool continuous=getenv("AUTUMN_CONTINUOUS_TRAFFIC")!=nullptr;
 const double initial=continuous?trafficClock:81;
 const bool populated=getenv("AUTUMN_TRAVEL_PEOPLE")!=nullptr;
 const bool traceCamera=getenv("AUTUMN_CAMERA_TRACE")!=nullptr;
 float gap=4,nearX=0,nearZ=0,wheels=4,wheelX=0,wheelZ=0;
 int closest=-1;
 float threshold=bike?.43f:.185f;
 while(step<route.size()&&n<hz*2100){@autoreleasepool{
  float3 p=city.p.pos();auto lens=city.lens().pos();
  float da=0;
  if(goal>=0){if(!city.guiding)break;}
  else{
   const float2 d=route[step]-p.xz;
   if(length_squared(d)<sq(threshold)){step++;continue;}
   const float turn=atan2f(d.y,d.x)-city.p.a;
   da=atan2f(sinf(turn),cosf(turn));
  }
  auto t=seconds();
  city.tick(dt,0,goal>=0?0:1,da,0,flags,1);n++;
  auto next=city.p.pos();
  worst=std::max(worst,seconds()-t);
  float disp=length(next.xz-p.xz);
  if(!simd_all(simd_abs(next)<1.e4f)||disp>std::max(1.f,14.f*dt)||fabsf(next.y-p.y)>.59f){
   printf("%s position changed unexpectedly at %.3f %.3f, moved %.2f, height %.2f\n",name.c_str(),p.x,p.z,disp,next.y-p.y);return 1;
  }
  if(traceCamera&&n>8&&length(lens-city.lens().pos())>std::max(eye,.52f)){
   for(auto a:city.traffic)if(a.kind==2&&length(p.xz-float2{a.x,a.z})<8.f)
    printf("  close vehicle [%d] %d at %.3f %.3f %.3f heading %.3f speed %.3f\n",n,a.key,a.x,a.y,a.z,a.angle,a.data[2]);
  }
  if(populated){
   if(continuous)trafficClock=initial+n*dt;
   city.actors(initial+n*dt);
   // The player is actor 64 on foot and 65 while riding. Compare
   // against pedestrians' actual feet on the same floor.
   // Sample the contact patches used by Footfall.hh. The rider turns
   // independently of the camera, especially when a route bends.
   float2 axle={0,0};
   if(bike)for(const auto& a:city.traffic)if(a.kind==5&&a.key==65){
    axle=.552f*a.scale*float2{cosf(a.angle),sinf(a.angle)};
    break;
   }
   for(const auto& actor:city.traffic){
    if(actor.kind!=5||actor.key==64||actor.key==65||actor.y<next.y-2.47f||actor.y>next.y-.91f)continue;
    const auto delta=next.xz-float2{actor.x,actor.z};
    const float d=length(delta);
    const bool riding=actor.key>=40&&actor.key<=43;
    if((bike||riding)&&d<2.4f){
     const auto other=riding?.552f*actor.scale*float2{cosf(actor.angle),sinf(actor.angle)}:float2{0,0};
     for(int i=-int(bike!=0);i<=int(bike!=0);i++)for(int j=-int(riding);j<=int(riding);j++){
      if(!i&&!j)continue;
      const float dist=length(delta+float(i)*axle-float(j)*other);
      if(dist<wheels){wheels=dist;wheelX=next.x;wheelZ=next.z;}
     }
    }
    if(d>=gap)continue;
    gap=d;nearX=next.x;nearZ=next.z;closest=actor.key;
   }
  }
  distance+=disp;
  dy=std::max(dy,fabsf(p.y-next.y));
  if(n>8&&fabsf(da)<.017f){
   float delta=length(lens-city.lens().pos());
   if(delta>std::max(eye,.52f)&&traceCamera){
    float3 end=city.lens().pos();
    printf("  camera %s [%d] player %.2f %.2f yaw %.3f, %.2f m from (%.2f %.2f %.2f) to (%.2f %.2f %.2f)\n",
      name.c_str(),n,next.x,next.z,city.p.a,delta,lens.x,lens.y,lens.z,end.x,end.y,end.z);
   }
   eye=std::max(eye,delta);
  }
  if(length_squared(next.xz-prev)<.16f)stall+=dt;
  else{stall=0;prev=next.xz;}
  if(stall>3.0f)break;
  if(n%(hz*3)==0)city.load(50,3,true);
 }}
 bool done=goal>=0?!city.guiding&&length(city.p.pos().xz-route.back())<.7f:step==route.size();
 printf("%s %s %dHz %s at %.2f %.2f y=%.2f %s. %.1fm, %d frames, peak step %.3fm vertical %.3fm camera, %.2fms tick peak, %.2fs\n",
   name.c_str(),bike?"ride":"walk",hz,done?"OK":"BLOCKED",city.p.x,city.p.z,city.p.y,city.where.UTF8String,distance,n,dy,eye,worst*1e3,seconds()-start);
 if(!done)printf("  leg %d to %.2f %.2f, %.2fm left, stall %.1fs\n",step,route[step].x,route[step].y,city.left,stall);
 if(populated&&closest>=0)printf("  closest encounter %.3fm near %.2f %.2f (actor %d)\n",gap,nearX,nearZ,closest);
 if(wheels<4)printf("  wheel clearance %.3fm near %.2f %.2f\n",wheels,wheelX,wheelZ);
 // Ignore deliberate turns on manual test legs. For guided trips leave
 // room for the lens to travel its arc through a bend, but catch a
 // several-metre pop when an obstruction comes between rider and lens.
 const char *limit=getenv("AUTUMN_CAMERA_MPS");
 const double budget=limit?atof(limit):27.0;
 bool snap=eye*hz>budget;
 if(snap)printf("  camera exceeded %.2f m/s at %.2f m/s\n",budget,eye*hz);
 return !done||snap||(populated&&(gap<.54f||wheels<.36f));
}
int main(int argc,char**argv){
 @autoreleasepool{try{
  auto dev=MTLCreateSystemDefaultDevice();if(!dev)return 2;
  City city(dev,argc<2?@"build/ready":[NSString stringWithUTF8String:argv[1]]);
#ifdef AUTUMN_TRAVEL_RENDERER
  Renderer renderer(dev,city);
#else
  TravelScene travel;
  @autoreleasepool{travel.load(city);}
#endif
  int issues=0;
  std::string text;
  while(std::getline(std::cin,text)){
   @autoreleasepool{issues+=trip(city,text);fflush(stdout);}
  }
  return issues>0;
 }catch(const std::exception& e){fprintf(stderr,"Travel test failed: %s\n",e.what());return 1;}}
}
