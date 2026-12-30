#pragma once
// Cast a ball the size of the lens near plane through the visible geometry.
// Cover each closed triangle with two offset faces, three finite cylinders
// and their spherical end caps. Test both windings (glass has a single skin).
struct Sweep{
 float3 start,ray,lo,hi;
 float length,best,r;
 Sweep(float3 a,float3 delta,float pad=.136f):start(a),length(simd::length(delta)),best(length),r(pad){
  ray=delta/std::max(length,1e-8f);lo=simd::min(a,a+delta)-r;hi=simd::max(a,a+delta)+r;
 }
 bool excludes(float3 a,float3 b)const{return simd::any(a>hi)||simd::any(b<lo);}
 // Sheared hedges have a long axis, two flat sides and a level crown.
 // Intersect in the plant's own frame, using the inverse of turn() in
 // autumn.metal. The expansion allows for the lens on all six faces.
 void hedge(float3 foot,float scale,float height,float angle){
  float3 middle=foot+float3{0,.516f*height,0};
  if(length_squared(start-middle)>sq(best+scale+height))return;
  const float c=cosf(angle),s=sinf(angle);
  auto local=[&](float3 d){return float3{c*d.x-s*d.z,d.y,s*d.x+c*d.z};};
  float3 p=local(start-middle),v=local(ray);
  float3 halfSize=float3{.566f*scale,.456f*height,.443f*scale}+r;
  float enter=-1.f,exit=best;
  int closest=0;
  for(int k=0;k<3;k++){
   if(fabsf(p[k])-halfSize[k]>fabsf(p[closest])-halfSize[closest])closest=k;
   if(fabsf(v[k])<1e-7f){
    if(fabsf(p[k])>halfSize[k])return;
    continue;
   }
   float a=(-halfSize[k]-p[k])/v[k],b=(halfSize[k]-p[k])/v[k];
   enter=std::max(enter,std::min(a,b));exit=std::min(exit,std::max(a,b));
   if(enter>=exit||exit<=0)return;
  }
  if(enter>=0)best=enter;
  else if(p[closest]*v[closest]<0)best=0;
 }
 void cap(float3 p,float radius){
  float3 v=start-p;
  float s=-dot(v,ray);if(s<=0)return;
  float q=s*s-(dot(v,v)-radius*radius);
  if(q>=0)best=std::min(best,std::max(0.f,s-sqrtf(q)));
 }
 void edge(float3 a,float3 b,float radius){
  float3 v=start-a,d=b-a;
  float l=dot(d,d);
  if(l<1e-10f)return;
  float u=dot(d,ray)/l,w=dot(d,v)/l;
  float3 f=ray-u*d,h=v-w*d;
  float k=dot(f,f),q=-dot(f,h);
  if(q<=0||k<1e-9f)return;
  float discr=q*q-k*(dot(h,h)-radius*radius);
  if(discr<0)return;
  float t=std::max(0.f,(q-sqrtf(discr))/k);
  float x=w+t*u;
  if(x>=0&&x<=1)best=std::min(best,t);
 }
 void face(float3 a,float3 b,float3 c){
  if(excludes(simd::min(a,simd::min(b,c)),simd::max(a,simd::max(b,c))))return;
  float3 n=cross(b-a,c-a);
  float squared=dot(n,n);
  if(squared<1e-15f)return;
  n/=sqrtf(squared);
  float s=dot(n,start-a),v=dot(n,ray);
  if(fabsf(v)>1e-7f&&v*s<0){
   float t=std::max(0.f,(copysignf(r,s)-s)/v);
   if(t<best){
    float3 p=start+ray*t;
    if(dot(cross(b-a,p-a),n)>=0&&dot(cross(c-b,p-b),n)>=0&&dot(cross(a-c,p-c),n)>=0){best=t;return;}
   }
  }
  cap(a,r);cap(b,r);cap(c,r);
  edge(a,b,r);edge(b,c,r);edge(c,a,r);
 }
};
// Use the same motion as swing() in autumn.metal. Camera casts start
// at the player's shoulder, which has the same x,z as f.walker. Preserve
// the old cell bounds for static faces, expanding a group if it can move.
struct MovingPanel{
 float u=0,v=0;
 float2 pivot={},direction={},offset={};
 static bool encoded(const Vertex& a){return a.v>2048.f&&fabsf(a.u)>2048.f;}
 static bool fan(const Vertex& a){return a.v>6144.f&&a.v<=10240.f;}
 static void include(const Vertex& a,float3& lo,float3& hi){
  if(!encoded(a)||fan(a))return;
  if(a.v>10240.f){
   float3 radius={1.068f,0,1.068f};
   lo=simd::min(lo,a.pos()-radius);hi=simd::max(hi,a.pos()+radius);
   return;
  }
  float3 hinge={fabsf(a.u)-4096.f,a.y,a.v-4096.f};
  float r=length(a.pos()-hinge)+.002f;
  lo=simd::min(lo,hinge-float3{r,0,r});
  hi=simd::max(hi,hinge+float3{r,0,r});
 }
 void update(const Vertex& a,float3 walker){
  if(a.u==u&&a.v==v)return;
  u=a.u;v=a.v;
  float sign=u<0?-1.f:1.f;
  if(v>10240.f){
   float tag=v>18432.f?18432.f:v>14336.f?14336.f:10240.f;
   float2 rail=tag==18432.f?float2{0,1}:tag==14336.f?float2{1,0}:float2{-.55303282f,.83315947f};
   float2 d=float2{fabsf(u)-tag,v-tag}-walker.xz;
   float t=sat((length(d+rail*dot(rail,d)*.317f)-1.328f)/2.056f);
   offset=sign*(1.f-t*t*(3.f-2.f*t))*1.067f*rail;
   return;
  }
  pivot=float2{fabsf(u)-4096.f,v-4096.f};
  float m=sat((length(walker.xz-pivot)-2.775f)/2.249f);
  float angle=sign*(1.f-m*m*(3.f-2.f*m))*1.559f;
  direction=float2{cosf(angle),sinf(angle)};
 }
 float3 moved(float3 p)const{
  if(v>10240.f)p.xz+=offset;
  else{
   float2 r=p.xz-pivot;
   p.xz=pivot+float2{r.x*direction.x+r.y*direction.y,r.y*direction.x-r.x*direction.y};
  }
  return p;
 }
};
struct SightLines{
 static constexpr unsigned int group=96;
 struct Bounds{float3 lo,hi;};
 // Coarse bounds keep a long row of shop interiors out of a
 // sidewalk sweep without changing triangle order. Merge a fixed
 // number of adjacent groups after expanding any operable doors.
 static constexpr unsigned int span=16;
 vector<Bounds> groups,chunks;
 void scan(Sweep& path,const Vertex* v,const uint32_t* triangles,unsigned int count){
  if(groups.empty()){
   groups.reserve((count+group-1)/group);
   for(unsigned int start=0;start<count;start+=group){
    unsigned int end=std::min(count,start+group);
    float3 lo={1e5f,1e5f,1e5f},hi=-lo;
    for(unsigned int k=start;k<end;k++){
     float3 p=v[triangles[k]].pos();
     lo=simd::min(lo,p);hi=simd::max(hi,p);
     MovingPanel::include(v[triangles[k]],lo,hi);
    }
    if(groups.size()%span==0)chunks.push_back({lo,hi});
    else{
     auto& parent=chunks.back();
     parent.lo=simd::min(parent.lo,lo);
     parent.hi=simd::max(parent.hi,hi);
    }
    groups.push_back({lo,hi});
   }
  }
  MovingPanel panel;
  for(size_t i=0;i<chunks.size();i++){
   if(path.excludes(chunks[i].lo,chunks[i].hi))continue;
   size_t endGroup=std::min((i+1)*span,groups.size());
   for(size_t j=i*span;j<endGroup;++j){
    auto& box=groups[j];
    if(path.excludes(box.lo,box.hi))continue;
    unsigned int start=j*group,end=std::min(count,start+group);
    for(unsigned int k=start;k<end;k+=3){
     auto& a=v[triangles[k]];
     if((a.mat>=25&&a.mat<=35)||a.mat==42||a.mat==43||a.mat==49)continue;
     float3 b=v[triangles[k+1]].pos(),c=v[triangles[k+2]].pos();
     if(MovingPanel::encoded(a)){
      if(MovingPanel::fan(a))continue;
      panel.update(a,path.start);
      path.face(panel.moved(a.pos()),panel.moved(b),panel.moved(c));
     }else path.face(a.pos(),b,c);
    }
   }
  }
 }
};
