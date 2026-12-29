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
 for(int id:{16,10,8,9,30,29,14,0,17,13,15,4}){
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
