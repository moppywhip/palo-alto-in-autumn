// Measure changes in the canopy with the lens, wind, animation, lighting
// and sampling phase fixed. Change only the distance origin in draw().
// Run from work after packing the city. Requires a Metal device.
#include "../mac/Renderer.hh"

enum class Walk { Theatre, Caltrain, Bloomingdales, Emerson, Birch };
static bool travel(City& city,Renderer& r,Texture target,Walk stop){
 const bool emerson=stop==Walk::Emerson,birch=stop==Walk::Birch;
 const bool rail=stop==Walk::Caltrain,garden=stop==Walk::Bloomingdales;
 constexpr int w=1920,h=960,tile=32;
 if(birch)city.view(-468.134f,2428.42f,-1.639f,.071f);
 else if(emerson)city.view(-7.222f,713.544f,1.437f,.12f);
 else if(garden)city.view(-418.41f,-400.72f,-1.44f,.041f);
 else if(rail)city.view(-230.412,86.76,1.514f,-.092f);
 else city.view(42.585,-9.443,.021f,.067f);
 city.third=true;
 city.observer=birch?Player{-468.134f,2.195f,2432.423f,-1.639f,.071f,60}:
                    emerson?Player{-7.381f,2.296f,709.118f,1.437f,.12f,60}:
                    garden?Player{-418.944f,2.338f,-396.142f,-1.44f,.041f,60}:
                    rail?Player{-230.969,2.374,82.039,1.514f,-.092f,60}:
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
  if(rail||garden||emerson||birch)city.p.z=start.z+cm*.01f;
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
   birch?"Birch":emerson?"Emerson":rail?"Caltrain":garden?"Bloomingdale’s":"Stanford Theatre",peak,patch,total);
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
  if(!travel(c,r,target,Walk::Theatre))return 3;
  if(!travel(c,r,target,Walk::Caltrain))return 4;
  if(!travel(c,r,target,Walk::Bloomingdales))return 5;
  if(!travel(c,r,target,Walk::Emerson))return 6;
  if(!travel(c,r,target,Walk::Birch))return 7;
  return 0;
 }catch(const std::exception& e){fprintf(stderr,"Canopy distance test failed: %s\n",e.what());return 1;}}
}
