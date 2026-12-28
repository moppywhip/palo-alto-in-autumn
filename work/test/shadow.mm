// Verify every depth texel of the incremental update, including joins.
#include "../mac/Renderer.hh"
int main(){
 @autoreleasepool{try{
  auto d=MTLCreateSystemDefaultDevice();if(!d)return 2;
  City c(d,@"build/ready");Renderer r(d,c);
  r.setQuality(3);
  auto target=texture(d,@"Test",864,576,Screen);
  for(int i=0;i<2;i++){@autoreleasepool{
   if(i)c.view(162.97f,730.f,1.56f,.12f);
   else c.go(0);
   r.invalidate();
   auto cmd=[r.queue commandBuffer];
   r.render(cmd,target,7.031f);
   [cmd commit];[cmd waitUntilCompleted];
   if(cmd.error)fail(cmd.error.localizedDescription);
   for(int j=0;j<2;j++){@autoreleasepool{
    r.pendingLight=r.cascade[j];r.pendingCenter=r.cascadeCenter[j];
    auto verify=[r.queue commandBuffer];
    for(int tile=0;tile<4;tile++)r.draw(verify,r.previous,j,tile);
    if(!j){
     // Compose the same live trees over the separately staged version.
     Texture ready=r.shadow[0];r.shadow[0]=r.staging[0];
     r.dappleReady=false;r.draw(verify,r.previous,0,-1,true);
     r.shadow[0]=ready;r.dappleReady=true;
    }
    auto a=Renderer::readPixels(verify,r.shadow[j]);
    auto b=Renderer::readPixels(verify,r.staging[j]);
    [verify commit];[verify waitUntilCompleted];
    if(verify.error)fail(verify.error.localizedDescription);
    auto n=size_t(r.shadow[j].width)*r.shadow[j].height;
    int diff=0;
    float worst=0;
    for(size_t k=0;k<n;k++){
     float err=std::abs(((float*)a.contents)[k]-((float*)b.contents)[k]);
     if(err>.000001f)diff++;
     worst=std::max(worst,err);
    }
    printf("Camera %d cascade %d mismatched %d/%zu, peak discrepancy %.8g\n",i,j,diff,n,worst);
    if(diff>0)return 4;
   }}
  }}
  return 0;
 }catch(const std::exception& e){fprintf(stderr,"Shadow test failed: %s\n",e.what());return 1;}}
}
