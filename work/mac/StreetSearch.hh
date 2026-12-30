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
 Edges step{};
 bool open(const void* src,size_t length){
  static_assert(sizeof(int)==4);
  int h[6];
  if(!src||length<sizeof(h))return false;
  memcpy(h,src,sizeof(h));
  if(h[0]!=0x31574150||h[1]<3||h[2]<3||h[1]>32768||h[2]>32768||h[3]<=0||h[4]<0||h[5]<0)return false;
  if(h[1]*h[2]!=h[3]-h[4]||length!=sizeof(h)+size_t(h[4])*4+size_t(h[5])*36+h[3])return false;
  count=h[1]*h[2];width=h[1];height=h[2];
  step={1,-1,width,-width,width+1,width-1,1-width,-width-1};
  auto bytes=static_cast<const uint8_t*>(src)+sizeof(h);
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
  for(int i=0;i<width;i++)if(cost[i]||cost[count-i-1])return false;
  for(int i=0;i<count;i+=width)if(cost[i]||cost[i+width-1])return false;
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
  int x=cell(goal)%width,z=cell(goal)/width;
  seen.push_back(start);prices[start]=1;turn[start]=0;
  push(start,0);
  while(!heap.empty()){
   int n=pop();
   if(n==goal)break;
   int f=prices[n];
   if(f<0)continue;
   prices[n]=-1;
   const Edges* e=unusual[n]?&overrides.at(n):nullptr;
   auto edge=[&](int i){return e?(*e)[i]:n+step[i];};
   for(int i=0;i<8;i++){
    int j=edge(i);
    if(!cost[j]||prices[j]<0)continue;
    if(i>3&&(!cost[edge(i%2)]||!cost[edge(i<6?2:3)]))continue;
    int v=f+cost[j]*(i>3?14:10)+(turn[n]&&turn[n]!=i+1?21:0);
    if(prices[j]&&v>=prices[j])continue;
    if(!prices[j])seen.push_back(j);
    prices[j]=v;previous[j]=n;turn[j]=uint8_t(i+1);
    int at=cell(j),dx=std::abs(at%width-x),dz=std::abs(at/width-z);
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
