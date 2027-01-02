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

// Return the required number of (x,z) points. A long route can retry
// with that capacity without transferring ownership across the C API.
extern "C" int campusDirections(CampusWalk* walk,const char* folder,float x,float z,
                                float u,float v,float* result,int capacity){
 @autoreleasepool{
  try{
   CampusRoute route;
   route.open([NSString stringWithUTF8String:folder]);
   NSArray* points=route.directions(*walk,float2{x,z},float2{u,v});
   int count=int(points.count);
   if(count<=capacity)for(int i=0;i<count;i++){
    NSArray* p=points[i];
    result[2*i]=[p[0] floatValue];
    result[2*i+1]=[p[1] floatValue];
   }
   return count;
  }catch(const std::exception& e){
   fprintf(stderr,"%s\n",e.what());
   return -1;
  }
 }
}
