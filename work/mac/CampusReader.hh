#pragma once
// Offline access to the shipped survey for cartography, route planning
// and regression tests. Keep the mapped campus NSData alive for the walk.
#include "Grove.hh"
#include "CampusParking.hh"
static NSData* mapFile(NSString* base,NSString* key){
 auto data=[NSData dataWithContentsOfFile:path(base,key) options:NSDataReadingMappedAlways error:nil];
 if(!data)fail([@"Missing " stringByAppendingString:key]);
 return data;
}
static void loadSurvey(NSData* data,CampusWalk& c){
 auto at=(const unsigned char*)data.bytes;
 Stanford::Reader src={at,at+data.length};
 if(memcmp(src.take(8),"OVAL0001",8))fail(@"Unrecognized geometry");
 auto count=src.read<uint32_t>();src.read<uint32_t>();
 auto lines=src.read<uint32_t>();
 auto lengths=src.read<array<uint32_t,4>>();
 c.surfaces.resize(lines);
 memcpy(c.surfaces.data(),src.take(lines*32),lines*32);
 for(int amt:lengths)for(int j=0;j<amt;j++)src.take(src.read<uint32_t>());
 c.runs.reserve(1100000);c.cells.reserve(160000);
 for(unsigned int i=0;i<count;i++){
  src.read<uint32_t>();
  auto n=src.read<uint32_t>(),m=src.read<uint32_t>();
  src.take(24);
  auto v=(const Vertex*)src.take(n*sizeof(Vertex));
  auto index=(const uint32_t*)src.take(m*4);
  c.addFloor(v,index,m);
 }
 if(src.begin!=src.end)fail(@"Trailing campus data");
}
static void loadPlants(NSData* data,CampusWalk& c){
 auto at=(const unsigned char*)data.bytes;
 Stanford::Reader src={at,at+data.length};
 if(memcmp(src.take(8),"GROVE001",8))fail(@"Unrecognized plants");
 auto models=src.read<uint32_t>(),count=src.read<uint32_t>();
 auto imageLength=src.read<uint32_t>();src.take(imageLength);
 vector<Grove::PlantKind> kinds(models);
 for(auto& k:kinds){
  k.height=src.read<float>();k.radius=src.read<float>();
  for(int level=0;level<2;level++){
   uint32_t n=src.read<uint32_t>(),m=src.read<uint32_t>();
   auto v=(const Vertex*)src.take(n*sizeof(Vertex));
   auto ix=(const uint16_t*)src.take(m*2);
   if(level==0){k.trunk=Grove::section(v,ix,m,k.height);k.family=Grove::fallen(v,n);}
  }
 }
 for(int i=0;i<count;i++){
  auto root=src.read<Grove::Plant>();
  Grove::trunk(c,root,kinds[int(root.form.w)]);
 }
 if(src.begin!=src.end)fail(@"Trailing tree data");
}
