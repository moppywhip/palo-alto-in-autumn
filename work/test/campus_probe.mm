// CPU-only access to the production survey loader, foot and camera sweeps.
// Built in a temporary directory by campus_probe.py.
#include "../mac/CampusReader.hh"

extern "C" CampusWalk* campusOpen(const char* folder){
 @autoreleasepool{
  try{
   NSString* base=[NSString stringWithUTF8String:folder];
   auto walk=std::make_unique<CampusWalk>();
   loadSurvey(mapFile(base,@"campus.bin"),*walk);
   if([NSFileManager.defaultManager fileExistsAtPath:path(base,@"grove.bin")])
    loadPlants(mapFile(base,@"grove.bin"),*walk);
   campusParking(base,*walk);
   return walk.release();
  }catch(const std::exception& e){
   fprintf(stderr,"%s\n",e.what());
   return nullptr;
  }
 }
}

extern "C" void campusClose(CampusWalk* walk){delete walk;}

extern "C" float campusGrade(CampusWalk* walk,float x,float z,float previous){
 return walk->grade(x,z,previous);
}

extern "C" bool campusSolid(CampusWalk* walk,float x,float z,float y,float radius){
 return walk->solid(x,z,y,radius);
}

extern "C" float campusCamera(CampusWalk* walk,float x,float y,float z,float a,float b,float c){
 return walk->camera(float3{x,y,z},float3{a,b,c});
}
