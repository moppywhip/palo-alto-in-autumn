#pragma once
#include "CampusWalk.hh"
// Campus lawns follow the surveyed triangles. Coordinates within a
// metre come from the world seed in Meadow.metal. Each soil sample
// stores a height and a local tangent, so the foot of a blade stays
// on the same plane even on the sloping edge of a walk.
struct CampusField {
 static constexpr int pitch=16,span=32,size=span*pitch;
 enum Kind : uint32_t { lawn=4,rough=5,dirt=6,path=7,street=8,other=9 };
 static uint32_t kind(uint32_t q){return (q>>10)&15;}
 static float height(uint32_t q){return float(q>>14)*(1.f/2048)-32.f;}
 static uint32_t slope(float x){return uint32_t(std::clamp(int(roundf(32.f*x))+16,0,31));}
 static float2 tilt(uint32_t q){return (float2{float(q&31),float((q>>5)&31)}-16.f)/32.f;}
 struct Shelter {uint8_t crown,base;};
 struct Tree {CampusWalk::Trunk stem;uint32_t id;};
 vector<Shelter> shade;
 vector<Tree> trees;
 vector<uint32_t> cover;
 int x0=0,z0=0;
 bool live=false;
 void triangle(float3 A,float3 B,float3 C,Kind use){
  const float3 n=cross(B-A,C-A);
  if(fabsf(n.y)<.00001f)return;
  const float2 fall=-n.xz/n.y;
  if(simd_length_squared(fall)>.81f)return;
  const uint32_t finish=(use<<10)|(slope(fall.y)<<5)|slope(fall.x);
  float2 origin={float(x0),float(z0)};
  auto vertex=[&](float2 p){return (p-origin)*float(pitch)-.5f;};
  const float2 start=vertex(A.xz);
  float2 a=start,b=vertex(B.xz),c=vertex(C.xz);
  if(a.y>b.y)std::swap(a,b);
  if(b.y>c.y)std::swap(b,c);
  if(a.y>b.y)std::swap(a,b);
  if(c.y-a.y<.00001f)return;
  const float step=(c.x-a.x)/(c.y-a.y);
  const float2 slopeQ=fall*(2048.f/pitch);
  const float h0=(A.y+32.f)*2048.f+.5f;
  auto fill=[&](float2 u,float2 v){
   const int begin=std::max(0,int(ceilf(u.y)));
   const int end=std::min(size,int(ceilf(v.y)));
   if(begin>=end||v.y-u.y<.00001f)return;
   const float increment=(v.x-u.x)/(v.y-u.y);
   for(int z=begin;z<end;z++){
    const float x=a.x+step*(z-a.y),X=u.x+increment*(z-u.y);
    const int left=std::max(0,int(ceilf(std::min(x,X))));
    const int right=std::min(size,int(ceilf(std::max(x,X))));
    if(left>=right)continue;
    uint32_t *row=cover.data()+size*z;
    const float h=h0+(float(z)-start.y)*slopeQ.y;
    // The highest face wins. At a tie, hard surfaces win over plants
    // independently of the order in which two mesh tiles are visited.
    for(int j=left;j<right;j++){
     const auto y=uint32_t(std::clamp(h+(float(j)-start.x)*slopeQ.x,1.f,262143.f));
     row[j]=std::max(row[j],(y<<14)|finish);
    }
   }
  };
  fill(a,b);fill(b,c);
 }
 uint32_t sample(float2 p)const{
  if(!live)return 0;
  const float2 uv=(p-float2{float(x0),float(z0)})*float(pitch);
  if(simd_any(uv<0)||simd_any(uv>=float(size)))return 0;
  return cover[int(uv.y)*size+int(uv.x)];
 }
 static float surface(uint32_t plane,float2 point){
  const float2 uv=point*float(pitch);
  return height(plane)+dot((uv-floor(uv)-.5f)/float(pitch),tilt(plane));
 }
 void shelter(CampusWalk& walk,float2 origin){
  shade.assign(size*size,{});
  const unsigned stamp=++walk.stamp;
  // Roots are indexed by their actual extent. Look out to the longest
  // reach of a branch, including over the edge of this sample window.
  CampusWalk::cover(origin-12.f,origin+float(span+12),[&](int k){
   auto cell=walk.cells.find(k);
   if(cell==walk.cells.end())return;
   for(uint32_t id:cell->second.trees){
    auto& t=walk.trunks[id];
    if(t.seen==stamp||t.crown<=0.f||t.h<1.953f)continue;
    t.seen=stamp;
    float2 middle=(t.origin.xz-origin)*float(pitch)-.5f;
    float r=std::clamp(t.crown,1.3f,9.45f)*pitch;
    if(simd_any(middle< -r-3.f*pitch)||simd_any(middle>r+float(size+3*pitch)))continue;
    trees.push_back({t,id});
    float bark=t.r*pitch,reach=std::max(.95f*pitch,bark*2.08f);
    int x=std::max(0,int(middle.x-r)),X=std::min(size,int(middle.x+r)+1);
    int z=std::max(0,int(middle.y-r)),Z=std::min(size,int(middle.y+r)+1);
    for(int j=z;j<Z;j++)for(int i=x;i<X;i++){
     float d=length(float2{float(i),float(j)}-middle);
     if(d>=r)continue;
     auto& a=shade[j*size+i];
     auto sq=[](float x){return x*x;};
     float fall=std::max(0.f,1.f-sq(d/r));
     float contact=std::clamp(1.f-(d-bark)/reach,0.f,1.f);
     a.crown=std::max(a.crown,uint8_t(255.f*fall*fall));
     a.base=std::max(a.base,uint8_t(255.f*contact*contact));
    }
   }
  });
  std::sort(trees.begin(),trees.end(),[](const Tree& a,const Tree& b){return a.id<b.id;});
 }
 void rebuild(CampusWalk* walk,int x,int z){
  trees.clear();live=false;x0=x;z0=z;
  if(!walk||walk->paths.empty()||x>=-363)return;
  const float2 lo={float(x),float(z)},hi=lo+float(span);
  // Use the walking index directly, without filling or moving either
  // collision cache. The tiles can contain large amounts of roof detail.
  const unsigned stamp=++walk->stamp;
  CampusWalk::cover(lo,hi,[&](int k){
   auto cell=walk->cells.find(k);
   if(cell==walk->cells.end())return;
   for(auto index:cell->second.runs){
    auto& r=walk->runs[index];
    if(r.seen==stamp)continue;
    r.seen=stamp;
    if(simd_any(r.hi.xz<lo)||simd_any(r.lo.xz>hi))continue;
    const auto& tile=walk->paths[r.tile];
    for(auto i=r.first;i<r.stop;i+=3){
     const auto* ix=tile.triangles+i;
     const Vertex& v=tile.vertices[ix[0]];
     const auto& s=walk->surfaces[(v.mat+64)*256+v.ao];
     if(!s.grade)continue;
     const auto a=v.pos(),b=tile.vertices[ix[1]].pos(),c=tile.vertices[ix[2]].pos();
     if(simd_any(simd_max(a.xz,simd_max(b.xz,c.xz))<lo)||
        simd_any(simd_min(a.xz,simd_min(b.xz,c.xz))>hi))continue;
     if(!live){cover.assign(size*size,0);live=true;}
     // The painted football pitch already has its mowing lines, chalk
     // and inlays baked into one sheet. Preserve its surface as drawn.
     Kind use=s.detail==-5?other:s.detail==-6?dirt:
              s.finish==4?lawn:s.finish==44?rough:
              s.finish==2||s.finish==46?street:s.finish==3||s.finish==5?path:other;
     triangle(a,b,c,use);
    }
   }
  });
  if(live)shelter(*walk,lo);
 }
};
