// Full, unskipped round trip using the same tick and actors calls as
// the game. Verify eye position in coach space, both doors, alighting,
// waiting, skipping, changing views and leaving by the map.
#include "../mac/Renderer.hh"

struct Ride {
 City& c;
 float time=0;
 void advance(float dt,int flags=16,float turn=0,float fwd=0){
  @autoreleasepool{
   c.tick(dt,0,fwd,turn,0,flags);
   time+=dt;c.actors(time);
  }
 }
 void check(int depart,float dt){
  int dest=3-depart;
  if(c.platform!=depart)fail([NSString stringWithFormat:@"No platform at %.2f,%.2f",c.p.x,c.p.z]);
  double wait=seconds();
  if(!c.sit()||c.shuttle!=dest||c.third||!c.seated)fail(@"Cannot board the shuttle");
  printf("Boarding from %d took %.2fms\n",depart,1000*(seconds()-wait));
  float began=time,prevY=c.p.y,travel=0,dy=0,eye=0,highest=0;
  int frames=0,eyes=0,n=0,open=0,overlap=0;
  bool left=false;
  while(time<began+540.f&&c.shuttle){@autoreleasepool{
   if(frames==13||frames==158)c.coachView();
   float3 old=c.p.pos();
   float before=c.lens().y;
   advance(dt,frames>500&&frames<510?24:16);
   if(!c.shuttle)break;
   if(c.atPlatform!=depart)left=true;
   if(left&&c.atPlatform==dest)open++;
   float dist=length(c.p.pos().xz-old.xz);
   if(dist>dt*11.4f+.016f)fail(@"Passenger jumped during a ride");
   travel+=dist;
   if(c.third&&frames>13&&frames<158){
    eye=std::max(eye,fabsf(c.lens().y-before));
    if(length(c.lens().pos()-c.p.pos())<1.7f)fail(@"Exterior view retracted inside the shuttle");
   }
   float closest=1000;
   const Actor* bus=nullptr;
   for(auto& a:c.traffic)if(a.kind==2&&a.key>=86){
    float dx=c.p.x-a.x,dz=c.p.z-a.z,d=hypotf(dx,dz);
    if(d<closest){closest=d;bus=&a;}
   }
   if(!bus||closest>1.36f)fail(@"Passenger left the moving body");
   int riders=0;
   for(auto& a:c.traffic)if(a.kind==5){
    float dx=a.x-bus->x,dz=a.z-bus->z;
    float u=cosf(bus->angle),v=sinf(bus->angle);
    if(fabsf(dx*u+dz*v)<5.716f&&fabsf(dz*u-dx*v)<1.384f&&fabsf(a.y-bus->y)<1.22f&&a.key!=64){
     if(a.data[0]==3.f){
      float row=dx*u+dz*v,side=dz*u-dx*v;
      float seatY=row< -2.f?.847f:.347f;
      if(row< -4.6f||row>2.27f||fabsf(side)<.43f||fabsf(side)>1.05f||
         fabsf(a.y-bus->y-seatY)>.35f||fabsf(sinf(a.angle-bus->angle))>.002f||
         hypotf(a.x-c.p.x,a.z-c.p.z)<.69f)fail(@"Passenger off seat");
      riders++;continue;
     }
     if(overlap++<4)printf("   conflict actor %d near %.3f,%.3f with bus at %.3f,%.3f, %.2fs\n",a.key,a.x,a.z,bus->x,bus->z,time-began);
    }
   }
   if(riders<4||riders>8)fail(@"Riders left the shuttle");
   if(!c.third){
    float dx=c.lens().x-bus->x,dz=c.lens().z-bus->z;
    float u=cosf(bus->angle),v=sinf(bus->angle);
    if(fabsf(dx*u+dz*v-.548f)>.224f||fabsf(dz*u-dx*v-.914f)>.224f||
       fabsf(c.lens().y-bus->y-1.618f)>.177f)fail(@"Unstable view from the seat");
    eyes++;
   }
   highest=std::max(highest,c.p.y);
   dy=std::max(dy,fabsf(prevY-c.p.y));
   prevY=c.p.y;frames++;
   if(++n==2000){printf("  passing %.1f %.1f\n",c.p.x,c.p.z);fflush(stdout);n=0;}
  }}
  printf("P %d -> %d arrived %.2fs, %.1fm, %d frames, %d cabin. Max step %.3fm Y, exterior %.2fm, high %.2fm, %d platform frames. %d conflicts\n",
   depart,dest,time-began,travel,frames,eyes,dy,eye,highest,open,overlap);
  fflush(stdout);
  if(!left||!open||c.seated||c.platform!=dest||travel<1400||travel>1975||dy>.101f||highest<5.35f||overlap)fail(@"Unexpected shuttle journey");
 }
};
int main(int argc,char** argv){
 @autoreleasepool{try{
  auto dev=MTLCreateSystemDefaultDevice();if(!dev)return 2;
  City city(dev,argc<2?@"build/ready":[NSString stringWithUTF8String:argv[1]]);
  Renderer renderer(dev,city);
  city.view(-280.754f,45.337f,2.817f,-.075f);city.load(84,3,true);
  Ride ride{city};
  ride.advance(1.f/60);
  ride.check(1,.063f);ride.check(2,.053f);
  if(!city.sit())fail(@"Boarding again failed");
  for(int i=0;i<75;i++)ride.advance(.091f);
  if(city.atPlatform)fail(@"Not underway");
  if(city.sit()||city.seated||city.platform!=2)fail(@"Skip failed");
  if(!city.sit())fail(@"Could not change direction");
  city.go(0);ride.advance(.016f);
  if(city.seated||city.shuttle||city.platform)fail(@"Trip did not end on fast travel");
  puts("Round trip and controls passed");return 0;
 }catch(const std::exception& e){fprintf(stderr,"Shuttle test failed: %s\n",e.what());return 1;}}
}
