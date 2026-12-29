// sh mac/compile test/footfall.mm -o build/footfall-test
#include "../mac/Reflections.hh"
#include "../mac/Footfall.hh"
#include <cassert>

int main(){
 @autoreleasepool{
  Footfall f;
  constexpr int n=f.size;
  f.ox=f.oz=-n/2;
  f.coverage.resize(n*n*2);
  auto& road=f.coverage[n*n/2+n/2];
  auto& upper=f.coverage[n*n+n*n/2+n/2];
  auto add=[&](float h){
   assert(f.elevation(h));
   f.stamp(0,0,1,0,.81f,.64f,.8f);
  };
  // Three sets of feet with identical plan coordinates. The upper
  // marks may overlap, but neither should be visible on the street.
  for(float camera:{1.f,7.f,12.f}){
   f.baseY=camera;
   std::fill(f.coverage.begin(),f.coverage.end(),Footfall::Pixel{});
   add(10.256f);add(5.209f);
   assert(!road.contact&&upper.contact>191&&upper.tail>191);
   assert(fabsf((upper.head-128)*.125f+camera-10.256f)<=.063f);
   assert(fabsf((upper.layer-128)*.125f+camera-5.209f)<=.063f);
   int previous=upper.tail;
   add(5.254f);
   assert(upper.tail>previous&&road.contact==0);
   add(.162f);
   assert(road.contact>191&&road.layer==0);
   int base=road.contact;
   add(10.256f);
   assert(road.contact==base);
   f.stamp(0,0,1,0,.72f,.61f,.56f,2,230);
   assert(road.tail>80&&road.head==0&&road.layer==230&&road.contact==base);
  }
  f.baseY=-4;
  assert(!f.elevation(22.f));
  assert(!f.elevation(-33.f));
  std::fill(f.coverage.begin(),f.coverage.end(),Footfall::Pixel{});
  add(-5.237f);
  assert(!road.contact&&upper.contact>191&&upper.head==118);
  puts("Separate street, mezzanine, top floor, slope, underpass and light coverage passed");
 }
}
