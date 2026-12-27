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
struct SightLines{
 static constexpr unsigned int group=96;
 struct Bounds{float3 lo,hi;};
 vector<Bounds> groups;
 void scan(Sweep& path,const Vertex* v,const uint32_t* triangles,unsigned int count){
  if(groups.empty()){
   groups.reserve((count+group-1)/group);
   for(unsigned int start=0;start<count;start+=group){
    unsigned int end=std::min(count,start+group);
    float3 lo={1e5f,1e5f,1e5f},hi=-lo;
    for(unsigned int k=start;k<end;k++){
     float3 p=v[triangles[k]].pos();
     lo=simd::min(lo,p);hi=simd::max(hi,p);
    }
    groups.push_back({lo,hi});
   }
  }
  for(size_t j=0;j<groups.size();j++){
   auto& box=groups[j];
   if(path.excludes(box.lo,box.hi))continue;
   unsigned int start=j*group,end=std::min(count,start+group);
   for(unsigned int k=start;k<end;k+=3){
    auto& a=v[triangles[k]];
    // Foliage flecks and moving door panels should not push the camera.
    if((a.mat>=25&&a.mat<=35)||a.mat==42||a.mat==43||a.mat==49||(a.v>2048&&fabsf(a.u)>2048))continue;
    path.face(a.pos(),v[triangles[k+1]].pos(),v[triangles[k+2]].pos());
   }
  }
 }
};
