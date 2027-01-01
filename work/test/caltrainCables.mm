// Check the layout read from a city block without requiring a Metal device.
#include "../mac/Cable.hh"
#include <cassert>
#include <cstdio>

int main(){
 Vertex mesh[16]={};
 for(int j=0;j<16;j++){
  auto& v=mesh[j];
  v.mat=j<4?17:j<8?78:Cable::material;
  v.red=0x34;v.green=0x45;v.blue=0x56;
  v.x=j<12?-217.f:-222.f+((j%4)<2?-.009f:.009f);
  v.y=j<12?6.31f+((j%4)<2?-.012f:.012f):(j==13||j==14?7.25f:6.31f);
  v.z=j==9||j==10?23.f:17.f;
 }
 unsigned cases=0;
 // Vary the order of opaque geometry, glass, a contact wire and a
 // dropper. Include the cases where one or two ranges are empty.
 array<uint32_t,4> starts={0,4,8,12};
 do{
  uint32_t src[24]={};
  for(unsigned j=0;j<4;j++){
   auto k=starts[j];
   uint32_t indices[]={k,k+1,k+2,k,k+2,k+3};
   memcpy(src+j*6,indices,sizeof(indices));
   uint32_t out[24]={};
   vector<Cable> lines;
   uint32_t count=6*(j+1),panes=0;
   Cable::split(mesh,src,out,count,panes,lines);
   assert(count+panes+6*lines.size()==6*(j+1));
   assert(count<=6&&panes<=6);
   for(unsigned k=0;k<count;k++)assert(mesh[out[k]].mat==17);
   for(unsigned k=count;k<count+panes;k++)assert(mesh[out[k]].mat==78);
   for(auto line:lines){
    bool drop=line.start.x< -220.f;
    const float x=drop?-222.f:-217.f;
    assert(fabsf(line.start.x-x)<.00002f&&fabsf(line.end.x-x)<.00002f);
    assert(fabsf(line.start.w-(drop?.009f:.012f))<.00002f);
    assert(fabsf(line.start.y-6.31f)<.00002f&&line.start.z==17);
    assert(fabsf(line.end.y-(drop?7.25f:6.31f))<.00002f&&line.end.z==(drop?17:23));
    assert(uint32_t(line.end.w)==0x344556u);
   }
   cases++;
  }
 }while(std::next_permutation(starts.begin(),starts.end()));
 for(uint32_t n:{3,6}){
  const uint32_t broken[]={8,9,10,8,10,12};
  bool caught=false;
  try{Cable::read(mesh,broken,n);}catch(const std::runtime_error&){caught=true;}
  assert(caught);
 }
 printf("%u overhead line, glass and opaque draw orders\n",cases);
}
