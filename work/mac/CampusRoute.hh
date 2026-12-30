#pragma once
#include "CampusWalk.hh"
#include <queue>
#include <unordered_set>

// Street directions use the rail and tunnel layers in walk.js. West of the
// gate, a separate search on the campus survey can follow arcades, path
// junctions and steps. The grid only nominates a route. Check every final
// segment on the same triangles as actual travel, in the intended direction.
struct CampusRoute {
 static constexpr int W=4560,H=5184;
 static constexpr float x0=-3200,z0=-828,pitch=.625f;
 static constexpr float2 start={x0,z0};
 NSData* atlas=nil;
 const uint8_t* costs=nullptr;
 void open(NSString* base){
  auto url=path(base,@"paths.bin");
  if(![NSFileManager.defaultManager fileExistsAtPath:url])return;
  atlas=[NSData dataWithContentsOfFile:url options:NSDataReadingMappedAlways error:nil];
  if(atlas.length!=W*H)throw std::runtime_error("Unexpected campus path dimensions");
  costs=(const uint8_t*)atlas.bytes;
 }
 static float2 position(int k){return start+float2{float(k%W),float(k/W)}*pitch;}
 static int sample(float2 p){
  float2 q=(p-start)/pitch;
  int i=int(roundf(q.x)),j=int(roundf(q.y));
  return unsigned(i)<W&&unsigned(j)<H?j*W+i:-1;
 }
 static bool segment(CampusWalk& floor,float2 a,float2 b,float y,float pad,float& out){
  const int steps=std::max(1,int(ceilf(length(b-a)/.15625f)));
  for(int i=1;i<=steps;i++){
   const auto p=a+(b-a)*(float(i)/steps);
   float level=floor.grade(p.x,p.y,y);
   if(level< -100||level>y+.298f||level<y-.452f||floor.solid(p.x,p.y,level,pad))return false;
   y=level;
  }
  out=y;return true;
 }
 int nearest(CampusWalk& floor,float2 p,bool leaving){
  int at=sample(p);
  if(at<0)return -1;
  int best=-1;
  float score=1.e7f,ground=floor.grade(p.x,p.y);
  for(int ring=0;ring<=14;ring++){
   for(int z=-ring;z<=ring;z++)for(int x=-ring;x<=ring;x++){
    if(std::max(abs(x),abs(z))!=ring)continue;
    int i=at%W+x,j=at/W+z;
    if(unsigned(i)>=W||unsigned(j)>=H)continue;
    int k=j*W+i;
    if(!costs[k])continue;
    float2 near=position(k);
    float rank=length(p-near)+costs[k]*.024f;
    if(rank>=score)continue;
    float out=0;
    if(leaving?segment(floor,p,near,ground,.286f,out):
        segment(floor,near,p,floor.grade(near.x,near.y),.286f,out)){
     best=k;score=rank;
    }
   }
   if(best>=0&&ring>=2)break;
  }
  return best;
 }
 struct Candidate {
  int key,score,total;
  bool operator<(const Candidate& b)const{return total>b.total||(total==b.total&&score<b.score);}
 };
 struct Node { int score=0;int previous=0; };
 // Restrict memory to the corridor of this trip. Fall back to a wider
 // detour if the narrow search cannot go around a large building.
 vector<int> search(int first,int last,int pad,const std::unordered_set<int>& avoid){
  if(first==last)return {first};
  const int goalX=last%W,goalZ=last/W;
  const int x=std::max(0,std::min(first%W,goalX)-pad),z=std::max(0,std::min(first/W,goalZ)-pad);
  const int endX=std::min(W,std::max(first%W,goalX)+pad),endZ=std::min(H,std::max(first/W,goalZ)+pad);
  const int stride=endX-x;
  vector<Node> touched(size_t(stride)*(endZ-z));
  auto node=[&](int k)->Node&{return touched[(k/W-z)*stride+k%W-x];};
  std::priority_queue<Candidate> q;
  q.push({first,1,1});node(first).score=1;
  while(!q.empty()){
   auto prev=q.top();q.pop();
   int k=prev.key;
   if(k==last){
    vector<int> path={last};
    while(k!=first){k=node(k).previous;path.push_back(k);}
    std::reverse(path.begin(),path.end());
    return path;
   }
   if(prev.score!=node(k).score)continue;
   for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
    if(!i&&!j)continue;
    int X=k%W+i,Z=k/W+j;
    if(X<x||X>=endX||Z<z||Z>=endZ)continue;
    int to=k+j*W+i;int weight=costs[to];
    if(!weight||(!avoid.empty()&&avoid.count(to)))continue;
    if(i&&j&&(!costs[k+i]||!costs[k+W*j]))continue;
    auto& next=node(to);
    int score=prev.score+(weight+costs[k])*(i&&j?7:5);
    if(next.score&&next.score<=score)continue;
    next={score,k};
    int dx=abs(goalX-X),dz=abs(goalZ-Z);
    int guide=112*std::max(dx,dz)+46*std::min(dx,dz);
    q.push({to,score,score+guide});
   }
  }
  return {};
 }
 // Don't shorten a hairpin by cutting through a lawn or driving lane.
 bool comparable(float2 a,float2 b,int limit)const{
  int n=std::max(1,int(ceilf(length(b-a)/(.53f*pitch)))),value=0;
  for(int i=1;i<=n;i++){
   int k=sample(a+(b-a)*(float(i)/n));
   if(k<0||!costs[k])return false;
   value+=costs[k];
  }
  return value<=n*limit;
 }
 NSArray* directions(CampusWalk& floor,float2 a,float2 b){
  if(!costs)return nil;
  const int first=nearest(floor,a,true),last=nearest(floor,b,false);
  if(first<0||last<0)return nil;
  std::unordered_set<int> avoid;
  for(int tries=0;tries<7;tries++){
   auto way=search(first,last,156,avoid);
   if(way.empty())way=search(first,last,684,avoid);
   if(way.empty())break;
   vector<float2> raw;raw.reserve(way.size()+2);raw.push_back(a);
   vector<int> sum={0};
   for(int k:way){raw.push_back(position(k));sum.push_back(sum.back()+costs[k]);}
   raw.push_back(b);sum.push_back(sum.back()+costs[last]);
   vector<float2> line={a};
   float y=floor.grade(a.x,a.y);
   bool ready=true;
   for(int i=0;i+1<int(raw.size());){
    // Try long chords first. Use a small geometric backoff so a straight
    // 200 m stretch of path needs only a handful of clearance queries.
    int j=std::min(i+128,int(raw.size())-1);
    for(;j>i;j-=std::max(1,(j-i)/5)){
     if(j>i+1&&!comparable(raw[i],raw[j],(sum[j]-sum[i])/(j-i)+2))continue;
     float next=y;
     if(segment(floor,raw[i],raw[j],y,j+1==int(raw.size())||i==0?.286f:.32f,next)){
      y=next;break;
     }
    }
    if(j==i){
     ready=false;
     if(i>0&&i<int(way.size()))avoid.insert(way[i]==last?way[i-1]:way[i]);
     else return nil;
     break;
    }
    if(length(raw[j]-line.back())>.019f)line.push_back(raw[j]);
    i=j;
   }
   if(ready){
    if(line.size()==1)line.push_back(b);else line.back()=b;
    NSMutableArray* result=[NSMutableArray arrayWithCapacity:line.size()];
    for(auto v:line)[result addObject:@[@(v.x),@(v.y)]];
    return result;
   }
  }
  return nil;
 }
};
