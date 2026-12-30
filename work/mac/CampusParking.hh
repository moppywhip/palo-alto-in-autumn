#pragma once
#include "CampusWalk.hh"
// Parking at the Oval and Museum Way. Use the same oriented vehicle, road
// contact points and bumper clearance for path building and live play.
static void campusParking(NSString* folder,CampusWalk& surface,vector<Actor>* draw=nullptr){
 if(![[NSFileManager defaultManager] fileExistsAtPath:path(folder,@"oval.json")])return;
 NSArray* cars=parseJSON(readFile(folder,@"oval.json"));
 // Length, width, roof and wheelbase of the actual models in motors.js.
 constexpr float spec[][4]={
  {4.698,1.85,1.44,2.866},{4.176,1.779,1.484,2.568},{4.695,1.936,1.677,2.852},
  {4.828,1.831,1.463,2.783},{4.844,1.891,1.822,2.818},{4.472,1.842,1.311,2.611},
  {4.652,1.822,1.567,2.75},{5.404,2.01,1.856,3.215},{4.788,1.915,1.646,2.883},
  {5.081,1.965,1.808,3.048},{4.668,1.83,1.427,2.866},{4.023,1.75,1.504,2.51}
 };
 for(NSArray* row in cars){
  int key=[row[3] intValue];
  if(key<0||key>=12)fail(@"Invalid car in campus parking");
  auto [l,w,h,axle]=spec[key];
  float2 p={[row[0] floatValue],[row[1] floatValue]};
  float a=[row[2] floatValue];
  float2 u={cosf(a),sinf(a)},v={-u.y,u.x};
  float support=0,pitch=0,bank=0;
  for(float s:{-1.f,1.f})for(float t:{-1.f,1.f}){
   auto foot=p+u*(s*.5f*axle)+v*(t*.42f*w);
   float y=surface.grade(foot.x,foot.y);
   support+=y*.25f;
   pitch+=y*s/(2.f*axle);
   bank+=y*t/(1.68f*w);
  }
  if(support< -100||fabsf(pitch)>.19f||fabsf(bank)>.19f)fail([NSString stringWithFormat:@"No road under vehicle %.2f %.2f, pitch %.3f, bank %.3f",p.x,p.y,pitch,bank]);
  if(draw){
   Actor car={key,p.x,support+.004f,p.y,a,[row[4] unsignedIntValue],1,2};
   car.data[0]=pitch;car.data[7]=bank;
   draw->push_back(car);
  }
  // Five overlapping vertical sections form a rounded body. Retain
  // the outside of the bumpers without filling a rectangular stall.
  for(int i=-2;i<=2;i++){
   float d=i*.25f*(l-w+.052f);
   auto q=p+u*d;
   surface.addTree({q.x,support+pitch*d,q.y},h*.83f,w*.49f);
  }
 }
 if([[NSFileManager defaultManager] fileExistsAtPath:path(folder,@"furnishing.json")]){
  for(NSArray* row in parseJSON(readFile(folder,@"furnishing.json"))){
   float2 a={[row[0] floatValue],[row[1] floatValue]},b={[row[2] floatValue],[row[3] floatValue]};
   float radius=[row[4] floatValue],h=[row[5] floatValue];
   if(!(radius>.01f&&h>.01f))fail(@"Invalid fixture bounds");
   int n=int(ceilf(length(b-a)/radius));
   for(int j=0;j<=n;j++){
    float2 p=n?a+(b-a)*(float(j)/n):a;
    float floor=surface.grade(p.x,p.y);
    if(floor< -100)fail(@"No paving at campus fixture");
    surface.addTree({p.x,floor,p.y},h,radius);
   }
  }
 }
 surface.feet.center={1.e6f,1.e6f};
}
