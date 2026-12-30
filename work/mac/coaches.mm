// Seat the low floors on the measured grades. Measure at the wheels
// and front overhang on the real curve, including tight platform turns.
#include "CampusReader.hh"
namespace {
struct Profile {
 CampusWalk& city;
 NSString* route;
 int n;
 float length;
 vector<float> h,bank;
 float height(float2 p,int* skin=nullptr){
  if(p.x> -536.f)return .124f;
  return city.grade(p.x,p.y,-1000,skin);
 }
 Profile(CampusWalk& c,NSString* id,NSDictionary* spec):city(c),route(id){
  NSArray* points=spec[@"xyz"];
  n=int(points.count)/3;length=[spec[@"length"] floatValue];
  int blocked=0,gap=0,stone=0,grass=0,last=-40;
  float prior=-1000,delta=0;
  for(int i=0;i<n;i++){
   auto at=[&](int j){return [points[3*i+j] intValue];};
   float2 p=float2{float(at(0)),float(at(1))}*.001f;
   float a=at(2)*.000001f;
   float2 u={cosf(a),sinf(a)},v={-u.y,u.x};
   int skin=2;
   float y=height(p,&skin);
   if(y< -100)gap++;
   if(skin==3)stone++;
   if(skin==4||skin==44)grass++;
   float z0=height(p-v*.974f),z1=height(p+v*.974f);
   float support=(z0+z1)*.5f;
   float rise=prior> -100?support-prior:0;
   prior=support;
   delta=std::max(delta,fabsf(rise));
   if(y>=-100&&support< -100)gap++;
   bool conflict=false;
   for(float t:{-5.66f,-2.89f,0.f,3.24f,5.65f})for(float r:{-1.274f,-.7f,0.f,.7f,1.274f}){
    float2 q=p+u*t+v*r;
    if(q.x>=-539.f)continue;
    int finish=0;
    float level=height(q,&finish);
    if(level< -100||city.solid(q.x,q.y,level,fabsf(r)>1.f?.158f:.351f))conflict=true;
   }
   if(conflict)blocked++;
   bool hazard=conflict||y< -100||fabsf(rise)>.11f||fabsf(z1-z0)>.19f||skin==44||skin==4;
   if(hazard&&i>last+7){
    fprintf(stderr,"%s %d %.2fm %.3f %.3f %.3f %+0.3f bank %.3f %d %s\n",id.UTF8String,i,i*length/n,p.x,p.y,y,rise,z1-z0,skin,conflict?"obstruction":"");
    last=i;
   }
   h.push_back(support);
   bank.push_back((z1-z0)/1.948f);
  }
  printf("%s %d samples over %.1fm peak step %.3fm blocked %d missing %d paving %d grass %d\n",id.UTF8String,n,length,delta,blocked,gap,stone,grass);
  fflush(stdout);
  if(blocked||gap||grass)fail([id stringByAppendingString:@" route leaves the open lane"]);
 }
 NSDictionary* encode(){
  NSMutableArray* profile=[NSMutableArray arrayWithCapacity:n*2];
  for(int i=0;i<n;i++){
   float y=0,b=0,w=0;
   for(int k=-4;k<=4;k++){
    int j=(i+k+n)%n;float a=5-std::abs(k);
    y+=h[j]*a;b+=bank[j]*a;w+=a;
   }
   [profile addObject:@(int(lroundf(1000*y/w)))];
   [profile addObject:@(int(lroundf(10000*std::clamp(b/w,-.087f,.087f))))];
  }
  return @{@"length":@(length),@"profile":profile};
 }
};
}
int main(int argc,char** argv){
 @autoreleasepool{try{
  if(argc!=3)return 2;
  NSString* root=[NSString stringWithUTF8String:argv[1]];
  NSString* file=[NSString stringWithUTF8String:argv[2]];
  __attribute__((objc_precise_lifetime)) NSData* data=mapFile(root,@"campus.bin");
  CampusWalk c;
  loadSurvey(data,c);loadPlants(mapFile(root,@"grove.bin"),c);
  campusParking(root,c);
  NSDictionary* lines=[NSJSONSerialization JSONObjectWithData:[NSData dataWithContentsOfFile:file] options:0 error:nil];
  if(!lines.count)fail(@"Missing route profiles");
  NSMutableDictionary* levels=[NSMutableDictionary dictionary];
  for(NSString* name in lines){
   Profile p(c,name,lines[name]);
   levels[name]=p.encode();
  }
  auto out=[NSJSONSerialization dataWithJSONObject:levels options:NSJSONWritingSortedKeys error:nil];
  if(![out writeToFile:path(root,@"grades.json") atomically:YES])fail(@"Cannot write shuttle grades");
  return 0;
 }catch(const std::exception& e){fprintf(stderr,"Route verification failed: %s\n",e.what());return 1;}}
}
