// Sample the paths of people passing through Stanford against the shipping
// ground and obstructions. All circuits are closed. A visitor can follow a
// single rider for a whole lap, even while other districts are unloaded.
#include "CampusReader.hh"
#include <fstream>
namespace {
struct Loop {
 vector<float2> p;
 vector<float> s;
 float distance=0;
 explicit Loop(const vector<float2>& v):p(v){
  for(size_t i=0;i<p.size();i++){
   s.push_back(distance);
   float d=length(p[i]-p[(i+1)%p.size()]);
   if(d<.007f)fail(@"Repeated vertex on campus circuit");
   distance+=d;
  }
 }
 float2 at(float d)const{
  d-=floorf(d/distance)*distance;
  int i=std::max(0,int(std::upper_bound(s.begin(),s.end(),d)-s.begin())-1);
  int j=i+1<int(p.size())?i+1:0;
  return p[i]+(p[j]-p[i])*((d-s[i])/((j?s[j]:distance)-s[i]));
 }
 // Convolve in metres rather than waypoint number. This preserves straight
 // runs, including the long diagonals, and rounds a bend across many points.
 float2 round(float d,float width)const{
  float2 q=at(d),delta={0,0};
  for(int k=1;k<=14;k++){
   const float h=width*(k/14.f);
   delta+=(at(d+h)+at(d-h)-q*2.f)*float(15-k);
  }
  return q+delta/225.f;
 }
};
int wrap(int i,int m){return (i%m+m)%m;}
struct Track {
 CampusWalk& c;
 NSString* key;
 bool bike;
 int people;
 float speed,offset,pad;
 vector<float2> points;
 float distance=0;
 Track(CampusWalk& c,NSString* name,const Loop& path,NSArray* config,float radius):
   c(c),key(name),people([config[0] intValue]),speed([config[1] floatValue]),offset([config[2] floatValue]){
  bike=speed>3.f;
  pad=bike?.437f:.322f;
  const float direction=people<0?-1.f:1.f;
  people=abs(people);
  if(!people||!std::isfinite(speed)||speed<.9f||speed>8.f)fail(@"Invalid campus pace");
  float arc=radius>0?radius:(bike?7.55f:2.24f);
  int n=int(ceilf(path.distance/.327f));
  for(int j=0;j<n;j++){
   const float d=direction*path.distance*j/n;
   float2 p=path.round(d,arc);
   if(offset){
    float2 e=normalize(path.round(d+.526f,arc)-path.round(d-.526f,arc));
    p+=float2{-e.y,e.x}*(offset*direction);
   }
   points.push_back(p);
  }
  // Lane offsets on a tight inside turn occasionally fold back. Smooth
  // points along the travel direction once more before sampling the feet.
  for(int pass=0;pass<(bike?6:2);pass++){
   auto v=points;
   for(int j=0;j<n;j++)points[j]=v[j]+((v[wrap(j-2,n)]-v[j])+(v[wrap(j+2,n)]-v[j]))*.23f;
  }
 }
 void equalize(){
  Loop curve(points);
  const int n=int(ceilf(curve.distance/(bike?.571f:.441f)));
  distance=curve.distance;
  points.resize(n);
  // Preserve millimetres in plan. The clearance checks below run on the
  // same coordinates fed to the JS actors.
  for(int i=0;i<n;i++)points[i]=__builtin_elementwise_round(curve.at(distance*i/n)*1000.f)/1000.f;
 }
 NSDictionary* check(bool& bad){
  const int n=int(points.size());
  const float step=distance/n;
  NSMutableArray* samples=[NSMutableArray arrayWithCapacity:3*n];
  float old=CampusWalk::missing,first=0,grass=0,road=0,highest=0,bend=0;
  float2 last=points.back(),worst=last;
  int errors=0,lastIssue=-999,messages=0;
  for(int i=0;i<n;i++){
   auto a=points[i],b=points[(i+1)%n];
   float angle=acosf(std::clamp(dot(normalize(a-last),normalize(b-a)),-1.f,1.f));
   if(angle>bend){bend=angle;worst=a;}
   last=a;
   const int divisions=int(ceilf(step/.113f));
   for(int j=0;j<divisions;j++){
    float2 p=a+(b-a)*(float(j)/divisions);
    int skin=-1;
    float y=c.grade(p.x,p.y,old,&skin);
    if(i==0&&j==0)old=first=y;
    float rise=fabsf(old-y);
    bool blocked=y< -100||c.solid(p.x,p.y,y,pad);
    if(blocked||rise>(bike?.165f:.238f)){
     if(i>=lastIssue+8&&messages++<25)
      fprintf(stderr,"%s %+d %.1fm %.3f %.3f %s dh=%.3f\n",key.UTF8String,people,i*step,p.x,p.y,blocked?"blocked":"step",y-old);
     lastIssue=i;
     errors++;bad=true;
    }
    if(!j)[samples addObjectsFromArray:@[@(lroundf(p.x*1000)),@(lroundf(y*1000)),@(lroundf(p.y*1000))]];
    highest=std::max(highest,rise);
    if(skin==4||skin==44)grass+=step/divisions;
    if(skin==2||skin==46)road+=step/divisions;
    old=y;
   }
  }
  if(fabsf(old-first)>.17f||bend>(bike?.407f:.837f)||distance/people<(bike?10:4)){
   fprintf(stderr,"%s %.2f %.2f excess bend %.3f or closing step %.3f\n",key.UTF8String,worst.x,worst.y,bend,first-old);
   bad=true;
  }
  printf("%-18s %3d %4.0fm rise %.3f turn %.3f turf %.0fm road %.0fm errors %d\n",
    key.UTF8String,people,distance,highest,bend,grass,road,errors);
  return @{@"name":key,@"n":@(people),@"speed":@(speed),@"length":@(distance),@"xyz":samples};
 }
};
int bake(NSString* root,NSString* plan){
 __attribute__((objc_precise_lifetime)) NSData* file=mapFile(root,@"campus.bin");
 CampusWalk c;
 loadSurvey(file,c);loadPlants(mapFile(root,@"grove.bin"),c);
 campusParking(root,c);
 NSArray* lines=[NSJSONSerialization JSONObjectWithData:[NSData dataWithContentsOfFile:plan] options:0 error:nil];
 if(!lines.count)fail(@"Empty campus circulation plan");
 bool bad=false;
 int walk=0,ride=0;
 float total=0;
 NSMutableArray* tracks=[NSMutableArray array];
 for(NSDictionary* line in lines)@autoreleasepool{
  vector<float2> path;
  for(NSArray* q in line[@"points"])path.push_back(float2{[q[0] floatValue],[q[1] floatValue]});
  if(path.size()<3)fail(@"Short campus circuit");
  Loop curve(path);
  for(NSArray* row in line[@"lanes"]){
   Track a(c,line[@"name"],curve,row,[line[@"radius"] floatValue]);
   a.equalize();
   [tracks addObject:a.check(bad)];
   (a.bike?ride:walk)+=a.people;total+=a.distance;
  }
 }
 if(bad)fail(@"Campus circulation has an obstruction");
 auto data=[NSJSONSerialization dataWithJSONObject:tracks options:NSJSONWritingSortedKeys error:nil];
 if(!data||![data writeToFile:path(root,@"circulation.json") atomically:YES])fail(@"Cannot write campus circulation");
 printf("%d walking, %d riding over %.2f lane km\n",walk,ride,total*.001);
 return 0;
}
}
int main(int argc,char** argv){
 @autoreleasepool{try{
  if(argc!=3)fail(@"Expected asset path and campus circuit plan");
  return bake([NSString stringWithUTF8String:argv[1]],[NSString stringWithUTF8String:argv[2]]);
 }catch(const std::exception& e){fprintf(stderr,"%s\n",e.what());return 1;}}
}
