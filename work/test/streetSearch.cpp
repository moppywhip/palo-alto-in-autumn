// Feed the exact compiled grid and reference paths from streetSearch.js.
#include "../mac/StreetSearch.hh"
#include <cstdio>
#include <stdexcept>
int main(){
 int n=0,length=0;
 auto read=[](void* dst,size_t bytes){
  if(std::fread(dst,1,bytes,stdin)!=bytes)throw std::runtime_error("test input truncated");
 };
 read(&length,4);
 std::vector<unsigned char> bytes(length);
 read(bytes.data(),bytes.size());
 StreetSearch street;
 if(street.open(bytes.data(),length-1)||!street.open(bytes.data(),length))return 2;
 if(!street.route(-1,0).empty()||!street.route(0,int(street.cost.size())).empty())return 3;
 for(size_t i=0;i<street.cost.size();i++){
  if(street.cost[i]<=100)continue;
  // High penalties keep riders on the signed footways through the
  // two grade crossings. They must never leak into an ordinary street.
  auto [col,row]=street.position(street.cell(int(i)));
  const double x=-1187+.75*col,z=-863+.75*row;
  const double dx=x+194.236,dz=z+600.36-dx*20.46/19.08;
  const bool paloAlto=std::abs(dx)<=22&&std::abs(dz)<=19;
  const bool churchill=street.bands.size()>1&&x>=-211.089&&x<=-183.089&&z>=1393.578&&z<=1413.873;
  if(street.cost[i]!=135||(!paloAlto&&!churchill)){
   std::fprintf(stderr,"Unexpected street weight %d at (%.2f, %.2f)\n",street.cost[i],x,z);
   return 4;
  }
 }
 if(street.bands.size()>1){
  // A malformed width or an open edge would let an ordinary route
  // step out of bounds when crossing to a narrower band.
  StreetSearch invalid;
  const int zero=0;
  std::vector<unsigned char> copy=bytes;
  std::memcpy(copy.data()+8*sizeof(int),&zero,sizeof(int));
  if(invalid.open(copy.data(),copy.size()))return 6;
  // Western offsets are signed. The original scale limits still apply.
  const int tooFarWest=-32769;
  copy=bytes;
  std::memcpy(copy.data()+7*sizeof(int),&tooFarWest,sizeof(int));
  if(invalid.open(copy.data(),copy.size()))return 8;
  // Exercise a blocked interior edge on the wider side of the join.
  auto& a=street.bands[0];auto& b=street.bands[1];
  int edge=b.width>a.width ? b.start+a.width : a.end-a.width+1;
  bytes[bytes.size()-street.cost.size()+edge]=10;
  if(invalid.open(bytes.data(),bytes.size()))return 7;
 }
 while(std::fread(&length,4,1,stdin)==1){
  std::vector<int> path(length);
  read(path.data(),length*4);
  auto found=street.route(path.front(),path.back());
  if(path!=found){
   std::fprintf(stderr,"Path %d, expected %d cells, got %zu cells\n",n,length,found.size());
   return 1;
  }
  n++;
 }
 return n>0?0:5;
}
