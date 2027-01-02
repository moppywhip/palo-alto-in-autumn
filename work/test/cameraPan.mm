// Obstructions can pull the camera several metres in the middle of a
// smooth drag without ever violating clearance. Check its velocity and
// angular response as well as the sweep through the actual street mesh.
#include "../mac/Renderer.hh"

struct Pan {
 const char* name;
 float x,z,yaw,turn,walk,side;
};

static void exercise(City& city,const Pan& pan,int hz){
 const float dt=1.f/hz;
 // Third person, no foot sway. The standing pivot is 26.4 cm below p.
 constexpr int flags=18;
 city.view(pan.x,pan.z,pan.yaw,.075f);
 city.load(60,3,true);
 // Allow the initial framing to settle for the same time at every rate.
 for(int i=0;i<hz*2/3;i++)city.tick(dt,0,0,0,0,flags);
 float3 prev=city.lens().pos(),velocity={},feet=city.p.pos();
 float radial=0,change=0;
 for(int i=0;i<7*hz;i++){@autoreleasepool{
  // Smooth start, smooth stop, then hold still for two seconds.
  const float t=i*dt,phase=std::min(1.f,t/5.f);
  const float turn=pan.turn*(1-cosf(6.2831853f*phase))*.2f*dt;
  const float yaw=city.p.a+turn;
  city.tick(dt,t<5?pan.side:0,t<5?pan.walk:0,turn,0,flags);
  const auto view=city.lens();
  const auto eye=view.pos(),pivot=city.p.pos()-float3{0,.264f,0};
  const float radius=length(eye-pivot);
  const float room=city.clearance(pivot,eye-pivot);
  if(!std::isfinite(radius)||room<0||(room<.995f&&radius>.37f))
   throw std::runtime_error("Missing sweep or obstructed camera");
  if(fabsf(atan2f(sinf(yaw-view.a),cosf(yaw-view.a)))>.005f)
   throw std::runtime_error("Camera drifted away from the input angle");
  auto v=(eye-prev)/dt,body=(city.p.pos()-feet)/dt;
  if(radius>.02f)radial=std::max(radial,fabsf(dot(v-body,(eye-pivot)/radius)));
  change=std::max(change,length(v-velocity));
  feet=city.p.pos();velocity=v;prev=eye;
 }}
 printf("%s %d Hz, peak radial speed %.2f m/s, largest frame velocity change %.2f m/s\n",
        pan.name,hz,radial,change);
 if(radial>12.5f||change>6.f)throw std::runtime_error("Sudden camera correction");
}

int main(){
 @autoreleasepool{try{
  auto dev=MTLCreateSystemDefaultDevice();
  if(!dev)return 2;
  City city(dev,@"build/ready");
  Renderer renderer(dev,city);
  if(city.campus.tiles.empty())throw std::runtime_error("Missing Stanford tiles");
  const Pan turns[]={
   {"Birch corner",-476.324f,2318.115f,2.399f,-.919f,1,0},
   {"College steps",-467.184f,2323.010f,1.48f,1.335f,.903f,.19f},
   {"Porch post",-466.714f,2327.083f,.806f,-4.93f,0,0},
   {"Cambridge bays",-435.615f,2403.202f,1.483f,2.74f,.799f,.112f},
   {"Quad arcade",-1872.837f,643.113f,2.724f,.113f,1,.369f},
   {"Stanford Theatre",-8.67f,-11.295f,3.117f,6.281f,0,0},
  };
  for(auto& pan:turns)for(int hz:{30,60,120})exercise(city,pan,hz);
  return 0;
 }catch(const std::exception& e){fprintf(stderr,"%s\n",e.what());return 1;}}
}
