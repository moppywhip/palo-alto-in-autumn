#include "../mac/City.hh"
// Run against the same shop fixtures, diners, wall and glass meshes used
// in play. Read seat coordinates from the layout exported by Node.
int main(int argc,char** argv){@autoreleasepool{try{
 auto dev=MTLCreateSystemDefaultDevice();if(!dev)return 2;
 City city(dev,@"build/ready");
 NSArray *seats=parseJSON(readFile(@"build",@"seats.json"));
 const float dt=1.f/60.f;
 int passed=0,issues=0,frames=0,turns=0,portraits=0,nearby=0;
 float peak=0,turnPeak=0,visibility=1;
 for(NSArray* q in seats){@autoreleasepool{
  const char* name=[q[0] UTF8String];
  float x=[q[1] floatValue],z=[q[2] floatValue],yaw=[q[3] floatValue];
  if(argc==2&&!strstr(name,argv[1]))continue;
  city.view(x,z,yaw,0);city.load(66,3,true);
  // One full revolution per seat as well as a small portrait drag
  // through the supported FOV range, before, during and after service.
  for(int run=0;run<10;run++){@autoreleasepool{
   bool turn=run==9;
   const float fovs[4]={46,62,86,60};
   float fov=fovs[run/3];
   int order=turn?2:run%3;
   // Move clear of the prior setting, including any previously served meal.
   city.view(13,-8,0,0);city.tick(dt);
   city.view(x,z,yaw,0);
   city.p.fov=fov;
   city.tick(dt);
   if(!city.sit()||!city.atTable()||![city.tableLocation isEqual:q[4]])throw std::runtime_error("Missing table");
   if(order){
    if(!city.order(order))throw std::runtime_error("Order rejected");
    for(int j=0;j<(order==1?106:221);j++){
     // Check reopening third person after using it during service.
     if(order==2&&(j==91||j==145))city.tableView();
     city.tick(dt);
    }
   }
   city.tableView();
   float prevA=0,prevB=0,maxMove=0,minVisible=1;
   int what=0;
   auto prev=city.lens();
   for(int j=0;j<=(turn?640:120);j++){@autoreleasepool{
    float a=turn?j*(2*M_PI/640.f):j<=30?-.009f*j:j<=90?.009f*(j-60):.009f*(120-j);
    float b=turn?.065f*sinf(j*M_PI/155):.047f*sinf(j*M_PI/30);
    city.tick(dt,0,0,a-prevA,b-prevB,16);prevA=a;prevB=b;
    auto eye=city.lens();
    float move=length(float3{prev.x-eye.x,prev.y-eye.y,prev.z-eye.z});
    if(!std::isfinite(move))throw std::runtime_error("Invalid camera");
    if(move>maxMove){maxMove=move;what=j;}
    prev=eye;
    if(!turn&&j%10==0){
     city.actors(j*dt+3.66f);
     float visible=0;
     for(auto& actor:city.traffic)if(actor.kind==5&&actor.key==64)visible=actor.data[1];
     minVisible=std::min(minVisible,visible);
     // Each time we return to the composed view after the handoff,
     // check the other guests in the actual room, not just the player.
     if(order==2&&j%60==0)for(const auto& actor:city.traffic){
      if(actor.kind!=5||actor.key==64||actor.data[0]==0)continue;
      if(hypotf(actor.x-x,actor.z-z)>3.26f)continue;
      nearby++;
      if(actor.data[1]<.999f){
       printf("%s fov%.0f step%d %.3f at %.3f %.3f from %.3f %.3f %.3f\n",name,fov,j,actor.data[1],actor.x,actor.z,eye.x,eye.y,eye.z);
       issues++;
      }
     }
    }
    frames++;
   }}
   if(!turn){
    const auto composed=city.lens();
    for(float crop:{1.f,.74f,1.5f,2.f,3.f,5.f}){
     city.p.fov=atanf(tanf(radians(30.f))/crop)*114.59156f;
     city.tick(dt,0,0,0,0,24);
     const auto& camera=city.lens();
     float mag=tanf(radians(composed.fov)*.5f)/tanf(radians(camera.fov)*.5f);
     if(!city.third||fabsf(mag-crop)>.0001f||length(camera.pos()-composed.pos())>.0001f){
      printf("%s %.1fx optical zoom drift %.4fm at %.1f deg, factor %.3f\n",name,crop,length(camera.pos()-composed.pos()),composed.fov,mag);issues++;
     }
     portraits++;
    }
   }
   // The diner can fade when a full turn passes through the narrow
   // gap behind the seat. Normal portraits should never fade.
   if(maxMove>(turn?.125f:.098f)||minVisible<.95f){
    printf("%s fov%.0f order%d step %d peak %.4fm visible %.3f\n",name,fov,order,what,maxMove,minVisible);issues++;
   }
   if(turn){turnPeak=std::max(turnPeak,maxMove);turns++;}
   else{peak=std::max(peak,maxMove);visibility=std::min(visibility,minVisible);passed++;}
  }}
  fflush(stdout);
 }}
 printf("%d nearby guests. %d seated zooms. ",nearby,portraits);
 printf("%d portraits, %d full turns, %d frames. Peak %.4fm / %.4fm. Portrait visibility %.3f. %d issues\n",passed,turns,frames,peak,turnPeak,visibility,issues);
 return issues||!passed;
}catch(std::exception& e){fprintf(stderr,"%s\n",e.what());return 2;}}}
