// Exercise the real third-person camera beside fixed barriers. Test the
// same input patterns from each landing, including strafe, rotation,
// riding diagonally and pushing against a wall. Run after a native build.
#include "../mac/Renderer.hh"

int main(int argc,char **argv){
 @autoreleasepool{try{
  auto dev=MTLCreateSystemDefaultDevice();
  if(!dev)return 2;
  City city(dev,@"build/ready");
  // Like the playable app, construct the renderer before the first
  // teleport. It registers terrain, obstacles, trees and parked cars
  // with City. Without it the camera tests run below the campus floors.
  Renderer renderer(dev,city);
  if(city.campusRoute.costs&&city.campus.tiles.empty())throw std::runtime_error("Campus geometry unavailable");
  const int rate=argc>1?atoi(argv[1]):60;
  if(rate<24||rate>240)return 2;
  const int frames=6*rate;
  int tests=0,clips=0,jumps=0,large=0,bikeJumps=0;
  double distance=0,start=seconds(),tick=0;
  float peak=0,bikePeak=0;
  int diagnostics=0;
  auto travel=[&](int i,int k,int hz,int duration){@autoreleasepool{
   const float dt=1.f/hz;
   city.go(i);city.load(58,3,true);
   for(int j=0;j<16;j++)city.tick(dt,0,0,0,0,16);
   float3 last=city.lens().pos();
   const bool bike=k%4==2;
   const float forward=k<4?1:-1;
   const float strafe=k%4==0?0:k%4==1?.37f:bike?-.41f:1.f;
   const float turn=k%4==0?0:k%4==1?-.0025f:bike?.0035f:.011f;
   tests++;
   for(int j=0;j<hz*duration;j++){@autoreleasepool{
    if(bike&&(j+1)%((hz*5)/3)==0)city.load(63,3,true);
    float a=float(j)/(hz*6);
    float yaw=turn*forward*(1-cosf(a*6.283185f))*(60.f/hz);
    auto p=city.p.pos();
    auto before=seconds();
    // Suppress the first-person foot sway so this reconstruction of
    // the camera pivot is exact, including when riding.
    city.tick(dt,strafe,forward,yaw,0,bike?19:18);
    tick+=seconds()-before;
    auto eye=city.lens().pos();
    distance+=length(city.p.pos()-p);
    auto anchor=city.p.pos()-float3{0,bike?.306f:.264f,0};
    float step=length(eye-last);
    if(!std::isfinite(step))throw std::runtime_error("Nonfinite camera position");
    peak=std::max(peak,step);
    if(step>.5f)large++;
    if(bike){
     bikePeak=std::max(bikePeak,step);
     if(step>.5f)bikeJumps++;
    }
    bool crossed=length(eye-anchor)>.37f&&city.clearance(anchor,eye-anchor)<.995f;
    bool jumped=step>1.f;
    if((crossed||jumped||(hz>=60&&step>.5f))&&diagnostics++<12)
     printf("Place %d input %d frame %d at %d Hz, step %.3f m at %s%s\n",i,k,j,hz,step,vecString(city.p.pos()).UTF8String,crossed?" crosses geometry":"");
    clips+=crossed;jumps+=jumped;
    last=eye;
   }}
  }};
  // Default to the map stops. For the storefront edition of the same
  // test use e.g. 60 --visits or 120 --visits University. Map positions
  // and the folder order can change as new locations are added.
  const bool visits=argc>2&&strcmp(argv[2],"--visits")==0;
  if(argc>2&&!visits)return 2;
  NSString *street=argc>3?[NSString stringWithUTF8String:argv[3]]:nil;
  int ramona=-1;
  const int first=visits?(int)city.places.count:0;
  const int end=visits?(int)city.targets.count:(int)city.places.count;
  for(int i=first;i<end;i++){
   if(visits){
    NSDictionary *p=city.targets[i];
    if(street&&![p[@"street"] localizedCaseInsensitiveContainsString:street])continue;
    printf("Checking %d %s\n",i,[p[@"name"] UTF8String]);fflush(stdout);
   }else if([city.places[i][@"id"] isEqual:@"ramona"])ramona=i;
   for(int k=0;k<8;k++)travel(i,k,rate,6);
  }
  printf("%d walks and rides, %d frames, %.1f m at %d fps, %.3f ms/tick in %.2f s\n",tests,tests*frames,distance,rate,1e3*tick/(tests*frames),seconds()-start);
  printf("Over 0.5 m %d, over 1 m %d, peak step %.4f m, crossings %d\n",large,jumps,peak,clips);
  printf("Bicycle peak %.4f m, over 0.5 m %d\n",bikePeak,bikeJumps);
  if(!tests||clips||(rate>=60&&rate<=144&&large))return 1;
  if(visits)return 0;
  // Turning into the Ramona passage grazes a post at different points
  // in the shoulder movement depending on the display's refresh rate.
  if(ramona<0)return 1;
  peak=0;large=0;
  for(int hz:{60,75,82,90,96,100,110,120,130,144,165,180,220,240})
   travel(ramona,3,hz,3);
  printf("Ramona turns at 14 refresh rates, peak step %.4f m, %d crossings\n",peak,clips);
  if(clips||large)return 1;
  return 0;
 }catch(const std::exception& e){fprintf(stderr,"%s\n",e.what());return 1;}}
}
