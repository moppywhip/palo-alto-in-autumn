#pragma once
#include "MovingReflections.hh"
#include "Greenery.hh"
#include "Footfall.hh"
#include "Leaves.hh"
#include "Meadow.hh"
#include "CampusLitter.hh"
#include "Clouds.hh"
#include "Horizon.hh"
#include "Vista.hh"
#include "FixtureGrid.hh"
#include "CameraLens.hh"
#include "Steam.hh"
#include "Retina.hh"
#include "CanopyVisibility.hh"
#include "GroveRays.hh"
#include "TreeLine.hh"
#include "Fountain.hh"
#include "CableRenderer.hh"
#include "RailMotion.hh"
#include "CampusParking.hh"
struct Weather {
 NSString* name;
 float3 angle,direct,sky,horizon,zenith,fog;
 float gold,dusk,glow,warmth,ev;
};
static const Weather timesOfDay[]={
 {@"Clear morning",{.63f,.83f,.52f},{1.344f,1.138f,.854f},{.412f,.557f,.757f},{1.34f,1.36f,1.21f},{.056f,.252f,.647f},{.529f,.655f,.769f},.08f,0,.081f,.12f,.975f},
 {@"Late afternoon",{-.754f,.574f,.608f},{1.788f,1.151f,.557f},{.377f,.466f,.644f},{1.553f,1.253f,.927f},{.037f,.235f,.544f},{.74f,.707f,.688f},.49f,0,.108f,.218f,1.f},
 {@"Golden hour",{-.914f,.324f,.314f},{2.186f,1.045f,.364f},{.34f,.37f,.544f},{1.901f,.954f,.552f},{.059f,.16f,.445f},{.96f,.615f,.49f},1,0,.154f,.516f,1.056f},
 {@"Blue hour",{-.81f,.112f,.31f},{.224f,.108f,.054f},{.101f,.157f,.313f},{.782f,.311f,.214f},{.007f,.037f,.189f},{.203f,.243f,.392f},.75f,1,.204f,1,1.18f}
};
struct Renderer {
 GPU dev;Queue queue;City& city;Reflections rays;
 MovingReflections moving;
 Footfall contacts;
 Leaves leaves;
 Meadow lawns;
 bool drawLawns=false;
 CampusLitter scatter;
 Clouds clouds;
 Horizon horizon;
 Vista vista;
 TreeLine treeLine;
 Stanford stanford;
 Grove grove;
 GroveRays groveRays;
 Fountain fountain;
 CableRenderer cables;
 RailMotion railMotion;
 CameraLens lens;
 Steam steam;
 Art art;id<MTLLibrary> library;
 Pipeline geometry,shadows,glazing;Compute mist,sampleContact,sunlight,sampleSpecular,sampleLight,filterLight,illuminate,accumulate,glow,spread,diffuse,present;
 id<MTLDepthStencilState> writeNear,writeFar,readNear;
 // Recenter a single shadow cascade a quadrant at a time while walking.
 // The visible cascade stays intact until all four quadrants are ready.
 Texture staging[2];
 // Retain the sun depth underneath moving foliage. The central 52 m
 // covers all visible motion. The margin beyond it stays in the main
 // cascade through a four-frame refresh, untouched between updates.
 Texture dapple=nil;
 size_t dappleTriangles=0;
 bool dappleReady=false;
 int refreshing=-1,quadrant=0;
 float4x4 pendingLight;
 float3 pendingCenter;
 Texture contactField,airLight,specular,incoming[2],localShape[2],filtered[2],lampHistory[2],lampShade[2];
 Retina retina;
 StreetVisibility visibility;
 CanopyVisibility branches;
 bool reconstruct=true,systemScaler=false;
 int resolveW=0,resolveH=0;
 Texture color,shape,depth,motion,windows,mobileDepth,shadow[2],hdr,taa[2],velocity;
 static constexpr int glowLevels=6;
 Texture bloom[glowLevels],veil[glowLevels-1];
 Buffer inst[3],joints[3],fixtures;
 int width=0,height=0,frames=0,mode=1,quality=2;
 bool shadowsDirty=true,history=false,reflect=true,jitter=true,wind=true,elevated=false;
 float exposure=1.f;
 Frame previous={};
 std::array<unsigned char,89> pianoAction={};
 float3 cascadeCenter[2],loadCenter={1e6f,0,0};
 float4x4 cascade[3];
 size_t triangles=0,draws=0,shadowTriangles=0,meshCount=0,visibleFigures=0;
 vector<Geom> blocks;
 bool changed=false;
 static constexpr int maxInst=49152;
 int slot=0,cursor=0;
 Renderer(GPU d,City& c):dev(d),queue([d newCommandQueue]),city(c),rays(d){
  fixtures=readFixtures(dev,city.base);
  auto src=[@"#include <metal_stdlib>\nusing namespace metal;\n" stringByAppendingString:[readFile(city.base,@"Uniform.inc") stringByAppendingString:readFile(city.base,@"autumn.metal")]];
  NSError* err=nil;
  library=[dev newLibraryWithSource:src options:nil error:&err];
  if(!library)fail(err.localizedDescription);
  geometry=pipeline(d,library,@"surface",@"material",false);
  glazing=pipeline(d,library,@"surface",@"shopGlass",false);
  shadows=pipeline(d,library,@"shadowMap",@"cutout",true);
  sampleContact=program(d,library,@"sampleContact");
  sunlight=program(d,library,@"sunlight");
  sampleSpecular=program(d,library,@"sampleSpecular");
  sampleLight=program(d,library,@"sampleLight");filterLight=program(d,library,@"filterLight");
  mist=program(d,library,@"mist");
  illuminate=program(d,library,@"illuminate");accumulate=program(d,library,@"accumulate");
  glow=program(d,library,@"glow");spread=program(d,library,@"spread");
  diffuse=program(d,library,@"diffuse");present=program(d,library,@"present");
  auto ds=[MTLDepthStencilDescriptor new];ds.depthWriteEnabled=YES;
  ds.depthCompareFunction=MTLCompareFunctionGreater;writeNear=[dev newDepthStencilStateWithDescriptor:ds];
  ds.depthCompareFunction=MTLCompareFunctionLess;writeFar=[dev newDepthStencilStateWithDescriptor:ds];
  ds.depthWriteEnabled=NO;ds.depthCompareFunction=MTLCompareFunctionGreater;readNear=[dev newDepthStencilStateWithDescriptor:ds];
  for(int i=0;i<3;i++)inst[i]=buffer(d,maxInst*sizeof(Instance),@"Object transforms");
  for(auto& poses:joints)poses=buffer(d,1024*20*12*sizeof(float),@"Pedestrian poses");
  cables.make(d,library);
  steam.load(city.base);
  lens.setup(dev,library);
  moving.setup(dev,library);
  contacts.setup(dev);
  leaves.setup(dev);
  lawns.setup(dev,library);
  clouds.setup(dev,library);
  horizon.setup(dev,library,city.base);
  vista.setup(dev,library,city.base);
  art.setup(dev,queue,city.base);
  stanford.load(dev,queue,library,city.base,art);
  grove.load(dev,library,city.base,city.campus);
  groveRays.load(dev,grove);
  treeLine.load(queue,library,grove,writeNear);
  if(!stanford.tiles.empty()){
   fountain.make(d,library);
   city.campus.tiles=stanford.tiles;
   auto table=(const CampusWalk::Surface*)stanford.surfaces.contents;
   city.campus.surfaces.assign(table,table+stanford.surfaces.length/sizeof(CampusWalk::Surface));
   city.campus.runs.reserve(1070000);
   city.campus.cells.reserve(204000);
   for(auto& tile:city.campus.tiles)city.campus.addFloor(tile->verts(),tile->index(),tile->count+tile->panes);
   campusParking(city.base,city.campus,&city.parked);
  }
  if(city.arboretum.empty())city.treeModels();
  vista.makeCrowns(queue,library,city,art.maps,writeNear);
 }
 void invalidate(){
  history=false;shadowsDirty=true;refreshing=-1;lawns.dirty=true;
  loadCenter=rays.last=float3{1e6f,0,0};
 }
 void light(int value){if(mode!=value){mode=value;history=false;shadowsDirty=true;}}
 void setQuality(int q){
  if(quality==q)return;
  dapple=nil;dappleReady=false;
  quality=q;width=height=0;shadow[0]=shadow[1]=staging[0]=staging[1]=nil;
  invalidate();
 }
 void size(int w,int h,int outW,int outH){
  bool scaleChanged=retina.prepare(dev,w,h,systemScaler?outW:w,systemScaler?outH:h);
  if(width==w&&height==h&&!scaleChanged&&outW==resolveW&&outH==resolveH)return;
  width=w;height=h;resolveW=outW;resolveH=outH;
  depth=texture(dev,@"Reversed depth",w,h,Depth,Target|retina.scaler.depthTextureUsage);
  color=texture(dev,@"Surface pigments",w,h,Color,Target);
  shape=texture(dev,@"Normals",w,h,HDR,Target);
  motion=texture(dev,@"Material flow",w,h,MTLPixelFormatRG16Float,Target);
  windows=texture(dev,@"Display glass",w,h,MTLPixelFormatRG32Uint,Target);
  contactField=texture(dev,@"Local contact",quality>2?(w+1)/2:1,quality>2?(h+1)/2:1);
  specular=texture(dev,@"Reflected radiance",quality>2?(w+1)/2:1,quality>2?(h+1)/2:1);
  airLight=texture(dev,@"Atmosphere",quality>2?(w+3)/4:1,quality>2?(h+3)/4:1);
  int live=quality>2?3072:quality==2?2048:1280;
  mobileDepth=texture(dev,@"Moving shadows",live,live,Depth,Target);
  velocity=texture(dev,@"Motion",w,h,MTLPixelFormatRG16Float,RW|MTLTextureUsageRenderTarget|retina.scaler.motionTextureUsage);
  hdr=texture(dev,@"Radiance",w,h,HDR,RW|MTLTextureUsageRenderTarget|retina.scaler.colorTextureUsage);
  for(int i=0;i<glowLevels;i++){
   const int scale=(quality>1?2:4)<<i;
   int x=(w+scale-1)/scale,y=(h+scale-1)/scale;
   bloom[i]=texture(dev,@"Light footprint",x,y);
   if(i<glowLevels-1)veil[i]=texture(dev,@"Optical diffusion",x,y);
  }
  for(int i=0;i<2;i++){
   int scale=3;
   int gw=quality>2?(w+scale-1)/scale:1,gh=quality>2?(h+scale-1)/scale:1;
   incoming[i]=texture(dev,@"Indirect light",gw,gh);
   localShape[i]=texture(dev,@"Indirect normals",gw,gh);
   filtered[i]=texture(dev,@"Denoised bounce",gw,gh);
   lampHistory[i]=texture(dev,@"Lamp visibility",gw,gh,MTLPixelFormatR16Float);
   lampShade[i]=texture(dev,@"Filtered lamp visibility",gw,gh,MTLPixelFormatR16Float);
   taa[i]=retina.scaler?nil:texture(dev,@"History",resolveW,resolveH);
   if(!shadow[i]){
    int s=quality>2?(i?4096:6144):quality==2?(i?3072:4096):quality==1?(i?2304:3072):(i?1536:2048);
    shadow[i]=texture(dev,@"Sun shadow",s,s,Depth,Target);shadowsDirty=true;
    if(quality>2&&!i)dapple=texture(dev,@"Static depth below branches",s/2,s/2,Depth,Target);
    if(quality>2)staging[i]=texture(dev,@"Upcoming daylight",s,s,Depth,Target);
   }
  }
  history=false;
 }
 float farPlane()const{return quality>2?2790.f:quality==2?1845.f:1300.f;}
 // Scene construction is off the main thread during ordinary walking. Wait
 // only after a cut to a distant map destination or a graphics-mode change.
 void prepare(bool force=false){
  rays.advance();
  float3 p=city.p.pos();
  bool moved=length(p-loadCenter)>4.25f;
  bool cut=length(p-loadCenter)>91.f||force;
  if(moved||cut){
   city.canopies.prepare(p.xz,quality>2);
   city.load(City::radiusFor(quality),quality,cut);
   loadCenter=p;
   elevated=p.y>16.f&&(p.x> -368.f||p.y>city.campus.grade(p.x,p.z)+12.f);
   if(cut)history=false;
  }
  blocks.clear();cables.blocks.clear();
  {
   std::lock_guard lock(city.bakeLock);
   for(auto& c:city.cells){
    auto lod=c.preferred;
    if(lod<0)continue;
    Geom g=c.geo[lod];
    if(!g)for(int j:{2,1,0})if(c.geo[j]){g=c.geo[j];break;}
    if(g&&g->count)blocks.push_back(g);
    if(g&&!g->cables.empty())cables.blocks.push_back(g);
   }
  }
  stanford.prepare(p,City::radiusFor(quality)+155.f,farPlane(),elevated);
  meshCount=blocks.size()+stanford.nearby.size();
  // Keep the extra grass work local to the campus on Ultra. Both
  // settings retain the same leaf positions and footstep interactions.
  const auto eye=city.lens().pos();
  drawLawns=quality>2;
  if(drawLawns||(quality==2&&eye.x< -338.f)){
   lawns.refresh(blocks,eye,&city.campus);
   drawLawns|=lawns.field.live;
  }
  bool needsRays=reflect&&quality>0;
  if(cut||(needsRays&&length(p-rays.last)>15.f&&!rays.inFlight)){
   vector<Source> stuff;
   if(needsRays){
    float range=quality>=2?100.f:74.f;
    for(auto& g:blocks)if(length(g->center-p)<range+g->radius)stuff.push_back({g});
    float campusRange=quality>=2?float(surveyReach):range;
    for(auto& g:stanford.nearby)if(length(g->center-p)<campusRange+g->radius)stuff.push_back({g,{},city.campus.surfaces.data()});
    if(quality>=2)groveRays.collect(stuff,grove,p,campusRange);
    for(auto& a:city.parked){
     float d=hypotf(p.x-a.x,p.z-a.z);if(d>range)continue;
     stuff.push_back({city.models.at(10*a.key+(d<25?1:0)),asActor(a)});
    }
    for(auto& batch:blocks)for(auto& bush:batch->bushes){
     if(sq(bush.x-p.x)+sq(bush.z-p.z)>sq(47.f)||bush.r<.34f)continue;
     stuff.push_back({city.shrubs[int(bush.model)],asShrub(bush)});
    }
    for(auto& tr:city.trees){
     float d=hypotf(p.x-tr.x,p.z-tr.z);
     if(d>range)continue;
     int lod=d<(quality>2?52:34)&&quality>=2?1:0;
     stuff.push_back({city.arboretum.at(lod*1000+tr.model()),asTree(tr)});
    }
   }
   rays.refresh(p,stuff,cut);
  }
  leaves.field=drawLawns&&lawns.field.live?&lawns.field:nullptr;
  if(drawLawns)scatter.append(dev,blocks,lawns.field,lawns.generation);
 }
 Frame uniforms(float time,shared_ptr<ReflectionSet> rt){
  auto& sky=timesOfDay[mode];const auto& p=city.lens();
  Frame f={};
  float w=width,h=height,near=.053f,far=farPlane();
  int j=frames%(resolveW>width?32:16)+1;
  float2 offset=jitter?float2{(halton(j,2)-.5f)/w,(halton(j,3)-.5f)/h}:float2{0,0};
  float tx=tanf(radians(p.fov)*.5f)*w/h,ty=tx*h/w;
  float a=near/(far-near),b=near*far/(far-near);
  auto perspective=float4x4{float4{1/tx,0,0,0},float4{0,1/ty,0,0},float4{-2*offset.x,2*offset.y,a,-1},float4{0,0,b,0}};
  float3 dir=p.dir(),r=side(dir),u=cross(r,dir),sun=normalize(sky.angle);
  f.clip=perspective*viewFrom(p.pos(),dir);f.previous=history?previous.clip:f.clip;
  f.walker=vec4(city.p.pos(),time);
  f.railOffset=city.railOffset;
  f.crossingLamps=city.crossingLamps;
  f.pastWalker=history?previous.walker:f.walker;
  std::copy(pianoAction.begin(),pianoAction.end(),f.action);
  std::copy_n(history?previous.action:f.action,pianoAction.size(),f.pastAction);
  f.eyeTime=vec4(p.pos(),time);f.pastEye=history?previous.eyeTime:f.eyeTime;
  f.probe=float4{art.probes.originX(),ProbeY,ProbeZ,ProbeSpacing};
  f.probeGrid=float4{float(art.probes.cols*ProbeAcross),float(art.probes.bands*ProbeDown),ProbeSpan,ProbeHeight};
  f.sun=vec4(sun);f.day=vec4(sky.direct);f.sky=vec4(sky.sky);
  f.horizon=vec4(sky.horizon);f.zenith=vec4(sky.zenith);f.fog=vec4(sky.fog);
  f.forward=vec4(dir);f.right=vec4(r*tx,w/h);f.up=vec4(u*ty,.5f*h/ty);
  f.viewRect={w,h,1/w,1/h};f.proj={a,b,near,far};f.shake={offset.x,offset.y,float(j),history?std::clamp(time-previous.eyeTime.w,0.f,.12f):0.f};
  float gust=breeze(time,wind,previous,frames!=0);
  f.breeze={gust,history?previous.breeze.x:gust,float(CanopySteps::overlap),.5f*shadow[0].width};
  f.mood={sky.dusk,sky.gold,sky.warmth,wind?1.f:0.f};
  const float scale=std::max(1.f,resolveW/w);
  const float detail=std::min(1.f,log2f(scale));
  f.display={float(resolveW),float(resolveH),scale,-.897f*detail};
  f.film={sky.ev*exposure,.291f+.184f*detail,history?1.f:0.f,float(quality)};
  f.texels={1.293f/shadow[0].width,1.031f/shadow[1].width,offset.x-previous.shake.x,offset.y-previous.shake.y};
  float facing=dot(sun,dir),sx=dot(sun,r)/(std::max(.0001f,facing)*tx),sy=dot(sun,u)/(std::max(.0001f,facing)*ty);
  float weight=facing>0?curve(-.287f,.23f,1-std::max(fabsf(sx),fabsf(sy))):0.f;
  f.sunXY={.5f+sx*.5f,.5f-sy*.5f,weight,sky.glow};
  f.field={float(frames%1024),0,reflect&&quality>0&&rt&&rt->total>1?1.f:0.f,rt&&rt->onCampus&&quality>=2?1.f:0.f};
  return f;
 }
 void submit(Encoder e,const Geom& m,int first=0,int amount=1,bool cast=false,int detail=CanopySteps::full){
  if(!m||!m->count||amount<1)return;
  uint32_t offset=0,count=m->count;
  if(cast&&m->litter.indices){
   if(detail<0){count=m->litter.indices;offset=(m->count-count)*4;}
   else count-=m->litter.indices;
   if(!count)return;
  }
  if(m->detail){
   auto range=m->detail->window(detail);
   offset=4*range.begin;
   count=range.count;
   if(detail>0&&detail<CanopySteps::full)[e setVertexBuffer:m->detail->ranks offset:0 atIndex:7];
  }
  size_t tris=size_t(count/3)*amount;
  if(cast)shadowTriangles+=tris;else{draws++;triangles+=tris;}
  [e setVertexBuffer:m->v offset:0 atIndex:0];
  [e setVertexBufferOffset:first*sizeof(Instance) atIndex:2];
  [e drawIndexedPrimitives:MTLPrimitiveTypeTriangle indexCount:count indexType:MTLIndexTypeUInt32 indexBuffer:m->i indexBufferOffset:offset instanceCount:amount];
 }
 void street(Encoder e,const Geom& g){
  if(!visibility.enabled||g->parts.groups.size()<2){submit(e,g,g->litter.instance);return;}
  uint32_t begin=0;
  bool bound=false;
  auto flush=[&](uint32_t end){
   if(end<=begin)return;
   if(!bound){
    [e setVertexBuffer:g->v offset:0 atIndex:0];
    [e setVertexBufferOffset:g->litter.instance*sizeof(Instance) atIndex:2];
    bound=true;
   }
   [e drawIndexedPrimitives:MTLPrimitiveTypeTriangle indexCount:end-begin indexType:MTLIndexTypeUInt32 indexBuffer:g->i indexBufferOffset:size_t(begin)*4];
   ++draws;triangles+=(end-begin)/3;
  };
  for(auto& part:g->parts.groups){
   if(visibility.sees(part.center,part.extent))continue;
   flush(part.first);
   begin=part.first+part.count;
  }
  // Kicked leaves are the tail of the index buffer and may have
  // left their original bounds since this cell was prepared.
  flush(g->count);
 }
 // A tree is either in the complete static cascade or in the live layer.
 // Membership remains fixed until an entire replacement cascade is
 // ready. Look toward the sun since a tree above
 // the opposite sidewalk can cast a long shadow across the street.
 static float canopyDistance(const Tree& t,float3 center,float4 sun){
  float lateral=std::min(9.f,5.7f/sun.y);
  return sq(t.x-center.x-sun.x*lateral)+sq(t.z-center.z-sun.z*lateral);
 }
 void draw(Cmd command,Frame& f,int pass,int tile=-1,bool foliage=false){
  bool cast=pass>=0;
  auto desc=[MTLRenderPassDescriptor renderPassDescriptor];
  desc.depthAttachment.texture=tile>=0?staging[pass]:pass==2?mobileDepth:cast?shadow[pass]:depth;
  desc.depthAttachment.loadAction=foliage||tile>0?MTLLoadActionLoad:MTLLoadActionClear;desc.depthAttachment.storeAction=MTLStoreActionStore;
  desc.depthAttachment.clearDepth=cast?1:0;
  if(!cast)for(int i=0;i<4;i++){
   auto slot=desc.colorAttachments[i];slot.texture=i==3?windows:i==2?motion:i?shape:color;
   slot.loadAction=i==3?MTLLoadActionClear:MTLLoadActionDontCare;slot.storeAction=MTLStoreActionStore;
   if(i==3)slot.clearColor=MTLClearColorMake(0,0,0,0);
  }
  Encoder e=[command renderCommandEncoderWithDescriptor:desc];e.label=foliage?@"Leaf shadows":cast?@"Filtered daylight":@"Street surfaces";
  [e setRenderPipelineState:cast?shadows:geometry];
  [e setDepthStencilState:cast?writeFar:writeNear];
  [e setCullMode:MTLCullModeNone];
  [e setVertexBytes:&f length:sizeof(f) atIndex:1];
  [e setVertexBuffer:inst[slot] offset:0 atIndex:2];
  [e setVertexBuffer:joints[slot] offset:0 atIndex:4];
  // Bind a valid buffer even in a view without any near trees.
  const int zero=0;[e setVertexBytes:&zero length:sizeof(zero) atIndex:7];
  leaves.bind(e,slot);
  [e setFragmentTexture:art.maps atIndex:0];
  if(tile>=0)[e setVertexBytes:&pendingLight length:sizeof(float4x4) atIndex:3];
  else if(cast)[e setVertexBytes:&cascade[pass] length:sizeof(float4x4) atIndex:3];
  else{
   [e setFragmentBytes:&f length:sizeof(f) atIndex:1];
   [e setFragmentTexture:art.signs atIndex:1];
   [e setFragmentTexture:art.scans atIndex:3];[e setFragmentTexture:art.reflectance atIndex:4];
  }
  float4x4 bounds=cast?cascade[pass]:f.clip;
  if(foliage&&dappleReady){
   NSUInteger span=dapple.width;
   [e setScissorRect:MTLScissorRect{span/2,span/2,span,span}];
   bounds.columns[0].xy*=2;bounds.columns[1].xy*=2;
   bounds.columns[2].xy*=2;bounds.columns[3].xy*=2;
  }
  if(tile>=0){
   NSUInteger dim=staging[pass].width/2;
   auto area=MTLScissorRect{(tile%2)*dim,(tile/2)*dim,dim,dim};
   [e setScissorRect:area];
   float4x4 sub={float4{2,0,0,0},float4{0,2,0,0},float4{0,0,1,0},float4{tile%2?-1.f:1.f,tile/2?1.f:-1.f,0,1}};
   bounds=sub*pendingLight;
  }
  Frustum frustum(bounds);
  float3 p=tile>=0?pendingCenter:pass==0?cascadeCenter[0]:city.p.pos();
  if(!cast){
   visibility.reset(f.clip);
   if(visibility.enabled)for(auto& g:blocks){
    if(!frustum.sees(g->center,g->radius))continue;
    for(auto& w:g->parts.walls)visibility.paint(w);
   }
  }
  if(!cast)lawns.bind(e,slot,drawLawns);
  if(!foliage&&pass!=2)stanford.paint(e,frustum,cast,geometry,cast?shadowTriangles:triangles,draws);
  if(!foliage&&pass!=2)for(auto& g:blocks){
   if(!frustum.sees(g->center,g->radius))continue;
   if(cast)submit(e,g,0,1,true);
   else street(e,g);
  }
  // Reusing the cached shadow of a shifted leaf would leave a dark
  // silhouette on bare pavement. Include it with shoes and wheels.
  if(pass==2)for(auto& g:blocks){
   if(g->litter.near(p.xz,46.f))submit(e,g,g->litter.instance,1,true,-1);
  }
  std::map<int,vector<Instance>> groups;
  std::map<int,vector<const Tree*>> nearbyTrees;
  float range=cast?(pass==0?117.f:258.f):quality>2?344.f:quality==2?261.f:quality==1?211.f:163.f;
  float near=quality>2?74.f:quality==2?60.f:quality==1?48.f:30.f,mid=quality>2?151.f:quality==2?116.f:quality==1?93.f:64.f;
  if(pass!=2)for(auto& t:city.trees){
   float dx=t.x-p.x,dz=t.z-p.z,d2=dx*dx+dz*dz;
   if(d2>range*range)continue;
   if(pass==0&&quality>2&&(canopyDistance(t,p,f.sun)<sq(26.f))!=foliage)continue;
   float y=t.h*7.f;
   if(!frustum.sees(float3{t.x,y,t.z},sqrtf(y*y+sq(t.w*10.7f))+.9f+simd_length(t.crown.xy)))continue;
   if(!cast){
    float spread=t.w*10.7f+2.2f+simd_length(t.crown.xy);
    if(!visibility.sees({t.x,y,t.z},{spread,y+2.2f+fabsf(t.crown.w),spread}))continue;
   }
   const float d=sqrtf(d2),limit=t.h<.52f?std::min(range,158.f):range;
   if(d>limit)continue;
   Greenery choice=cast?Greenery{d<near?2:d<mid?1:0}:Greenery::tree(d,near,mid,limit);
   auto ob=asTree(t);
   ob.last.w=0;
   const float live=foliage?1-curve(10.f,18.f,sqrtf(canopyDistance(t,city.p.pos(),f.sun))):0;
   int lod=choice.level;
   if(pass==1)lod=std::min(lod,1);
   else if(quality>2&&lod==2&&!choice.split&&t.kind!=7){
    // For dappled light use the current walker, never the stepped
    // shadow-map origin. Reach the static silhouette before a tree
    // leaves the live layer. The visible surface has a longer range.
    const float progress=cast?live*(CanopySteps::full-1):CanopySteps::progress(d,t.w);
    const int step=CanopySteps::windowFor(progress);
    lod+=step;
    if(step>0&&step<CanopySteps::full)ob.last.w=progress;
   }
   ob.pigment.w=cast?live:choice.coverage;
   int key=1000*lod+t.model();
   groups[key].push_back(ob);
   if(!cast&&lod>2)nearbyTrees[key].push_back(&t);
   if(choice.split){
    ob.pigment.w=-choice.coverage;
    groups[key-1000].push_back(ob);
   }
  }
  for(auto& [k,list]:groups){
   if(list.size()+cursor>=maxInst)break;
   memcpy((Instance*)inst[slot].contents+cursor,list.data(),sizeof(Instance)*list.size());
   int steps=std::max(0,k/1000-2);
   auto& mesh=city.treeGeometry(k-1000*std::max(0,steps-1));
   if(!cast&&mesh->detail&&visibility.enabled&&branches.enabled){
    for(auto* tree:nearbyTrees.at(k)){
     if(!branches.draw(e,mesh,steps,tree,cursor,visibility,triangles,draws))submit(e,mesh,cursor,1,false,steps);
     cursor++;
    }
   }else{
    submit(e,mesh,cursor,(int)list.size(),cast,steps);
    cursor+=list.size();
   }
  }
  if(foliage){[e endEncoding];return;}
  if(pass!=2)grove.paint(e,slot,cast?shadows:geometry,frustum,cast?p:vec3(f.eyeTime),pass,quality,cast?shadowTriangles:triangles,draws);
  groups.clear();
  if(pass!=2){
   float maximum=quality==3?138:quality==2?106:quality?78:53;
   if(cast)maximum=pass==1?111:79;
   for(auto& batch:blocks)for(auto& b:batch->bushes){
    float d2=sq(b.x-p.x)+sq(b.z-p.z);
    if(d2>sq(maximum)||d2>sq(43+102*b.r))continue;
    float radius=1.571f*b.r+.611f*b.h;
    if(!frustum.sees({b.x,b.y+.55f*b.h,b.z},radius))continue;
    if(!cast&&!visibility.sees({b.x,b.y+.55f*b.h,b.z},float3{radius,radius,radius}+.62f))continue;
    float d=sqrtf(d2)/std::clamp(.422f+.47f*b.r+.22f*b.h,.136f,1.338f);
    d+=b.a*.293f;
    Greenery choice=cast?Greenery{pass==1?0:d<14&&quality>2?2:d<51?1:0}:Greenery::shrub(d,quality);
    int key=city.varieties*choice.level+int(b.model);
    auto ob=asShrub(b);
    if(choice.split){
     ob.pigment.w=-choice.coverage;
     groups[key-city.varieties].push_back(ob);
    }else if(!cast){
     const float edge=std::min(maximum,43.f+102*b.r);
     choice.coverage=1-curve(.91f*edge,edge,sqrtf(d2));
    }
    ob.pigment.w=choice.coverage;
    groups[key].push_back(ob);
   }
   for(auto& [k,list]:groups){
    if(list.size()+cursor>=maxInst)break;
    memcpy((Instance*)inst[slot].contents+cursor,list.data(),sizeof(Instance)*list.size());
    submit(e,city.shrubs[k],cursor,(int)list.size(),cast);
    cursor+=list.size();
   }
  }
  groups.clear();
  auto place=[&](const Actor& a,bool moving){
   float d=hypotf(p.x-a.x,p.z-a.z);
   float extent=a.kind==4?14.82f:a.kind==2?(a.key>=86?6.633f:3.64f):2.18f;
   if(a.kind==3&&(!wind||d>42.f))return;
   const bool railway=a.kind==4&&city.oldPaloAlto;
   const float end=railway?std::min(range+12.f,309.f):a.kind==4?270.f:quality==0?115.f:192.f;
   if(d>range+extent||d>end)return;
   if(moving&&cast&&pass!=2)return;
   if(!frustum.sees(float3{a.x,a.y+.99f,a.z},extent))return;
   if(!cast&&(a.kind==5||a.kind==2)&&
      !visibility.sees({a.x,a.y+.99f,a.z},float3{extent,extent,extent}+.41f))return;
   int l=d<near*.695f?2:d<mid*.795f?1:0;
   if(a.kind==2){
    if(a.key<86)l=d<near*.308f?2:d<mid*.431f?1:0;
    if(cast)l=d<24?1:0;
   }
   if(a.kind==5)l=d<near*.31f?2:d<mid*.464f?1:0;
   if(cast)l=std::min(l,1);
   auto instance=asActor(a);
   if(!cast&&moving&&a.kind==4&&history)railMotion.previous(a,instance);
   // Keep the train solid through the original high quality draw range.
   // The distant cars then taper before the first unseen approach pose.
   if(railway)instance.pigment.w=1.f-curve(end-39.f,end,d);
   // Alma and El Camino end to the south. Oregon continues beneath
   // both bridges and leaves the district to the west and east.
   if(moving&&a.kind==2&&city.oldPaloAlto&&a.z>1640.f){
    const float distant=curve(1640.f,1750.f,a.z)*curve(end-22.f,end,d);
    // El Camino continues past the player and the Page Mill signal.
    const float edge=oregonVehicle(a)?std::max(curve(493.f,534.f,-a.x),curve(425.f,458.f,a.x)):
     a.x< -610.f?curve(3076.f,3104.f,a.z):curve(2802.f,2845.f,a.z);
    instance.pigment.w=1.f-std::max(distant,edge);
   }
   if(!cast&&a.kind==5)visibleFigures++;
   groups[10*a.key+l].push_back(instance);
  };
  struct PaneDraw {Geom mesh;NSUInteger first,count;};
  vector<PaneDraw> transparent;
  if(pass!=2)for(auto& c:city.parked)place(c,false);
  if(!cast||pass==2)for(auto& c:city.traffic)place(c,true);
  for(auto& [k,list]:groups){
   if(list.size()+cursor>=maxInst)break;
   memcpy((Instance*)inst[slot].contents+cursor,list.data(),sizeof(Instance)*list.size());
   const auto& model=city.models.at(k);
   submit(e,model,cursor,(int)list.size(),cast);
   if(!cast&&model->panes)transparent.push_back({model,NSUInteger(cursor),list.size()});
   cursor+=list.size();
  }
  if(!cast&&drawLawns){
   draws+=lawns.paint(e,slot,f,frustum);
   triangles+=lawns.tufts*3;
  }
  // The opaque products, mullions, street furniture and people have already
  // written depth. Keep the closest exposed glass interface for each ray.
  if(!cast){
   if(elevated)treeLine.paint(e,triangles,draws);
   triangles+=vista.draw(e,f,frustum,draws);
   [e setRenderPipelineState:glazing];
   [e setDepthStencilState:readNear];
   [e setVertexBufferOffset:0 atIndex:2];
   for(auto& g:blocks)if(g->panes&&frustum.sees(g->center,g->radius)){
    [e setVertexBuffer:g->v offset:0 atIndex:0];
    [e drawIndexedPrimitives:MTLPrimitiveTypeTriangle indexCount:g->panes indexType:MTLIndexTypeUInt32 indexBuffer:g->i indexBufferOffset:size_t(g->count)*4];
    draws++;triangles+=g->panes/3;
   }
   // Painted metal, seats and dashboards have already written depth.
   // Reuse the opaque instance transforms for the cabin and lamp lenses.
   for(auto& [g,first,count]:transparent){
    [e setVertexBufferOffset:first*sizeof(Instance) atIndex:2];
    [e setVertexBuffer:g->v offset:0 atIndex:0];
    [e drawIndexedPrimitives:MTLPrimitiveTypeTriangle indexCount:g->panes indexType:MTLIndexTypeUInt32 indexBuffer:g->i indexBufferOffset:size_t(g->count)*4 instanceCount:count];
    draws++;triangles+=count*g->panes/3;
   }
   stanford.windows(e,frustum,triangles,draws);
  }
  [e endEncoding];
 }
 void bindSurvey(Coder e)const{
  for(int i=0;i<groveBanks;i++)[e setTexture:grove.images[i]?:art.maps atIndex:surveySlot+i];
  for(int i=0;i<campusBanks;i++)[e setTexture:stanford.images[i]?:art.maps atIndex:surveySlot+groveBanks+i];
 }
 void render(Cmd command,Texture target,float time,int w=0,int h=0,bool force=false){
  if(w<=0||h<=0){w=(int)target.width;h=(int)target.height;}
  bool scale=reconstruct&&!lens.aperture;
  size(w,h,scale?(int)target.width:w,scale?(int)target.height:h);
  prepare(force);city.actors(time);
  auto rt=rays.snapshot();
  if(!rt)throw std::runtime_error("Reflection structure unavailable.");
  auto f=uniforms(time,rt);
  triangles=draws=shadowTriangles=visibleFigures=0;
  slot=frames%3;cursor=1;grove.begin();
  if(drawLawns)lawns.publish(slot);
  leaves.update(city,blocks,time,wind,slot,inst[slot],cursor,maxInst);
  contacts.update(city,slot);
  ((Instance*)inst[slot].contents)[0]=Instance{};
  // Grow only this frame's slot. Older frames may still be using the
  // other buffers for shadows, animated reflections or motion vectors.
  const size_t poseBytes=city.joints.size()*sizeof(float);
  if(poseBytes>joints[slot].length)
   joints[slot]=buffer(dev,std::max(poseBytes,2*size_t(joints[slot].length)),@"Pedestrian poses");
  if(poseBytes)memcpy(joints[slot].contents,city.joints.data(),poseBytes);
  moving.update(command,city,f,joints[slot],inst[slot],cursor,slot,maxInst);
  if(moving.count)f.field.z=2.f;
  if(shadowsDirty||quality<=2||length(city.p.pos()-cascadeCenter[0])>10.f){
   refreshing=-1;
   for(int i=0;i<2;i++){
    if(shadowsDirty||length(city.p.pos()-cascadeCenter[i])>(i?19.f:7.f)){
     if(!i)dappleReady=false;
     cascadeCenter[i]=city.p.pos();
     cascade[i]=orthoLight(cascadeCenter[i],vec3(f.sun),i?150.f:52.f,(int)shadow[i].width);
     draw(command,f,i);
    }
   }
  }else{
   if(refreshing<0){
    for(int i=0;i<2;i++)if(length(city.p.pos()-cascadeCenter[i])>(i?18.f:6.85f)){
     refreshing=i;quadrant=0;pendingCenter=city.p.pos();
     pendingLight=orthoLight(pendingCenter,vec3(f.sun),i?150.f:52.f,(int)shadow[i].width);
     break;
    }
   }
   if(refreshing>=0){
    draw(command,f,refreshing,quadrant++);
    if(quadrant==4){
     int i=refreshing;
     if(!i)dappleReady=false;
     cascadeCenter[i]=pendingCenter;cascade[i]=pendingLight;
     Texture old=shadow[i];shadow[i]=staging[i];staging[i]=old;
     refreshing=-1;
    }
   }
  }
  f.lightA=cascade[0];f.lightB=cascade[1];shadowsDirty=false;
  dappleTriangles=0;
  if(dapple&&(!dappleReady||f.breeze.x!=previous.breeze.x||simd_any(f.walker.xz!=previous.walker.xz))){
   auto copy=[command blitCommandEncoder];
   NSUInteger s=dapple.width;
   auto origin=MTLOriginMake(s/2,s/2,0),zero=MTLOriginMake(0,0,0);
   auto extent=MTLSizeMake(s,s,1);
   // On the first draw after a cut or recenter, save the static layer
   // and paint the full treetops. Subsequent gusts restore just the
   // middle, then paint that rectangle in the same light coordinates.
   if(!dappleReady)[copy copyFromTexture:shadow[0] sourceSlice:0 sourceLevel:0 sourceOrigin:origin sourceSize:extent toTexture:dapple destinationSlice:0 destinationLevel:0 destinationOrigin:zero];
   else [copy copyFromTexture:dapple sourceSlice:0 sourceLevel:0 sourceOrigin:zero sourceSize:extent toTexture:shadow[0] destinationSlice:0 destinationLevel:0 destinationOrigin:origin];
   [copy endEncoding];
   auto before=shadowTriangles;
   draw(command,f,0,-1,true);
   dappleTriangles=shadowTriangles-before;
   dappleReady=true;
  }
  f.lightMotion=cascade[2]=orthoLight(city.p.pos(),vec3(f.sun),68.f,(int)mobileDepth.width);
  draw(command,f,2);
  draw(command,f,-1);
  f.field.y=quality>2&&f.field.z>.5f&&resolveW>=1728?1.f:0.f;
  Coder e=[command computeCommandEncoder];e.label=@"Autumn light and lens";
  [e setBytes:&f length:sizeof(f) atIndex:0];
  // Indirectly referenced acceleration structures stay resident
  // alongside their top-level table until the GPU finishes the frame.
  for(id<MTLAccelerationStructure> tree in rt->parts)[e useResource:tree usage:MTLResourceUsageRead];
  [e setAccelerationStructure:rt->structure atBufferIndex:1];
  [e setBuffer:rt->triangles offset:0 atIndex:2];
  auto textures=[&](std::initializer_list<Texture> tx){int j=0;for(auto t:tx)[e setTexture:t atIndex:j++];};
  clouds.prepare(e,mode);
  horizon.prepare(e,f,mode);
  int frame=frames%2;
  if(quality>2){
   textures({shape,depth,contactField});
   dispatch(e,sampleContact,(int)contactField.width,(int)contactField.height);
   textures({shadow[0],shadow[1],airLight});
   dispatch(e,sunlight,(int)airLight.width,(int)airLight.height);
  }
  moving.bind(e,slot,*rt);
  bindSurvey(e);
  [e setBuffer:fixtures offset:0 atIndex:5];
  if(quality>2&&f.field.z>.5f){
   int gw=(int)incoming[frame].width,gh=(int)incoming[frame].height;
   textures({shape,depth,shadow[0],shadow[1],art.maps,art.signs,incoming[1-frame],localShape[1-frame],incoming[frame],localShape[frame],motion,lampHistory[1-frame],lampHistory[frame]});
   dispatch(e,sampleLight,gw,gh);
   for(int i=0;i<2;i++){
    int axis[2]={1-i,i};
    [e setBytes:axis length:sizeof(axis) atIndex:1];
    textures({i?filtered[0]:incoming[frame],localShape[frame],filtered[i],i?lampShade[0]:lampHistory[frame],lampShade[i]});
    dispatch(e,filterLight,gw,gh);
   }
   [e setAccelerationStructure:rt->structure atBufferIndex:1];
  }
  Texture localField=art.volume;
  if(f.field.y>.5f){
   textures({shape,depth,shadow[0],shadow[1],art.maps,art.signs,art.ambient,localField,specular,windows,clouds.light,horizon.hills});
   dispatch(e,sampleSpecular,(int)specular.width,(int)specular.height);
  }
  textures({color,shape,depth,shadow[0],shadow[1],art.maps,art.signs,art.ambient,hdr,velocity,mobileDepth,motion,contacts.fields[slot],windows,localField,filtered[1],localShape[frame],airLight,specular,clouds.light,horizon.hills,contactField,lampShade[1]});
  dispatch(e,illuminate,width,height);
  if(quality>=1)steam.draw(e,mist,city,f,hdr,windows,shadow[0]);
  bool lines=cables.prepare(f,slot,dev);
  auto spray=fountain.visible(f);
  if(lines||spray){
   [e endEncoding];
   if(lines)cables.draw(command,f,slot,hdr,velocity,depth,windows,readNear);
   if(spray)fountain.draw(spray,command,f,hdr,depth,readNear);
   e=[command computeCommandEncoder];e.label=@"Resolve fine geometry";
   [e setBytes:&f length:sizeof(f) atIndex:0];
  }
  Texture result=taa[frames%2];
  if(retina.scaler){
   [e endEncoding];
   result=retina.resolve(command,hdr,depth,velocity,f);
   e=[command computeCommandEncoder];e.label=@"Print and display";
   [e setBytes:&f length:sizeof(f) atIndex:0];
  }else{
   textures({hdr,taa[1-frames%2],velocity,result});dispatch(e,accumulate,resolveW,resolveH);
  }
  if(lens.aperture){
   if(!lens.held)lens.point=CameraLens::portrait(city,f).xy;
   lens.develop(e,result,hdr);result=hdr;
  }
  auto pass=[&](Compute pipeline,Texture t){
   dispatch(e,pipeline,(int)t.width,(int)t.height);
  };
  textures({result,bloom[0]});pass(glow,bloom[0]);
  for(int i=1;i<glowLevels;i++){
   textures({bloom[i-1],bloom[i]});pass(spread,bloom[i]);
  }
  Texture soft=bloom[glowLevels-1];
  for(int i=glowLevels-2;i>=0;i--){
   textures({bloom[i],soft,veil[i]});pass(diffuse,veil[i]);
   soft=veil[i];
  }
  textures({result,soft,target});dispatch(e,present,(int)target.width,(int)target.height);
  [e endEncoding];
  railMotion.remember(city.traffic);
  previous=f;history=true;frames++;
 }
 static Buffer readPixels(Cmd cmd,Texture t){
  int w=(int)t.width,h=(int)t.height;
  Buffer data=buffer(t.device,w*h*4,@"Postcard");
  auto blit=[cmd blitCommandEncoder];
  [blit copyFromTexture:t sourceSlice:0 sourceLevel:0 sourceOrigin:MTLOriginMake(0,0,0) sourceSize:MTLSizeMake(w,h,1) toBuffer:data destinationOffset:0 destinationBytesPerRow:w*4 destinationBytesPerImage:w*h*4];
  [blit endEncoding];return data;
 }
};
