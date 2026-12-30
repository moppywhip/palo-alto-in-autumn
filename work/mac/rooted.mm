// Match plant roots to the final connected world, including lower
// courtyards and raised planter beds. This runs once during the Mac
// build, before indexing the vegetation for the map and walking routes.
#include "CampusReader.hh"
namespace {
struct Stem{
 float low=0,thickness=0,height=0;
 bool woody=false;
 void read(Stanford::Reader& src){
  height=src.read<float>();src.read<float>();
  float trunk=1.e5f,leaf=1.e5f;
  for(int level=0;level<2;level++){
   auto n=src.read<uint32_t>(),m=src.read<uint32_t>();
   auto v=(const Vertex*)src.take(n*sizeof(Vertex));
   auto ix=(const uint16_t*)src.take(m*sizeof(uint16_t));
   if(level==0){
    thickness=Grove::section(v,ix,m,height);
    for(uint32_t i=0;i<n;i++){
     float& a=v[i].mat&8?leaf:trunk;
     a=std::min(a,v[i].y);
    }
   }
  }
  woody=trunk<1.e4f;
  low=woody?trunk:leaf;
  if(fabsf(low)>100.f)fail(@"Missing base of plant");
 }
};
// A plant can be inside the wall of a box or just above its soil.
// Check all nearly level tops underneath it, including floors which
// would be too high for a single step up from the local terrain.
float support(CampusWalk& w,float3 p){
 w.nearby(p.x,p.z);
 float high=CampusWalk::missing,soil=high;
 float above=1.e5f;
 for(auto& f:w.feet.faces){
  if(simd_any(p.xz<f.lo.xz)||simd_any(p.xz>f.hi.xz))continue;
  auto a=f.b-f.a,b=f.c-f.a;
  auto n=cross(a,b);
  if(fabsf(n.y)<1.e-6f||dot(n,n)>(f.type?4.f:1.37f)*n.y*n.y)continue;
  auto d=p.xz-f.a.xz;
  float u=CampusWalk::det(b.xz,d)/n.y,v=CampusWalk::det(d,a.xz)/n.y;
  if(u<-.00001f||v<-.00001f||u+v>1.00001f)continue;
  float h=f.a.y+u*a.y+v*b.y;
  if(h<=p.y+.19f)high=std::max(high,h);
  else if(f.type)above=std::min(above,h);
  if(f.type==1)soil=std::max(soil,h);
 }
 // A crown may grow up through a raised planter. In that case
 // roots already buried below the surface need no adjustment.
 if(high==CampusWalk::missing&&above<1.e4f)return above;
 return std::max(soil,high);
}
int adjust(NSString* world,NSString* nursery,bool check){
 __attribute__((objc_precise_lifetime)) NSData* data=mapFile(world,@"campus.bin");
 CampusWalk w;loadSurvey(data,w);
 NSMutableData* plants=[mapFile(nursery,@"grove.bin") mutableCopy];
 unsigned char* start=(unsigned char*)plants.mutableBytes;
 Stanford::Reader src={start,start+plants.length};
 if(memcmp(src.take(8),"GROVE001",8))fail(@"Missing vegetation inventory");
 auto kinds=src.read<uint32_t>(),count=src.read<uint32_t>();
 src.take(src.read<uint32_t>());
 vector<Stem> stems(kinds);
 for(auto& s:stems)s.read(src);
 int trees=0,shrubs=0,unsupported=0;
 for(size_t j=0;j<count;j++){
  size_t offset=src.begin-start;
  auto plant=src.read<Grove::Plant>();
  const Stem& s=stems.at(size_t(plant.form.w));
  float3 p=plant.root.xyz;
  float h=plant.root.w*s.height;
  float r=length(plant.form.xy)*s.thickness;
  bool tree=r>.029f&&h>3.28f;
  float y=support(w,p);
  if(y<CampusWalk::missing+1.f){
   if(check&&tree&&unsupported<16)printf("Uncovered stem %.3f %.3f, y %.2f, h %.2f\n",p.x,p.z,p.y,h);
   unsupported+=tree;
   continue;
  }
  // A solid trunk extends below its surveyed origin. Keep some of
  // that overlap on slopes, without sinking the crown unnecessarily.
  float under=s.low*plant.root.w;
  // Use a small overlap even for a wide hedge clipped flush at
  // the base. Never move an existing plant below a second storey.
  float embed=tree?std::clamp(std::min(.4f*r,-under),.026f,.117f):.015f;
  if(p.y+under<=y+(tree?-.018f:.002f))continue;
  float next=y-embed-std::max(under,-embed);
  if(next>=p.y-.001f)continue;
  if(tree)trees++;else shrubs++;
  plant.root.y=next;
  memcpy(start+offset,&plant,sizeof(plant));
 }
 if(src.begin!=src.end)fail(@"Bad vegetation inventory");
 printf("Plant bases checked %u, adjusted trees %d, smaller plants %d, uncovered stems %d\n",count,trees,shrubs,unsupported);
 if(check)return trees+shrubs>0?2:0;
 NSError* error=nil;
 if(![plants writeToFile:path(world,@"grove.bin") options:NSDataWritingAtomic error:&error])fail(error.localizedDescription);
 return 0;
}
}
int main(int argc,char** argv){
 @autoreleasepool{try{
  NSString* root=argc>1?[NSString stringWithUTF8String:argv[1]]:@"build/ready";
  bool check=argc<=2;
  return adjust(root,check?root:[NSString stringWithUTF8String:argv[2]],check);
 }catch(const std::exception& e){fprintf(stderr,"%s\n",e.what());return 1;}}
}
