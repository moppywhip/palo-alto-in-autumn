// Exercise both paths against a packaged scene, including a jump out
// of the dense area, time discontinuities and re-entry to University.
#include "../mac/Renderer.hh"
int main(){@autoreleasepool{try{
 auto dev=MTLCreateSystemDefaultDevice();
 City serial(dev,@"build/ready"),parallel(dev,@"build/ready");
 if(!parallel.walkers.enabled())throw std::runtime_error("Missing pedestrian worker bundle.");
 serial.walkers=WalkingTeam();
 size_t frames=0,joints=0,peak=0,largest=0;
 float t=87;
 for(NSString* name in @[@"",@"walk:rail-palo",@"walk:cal-ave",@"walk:peers",@"walk:seneca",@"Garden Walk",@""]){
  int target=0;
  const bool mall=[name isEqual:@"Garden Walk"];
  if(name.length&&!mall){
   for(NSDictionary* item in serial.targets){
    if([item[@"id"] isEqual:name])break;
    target++;
   }
   if(target>=serial.targets.count)throw std::runtime_error("Missing walk target.");
  }
  for(City* c:{&serial,&parallel}){
   if(mall)c->view(-592.68f,-496.65f,3.24f,.126f);
   else c->go(target);
  }
  for(int i=0;i<146;i++)@autoreleasepool{
   float dt=1.f/(i%5?60:30);
   if(i==37)t+=.8f;
   if(i==88)t-=.37f;
   t+=dt;
   for(City* c:{&serial,&parallel}){
    c->tick(dt,0,i<80?1:.15f,i<40?.001f:-.003f,0,16);
    c->actors(t);
   }
   const auto& a=serial.traffic;
   const auto& b=parallel.traffic;
   if(a.size()!=b.size()||memcmp(a.data(),b.data(),sizeof(Actor)*a.size()))
    throw std::runtime_error("A parallel pedestrian changed scene movement.");
   const auto& x=serial.joints;
   const auto& y=parallel.joints;
   if(x.size()!=y.size()||memcmp(x.data(),y.data(),x.size()*sizeof(float)))
    throw std::runtime_error("A parallel pose or its history diverged.");
   if(mall)largest=std::max(largest,x.size());
   peak=std::max(peak,parallel.walkers.count());
   joints+=x.size();
   frames++;
  }
 }
 if(largest<=1024*20*12)throw std::runtime_error("Garden Walk did not grow the pose palette.");
 if(peak<72)throw std::runtime_error("Did not exercise three lanes.");
 printf("%zu frames, %zu joint values matched, largest walking batch %zu, Garden Walk peak %.1f poses\n",frames,joints,peak,largest/240.);
 return 0;
}catch(const std::exception& e){fprintf(stderr,"%s\n",e.what());return 1;}}}
