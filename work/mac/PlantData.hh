#pragma once
#include "SurveyData.hh"
#include <bit>

// Views into the mapped grove inventory, shared by rooting, pathfinding
// and rendering. Keep the owning NSData alive until the last upload.
struct PlantData {
 struct Plant {float4 root,form;};
 struct Shape {float height,radius,trunk;uint32_t family;};
 struct Model {
  uint32_t n,m;
  const Vertex* vertices;
  const uint16_t* indices;
 };
 struct Species {Shape shape;Model pair[2];};
 vector<Species> species;
 array<uint32_t,6> layers;
 SurveyCursor images{};
 const unsigned char* poses;
 uint32_t count;
 // The cutout images carry the autumn pigment code in the upper
 // nibble. For evergreens, identify litter by bark on the solid mesh.
 static uint32_t fallen(const Vertex* v,uint32_t n){
  uint32_t bark=0;
  for(uint32_t i=0;i<n;i++){
   uint32_t m=uint8_t(v[i].mat);
   if(m&8){if(m>>4)return m>>4;}
   else if(m>>4)bark=m>>4;
  }
  return bark==2?8:bark==3?9:bark==4?10:0;
 }
 // Use a cross section of the solid trunk. The palm's spreading fronds
 // and a redwood's low branches do not set the footprint on the path.
 static float section(const Vertex* v,const uint16_t* ix,uint32_t count,float h){
  float cut=std::min(1.f,h*.081f);
  vector<float> widths;
  for(uint32_t i=0;i<count;i+=3){
   if(v[ix[i]].mat&8)continue;
   for(unsigned t=0;t<3;t++){
    float3 a=v[ix[i+t]].pos(),b=v[ix[i+(t+1)%3]].pos();
    if((a.y>cut)==(b.y>cut))continue;
    widths.push_back(length(a.xz+(b.xz-a.xz)*((cut-a.y)/(b.y-a.y))));
   }
  }
  if(widths.empty())return 0;
  auto mid=widths.begin()+widths.size()/2;
  std::nth_element(widths.begin(),mid,widths.end());
  return std::min(*mid,std::max(.26f,.041f*h));
 }
 static void trunk(CampusWalk& path,const Plant& item,const Shape& kind){
  float height=kind.height*item.root.w;
  if(height<.92f)return;
  float w=length(item.form.xy);
  float radius=w*kind.trunk;
  if(height<3.f&&kind.trunk>0.f)radius=std::max(radius,std::min(.437f,kind.radius*w*.49f));
  if(radius>.029f)path.addTree(item.root.xyz,std::min(6.f,height*.74f),radius,
                              w*kind.radius,height>3.28f?kind.family:0);
 }

 explicit PlantData(NSData* data){
  SurveyCursor src(data);
  if(memcmp(src.take(8),"GROVE001",8))fail(@"Unexpected grove format");
  const auto models=src.read<uint32_t>();count=src.read<uint32_t>();
  if(!models||models>256||count>800000)fail(@"Corrupt grove index");
  auto imageLength=src.read<uint32_t>();
  images=SurveyCursor(src.take(imageLength),imageLength);
  layers=images.read<array<uint32_t,6>>();
  for(auto n:layers)if(!n||n>256)fail(@"Corrupt foliage maps");
  species.resize(models);
  for(auto& entry:species){
   auto& shape=entry.shape;
   shape.height=src.read<float>();shape.radius=src.read<float>();
   for(auto& mesh:entry.pair){
    auto n=src.read<uint32_t>(),m=src.read<uint32_t>();
    if(!n||n>65535||!m||m>360000||m%3)fail(@"Missing foliage geometry");
    if(uintptr_t(src.begin)%alignof(Vertex))fail(@"Misaligned grove model");
    mesh={n,m,(const Vertex*)src.take(sizeof(Vertex)*n),(const uint16_t*)src.take(2*m)};
    for(uint32_t k=0;k<m;k++)if(mesh.indices[k]>=n)fail(@"Damaged grove triangle");
    for(uint32_t k=0;k<n;k++){
     int slot=mesh.vertices[k].mat&7;
     if(slot>=6||mesh.vertices[k].ao>=layers[slot])fail(@"Invalid grove texture index");
    }
   }
   const auto& near=entry.pair[0];
   shape.trunk=section(near.vertices,near.indices,near.m,shape.height);
   shape.family=fallen(near.vertices,near.n);
  }
  poses=src.take(count*sizeof(Plant));
  src.finish();
 }
 static void validate(const Plant& p,size_t models){
  // Check the stored exponents before doing arithmetic. The app uses
  // -ffast-math, which lets clang optimize away std::isfinite(float).
  static_assert(sizeof(Plant)==8*sizeof(uint32_t));
  for(auto word:std::bit_cast<array<uint32_t,8>>(p))
   if((word&0x7f800000u)==0x7f800000u)fail(@"Nonfinite plant coordinate");
  if(p.form.w<0||p.form.w>=models||p.form.w!=floorf(p.form.w))fail(@"Invalid plant pose");
 }
 Plant plant(size_t j)const{
  Plant p;memcpy(&p,poses+j*sizeof(Plant),sizeof(Plant));
  validate(p,species.size());
  return p;
 }
};
