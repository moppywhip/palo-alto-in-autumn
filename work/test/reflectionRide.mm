// Exercise the actual metal intersection query after riding past a block.
// An incorrect base index can still return the right distance but shade
// the pane with the material from a different building.
#include "../mac/Renderer.hh"
constexpr int W=768,H=128;
static Compute checkProgram(Renderer& r){
 auto s=[NSMutableString stringWithString:@"#include <metal_stdlib>\nusing namespace metal;\n"];
 for(NSString* name in @[@"Uniform.inc",@"autumn.metal"])[s appendString:readFile(r.city.base,name)];
 [s appendString:[NSString stringWithUTF8String:R"(
kernel void bearings(constant Frame& f [[buffer(0)]],instance_acceleration_structure world [[buffer(1)]],
 device const Vertex* tris [[buffer(2)]],device float4* results [[buffer(3)]],
 constant float4& camera [[buffer(4)]],texture2d_array<half> maps [[texture(0)]],
 texture2d_array<half> signs [[texture(1)]],CampusImages survey [[texture(surveySlot)]],uint2 p [[thread_position_in_grid]]){
 float az=(float(p.x)+.42f)*(6.2831853f/768.f),elevation=(float(p.y)+.5f)*.011f-.536f;
 float3 o=camera.xyz,v=normalize(float3(cos(az),elevation,sin(az)));
 auto hit=trace(o,v,glassRange(f),world,tris,f,maps,signs,survey);
 float error=0;
 if(hit.k>=0){
  error=1;
  if(hit.k+2<int(camera.w)*3){
   device const Vertex* a=tris+hit.k;
   float2 s=hit.bary;
   float3 q=float3(a[0].p)*(1-s.x-s.y)+float3(a[1].p)*s.x+float3(a[2].p)*s.y;
   error=distance(o+v*hit.dist,q);
  }
 }
 results[p.y*768+p.x]=float4(hit.dist,error,float(hit.k),0);
}
)"]];
 NSError* err=nil;
 auto lib=[r.dev newLibraryWithSource:s options:nil error:&err];
 if(!lib)fail(err.localizedDescription);
 return program(r.dev,lib,@"bearings");
}
static vector<float4> capture(Renderer& r,Compute test,float3 pos){
 auto scene=r.rays.snapshot();
 if(!scene||length(scene->center-pos)>.001f||!scene->parts.count)fail(@"Missing refreshed geometry");
 auto output=buffer(r.dev,sizeof(float4)*W*H,@"Ray checks");
 auto cmd=[r.queue commandBuffer];
 auto e=[cmd computeCommandEncoder];
 Frame f={};f.eyeTime.xyz=pos;f.field.w=scene->onCampus&&r.quality>=2?1.f:0.f;
 float limit=f.field.w>.5f?float(glassEnd):99.f;
 float4 eye={pos.x,pos.y,pos.z,float(scene->total)};
 [e setBytes:&f length:sizeof(f) atIndex:0];
 for(id<MTLAccelerationStructure> part in scene->parts)[e useResource:part usage:MTLResourceUsageRead];
 [e setAccelerationStructure:scene->structure atBufferIndex:1];
 [e setBuffer:scene->triangles offset:0 atIndex:2];
 [e setBuffer:output offset:0 atIndex:3];
 [e setBytes:&eye length:sizeof(eye) atIndex:4];
 [e setTexture:r.art.maps atIndex:0];
 [e setTexture:r.art.signs atIndex:1];
 r.bindSurvey(e);
 dispatch(e,test,W,H);
 [e endEncoding];[cmd commit];[cmd waitUntilCompleted];
 if(cmd.error)fail(cmd.error.localizedDescription);
 auto result=(float4*)output.contents;
 vector<float4> bearings(result,result+W*H);
 float worst=0;
 int hits=0;
 for(int i=0;i<W*H;++i){
  auto q=result[i];
  if(!std::isfinite(q.x)||!std::isfinite(q.y)||q.x<.022f||q.x>limit)fail(@"Invalid ray result");
  worst=std::max(worst,q.y);hits+=q.x<limit;
 }
 printf("%.2f %.2f   %d hits   %u of %u reused   %.4f m maximum error\n",pos.x,pos.z,hits,scene->reused,scene->total,worst);
 // At a few grazing intersections Metal's reported distance and the
 // barycentric reconstruction differ by several mm even in a cold
 // scene. Compare the exact triangle and the residual below, too.
 if(worst>.01f||hits<1000)fail(@"Triangle was shaded from a different surface");
 return bearings;
}
// The wall finish bytes overlap neither a campus image index nor a
// canopy. A wrong code here makes a ray sample an unrelated texture
// array, even though the same facade renders correctly in direct light.
static void checkHawthorne(Renderer& r,Compute program){
 r.city.view(110.863f,-424.798f,-1.608f,.119f);
 r.prepare(true);
 auto scene=r.rays.snapshot();
 auto rays=capture(r,program,r.city.p.pos());
 const auto* data=(const Vertex*)scene->triangles.contents;
 int walls=0,boards=0;
 for(auto q:rays){
  if(q.z<0||q.x>47.f)continue;
  auto v=data+int(q.z);
  int code=uint8_t(v[0].mat);
  if(code==191)++walls;
  if(code==192)++boards;
  if(code>=surveyTimber&&code<reflectedBark)fail(@"Campus surface code on Hawthorne");
 }
 printf("Hawthorne reflection   %d siding   %d screens\n",walls,boards);
 if(walls<20||boards<20||surveyTimber<=192)fail(@"Missing Hawthorne finishes in glass");
}
// Look out from the glazing at 550 Jane Stanford Way, across the
// circular fountain. The tile roof and the entrance are beyond 99 m.
static void checkTower(Renderer& r,Compute program){
 auto& city=r.city;
 city.view(-1694.113f,874.558f,2.5344f,.083f);
 r.prepare(true);
 auto scene=r.rays.snapshot();
 auto rays=capture(r,program,city.p.pos());
 const auto* data=(const Vertex*)scene->triangles.contents;
 int canopy=0,wall=0,tile=0,lawn=0;
 for(int j=0;j<H;j++)for(int i=620;i<W;i++){
  auto q=rays[j*W+i];
  if(q.z<0)continue;
  auto v=data+int(q.z);
  int code=uint8_t(v->mat);
  if(code>=reflectedLeaf){++canopy;continue;}
  if(code>=reflectedBark)continue;
  if(code>=surveyPaint){
   const int layer=int(v[0].ao)+((v[1].ao&7)<<8);
   if(layer>=r.stanford.images[code-surveyPaint].arrayLength)fail(@"Bad survey image");
   code=v[2].ao;
   if(code==4&&q.x<75.f)++lawn;
   // This roof has a tiled photograph on a sloping, generic finish.
   // Match its pitch and bearing without depending on an atlas index.
   if(q.x>99.f&&q.x<112.f&&abs(i-717)<21&&v->ny>100&&j>=58&&j<=63)++tile;
  }
  if(abs(i-717)<12&&q.x>99.f&&q.x<124.f&&j>49&&std::abs(int(v->ny))<16)++wall;
 }
 printf("Hoover reflection   %d canopy   %d lawn   %d auditorium   %d roof\n",canopy,lawn,wall,tile);
 if(!scene->onCampus||canopy<90||lawn<80||wall<15||tile<4)fail(@"Missing detail in tower glass");
}
int main(){
 @autoreleasepool{try{
  auto d=MTLCreateSystemDefaultDevice();if(!d)return 2;
  City city(d,@"build/ready");
  Renderer r(d,city);r.setQuality(3);
  auto program=checkProgram(r);
  city.view(36.22f,-10.21f,.114f,.161f);r.prepare(true);
  int matches=0;
  for(float x:{52.1f,67.91f,86.f,67.91f,52.1f,36.22f}){@autoreleasepool{
   city.view(x,-10.21f,.114f,.161f);
   city.load(City::radiusFor(3),3,true);
   r.prepare();
   r.rays.finish();
   auto eye=city.p.pos();
   auto cached=r.rays.snapshot();
   auto hot=capture(r,program,eye);
   if(cached->reused==0)fail(@"Unchanged downtown blocks were discarded");
   r.prepare(true);
   auto fresh=r.rays.snapshot();
   auto cold=capture(r,program,eye);
   if(cached->total!=fresh->total||cached->solid!=fresh->solid||
      memcmp(cached->triangles.contents,fresh->triangles.contents,cached->total*3*sizeof(Vertex)))
    fail(@"A reused block changed the material buffer");
   for(size_t i=0;i<cold.size();++i){
    const float4 delta=cold[i]-hot[i];
    if(fabsf(delta.x)>.001f||fabsf(delta.y)>.0001f)fail(@"Different intersection from a fresh build");
    // Duplicate faces at the exact same depth can tie. Check all
    // three vertices, including material, UV, tint and normal.
    if(delta.z!=0){
     auto v=(const Vertex*)fresh->triangles.contents;
     int a=int(hot[i].z),b=int(cold[i].z);
     if(a<0||b<0||memcmp(v+a,v+b,3*sizeof(Vertex)))fail(@"Different triangle on a reused block");
    }
    ++matches;
   }
  }}
  // A jump interrupts an unfinished update in the old district.
  city.view(55,-10.21f,.114f,.161f);r.prepare();
  city.go(38);r.prepare(true);
  capture(r,program,city.p.pos());
  checkTower(r,program);
  checkHawthorne(r,program);
  printf("%d matched rays, forward, reverse and map jump passed\n",matches);
  return 0;
 }catch(const std::exception& e){fprintf(stderr,"Reflection test failed: %s\n",e.what());return 1;}}
}
