// Bake the light of the actual meshes. Opaque walls block diffuse sky
// and the local lamps, including when the player walks behind the glass.
// This is an offline prepass for the Metal edition. It does not use the
// screen image, so it also works for surfaces visible only in reflections.
#include "Probes.hh"
#include <compression.h>
#include <dispatch/dispatch.h>
#include <simd/simd.h>
#include <algorithm>
#include <array>
#include <cmath>
#include <cstring>
#include <cstdio>
#include <cstdlib>
#include <vector>
#include <unordered_map>
using std::min,std::max,std::vector;
using V=simd_float3;
constexpr int W=ProbeWidth,H=ProbeRows,Y=ProbeHeight,A=ProbeLayer;
constexpr int high=38;
constexpr float grid=ProbeSpacing;
// Bin once in the common world grid. Rounding separately after subtracting
// each region's float origin can put the same triangle or lamp ray on
// opposite sides of a cell boundary in the overlapping margins.
static const V base={ProbeX,ProbeY,ProbeZ};
static simd_int3 firstCell;
static V origin;
static simd_int3 localCell(V worldCell){
 return simd_int(__builtin_elementwise_floor(worldCell))-firstCell;
}
static float sat(float x){return min(1.f,max(0.f,x));}
static int at(int x,int y,int z){return (y*H+z)*W+x;}
static V center(int x,int y,int z){return base+grid*(simd_float(firstCell+simd_int3{x,y,z})+.5f);}
static float seg(V v){return simd_dot(v,v);}
static uint8_t byte(float a){return uint8_t(255.f*sat(a)+.5f);}
static uint8_t encode(float a){return byte(std::sqrt(.25f*max(0.f,a)));}

