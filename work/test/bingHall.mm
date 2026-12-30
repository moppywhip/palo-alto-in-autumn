// Traverse the lobby, sound locks, stairs and stage using the actual
// JavaScriptCore controller. Check the return trip as well as the descent.
#include "../mac/Renderer.hh"
#include "../mac/CampusReader.hh"

struct Recital {
 City& city;
 float dt;
 int flags;
 int frames=0;
 float clock=30,peak=0;
 const float angle=.951573f;
 const float2 origin={-1281.64338f,640.88152f};
 const float2 u={cosf(angle),sinf(angle)},v={-u.y,u.x};
 float2 point(float x,float z){return origin+u*x+v*z;}
 float2 local(float2 p){return {dot(p-origin,u),dot(p-origin,v)};}
 void check(bool ok,const char* what){
  if(ok)return;
  float2 at=local(city.p.pos().xz);
  fprintf(stderr,"%s at (%.3f, %.3f), y %.3f, clock %.3f, %s\n",what,at.x,at.y,
          city.p.y,clock-30,city.where.UTF8String);
  throw std::runtime_error(what);
 }
 void tick(float forward=0,float da=0,float db=0){
  @autoreleasepool{
   float3 old=city.p.pos();
   city.tick(dt,0,forward,da,db,flags,1);
   clock+=dt;
   auto p=city.p.pos(),eye=city.lens().pos();
   check(simd_all(simd_abs(eye)<1e4f)&&simd_all(simd_abs(p)<1e4f),"Invalid camera or walker");
   check(length(p.xz-old.xz)<dt*11.5f+.002f,"Jump in plan");
   peak=std::max(peak,fabsf(old.y-p.y));
   check(fabsf(old.y-p.y)<.263f,"Step down");
   check(p.y>-.76f&&p.y<4.31f&&eye.y> -2.213f,"Walked under slab");
   ++frames;
  }
 }
 void walk(float2 target){
  for(int i=0;i<13/dt;i++){
   auto d=target-city.p.pos().xz;
   if(length(d)<.093f)return;
   float da=atan2f(d.y,d.x)-city.p.a;
   tick(1,atan2f(sinf(da),cosf(da)));
  }
  auto q=local(target);
  fprintf(stderr,"Going to %.3f, %.3f\n",q.x,q.y);
  check(false,"Blocked on way to stage");
 }
 void chair(float x,float z,float base){
  // Reach the empty seat from the gap between two chairs. Verify Q,
  // looking around, and standing on exactly the original floor.
  float a=1.161635f;
  auto p=float2{-1281.7f,640.75f}+x*float2{cosf(a),sinf(a)}+z*float2{-sinf(a),cosf(a)};
  city.view(p.x,p.y,a,0);
  for(int i=0;i<4;i++)tick();
  check(city.bench&&!city.seated&&city.sit(),"Chair not available");
  for(int k=0;k<72;k++)tick(0,.04f);
  check(city.seated&&city.bench&&city.lens().y>base+.59f,"Fell through chair");
  city.sit();
  tick();
  check(!city.seated&&length(city.p.pos().xz-p)<.06f,"Lost chair approach");
 }
 void visit(float sign){
  int choice=0;
  for(NSDictionary* t in city.targets){if([t[@"id"] isEqualToString:@"bing"])break;choice++;}
  check(choice<city.targets.count,"Bing Concert Hall missing from map");
  city.go(choice);
  tick();
  auto plaza=[](float x,float z){
   const float a=1.161635f;
   float2 u={cosf(a),sinf(a)};
   return float2{-1281.7f,640.75f}+u*x+float2{-u.y,u.x}*z;
  };
  vector<float2> path={plaza(-54.f,2.08f),plaza(-43.62f,2.08f),plaza(-39.66f,2.08f),
                       point(-37.17f,-5.804f),point(-36.01f,-5.39f)};
  if(sign>0)path.push_back(point(-35.87f,-.1f));
  for(auto t:{float2{-36.05f,5.79f},float2{-33.89f,10.773f},float2{-29.25f,14.305f},
      float2{-23.64f,17.121f},float2{-19.845f,18.184f},float2{-16.85f,18.914f},
      float2{-15.5f,15.49f},float2{-15.774f,11.891f},float2{-15.616f,9.019f},
      float2{-14.88f,9.114f},float2{-10.22f,9.064f},float2{-6.41f,9.498f},
      float2{-3.93f,10.77f},float2{-2.83f,11.24f},float2{-.537f,11.182f},
      float2{.631f,10.718f},float2{.567f,8.29f},float2{.52f,4.707f},float2{.24f,0.f}})
   path.push_back(point(t.x,sign*t.y));
  path.push_back(point(1.643f,-2.468f));
  path.push_back(point(3.01f,-2.479f));
  for(auto pt:path)walk(pt);
  for(int i=0;i<.52f/dt;i++)tick();
  check(fabsf(city.p.y+2.12f-1.636f)<.038f,"Wrong stage level");
  check(city.recital==1&&city.sit(),"Piano seat unavailable");
  for(int k=0;k<.6f/dt;k++)tick();
  check(city.recital==2&&!city.third&&city.seated,"Keyboard view missing");
  auto eye=city.lens();
  check(length(local(eye.pos().xz)-float2{3.016f,-1.715f})<.01f&&fabsf(eye.b+.62f)<.01f,
        "Piano eye position");
  city.sit();tick();
  check(!city.seated&&city.recital==1&&length(city.p.pos().xz-path.back())<.118f,
        "Failed to get up from the piano");
  for(auto it=path.rbegin()+1;it!=path.rend();++it)walk(*it);
  printf("Bing %+.0f at %.0f Hz, %d frames, max height change %.3fm\n",sign,1/dt,frames,peak);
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
   for(float side:{1.f,-1.f}){
    Recital trip{city,1.f/hz,hz==30?0:16};
    trip.visit(side);
    if(side>0){trip.chair(-24.41f,29.572f,1.89f);trip.chair(-41.855f,25.232f,1.82f);}
   }
  }
 }catch(const std::exception& e){fprintf(stderr,"%s\n",e.what());return 1;}}
}
