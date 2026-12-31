// Reorder an aligned survey for ZIP deflate without changing its size,
// textures, coordinate precision, triangle order or material references.
// The development copy remains directly mappable by the build tools.
#include "SurveyData.hh"
#include <fstream>

int main(int argc,char** argv){
 @autoreleasepool{try{
  if(argc!=3)fail(@"Usage: zipSurvey campus.bin output.bin");
  auto file=[NSString stringWithUTF8String:argv[1]];
  __attribute__((objc_precise_lifetime)) NSData* data=[NSData dataWithContentsOfFile:file
   options:NSDataReadingMappedAlways error:nil];
  if(!data||data.length<8||memcmp(data.bytes,"OVAL0002",8))fail(@"Expected an aligned campus survey");
  CampusData survey(data);
  auto start=static_cast<const uint8_t*>(data.bytes);
  std::ofstream out(argv[2],std::ios::binary|std::ios::trunc);
  auto put=[&](const void* bytes,size_t n){
   if(!out.write(static_cast<const char*>(bytes),n))fail(@"Cannot write campus survey");
  };
  put("OVAL0003",8);
  put(start+8,survey.src.begin-start-8);
  vector<uint8_t> buffer;
  for(uint32_t i=0;i<survey.count;i++){
   auto header=survey.src.begin;
   auto tile=survey.tile();
   put(header,tile.vertices-header);
   buffer.resize(tile.n*sizeof(Vertex)+tile.m*4);
   MeshPlanes::encodeRows<7>(buffer.data(),tile.vertices,tile.n);
   MeshPlanes::encode(buffer.data()+tile.n*sizeof(Vertex),tile.indices,tile.m);
   put(buffer.data(),buffer.size());
  }
  survey.src.finish();
  out.close();
  if(!out)fail(@"Incomplete campus survey");
  printf("Prepared %u Stanford tiles for ZIP\n",survey.count);
  return 0;
 }catch(const std::exception& error){fprintf(stderr,"%s\n",error.what());return 1;}}
}
