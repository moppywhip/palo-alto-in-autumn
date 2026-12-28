#pragma once
#include "Reflections.hh"

// The street BVH can be reused across several blocks of walking. A small
// second structure contains only posed people, bicycles, moving vehicles and
// rail cars. Include offscreen actors, e.g. the person behind you in a mirror.
struct MovingReflections {
 static constexpr unsigned capacity=1536*96;
 struct Bank {
  Buffer vertices,scratch;
  id<MTLAccelerationStructure> shape=nil;
  NSUInteger shapeBytes=0;
 };
 Bank banks[3];
 Compute generate;
 uint32_t count=0,actors=0;
 bool enabled=true;
 void setup(GPU dev,id<MTLLibrary> library){generate=program(dev,library,@"movingTriangles");}
 void update(Cmd command,City& city,const Frame& f,Buffer joints,Buffer instances,int& cursor,int slot,int limit){
  count=actors=0;
  if(!enabled||f.field.z<.5f||f.film.w<1.5f)return;
  GPU dev=command.device;
  // Reserve the closest geometry first. Detailed wheels and crowds far
  // down a street should never displace a hand pressed up to the glass.
  struct Item {float distance;const Actor* actor;};
  vector<Item> nearby;
  const bool high=f.film.w>2.5f;
  for(auto& a:city.traffic){
   if(a.kind!=2&&a.kind!=4&&a.kind!=5&&a.kind!=8)continue;
   if(a.kind==8&&hypotf(f.eyeTime.x-a.x,f.eyeTime.z-a.z)>3.41f)continue;
   float d=hypotf(f.eyeTime.x-a.x,f.eyeTime.z-a.z);
   if(d>(a.kind==5?(high?29:18):a.kind==4?46:(high?34:22)))continue;
   if(a.kind==5&&fabsf(a.data[0])>.5f&&a.data[1]<.29f)continue;
   nearby.push_back({d,&a});
  }
  if(nearby.empty())return;
  std::stable_sort(nearby.begin(),nearby.end(),[](auto& a,auto& b){return a.distance<b.distance;});
  auto& bank=banks[slot];
  if(!bank.vertices){
   bank.vertices=[dev newBufferWithLength:sizeof(Vertex)*3*capacity options:MTLResourceStorageModePrivate];
   if(!bank.vertices)fail(@"Unable to allocate moving reflection geometry");
   bank.vertices.label=@"Posed mirror geometry";
  }
  auto e=[command computeCommandEncoder];e.label=@"Pose actors for reflections";
  [e setComputePipelineState:generate];
  [e setBuffer:joints offset:0 atIndex:2];
  [e setBytes:&f length:sizeof(f) atIndex:4];
  auto output=(Instance*)instances.contents;
  const unsigned budget=high?capacity:capacity/2;
  for(auto& item:nearby){
   auto& a=*item.actor;
   if(cursor>=limit-2048)break;
   bool walker=a.kind==5,player=walker&&(a.key==64||a.key==65);
   int lod=player?0:walker&&high&&item.distance<5.8f?2:walker&&item.distance<12.f?1:0;
   auto model=city.models.at(a.key*10+lod);
   while(lod>0&&count+model->count/3>budget)model=city.models.at(a.key*10+--lod);
   if(!model->count||count+model->count/3>budget)continue;
   [e setBuffer:model->v offset:0 atIndex:0];
   [e setBuffer:model->i offset:0 atIndex:1];
   output[cursor]=asActor(a);
   [e setBuffer:instances offset:cursor*sizeof(Instance) atIndex:3];
   [e setBuffer:bank.vertices offset:count*3*sizeof(Vertex) atIndex:5];
   [e dispatchThreads:MTLSizeMake(model->count,1,1) threadsPerThreadgroup:MTLSizeMake(128,1,1)];
   count+=model->count/3;
   cursor++;actors++;
  }
  [e endEncoding];
  if(!count)return;
  auto mesh=[MTLAccelerationStructureTriangleGeometryDescriptor descriptor];
  mesh.opaque=true;
  mesh.vertexFormat=MTLAttributeFormatFloat3;mesh.vertexStride=sizeof(Vertex);
  mesh.vertexBuffer=bank.vertices;mesh.triangleCount=count;
  auto desc=[MTLPrimitiveAccelerationStructureDescriptor descriptor];
  desc.geometryDescriptors=@[mesh];
  desc.usage=MTLAccelerationStructureUsagePreferFastBuild;
  auto sizes=[dev accelerationStructureSizesWithDescriptor:desc];
  // Build and trace on the same queue. Triple buffer to match the joint
  // palette. Grow in 1 MiB increments so crossing a street does not cause
  // a burst of resource allocations.
  auto roundMB=[](NSUInteger n){return ((n+1048575u)/1048576u)*1048576u;};
  if(bank.shapeBytes<sizes.accelerationStructureSize){
   bank.shapeBytes=roundMB(sizes.accelerationStructureSize);
   bank.shape=[dev newAccelerationStructureWithSize:bank.shapeBytes];
   bank.shape.label=@"Moving reflections";
  }
  if(bank.scratch.length<sizes.buildScratchBufferSize){
   bank.scratch=[dev newBufferWithLength:roundMB(sizes.buildScratchBufferSize) options:MTLResourceStorageModePrivate];
  }
  if(!bank.shape||!bank.scratch)fail(@"Unable to allocate moving ray structure");
  auto build=[command accelerationStructureCommandEncoder];
  build.label=@"Index moving actors";
  [build buildAccelerationStructure:bank.shape descriptor:desc scratchBuffer:bank.scratch scratchBufferOffset:0];
  [build endEncoding];
 }
 void bind(Coder e,int slot,const ReflectionSet& world){
  auto& bank=banks[slot];
  // A valid binding is required even on a quiet street. The shader skips
  // the second intersection whenever the draw has no active actors.
  [e setAccelerationStructure:(count?bank.shape:world.structure) atBufferIndex:3];
  [e setBuffer:(count?bank.vertices:world.triangles) offset:0 atIndex:4];
 }
};