// One area-weighted emitter per occupied source cell. A lantern may have
// dozens of pieces, and a long strip of lights must stay distributed.
struct Lamp{
 V p={},energy={};
 float area=0;
 int x,y,z,D;
 float limit2;
};
// The western extension has no city geometry north of the Terrace.
// Leave those workers empty instead of allocating a full opacity field.
static vector<float> opacity;
static std::unordered_map<int,Lamp> sources;
struct P{float x,y,z,s,t;};
struct C{uint8_t r,g,b,a;};
struct N{int8_t x,y,z,m;};
static V pos(P v){return {v.x,v.y,v.z};}
static V rgb(C c){return V{float(c.r),float(c.g),float(c.b)}*(1.f/255.f);}
static void deposit(V a,V b,V c,float area,V glow,V normal,float factor,int depth=0){
 V p=(a+b+c)*(1.f/3.f);
 if(depth<15){
  float d=seg(b-a),e=seg(c-b),f=seg(a-c);
  // Subdivide the longest edge until a sliver occupies at most one voxel
  // across. This preserves a mullion without expanding it into a wall.
  if(max(d,max(e,f))>grid*grid*.47f){
   if(e>d&&e>=f){std::swap(a,b);std::swap(b,c);}
   else if(f>d&&f>e){std::swap(a,c);std::swap(b,c);}
   V q=(a+b)*.5f;
   deposit(a,q,c,area*.5f,glow,normal,factor,depth+1);
   deposit(q,b,c,area*.5f,glow,normal,factor,depth+1);
   return;
  }
 }
 if(factor==0)p+=normal*.11f;
 const auto q=localCell((p-base)/grid);
 if(unsigned(q.x)>=W||unsigned(q.z)>=H||unsigned(q.y)>=high)return;
 auto i=at(q.x,q.y,q.z);
 if(factor){
  opacity[i]+=area*factor/(grid*grid);
 }else if(q.y<Y+2){
  auto& l=sources[i];
  l.p+=p*area;l.area+=area;l.energy+=glow*area;
  l.x=q.x;l.y=q.y;l.z=q.z;
 }
}
static void load(){
 uint32_t counts[2];
 vector<P> p;vector<C> c;vector<N> n;vector<uint32_t> ix;
 auto read=[](auto& v,size_t k){
  v.resize(k);
  if(fread(v.data(),sizeof(v[0]),k,stdin)!=k){fprintf(stderr,"Truncated probe input\n");exit(1);}
 };
 while(fread(counts,4,2,stdin)==2){
  auto [vi,ii]=counts;
  read(p,vi);read(c,vi);read(n,vi);read(ix,ii);
  for(size_t i=0;i<ii;i+=3){
   int k=ix[i];int m=static_cast<uint8_t>(n[k].m);
   if(m==145)continue; // Sky transmission through opal glass is evaluated per frame.
   bool lit=m==20||m==22||m==73||m==81;
   if(!lit&&((m>=99&&m<=126)||(m>=21&&m<=35)||(m>=39&&m<=43)||m==45||m==46||m==48||m==49||m==16||(m>=50&&m<=78)))continue;
   if(std::abs(p[k].s)>2048&&p[k].t>2048)continue;
   V a=pos(p[k]),b=pos(p[ix[i+1]]),d=pos(p[ix[i+2]]);
   auto lo=simd_min(a,simd_min(b,d)),hi=simd_max(a,simd_max(b,d));
   if(hi.y<.221f||lo.y>14.99f||hi.x<origin.x||hi.z<origin.z||lo.x>=origin.x+W*grid||lo.z>=origin.z+H*grid)continue;
   float area=.5f*simd_length(simd_cross(b-a,d-a));
   if(area<(lit?.000001f:.00025f)||!std::isfinite(area))continue;
   V normal=V{float(n[k].x),float(n[k].y),float(n[k].z)}/126;
   V pigment=rgb(c[k]),glow={};
   float shade=.86f;
   if(lit){
    float strength=m==20?12.2f:m==22?.467f:m==73?31.f:.252f;
    if(m==81)pigment=V{1.f,.966f,.925f};
    glow=pigment*(pigment*.67f+.33f)*strength;
    shade=0;
   }else if(m==17||m==19)shade=.53f;
   if(opacity.empty())opacity.resize(A*high);
   deposit(a,b,d,area,glow,normal,shade);
  }
 }
 if(ferror(stdin)){fprintf(stderr,"Cannot read geometry\n");exit(1);}
}
static vector<SkyLamp> result;
// Downward transport through five directions per row. The wide stencil
// lets an open shop front admit diffuse sky well past the window display.
static void skylight(){
 result.resize(ProbeCount);
 vector<float> prev(A,1),next(A);
 for(int y=high-1;y>=0;y--){
  const float *o=opacity.data()+y*A;
  const float *p=prev.data();
  float *q=next.data();
  dispatch_apply(H,dispatch_get_global_queue(QOS_CLASS_USER_INITIATED,0),^(size_t z){
   for(int x=0,k=int(z)*W;x<W;x++,k++){
    float light=1;
    if(x>=3&&x<W-3&&z>=3&&z<H-3){
     float axial=p[k-W]+p[k+W]+p[k-1]+p[k+1];
     float tilted=p[k-W-1]+p[k+W+1]+p[k+W-1]+p[k-W+1];
     float side=p[k-W*3]+p[k+W*3]+p[k-3]+p[k+3];
     light=p[k]*.292f+axial*.085f+tilted*.054f+side*.038f;
    }
    float transmission=1-min(.997f,o[k]*.79f);
    q[k]=light*transmission;
    if(y<Y)result[y*A+k].sky=byte(light*(.698f+.302f*transmission));
   }
  });
  std::swap(prev,next);
 }
}
// Collect the radiance of the lamps in linear space. For each source,
// trace to the probe through the low resolution opacity grid. The radius
// varies with power. Scatter and band limiting smooth the falloff.
static void lamps(){
 vector<Lamp> all;
 for(auto& [i,l]:sources){
  if(l.area<=0)continue;
  l.p/=l.area;
  float w=simd_reduce_max(l.energy);
  l.energy*=.583f/(.583f+w);
  float e=simd_reduce_max(l.energy);
  if(e<.0036f)continue;
  float r=min(5.83f,1.075f+6.73f*std::sqrt(e));
  l.limit2=r*r;
  l.D=int(1+r/grid);
  all.push_back(l);
 }
 std::sort(all.begin(),all.end(),[](auto& a,auto& b){return at(a.x,a.y,a.z)<at(b.x,b.y,b.z);});
 std::fprintf(stderr,"%zu emitting cells\n",all.size());
 if(all.empty())return;
 const Lamp* first=all.data();
 const Lamp* last=all.data()+all.size();
 // Each worker needs a full horizontal slice. Reuse it for the next
 // height instead of allocating a separate slice per dispatch task.
 constexpr int workers=4;
 dispatch_apply(workers,dispatch_get_global_queue(QOS_CLASS_USER_INITIATED,0),^(size_t worker){
  vector<V> fluence(A);
  for(int y=int(worker);y<Y;y+=workers){
   if(y>=workers)std::fill(fluence.begin(),fluence.end(),V{});
   for(const Lamp *lamp=first;lamp!=last;lamp++){
    auto& l=*lamp;
    if(std::abs(y-l.y)>l.D)continue;
    const V src=(l.p-base)/grid;
    for(int z=max(0,l.z-l.D);z<=min(H-1,l.z+l.D);z++){
     int begin=max(0,l.x-l.D),end=min(W-1,l.x+l.D);
     for(int x=begin;x<=end;x++){
      V v=center(x,y,z)-l.p;
      float d2=seg(v);
      if(d2>=l.limit2)continue;
      float dist=std::sqrt(d2);
      float fading=1-d2/l.limit2;
      float cosine=sat(-v.y/(dist+.027f));
      float energy=fading*fading*(.617f+.781f*cosine)/(.37f+d2);
      if(energy<.007f)continue;
      int N=int(dist/grid+.6f);
      if(N>1){
       V dv=v/(float(N)*grid);
       V p=src+dv;
       for(int i=1;i<N;i++,p+=dv){
        auto a=localCell(p);
        if(unsigned(a.x)>=W||unsigned(a.y)>=high||unsigned(a.z)>=H)break;
        int index=at(a.x,a.y,a.z);
        float k=opacity[index];
        energy*=1-min(.891f,k*.703f);
        if(energy<.007f)break;
       }
      }
      fluence[z*W+x]+=l.energy*energy;
     }
    }
   }
   auto row=result.data()+y*A;
   for(int i=0;i<A;i++){
    auto v=fluence[i];
    row[i].r=encode(v.x);row[i].g=encode(v.y);row[i].b=encode(v.z);
   }
  }
 });
}
// Encode every page with its own neighbours. In a field of full sun,
// an empty page is represented by just its four-byte table entry.
static int writeField(unsigned region){
 vector<ProbePage> table(PageCount);
 vector<SkyLamp> blocks;
 int skySlot=-1,channel=4,sky=0,lit=0;
 auto allocate=[&](){
  int i=int(blocks.size()/PageCells);
  blocks.resize(blocks.size()+PageCells);
  return i;
 };
 if(!result.empty())for(int z=0;z<ProbeDown;z++)for(int x=0;x<ProbeAcross;x++){
  const int u=ProbeHalo-1+x*ProbeSpan,v=ProbeHalo-1+z*ProbeSpan;
  bool clear=true,lamps=false;
  for(int y=0;y<ProbeHeight;y++)for(int j=0;j<PageSide;j++){
   const auto* row=&result[at(u,y,v+j)];
   for(int i=0;i<PageSide;i++){
    const auto p=row[i];
    lamps|=(p.r|p.g|p.b)!=0;clear&=p.sky==255;
   }
  }
  if(!lamps&&clear)continue;
  auto &page=table[z*ProbeAcross+x];
  if(lamps){
   page.kind=1;page.slot=allocate();lit++;
  }else{
   if(channel==4){skySlot=allocate();channel=0;}
   page.kind=2+channel++;page.slot=skySlot;sky++;
  }
  auto* dst=blocks.data()+page.slot*PageCells;
  for(int y=0;y<ProbeHeight;y++)for(int j=0;j<PageSide;j++){
   const auto* row=&result[at(u,y,v+j)];
   auto* dest=dst+PageSide*(j+y*PageSide);
   if(lamps)std::memcpy(dest,row,PageSide*sizeof(SkyLamp));
   else for(int i=0;i<PageSide;i++)reinterpret_cast<uint8_t*>(dest+i)[page.kind-2]=row[i].sky;
  }
 }
 vector<SkyLamp>().swap(result);
 RegionHeader hdr;
 hdr.region=region;
 hdr.count=uint32_t(blocks.size()/PageCells);
 hdr.encoding=1;
 transformLighting<true>(blocks.data(),hdr.count,table.data());
 const size_t bytes=blocks.size()*sizeof(SkyLamp);
 vector<uint8_t> tmp(bytes+65536);
 size_t len=bytes?compression_encode_buffer(tmp.data(),tmp.size(),(const uint8_t*)blocks.data(),bytes,nullptr,COMPRESSION_LZFSE):0;
 if((bytes&&!len)||fwrite(&hdr,sizeof(hdr),1,stdout)!=1||
    fwrite(table.data(),sizeof(ProbePage),PageCount,stdout)!=PageCount||
    (len&&fwrite(tmp.data(),1,len,stdout)!=len)){fprintf(stderr,"Cannot write light field\n");return 1;}
 std::fprintf(stderr,"Region %d, %d lit, %d sky, %u pages, %.2f MB\n",region,lit,sky,hdr.count,len*.000001);
 return 0;
}
int main(int argc,char** argv){
 if(argc==1){
  std::printf("%d %d %d %d %.6f %.6f %.6f %d\n",ProbeColumns,ProbeTownBands,W-2*ProbeHalo,H-2*ProbeHalo,ProbeSpacing,ProbeX,ProbeZ,ProbeBands);
  return 0;
 }
 unsigned region=unsigned(std::atoi(argv[1]));
 if(region>=ProbeColumns*ProbeBands)return 1;
 firstCell=simd_int3{int(region%ProbeColumns)*ProbeAcross*ProbeSpan-ProbeHalo,0,
                    int(region/ProbeColumns)*ProbeDown*ProbeSpan-ProbeHalo};
 origin=base+grid*simd_float(firstCell);
 load();
 if(!opacity.empty()){skylight();lamps();}
 vector<float>().swap(opacity);
 return writeField(region);
}
