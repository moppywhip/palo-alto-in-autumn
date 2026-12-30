// Build a pedestrian cost raster from the final walkable geometry. Reuse
// it to draw the map, so paths and turns match the world at sidewalk scale.
// Build-time only. No Metal device or connection required.
#include "CampusReader.hh"
#include <fstream>
constexpr int W=CampusRoute::W,H=CampusRoute::H;
constexpr float x0=CampusRoute::x0,z0=CampusRoute::z0,pitch=CampusRoute::pitch;
static void output(NSString* file,const void* src,size_t bytes){
 std::ofstream out(file.fileSystemRepresentation,std::ios::binary|std::ios::trunc);
 if(!out.write((const char*)src,bytes)||!out.flush())fail(@"Cannot write campus plan");
}
static int cartography(NSString* root,NSString* build){
 double begin=seconds();
 __attribute__((objc_precise_lifetime)) NSData* file=mapFile(root,@"campus.bin");
 CampusWalk c;
 loadSurvey(file,c);loadPlants(mapFile(root,@"grove.bin"),c);
 campusParking(root,c);
 const size_t count=W*H;
 vector<uint8_t> walk(count),ink(count);
 vector<int16_t> height(count,-32000);
 // In one visit to each group of 3x3 samples, test the ground against
 // the curbs, risers, piers and tree trunks up to the visitor's head.
 for(int row=0;row<H;row+=3){
  for(int col=0;col<W;col+=3){
   float x=x0+(col+1)*pitch,z=z0+(row+1)*pitch;
   c.nearby(c.feet,float2{x,z},1.37f,-1.f);
   if(c.feet.faces.empty())continue;
   for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
    const int k=(row+j+1)*W+col+i+1;
    float X=x+i*pitch,Z=z+j*pitch;
    int finish=4;float level=c.grade(X,Z,CampusWalk::missing,&finish);
    if(level< -100.f||level>246.f)continue;
    height[k]=int16_t(lroundf(level*100.f));
    uint8_t cost=10;
    switch(finish){
     case 4:case 44:cost=35;break; // Prefer hard surfaces to lawns.
     case 2:case 46:cost=28;break;
     case 25:case 10:cost=38;break;
     default:break;
    }
    ink[k]=finish==4?1:finish==44?2:finish==2?3:finish==46?4:5;
    if(X< -3184||Z< -822||Z>2406)continue;
    if(c.solid(X,Z,level,.503f)){
     // A half-metre planning margin erases rotated doors from the
     // coarse map even when there is ample clearance for a walker.
     // Preserve narrow landings at a higher cost. The final path
     // must still pass CampusRoute::segment on the original faces.
     bool landing=false;
     for(const auto& f:c.feet.faces)if(f.tier&&f.lo.y<=level+.14f&&f.hi.y>level-.14f&&
       simd_all(f.lo.xz<=float2{X,Z}+.128f)&&simd_all(f.hi.xz>=float2{X,Z}-.128f)){
      landing=true;break;
     }
     if(!landing||c.solid(X,Z,level,.325f))continue;
     cost+=8;
    }
    walk[k]=cost;
   }
  }
  if(row%600==0){printf("Scan %d/%d, %.1fs\n",row,H,seconds()-begin);fflush(stdout);}
 }
 // Roofs projected straight down, including the courtyards cut into
 // them. Towers sit on their own footprints instead of large extents.
 for(const auto& block:c.runs){
  if(block.hi.y<=.55f)continue;
  auto view=c.paths[block.tile];
  for(uint32_t a=block.first;a<block.stop;a+=3){
   auto ix=view.triangles+a;
   auto& v=view.vertices[ix[0]];
   if(c.surfaces[(v.mat+64)*256+v.ao].grade)continue;
   auto A=v.pos(),B=view.vertices[ix[1]].pos(),C=view.vertices[ix[2]].pos();
   float2 p=(A.xz-float2{x0,z0})/pitch,s=(B.xz-A.xz)/pitch,t=(C.xz-A.xz)/pitch;
   float area=c.det(s,t);
   if(fabsf(area)<.002f)continue;
   float2 lo=p+simd_min(simd_min(t,s),float2{0,0}),hi=p+simd_max(simd_max(t,s),float2{0,0});
   for(int j=std::max(0,int(ceilf(lo.y)));j<=std::min(H-1,int(floorf(hi.y)));j++){
    for(int i=std::max(0,int(ceilf(lo.x)));i<=std::min(W-1,int(floorf(hi.x)));i++){
     float2 q=float2{float(i),float(j)}-p;
     float u=c.det(q,t)/area,w=c.det(s,q)/area;
     if(u<-.0001f||w<-.0001f||u+w>1.0001f)continue;
     float h=A.y+u*(B.y-A.y)+w*(C.y-A.y);
     int k=j*W+i;
     if(height[k]>-32000&&h>height[k]*.01f+2.26f){
      ink[k]=6;
      if(walk[k]&&walk[k]<16)walk[k]=13;
     }
    }
   }
  }
 }
 for(const auto& t:c.trunks){
  if(t.h<2.96f)continue;
  int x=lroundf((t.origin.x-x0)/pitch),z=lroundf((t.origin.z-z0)/pitch);
  int r=std::clamp(int(t.r*15.f+.55f),2,10);
  for(int i=-r;i<=r;i++)for(int j=-r;j<=r;j++){
   if(i*i+j*j>r*r||unsigned(x+i)>=W||unsigned(z+j)>=H)continue;
   auto& a=ink[(z+j)*W+x+i];
   if(a==1||a==2)a=7;
   else if(a==7)a=8;
  }
 }
 // Wall and cliff edges receive a little breathing room in directions.
 // The player can still walk right up to a door in manual mode.
 size_t open=0;
 for(int k=W;k<W*(H-1);k++)if(walk[k]){
  open++;
  if(!walk[k-1]||!walk[k+1]||!walk[k-W]||!walk[k+W])walk[k]+=6;
  if(std::max({abs(height[k]-height[k-1]),abs(height[k]-height[k+1]),
     abs(height[k]-height[k-W]),abs(height[k]-height[k+W])})>29)walk[k]+=60;
 }
 output(path(root,@"paths.bin"),walk.data(),walk.size());
 output(path(build,@"campus.ink"),ink.data(),ink.size());
 printf("%zu walkable cells in %.1fs\n",open,seconds()-begin);
 return 0;
}
int main(int argc,char**argv){
 @autoreleasepool{try{
  return cartography(argc<2?@"build/ready":[NSString stringWithUTF8String:argv[1]],
                    argc<3?@"build":[NSString stringWithUTF8String:argv[2]]);
 }catch(const std::exception& e){fprintf(stderr,"%s\n",e.what());return 1;}}
}
