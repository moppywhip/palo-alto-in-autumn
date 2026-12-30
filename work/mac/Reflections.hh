#pragma once
#include "Support.hh"

static Instance asShrub(const Shrub& s){
 return Instance{{s.x,s.y,s.z,s.r},{cosf(s.a),sinf(s.a),s.h,6},vec4(rgb((uint32_t)s.color)),
  {0,0,0,s.flower>0?1.f:0.f},vec4(rgb((uint32_t)s.flower))};
}
static Instance asTree(const Tree& tr){
 const bool metres=tr.v>=Tree::measured;
 return Instance{{tr.x,tr.crown.w,tr.z,metres?1.f:tr.w},{cosf(tr.angle),sinf(tr.angle),metres?1.f:tr.h,1},vec4(rgb(tr.c)),tr.crown,tr.shape,tr.wallA,tr.wallB};
}
static Instance asActor(const Actor& a){
 return Instance{{a.x,a.y,a.z,a.scale},{cosf(a.angle),-sinf(a.angle),a.scale,a.kind},vec4(rgb(a.color)),
  {a.data[0],a.data[1],a.data[2],a.data[3]},{a.data[4],a.data[5],a.data[6],a.data[7]}};
}
static inline float curve(float lo,float hi,float a){float y=sat((a-lo)/(hi-lo));return y*y*(3.f-2.f*y);}
// Keep reflected foliage and the ray-traced shadows on the same side
// of the facade as the raster canopy. See clearEaves in autumn.metal.
static inline void bendCrown(float& x,float& z,float y,float4 wall){
 if(wall.w<=0)return;
 float up=std::max(0.f,y-wall.w);
 float span=std::min(1.429f,wall.z*.437f);
 float flex=std::max(0.f,x*wall.x+z*wall.y-wall.z+span-.71f*up*up);
 float bow=flex*flex/(flex+span);
 x-=bow*wall.x;z-=bow*wall.y;
}
static Vertex transformVertex(Vertex v,const Instance& obj){
 if(obj.spin.w==2.f&&obj.flex.y==0.f){
  float roll=obj.flex.w,pitch=obj.last.x;
  float y=v.y+v.z*roll;
  v.z-=v.y*roll;
  v.y=y+v.x*pitch;
  v.x-=y*pitch;
 }
 float x=v.x,z=v.z;
 v.x=obj.center.x+(x*obj.spin.x+z*obj.spin.y)*obj.center.w;
 v.z=obj.center.z+(z*obj.spin.x-x*obj.spin.y)*obj.center.w;
 float y=v.y;
 v.y=obj.center.y+y*obj.spin.z;
 if(obj.spin.w==1.f){
  float u=v.x-obj.center.x,w=v.z-obj.center.z;
  float inv=1.f/sqrtf(std::max(.00001f,u*u+w*w));
  float a=u*inv,b=w*inv,i=a*a-b*b,j=2.f*a*b;
  float outline=obj.flex.x*i+obj.flex.y*j+obj.flex.z*(a*i-b*j)+obj.flex.w*(b*i+a*j);
  float breadth=curve(1.68f,4.469f,y);
  float radius=obj.last.z*(1-breadth)+(1.f+outline)*breadth;
  float sway=curve(2.18f,8.34f,y);
  u=u*radius+sway*obj.last.x;
  w=w*radius+sway*obj.last.y;
  v.y+=std::min(4.04f*std::max(-.644f,1-obj.spin.z),3.48f*obj.spin.z-.239f)*curve(.16f,3.8f,y)*(1-curve(4.f,13.74f,y));
  bendCrown(u,w,v.y,obj.wallA);
  if(obj.wallB.w>0){
   // At an acute corner a bend away from B can return through A.
   // Steer along the tangent of B to preserve the first clearance.
   auto A=obj.wallA,B=obj.wallB;
   float up=std::max(0.f,v.y-A.w);
   float limit=A.z+.71f*up*up;
   float before=u*A.x+w*A.y;
   bendCrown(u,w,v.y,B);
   float past=u*A.x+w*A.y-(.84f*limit+.16f*before);
   if(past>0){
    float d=A.x*B.x+A.y*B.y;
    float k=past/std::max(.00001f,1.f-d*d);
    u-=k*(A.x-d*B.x);w-=k*(A.y-d*B.y);
   }
  }
  v.x=obj.center.x+u;
  v.z=obj.center.z+w;
 }
 float nx=v.nx,nz=v.nz;
 v.nx=lrintf(nx*obj.spin.x+nz*obj.spin.y);
 v.nz=lrintf(nz*obj.spin.x-nx*obj.spin.y);
 if((v.mat>=25&&v.mat<=32&&(obj.spin.w==1.f||obj.spin.w==6.f))||v.mat==58){
  v.red*=obj.pigment.x;v.green*=obj.pigment.y;v.blue*=obj.pigment.z;
 }
 return v;
}
struct Source {
 Geom mesh;
 Instance instance={};
 const CampusWalk::Surface* finishes=nullptr;
};
struct ReflectionSet {
 Buffer triangles;
 id<MTLAccelerationStructure> structure;
 uint32_t solid=0,total=0;
 float3 center={0,0,0};
 double buildMs=0;
};
struct Reflections {
 GPU dev;
 Queue queue;
 dispatch_queue_t worker;
 std::mutex ready;
 shared_ptr<ReflectionSet> active;
 std::atomic_bool inFlight{false};
 float3 last={1e6f,0,0};
 Reflections(GPU d):dev(d){
  queue=[d newCommandQueue];
  worker=dispatch_queue_create("garden.paloalto.light",dispatch_queue_attr_make_with_qos_class(DISPATCH_QUEUE_SERIAL,QOS_CLASS_USER_INITIATED,0));
 }
 ~Reflections(){finish();}
 void finish(){if(worker)dispatch_sync(worker,^{});}
 shared_ptr<ReflectionSet> snapshot(){
  std::lock_guard lock(ready);
  return active;
 }
 // The two geometry ranges share a packed vertex stream. Keep the winding
 // for each triangle for barycentric interpolation after the ray hits.
 void build(float3 center,const vector<Source>& objects){
  auto t=seconds();
  auto rt=make_shared<ReflectionSet>();rt->center=center;
  vector<Vertex> surface,leaf;
  surface.reserve(750000);leaf.reserve(290000);
  vector<Vertex> transformed;
  for(auto& ob:objects){
   auto m=ob.mesh;
   if(!m||m->count<3)continue;
   auto p=m->verts();auto ix=m->index();
   if(ob.instance.spin.w>.5f){
    transformed.resize(m->num);
    for(int i=0;i<m->num;i++)transformed[i]=transformVertex(p[i],ob.instance);
    p=transformed.data();
   }
   for(size_t i=0;i<m->count;i+=3){
    auto& a=p[ix[i]];
    if(a.v>2048.f&&std::abs(a.u)>2048.f)continue; // swinging door hardware
    if(ob.instance.spin.w==2.f&&a.u< -10.f)continue; // parked, no driver
    // Normals use signed bytes. Material is an unsigned byte. Skip
    // leaf cards here, but retain fired clay (127) and glaze (128).
    int mat=ob.finishes?ob.finishes[(a.mat+64)*256+a.ao].finish:static_cast<uint8_t>(a.mat);
    if((mat>=99&&mat<=126)||mat==35||mat==74||(mat>=69&&mat<=72)||mat==62||mat==43||mat==49||mat==32||mat==33||mat==34)continue;
    auto& b=p[ix[i+1]];auto& c=p[ix[i+2]];
    if(std::abs(a.x-center.x)>128&&std::abs(b.x-center.x)>128&&std::abs(c.x-center.x)>128)continue;
    if(std::abs(a.z-center.z)>128&&std::abs(b.z-center.z)>128&&std::abs(c.z-center.z)>128)continue;
    float3 u=b.pos()-a.pos(),v=c.pos()-a.pos();
    auto cp=cross(u,v);
    if(dot(cp,cp)<.00000027f)continue;
    auto& out=((mat>=25&&mat<=31)||mat==21||mat==22||mat==81||mat==45||mat==47)?leaf:surface;
    if(ob.finishes){
     // Ray hits use ordinary scene material codes. Repeated UVs on
     // survey materials follow their physical plane like campusFinish.
     auto append=[&](Vertex v){
      v.mat=mat;v.ao=225;
      const float ratio=mat==3||mat==2?6.f:mat==4?5.5f:mat==14?3.2f:2.4f;
      auto n=v.norm();auto p=v.pos();
      v.u=(fabsf(n.y)>.7f?p.x:p.x*n.z-p.z*n.x)/ratio;
      v.v=(fabsf(n.y)>.7f?p.z:p.y)/ratio;
      out.push_back(v);
     };
     append(a);append(b);append(c);
    }else{out.push_back(a);out.push_back(b);out.push_back(c);}
   }
  }
  if(surface.empty()){
   Vertex a={},b={},c={};a.y=b.y=c.y=-1800.f;b.z=1;c.x=1;
   surface={a,b,c};
  }
  rt->solid=(int)surface.size()/3;
  rt->total=rt->solid+(int)leaf.size()/3;
  rt->triangles=buffer(dev,rt->total*3*sizeof(Vertex),@"Nearby architecture and leaves");
  auto ptr=(Vertex*)rt->triangles.contents;
  memcpy(ptr,surface.data(),surface.size()*sizeof(Vertex));
  if(!leaf.empty())memcpy(ptr+surface.size(),leaf.data(),leaf.size()*sizeof(Vertex));
  auto ranges=[NSMutableArray array];
  for(int j=0;j<2;j++){
   if(j&&leaf.empty())continue;
   auto range=[MTLAccelerationStructureTriangleGeometryDescriptor descriptor];
   range.opaque=j==0;
   range.vertexFormat=MTLAttributeFormatFloat3;range.vertexStride=sizeof(Vertex);
   range.vertexBuffer=rt->triangles;range.vertexBufferOffset=j?surface.size()*sizeof(Vertex):0;
   range.triangleCount=j?rt->total-rt->solid:rt->solid;
   [ranges addObject:range];
  }
  auto desc=[MTLPrimitiveAccelerationStructureDescriptor descriptor];
  desc.geometryDescriptors=ranges;
  desc.usage=MTLAccelerationStructureUsagePreferFastBuild;
  auto sizes=[dev accelerationStructureSizesWithDescriptor:desc];
  rt->structure=[dev newAccelerationStructureWithSize:sizes.accelerationStructureSize];
  rt->structure.label=@"Local streetscape";
  auto temp=[dev newBufferWithLength:sizes.buildScratchBufferSize options:MTLResourceStorageModePrivate];
  auto cmd=[queue commandBuffer];cmd.label=@"Ray tracing geometry";
  auto enc=[cmd accelerationStructureCommandEncoder];
  [enc buildAccelerationStructure:rt->structure descriptor:desc scratchBuffer:temp scratchBufferOffset:0];
  [enc endEncoding];[cmd commit];[cmd waitUntilCompleted];
  if(cmd.error){NSLog(@"Ray scene error %@",cmd.error);return;}
  rt->buildMs=(seconds()-t)*1000;
  std::lock_guard lock(ready);active=rt;
 }
 void refresh(float3 center,vector<Source>& sources,bool force){
  if(force)finish();
  if(inFlight)return;
  inFlight=true;last=center;
  auto src=make_shared<vector<Source>>(std::move(sources));
  dispatch_async(worker,^{@autoreleasepool{
   this->build(center,*src);this->inFlight=false;
  }});
  if(force)finish();
 }
};
