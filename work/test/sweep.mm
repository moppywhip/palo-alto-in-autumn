#include "../mac/City.hh"
static void require(bool ok,const char* why){if(!ok)throw std::runtime_error(why);}
int main(int argc,char** argv){
 @autoreleasepool{try{
  // Exercise both windings and approaches to the face, a slanted edge,
  // a tangent at a vertex, and a bench below a moving orbit.
  float3 a={2,-1,-1},b={2,1,-1},c={2,0,1};
  for(int i=-160;i<=160;i++){
   float z=i*.005f;
   Sweep v(float3{0,0,z},float3{4,0,0},.16f),w(float3{4,0,z},float3{-4,0,0},.16f);
   v.face(a,b,c);w.face(c,b,a);
   require(fabsf(v.best-1.84f)<.00001f&&fabsf(w.best-1.84f)<.00001f,"Missed one side of a pane");
  }
  Sweep edge(float3{0,1.101f,-1},float3{4,0,0},.18f);
  edge.face(c,b,a);
  require(fabsf(edge.best-(2-sqrtf(.18f*.18f-.101f*.101f)))<.00002f,"Missed vertex");
  Sweep bar(float3{0,.602f,0},float3{4,0,0},.16f);
  bar.face(a,b,c);
  require(bar.best<2&&bar.best>1.84f,"Missed oblique edge");
  Sweep clear(float3{0,1.4f,0},float3{4,.315f,0},.16f);
  clear.face(a,b,c);
  require(clear.best==clear.length,"Retracted over low furniture");
  // The 1.17 m luggage shop entry lets the following lens cross the
  // open leaf while clearing the frame. Aim across the swept part of
  // each door where the closed-pane bounding box is out of the ray.
  auto crossing=[](float3 from,float3 delta,float x,float z,float width,float u,float v){
   Vertex leaf[4]={};
   for(int k=0;k<4;k++){
    Vertex& a=leaf[k];a.u=u;a.v=v;a.mat=78;
    a.x=x+(k&1?width:0);a.z=z;a.y=(k&2?2.17f:.06f);
   }
   uint32_t idx[6]={0,1,2,1,3,2};
   SightLines sight;
   Sweep ray(from,delta);
   sight.scan(ray,leaf,idx,6);
   return ray.best;
  };
  for(float side:{-1.f,1.f}){
   const float u=side*(4096.f+side*.585f);
   auto cross=crossing(float3{0,1.63f,.91f},float3{1.726f*side,0,0},-.585f,0,1.17f,u,4096.f);
   require(cross>.42f&&cross<.457f,"Lens through the rotated door");
   auto through=crossing(float3{0,1.63f,-1.275f},float3{0,0,2.601f},-.585f,0,1.17f,u,4096.f);
   require(through>2.6f,"Closed door left its original collision surface");
   const float tag=14336.f;
   const float x=side>0?0.f:-1.029f;
   float slide=crossing(float3{1.314f*side,1.373f,.623f},float3{0,0,-1.39f},x,0,1.029f,tag*side,tag+.001f);
   require(slide>.481f&&slide<.49f,"Lens through a retracted sliding door");
   float gap=crossing(float3{0,1.33f,.832f},float3{0,0,-1.198f},x,0,1.029f,tag*side,tag+.001f);
   require(gap>1.197f,"Clear sliding doorway obstructed");
  }
  require(crossing(float3{0,1.278f,3.77f},float3{0,0,-4.5f},-.585f,0,1.17f,8192,8192)>4.49f,"Ceiling fan grabbed the camera");
  printf("PASS geometry and moving panels\n");
  auto dev=MTLCreateSystemDefaultDevice();
  if(!dev||argc==1)return argc==1?0:2;
  City city(dev,@"build/ready");
  auto start=seconds();
  double sweep=0;
  const float dt=1.f/60;
  int count=0,retracted=0,clipped=0,low=0;
  auto verify=[&](float da,float db,bool street=false){
   auto t=seconds();city.tick(dt,0,0,da,db,16,2);sweep+=seconds()-t;
   auto& q=city.lens();require(city.third&&std::isfinite(q.y)&&q.fov>=46,"Bad lens position");
   auto off=q.pos()-city.p.pos();
   require(length(off)<5.9f,"Escaped max arm length");
   if(length(off)<1.1f)retracted++;
   auto base=city.p.pos()-float3{0,.264f,0},delta=q.pos()-base;
   if(street&&length(off)<2.06f)low++;
   auto fraction=city.clearance(base,delta);
   if(fraction<.995f&&length(delta)>.37f){
    if(clipped<5)printf("Crosses %.3f of %.3f m at %s facing %.3f\n",fraction,length(delta),vecString(city.p.pos()).UTF8String,city.p.a);
    clipped++;
   }
   count++;
  };
  for(int i=0;i<city.places.count;i++){@autoreleasepool{
   city.go(i);city.load(58,3,true);
   verify(0,0,true);
   printf("Place %2d   %.2fm  %s\n",i,length(city.p.pos()-city.lens().pos()),city.where.UTF8String);
   for(int j=0;j<360;j++){@autoreleasepool{verify(.017453293f,cosf(j*.0349066f)*.018f);}}
  }}
  require(low==0,"Tight landing");
  printf("Wide orbits %d, under 1.1 m %d, inset %d\n",count,retracted,clipped);
  int r=retracted,old=count,was=clipped;
  city.go(0);require(city.guide(8)==1,"Failed to start");
  float3 last={1e6f,0,0};
  for(int i=0;city.guiding&&i<40000;i++){@autoreleasepool{
   if(length(city.p.pos()-last)>28){
    city.load(59,3,true);last=city.p.pos();
   }
   verify(0,0);
  }}
  printf("Guide %d, under 1.1 m %d, inset %d, mean tick %.3f ms in %.1f s\n",count-old,retracted-r,clipped-was,1000*sweep/count,seconds()-start);
  require(city.arrival==8,"Did not arrive");
  require(clipped==0,"Lens may cross obstruction");
  return 0;
 }catch(const std::exception& e){fprintf(stderr,"%s\n",e.what());return 1;}}
}
