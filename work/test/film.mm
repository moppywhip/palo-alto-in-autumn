// Write native BGRA frames to stdout for an offline trailer or a motion check.
// No HUD, post-process filters, or assets outside the game. Angles in radians.
// Each shot is [seconds, sun, clock, [x,z,yaw,pitch,height,fov], ...].
// Gameplay shots replace [x,z,...] with {position:[x,z,yaw,pitch], fov,
// flags:16} or {go:0}. Inputs [seconds, strafe, forward, yaw, pitch,
// flags, guide] are applied through the game motor and never set the
// walker position after the cut. Yaw and pitch are total deltas.
#include "../mac/Renderer.hh"
#include <cstdlib>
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
  if(argc!=5)return 2;
  auto start=seconds();
  auto d=MTLCreateSystemDefaultDevice();if(!d)return 2;
  City city(d,@"build/ready");Renderer r(d,city);
  r.setQuality(3);
  int w=atoi(argv[1]),h=atoi(argv[2]),fps=atoi(argv[3]),n=0;
  NSArray* plan=parseJSON([NSString stringWithContentsOfFile:[NSString stringWithUTF8String:argv[4]] encoding:NSUTF8StringEncoding error:nil]);
  if(![plan isKindOfClass:NSArray.class])return 3;
  Texture target=texture(d,@"Film frame",w,h,Screen);
  int shotNumber=0;
  for(NSArray *shot in plan){
   if(shot.count<5)return 4;
   int frames=std::max(1,int(round([shot[0] doubleValue]*fps)));
   r.light([shot[1] intValue]);r.invalidate();
   float t=[shot[2] floatValue];
   bool input=[shot[3] isKindOfClass:NSDictionary.class];
   NSDictionary* setup=input?shot[3]:nil;
   int current=4,endFrame=0,beginFrame=0,keys=16;
   // Return the lens to the dolly after a third-person take. Reset
   // the actor, too, so a cut cannot carry the rider into another scene.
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
   }
   for(int i=-10;i<frames;i++){@autoreleasepool{
    float u=std::max(0.f,float(i)/frames);
    auto val=[&](int index){return channel(shot,u,index);};
    if(input){
     if(i<0)city.tick(1.f/fps,0,0,0,0,keys);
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
      float f=1.f/(endFrame-beginFrame),a=(i-beginFrame)*f,b=a+f;
      float d=b*b*(3-2*b)-a*a*(3-2*a);
      city.tick(1.f/fps,[row[1] floatValue],[row[2] floatValue],[row[3] floatValue]*d,[row[4] floatValue]*d,keys);
     }
    }else{
     city.p.x=val(0);city.p.z=val(1);city.p.a=val(2);city.p.b=val(3);
     city.p.y=val(4);city.p.fov=val(5);
    }
    Cmd cmd=[r.queue commandBuffer];
    r.render(cmd,target,t+std::max(0,i)/float(fps));
    Buffer data=i>=0?Renderer::readPixels(cmd,target):nil;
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
