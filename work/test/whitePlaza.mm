// Run in the prepared build directory after staging campus.bin.
// Use the public walking and seating controls, including both sides
// of each approach. No live audio device or display is necessary.
#include "../mac/Renderer.hh"
#include "../mac/Audio.hh"
#include <cassert>
#include <set>
int main(){
 @autoreleasepool{try{
  auto dev=MTLCreateSystemDefaultDevice();
  City city(dev,@"build/ready");
  Renderer r(dev,city);
  float2 center={-2079.081f,901.078f};
  std::set<std::pair<int,int>> chairs;
  int sweeps=0,blocked=0,entries=0;
  for(int j=0;j<4;j++){@autoreleasepool{
   float a=-.408504f+j*1.57079633f;
   float2 u={cosf(a),sinf(a)},v={-u.y,u.x};
   for(float side:{-1.7f,-1.2f,-.503f,-.11f,0.f,.192f,.631f,.871f,1.268f,1.744f}){
    for(int n:{33,62,157,292,553})for(int dir:{1,-1}){
     float last=CampusWalk::missing;
     for(int i=0;i<=n;i++){
      float t=float(dir==1?i:n-i)/n;
      float2 q=center+u*(3.f+8.f*t)+v*side;
      int finish;
      float y=city.campus.grade(q.x,q.y,last,&finish);
      if(y<0||(i==0&&dir==1&&(finish!=178||fabsf(y-10.156f)>.003f))||
         (i&&(y-last>.304f||last-y>.466f))||city.campus.solid(q.x,q.y,y,.268f)){
       if(blocked<6)fprintf(stderr,"Approach %d %.4f %.4f, grade %.3f from %.3f, %d\n",j,q.x,q.y,y,last,finish);
       blocked++;break;
      }
      last=y;
     }
     sweeps++;
    }
   }
   auto middle=center+u*4.f;
   city.view(middle.x,middle.y,a,0);
   assert(city.terrain==178);
   auto c=center+u*6.496f+v*6.407f;
   for(int k=-4;k<=4;k++){
    float angle=a+.77854f+.369f*k;
    float2 dir={cosf(angle),sinf(angle)};
    float2 approach=c+dir*1.916f;
    city.view(approach.x,approach.y,angle,-.06f);
    city.load(44,3,true);
    const auto before=city.p.pos();
    assert(!city.seated);
    if(!city.bench)continue;
    assert(city.sit()&&city.seated&&!city.atTable());
    for(int n=0;n<8;n++)city.tick(.016f);
    auto pose=city.lens().pos();
    assert(fabsf(pose.y-11.371f)<.194f&&dot(pose.xz-c,dir)>2.43f);
    chairs.insert({int(pose.x*10),int(pose.z*10)});
    assert(!city.sit()&&!city.seated);
    assert(length(city.p.pos()-before)<.037f);entries++;
   }
  }}
  for(int i=0;i<4;i++){
   NSData* data=Audio::effect(8,i);
   auto p=(const int16_t*)((const char*)data.bytes+44);
   int n=int((data.length-44)/2),clipped=0;float power=0;
   for(int j=0;j<n;j++){power+=sq(p[j]/32768.f);clipped+=(p[j]>32760||p[j]<-32760);}
   assert(clipped<2&&power/n>.00034f&&power/n<.05f);
  }
  printf("White Plaza %d sweeps, %d blocked, %d seats, %zu distinct views, 4 splash samples\n",sweeps,blocked,entries,chairs.size());
  return (blocked||entries!=28||chairs.size()!=28);
 }catch(const std::exception& e){fprintf(stderr,"White Plaza test failed: %s\n",e.what());return 1;}}
}
