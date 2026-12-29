// Measure changes in the canopy with the lens, wind, animation, lighting
// and sampling phase fixed. Change only the distance origin in draw().
// Run from work after packing the city. Requires a Metal device.
#include "../mac/Renderer.hh"

static bool travel(City& city,Renderer& r,Texture target,bool rail){
 constexpr int w=1920,h=960,tile=32;
 if(rail)city.view(-230.412,86.76,1.514f,-.092f);
 else city.view(42.585,-9.443,.021f,.067f);
 city.third=true;
 city.observer=rail?Player{-230.969,2.374,82.039,1.514f,-.092f,60}:
                    Player{38.597,1.504,-9.162,.021f,.067f,59};
 r.invalidate();
 for(int k=0;k<4;k++){@autoreleasepool{
  Cmd cmd=[r.queue commandBuffer];r.render(cmd,target,rail?25.78:80.09);
  [cmd commit];[cmd waitUntilCompleted];
  if(cmd.error)fail(cmd.error.localizedDescription);
 }}
 auto f=r.previous;
 const auto start=city.p;
 const int base=r.cursor;
 vector<float> previous(w*h);
 int peak=0,patch=0,total=0;
 for(int cm=-160;cm<=160;cm++){@autoreleasepool{
  if(rail)city.p.z=start.z+cm*.01f;
  else city.p.x=start.x+cm*.01f;
  Cmd cmd=[r.queue commandBuffer];
  r.cursor=base;
  r.draw(cmd,f,-1);
  auto buffer=Renderer::readPixels(cmd,r.depth);
  [cmd commit];[cmd waitUntilCompleted];
  if(cmd.error)fail(cmd.error.localizedDescription);
  const auto z=static_cast<const float*>(buffer.contents);
  if(cm>-160){
   int changed=0;
   int count[(w/tile)*(h/tile)]={};
   for(int y=2;y<h/2;y++)for(int x=int(w*(rail?.34f:.398f));x<w-2;x++){
    const int i=y*w+x;
    if(fabsf(z[i]-previous[i])<.000001f)continue;
    changed++;
    patch=std::max(patch,++count[(y/tile)*(w/tile)+x/tile]);
   }
   peak=std::max(peak,changed);total+=changed;
  }
  memcpy(previous.data(),z,w*h*sizeof(float));
 }}
 city.p=start;
 printf("%s, 320 one-centimetre steps, peak %d pixels, busiest 32 px square %d, total %d\n",
   rail?"Caltrain":"Stanford Theatre",peak,patch,total);
 // Require the sweep to actually cross a transition. Allow for a different
 // dither phase or small variations in rasterization between Metal devices.
 return total>0&&peak<350&&patch<80;
}
int main(){
 @autoreleasepool{try{
  auto d=MTLCreateSystemDefaultDevice();if(!d)return 2;
  City c(d,@"build/ready");Renderer r(d,c);
  auto target=texture(d,@"Canopy distance test",1920,960,Screen);
  r.setQuality(3);r.wind=false;r.jitter=false;
  if(!travel(c,r,target,false))return 3;
  if(!travel(c,r,target,true))return 4;
  return 0;
 }catch(const std::exception& e){fprintf(stderr,"Canopy distance test failed: %s\n",e.what());return 1;}}
}
