// Exercise the real third-person camera beside fixed barriers. Test the
// same input patterns from each landing, including strafe, rotation,
// riding diagonally and pushing against a wall. Run after a native build.
#include "../mac/City.hh"

int main(int argc,char **argv){
 @autoreleasepool{try{
  auto dev=MTLCreateSystemDefaultDevice();
  if(!dev)return 2;
  City city(dev,@"build/ready");
  const int rate=argc>1?atoi(argv[1]):60;
  if(rate<24||rate>240)return 2;
  const int frames=6*rate;
  const float dt=1.f/rate;
  int tests=0,clips=0,jumps=0,large=0,bikeJumps=0;
  double distance=0,start=seconds(),tick=0;
  float peak=0,bikePeak=0;
  for(int i=0;i<city.places.count;i++)for(int k=0;k<8;k++){@autoreleasepool{
   city.go(i);city.load(58,3,true);
   for(int j=0;j<16;j++)city.tick(dt,0,0,0,0,16);
   float3 last=city.lens().pos();
   const bool bike=k%4==2;
   const float forward=k<4?1:-1;
   const float strafe=k%4==0?0:k%4==1?.37f:bike?-.41f:1.f;
   const float turn=k%4==0?0:k%4==1?-.0025f:bike?.0035f:.011f;
   tests++;
   for(int j=0;j<frames;j++){@autoreleasepool{
    if(bike&&(j+1)%((rate*5)/3)==0)city.load(63,3,true);
    float a=float(j)/frames;
    float yaw=turn*forward*(1-cosf(a*6.283185f))*(60.f/rate);
    auto p=city.p.pos();
    auto before=seconds();
    // Suppress the first-person foot sway so this reconstruction of
    // the camera pivot is exact, including when riding.
    city.tick(dt,strafe,forward,yaw,0,bike?19:18);
    tick+=seconds()-before;
    auto eye=city.lens().pos();
    distance+=length(city.p.pos()-p);
    auto anchor=city.p.pos()-float3{0,bike?.306f:.264f,0};
    float step=length(eye-last);
    if(!std::isfinite(step))throw std::runtime_error("Nonfinite camera position");
    peak=std::max(peak,step);
    if(step>.5f)large++;
    if(bike){
     bikePeak=std::max(bikePeak,step);
     if(step>.5f)bikeJumps++;
    }
    bool crossed=length(eye-anchor)>.37f&&city.clearance(anchor,eye-anchor)<.995f;
    bool jumped=step>1.f;
    if((crossed||jumped)&&clips+jumps<12)
     printf("Place %d input %d frame %d step %.3f m at %s%s\n",i,k,j,step,vecString(city.p.pos()).UTF8String,crossed?" crosses geometry":"");
    clips+=crossed;jumps+=jumped;
    last=eye;
   }}
  }}
  printf("%d walks and rides, %d frames, %.1f m at %d fps, %.3f ms/tick in %.2f s\n",tests,tests*frames,distance,rate,1e3*tick/(tests*frames),seconds()-start);
  printf("Over 0.5 m %d, over 1 m %d, peak step %.4f m, crossings %d\n",large,jumps,peak,clips);
  printf("Bicycle peak %.4f m, over 0.5 m %d\n",bikePeak,bikeJumps);
  // A different sample rate can place more of a fast turn in one frame.
  if(clips||(rate==60&&jumps)||(rate>=60&&rate<=144&&bikeJumps))return 1;
  return 0;
 }catch(const std::exception& e){fprintf(stderr,"%s\n",e.what());return 1;}}
}
