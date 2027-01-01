// Compare each individual street tree before and after eviction. Include
// the data used by the depth pass, the dappled shadows and branch culling.
#include "../mac/City.hh"
static void check(bool ok,const char* what){
 if(!ok)throw std::runtime_error(what);
}
static void compare(id<MTLBuffer> a,id<MTLBuffer> b){
 check(a.length==b.length&&memcmp(a.contents,b.contents,a.length)==0,"Crown buffer changed on return");
}
int main(){
 @autoreleasepool{try{
  auto dev=MTLCreateSystemDefaultDevice();if(!dev)return 2;
  City c(dev,@"build/ready");c.treeModels();
  auto& cache=c.canopies;
  const auto occupied=[&]{
   return std::count_if(cache.sites.begin(),cache.sites.end(),[](auto& s){return bool(s.job);});
  };
  check(!occupied(),"Distant leaves expanded during load");
  int count=0,warm=0;
  size_t bytes=0;
  for(auto& t:c.trees)if(t.v>=Tree::measured){@autoreleasepool{
   auto& e=cache.sites.at(t.v-Tree::measured);
   check(e.source&&e.source->variant==t.v&&e.source->kind==t.kind&&
         e.root.x==t.x&&e.root.y==t.z,"Wrong specimen in cache");
   const int key=3000+t.v;
   check(!c.arboretum.count(key),"Permanent copy of individual crown");
   // A camera can skip straight to a specimen. Drop it, then request it
   // again before any other part of the street has had time to load.
   auto first=c.treeGeometry(key);
   check(first->detail&&first.get()==c.treeGeometry(key).get(),"Duplicate mesh");
   cache.prepare({},false);
   check(!occupied(),"Reduced detail left a crown resident");
   auto second=c.treeGeometry(key);
   check(second!=first&&second->detail,"Did not rebuild detailed leaves");
   compare(first->v,second->v);compare(first->i,second->i);
   const auto &a=*first->detail,&b=*second->detail;
   compare(a.ranks,b.ranks);
   check(a.sprigs==b.sprigs&&memcmp(a.start,b.start,sizeof(a.start))==0
       &&memcmp(a.size,b.size,sizeof(a.size))==0,"Different shoot window");
   auto base=c.arboretum.at(2000+t.v);
   check(memcmp(first->v.contents,base->v.contents,base->v.length)==0,"Wood/spray colour changed");
   bytes+=first->v.length+first->i.length+a.ranks.length;
   cache.prepare({},false);
   count++;
  }}
  check(count>=263&&count==c.measuredSizes.size(),"Missing survey trees");

  // Jump among distant streets without joining background work. Keep
  // everything on the same block across a turn, then release it past the
  // outer limit. Reversing direction should never produce an empty crown.
  for(const auto& site:cache.sites){
   if(!site.source)continue;
   cache.prepare(site.root,true);
   auto current=site.job;
   check(current&&!current->cancelled,"Tree missing after jump");
   for(auto& e:cache.sites)if(e.source){
    auto d=distance(site.root,e.root);
    if(d<=CanopyCache::approach-.01f)check(e.job&&!e.job->cancelled,"Gap in approach");
    if(d>CanopyCache::release+.01f)check(!e.job,"Distant crown stayed resident");
   }
   warm=std::max(warm,int(occupied()));
   float2 turn=site.root+float2{(CanopyCache::approach+CanopyCache::release)/2,0};
   cache.prepare(turn,true);
   check(site.job==current&&!current->cancelled,"Rebuilt a tree during a turn");
   cache.prepare(site.root+float2{CanopyCache::release+1,0},true);
   check(!site.job&&current->cancelled,"Failed to cancel an old request");
  }
  check(warm>1&&warm<count,"Loaded the entire survey");
  cache.prepare({},false);
  dispatch_sync(cache.queue,^{});
  check(!occupied(),"Cancelled work published into a new view");
  printf("Matched %d measured crowns (%.1f MB), up to %d requested across adjacent streets\n",
      count,bytes/1e6,warm);
  return 0;
 }catch(const std::exception& e){fprintf(stderr,"Canopy cache: %s\n",e.what());return 1;}}
}
