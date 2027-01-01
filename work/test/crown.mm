#include "../mac/Renderer.hh"
// Validate the Metal index windows, including intermediate distances. Quantify
// temporal variation from jitter and alpha cutouts without wind or camera motion.
// Test the distribution of coverage over representation changes, including
// the shorter range for small trees. A centimetre should never replace an
// entire canopy, even at the boundary of two transition bands.
static bool detailBands(){
 for(int q=0;q<=3;q++){
  const float near=q==3?74:q==2?60:q==1?48:30,mid=q==3?151:q==2?116:q==1?93:64;
  const int range=q==3?344:q==2?261:q==1?211:163;
  for(int limit:{0,158,range}){
   const int start=limit?2:q==3?4:q==2?3:1;
   float previous=start+1.f;
   int seen=0;
   for(int cm=0;cm<=(limit?limit:138)*100;cm++){
    const float d=cm*.01f;
    auto at=limit?Greenery::tree(d,near,mid,float(limit)):Greenery::shrub(d,q);
    if(at.level<0||at.level>start||at.coverage<0||at.coverage>1)return false;
    if(at.split){
     if(!at.level||at.coverage==0||at.coverage==1)return false;
     seen|=1<<(at.level-1);
    }
    const float lod=at.level+at.coverage;
    if(lod>previous+.0001f||previous-lod>.01f)return false;
    previous=lod;
   }
   if(seen!=(1<<start)-1||fabsf(previous-(limit?0.f:1.f))>.0001f)return false;
  }
 }
 return true;
}
// At each distance a draw must contain every contributing shoot,
// every spray that is still visible, and exactly one copy of the wood.
static bool checkWindow(const Geom& mesh){
 const auto& cuts=*mesh->detail;
 const auto ranks=static_cast<const int8_t*>(cuts.ranks.contents);
 if(!ranks||cuts.ranks.length!=mesh->num)return false;
 auto band=[&](uint32_t first,uint32_t end,int expected){
  if(first>=end||end>mesh->i.length/4||first%3||end%3)return false;
  for(auto i=first;i<end;i++)if(ranks[mesh->index()[i]]!=expected)return false;
  return true;
 };
 if(!band(cuts.start[0],cuts.end(cuts.bins),0))return false;
 for(int i=1;i<=cuts.bins;i++)
  if(!band(cuts.start[i],cuts.start[i-1],i)||!band(cuts.end(i),cuts.end(i-1),-i))return false;
 for(int step=0;step<=cuts.full;step++){
  auto range=cuts.window(step);
  if(!range.count||range.begin>cuts.start[0]||range.begin+range.count<cuts.end(cuts.bins))return false;
  for(int i=1;i<=cuts.bins;i++){
   bool shoot=range.begin<=cuts.start[i];
   bool spray=range.begin+range.count>=cuts.end(i-1);
   if(shoot!=(i<=step)||spray!=(i+cuts.overlap>step))return false;
  }
 }
 return true;
}
static bool shootBlend(){
 for(float radius:{.18f,.65f,1.f,1.78f}){
  int last=CanopySteps::full;
  for(int cm=0;cm<=6800;cm++){
   float progress=CanopySteps::progress(.01f*cm,radius);
   int step=CanopySteps::windowFor(progress);
   if(step>last||step<last-1)return false;
   for(int rank=1;rank<=CanopySteps::bins;rank++){
    float t=curve(0,CanopySteps::overlap,progress+1-rank);
    if((t>0&&rank>step)||(t<1&&rank+CanopySteps::overlap<=step))return false;
   }
   last=step;
  }
  if(last)return false;
 }
 return true;
}
// The ornamental row outside Bloomingdale's used to brush both the
// walker and the lens. Check actual leaves as well as the coarse sprays.
// Compare to the grade at the trunk. Keep a handspan for wind motion.
static bool checkPathCrowns(City& city){
 int count=0;
 float lowest=100;
 for(const auto& t:city.trees){
  if(t.kind!=14||t.type!=5)continue;
  if(t.h>=.64f)continue;
  auto ob=asTree(t);
  if(ob.last.z>=0)return false;
  for(int lod=0;lod<=3;lod++){
   const auto& g=city.treeGeometry(t.model()+1000*lod);
   int tips=0;
   for(int j=0;j<g->num;j++){
    const auto& src=g->verts()[j];
    if((src.mat<25||src.mat>32)&&(src.mat<99||src.mat>126))continue;
    const auto p=transformVertex(src,ob);
    if(sq(p.x-t.x)+sq(p.z-t.z)<sq(.62f))continue;
    lowest=std::min(lowest,p.y-t.crown.w);
    ++tips;
   }
   if(!tips)return false;
  }
  count++;
 }
 printf("Raised crape myrtles: %d trees, four detail levels, lowest tip %.3f m above root\n",count,lowest);
 return count>=115&&lowest>2.3f;
}
int main(){
 if(!detailBands())return 24;
 if(!shootBlend())return 26;
 @autoreleasepool{try{
  auto d=MTLCreateSystemDefaultDevice();if(!d)return 2;
  City c(d,@"build/ready");Renderer r(d,c);
  r.setQuality(3);
  // Sample every cm in the reference tree. Branches must not cross
  // vertically as the species is rescaled to a small garden specimen.
  if(!checkPathCrowns(c))return 28;
  for(int dm=39;dm<=468;dm++)for(int sign:{-1,1}){
   if(sign<0&&dm>=90)continue;
   float sy=dm/140.f,prev=-.001f;
   Instance o={};o.spin={1,0,sy,1};o.center.w=1;o.last.z=sign;
   for(int cm=0;cm<=1500;cm++){
    Vertex p={};p.y=cm*.01f;
    auto v=transformVertex(p,o);
    if(v.y<=prev){printf("Fold at %.3f for %.2f m tree\n",p.y,dm*.1f);return 10;}
    if(cm==1400&&fabsf(v.y-dm*.1f)>.001f)return 11;
    prev=v.y;
   }
  }
  // Sweep the actual trees, with the detailed asset in its measured
  // orientation. A rest vertex at or below the roof may never touch the
  // wall, regardless of which way that limb points in the shared model.
  int count=0,pairs=0,turned=0,cleared=0,leaks=0,inspected=0;
  float excess=0;
  for(auto& t:c.trees){
   if(!t.wallA.w)continue;
   ++count;if(t.wallB.w)++pairs;
   auto g=c.treeGeometry(t.model()+3000);
   Instance ob=asTree(t),free=ob;
   free.wallA=free.wallB=float4{};
   bool moved=false;
   for(int j=0;j<g->num;j+=std::max(1,int(g->num)/160)){
    const auto& src=g->verts()[j];
    auto p=transformVertex(src,ob),u=transformVertex(src,free);
    inspected++;
    if(!std::isfinite(p.x+p.y+p.z)||p.y!=u.y)return 21;
    if(length_squared(p.pos()-u.pos())>.0001f)moved=true;
    for(auto wall:{ob.wallA,ob.wallB}){
     if(wall.w<=0||p.y>wall.w)continue;
     auto across=[&](Vertex v){return (v.x-t.x)*wall.x+(v.z-t.z)*wall.y-wall.z;};
     if(across(u)>.01f&&across(p)<0)cleared++;
     if(across(p)>.001f){leaks++;excess=std::max(excess,across(p));}
    }
   }
   if(moved)turned++;
  }
  printf("Facade checks on %d trees, %d double, %d adjusted, %d samples, %d cleared, %d beyond limit by up to %.3f m\n",count,pairs,turned,inspected,cleared,leaks,excess);
  if(count<5000||pairs<1500||turned<1000||!cleared||leaks)return 22;

  int models=0,steps=0;uint64_t leaves=0,tri=0;
  int palms=0,measured=0;
  for(auto [kind,v]:c.treeKeys){
   const int key=3000+Tree::model(kind,v);
   const auto& g=c.treeGeometry(key);
   if(v>=Tree::measured)measured++;
   if(bool(g->detail)!=(kind!=7))return 25;
   if(!g->detail){palms++;continue;}
   auto coarse=c.arboretum.at(key-1000);
   if(g->detail->size[0]!=coarse->count||g->detail->start[CanopySteps::bins]!=0)return 5;
   for(size_t j=0;j<g->i.length/4;j++)if(g->index()[j]>=g->num)return 6;
   if(!checkWindow(g))return 27;
   for(int j=0;j<g->num;j++){
    auto& p=g->verts()[j];
    if(!isfinite(p.x+p.y+p.z+p.u+p.v)||length(p.norm())<.75f){
      printf("Invalid vertex %d/%d seed %d material %d at %s normal %s\n",j,g->num,key,int(p.mat),vecString(p.pos()).UTF8String,vecString(p.norm()).UTF8String);
      return 7;
    }
    if(p.mat>=99&&p.mat<=124){
     ++leaves;
     int bank=p.mat==99?int(floorf(.5f*p.u+.18f)):0;
     if(bank<0||bank>24||p.u<2*bank||p.u>2*bank+1||p.v<0||p.v>1)return 15;
    }
   }
   for(int i=0;i<=CanopySteps::bins;i++){
    auto offset=g->detail->start[i],count=g->detail->size[i];
    if(size_t(offset+count)*4>g->i.length||count%3||offset%3)return 8;
    if(i&&g->detail->size[i-1]>=count)return 9;
    steps++;
   }
   tri+=g->count/3;models++;
  }
  // Count modelled specimens directly as new streets join the inventory.
  if(measured<263||measured!=c.measuredSizes.size()||palms!=4||models+palms!=c.treeKeys.size())return 23;
  printf("%d models, %d transitions, %llu leaves, %llu triangles\n",models,steps,leaves/6,tri);
  const int w=1600,h=1000;
  auto target=texture(d,@"Motion test",w,h,Screen);
  c.view(43.8,-8.36,.98f,1.17f);
  r.wind=false;
  vector<float> last(w*h,0);
  double change=0;int samples=0,visible=0;
  for(int j=-16;j<=32;j++){@autoreleasepool{
   auto cmd=[r.queue commandBuffer];
   r.render(cmd,target,2.011f);
   auto data=Renderer::readPixels(cmd,target);
   [cmd commit];[cmd waitUntilCompleted];
   if(cmd.error)fail(cmd.error.localizedDescription);
   if(j<0)continue;
   auto rgb=(const uint8_t*)data.contents;
   for(size_t i=0;i<last.size();i++){
    float y=rgb[4*i+2]*.2126f+rgb[4*i+1]*.7152f+rgb[4*i]*.0722f;
    if(j>0){float e=fabsf(y-last[i]);change+=e;visible+=int(e>18);samples++;}
    last[i]=y;
   }
  }}
  printf("Stationary canopy, 32 frame pairs, mean luma difference %.3f / 255, %.4f%% > 18\n",change/samples,100.*visible/samples);
  if(change/samples>1.7||visible>samples/200)return 11;
  return 0;
 }catch(const std::exception& e){fprintf(stderr,"Test failed: %s\n",e.what());return 1;}}
}
