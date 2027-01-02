// Exercise the lit pixels, not just the contents of the shadow map.
// The lawn south of the bookstore is above the original city datum.
// A receiver test in absolute world metres used to leave it fully lit.
#include "../mac/Renderer.hh"

static constexpr int width=960,height=600;
static float patch(const uint8_t* pixels,const Frame& frame,float3 world){
 const auto p=frame.clip*vec4(world);
 const int x=int(width*(.5f+.5f*p.x/p.w-frame.shake.x));
 const int y=int(height*(.5f-.5f*p.y/p.w-frame.shake.y));
 constexpr int radius=7;
 if(p.w<=0||x<radius||x>=width-radius||y<radius||y>=height-radius)
  fail([NSString stringWithFormat:@"Rider shadow sample missed the camera at (%d,%d)",x,y]);
 int sum=0;
 for(int j=y-radius;j<=y+radius;j++)for(int i=x-radius;i<=x+radius;i++){
  const auto q=pixels+4*(j*width+i);
  sum+=q[0]+3*q[1]+q[2];
 }
 return float(sum)/(5*(2*radius+1)*(2*radius+1));
}

int main(){@autoreleasepool{try{
 auto dev=MTLCreateSystemDefaultDevice();
 if(!dev)fail(@"No Metal device");
 City city(dev,@"build/ready");
 Renderer r(dev,city);
 r.light(0);
 auto target=texture(dev,@"Sunlit lawn",width,height,Screen);
 for(int level:{2,3}){@autoreleasepool{
  r.setQuality(level);
  city.view(-2006,1006,-.115f,-.54f);
  r.invalidate();
  Buffer result=nil;
  for(int j=0;j<16;j++){@autoreleasepool{
   city.tick(1.f/60,0,0,0,0,17);
   auto cmd=[r.queue commandBuffer];
   r.render(cmd,target,22+(j+1)/60.f);
   if(j==15)result=Renderer::readPixels(cmd,target);
   [cmd commit];[cmd waitUntilCompleted];
   if(cmd.error)fail(cmd.error.localizedDescription);
  }}
  const auto rider=std::find_if(city.traffic.begin(),city.traffic.end(),
   [](const Actor& a){return a.kind==5&&a.key==65;});
  if(rider==city.traffic.end()||rider->y<8)fail(@"Expected a rider on the upper lawn");
  const float3 origin={rider->x,rider->y+.038f,rider->z};
  const auto& frame=r.previous;
  const auto sun=vec3(frame.sun),crosswise=side(sun);
  const auto bytes=(const uint8_t*)result.contents;
  // Project the trunk and shoulders onto the ground. Sample sunlit turf
  // to either side so grass colour and exposure affect both readings.
  float shade=0,lit=0;
  for(float h:{.815f,.990f,1.154f,1.261f}){
   const float3 p=origin-float3{sun.x,0,sun.z}*(h/sun.y);
   shade+=patch(bytes,frame,p);
   for(float s:{-.663f,.663f})lit+=.5f*patch(bytes,frame,p+s*crosswise);
  }
  printf("Rider at y %.2f, quality %d, grass brightness %.1f in shadow, %.1f in sun\n",
   rider->y,level,shade*.25f,lit*.25f);
  if(lit<280||shade>lit*.86f)fail(@"Rider cast shadow missing on the sunlit lawn");
 }}
 return 0;
}catch(const std::exception& ex){fprintf(stderr,"Shadow test failed %s\n",ex.what());return 1;}}}
