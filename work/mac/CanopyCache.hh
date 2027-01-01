#pragma once
// Measured trees have unique crowns. Keep their wood, sprays and distant
// silhouettes available citywide. Expand the individual leaves only near
// the player. Shared species still have one permanent mesh per variant.
struct CanopyCache {
 // The fine window closes by 45.5 + 7.2 * 1.6 metres. Live shadow detail
 // ends nearer still. Leave several seconds of lead even on a fast train,
 // then keep the old block for a turn back at the next intersection.
 static constexpr float approach=118.f,release=165.f;
 struct Source {
  int kind,variant;
  Geom tree;
  vector<Orchard::Tip> tips;
  Geom grow()const{
   int count=int(tips.size());
   Orchard canopy(kind,variant,tree,count);
   canopy.populate(tips.data(),count);
   auto detail=canopy.finish(tree->v.device,tree);
   // The first vertices are copied from the already lit level-two tree.
   // Density uses only positions and materials. Rebuild the light field
   // from those same faces and apply it just to the new shoots.
   CanopyLight light(tree,kind);
   light.bake(detail,kind,tree->num);
   return detail;
  }
 };
 struct Job {
  dispatch_group_t finished=dispatch_group_create();
  std::atomic<bool> cancelled{false};
  Geom result;
  std::exception_ptr error;
  bool joined=false;
  const Geom& get(){
   if(!joined){
    dispatch_group_wait(finished,DISPATCH_TIME_FOREVER);
    joined=true;
   }
   if(error)std::rethrow_exception(error);
   if(!result)throw std::runtime_error("Measured crown unavailable.");
   return result;
  }
 };
 struct Entry {
  float2 root;
  shared_ptr<const Source> source;
  shared_ptr<Job> job;
 };
 vector<Entry> sites;
 dispatch_queue_t queue=dispatch_queue_create("garden.paloalto.measured",
  dispatch_queue_attr_make_with_qos_class(DISPATCH_QUEUE_SERIAL,QOS_CLASS_USER_INITIATED,0));

 void add(const Tree& t,const Geom& tree,const Orchard::Tip* tips,int count){
  auto slot=size_t(t.v-Tree::measured);
  if(sites.size()<=slot)sites.resize(slot+1);
  auto source=make_shared<Source>();
  source->kind=t.kind;source->variant=t.v;
  source->tree=tree;source->tips.assign(tips,tips+count);
  sites[slot]={{t.x,t.z},source,nullptr};
 }
 // Only the render thread owns the entries. A worker retains just its
 // immutable input and ticket, never the city or a pointer into a vector.
 // A return to the same spot cannot consume a cancelled job's result.
 void enqueue(Entry& e){
  auto source=e.source;
  auto job=e.job=make_shared<Job>();
  dispatch_group_async(job->finished,queue,^{@autoreleasepool{
   if(job->cancelled.load(std::memory_order_relaxed))return;
   try{job->result=source->grow();}
   catch(...){job->error=std::current_exception();}
  }});
 }
 void prepare(float2 center,bool active){
  vector<std::pair<float,size_t>> needed;
  for(size_t i=0;i<sites.size();i++){
   auto& e=sites[i];
   if(!e.source)continue;
   float d2=length_squared(e.root-center);
   if(e.job&&(!active||d2>sq(release))){
    e.job->cancelled.store(true,std::memory_order_relaxed);
    e.job.reset();
   }else if(!e.job&&active&&d2<=sq(approach)){
    needed.emplace_back(d2,i);
   }
  }
  std::sort(needed.begin(),needed.end());
  for(auto [distance,i]:needed)enqueue(sites[i]);
 }
 const Geom& get(int variant){
  auto& e=sites.at(variant-Tree::measured);
  if(!e.source)throw std::runtime_error("Missing measured crown source.");
  // A map jump or offline camera can skip the approach entirely. Finish
  // that mesh before the first visible frame, never swap in a stand-in.
  if(!e.job)enqueue(e);
  return e.job->get();
 }
};
