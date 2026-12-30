#include "../mac/Reflections.hh"
int main(){
 @autoreleasepool{
  GPU dev=MTLCreateSystemDefaultDevice();
  if(!dev)return 2;
  City city(dev,@"build/ready");city.treeModels();city.load();
  Reflections ray(dev);
  vector<Source> src;
  float3 p=city.p.pos();
  for(auto& cell:city.cells){
   if(cell.preferred<0)continue;
   auto g=cell.geo[cell.preferred];if(!g||!g->count)continue;
   if(length(g->center-p)<94+g->radius)src.push_back({g});
  }
  for(auto& tr:city.trees)if(hypotf(p.x-tr.x,p.z-tr.z)<90)src.push_back({city.arboretum.at(tr.kind*10+tr.v),asTree(tr)});
  ray.refresh(p,src,true);
  auto r=ray.snapshot();
  if(!r)return 3;
  size_t storage=r->structure.size;
  for(id<MTLAccelerationStructure> part in r->parts)storage+=part.size;
  printf("%u total %u opaque, %.2f ms, %.2f MB structure\n",r->total,r->solid,r->buildMs,storage/1e6);
  return 0;
 }
}
