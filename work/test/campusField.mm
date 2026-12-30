// Check the moving soil map without a window or a GPU. Compare the same
// world points before and after moving the camera to a new metre cell.
#include "../mac/CampusReader.hh"
#include "../mac/CampusLitter.hh"
struct Trial {
 using Soil=CampusField;
 Soil soil;
 int moved=0,open=0,lawn=0,dry=0,stone=0;
 void require(bool ok,const char* why)const{if(!ok)throw std::runtime_error(why);}
 void slope(){
  float2 origin={-801,221};
  soil.x0=-801;soil.z0=221;
  const auto corner=[&](float x,float z){
   float y=-1.365f+.054f*x-.163f*z;
   return float3{origin.x+x,y,origin.y+z};
  };
  const auto a=corner(0,0),b=corner(2,0),c=corner(0,2),d=corner(2,2);
  for(int reverse=0;reverse<2;reverse++){
   soil.cover.assign(Soil::size*Soil::size,0);
   auto pave=[&]{
    soil.triangle(a,b,c,Soil::path);
   };
   if(reverse)pave();
   soil.triangle(a,b,d,Soil::lawn);
   soil.triangle(a,d,c,Soil::lawn);
   if(!reverse)pave();
   for(int y=0;y<32;y++)for(int x=0;x<32;x++){
    auto word=soil.cover[y*Soil::size+x];
    if(x+y<31)require(Soil::kind(word)==Soil::path,"Blades on pavement");
    if(x+y>=32)require(Soil::kind(word)==Soil::lawn,"Unplanted turf");
    float h=corner((x+.5f)/16.f,(y+.5f)/16.f).y;
    require(fabsf(h-Soil::height(word))<.0003f,"Grass above or below slope");
    require(length(Soil::tilt(word)-float2{.054f,-.163f})<.021f,"Slope encoding");
   }
  }
 }
 void compare(CampusWalk& world,int x,int z){
  soil.rebuild(&world,x,z);require(soil.live,"No campus under sample");
  auto first=soil.cover;
  soil.rebuild(&world,x-3,z+2);
  for(int j=32;j<Soil::size;j++){
   for(int i=0;i<Soil::size-48;i++){
    auto q=first[j*Soil::size+i],r=soil.cover[(j-32)*Soil::size+i+48];
    auto a=Soil::kind(q),b=Soil::kind(r);
    if(!a)continue;
    if(a!=b||fabsf(Soil::height(q)-Soil::height(r))>.0011f)moved++;
    open++;
    if(a==Soil::lawn)lawn++;
    if(a==Soil::rough)dry++;
    if(a>=Soil::path)stone++;
   }
  }
 }
 void leaves(CampusWalk& world,int x,int z,int dx=6,int dz=12){
  CampusLitter::Patch first,second;
  const float2 corner={float(x),float(z)};
  soil.rebuild(&world,x-14,z-14);
  first.scatter(soil,corner);
  soil.rebuild(&world,x-dx,z-dz);
  second.scatter(soil,corner);
  require(first.v.size()==second.v.size(),"Leaves change with field origin");
  require(first.ix==second.ix,"Leaf index instability");
  require(first.v.size()%9==0&&first.ix.size()==first.v.size()/9*24,"Broken leaf mesh");
  for(int i=0;i<first.v.size();i++){
   auto& a=first.v[i];auto& b=second.v[i];
   require(a.u==b.u&&a.v==b.v&&a.mat==b.mat&&length(a.pos()-b.pos())<.0011f,"Leaf moved with camera");
   if(i%9==4){
    auto word=soil.sample(a.pos().xz);
    auto gap=a.y-soil.surface(word,a.pos().xz);
    require(gap>.002f&&gap<.022f,"Floating leaf");
   }
  }
  checks++;
  count+=first.v.size()/9;
 }
 size_t count=0,checks=0;
 void run(CampusWalk& world){
  slope();
  constexpr int2 sites[]={{-810,163},{-804,220},{-552,692},{-1927,651},{-1566,538},{-807,806},{-2076,913}};
  for(auto p:sites)
   compare(world,p.x,p.y);
  leaves(world,-536,700);
  leaves(world,-792,224);
  leaves(world,-780,230);
  leaves(world,-1772,616);
  leaves(world,-1988,712);
  leaves(world,-1632,560);
  require(count>24,"Missing autumn leaves");
  // A patch first created right against the active boundary must
  // match one made in the middle of the window on the return trip.
  for(auto p:sites)for(int x=0;x<32;x+=4)for(int z=0;z<32;z+=4)
   leaves(world,(p.x/4)*4+x,(p.y/4)*4+z,x<16?0:28,z<16?0:28);
  printf("Revisited %zu tiles, %zu leaves\n",checks,count);
  soil.rebuild(&world,-807,806);
  int k=13*16*Soil::size+14*16;
  require(Soil::kind(soil.cover[k])>=Soil::path,"Grass covering midfield paint");
  require(open>1000000&&dry>11000&&lawn>11000&&stone>11000,"Insufficient coverage");
  printf("Overlap %d samples, %d changed, %d lawn, %d under trees, %d protected\n",open,moved,lawn,dry,stone);
  require(moved*30000<open,"Soil moves as the camera passes");
  vector<double> times;
  auto t=seconds();
  for(int j=0;j<425;j++){
   double t0=seconds();
   int x=-539-j*3,z=int(46.81-.423*(x+470.195))-26;
   soil.rebuild(&world,x,z);
   times.push_back((seconds()-t0)*1e3);
  }
  std::sort(times.begin(),times.end());
  printf("Palm Drive %zu refreshes in %.2fms, median %.3f ms p95 %.3f ms max %.3f ms\n",
      times.size(),(seconds()-t)*1000,times[times.size()/2],times[times.size()*95/100],times.back());
 }
};
int main(int argc,char** argv){
 @autoreleasepool{try{
  NSString* base=argc>1?[NSString stringWithUTF8String:argv[1]]:@"build/ready";
  __attribute__((objc_precise_lifetime)) NSData* map=mapFile(base,@"campus.bin");
  CampusWalk world;loadSurvey(map,world);
  loadPlants(mapFile(base,@"grove.bin"),world);
  Trial test;test.run(world);
  return 0;
 }catch(const std::exception& e){fprintf(stderr,"%s\n",e.what());return 1;}}
}
