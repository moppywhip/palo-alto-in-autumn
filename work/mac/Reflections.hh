#pragma once
#include "Support.hh"
#include <map>
#include <chrono>
#include <condition_variable>

static Instance asShrub(const Shrub& s){
 return Instance{{s.x,s.y,s.z,s.r},{cosf(s.a),sinf(s.a),s.h,6},vec4(rgb((uint32_t)s.color)),
  {0,0,0,s.flower>0?1.f:0.f},vec4(rgb((uint32_t)s.flower))};
}
static Instance asTree(const Tree& tr){
 const bool metres=tr.v>=Tree::measured;
 return Instance{{tr.x,tr.crown.w,tr.z,metres?1.f:tr.w},{cosf(tr.angle),sinf(tr.angle),metres?1.f:tr.h,1},vec4(rgb(tr.c)),tr.crown,tr.shape,tr.wallA,tr.wallB};
}
// caltrainThrough.js uses the otherwise small suspension pitch slot
// for 2 + road camber. Separate the wheel plane from suspension roll
// here so the raster, shadow and reflection passes see the same tyres.
static inline bool oregonVehicle(const Actor& a){
 return a.kind==2&&a.key>=0&&a.key<12&&a.data[6]>1.5f;
}
static Instance asActor(const Actor& a){
 Instance result{{a.x,a.y,a.z,a.scale},{cosf(a.angle),-sinf(a.angle),a.scale,a.kind},vec4(rgb(a.color)),
  {a.data[0],a.data[1],a.data[2],a.data[3]},{a.data[4],a.data[5],a.data[6],a.data[7]}};
 if(oregonVehicle(a)){
  result.wallA.x=result.flex.z-2.f;
  result.flex.z=0;
 }
 return result;
}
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
// See plantPosition and plantNormal in Grove.metal. Preserve the native
// texture layer and the specimen's autumn colour through the ray stream.
// The inventory stores a monochrome vertex tint, leaving two free bytes.
static Vertex surveyVertex(Vertex v,const Instance& obj){
 const auto root=obj.center,form=obj.spin;
 const float u=form.x,w=form.y;
 float x=v.x,z=v.z;
 v.x=root.x+x*u-z*w;v.z=root.z+x*w+z*u;v.y=root.y+v.y*root.w;
 float3 n={v.nx*u-v.nz*w,v.ny*(u*u+w*w)/root.w,v.nx*w+v.nz*u};
 n=normalize(n+float3{0,1.e-6f,0})*126.f;
 v.nx=lrintf(n.x);v.ny=lrintf(n.y);v.nz=lrintf(n.z);
 uint8_t code=uint8_t(v.mat);
 v.red=lrintf(std::min(255.f,v.red*form.z));
 v.green=lrintf(obj.pigment.x*255.f);
 v.blue=(code>>4)|(obj.pigment.y>0.f?shrubFlag:0);
 v.mat=(code&8?reflectedLeaf:reflectedBark)+(code&7);
 v.v=1.f-v.v; // compensate for imageUV on the street material path
 return v;
}
static Vertex transformVertex(Vertex v,const Instance& obj){
 if(obj.spin.w==float(reflectedPlant))return surveyVertex(v,obj);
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
  float radius=fabsf(obj.last.z)*(1-breadth)+(1.f+outline)*breadth;
  float sway=curve(2.18f,8.34f,y);
  u=u*radius+sway*obj.last.x;
  w=w*radius+sway*obj.last.y;
  v.y+=obj.last.z<0.f?pathCrownLift(y,obj.spin.z):std::min(4.04f*std::max(-.644f,1-obj.spin.z),3.48f*obj.spin.z-.239f)*curve(.16f,3.8f,y)*(1-curve(4.f,13.74f,y));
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
 NSArray<id<MTLAccelerationStructure>>* parts;
 uint32_t solid=0,total=0;
 // Each entry represents an opaque run of a single static mesh.
 // Never extend the lifetime of a cell unloaded behind the camera.
 struct Run{uint32_t first,count,part;};
 using Key=std::weak_ptr<Mesh>;
 std::map<Key,Run,std::owner_less<Key>> runs;
 unsigned reused=0;
 bool onCampus=false;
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
 // Allow one small acceleration build per frame while travelling.
 // A paused view cannot leave a worker stranded. Let it continue at
 // roughly 60 Hz until the renderer returns or cancels the trip.
 std::condition_variable wake;
 uint64_t frames=0;
 bool draining=false;
 std::atomic_bool obsolete{false};
 ~Reflections(){finish(true);}
 void advance(){
  if(!inFlight)return;
  std::lock_guard lock(ready);
  ++frames;wake.notify_one();
 }
 void yieldFrame(){
  std::unique_lock lock(ready);
  auto start=frames;
  wake.wait_for(lock,std::chrono::milliseconds(18),[&]{return draining||frames!=start;});
 }
 void finish(bool cancel=false){
  if(!worker)return;
  {
   std::lock_guard lock(ready);
   draining=true;obsolete=cancel;
   wake.notify_one();
  }
  dispatch_sync(worker,^{});
  draining=false;obsolete=false;
 }
 shared_ptr<ReflectionSet> snapshot(){
  std::lock_guard lock(ready);
  return active;
 }
 id<MTLAccelerationStructure> issue(MTLAccelerationStructureDescriptor* desc,NSString* label){
  auto sizes=[dev accelerationStructureSizesWithDescriptor:desc];
  auto tree=[dev newAccelerationStructureWithSize:sizes.accelerationStructureSize];
  tree.label=label;
  auto temp=[dev newBufferWithLength:std::max(NSUInteger(256),sizes.buildScratchBufferSize) options:MTLResourceStorageModePrivate];
  if(!tree||!temp)return nil;
  auto cmd=[queue commandBuffer];cmd.label=label;
  auto enc=[cmd accelerationStructureCommandEncoder];
  [enc buildAccelerationStructure:tree descriptor:desc scratchBuffer:temp scratchBufferOffset:0];
  [enc endEncoding];[cmd commit];[cmd waitUntilCompleted];
  if(!cmd||cmd.error){NSLog(@"Ray scene error %@",cmd.error);return nil;}
  return tree;
 }
 // The two geometry ranges share a packed vertex stream. Keep the winding
 // for each triangle for barycentric interpolation after the ray hits.
 void build(float3 center,const vector<Source>& objects,bool immediate){
  auto t=seconds();
  auto rt=make_shared<ReflectionSet>();rt->center=center;
  auto old=immediate?nullptr:snapshot();
  vector<Vertex> surface,leaf;
  surface.reserve(old?old->solid*3u+300000:750000);
  leaf.reserve(old?(old->total-old->solid)*3u+120000:290000);
  vector<std::pair<uint32_t,Geom>> edges;
  vector<Vertex> transformed;
  for(auto& ob:objects){
   if(obsolete)return;
   auto m=ob.mesh;
   if(!m||m->count<3)continue;
   auto begin=uint32_t(surface.size()/3);
   if(ob.finishes)rt->onCampus=true;
   const float reach=ob.finishes||ob.instance.spin.w==float(reflectedPlant)?float(surveyReach):128.f;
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
    const auto* look=ob.finishes?ob.finishes+(a.mat+64)*256+a.ao:nullptr;
    int mat=look?look->finish:static_cast<uint8_t>(a.mat);
    if((mat>=99&&mat<=126)||mat==35||mat==74||(mat>=69&&mat<=72)||(mat>=197&&mat<=206)||mat==62||mat==43||mat==49||mat==32||mat==33||mat==34)continue;
    auto& b=p[ix[i+1]];auto& c=p[ix[i+2]];
    if(std::abs(a.x-center.x)>reach&&std::abs(b.x-center.x)>reach&&std::abs(c.x-center.x)>reach)continue;
    if(std::abs(a.z-center.z)>reach&&std::abs(b.z-center.z)>reach&&std::abs(c.z-center.z)>reach)continue;
    float3 u=b.pos()-a.pos(),v=c.pos()-a.pos();
    auto cp=cross(u,v);
    if(dot(cp,cp)<.00000027f)continue;
    if(look&&look->d>=0&&look->d<8192){
     // Three spare alpha bytes hold the 11-bit layer, five bits of
     // cutout threshold and the original material. The material code
     // selects one of four texture banks. See surveyTexel.
     auto& run=look->opacity>0?leaf:surface;
     auto paint=[&](Vertex v,int meta){
      v.mat=surveyPaint+(look->d>>11);v.ao=meta;
      v.v=1.f-v.v;
      run.push_back(v);
     };
     paint(a,look->d&255);
     paint(b,((look->d>>8)&7)|(lrintf(sat(look->opacity)*31.f)<<3));
     paint(c,mat);
     continue;
    }
    if(look&&(look->detail==-29||look->detail==-34||look->detail==-36)){
     // The ordinary campus fallback is a repeating masonry image. Keep
     // Bing's wood type instead, so the piano reflects actual boards.
     auto plank=[&](Vertex v){
      v.mat=static_cast<int8_t>(surveyTimber);v.ao=uint8_t(-look->detail);
      surface.push_back(v);
     };
     plank(a);plank(b);plank(c);
     continue;
    }
    bool maskedPlant=mat>=reflectedLeaf||(mat>=reflectedBark&&(a.blue&shrubFlag));
    auto& out=((mat>=25&&mat<=31)||mat==21||mat==22||mat==81||mat==45||mat==47||maskedPlant)?leaf:surface;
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
   // Large blocks have stable local primitive numbers. Isolate their
   // ranges from the moving edge of the neighbourhood. Pack small
   // objects, trees and vehicles together.
   auto end=uint32_t(surface.size()/3);
   if(end-begin>=12288&&ob.instance.spin.w<.5f){
    if(!edges.empty()&&edges.back().first==begin)edges.pop_back();
    edges.emplace_back(begin,m);
    edges.emplace_back(end,nullptr);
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
  vector<Vertex>().swap(surface);
  vector<Vertex>().swap(leaf);
  vector<Vertex>().swap(transformed);
  // Keep unrelated blocks out of the same GPU job. When a rider
  // travels 15 m, only the changed runs need a new bottom-level tree.
  auto parts=[NSMutableArray<id<MTLAccelerationStructure>> array];
  vector<MTLAccelerationStructureUserIDInstanceDescriptor> instances;
  constexpr uint32_t batch=65536;
  unsigned j=0;
  for(uint32_t i=0;i<rt->total;){
   const uint32_t stop=i<rt->solid?rt->solid:rt->total;
   Geom mesh;
   if(j<edges.size()&&edges[j].first==i)mesh=edges[j++].second;
   const auto end=j<edges.size()?std::min(stop,edges[j].first):stop;
   unsigned reuse=0;
   bool found=false;
   if(mesh){
    ReflectionSet::Run run{i,end-i,uint32_t(parts.count)};
    rt->runs.emplace(mesh,run);
    if(old){
     auto match=old->runs.find(mesh);
     if(match!=old->runs.end()&&match->second.count==run.count){
      auto& prev=match->second;
      // Clipping can remove triangles on one edge of the block and
      // add different ones on the other. Check the complete run.
      auto src=(const Vertex*)old->triangles.contents+3*prev.first;
      found=!memcmp(src,ptr+3*i,3*run.count*sizeof(Vertex));
      reuse=prev.part;
     }
    }
   }
   while(i<end){
    if(obsolete)return;
    uint32_t count=std::min(end-i,batch);
    @autoreleasepool{
     id<MTLAccelerationStructure> tree=nil;
     if(found){
      tree=old->parts[reuse++];
      rt->reused+=count;
     }else{
      auto range=[MTLAccelerationStructureTriangleGeometryDescriptor descriptor];
      range.opaque=i<rt->solid;
      range.vertexFormat=MTLAttributeFormatFloat3;range.vertexStride=sizeof(Vertex);
      range.vertexBuffer=rt->triangles;range.vertexBufferOffset=size_t(i)*3*sizeof(Vertex);
      range.triangleCount=count;
      auto desc=[MTLPrimitiveAccelerationStructureDescriptor descriptor];
      desc.geometryDescriptors=@[range];
      desc.usage=MTLAccelerationStructureUsagePreferFastBuild;
      tree=issue(desc,@"Local street geometry");
      if(!tree)return;
     }
     MTLAccelerationStructureUserIDInstanceDescriptor instance={};
     for(int a=0;a<3;++a)instance.transformationMatrix[a][a]=1;
     instance.mask=0xff;
     instance.accelerationStructureIndex=uint32_t(parts.count);
     // The index of the first triangle in the current vertex stream.
     instance.userID=i;
     instances.push_back(instance);
     [parts addObject:tree];
     i+=count;
    }
    if(!found&&!immediate&&i<rt->total)yieldFrame();
   }
  }
  auto desc=[MTLInstanceAccelerationStructureDescriptor descriptor];
  rt->parts=[parts copy];
  desc.instancedAccelerationStructures=rt->parts;
  desc.instanceDescriptorType=MTLAccelerationStructureInstanceDescriptorTypeUserID;
  desc.instanceCount=instances.size();
  desc.instanceDescriptorStride=sizeof(instances[0]);
  desc.instanceDescriptorBuffer=[dev newBufferWithBytes:instances.data() length:instances.size()*sizeof(instances[0]) options:MTLResourceStorageModeShared];
  rt->structure=issue(desc,@"Local streetscape");
  if(!rt->structure)return;
  rt->buildMs=(seconds()-t)*1000;
  // Publish the packed materials and their traversal indices together.
  std::lock_guard lock(ready);
  if(!obsolete)active=rt;
 }
 void refresh(float3 center,vector<Source>& sources,bool force){
  if(force)finish(true);
  if(inFlight)return;
  inFlight=true;last=center;
  auto src=make_shared<vector<Source>>(std::move(sources));
  dispatch_async(worker,^{@autoreleasepool{
   this->build(center,*src,force);this->inFlight=false;
  }});
  if(force)finish();
 }
};
