// Exercise slow and instant map jumps with an actual Metal device.
// Use a scratch journal and leave the player's preferences untouched.
#include "../mac/Game.hh"
#include <thread>
static void check(bool ok,const char* why){if(!ok)throw std::runtime_error(why);}
int main(){@autoreleasepool{try{
 auto dev=MTLCreateSystemDefaultDevice();if(!dev)return 2;
 NSString* root=@"build/mapJump-test";
 [NSFileManager.defaultManager createDirectoryAtPath:root withIntermediateDirectories:YES attributes:nil error:nil];
 Game g(dev,@"build/ready",root,true);
 auto &c=g.city;auto &r=g.renderer;
 int terrace=-1,fields=-1;
 auto sight=[&](NSString *query,NSString *key){
  g.scope=Game::Scope::sights;
  g.filter(query);
  check(!g.matches.empty()&&[c.targets[g.destination][@"id"] isEqualToString:key],"Explore search result");
 };
 if(g.extended()){
  sight(@"Green Library East",@"walk:green-east");
  sight(@"Coupa Cafe",@"walk:coupa");
  sight(@"Old Union",@"walk:old-union");
  sight(@"Tresidder patios",@"walk:tresidder");
  g.action(Action::directory);
  check(!g.directory&&g.destination==8,"Return from Stanford sights to landmarks");
 }
 if(c.street.bands.size()>1||g.bryant.size.height){
  check(c.street.bands.size()==6&&g.south()==2930.f&&g.west()<=-916.f,"Southern map and routes disagree");
  check(NSMaxY(g.mapSheet)>2930&&NSMinX(g.mapSheet)<-916,"Paper cuts off California Avenue");
  check(g.inSouth(-824,2666)&&g.inSouth(-724,2666)&&g.inSouth(-700,2825)&&g.inSouth(170,2659)&&!g.inSouth(170,2661),"Yale and Bryant ends");
  check(g.inSouth(-688,2851)&&!g.inSouth(-688,2859)&&g.inSouth(-816,2835)&&!g.inSouth(-562,2835),"Sheridan gardens");
  check(g.inSouth(-889,2905)&&g.inSouth(-760,2930)&&!g.inSouth(-850,2931)&&!g.inSouth(-758,2875),"Mayfield fields");
  // Both sidewalks at 2625 Park run beyond Grant.
  check(g.inSouth(-350,2736)&&g.inSouth(-256,2768)&&!g.inSouth(-255,2760)&&!g.inSouth(-350,2769),"Park Boulevard ends");
  check(g.inSouth(-750,2222)&&g.inSouth(-850,2222)&&g.inSouth(-946,2222)&&g.inSouth(-1147,2330)&&!g.inSouth(-1148,2330),"Oxford approaches");
  check(g.inSouth(-976,2156)&&g.inSouth(-723,2168)&&!g.inSouth(-723,2155)&&!g.inSouth(-977,2200),"Oxford northern sidewalk");
  check(g.inSouth(805,1692)&&g.inSouth(884,1868)&&!g.inSouth(854,1869),"Both Lowell walks and Tennyson");
  bool avenue=false,bryant=false;
  for(NSArray* label in g.labels)if([label[2] floatValue]>1453.f){
   avenue|=[label[0] isEqualToString:@"California Ave"];
   bryant|=[label[0] isEqualToString:@"Bryant St"];
  }
  check(avenue&&bryant,"Southern street labels");
  auto player=c.p;auto frame=g.mapFrame;
  g.mapFrame=NSMakeRect(0,0,620,770);c.p.x=-597;c.p.z=2478;
  g.panel(Page::map);
  check(g.destination==g.nearbySight(),"Select the nearest local sight");
  check(!g.directory&&[c.targets[g.destination][@"id"] isEqual:@"walk:cal-ave"],"South landmark at California Avenue");
  check(g.centerX==c.p.x&&g.centerZ==c.p.z,"Map should open over California Avenue");
  sight(@"658 Lowell",@"walk:lowell658");
  sight(@"2257 Bryant",@"walk:bryant2257");
  sight(@"Bryant at North California",@"walk:bryant-cross");
  sight(@"Bryant Street Bikeway",@"walk:bikeway");
  sight(@"California Avenue",@"walk:cal-ave");
  sight(@"Cal Ave Station",@"walk:cal-station");
  sight(@"College Terrace",@"walk:college-terrace");
  terrace=g.destination;
  sight(@"Yale Street",@"walk:college-terrace");
  sight(@"College Terrace Library",@"entry:College Terrace Library");
  sight(@"Mayfield Soccer",@"walk:mayfield-fields");
  fields=g.destination;
  sight(@"Community Playing Fields",@"walk:mayfield-fields");
  sight(@"Scott Park",@"walk:scott");
  g.zoom(2,0,10000);
  check(g.centerZ==g.south(),"Cursor zoom should reach the southern limit");
  g.resetMap(true);
  check(std::abs(2930.f-g.centerZ)*g.scale()<=365.001f&&std::abs(g.west()-g.centerX)*g.scale()<=289.001f,
        "Fit should include Stanford and California Avenue");
  g.action(Action::directory);
  check(!g.directory&&g.destination==g.nearbySight(),"Return from the directory to the local landmark");
  g.panel(Page::street);
  c.p=player;g.mapFrame=frame;g.resetMap();
 }
 r.setQuality(3);r.prepare(true);c.async();
 check(c.surveyed,"Test expects a packaged game.");
 double worst=0,cut=0,overall=seconds();int ticks=0,travel=0;
 auto cycle=[&](){
  auto t=seconds();g.step(1.f/60.f);
  worst=std::max(worst,seconds()-t);ticks++;
 };
 auto choose=[&](int id){
  if(g.page!=Page::map)g.action(Action::map);
  check(g.page==Page::map,"Map did not open");
  g.action(Action::select,id);check(g.destination==id,"Wrong pin");
 };
 if(c.compact){
  float x=c.p.x,z=c.p.z;
  choose(4);g.action(Action::jump);cycle();
  check(g.jumping&&g.page==Page::map,"Map should remain open while a distant view is pending");
  auto request=c.next;
  g.action(Action::jump);
  check(!g.jumping&&request->cancelled&&g.page==Page::map,"Second press must cancel");
  choose(7);g.action(Action::jump);cycle();
  g.action(Action::select,6);check(!g.jumping&&!c.next,"Changing pins must cancel");
  g.action(Action::jump);cycle();g.action(Action::back);
  check(!g.jumping&&g.page==Page::street&&!c.next&&c.p.x==x&&c.p.z==z,"Escape must stay on the original street");
  choose(17);g.prepareAt=seconds()-.1;cycle();
  check(c.next&&c.next->id==17&&!g.jumping,"Expected a speculative load");
 }
 for(int id:{16,10,8,9,30,29,14,0,17,13,15,4,terrace,fields}){
  if(id<0)continue;
  @autoreleasepool{
   choose(id);auto start=seconds();g.action(Action::jump);
   if(travel<8)check(!g.jumping,"Unpacked landmark in compact build");
   int frames=0;size_t last=0;
   while(g.jumping){
    check(seconds()-start<50,"Timed out preparing destination");
    check(g.page==Page::map&&c.next&&c.next->id==id,"Unresponsive or incorrect destination");
    size_t done=c.next->complete;
    check(done>=last&&done<=c.next->missing.size(),"Map progress went backwards");
    last=done;frames++;
    std::this_thread::sleep_for(std::chrono::milliseconds(8));
    cycle();
   }
   check(g.page==Page::street&&g.destination==id&&!c.next,"Jump failed");
   double load=seconds();
   r.prepare(true);
   double dt=seconds()-load;cut=std::max(cut,dt);
   check(!c.waiting&&r.meshCount>0,"Empty scene at destination");
   for(auto& cell:c.cells)if(cell.preferred>=0)check(cell.geo[cell.preferred]!=nullptr,"Missing level after jump");
   NSString* name=[c.targets[id] objectForKey:@"name"];
   printf("%-22s %5.0f ms preparing, %5.0f ms cut, %4d map updates, %.1f MB\n",
    [name UTF8String],(load-start)*1000,dt*1000,frames,dev.currentAllocatedSize/1e6);fflush(stdout);
   travel++;
  }
 }
 printf("%s, %d jumps in %.2fs, %d map ticks, max tick %.2f ms, max cut %.2f ms\n",
    c.compact?"compact":"full",travel,seconds()-overall,ticks,worst*1000,cut*1000);
 return 0;
}catch(const std::exception& e){fprintf(stderr,"Map jump: %s\n",e.what());return 1;}}}
