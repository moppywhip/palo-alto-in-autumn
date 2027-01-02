#pragma once
#import <Metal/Metal.h>
#import <MetalKit/MetalKit.h>
#import <JavaScriptCore/JavaScriptCore.h>
#import <AppKit/AppKit.h>
#include "SceneTypes.hh"
#include "Cable.hh"
#include "WalkingTeam.hh"
// Sliding index window from entire leaves to the original distant
// silhouettes, changing only a small number of shoots in each interval.
struct CanopySteps{
 static constexpr int bins=64;
 // A cohort of shoots gets several metres in which to replace its
 // matching sprays. The index window includes both during that interval.
 static constexpr int overlap=16;
 static constexpr int full=bins+overlap;
 static_assert(bins<=127);
 uint32_t start[bins+1],size[bins+1];
 vector<uint32_t> sprigs;
 id<MTLBuffer> ranks=nil;
 uint32_t end(int i)const{return start[i]+size[i];}
 struct Window{uint32_t begin,count;};
 Window window(int step)const{
  const uint32_t first=start[std::min(step,bins)];
  return {first,end(std::max(0,step-overlap))-first};
 }
 static float progress(float distance,float size){
  const float radius=std::clamp(size,.12f,1.6f);
  const float near=20.5f+5.4f*radius,far=45.5f+7.2f*radius;
  return sat((far-distance)/(far-near))*(full-1);
 }
 static int windowFor(float progress){
  return progress>=full-1?full:int(ceilf(progress));
 }
};
#include "MeshArchive.hh"
#include "MeadowPatch.hh"
#include "LeafPatch.hh"
#include "StreetVisibility.hh"
#include "Sweep.hh"
struct Shrub {
 float x,y,z,r,h,color,model,a,flower;
};
static_assert(sizeof(Shrub)==9*sizeof(float));
struct VehicleFootprint {float rear,front,track,length;};
struct Mesh{
 VehicleFootprint hubs={};
 SightLines sight;
 vector<Shrub> bushes;
 vector<Cable> cables;
 vector<MeadowPatch> meadow;
 LeafPatch litter;
 StreetParts parts;
 id<MTLBuffer> v=nil,i=nil;
 uint32_t count=0,num=0,panes=0;
 shared_ptr<CanopySteps> detail;
 float3 center={0,0,0};
 float radius=0;
 Vertex* verts()const{return (Vertex*)v.contents;}
 uint32_t* index()const{return (uint32_t*)i.contents;}
};
#include "CampusWalk.hh"
#include "CampusRoute.hh"
#include "StreetSearch.hh"
#include "Vehicles.hh"
#include "Orchard.hh"
#include "CanopyLight.hh"
struct Tree{
 // Shared forms use the low 200 slots. The remaining slots in a
 // detail level identify individual measured trees, across all species.
 static constexpr int measured=200,slots=1000;
 static constexpr int model(int kind,int variant){
  return variant>=measured?variant:kind*10+variant;
 }
 int model()const{return model(kind,v);}
 float x,z,angle,h,w,d;int kind,v,type;uint32_t c;
 float4 crown,shape,wallA,wallB;
};
#include "CanopyCache.hh"
struct Cell{
 float x,z,extra;
 array<Geom,3> geo;
 int preferred=-1;
 bool pending[3]={false,false,false};
};
struct Player{
 float x=34.5,y=1.78,z=-11.15,a=-.067,b=.154,fov=62,speed=0,walked=0;
 float3 pos()const{return {x,y,z};}
 float3 dir()const{return {cosf(a)*cosf(b),sinf(b),sinf(a)*cosf(b)};}
};
struct City{
 id<MTLDevice> dev;
 NSString* base;
 CampusWalk campus;
 CampusRoute campusRoute;
 StreetSearch street;
 JSContext *logic;
 JSValue *game;
 NSArray *places,*targets,*lamps,*scenic,*route;
 vector<Tree> trees;
 vector<std::pair<int,int>> treeKeys;
 vector<float2> measuredSizes;
 CanopyCache canopies;
 vector<Actor> parked,traffic;
 array<VehicleFootprint,199> fleet={};
 vector<float> joints,blends;
 WalkingTeam walkers;
 NSArray* catalog;
 std::unordered_map<int,Geom> models;
 vector<Cell> cells;
 std::unordered_map<int,Geom> arboretum;
 MeshArchive archive;
 bool surveyed=false,compact=false,oldPaloAlto=false;
 static constexpr int grades=5;
 int varieties=20;
 vector<Geom> shrubs;
 JSContext *builder;
 JSValue *generator;
 NSString *script,*marks,*world;
 double bakeMs=0;
 std::atomic_size_t totalBytes{0};
 std::mutex bakeLock;
 std::atomic_int64_t waiting{0};
 dispatch_queue_t worker,reader;
 std::exception_ptr sceneError;
 bool threaded=false;
 Player p,observer;
 bool third=false,seated=false,bench=false;
 int church=0; // 1 runner, 2 wood, 3 marble
 // A route query refreshes the HUD with a short tick. Preserve the
 // player's camera, bicycle and steady setting during that tick.
 int routeFlags=0;
 int platform=0,shuttle=0,atPlatform=0;
 bool boarding=false;
 float railOffset=0;
 int trainCar=0,windowSeat=0;
 NSString* trainLevel=@"";
 bool atTrainDoor=false;
 unsigned crossingLamps=0;
 enum TowerLocation {outside,lobby,cabin,belfry};
 int tower=outside;
 int recital=0; // 1 at piano bench, 2 seated at keyboard
 int fingering=0;
 void pianoKeys(int value){
  if(value==fingering)return;
  fingering=value;
  [game invokeMethod:@"pianoKeys" withArguments:@[@(value)]];
 }
 void pianoView(){[game invokeMethod:@"pianoView" withArguments:@[]];tick(.001);}
 void coachView(){[game invokeMethod:@"coachView" withArguments:@[]];tick(.001);}
 int auditorium=0,restaurant=0,dish=0;
 NSString* tableLocation=nil;
 bool served=false,dishInFrame=false;
 float diningGain=0;
 bool atTable()const{return seated&&restaurant;}
 bool order(int choice){
  bool done=[[game invokeMethod:@"order" withArguments:@[@(choice)]] toBool];
  tick(.001);return done;
 }
 void plate(){[game invokeMethod:@"plate" withArguments:@[]];}
 void tableView(){[game invokeMethod:@"tableView" withArguments:@[]];tick(.001);}
 const Player& lens()const{return (third||seated)?observer:p;}
 NSString *where=@"University Avenue",*district=@"Downtown Palo Alto",*notice=@"";
 int terrain=0,subject=-1,goal=-1,arrival=-1;
 bool guiding=false,foot=false,lower=false,cycling=false;
 float dryLeaves=0,leafSide=0;
 float left=0,total=0;
 enum class Inputs {All,Unprinted};
 City(id<MTLDevice> gpu,NSString* folder,Inputs mode=Inputs::All):dev(gpu),base(folder){
  // The preview compiler can start the landscape while the lettering
  // pass is still deciding where signs and table settings will be.
  bool early=mode==Inputs::Unprinted;
  if(early&&dev)throw std::runtime_error("Unprinted models are for staging only");
  if(dev){archive.open(base);campusRoute.open(base);}
  script=readFile(base,@"scene.js");marks=early?@"null":readFile(base,@"signs.json");
  world=archive.survey();surveyed=world!=nil;
  if(!surveyed)world=readFile(base,@"world.json");
  logic=[JSContext new];game=make(logic);
  if(!early)[game invokeMethod:@"tabletops" withArguments:@[readFile(base,@"tabletops.json")]];
  if(dev&&[[NSFileManager defaultManager] fileExistsAtPath:path(base,@"doors.json")])
   [game invokeMethod:@"routesFromShops" withArguments:@[readFile(base,@"doors.json")]];
  if(dev)installStreets();
  if(dev&&[[NSFileManager defaultManager] fileExistsAtPath:path(base,@"pose.js")])
   walkers.load(readFile(base,@"pose.js"));
  if(dev&&[[NSFileManager defaultManager] fileExistsAtPath:path(base,@"circulation.json")])
   [game invokeMethod:@"circulation" withArguments:@[readFile(base,@"circulation.json")]];
  if(dev&&[[NSFileManager defaultManager] fileExistsAtPath:path(base,@"grades.json")])
   [game invokeMethod:@"grades" withArguments:@[readFile(base,@"grades.json")]];
  builder=logic;generator=game;
  NSDictionary* info=parseJSON([[game invokeMethod:@"info" withArguments:@[]] toString]);
  oldPaloAlto=[info[@"oldPaloAlto"] boolValue];
  places=info[@"places"];targets=[places arrayByAddingObjectsFromArray:info[@"walkIns"]];
  if(info[@"outings"])targets=[targets arrayByAddingObjectsFromArray:info[@"outings"]];
  lamps=info[@"lamps"];scenic=info[@"route"];
  for(NSArray* t in info[@"trees"]){
   trees.push_back({[t[0] floatValue],[t[1] floatValue],[t[4] floatValue],[t[5] floatValue],[t[6] floatValue],[t[8] floatValue],[t[2] intValue],[t[3] intValue],[t[9] intValue],[t[7] unsignedIntValue],
     {[t[10] floatValue],[t[11] floatValue],[t[12] floatValue],[t[13] floatValue]},
     {[t[14] floatValue],[t[15] floatValue],[t[16] floatValue],[t[17] floatValue]},
     t.count<22?float4{}:float4{[t[18] floatValue],[t[19] floatValue],[t[20] floatValue],[t[21] floatValue]},
     t.count<26?float4{}:float4{[t[22] floatValue],[t[23] floatValue],[t[24] floatValue],[t[25] floatValue]}});
  }
  for(int k=0;k<=18;k++)for(int j=0;j<(k==0?6:k==4?5:k==7?4:3);j++)treeKeys.emplace_back(k,j);
  for(const auto& t:trees)if(t.v>=Tree::measured){
   int i=t.v-Tree::measured;
   if(t.v>=Tree::slots||t.kind<0||t.kind>18||t.kind==4||t.kind==7||t.kind==12||t.w<=0.f||t.h<=0.f)throw std::runtime_error("Invalid registered tree");
   if(i>=measuredSizes.size())measuredSizes.resize(i+1);
   if(measuredSizes[i].x>0)throw std::runtime_error("Duplicate registered tree");
   measuredSizes[i]={t.w,t.h};
   treeKeys.emplace_back(t.kind,t.v);
  }
  catalog=info[@"catalog"];
  if(info[@"gardenModels"])varieties=[info[@"gardenModels"] intValue];
  if(varieties<=0||varieties>512)throw std::runtime_error("Invalid garden catalog.");
  shrubs.resize(varieties*grades);
  for(NSArray* a in info[@"parked"]){
   Actor car={[a[3] intValue],[a[0] floatValue],[a[5] floatValue],[a[1] floatValue],[a[2] floatValue],[a[4] unsignedIntValue],1,2};
   // Bank and pitch use the same local wheel contacts as campusParking.
   if(a.count==8){car.data[0]=[a[6] floatValue];car.data[7]=[a[7] floatValue];}
   parked.push_back(car);
  }
  for(NSArray* c in info[@"cells"])cells.push_back(Cell{[c[0] floatValue],[c[1] floatValue],[c[2] floatValue]});
  if(surveyed){
   size_t staged=0;
   for(auto &entry:archive.directory)staged+=entry.second.family==MeshArchive::Block;
   compact=staged<3*cells.size();
  }
  auto order=dispatch_queue_attr_make_with_qos_class(DISPATCH_QUEUE_SERIAL,QOS_CLASS_USER_INITIATED,0);
  worker=dispatch_queue_create("garden.paloalto.scene",order);
  if(compact)reader=dispatch_queue_create("garden.paloalto.reader",order);
  tick(0.001);
 }
 ~City(){discardDestination(true);finish();}
 void finish(){
  if(!threaded)return;
  if(reader)dispatch_sync(reader,^{});
  if(worker)dispatch_sync(worker,^{});
 }
 // The typed arrays here are owned by JavaScriptCore. Neither the
 // background geometry context nor transient route buffers own them.
 static JSValue* streetData(JSContext* ctx,JSTypedArrayType type,size_t count,const void* data,size_t size){
  auto c=ctx.JSGlobalContextRef;
  JSValueRef e=nullptr;
  auto arr=JSObjectMakeTypedArray(c,type,count,&e);
  if(!arr||e)throw std::runtime_error("Could not create street array");
  JSValue* v=[JSValue valueWithJSValueRef:arr inContext:ctx];
  if(size){
   if(JSObjectGetTypedArrayByteLength(c,arr,&e)!=size||e)throw std::runtime_error("Invalid street array size");
   void* p=JSObjectGetTypedArrayBytesPtr(c,arr,&e);
   if(!p||e)throw std::runtime_error("Invalid street array");
   memcpy(p,data,size);
  }
  return v;
 }
 void installStreets(){
  NSData* raw=[NSData dataWithContentsOfFile:path(base,@"walks.bin") options:NSDataReadingMappedIfSafe error:nil];
  if(!raw)return;
  if(!street.open(raw.bytes,raw.length))throw std::runtime_error("Invalid street network");
  JSValue* costs=streetData(logic,kJSTypedArrayTypeUint8Array,street.cost.size(),street.cost.data(),street.cost.size());
  JSValue* lower=streetData(logic,kJSTypedArrayTypeInt32Array,street.lower.size(),street.lower.data(),street.lower.size()*sizeof(int));
  auto route=^JSValue*(int a,int b){
   auto row=this->street.route(a,b);
   return streetData([JSContext currentContext],kJSTypedArrayTypeInt32Array,row.size(),row.data(),row.size()*sizeof(int));
  };
  JSValue* used=[game invokeMethod:@"streetGrid" withArguments:@[@(street.width),@(street.height),costs,lower,route]];
  if(!used.toBool)throw std::runtime_error("Street dimensions differ from the scene");
 }
 JSValue* make(JSContext* ctx,CampusWalk* survey=nullptr){
  ctx.exceptionHandler=^(JSContext* c,JSValue* e){NSLog(@"Scene error %@ at %@",e,[e valueForProperty:@"stack"]);c.exception=e;};
  ctx[@"console"]=@{@"log":^(JSValue* v){NSLog(@"%@",v);},@"warn":^(JSValue* v){NSLog(@"%@",v);},@"error":^(JSValue* v){NSLog(@"%@",v);}};
  const bool hasCampus=[NSFileManager.defaultManager fileExistsAtPath:path(base,@"campus.bin")];
  ctx[@"stanfordDistrict"]=@(hasCampus);
  // A page compiler has its own (empty) grade cache. Even without the
  // campus loaded, the presence of the callbacks identifies which side
  // owns the ground at the Stanford seam. Never share a moving cache.
  if(hasCampus&&(ctx==logic||survey)){
   CampusWalk* surface=survey?survey:&campus;
   ctx[@"stanfordGrade"]=^double(double x,double z,double last){
    return surface->grade(x,z,last);
   };
   ctx[@"stanfordFinish"]=^int(double x,double z){
    int code=4;
    surface->grade(x,z,CampusWalk::missing,&code);
    return code;
   };
   ctx[@"stanfordBlocked"]=^bool(double x,double z,double y,double radius){
    return surface->solid(x,z,y,radius);
   };
  }
  if(ctx==logic){
   if(hasCampus)ctx[@"stanfordPath"]=^NSArray*(double x,double z,double X,double Z){
    return this->campusRoute.directions(this->campus,float2{float(x),float(z)},float2{float(X),float(Z)});
   };
   ctx[@"cameraAhead"]=^double(double x,double y,double z,double dx,double dy,double dz,double lead){
    return this->clearance({float(x),float(y),float(z)},{float(dx),float(dy),float(dz)},float(lead));
   };
   ctx[@"cameraLimit"]=^double(double x,double y,double z,double dx,double dy,double dz){
    return this->clearance({float(x),float(y),float(z)},{float(dx),float(dy),float(dz)});
   };
  }
  [ctx evaluateScript:script];
  auto api=[ctx[@"makeScene"] callWithArguments:@[world,marks,@YES,@(surveyed),@(dev==nil)]];
  if(ctx.exception||!api||api.isUndefined)throw std::runtime_error("Cannot initialise city generator.");
  return api;
 }
 static void* raw(JSValue* obj){
  JSValueRef err=nullptr;
  JSObjectRef a=JSValueToObject(obj.context.JSGlobalContextRef,obj.JSValueRef,&err);
  if(err)return nullptr;
  return JSObjectGetTypedArrayBytesPtr(obj.context.JSGlobalContextRef,a,&err);
 }
 static float radiusFor(int quality){return quality>2?385:quality==2?321:quality==1?284:250;}
 static int levelFor(float d,int quality){
  return d<(quality>2?127:quality==2?105:quality==1?78:56)?2:d<(quality>2?215:quality==2?182:quality==1?143:111)?1:0;
 }
 Geom mesh(JSValue* batch,const MeshArchive::Record* rec=nullptr){
  auto geom=make_shared<Mesh>();
  int n=rec?rec->item.n:[batch[0] toInt32],m=rec?rec->item.m:[batch[1] toInt32];
  if(!n||!m)return geom;
  geom->v=[dev newBufferWithLength:n*sizeof(Vertex) options:MTLResourceStorageModeShared];
  geom->i=[dev newBufferWithLength:m*sizeof(uint32_t) options:MTLResourceStorageModeShared];
  if(!geom->v||!geom->i)throw std::runtime_error("Metal buffer allocation failed.");
  geom->num=n;geom->count=m;
  Vertex* p=geom->verts();
  const float *a=rec?(const float*)rec->data.data():(const float*)raw(batch[2]);
  if(!a)throw std::runtime_error("Missing vertex array.");
  float3 lo={1e6f,1e6f,1e6f},hi=-lo;
  for(int j=0;j<n;j++){
   if(rec){p[j].x=a[j];p[j].y=a[n+j];p[j].z=a[2*n+j];p[j].u=a[3*n+j];p[j].v=a[4*n+j];}
   else memcpy(p+j,a+5*j,20);
   lo=simd_min(lo,p[j].pos());hi=simd_max(hi,p[j].pos());
  }
  const uint32_t *c=rec?rec->channel(5):(const uint32_t*)raw(batch[3]);
  for(int j=0;j<n;j++)memcpy(&p[j].red,c+j,4);
  const uint32_t *b=rec?rec->channel(6):(const uint32_t*)raw(batch[4]);
  bool split=false;
  for(int j=0;j<n;j++){
   memcpy(&p[j].nx,b+j,4);
   split|=p[j].mat==78||p[j].mat==Cable::material;
  }
  const uint32_t *src=rec?rec->indices():(const uint32_t*)raw(batch[5]);
  if(!split)memcpy(geom->i.contents,src,m*4);
  else Cable::split(p,src,geom->index(),geom->count,geom->panes,geom->cables);
  geom->center=(lo+hi)*.5f;geom->radius=length(hi-lo)*.5f;
  totalBytes+=n*sizeof(Vertex)+m*sizeof(uint32_t);
  return geom;
 }
 bool bake(size_t key,int lod,bool packedOnly=false){
  @autoreleasepool{
   double t=seconds();
   MeshArchive::Record src;
   bool staged=archive.read(MeshArchive::Block,key,lod,src)&&src.item.extra%9==0;
   if(!staged){
    if(packedOnly)return false;
    if(!generator){builder=[JSContext new];generator=make(builder);}
   }
   auto batch=staged?nil:[generator invokeMethod:@"make" withArguments:@[@(key),@(lod)]];
   auto geo=mesh(batch,staged?&src:nullptr);
   int plants=staged?src.item.extra/9:[batch[6] toInt32];
   if(plants){
    auto start=staged?(const Shrub*)src.extras():(const Shrub*)raw(batch[7]);
    geo->bushes.assign(start,start+plants);
    for(const auto& plant:geo->bushes){
     if(!(plant.model>=0&&plant.model<varieties&&plant.model==int(plant.model)))throw std::runtime_error("Unknown garden model.");
    }
   }
   if(geo->count){
    geo->litter.collect(geo->verts(),geo->num,geo->index(),geo->count);
    geo->parts.collect(geo->verts(),geo->index(),geo->count-geo->litter.indices);
    MeadowPatch::collect(geo->meadow,geo->verts(),geo->index(),geo->count-geo->litter.indices);
   }
   if(!staged&&builder.exception){NSLog(@"Geometry error %@",builder.exception);builder.exception=nil;}
   std::lock_guard lock(bakeLock);
   cells[key].geo[lod]=geo;
   cells[key].pending[lod]=false;
   bakeMs+=(seconds()-t)*1000;
   return true;
  }
 }
 // One frame can test several dozen predicted lines from the shoulder
 // and belt. Gather static candidates around their common origin. Keep
 // indices only, so a newly streamed block is visible on the very next
 // sweep. Moving traffic is always tested in its current frame.
 struct Vicinity{
  float2 center={};
  float radius=-1;
  size_t cells=0,trees=0,parked=0;
  vector<size_t> blocks,trunks,cars;
 } vicinity;
 void cameraArea(float2 center,float reach){
  auto& v=vicinity;
  if(v.cells==cells.size()&&v.trees==trees.size()&&v.parked==parked.size()&&
     length(center-v.center)+reach<=v.radius)return;
  v.center=center;v.radius=reach+12.f;
  v.cells=cells.size();v.trees=trees.size();v.parked=parked.size();
  v.blocks.clear();v.trunks.clear();v.cars.clear();
  auto gather=[&](const auto& source,auto& out,auto margin){
   for(size_t j=0;j<source.size();++j){
    auto& obj=source[j];
    if(sq(obj.x-center.x)+sq(obj.z-center.y)<=sq(v.radius+margin(obj)))out.push_back(j);
   }
  };
  gather(cells,v.blocks,[](const Cell& c){return 45.01f+c.extra;});
  gather(trees,v.trunks,[](const Tree&){return 7.21f;});
  gather(parked,v.cars,[](const Actor& a){return a.key>=86?6.67f:3.81f;});
 }
 float clearance(float3 origin,float3 delta,float ahead=0){
  const float campusLimit=origin.x< -368&&!campus.runs.empty()?campus.camera(origin,delta):1.f;
  Sweep ray(origin,delta);
  cameraArea(origin.xz,ray.length);
  bool found=false;
  {
   std::lock_guard lock(bakeLock);
   for(size_t j:vicinity.blocks){
    auto& cell=cells[j];
    float x=origin.x-cell.x,z=origin.z-cell.z;
    if(x*x+z*z>sq(45.f+cell.extra))continue;
    auto& g=cell.geo[2];
    if(!g){
     // A jump can load the adjacent block before the one containing
     // the player. The walking barriers are available synchronously.
     if(fabsf(x)<23.f+fabsf(delta.x)&&fabsf(z)<23.f+fabsf(delta.z))return -1;
     continue;
    }
    found=true;
    if(!g->count||length(g->center-origin)>g->radius+ray.best+ray.r)continue;
    g->sight.scan(ray,g->verts(),g->index(),g->count+g->panes);
    for(auto& shrub:g->bushes){
     if(shrub.h+shrub.y<=ray.lo.y||shrub.h<.91f)continue;
     if(shrub.model>=20){
      // The lower half is open on the small ornamental trees. Test
      // the trunk separately so the camera can pass below the canopy.
      float3 foot={shrub.x,shrub.y,shrub.z};
      if(length_squared(foot-origin)>sq(shrub.r+shrub.h+ray.best))continue;
      ray.edge(foot,foot+float3{0,shrub.h*.641f,0},ray.r+shrub.r*.082f);
      ray.cap(foot+float3{0,shrub.h*.745f,0},ray.r+std::min(shrub.h*.221f,shrub.r*.704f));
      continue;
     }
     if(shrub.model>=12){
      ray.hedge({shrub.x,shrub.y,shrub.z},shrub.r,shrub.h,shrub.a);
      continue;
     }
     float3 p={shrub.x,shrub.y+shrub.h*.472f,shrub.z};
     if(length_squared(p-origin)<sq(shrub.r+shrub.h+ray.best))
      ray.cap(p,ray.r+std::min(shrub.h*.411f,shrub.r*.752f));
    }
   }
  }
  if(!found&&(origin.x>=-368||campus.runs.empty()))return -1;
  for(size_t j:vicinity.trunks){
   auto& t=trees[j];
   if(sq(t.x-origin.x)+sq(t.z-origin.z)>sq(7.2f))continue;
   float3 p={t.x,t.crown.w,t.z};
   ray.edge(p,p+float3{0,std::max(3.9f,t.h*7.f),0},ray.r+t.d*.534f);
  }
  // For future sight lines, put vehicles at the same instant as the
  // walker. The final check always uses their exact current meshes.
  auto castCar=[&](const Actor& a,float lead){
   if(a.kind!=2)return;
   float3 p={a.x,a.y,a.z};
   const float d=lead*std::max(0.f,a.data[2]-(a.data[1]>.5f?2.39f*lead:0.f));
   const float bound=ray.best+(a.key>=86?6.66f:3.8f);
   if(length_squared(origin-p)>sq(bound+d))return;
   if(d>0){
    p.x+=d*cosf(a.angle);p.z+=d*sinf(a.angle);
    if(length_squared(origin-p)>sq(bound))return;
   }
   auto it=models.find(10*a.key+1);
   if(it==models.end())return;
   auto& m=it->second;
   if(!m->count)return;
   float u=cosf(a.angle),v=sinf(a.angle);
   auto local=[&](float3 x){
    float3 q={x.x*u+x.z*v,x.y,x.z*u-x.x*v};
    // Undo the two rotations in model() for a parked car on a grade.
    // Moving cars use their own suspension and steering channels.
    if(a.data[5]==0.f){
     const float pitch=a.data[0],bank=a.data[7];
     q.xy=float2{q.x+q.y*pitch,q.y-q.x*pitch}/(1.f+pitch*pitch);
     q.yz=float2{q.y-q.z*bank,q.z+q.y*bank}/(1.f+bank*bank);
    }
    return q;
   };
   Sweep car(local(origin-p),local(delta));car.best=ray.best;
   m->sight.scan(car,m->verts(),m->index(),m->count+m->panes);
   ray.best=car.best;
  };
  for(size_t j:vicinity.cars)castCar(parked[j],0);
  for(auto& a:traffic)castCar(a,std::min(.48f,ahead));
  return std::min(campusLimit,sat((ray.best<ray.length?ray.best-.022f:ray.length)/std::max(ray.length,.001f)));
 }
 void actors(float time){
  JSValue* batch=[game invokeMethod:@"actors" withArguments:@[@(p.x),@(p.z),@(time),@(walkers.enabled())]];
  if(!batch||batch.isUndefined||batch.isNull)throw std::runtime_error("Actor simulation failed.");
  int n=[batch[0] toInt32];traffic.clear();
  crossingLamps=[batch[6] toUInt32];
  int count=[batch[3] toInt32];
  joints.clear();
  if(n<0||count<0||count%12)throw std::runtime_error("Invalid animation frame size.");
  if(count>0){
   constexpr int stride=20*12,record=stride+2;
   if(walkers.enabled())walkers.solve(batch[7],[batch[8] toInt32],count);
   int len=[batch[5] toInt32];
   if(len<0||len%record||len/record>count/stride)
    throw std::runtime_error("Invalid pose blend list.");
   // A pointer into JavaScriptCore is valid only until the next JS
   // call. Copy the smaller side first, then finish the current pose
   // in its own array so the JS history swap sees the blended rig.
   if(len){
    auto b=typedElements<float>(batch[4],len,kJSTypedArrayTypeFloat32Array);
    if(!b)throw std::runtime_error("Missing pose blends.");
    blends.assign(b,b+len);
   }
   auto source=typedElements<float>(batch[2],count,kJSTypedArrayTypeFloat32Array);
   if(!source)throw std::runtime_error("Missing pose palette");
   for(int i=0;i<len;i+=record){
    const int key=int(blends[i]),j=key<0?-key-1:key;
    if(j<0||j%12||j>count-(key<0?2:1)*stride)
     throw std::runtime_error("Invalid pose offset.");
    const float t=blends[i+1],*b=blends.data()+i+2;
    float* a=source+j;
    for(int k=0;k<stride;k++)a[k]+=t*(b[k]-a[k]);
    if(key<0)memcpy(a+stride,a,stride*sizeof(float));
   }
   walkers.write(source);
   joints.assign(source,source+count);
  }
  if(!n)return;
  auto stream=typedElements<float>(batch[1],size_t(n)*16,kJSTypedArrayTypeFloat32Array);
  if(!stream)throw std::runtime_error("Invalid actor stream.");
  for(int i=0;i<n;i++,stream+=16){
   Actor a={int(stream[0]),stream[1],stream[2],stream[3],stream[4],uint32_t(stream[5]),stream[6],stream[7]};
   memcpy(a.data,stream+8,sizeof(a.data));
   if(a.kind==5&&(a.data[3]<0||size_t(a.data[3])*4+(a.data[0]>.5f?480:240)>joints.size()))
    throw std::runtime_error("Invalid joint range.");
   traffic.push_back(a);
  }
 }
 // Higher slots of the last level are individual street specimens.
 const Geom& treeGeometry(int key){
  return key>=3000+Tree::measured?canopies.get(key-3000):arboretum.at(key);
 }
 void treeModels(){
  for(int i=0;i<varieties;i++)for(int l=0;l<grades;l++)@autoreleasepool{
   MeshArchive::Record src;
   shrubs[i+l*varieties]=archive.read(MeshArchive::Plant,i,l,src)?mesh(nil,&src):mesh([game invokeMethod:@"shrub" withArguments:@[@(i),@(l)]]);
  }
  for(NSNumber* ident in catalog)for(int level=0;level<3;level++){@autoreleasepool{
   int key=ident.intValue;
   NSData* file=key<12?[NSData dataWithContentsOfFile:path(base,[NSString stringWithFormat:@"%02d.car",key])]:nil;
   MeshArchive::Record src;
   if(key<12&&!file)throw std::runtime_error("Missing vehicle model "+std::to_string(key));
   auto shape=archive.read(MeshArchive::Actor,key,level,src)?mesh(nil,&src):mesh([game invokeMethod:@"asset" withArguments:@[ident,@(level)]]);
   if(key==86||key==87||key==198)fleet[key]={-2.89f,3.24f,1.038f,11.196f};
   if(file){
    shape=vehicleMesh(dev,file,key,level,shape);
    if(level==2)fleet[key]=shape->hubs;
    totalBytes+=shape->num*sizeof(Vertex)+(shape->count+shape->panes)*sizeof(uint32_t);
   }
   models[key*10+level]=shape;
  }}
  vector<const Tree*> measured(measuredSizes.size());
  for(auto& t:trees)if(t.v>=Tree::measured)measured[t.v-Tree::measured]=&t;
  for(auto [kind,j]:treeKeys)for(int level=0;level<3;level++){
   @autoreleasepool{
    int k=Tree::model(kind,j);
    MeshArchive::Record src;
    bool staged=archive.read(MeshArchive::Tree,k,level,src)&&src.item.extra%7==0;
    JSValue* data=staged?nil:[game invokeMethod:@"tree" withArguments:@[@(kind),@(j),@(level)]];
    auto tree=arboretum[k+1000*level]=mesh(data,staged?&src:nullptr);
    if(level==2){
     int count=staged?src.item.extra/7:[data[6] toInt32]/7;
     CanopyLight light(tree,kind);
     light.bake(arboretum.at(k),kind);
     light.bake(arboretum.at(k+1000),kind);
     if(!count){
      if(j>=Tree::measured)throw std::runtime_error("Measured tree has no shoots.");
      light.bake(tree,kind);arboretum[k+3000]=tree;continue;
     }
     auto tips=staged?(const Orchard::Tip*)src.extras():(const Orchard::Tip*)raw(data[7]);
     if(!tips)throw std::runtime_error("Missing crown junctions.");
     if(j>=Tree::measured){
      light.bake(tree,kind);
      canopies.add(*measured.at(j-Tree::measured),tree,tips,count);
      continue;
     }
     Orchard canopy(kind,j,tree,count);
     canopy.populate(tips,count);
     auto detailed=arboretum[k+3000]=canopy.finish(dev,tree);
     light.bake(tree,kind);
     light.bake(detailed,kind);
     totalBytes+=detailed->v.length+detailed->i.length+detailed->detail->ranks.length;
    }
   }
  }
 }
 // The compact Mac package includes the opening streets, reusable models
 // and the survey. Build missing streets on the same serial queue used
 // while walking. Leave the current world visible until the jump commits.
 struct Destination {
  vector<std::pair<size_t,int>> missing;
  std::atomic_bool cancelled{false};
  std::atomic_size_t complete{0};
  std::exception_ptr failure;
  int id=-1,quality=-1;
 };
 std::shared_ptr<Destination> next;
 void discardDestination(bool keep=false){
  if(!next)return;
  next->cancelled=true;
  if(!keep){
   // Scrolling around the shop directory should release distant geometry.
   std::lock_guard lock(bakeLock);
   for(auto [i,l]:next->missing){
    auto &c=cells[i];auto &g=c.geo[l];
    if(g&&c.preferred<0&&hypotf(c.x-p.x,c.z-p.z)-c.extra>radiusFor(next->quality)+114){
     totalBytes-=g->v.length+g->i.length;g.reset();
    }
   }
  }
  next.reset();
 }
 void stageDestination(int id,int quality){
  if(!compact||!threaded||id<0||id>=targets.count)return;
  if(next&&next->id==id&&next->quality==quality)return;
  discardDestination();
  sceneEpoch++;
  auto task=next=std::make_shared<Destination>();
  task->id=id;task->quality=quality;
  NSDictionary* spot=targets[id];float x=[spot[@"x"] floatValue],z=[spot[@"z"] floatValue];
  {
   std::lock_guard lock(bakeLock);
   for(size_t i=0;i<cells.size();i++){
    auto &c=cells[i];
    auto d=hypotf(c.x-x,c.z-z)-c.extra;
    if(d>radiusFor(quality))continue;
    int l=levelFor(d,quality);
    MeshArchive::Item key={MeshArchive::Block,uint32_t(i),uint32_t(l)};
    if(c.geo[l]||archive.directory.count(key.index()))continue;
    task->missing.emplace_back(i,l);
   }
  }
  if(task->missing.empty())return;
  dispatch_async(worker,^{
   size_t block=0;
   try{
    for(auto [i,l]:task->missing){
     if(task->cancelled)return;
     bool build=false;
     {
      std::lock_guard lock(this->bakeLock);
      auto &c=this->cells[i];
      if(!c.geo[l]&&!c.pending[l])build=c.pending[l]=true;
     }
     if(build)this->bake(i,l);
     task->complete=++block;
    }
   }catch(...){
    auto [i,l]=task->missing[block];
    std::lock_guard lock(this->bakeLock);
    this->cells[i].pending[l]=false;
    task->failure=std::current_exception();
    task->complete=task->missing.size();
   }
  });
 }
 bool destinationReady()const{
  if(!next)return true;
  if(next->complete!=next->missing.size())return false;
  if(next->failure)std::rethrow_exception(next->failure);
  return true;
 }
 void async(){
  if(threaded)return;
  threaded=true;
  builder=nil;generator=nil;
  if(archive.active()&&!compact)return;
  dispatch_async(worker,^{@autoreleasepool{
   // A failed speculative warmup must not escape the dispatch block.
   // Retry on demand, so the map can report a normal load error.
   try{this->builder=[JSContext new];this->generator=this->make(this->builder);}
   catch(const std::exception& e){this->builder=nil;NSLog(@"Street warmup: %s",e.what());}
  }});
 }
 // Packed geometry can load even while the JavaScript worker starts up
 // or builds a complex block. Only that worker may use the generator.
 void backgroundBlock(size_t i,int level,bool speculative,unsigned epoch,bool packed){
  try{
   if(speculative&&epoch!=sceneEpoch){
    std::lock_guard lock(bakeLock);
    auto& c=cells[i];
    if(c.preferred!=level){c.pending[level]=false;waiting--;return;}
   }
   if(!bake(i,level,packed)){
    // A bad page falls back to the normal source, on the right queue.
    dispatch_async(worker,^{this->backgroundBlock(i,level,speculative,epoch,false);});
    return;
   }
  }catch(...){
   std::lock_guard lock(bakeLock);
   cells[i].pending[level]=false;
   if(!sceneError)sceneError=std::current_exception();
  }
  waiting--;
 }
 float2 lastCenter={};
 std::atomic_uint sceneEpoch{0};
 void load(float distance=325,int quality=2,bool synchronous=false){
  // On a continuous ride, compile the next band before it comes into
  // view. Nothing in the renderer changes LOD until the actual boundary.
  // Queue these after the current view and skip speculative work on cuts.
  float2 center={p.x,p.z},motion=center-lastCenter;
  lastCenter=center;
  const float travel=length(motion);
  const bool riding=compact&&threaded&&!synchronous&&!next&&travel>1&&travel<25;
  const auto ahead=center+motion*(riding?42.f/travel:0.f);
  const auto epoch=synchronous?++sceneEpoch:sceneEpoch.load();
  vector<std::pair<float,std::pair<size_t,int>>> needs;
  {
   std::lock_guard lock(bakeLock);
   if(sceneError)std::rethrow_exception(sceneError);
   for(size_t i=0;i<cells.size();i++){
    auto& c=cells[i];float d=hypotf(c.x-p.x,c.z-p.z)-c.extra;
    if(riding&&d<=distance+43){
     float future=hypotf(c.x-ahead.x,c.z-ahead.y)-c.extra;
     int lod=levelFor(future,quality);
     if(future<=distance&&(d>distance||lod>levelFor(d,quality))&&!c.geo[lod]&&!c.pending[lod]){
      c.pending[lod]=true;needs.push_back({distance+1+future,{i,lod}});
     }
    }
    if(d>distance){
     c.preferred=-1;
     // Keep a margin when circling a block, but let the GPU release
     // distant geometry after a long walk or a jump across town.
     if(d>distance+114&&archive.active())for(auto& g:c.geo)if(g){
      totalBytes-=g->v.length+g->i.length;g.reset();
     }
     continue;
    }
    int level=levelFor(d,quality);
    c.preferred=level;
    if(c.geo[level]||c.pending[level])continue;
    c.pending[level]=true;needs.push_back({d,{i,level}});
   }
  }
  std::sort(needs.begin(),needs.end());
  // On a jump, decode independent pages in parallel. No worker here ever
  // enters a JSContext. Missing pages stay on the serial generator below.
  if(synchronous&&archive.active()&&!needs.empty()&&(compact||needs.size()>=12)){
   if(!compact||waiting)finish();
   const auto count=needs.size(),lanes=std::min(count,size_t(6));
   auto* list=needs.data();
   array<std::exception_ptr,6> errors{};
   auto* issues=errors.data();
   dispatch_apply(lanes,dispatch_get_global_queue(QOS_CLASS_USER_INITIATED,0),^(size_t lane){
    try{
     for(size_t j=lane;j<count;j+=lanes){
      auto [key,lod]=list[j].second;
      if(this->bake(key,lod,true))list[j].second.second=-1;
     }
    }catch(...){issues[lane]=std::current_exception();}
   });
   for(auto& err:errors)if(err)std::rethrow_exception(err);
  }
  for(auto t:needs){
   size_t i=t.second.first;int level=t.second.second;
   if(level<0)continue;
   if(!threaded)bake(i,level);
   else{
    bool speculative=t.first>distance;
    MeshArchive::Item key={MeshArchive::Block,uint32_t(i),uint32_t(level)};
    bool packed=reader&&archive.directory.count(key.index());
    waiting++;
    dispatch_async(packed?reader:worker,^{this->backgroundBlock(i,level,speculative,epoch,packed);});
   }
  }
  if(synchronous&&(!compact||waiting))finish();
 }
 void go(int i){
  dryLeaves=0;
  [game invokeMethod:@"go" withArguments:@[@(i)]];tick(.001);
  route=nil;
 }
 void view(float x,float z,float a,float b,bool low=false){
  dryLeaves=0;
  [game invokeMethod:@"view" withArguments:@[@(x),@(z),@(a),@(b),@(low)]];tick(.001);
 }
 int guide(int i){
  int code=[[game invokeMethod:@"guide" withArguments:@[@(i)]] toInt32];
  route=parseJSON([[game invokeMethod:@"route" withArguments:@[]] toString]);
  tick(.001,0,0,0,0,routeFlags);return code;
 }
 // Waiting advances the service only. A ride can also skip straight
 // to its destination, in which case tick supplies the new offset.
 void waitForCaltrain(float time){
  if(platform<3||boarding||seated)return;
  if(guiding)stop();
  railOffset=(float)[[game invokeMethod:@"caltrainWait" withArguments:@[@(time)]] toDouble];
 }
 bool sit(){
  bool result=[[game invokeMethod:@"sit" withArguments:@[]] toBool];tick(.001);
  if(shuttle)route=nil;
  return result;
 }
 void stop(){[game invokeMethod:@"stop" withArguments:@[]];route=nil;tick(.001,0,0,0,0,routeFlags);}
 void tick(float dt,float x=0,float z=0,float da=0,float db=0,int flags=0,int pace=1){
  routeFlags=flags&(1|2|8|16);
  cycling=flags&1;
  auto val=[game invokeMethod:@"tick" withArguments:@[@(dt),@(x),@(z),@(da),@(db),@(flags),@(pace),@(p.fov)]];
  NSArray* a=[val toArray];
  if(a.count<39)throw std::runtime_error("Character simulation failed.");
  p.x=[a[0] floatValue];p.y=[a[1] floatValue];p.z=[a[2] floatValue];p.a=[a[3] floatValue];p.b=[a[4] floatValue];
  p.speed=[a[5] floatValue];p.walked=[a[6] floatValue];
  third=[a[25] boolValue];auditorium=[a[26] intValue];seated=[a[27] boolValue];bench=[a[28] boolValue];
  restaurant=[a[29] intValue];dish=[a[30] intValue];served=[a[31] boolValue];
  diningGain=[a[32] floatValue];dishInFrame=[a[33] boolValue];tableLocation=a[34];
  platform=[a[35] intValue];boarding=[a[36] boolValue];shuttle=[a[37] intValue];atPlatform=[a[38] intValue];
  tower=a.count>39?[a[39] intValue]:outside;
  recital=a.count>40?[a[40] intValue]:0;
  church=a.count>41?[a[41] intValue]:0;
  railOffset=a.count>42?[a[42] floatValue]:0;
  trainCar=a.count>43?[a[43] intValue]:0;
  trainLevel=a.count>44?a[44]:@"";
  windowSeat=a.count>45?[a[45] intValue]:0;
  atTrainDoor=a.count>46&&[a[46] boolValue];
  if(tower!=outside||church||shuttle)cycling=false;
  if(third||seated){
   observer.x=[a[19] floatValue];observer.y=[a[20] floatValue];observer.z=[a[21] floatValue];
   observer.a=[a[22] floatValue];observer.b=[a[23] floatValue];observer.fov=[a[24] floatValue];
  }
  where=a[7];district=a[8];subject=[a[9] intValue];left=[a[10] floatValue];total=[a[11] floatValue];
  goal=[a[12] intValue];guiding=[a[13] boolValue];arrival=[a[14] intValue];notice=a[15];foot=[a[16] boolValue];lower=[a[17] boolValue];if(a.count>18)terrain=[a[18] intValue];
 }
};
