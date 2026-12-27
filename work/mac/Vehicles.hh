#pragma once
// PA01 stores each of the three independently simplified meshes with
// millimetre fractions, object-space normals, paint and axle membership.
// Only the instance transform and suspension change during play.
struct CarPoint {
 int16_t position[3];
 int8_t normal[3],shader;
 uint8_t rgb[3],ao,axle,pad;
};
struct CarInfo {uint32_t magic,key;float x[4];};
static_assert(sizeof(CarPoint)==16&&sizeof(CarInfo)==24);

static Geom vehicleMesh(id<MTLDevice> dev,NSData* data,int key,int lod,Geom trim){
 const uint8_t* bytes=(const uint8_t*)data.bytes;
 size_t remaining=data.length;
 auto take=[&](size_t length){
  if(length>remaining)throw std::runtime_error("Incomplete vehicle mesh.");
  auto ptr=bytes;bytes+=length;remaining-=length;return ptr;
 };
 CarInfo info;
 memcpy(&info,take(sizeof(info)),sizeof(info));
 if(info.magic!=0x31304150u||info.key!=key)throw std::runtime_error("Wrong vehicle mesh.");
 // Consecutive 16-bit index arrays can leave the next header unaligned.
 uint32_t n=0,m=0;const CarPoint* points=nullptr;const uint16_t* triangles=nullptr;
 for(int i=0;i<=lod;i++){
  memcpy(&n,take(4),4);memcpy(&m,take(4),4);
  if(!n||n>=65536||!m||m%3||m>300000)throw std::runtime_error("Invalid vehicle counts.");
  points=(const CarPoint*)take(sizeof(CarPoint)*n);
  triangles=(const uint16_t*)take(sizeof(uint16_t)*m);
 }
 auto car=make_shared<Mesh>();
 car->num=n+trim->num;
 car->v=[dev newBufferWithLength:car->num*sizeof(Vertex) options:MTLResourceStorageModeShared];
 car->i=[dev newBufferWithLength:(m+trim->count)*sizeof(uint32_t) options:MTLResourceStorageModeShared];
 if(!car->v||!car->i)throw std::runtime_error("Vehicle allocation failed.");
 auto v=car->verts();
 float outer=0,inner=2;
 float3 lo={1e6f,1e6f,1e6f},hi=-lo;
 for(unsigned j=0;j<n;j++){
  const auto& q=points[j];
  float u=q.shader==78?-2.f:0.f,w=q.shader==60||q.shader==61?float(key):0.f;
  if(q.axle==1||q.axle==2){
   u=64.f+info.x[2*q.axle-2];
   w=info.x[2*q.axle-1];
   if(q.position[1]<450){
    float edge=std::abs(q.position[2])*.0001f;
    outer=std::max(outer,edge);inner=std::min(inner,edge);
   }
  }
  v[j]={q.position[0]*.0001f,q.position[1]*.0001f,q.position[2]*.0001f,u,w,
        q.rgb[0],q.rgb[1],q.rgb[2],q.ao,q.normal[0],q.normal[1],q.normal[2],q.shader};
  lo=simd_min(lo,v[j].pos());hi=simd_max(hi,v[j].pos());
 }
 auto out=car->index();
 car->hubs={info.x[0],info.x[2],.5f*(inner+outer),hi.x-lo.x};
 if(trim->num)memcpy(v+n,trim->verts(),trim->num*sizeof(Vertex));
 for(unsigned j=0;j<trim->count;j++)out[j]=n+trim->index()[j];
 unsigned head=trim->count,tail=head+m;
 for(unsigned j=0;j<m;j+=3){
  auto q=triangles+j;
  if(q[0]>=n||q[1]>=n||q[2]>=n)throw std::runtime_error("Vehicle index outside mesh.");
  bool glass=v[q[0]].mat==78;
  if(glass)tail-=3;
  auto dst=out+(glass?tail:head);
  for(int k=0;k<3;k++)dst[k]=q[k];
  if(!glass)head+=3;
 }
 car->count=head;car->panes=m+trim->count-head;
 car->center=(hi+lo)*.5f;car->radius=length(hi-lo)*.5f;
 return car;
}
