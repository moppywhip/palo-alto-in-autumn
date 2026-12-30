#pragma once
#include "Grove.hh"
#include "Reflections.hh"

// Use the survey's own middle mesh and cutout for each species. Never
// change levels when a tree moves between the near and far camera passes.
// Behind the camera, a crown may still fill a shop window.
struct GroveRays {
 vector<Geom> models;
 void load(GPU dev,const Grove& grove){
  for(auto& kind:grove.kinds){
   auto& level=kind.pair[1];
   auto model=make_shared<Mesh>();
   model->v=level.v;
   model->num=level.v.length/sizeof(Vertex);
   model->count=level.count;
   // The ray builder accepts 32-bit indices. Widen them once per model.
   model->i=[dev newBufferWithLength:sizeof(uint32_t)*level.count options:MTLResourceStorageModeShared];
   if(!model->i)fail(@"Unable to allocate reflected plant indices");
   const auto* index=(const uint16_t*)level.i.contents;
   std::copy_n(index,level.count,model->index());
   models.push_back(model);
  }
 }
 void collect(vector<Source>& out,const Grove& grove,float3 center,float range)const{
  const auto at=(const Grove::Plant*)grove.poses.contents;
  for(auto& stand:grove.stands){
   if(length_squared(stand.center-center)>sq(range+stand.radius))continue;
   for(size_t j=stand.begin;j<stand.end;j++){
    auto s=grove.spheres[j];
    const auto& plant=at[j];
    auto k=int(plant.form.w);
    float height=plant.root.w*grove.kinds[k].height;
    // Short shrubs contribute near the glass. Include whole trees out
    // past the farthest reflected building, with room for camera travel.
    if(height<.58f||length_squared(s.xyz-center)>sq((height>2.4f?range:57.f)+s.w))continue;
    Instance pose={plant.root,plant.form};
    pose.spin.w=reflectedPlant;
    pose.pigment.x=float((j*228719u)&1023u)/1023.f;
    pose.pigment.y=height<=2.4f?1.f:0.f;
    out.push_back({models[k],pose});
   }
  }
 }
};
