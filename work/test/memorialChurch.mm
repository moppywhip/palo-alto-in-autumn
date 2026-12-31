// Traverse the Quad with the packaged controller. The player enters the
// church through a moving door, never via a camera teleport or a waypoint.
#include "../mac/Renderer.hh"
#include "../mac/CampusReader.hh"

struct Visit {
 City& city;
 float dt;
 int flags;
 int frames=0;
 float peak=0;
 const float2 origin={-1968.68675108f,693.44999573f};
 const float2 u={-.38237551f,-.92400673f},v={-u.y,u.x};
 float2 point(float x,float z){return origin+u*x+v*z;}
 float2 local(float2 p){return {dot(p-origin,u),dot(p-origin,v)};}
 void check(bool ok,const char* what){
  if(ok)return;
  float2 at=local(city.p.pos().xz);
  fprintf(stderr,"%s at (%.3f, %.3f), y %.3f, frame %d, %s\n",what,at.x,at.y,
          city.p.y,frames,city.where.UTF8String);
  throw std::runtime_error(what);
 }
 void tick(float forward=0,float da=0,int extra=0){
  @autoreleasepool{
   float3 old=city.p.pos();
   city.tick(dt,0,forward,da,0,flags|extra,1);
   auto p=city.p.pos(),eye=city.lens().pos();
   check(simd_all(simd_abs(eye)<1e4f)&&simd_all(simd_abs(p)<1e4f),"Invalid camera or walker");
   check(length(p.xz-old.xz)<dt*11.5f+.002f,"Jump in plan");
   peak=std::max(peak,fabsf(old.y-p.y));
   check(fabsf(old.y-p.y)<.26f,"Step down");
   check(p.y>7.34f&&p.y<10.9f&&eye.y>6.61f,"Walked under slab");
   if(city.church)check(!city.cycling,"Riding inside the building");
   ++frames;
  }
 }
 void walk(float x,float z){
  auto target=point(x,z);
  for(int i=0;i<21/dt;i++){
   auto d=target-city.p.pos().xz;
   if(length(d)<.091f)return;
   float da=atan2f(d.y,d.x)-city.p.a;
   tick(1,atan2f(sinf(da),cosf(da)));
  }
  fprintf(stderr,"Going to %.3f, %.3f\n",x,z);
  check(false,"Blocked");
 }
 void rest(){
  for(int i=0;i<.47f/dt;i++)tick();
  auto start=city.p.pos();
  check(city.church==1&&city.bench&&city.sit(),"Missing aisle seat");
  for(int k=0;k<.52f/dt;k++)tick();
  check(city.seated&&city.bench,"Fell off bench");
  check(city.lens().y>8.39f&&city.lens().y<10.22f,"Bad camera height");
  for(int k=0;k<47;k++)tick(0,.026f);
  city.sit();tick();
  check(!city.seated&&length(city.p.pos()-start)<.038f,"Lost place in the aisle");
 }
 void rows(int side){
  int seated=0;
  for(int i=0;i<27;i++){
   float z=i<14?6.825f+1.03f*i:-22.12f+sqrtf(powf(14.686f+1.027f*(i-14),2.f)-1.04f);
   auto p=point(.484f*side,z);
   city.view(p.x,p.y,2.74922673f,0);
   tick();
   check(city.church==1&&city.bench&&city.sit(),"No Q from the runner");
   tick();
   if(!flags){
    auto at=local(city.lens().pos().xz);
    check(fabsf(at.x-side*1.382f)<.006f&&fabsf(at.y-z)<.039f,"Wrong pew");
   }
   city.sit();tick();
   check(!city.seated&&length(city.p.pos().xz-p)<.021f,"Moved on standing");
   seated++;
  }
  printf("%d aisle positions on side %d tested\n",seated,side);
 }
 void circuit(float sign){
  // From the marble apron, turn between the gallery pillar and the
  // radial pews, pass beneath the balcony, then circle behind the rows.
  const float2 turns[]={
   {0.000f,-10.780f},{5.549f,-10.732f},{6.857f,-12.970f},{9.949f,-12.969f},
   {10.590f,-11.727f},{10.929f,-10.844f},{11.113f,-10.158f},{11.732f,-9.447f},
   {13.045f,-8.431f},{14.481f,-6.978f},{16.079f,-5.017f},{16.665f,-3.489f},
   {16.125f,-2.610f},{14.780f,-1.636f},{13.267f,-1.091f},{12.552f,-0.918f},
   {12.057f,-1.008f},{11.412f,-1.633f},{10.866f,-2.117f},{8.613f,-4.259f},
   {6.412f,-8.038f},{5.258f,-10.323f},{0.000f,-10.770f},
  };
  for(auto q:turns){
   walk(sign*q.x,q.y);
   check(city.church!=0,"Left the floor in a side aisle");
   if(q.x>11)check(city.church==2,"Missing side aisle floorboards");
   if(sign>0.f&&q.x>16.5f){
    // The west arm has instruments and open floor in place of
    // the east arm's outer four rows.
    walk(18.423f,-4.431f);
    walk(19.873f,-4.574f);
    check(city.church==2,"Missing floor near the organ");
    walk(18.042f,-3.794f);
    walk(16.267f,-3.141f);
   }
  }
 }
 void visit(){
  int choice=0;
  for(NSDictionary* t in city.targets){if([t[@"id"] isEqualToString:@"quad"])break;choice++;}
  check(choice<city.targets.count,"Main Quad missing from map");
  city.go(choice);tick();
  for(int k=0;k<39/dt&&local(city.p.pos().xz).y>24.66;k++)tick(1);
  check(city.church==3,"Could not enter from the Quad");
  check([city.where isEqualToString:@"Memorial Church"],"Interior name");
  tick(1,0,1);
  walk(0,21.81);
  walk(-.427f,13.919f);
  rest();
  walk(.372f,-5.441f);
  rest();
  walk(.037f,-10.95f);
  walk(.037f,-16.14f);
  check(city.church==3&&fabsf(city.p.y-10.196f)<.063f,"Missing marble landing");
  walk(.04f,-12.785f);
  walk(0,-10.29f);
  circuit(-1);
  circuit(1);
  walk(0,5.56f);
  walk(0,16.68f);
  walk(0,25.01f);
  walk(0,32.53f);
  check(!city.church&&city.p.y<8.725f,"Missed return through bronze doors");
  printf("Memorial Church at %.0f Hz, %d frames, max height change %.3fm\n",1/dt,frames,peak);
 }
};

int main(int argc,char** argv){
 @autoreleasepool{try{
  NSString* base=argc>1?[NSString stringWithUTF8String:argv[1]]:@"build/ready";
  City city(nil,base);
  city.campusRoute.open(base);
  loadSurvey(mapFile(base,@"campus.bin"),city.campus);
  loadPlants(mapFile(base,@"grove.bin"),city.campus);
  campusParking(base,city.campus);
  for(int hz:{30,60,93}){
   Visit trip{city,1.f/hz,hz==30?0:16};
   trip.visit();
   if(hz==30){trip.rows(-1);trip.rows(1);}
  }
 }catch(const std::exception& e){fprintf(stderr,"%s\n",e.what());return 1;}}
}
