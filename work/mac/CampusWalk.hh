#pragma once
#include "SceneTypes.hh"
#include "Sweep.hh"
// Walk on the exact triangles submitted for the courtyards, sidewalks and
// stairs. A small local index follows the visitor, leaving distant geometry
// on the rendering side. Coordinates are always in the street frame.
struct CampusWalk {
 struct Face {float3 a,b,c;float3 lo,hi;int type,finish;bool landing,tier;};
 struct Surface {int d,n,finish,detail;float rough,normal,opacity,grade;};
 // References point into the immutable vertex streams. Subdivide each
 // tile into small contiguous runs and hang their bounds on an 8 m grid.
 // Walls do not disappear at tile boundaries. The renderer can cull
 // distant buildings without changing the collision model.
 struct MeshView {const Vertex* vertices;const uint32_t* triangles;};
 struct Run {float3 lo,hi;uint32_t tile,first,stop,seen;};
 // family zero includes parking and street furniture in this index.
 struct Trunk {float3 origin;float h,r;uint32_t seen;float crown;uint32_t family;};
 struct Cell {vector<uint32_t> runs,trees;};
 struct Door {const Vertex* hinge;float3 b,c;};
 struct Region {
  vector<Face> faces;
  vector<Door> doors;
  vector<Trunk> trees;
  float2 center={10000,10000};
 };
 Region feet,lens;
 // Floor views borrow either the renderer’s tiles or the offline mapping.
 vector<Geom> tiles;
 NSData* survey=nil;
 vector<vector<uint32_t>> surveyTiles;
 vector<Surface> surfaces;
 vector<MeshView> paths;
 vector<Run> runs;
 vector<Trunk> trunks;
 std::unordered_map<int,Cell> cells;
 uint32_t stamp=0;
 static int cell(float v){return int(floorf(v*.125f));}
 static int key(int u,int v){return u*32768+v;}
 template<class F> static void cover(float2 lo,float2 hi,F&& visit){
  for(int a=cell(lo.x);a<=cell(hi.x);a++)for(int b=cell(lo.y);b<=cell(hi.y);b++)visit(key(a,b));
 }
 void addPost(float3 pos,float h,float radius,float crown=0,uint32_t family=0){
  auto ix=uint32_t(trunks.size());
  trunks.push_back({pos,h,radius,0,crown,family});
  cover(pos.xz-radius,pos.xz+radius,[&](int k){cells[k].trees.push_back(ix);});
 }
 void addTree(float3 pos,float h,float radius,float crown=0,uint32_t family=0){
  if(radius<.034f||h<.57f)return;
  addPost(pos,h,radius,crown,family);
 }
 static bool ornament(int detail){
  return detail==-17||detail==-18||detail==-20||detail==-31||
         detail==-33||detail==-34||detail==-38||detail==-39||
         (detail<=-49&&detail>=-59);
 }
 void addFloor(const Vertex* v,const uint32_t* index,uint32_t count){
  auto tile=uint32_t(paths.size());
  paths.push_back({v,index});
  // Volumetric sculpture casts can have tens of thousands of sub-centimetre
  // faces in one camera sweep. Reduce their dense surface samples to short
  // vertical columns once, using the same geometry that is sent to Metal.
  // Limit the conversion to complete runs. A run can straddle materials.
  struct Post {float3 low,high;};
  std::unordered_map<uint64_t,Post> bronze;
  auto surfaceDetail=[&](uint32_t i){
   const auto& q=v[index[i]];
   return surfaces[(q.mat+64)*256+q.ao].detail;
  };
  auto sample=[&](float3 p){
   // Measure the occupied part of each bin. The narrow aisles between
   // the Calais figures leave only a few cm beyond shoulder clearance.
   constexpr float pitch=.072f;
   int x=int(floorf(p.x/pitch)),z=int(floorf(p.z/pitch));
   uint64_t cell=(uint64_t(uint32_t(x))<<32)|uint32_t(z);
   auto& post=bronze.try_emplace(cell,Post{p,p}).first->second;
   post.low=simd_min(post.low,p);
   post.high=simd_max(post.high,p);
  };
  for(uint32_t j=0;j<count;){
   float3 lo={1.e7f,1.e7f,1.e7f},hi=-lo;
   uint32_t stop=std::min(j+48,count);
   int kind=surfaceDetail(j);
   // Keep the jambs, rails and posts underfoot. Ornamental ironwork,
   // carved stone and the bell action do not affect collision.
   if(kind==-12||ornament(kind)){
    bool fine=true;
    for(auto i=j+3;i<stop;i+=3)if(surfaceDetail(i)!=kind){fine=false;break;}
    if(fine){
     if(kind==-12)for(auto i=j;i<stop;i++)sample(v[index[i]].pos());
     j=stop;continue;
    }
   }
   for(uint32_t i=j;i<stop;i++){
    const auto& a=v[index[i]];
    auto q=a.pos();
    lo=simd_min(lo,q);hi=simd_max(hi,q);
    if(MovingPanel::encoded(a))MovingPanel::include(a,lo,hi);
   }
   if(!simd_all((lo> -1.e4f)&(hi<1.e4f))||simd_any(hi.xz-lo.xz>260.f))throw std::runtime_error("Invalid walking surface");
   auto ix=uint32_t(runs.size());
   runs.push_back({lo,hi,tile,j,stop,0});
   cover(lo.xz,hi.xz,[&](int k){cells[k].runs.push_back(ix);});
   j=stop;
  }
  for(const auto& [key,post]:bronze){
   const auto span=post.high-post.low;
   const auto middle=(post.high+post.low)*.5f;
   // Preserve short sections too, e.g. the hands. The vegetation filter
   // discards any tree shorter than 57 cm.
   addPost({middle.x,post.low.y,middle.z},std::max(span.y,.026f),
           std::max(.019f,.5f*length(span.xz)+.006f));
  }
 }
 void nearby(Region& cache,float2 here,float pad,float stride){
  if(simd_all(simd_abs(cache.center-here)<stride))return;
  cache.center=here;
  auto& subset=cache.faces;
  subset.clear();cache.trees.clear();cache.doors.clear();
  float2 low=here-pad,high=here+pad;
  ++stamp;
  cover(low,high,[&](int k){
   auto it=cells.find(k);if(it==cells.end())return;
   for(auto i:it->second.trees){
    auto& t=trunks[i];
    if(t.seen==stamp)continue;
    t.seen=stamp;
    if(simd_any(t.origin.xz>high+t.r)||simd_any(t.origin.xz<low-t.r))continue;
    cache.trees.push_back(t);
   }
   for(auto i:it->second.runs){
    auto& run=runs[i];
    if(run.seen==stamp)continue;
    run.seen=stamp;
    if(simd_any(run.hi.xz<low)||simd_any(run.lo.xz>high))continue;
    auto& src=paths[run.tile];
    for(uint32_t j=run.first;j<run.stop;j+=3){
     const auto* ix=src.triangles+j;
     const Vertex& v=src.vertices[ix[0]];
     auto a=v.pos(),b=src.vertices[ix[1]].pos(),c=src.vertices[ix[2]].pos();
     if(MovingPanel::encoded(v)){
      // At body contact the sensor has already fully opened both
      // leaves. The lens, however, can reach the door before then.
      if(&cache==&lens){
       cache.doors.push_back({&v,b,c});
       continue;
      }
      MovingPanel panel;
      panel.update(v,a);
      a=panel.moved(a);b=panel.moved(b);c=panel.moved(c);
     }
     auto hi=simd_max(a,simd_max(b,c)),lo=simd_min(a,simd_min(b,c));
     if(simd_any(hi.xz<low)||simd_any(lo.xz>high))continue;
     const auto& m=surfaces[(v.mat+64)*256+v.ao];
     // Fine carving above the portal is backed by the solid arch.
     if(ornament(m.detail))continue;
     bool tier=m.detail==-7||m.detail==-29||m.detail==-43||m.detail==-44;
     bool landing=tier||m.detail==-3||m.detail==-22||m.detail==-23||m.detail==-27||m.detail==-37;
     subset.push_back({a,b,c,lo,hi,int(m.grade),m.finish,landing,tier});
    }
   }
  });
  const auto first=std::partition(subset.begin(),subset.end(),[](const Face& f){return f.type==1;});
  std::partition(first,subset.end(),[](const Face& f){return f.type==2;});
 }
 void nearby(float x,float z){nearby(feet,float2{x,z},2.7f,1.55f);}
 static float det(float2 a,float2 b){return a.x*b.y-a.y*b.x;}
 static constexpr float missing=-1000.f;
 float grade(float x,float z,float old=missing,int* finish=nullptr){
  nearby(x,z);
  float2 p={x,z};
  float bare=missing,site=missing,stone=missing;
  int skin=4,hard=3;
  for(const auto& f:feet.faces){
   // Matching edges of the paving and the fountain steps can
   // differ by a millimetre when transformed to the city frame.
   // The two surveyed faces of a road seam can round to different
   // float positions. Keep that sliver from exposing the soil below
   // the surface to the feet and the follow camera.
   float seam=f.landing?.0027f:f.type==2&&(f.finish==2||f.finish==3)?.00072f:0.f;
   if(simd_any(p<f.lo.xz-seam)||simd_any(p>f.hi.xz+seam))continue;
   float2 r=f.b.xz-f.a.xz,s=f.c.xz-f.a.xz,q=p-f.a.xz;
   float a=det(r,s);
   if(fabsf(a)<.000002f)continue;
   float u=det(q,s)/a,v=det(r,q)/a;
   if(u<-.00001f||v<-.00001f||u+v>1.00001f){
    if(seam==0)continue;
    float k=seam/fabsf(a);
    if(u< -k*length(s)||v< -k*length(r)||u+v>1+k*length(s-r))continue;
    if(f.landing){
     if(f.hi.y-f.lo.y>.075f)continue;
     u=sat(u);v=std::clamp(v,0.f,1.f-u);
    }else{
     // Permit extrapolation by less than a millimetre along a shallow
     // road plane. A nearly vertical curb must never act as a floor.
     if(length_squared(cross(f.b-f.a,f.c-f.a))>1.16f*a*a)continue;
    }
   }
   float y=f.a.y+u*(f.b.y-f.a.y)+v*(f.c.y-f.a.y);
   if(f.type==1){bare=std::max(bare,y);continue;}
   float target=old>missing+1?old+.29f:std::max(bare,site)+.48f;
   if(f.type==2){
    // The raised landings and the basin span a dip in the terrain.
    // Put feet on the shallow bed, keeping the water plane for shading.
    if(f.finish==178)y-=.104f;
    // The bullnose has a short bevel. Spread a high riser over the
    // first two foot contacts, including at slower frame rates.
    if(f.landing&&old>missing+1&&y<=old+.399f)y=std::min(y,old+.287f);
    // A visitor below a bridge stays on the garden path when its
    // upper walk crosses the same point. On the bridge the approach
    // fills a dip in the hillside. Keep the actual deck on top.
    if(f.tier&&old>missing+1&&y>old+.404f)continue;
    if((bare==missing||f.landing||f.finish==178||y<=bare+.66f)&&y>site){site=y;skin=f.finish;}
   }else if(y<=target&&y>stone&&length_squared(cross(f.b-f.a,f.c-f.a))<2.2f*a*a){
    stone=y;hard=f.finish;
   }
  }
  if(site<bare){site=bare;skin=4;}
  if(stone>site){site=stone;skin=hard;}
  if(finish)*finish=skin;
  return site;
 }
 bool solid(float x,float z,float y,float radius){
  const auto p=float2{x,z};
  nearby(x,z);
  for(auto& t:feet.trees)if(t.origin.y<y+1.7f&&t.origin.y+t.h>y+.23f&&length_squared(t.origin.xz-p)<sq(radius+t.r))return true;
  for(auto& f:feet.faces){
   float step=f.landing?.399f:.29f;
   if(f.type==1||f.hi.y<y+step||f.lo.y>y+1.79f||
      simd_any(f.hi.xz<p-radius)||simd_any(f.lo.xz>p+radius))continue;
   auto edge=[&](float3 a,float3 b){
    if(a.y>b.y)std::swap(a,b);
    if(b.y<y+step||a.y>y+1.79f)return false;
    float3 e=b-a;
    float v=1.f/std::max(.00001f,e.y);
    float2 x0=a.xz+e.xz*sat((y+step-a.y)*v);
    float2 x1=b.xz-e.xz*sat((b.y-y-1.79f)*v);
    float2 d=x1-x0;
    return length_squared(p-x0-d*sat(dot(p-x0,d)/std::max(1.e-10f,dot(d,d))))<sq(radius);
   };
   if(edge(f.a,f.b)||edge(f.b,f.c)||edge(f.c,f.a))return true;
   // Clip a wall by two horizontal slices. This catches the interior of
   // broad triangles even when their edges are several metres away.
   for(float height:{y+.33f,y+.99f,y+1.58f}){
    if(height<f.lo.y||height>f.hi.y)continue;
    float2 hit={};bool first=true;
    auto cut=[&](float3 a,float3 b){
     if((a.y>height)==(b.y>height))return false;
     float2 v=a.xz+(b.xz-a.xz)*((height-a.y)/(b.y-a.y));
     if(first){hit=v;first=false;return false;}
     float2 d=v-hit;
     return length_squared(p-hit-d*sat(dot(p-hit,d)/std::max(1.e-10f,dot(d,d))))<sq(radius);
    };
    if(cut(f.a,f.b)||cut(f.b,f.c)||cut(f.c,f.a))return true;
   }
  }
  return false;
 }
 float camera(float3 p,float3 delta){
  const float margin=std::max(6.2f,length(delta)+.19f);
  nearby(lens,p.xz,margin+2.7f,2.5f);
  Sweep path(p,delta);
  for(auto& t:lens.trees){
   float3 top=t.origin+float3{0,t.h,0};
   if(path.excludes(t.origin-t.r,top+t.r))continue;
   path.edge(t.origin,top,t.r+path.r);
   path.cap(t.origin,t.r+path.r);
   path.cap(top,t.r+path.r);
  }
  for(auto& f:lens.faces)if(!path.excludes(f.lo,f.hi))path.face(f.a,f.b,f.c);
  MovingPanel panel;
  for(auto& door:lens.doors){
   panel.update(*door.hinge,p);
   path.face(panel.moved(door.hinge->pos()),panel.moved(door.b),panel.moved(door.c));
  }
  return sat((path.best<path.length?path.best-.022f:path.length)/std::max(path.length,.001f));
 }
};
