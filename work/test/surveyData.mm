// Exercise the little-endian survey formats without a display, an atlas or
// a campus download. Each synthetic file contains just one triangle.
#include "../mac/CampusReader.hh"

namespace {
struct File {
 vector<uint8_t> data;
 void bytes(const void* src,size_t size){
  auto p=static_cast<const uint8_t*>(src);
  data.insert(data.end(),p,p+size);
 }
 template<class T>void add(const T& v){bytes(&v,sizeof(v));}
 NSData* blob()const{return [NSData dataWithBytes:data.data() length:data.size()];}
};
static void check(bool ok,const char* msg){if(!ok)throw std::runtime_error(msg);}
template<typename F>static void reject(F test){
 try{test();}catch(const std::runtime_error&){return;}
 throw std::runtime_error("Invalid survey accepted");
}
static array<Vertex,3> triangle(int mat){
 array<Vertex,3> vertices={};
 vertices[1].z=1;vertices[2].x=1;
 for(auto& v:vertices){v.ny=126;v.mat=mat;}
 return vertices;
}
File campus(bool aligned,int picture,int mat=-64,uint32_t finalIndex=2){
 File f;
 f.bytes(aligned?"OVAL0002":"OVAL0001",8);
 f.add(array<uint32_t,7>{1,45,1,1,0,0,0});
 f.add(CampusWalk::Surface{0,-1,4});
 f.add(uint32_t(picture));
 f.bytes("photo",picture);
 if(aligned)while(f.data.size()%4)f.add(uint8_t(0));
 f.add(array<uint32_t,3>{32,3,3});
 f.add(array<float,6>{0,0,0,1,0,1});
 f.add(triangle(mat));
 f.add(array<uint32_t,3>{0,1,finalIndex});
 return f;
}
File planar(int picture,uint32_t end=2){
 File f=campus(true,picture);
 f.data[7]='3';
 auto start=f.data.size()-3*(sizeof(Vertex)+4);
 auto row=triangle(-64);
 auto out=f.data.data()+start;
 MeshPlanes::encodeRows<7>(out,reinterpret_cast<const uint8_t*>(row.data()),3);
 uint32_t index[]={0,1,end};
 MeshPlanes::encode(out+sizeof(row),index,3);
 return f;
}
void checkPlanes(){
 // Include wrap-around deltas, subnormals, signed zero and an index
 // jump across the sign bit. No floating-point conversions are allowed.
 array<uint32_t,10> words={0,1,2,0xffffffff,0x80000000,0x7f800000,0xff800001,0x7fc01234,1,0};
 array<uint8_t,sizeof(words)> buf;
 array<uint32_t,10> restored;
 MeshPlanes::encode(buf.data(),words.data(),words.size());
 MeshPlanes::decode(restored.data(),buf.data(),words.size());
 check(restored==words,"Vertex predictors changed a bit");
 MeshPlanes::encodeRows<5,MeshPlanes::Mode::Bytes>(buf.data(),reinterpret_cast<const uint8_t*>(words.data()),2);
 MeshPlanes::decodeRows<5,MeshPlanes::Mode::Bytes>(restored.data(),buf.data(),2);
 check(restored==words,"Packed channels changed a bit");
}
void floor(File f){
 CampusWalk walk;
 @autoreleasepool{loadSurvey(f.blob(),walk);}
 check(walk.paths.size()==1,"Missing tile");
 auto p=walk.paths[0];
 check(uintptr_t(p.vertices)%alignof(Vertex)==0,"Unaligned vertex");
 check(uintptr_t(p.triangles)%alignof(uint32_t)==0,"Unaligned index");
 check(p.vertices[p.triangles[2]].x==1.f,"Lost retained floor");
}
File grove(int model=0,int bank=0){
 File f;
 f.bytes("GROVE001",8);
 f.add(array<uint32_t,3>{1,1,24});
 f.add(array<uint32_t,6>{1,1,1,1,1,1});
 f.add(array<float,2>{6,3});
 for(int i=0;i<2;i++){
  f.add(array<uint32_t,2>{3,6});
  f.add(triangle(bank));
  f.add(array<uint16_t,6>{0,1,2,2,1,0});
 }
 f.add(PlantData::Plant{{0,0,0,1},{1,0,1,float(model)}});
 return f;
}
void plants(File f){
 CampusWalk walk;
 loadPlants(f.blob(),walk);
}
}
int main(){@autoreleasepool{try{
 checkPlanes();
 for(int n=1;n<=4;n++)floor(planar(n));
 reject([]{floor(planar(2,3));});
 auto encoded=planar(4);
 encoded.data.pop_back();
 reject([&]{floor(encoded);});
 for(bool v2:{false,true})for(int length=1;length<=4;length++)floor(campus(v2,length));
 reject([]{floor(campus(true,2,-63));});
 reject([]{floor(campus(true,2,-64,3));});
 auto tile=campus(true,3);
 tile.add(uint8_t(1));reject([&]{floor(tile);});
 tile.data.resize(tile.data.size()-2);reject([&]{floor(tile);});
 tile.data.resize(31);reject([&]{floor(tile);});
 plants(grove());
 // The release compiler enables fast floating-point operations.
 for(uint32_t word:{0x7fc00000u,0xff800000u,0x7f800000u})for(int i=1;i<=8;i++){
  auto corrupt=grove();
  memcpy(corrupt.data.data()+corrupt.data.size()-4*i,&word,4);
  reject([&]{plants(corrupt);});
 }
 reject([]{plants(grove(1));});
 reject([]{plants(grove(0,7));});
 auto tree=grove();
 tree.data.pop_back();reject([&]{plants(tree);});
 printf("Three campus formats, four alignments, floor lifetime and damaged data passed\n");
 return 0;
}catch(const std::exception& e){fprintf(stderr,"%s\n",e.what());return 1;}}}
