// The skyline needs a distinct tag above clay roof tiles (127) and
// glazed porcelain (128). Inspect the final pixels, including illumination.
//   sh mac/compile test/glaze.mm -o build/glaze && build/glaze
#include "../mac/Renderer.hh"
constexpr int W=1280,H=800;
struct Stats {double mean,spread;unsigned count;};
static Stats capture(Renderer& r,int mode,int material){
 @autoreleasepool{
  r.light(mode);r.history=false;
  auto target=texture(r.dev,@"Clay and glaze",W,H,Screen);
  auto cmd=[r.queue commandBuffer];
  r.render(cmd,target,54.f);
  auto pixel=Renderer::readPixels(cmd,target);
  auto tags=buffer(r.dev,W*H*8,@"Material IDs");
  auto e=[cmd blitCommandEncoder];
  [e copyFromTexture:r.shape sourceSlice:0 sourceLevel:0 sourceOrigin:MTLOriginMake(0,0,0)
    sourceSize:MTLSizeMake(W,H,1) toBuffer:tags destinationOffset:0 destinationBytesPerRow:W*8 destinationBytesPerImage:W*H*8];
  [e endEncoding];
  [cmd commit];[cmd waitUntilCompleted];
  if(cmd.error)fail(cmd.error.localizedDescription);
  const auto id=(__fp16*)tags.contents;
  const auto rgba=(uint8_t*)pixel.contents;
  unsigned count=0;
  double s=0,q=0;
  for(int i=0;i<4*W*H;i+=4)if(int(id[i+3])==material){
   double y=.072*rgba[i]+.715*rgba[i+1]+.213*rgba[i+2];
   s+=y;q+=y*y;count++;
  }
  if(!count)fail(@"Material missing");
  double mean=s/count,spread=sqrt(std::max(0.,q/count-mean*mean));
  printf("Material %d, mode %d, %u pixels, mean %.1f, deviation %.1f\n",material,mode,count,mean,spread);
  return {mean,spread,count};
 }
}
static void checkStructure(Renderer& r,unsigned char material){
 auto scene=r.rays.snapshot();
 if(!scene||!scene->solid)fail(@"Missing ray geometry");
 auto v=(const Vertex*)scene->triangles.contents;
 unsigned count=0;
 for(unsigned i=0;i<scene->solid;i++){
  auto code=static_cast<unsigned char>(v[i*3].mat);
  if(code>=99&&code<=126)fail(@"A foliage card entered the solid triangle range");
  count+=code==material;
 }
 printf("Material %u in the reflection structure, %u triangles\n",material,count);
 if(!count)fail(@"Opaque surface missing from ray geometry");
}
int main(){
 @autoreleasepool{try{
  auto device=MTLCreateSystemDefaultDevice();if(!device)return 2;
  City city(device,@"build/ready");
  Renderer r(device,city);r.setQuality(3);r.wind=false;r.jitter=false;
  city.view(-472.882f,953.237f,.077f,-.124f);city.p.y=13.782f;city.p.fov=46.f;
  auto roof=capture(r,1,127),late=capture(r,3,127);
  checkStructure(r,127);
  if(roof.count<20000||roof.mean<late.mean*1.45)fail(@"Tile roof stayed bright after sunset");
  city.view(-283.922f,699.862f,3.0328f,-.267f);city.p.y=1.593f;city.p.fov=56.f;r.invalidate();
  auto glaze=capture(r,1,128);
  checkStructure(r,128);
  if(glaze.count<12000||glaze.spread<8.)fail(@"Missing light and shade across the basins");
  city.view(-292.1315f,702.66345f,1.4588f,-.265f);city.p.y=1.697f;city.p.fov=62.f;r.invalidate();
  auto shower=capture(r,1,128);
  if(shower.count<10000||shower.spread<7.)fail(@"Missing shower tile or specular response");
  return 0;
 }catch(const std::exception& e){fprintf(stderr,"Material coverage: %s\n",e.what());return 1;}}
}
