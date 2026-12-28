// Headless integration check for the actual game controls. Run from
// work/ after building assets, with mac/compile test/presidentRide.mm
// -o build/presidentRide && build/presidentRide.
#include "../mac/Game.hh"
#include <cassert>
int main(){@autoreleasepool{
 GPU d=MTLCreateSystemDefaultDevice();if(!d)return 2;
 Game g(d,@"build/ready",@"build/unusedHotelSave",true);
 auto& c=g.city;
 auto& p=c.p;
 auto ticks=[&](int n){
  for(int i=0;i<n;i++){@autoreleasepool{
   g.step(1.f/60);
   assert(std::isfinite(p.x+p.y+p.z+p.a+p.b));
   if(c.third)assert(std::isfinite(c.observer.x+c.observer.y+c.observer.z));
  }}
 };
 auto start=[&](){
  c.view(476.769,22.617,3.14159265f,-.08f);
  g.keyboard.set(13);
  ticks(107);
  g.releaseKeys();
  ticks(151);
  assert(p.y>5&&p.y<21&&!c.third);
  assert([c.where containsString:@"Elevator"]);
 };
 auto chooseHotel=[&](){
  g.action(Action::map);g.action(Action::directory);
  g.filter(@"Graduate Palo Alto");
  assert(!g.matches.empty());
 };
 auto draw=[&](){
  // Load meshes and the camera sweep, including the independent car.
  auto& r=g.renderer;
  Texture target=texture(d,@"Ride test",768,480,Screen);
  Cmd cmd=[r.queue commandBuffer];
  r.render(cmd,target,g.clock);
  [cmd commit];[cmd waitUntilCompleted];
  if(cmd.error)fail(cmd.error.localizedDescription);
  int car=0;
  for(auto& a:c.traffic)if(a.kind==7){
   assert(a.key>=144&&a.key<=147);
   if(a.key==144)assert(fabsf(a.y+1.69f-p.y)<.1f);
   car++;
  }
  assert(car==8);
 };
 start();draw();
 const auto y=p.y;
 g.action(Action::options);
 assert(g.menu());
 ticks(120);draw();assert(p.y==y);
 g.action(Action::back);g.action(Action::bike);
 g.action(Action::camera);g.action(Action::zoomIn);
 ticks(310);
 assert(g.camera&&g.bike&&p.y>24&&p.y<25&&!c.third);
 assert([c.where containsString:@"Terrace"]);
 draw();
 g.action(Action::camera);
 g.keyboard.set(13);ticks(50);g.releaseKeys();
 assert(p.x>476&&p.y>24&&c.third);
 g.action(Action::bike);
 g.lookX=1.570796f;
 g.keyboard.set(13);ticks(146);g.releaseKeys();ticks(21);
 assert(p.z>26&&p.y>24);
 draw();
 chooseHotel();g.action(Action::route);
 assert(c.guiding);
 for(int i=0;i<1600&&c.guiding;i++)ticks(1);
 assert(!c.guiding&&p.y<2&&p.z<11&&p.x>481);
 draw();
 start();chooseHotel();g.action(Action::jump);ticks(12);
 assert(p.y<2&&p.z<11&&p.x>481);
 start();g.action(Action::map);g.select(0);g.action(Action::jump);ticks(2);
 assert(p.y<3&&p.x<470);
 start();ticks(322);
 assert(p.y>24&&p.y<25);
 draw();
 printf("Hotel controls, menu pause, camera, bike, route, jump and reentry passed.\n");
 return 0;
}}
