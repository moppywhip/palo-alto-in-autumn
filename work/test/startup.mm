#include "../mac/Renderer.hh"
// Report CPU construction separately from the first rendered frame.
// Run on staged assets so no disk or network caches need warming by hand.
int main(int argc,char** argv){
 @autoreleasepool{try{
  auto dev=MTLCreateSystemDefaultDevice();if(!dev)return 2;
  const auto start=seconds();
  double last=start;
  auto split=[&](const char* name){
   auto t=seconds();
   printf("%-18s  %8.2f ms (+%8.2f ms)   %7.1f MB Metal\n",name,1000*(t-start),1000*(t-last),dev.currentAllocatedSize/1e6);
   last=t;fflush(stdout);
  };
  int q=argc>1?atoi(argv[1]):3;
  City city(dev,@"build/ready");split("world");
  city.treeModels();split("models");
  Renderer r(dev,city);r.setQuality(q);split("materials");
  r.prepare(true);split("first blocks");
  auto target=texture(dev,@"Startup run",1920,1080,Screen);
  auto cmd=[r.queue commandBuffer];
  r.render(cmd,target,3.51);
  [cmd commit];[cmd waitUntilCompleted];if(cmd.error)fail(cmd.error.localizedDescription);
  split("first picture");
  if(argc>2){
   city.async();
   for(int j:{8,13,14,15,9,10,16,4,0}){
    auto stamp=seconds();
    city.go(j);r.invalidate();r.prepare(true);
    const auto ready=seconds();
    auto c=[r.queue commandBuffer];
    r.render(c,target,3.51);[c commit];[c waitUntilCompleted];if(c.error)fail(c.error.localizedDescription);
    printf("%-22s  %5.1f ms map  %5.1f ms frame  %7.1f MB Metal\n",
       [[city.places[j] objectForKey:@"name"] UTF8String],(ready-stamp)*1000,(seconds()-ready)*1000,dev.currentAllocatedSize/1e6);
    if(city.waiting||!r.meshCount)throw std::runtime_error("Unfinished city move.");
    if(city.surveyed&&!city.compact&&city.generator)throw std::runtime_error("Full map missing a block.");
   }
  }
  return 0;
 }catch(const std::exception& e){fprintf(stderr,"Startup: %s\n",e.what());return 1;}}
}
