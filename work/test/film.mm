// Write native BGRA frames to stdout for an offline trailer or a motion check.
// No HUD, post-process filters, or assets outside the game. Angles in radians.
// Each shot is [seconds, sun, clock, [x,z,yaw,pitch,height,fov], ...].
// Gameplay shots replace [x,z,...] with {position:[x,z,yaw,pitch], fov,
// flags:16} or {go:0}. Inputs [seconds, strafe, forward, yaw, pitch,
// flags, guide] are applied through the game motor and never set the
// walker position after the cut. Yaw and pitch are total deltas.
// For a seated take use meal:[venue,choice,preRollSteps,orbit].
// Pre-roll advances in 1/60 s steps. A location label checks the seat.
// Optional boom samples [world azimuth, radius, eye offset, focus offset,
// vertical fov] move the inspection lens relative to a live player's eyes.
// The game still controls the player's movement, actions and animation.
#include "../mac/Renderer.hh"
#include <cstdlib>

// Optional fifth argument is either a sample count or a comma-separated
// count per take. The camera, traffic, actors and wind all move during
// the exposure. Integrate light in linear space before the video encode.
// The actual frame duration stays 1/fps for every sample count.
struct Exposure{
 Texture sum,output;
 Compute add;
 Exposure(GPU dev,int w,int h){
  static const char* src=R"(
#include <metal_stdlib>
using namespace metal;
kernel void expose(texture2d<float,access::read> image [[texture(0)]],
                   texture2d<half,access::read_write> sum [[texture(1)]],
                   texture2d<float,access::write> output [[texture(2)]],
                   constant uint2& position [[buffer(0)]],uint2 p [[thread_position_in_grid]]){
 float3 c=image.read(p).rgb;
 float3 light=select(c/12.92f,pow((c+.055f)/1.055f,2.4f),c>.04045f);
 if(position.x>0)light+=float3(sum.read(p).rgb);
 if(position.x+1==position.y){
  light/=float(position.y);
  float3 resolved=select(light*12.92f,1.055f*pow(light,1.f/2.4f)-.055f,light>.0031308f);
  output.write(float4(resolved,1),p);
 }else sum.write(half4(half3(light),1),p);
})";
  NSError* err=nil;
  auto library=[dev newLibraryWithSource:[NSString stringWithUTF8String:src] options:nil error:&err];
  if(!library)fail(err.localizedDescription);
  add=program(dev,library,@"expose");
  sum=texture(dev,@"Open shutter",w,h);
  output=texture(dev,@"Closed shutter",w,h,Screen);
 }
 Buffer integrate(Cmd cmd,Texture target,unsigned step,unsigned count){
  unsigned info[2]={step,count};
  auto enc=[cmd computeCommandEncoder];
  [enc setTexture:target atIndex:0];[enc setTexture:sum atIndex:1];[enc setTexture:output atIndex:2];
  [enc setBytes:info length:sizeof(info) atIndex:0];
  dispatch(enc,add,(int)target.width,(int)target.height);
  [enc endEncoding];
  return step+1==count?Renderer::readPixels(cmd,output):nil;
 }
};
static float sample(NSArray* shot,int s,int c){
 s=std::max(3,std::min(int(shot.count)-1,s));
 return [shot[s][c] floatValue];
}
static float channel(NSArray* shot,float u,int c){
 float t=u*(shot.count-4);
 int i=3+int(t);
 float f=t-int(t);
 float A=sample(shot,i-1,c),B=sample(shot,i,c),C=sample(shot,i+1,c),D=sample(shot,i+2,c);
 float p=i==3?(C-B):.5f*(C-A),q=i+2>=int(shot.count)?C-B:.5f*(D-B);
 return (2*f*f*f-3*f*f+1)*B+(f*f*f-2*f*f+f)*p+(-2*f*f*f+3*f*f)*C+(f*f*f-f*f)*q;
}
int main(int argc,char** argv){
 @autoreleasepool{try{
  if(argc<5||argc>6)return 2;
  auto start=seconds();
  auto d=MTLCreateSystemDefaultDevice();if(!d)return 2;
  City city(d,@"build/ready");Renderer r(d,city);
  r.setQuality(3);
  int w=atoi(argv[1]),h=atoi(argv[2]),fps=atoi(argv[3]),n=0;
  NSArray* plan=parseJSON([NSString stringWithContentsOfFile:[NSString stringWithUTF8String:argv[4]] encoding:NSUTF8StringEncoding error:nil]);
  if(![plan isKindOfClass:NSArray.class])return 3;
  if(w<=0||h<=0||fps<=0)return 2;
  NSArray *counts=argc==6?[[NSString stringWithUTF8String:argv[5]] componentsSeparatedByString:@","]:@[@"1"];
  if(counts.count!=1&&counts.count!=plan.count)return 2;
  for(NSString* value in counts)if(value.intValue<1||value.intValue>32)return 2;
  Exposure exposure(d,w,h);
  Texture target=texture(d,@"Film frame",w,h,Screen);
  int shotNumber=0;
  for(NSArray *shot in plan){
   if(shot.count<5)return 4;
   int frames=std::max(1,int(round([shot[0] doubleValue]*fps)));
   r.light([shot[1] intValue]);r.invalidate();
   float t=[shot[2] floatValue];
   bool input=[shot[3] isKindOfClass:NSDictionary.class];
   NSDictionary* setup=input?shot[3]:nil;
   NSMutableArray* boom=nil;
   if(NSArray* track=setup[@"boom"]){
    if(track.count<2)return 12;
    boom=[NSMutableArray arrayWithObjects:@0,@0,@0,nil];
    for(NSArray* key in track){
     if(key.count!=5||[key[1] floatValue]<=0)return 12;
     [boom addObject:key];
    }
   }
   int current=4,endFrame=0,beginFrame=0,keys=16;
   // Each take has its own ticket, including when cutting back to
   // the same place for a reverse view of the diner.
   if(city.dish||setup[@"meal"]){
    city.view(12,-9,0,0);city.tick(.001f);
   }
   if(!input)city.view(sample(shot,3,0),sample(shot,3,1),sample(shot,3,2),sample(shot,3,3));
   if(input){
    // Round commands individually, as in the interactive playback.
    // Summing fractional seconds first can ask for one frame too many.
    frames=0;
    for(int j=4;j<shot.count;j++){
     NSArray* part=shot[j];
     int length=int(round([part[0] doubleValue]*fps));
     if(length<1||part.count<5)return 5;
     frames+=length;
    }
    NSArray* p=setup[@"position"];
    if(p)city.view([p[0] floatValue],[p[1] floatValue],[p[2] floatValue],[p[3] floatValue]);
    else city.go([setup[@"go"] intValue]);
    city.p.fov=setup[@"fov"]?[setup[@"fov"] floatValue]:60.f;
    keys=setup[@"flags"]?[setup[@"flags"] intValue]:16;
    if(NSArray* meal=setup[@"meal"]){
     if(meal.count<2||meal.count>4||city.restaurant!=[meal[0] intValue]||!city.sit()||!city.atTable())return 7;
     NSString* slot=setup[@"location"];
     if(slot&&![slot isEqual:city.tableLocation])return 8;
     if(!city.order([meal[1] intValue]))return 9;
     int settle=meal.count>=3?[meal[2] intValue]:0;
     if(settle<0||settle>600)return 10;
     for(int j=0;j<settle;j++)city.tick(1.f/60,0,0,0,0,keys);
     if(meal.count>=4&&[meal[3] boolValue]){
      if(!city.served)return 11;
      city.tableView();
     }
    }
   }
   int count=[counts[counts.count==1?0:shotNumber] intValue];
   // A 198-degree shutter. Every warm-up frame belongs to this take.
   // Discard the sensor history from the preceding cut, and never
   // integrate across a cut, including the two sides of the dissolve.
   double last=0;
   auto position=[&](int index,int sub){
    return count==1?double(index):index+.5+.55*((sub+.5)/count-.5);
   };
   for(int i=-12;i<frames;i++)for(int j=0;j<(i<0?1:count);j++){@autoreleasepool{
    double now=i<0?0.:position(i,j);
    float u=float(now/frames);
    auto val=[&](int index){return channel(shot,u,index);};
    if(input){
     if(i<0)city.tick(setup[@"meal"]?.0001f:1.f/fps,0,0,0,0,keys);
     else{
      if(i>=endFrame){
       if(endFrame)current++;
       if(current>=shot.count){fprintf(stderr,"Input plan too short.\\n");return 6;}
       beginFrame=endFrame;
       NSArray* row=shot[current];
       endFrame+=int(round([row[0] doubleValue]*fps));
       if(row.count>=6)keys=[row[5] intValue];
       if(row.count>=7)city.guide([row[6] intValue]);
      }
      NSArray* row=shot[current];
      // Integrate the same eased input curve at subframe times, including
      // the longer interval while the shutter is closed. Finish a command
      // before switching to the next one so no fraction of a turn is lost.
      double stop=count==1?i+1:beginFrame+(now-beginFrame)*(endFrame-beginFrame)/(position(endFrame-1,count-1)-beginFrame);
      double a=(last-beginFrame)/(endFrame-beginFrame),b=(stop-beginFrame)/(endFrame-beginFrame);
      float d=float(b*b*(3-2*b)-a*a*(3-2*a));
      city.tick(float((stop-last)/fps),[row[1] floatValue],[row[2] floatValue],[row[3] floatValue]*d,[row[4] floatValue]*d,keys);
      last=stop;
     }
    }else{
     city.p.x=val(0);city.p.z=val(1);city.p.a=val(2);city.p.b=val(3);
     city.p.y=val(4);city.p.fov=val(5);
    }
    if(boom){
     if(!city.third)return 13;
     auto at=[&](int k){return channel(boom,u,k);};
     auto& lens=city.observer;
     float yaw=at(0),radius=at(1);
     lens.x=city.p.x+radius*cosf(yaw);lens.z=city.p.z+radius*sinf(yaw);
     lens.y=city.p.y+at(2);lens.a=yaw+float(M_PI);
     lens.b=atan2f(at(3)-at(2),radius);lens.fov=at(4);
    }
    Cmd cmd=[r.queue commandBuffer];
    r.render(cmd,target,t+float(now/fps));
    Buffer data=nil;
    if(i>=0)data=count==1?Renderer::readPixels(cmd,target):exposure.integrate(cmd,target,j,count);
    [cmd commit];[cmd waitUntilCompleted];
    if(cmd.error)fail(cmd.error.localizedDescription);
    if(data){
     if(fwrite(data.contents,size_t(w)*h*4,1,stdout)!=1)return 5;
     n++;
    }
   }}
   if(input)fprintf(stderr,"Character at %s, %.3f  %.3f   ",vecString(city.p.pos()).UTF8String,city.p.a,city.p.b);
   fprintf(stderr,"Shot %d complete. %d frames in %.1fs\n",++shotNumber,n,seconds()-start);
  }
  return 0;
 }catch(const std::exception& e){fprintf(stderr,"Capture failed: %s\n",e.what());return 1;}}
}
