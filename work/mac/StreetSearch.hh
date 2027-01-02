#pragma once
#include <array>
#include <vector>
#include <algorithm>
#include <cmath>
#include <unordered_map>
#include <cstring>
#include <cstdint>

// Ground-level Palo Alto and the lower paths under roads and tracks.
// The frontier ordering, corner clearance and turn penalty match Paths
// in walk.js, including stable tie handling. Return the full sequence
// of cell IDs. The live walker still checks sight lines and passage
// heights before skipping cells and stepping along the footway.
struct StreetSearch{
 using Edges=std::array<int,8>;
 using Bytes=std::vector<uint8_t>;
 int width=0,height=0,count=0;
 Bytes cost,unusual;
 std::vector<int> lower;
 std::unordered_map<int,Edges> overrides;
 // PAW2 packs only the active columns in each band. Measure the
 // heuristic in the original coordinates, even across a change of width.
 struct Band{
  int start,end,left,top,width;
  Edges first,step,last;
 };
 std::vector<Band> bands;
 static Edges steps(int up,int down){
  return {1,-1,down,-up,down+1,down-1,1-up,-up-1};
 }
 const Band& band(int n)const{
  for(const auto& row:bands)if(n<row.end)return row;
  return bands.back();
 }
 const Edges& directions(int n)const{
  const auto& r=band(n);
  return n<r.start+r.width?r.first:n>=r.end-r.width?r.last:r.step;
 }
 struct Position {int x,z;};
 Position position(int n)const{
  const auto& r=band(n);
  int i=n-r.start;
  return {r.left+i%r.width,r.top+i/r.width};
 }
 bool open(const void* src,size_t length){
  static_assert(sizeof(int)==4);
  int h[6];
  if(!src||length<sizeof(h))return false;
  memcpy(h,src,sizeof(h));
  if(h[1]<3||h[2]<3||h[1]>32768||h[2]>32768||h[3]<=0||h[4]<0||h[4]>=h[3]||h[5]<0)return false;
  auto bytes=static_cast<const uint8_t*>(src)+sizeof(h);
  int extra=0;
  size_t header=sizeof(h);
  if(h[0]==0x32574150){
   if(length<header+4)return false;
   memcpy(&extra,bytes,4);bytes+=4;
   if(extra<1||extra>16384)return false;
   header+=4+12*extra;
  }else if(h[0]!=0x31574150)return false;
  if(length!=header+size_t(h[4])*4+size_t(h[5])*36+h[3])return false;
  count=0;width=h[1];height=h[2];
  bands.clear();bands.reserve(1+extra);
  int top=0;
  for(int i=0;i<=extra;i++){
   int dims[3]={0,width,height};
   if(i){memcpy(dims,bytes,sizeof(dims));bytes+=sizeof(dims);}
   auto [left,w,rows]=dims;
   // Amherst is west of the town origin. The column coordinate is
   // signed, and the packed cell IDs and lengths are nonnegative.
   if(left< -32768||w<3||w>32768||left>32768-w||rows<2||rows>32768-top)return false;
   Edges step=steps(w,w);
   Band r={count,count+w*rows,left,top,w,step,step,step};
   if(i){
    auto& prev=bands.back();
    if(std::min(prev.left+prev.width,left+w)-std::max(prev.left,left)<3)return false;
    int stride=prev.left+prev.width-left;
    prev.last=steps(prev.width,stride);
    r.first=steps(stride,w);
   }
   bands.push_back(r);top+=rows;count=r.end;
  }
  if(count!=h[3]-h[4])return false;
  lower.resize(h[4]);
  if(h[4])memcpy(lower.data(),bytes,lower.size()*4);
  bytes+=lower.size()*4;
  for(int a:lower)if(a<0||a>=count)return false;
  overrides.clear();overrides.reserve(h[5]);
  unusual.assign(h[3],0);
  for(int i=0;i<h[5];i++){
   int id;Edges e;
   memcpy(&id,bytes,4);memcpy(e.data(),bytes+4,32);bytes+=36;
   if(id<0||id>=h[3]||unusual[id])return false;
   for(int p:e)if(p<0||p>=h[3])return false;
   overrides[id]=e;unusual[id]=1;
  }
  cost.assign(bytes,bytes+h[3]);
  // Ordinary nodes may index all eight neighbours unconditionally.
  for(size_t i=0;i<bands.size();i++){
   const auto& r=bands[i];
   for(int j=r.start;j<r.end;j+=r.width)if(cost[j]||cost[j+r.width-1])return false;
   auto border=[&](int start,const Band* other){
    for(int k=0;k<r.width;k++){
     if(other&&r.left+k>other->left&&r.left+k<other->left+other->width-1)continue;
     if(cost[start+k])return false;
    }
    return true;
   };
   if(!border(r.start,i?&bands[i-1]:nullptr)||
      !border(r.end-r.width,i+1<bands.size()?&bands[i+1]:nullptr))return false;
  }
  for(int i=count;i<h[3];i++)if(cost[i]&&!unusual[i])return false;
  prices.clear();turn.clear();previous.clear();seen.clear();
  return true;
 }
 struct Visit{int id;float price;};
 std::vector<Visit> heap;
 std::vector<int> prices,previous,seen;
 Bytes turn;
 void push(int id,int value){
  Visit v{id,float(value)};
  size_t i=heap.size();heap.push_back(v);
  while(i){
   size_t j=(i-1)>>1;
   if(heap[j].price<=v.price)break;
   heap[i]=heap[j];i=j;
  }
  heap[i]=v;
 }
 int pop(){
  int id=heap[0].id;Visit v=heap.back();
  heap.pop_back();
  size_t i=0,n=heap.size();
  if(!n)return id;
  for(;;){
   size_t j=i*2+1;
   if(j>=n)break;
   if(j+1<n&&heap[j+1].price<heap[j].price)j++;
   if(heap[j].price>=v.price)break;
   heap[i]=heap[j];i=j;
  }
  heap[i]=v;
  return id;
 }
 int cell(int p)const{return p<count?p:lower[p-count];}
 std::vector<int> route(int start,int goal){
  if(start<0||goal<0||size_t(std::max(start,goal))>=cost.size()||!cost[start]||!cost[goal])return {};
  if(start==goal)return {start};
  if(prices.empty()){
   prices.resize(cost.size());previous.resize(cost.size());turn.resize(cost.size());
  }
  for(int i:seen)prices[i]=0;
  seen.clear();heap.clear();
  auto [x,z]=position(cell(goal));
  seen.push_back(start);prices[start]=1;turn[start]=0;
  push(start,0);
  while(!heap.empty()){
   int n=pop();
   if(n==goal)break;
   int f=prices[n];
   if(f<0)continue;
   prices[n]=-1;
   const Edges* e=unusual[n]?&overrides.at(n):nullptr;
   const auto& step=e?*e:directions(n);
   auto edge=[&](int i){return e?step[i]:n+step[i];};
   for(int i=0;i<8;i++){
    int j=edge(i);
    if(!cost[j]||prices[j]<0)continue;
    if(i>3&&(!cost[edge(i%2)]||!cost[edge(i<6?2:3)]))continue;
    int v=f+cost[j]*(i>3?14:10)+(turn[n]&&turn[n]!=i+1?21:0);
    if(prices[j]&&v>=prices[j])continue;
    if(!prices[j])seen.push_back(j);
    prices[j]=v;previous[j]=n;turn[j]=uint8_t(i+1);
    auto at=position(cell(j));
    int dx=std::abs(at.x-x),dz=std::abs(at.z-z);
    push(j,v+std::max(dx,dz)*114+std::min(dx,dz)*47);
   }
  }
  if(!prices[goal])return {};
  std::vector<int> line;
  for(int n=goal;n!=start;n=previous[n]){
   if(line.size()>seen.size())return {};
   line.push_back(n);
  }
  line.push_back(start);
  std::reverse(line.begin(),line.end());
  return line;
 }
};
