// Compare two generations of the offline light bake (one directory per
// argument). With one directory, check the reversible transform alone.
// clang++ -std=c++20 -O3 -lcompression test/probes.cpp -o build/probes
#include "../mac/Probes.hh"
#include <compression.h>
#include <chrono>
#include <fstream>
#include <iostream>
#include <string>
#include <stdexcept>
struct Volume{
 RegionHeader header;
 std::array<ProbePage,PageCount> table;
 std::vector<SkyLamp> values;
 size_t stored;
 Volume(const std::string& folder,unsigned id){
  auto name=folder+"/field"+std::to_string(id)+".lzfse";
  std::ifstream file(name,std::ios::binary|std::ios::ate);
  if(!file)throw std::runtime_error("Cannot read "+name);
  stored=file.tellg();file.seekg(0);
  if(!file.read((char*)&header,sizeof(header))||!header.valid(id)||
     !file.read((char*)table.data(),sizeof(table)))throw std::runtime_error("Bad header");
  for(auto page:table)if(page.kind&&
    (page.kind>5||page.slot>=header.count))throw std::runtime_error("Invalid page");
  if(!header.count)return;
  std::vector<uint8_t> packed(stored-size_t(file.tellg()));
  file.read((char*)packed.data(),packed.size());values.resize(header.count*PageCells);
  const size_t bytes=values.size()*sizeof(SkyLamp);
  if(!file||compression_decode_buffer((uint8_t*)values.data(),bytes,packed.data(),packed.size(),
     nullptr,COMPRESSION_LZFSE)!=bytes)throw std::runtime_error("Cannot decode "+name);
  if(header.encoding)transformLighting<false>(values.data(),header.count,table.data());
 }
};
static unsigned bands(const std::string& folder){
 std::ifstream file(folder+"/light-bands.txt");
 if(!file)return ProbeTownBands;
 unsigned count;
 if(!(file>>count)||(count!=ProbeTownBands&&count!=ProbeBands))throw std::runtime_error("Invalid illumination band count");
 return count;
}
int main(int argc,char** argv)try{
 const char* dir=argc>1?argv[1]:"build/ready";
 const auto rows=bands(dir);
 if(argc>2&&rows!=bands(argv[2]))throw std::runtime_error("Different illumination extents");
 size_t total=0,oldSize=0,newSize=0;
 using Clock=std::chrono::steady_clock;
 double elapsed=0;
 for(unsigned i=0;i<ProbeColumns*rows;i++){
  Volume v(dir,i);
  auto fields=v.values;
  size_t bytes=fields.size()*sizeof(SkyLamp);
  transformLighting<true>(fields.data(),v.header.count,v.table.data());
  auto t=Clock::now();
  transformLighting<false>(fields.data(),v.header.count,v.table.data());
  elapsed+=std::chrono::duration<double>(Clock::now()-t).count();
  if(bytes&&std::memcmp(v.values.data(),fields.data(),bytes))throw std::runtime_error("Probe round trip mismatch");
  total+=fields.size();oldSize+=v.stored;
  if(argc>2){
   Volume other(argv[2],i);
   if(v.header.count!=other.header.count||std::memcmp(v.table.data(),other.table.data(),sizeof(v.table))||
      (bytes&&std::memcmp(v.values.data(),other.values.data(),bytes)))
    throw std::runtime_error("Bakes differ at region "+std::to_string(i));
   newSize+=other.stored;
  }
 }
 RegionHeader unsupported;unsupported.encoding=2;
 if(unsupported.valid(0))throw std::runtime_error("Accepted unsupported lighting");
 std::cout<<total<<" RGBA probes, round trips verified, inverse transform "<<elapsed*1000<<" ms. "<<oldSize<<" bytes";
 if(argc>2)std::cout<<" -> "<<newSize<<" bytes, identical page tables and values";
 std::cout<<"\n";return 0;
}catch(const std::exception& e){std::cerr<<e.what()<<"\n";return 1;}
