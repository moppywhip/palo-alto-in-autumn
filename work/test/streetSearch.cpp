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
 if(std::any_of(street.cost.begin(),street.cost.end(),[](int c){return c>100;}))return 4;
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
