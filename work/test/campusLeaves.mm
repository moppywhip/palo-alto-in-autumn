// Walk through live-oak litter both above and below the city's zero
// elevation, pedal across the Oval and pass the Bookstore. Use actual
// shoe/tyre positions, leaf poses, sound triggers and GPU draw calls.
#include "../mac/Renderer.hh"
static void check(bool ok,const char* what){if(!ok)throw std::runtime_error(what);}
int main(int argc,char** argv){
 @autoreleasepool{try{
  auto dev=MTLCreateSystemDefaultDevice();if(!dev)return 2;
  City city(dev,argc>1?[NSString stringWithUTF8String:argv[1]]:@"build/ready");
  Renderer r(dev,city);r.setQuality(argc>2?atoi(argv[2]):3);
  int width=argc>3?atoi(argv[3]):1184;
  auto target=texture(dev,@"Campus leaves",width,width*5/8,Screen);
  printf("Graphics %d at %dx%d, fixed movement at 48 Hz\n",r.quality,width,width*5/8);
  struct Visit {float x,z,a;bool bike;const char *name;};
  const Visit walks[]={
   {-534.871,699.836,.78,false,"Galvez"},
   {-772.836,220.995,3.12,false,"Arboretum"},
   {-1130.822,297.647,0,true,"Palm Drive"},
   {-1645.423,634.877,3.12,true,"Oval"},
   {-2070.125,916.693,1.56,false,"Bookstore"}};
  float clock=100.f,dt=1.f/48;
  for(auto point:walks){
   city.view(point.x,point.z,point.a,-.119f);r.invalidate();
   vector<double> times;
   int step=0,endings=0,lift=0,contacts=0;
   int begin=point.bike?r.leaves.rolling:r.leaves.footprints;
   for(int i=-12;i<(point.bike?128:241);i++){@autoreleasepool{
    city.tick(dt,0,i>=0&&i<(point.bike?55:168),0,0,16|int(point.bike));
    auto command=[r.queue commandBuffer];
    clock+=dt;
    r.render(command,target,clock);
    contacts+=city.dryLeaves>0;
    for(auto& patch:r.scatter.nearby){
     for(auto& [j,leaf]:patch->litter.shifted){
      auto word=r.lawns.field.sample(leaf.pos.xz);
      if(!word)continue;
      auto h=CampusField::surface(word,leaf.pos.xz);
      check(leaf.pos.y>=h-.024f,"Leaf went through the ground");
      check(leaf.pos.y<h+.63f,"Leaf above the ground");
      check(length(leaf.pos-leaf.past.xyz)<.173f,"Leaf jumped");
      if(leaf.pos.y>h+.031f)lift++;
      if(leaf.asleep){
       check(leaf.pos.y<h+.027f,"Leaf did not settle");
       endings++;
      }
      step++;
     }
    }
    [command commit];[command waitUntilCompleted];
    if(command.error)fail(command.error.localizedDescription);
    if(i>=0)times.push_back(1000.*(command.GPUEndTime-command.GPUStartTime));
   }}
   std::sort(times.begin(),times.end());
   printf("GPU median %.2f ms p95 %.2f ms max %.2f ms. ",times[times.size()/2],times[times.size()*95/100],times.back());
   int moved=int(point.bike?r.leaves.rolling:r.leaves.footprints)-begin;
   printf("%s %s at %.2fm. %d brushes, %d contacts, %d samples (%d airborne, %d settled)\n",
      point.name,point.bike?"ride":"walk",city.p.y,moved,contacts,step,lift,endings);
   check(moved>0&&contacts>0&&step>10&&lift>0&&endings>0,"No complete ground contact");
  }
  return 0;
 }catch(const std::exception& e){fprintf(stderr,"Leaf test failed: %s\n",e.what());return 1;}}
}
