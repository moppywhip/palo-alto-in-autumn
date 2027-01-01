// Native input, visibility and menu regression. Run after building assets.
// sh mac/compile test/benchRide.mm -o build/benchRide && build/benchRide
#include "../mac/Game.hh"
#include <cassert>
int main(int argc,const char** argv){@autoreleasepool{
 GPU d=MTLCreateSystemDefaultDevice();if(!d)return 2;
 NSString* ready=argc>1?[NSString stringWithUTF8String:argv[1]]:@"build/ready";
 Game g(d,ready,@"build/unusedSeatSave",true);
 auto& c=g.city;
 auto& p=c.p;
 auto ticks=[&](int n){
  for(int i=0;i<n;i++){@autoreleasepool{
   g.step(1.f/60);
   assert(std::isfinite(p.x+p.y+p.z+p.a+p.b));
   auto eye=c.lens();
   assert(std::isfinite(eye.x+eye.y+eye.z+eye.a+eye.b+eye.fov));
  }}
 };
 auto draw=[&](){
  @autoreleasepool{
   auto& r=g.renderer;
   Texture target=texture(d,@"Bench test",768,480,Screen);
   Cmd cmd=[r.queue commandBuffer];
   r.render(cmd,target,g.clock);
   [cmd commit];[cmd waitUntilCompleted];
   if(cmd.error)fail(cmd.error.localizedDescription);
  }
 };
 auto avatar=[&](){
  int count=0;
  for(auto& a:c.traffic)if(a.kind==5&&a.key==64)count++;
  return count;
 };
 // Lytton, the Varsity cloister, the depot wall, El Palo Alto and Paly.
 struct Spot {double x,y,z;};
 vector<Spot> spots={{16.505,7.314,4.712},{432.67,21.198,3.142},
     {-232.526,-67.999,3.142},{-174.894,-659.236,.111},{-466.662,954.43,8.041},
     // Three stone seats at the Gates, two wood benches and both sides
     // of the picnic table. Test the two outward approaches per bench.
     {-1506.0584,285.2462,-1.4963},{-1506.7367,288.4861,4.2799},
     {-1503.8676,290.1402,3.7719},{-1499.4335,304.2012,1.1397},
     {-1499.8422,303.3127,1.1397},{-1510.5942,306.2626,4.1649},
     {-1510.0851,307.0977,4.1649},{-1526.4392,304.2986,2.7331},
     {-1525.1697,307.2317,-.4085},{-1523.8133,306.6446,-.4085},
     {-1525.0829,303.7115,2.7331}};
 if(argc>2){
  // Exercise each approach exported by test/quadSeats.mjs --native.
  FILE* input=fopen(argv[2],"r");
  if(!input)return 2;
  spots.clear();
  Spot s;
  while(fscanf(input,"%lf %lf %lf",&s.x,&s.y,&s.z)==3)spots.push_back(s);
  bool valid=feof(input)&&!spots.empty();
  fclose(input);
  if(!valid)return 2;
 }
 for(auto s:spots){
  c.view(s.x,s.y,s.z,-.08);
  ticks(3);draw();draw();
  assert(c.bench&&!c.seated&&!c.auditorium);
  auto start=p;
  g.action(Action::seat);ticks(37);draw();ticks(3);draw();
  assert(c.seated&&c.third&&c.bench&&!g.bike&&!g.camera);
  printf("At %.1f %.1f, %d seated player, lens at %.3f\n",s.x,s.y,avatar(),c.lens().y);
  assert(avatar()==1);
  auto eye=c.lens();
  g.action(Action::map);assert(g.menu());
  ticks(18);assert(c.seated&&c.lens().a==eye.a);
  g.action(Action::back);g.action(Action::perspective);
  ticks(4);draw();
  assert(c.seated&&!c.third&&g.third==false&&avatar()==0&&c.lens().y<start.y);
  g.action(Action::camera);g.action(Action::zoomIn);ticks(24);
  assert(c.seated&&c.lens().fov<g.fov);
  g.action(Action::back);g.action(Action::perspective);
  ticks(34);
  assert(c.seated&&c.third&&!g.camera);
  g.lookX=.59;g.lookY=.153;
  ticks(2);assert(fabsf(c.lens().a-eye.a)>.51);
  g.action(Action::seat);ticks(2);
  assert(!c.seated&&c.third&&hypotf(start.x-p.x,start.z-p.z)<.001f);
  g.action(Action::bike);ticks(3);g.action(Action::seat);
  ticks(3);assert(c.seated&&!g.bike);
  g.keyboard.set(13);ticks(3);g.releaseKeys();
  assert(!c.seated&&hypotf(start.x-p.x,start.z-p.z)<.1f);
  g.action(Action::seat);ticks(2);
  assert(c.seated);
  g.action(Action::back);ticks(3);assert(!c.seated&&!g.menu());
 }
 g.action(Action::seat);ticks(2);assert(c.seated);
 g.action(Action::map);g.select(0);g.action(Action::jump);ticks(2);
 assert(!c.seated);
 puts("Sit, orbit, photos, map pause, standing and departure passed.");
}}
