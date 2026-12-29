#pragma once
// The near crown is a shuffled set of shoots. Each shoot replaces one
// matching spray. Clip just those shoots and leave the rank window,
// anchor wood, shadows and random order intact.
struct CanopyVisibility {
 struct Group {float3 center,extent;uint32_t first,end;};
 struct Crown {
  vector<Group> shoots;
  std::atomic<bool> ready=false;
  uint64_t used=0; // touched only by the rendering thread
  void prepare(const Instance& ob,const Geom& g){
   auto& starts=g->detail->sprigs;
   auto ix=g->index();
   auto v=g->verts();
   shoots.reserve(starts.size()-1);
   // Use the same measured outline, lean, street height and building
   // clearances as the ray tracer. Every shoot has its own vertices.
   for(size_t i=1;i<starts.size();i++){
    uint32_t first=starts[i-1],last=starts[i];
    if(first==last)continue;
    uint32_t low=g->num,high=0;
    for(uint32_t j=first;j<last;j++){
     low=std::min(low,ix[j]);high=std::max(high,ix[j]);
    }
    float3 a={1.e8f,1.e8f,1.e8f},b=-a;
    for(uint32_t k=low;k<=high;k++){
     auto p=transformVertex(v[k],ob).pos();
     a=simd_min(a,p);b=simd_max(b,p);
    }
    // Both wind waves, leaf torsion and float quantization fit inside
    // this margin at the maximum possible sway (Foliage.metal).
    shoots.push_back({(a+b)*.5f,(b-a)*.5f+float3{.23f,.101f,.13f},first,last});
   }
   ready.store(true,std::memory_order_release);
  }
 };
 dispatch_queue_t worker=dispatch_queue_create("garden.paloalto.canopy",dispatch_queue_attr_make_with_qos_class(DISPATCH_QUEUE_SERIAL,QOS_CLASS_UTILITY,0));
 std::unordered_map<const Tree*,shared_ptr<Crown>> cache;
 bool enabled=true;
 uint64_t visits=0;
 const Crown* get(const Tree* tree,Geom g){
  auto& saved=cache[tree];
  if(!saved){
   // The map keeps a stable tree array. Limit retained bounds to the
   // last few blocks, even on a continuous ride across town.
   if(cache.size()>256){
    auto victim=tree;
    uint64_t oldest=visits+1;
    for(auto& [t,entry]:cache)if(entry&&entry->used<oldest){oldest=entry->used;victim=t;}
    if(victim!=tree)cache.erase(victim);
   }
   saved=make_shared<Crown>();
   auto item=saved;
   auto ob=asTree(*tree);
   dispatch_async(worker,^{@autoreleasepool{item->prepare(ob,g);}});
  }
  saved->used=++visits;
  return saved->ready.load(std::memory_order_acquire)?saved.get():nullptr;
 }
 bool draw(Encoder e,const Geom& g,int rank,const Tree* tree,int index,
            StreetVisibility& mask,size_t& triangles,size_t& draws){
  if(!enabled||!mask.enabled||!g->detail)return false;
  auto crown=get(tree,g);
  if(!crown)return false;
  auto range=g->detail->window(rank);
  const uint32_t end=range.begin+range.count;
  uint32_t begin=range.begin;
  auto flush=[&](uint32_t last){
   if(begin>=last)return;
   [e drawIndexedPrimitives:MTLPrimitiveTypeTriangle indexCount:last-begin indexType:MTLIndexTypeUInt32 indexBuffer:g->i indexBufferOffset:size_t(begin)*4];
   ++draws;triangles+=(last-begin)/3;
  };
  [e setVertexBuffer:g->v offset:0 atIndex:0];
  [e setVertexBufferOffset:index*sizeof(Instance) atIndex:2];
  if(rank>0&&rank<CanopySteps::full)[e setVertexBuffer:g->detail->ranks offset:0 atIndex:7];
  for(auto& part:crown->shoots){
   if(part.end<=range.begin)continue;
   if(mask.sees(part.center,part.extent))continue;
   flush(part.first);begin=part.end;
  }
  flush(end);
  return true;
 }
};
