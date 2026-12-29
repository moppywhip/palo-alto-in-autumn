// Native check of the finished deferred image. Freeze the people, camera,
// lighting and anti-aliasing. Only switch the moving reflection structure.
//   sh mac/compile test/mirrors.mm -o build/mirrors && build/mirrors
#include "../mac/Renderer.hh"
struct MirrorPixels {Buffer color,geometry;unsigned actors,triangles;};
constexpr int W=1280,H=800;
static MirrorPixels capture(Renderer& r,bool moving,float time){
 r.history=false;
 r.moving.enabled=moving;
 auto target=texture(r.dev,@"Mirror check",W,H,Screen);
 auto cmd=[r.queue commandBuffer];
 r.render(cmd,target,time);
 auto rgba=Renderer::readPixels(cmd,target);
 Buffer tags=buffer(r.dev,W*H*8,@"Mirror normals");
 auto e=[cmd blitCommandEncoder];
 [e copyFromTexture:r.shape sourceSlice:0 sourceLevel:0 sourceOrigin:MTLOriginMake(0,0,0)
   sourceSize:MTLSizeMake(W,H,1) toBuffer:tags destinationOffset:0 destinationBytesPerRow:W*8 destinationBytesPerImage:W*H*8];
 [e endEncoding];
 [cmd commit];[cmd waitUntilCompleted];
 if(cmd.error)fail(cmd.error.localizedDescription);
 return {rgba,tags,r.moving.actors,r.moving.count};
}
static int mirrorDifference(MirrorPixels a,MirrorPixels b){
 auto p=(uint8_t*)a.color.contents,q=(uint8_t*)b.color.contents;
 auto A=(__fp16*)a.geometry.contents,B=(__fp16*)b.geometry.contents;
 int mirrors=0,changed=0;
 for(int i=3;i<W*H*4;i+=4){
  if(int(A[i])!=168||int(B[i])!=168)continue;
  mirrors++;
  int delta=0;
  for(int j=1;j<=3;j++)delta+=std::abs(int(p[i-j])-int(q[i-j]));
  if(delta>45)changed++;
 }
 printf("%u actors • %u triangles • %d of %d mirror pixels changed\n",b.actors,b.triangles,changed,mirrors);
 if(mirrors<10000||b.triangles>MovingReflections::capacity)fail(@"Mirror coverage changed");
 return changed;
}
int main(){
 @autoreleasepool{try{
  auto device=MTLCreateSystemDefaultDevice();if(!device)return 2;
  City city(device,@"build/ready");
  Renderer r(device,city);r.setQuality(2);r.wind=false;r.jitter=false;
  city.view(-268.33954f,652.67487f,-1.0737963f,-.047f,false);city.p.y=1.849f;city.p.fov=68.f;
  (void)capture(r,true,63.f);
  for(float time:{63.f,66.f}){@autoreleasepool{
   auto off=capture(r,false,time);
   auto on=capture(r,true,time);
   auto again=capture(r,true,time);
   int delta=mirrorDifference(off,on);
   int repeat=mirrorDifference(on,again);
   if(off.actors||on.actors<6||on.triangles<3000||delta<850||repeat>delta/12)fail(@"Moving figures missing or unstable");
  }}
  r.setQuality(1);
  if(capture(r,true,66.f).actors)fail(@"Unexpected overhead at low quality");
  return 0;
 }catch(const std::exception& e){fprintf(stderr,"Reflections: %s\n",e.what());return 1;}}
}
