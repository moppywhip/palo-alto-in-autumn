// Optional CPU-only replay against the app's own triangle sweeps.
// From work/ with a staged city or the shipped geo/world.json:
//   vendor/package/bin/esbuild test/calUnderCamera.mjs --bundle --target=es2021 --outfile=build/under.js
//   clang++ -O2 -std=c++20 -fobjc-arc -framework Foundation -framework JavaScriptCore test/calUnderCamera.mm -o build/under
//   build/under build/under.js geo/world.json
#include "../mac/SceneTypes.hh"
#include "../mac/Sweep.hh"
#import <JavaScriptCore/JavaScriptCore.h>

namespace {
struct Cell{
 float x,z,extra;
 vector<Vertex> verts;
 vector<uint32_t> inds;
 SightLines sight;
};
vector<Cell> cells;

void* raw(JSValue* obj){
 auto ctx=obj.context.JSGlobalContextRef;
 auto a=JSValueToObject(ctx,obj.JSValueRef,nullptr);
 return JSObjectGetTypedArrayBytesPtr(ctx,a,nullptr);
}
// Only static full-detail meshes within the same radius as City::clearance.
// These paths stay off the carriageway. Moving vehicles are not modelled.
double cast(double x,double y,double z,double dx,double dy,double dz){
 float3 a={float(x),float(y),float(z)},delta={float(dx),float(dy),float(dz)};
 Sweep ray(a,delta);
 for(auto& c:cells){
  if(sq(a.x-c.x)+sq(a.z-c.z)>sq(45.f+c.extra))continue;
  c.sight.scan(ray,c.verts.data(),c.inds.data(),c.inds.size());
 }
 return sat((ray.best<ray.length?ray.best-.022f:ray.length)/std::max(ray.length,.001f));
}
NSString* file(char* name){
 NSError* error=nil;
 auto text=[NSString stringWithContentsOfFile:[NSString stringWithUTF8String:name] encoding:NSUTF8StringEncoding error:&error];
 if(!text){fprintf(stderr,"%s\n",error.localizedDescription.UTF8String);exit(2);}
 return text;
}
}

int main(int argc,char** argv){ @autoreleasepool{
 if(argc!=3){fprintf(stderr,"Usage: %s bundled-test.js world.json\n",argv[0]);return 2;}
 JSContext* ctx=[JSContext new];
 ctx.exceptionHandler=^(JSContext* c,JSValue* e){
  fprintf(stderr,"%s\n%s\n",e.toString.UTF8String,[e[@"stack"] toString].UTF8String);exit(1);
 };
 ctx[@"log"]=^(NSString* msg){puts(msg.UTF8String);};
 ctx[@"cameraLimit"]=^double(double x,double y,double z,double dx,double dy,double dz){return cast(x,y,z,dx,dy,dz);};
 ctx[@"cameraAhead"]=^double(double x,double y,double z,double dx,double dy,double dz,double horizon){return cast(x,y,z,dx,dy,dz);};
 ctx[@"sceneInput"]=file(argv[2]);
 ctx[@"add"]=^(double x,double z,double extra,int vn,int ni,JSValue* xyz,JSValue* normals,JSValue* ind){
  Cell c{float(x),float(z),float(extra)};
  c.verts.resize(vn);c.inds.resize(ni);
  const float* a=(const float*)raw(xyz);
  for(int j=0;j<vn;j++)memcpy(&c.verts[j].x,a+5*j,20);
  const uint32_t* b=(const uint32_t*)raw(normals);
  for(int j=0;j<vn;j++)memcpy(&c.verts[j].nx,b+j,4);
  memcpy(c.inds.data(),raw(ind),ni*4);
  cells.push_back(std::move(c));
 };
 [ctx evaluateScript:file(argv[1])];
 return 0;
}}
