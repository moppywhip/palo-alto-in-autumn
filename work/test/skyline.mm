// Check the actual campus buffers and transitions on an Apple GPU. Run with
// python3 mac/check.py skyline
#include "../mac/Renderer.hh"

static void verify(bool ok,NSString *why){if(!ok)fail(why);}
int main(){
 @autoreleasepool{try{
  auto dev=MTLCreateSystemDefaultDevice();if(!dev)return 2;
  City city(dev,@"build/ready");
  Renderer renderer(dev,city);
  auto& campus=renderer.stanford;
  auto& forest=renderer.treeLine;
  verify(!campus.tiles.empty()&&campus.tiles.size()==campus.spans.size(),@"Missing campus silhouettes");
  verify(forest.trees>0&&forest.pigments&&forest.normals,@"Missing tree images");
  verify(forest.pigments.arrayLength==forest.normals.arrayLength,@"Unmatched tree images");
  size_t reduced=0,total=0,land=0;
  auto indices=(const uint32_t*)campus.skyline.contents;
  for(size_t i=0;i<campus.spans.size();i++){
   auto span=campus.spans[i];
   auto& g=campus.tiles[i];
   verify(span.first==reduced&&span.count%3==0&&4*(span.first+span.count)<=campus.skyline.length,@"Broken silhouette span");
   auto next=indices+span.first;
   auto end=next+span.count;
   auto full=g->index();
   auto v=g->verts();
   // Every triangle in a wide shot must come from that same tile. In
   // particular all terrain edges must stay closed between adjacent tiles.
   for(uint32_t j=0;j<g->count;j+=3){
    const auto& a=v[full[j]];
    auto& mat=city.campus.surfaces[(a.mat+64)*256+a.ao];
    bool same=next<end&&std::equal(next,next+3,full+j);
    if(same)next+=3;
    if(mat.grade==1.f){land++;verify(same,@"Gap in Stanford terrain");}
   }
   verify(next==end,@"Unexpected silhouette triangle");
   reduced+=span.count;total+=g->count;
  }
  auto data=static_cast<const TreeLine::Tree*>(forest.forest.contents);
  for(size_t i=0;i<forest.trees;i++){
   const auto& t=data[i];
   verify(t.center.w>0&&t.dimensions.x>0&&t.dimensions.w>=0&&t.dimensions.w<forest.pigments.arrayLength,
          @"Invalid distant crown");
  }
  auto target=texture(dev,@"Distant views",1000,625,Screen);
  // Enter the tower, change quality there and return to the entrance.
  // Screen-space terrain must extend all the way to the projection limit.
  city.view(-1721.8042f,873.2063f,-1.986f,-.205f);
  city.p.y=67.2f;
  size_t reached=0;
  for(int q:{0,1,2,3}){
   renderer.setQuality(q);
   auto cmd=[renderer.queue commandBuffer];
   renderer.render(cmd,target,93.f);[cmd commit];[cmd waitUntilCompleted];
   if(cmd.error)fail(cmd.error.localizedDescription);
   verify(renderer.elevated,@"Missing distant roofs");
   reached=campus.horizon.size();
   verify(reached>0&&reached+campus.nearby.size()<=campus.tiles.size(),@"Empty or duplicate campus tiles");
   vector<bool> used(campus.tiles.size());
   for(auto j:campus.horizon){
    verify(!used[j]&&campus.spans[j].count,@"Duplicate or empty horizon tile");
    used[j]=true;
   }
   float near=City::radiusFor(q)+155.f;
   for(size_t j=0;j<campus.tiles.size();j++){
    auto& g=campus.tiles[j];
    float d=length(g->center-city.p.pos())-g->radius;
    bool far=d>=near&&d<renderer.farPlane()&&campus.spans[j].count;
    verify(used[j]==far,@"Gap between the campus and the skyline");
   }
  }
  city.view(-1683.3962f,869.4068f,2.7264f,.233f);
  renderer.prepare(true);
  verify(!renderer.elevated,@"Stuck in high camera mode");
  for(auto j:campus.horizon)verify(campus.spans[j].height>24.f,@"Excess ground-level detail");
  printf("%zu trees, %zu / %zu triangles, %zu terrain faces, %zu far tiles above, %zu at street level\n",
         forest.trees,reduced/3,total/3,land,reached,campus.horizon.size());
  return 0;
 }catch(const std::exception& e){fprintf(stderr,"Skyline failed: %s\n",e.what());return 1;}}
}
