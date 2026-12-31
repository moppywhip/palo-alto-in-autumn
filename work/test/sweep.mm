#include "../mac/Renderer.hh"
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
  // The hedge along Lincoln is sheared in sections, including a run
  // oblique to the sidewalk. Its clipped face leaves room to ride by.
  for(float angle:{0.f,-.347f,1.571f,2.943f}){
   float c=cosf(angle),s=sinf(angle);
   auto world=[&](float x,float z){return float3{c*x+s*z,0,c*z-s*x};};
   auto origin=float3{0,1.54f,0};
   Sweep along(origin+world(-2,.779f),world(4,0));
   along.hedge({},1.166f,2.713f,angle);
   require(along.best==along.length,"Camera caught the side of the hedge");
   Sweep through(origin+world(0,2),world(0,-4));
   through.hedge({},1.166f,2.713f,angle);
   require(fabsf(through.best-(2-.443f*1.166f-through.r))<.0001f,"Lens passed through hedge");
  }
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
   // Green Library faces a diagonal on the opposite side of the origin.
   // The unsigned offset in the UV must retain the negative world x.
   const float3 center={-1814.79525f,7.78f,938.30324f};
   const float3 track={.40204550f,0,.91561969f};
   const float3 normal={track.z,0,-track.x};
   Vertex entry={};entry.u=side*(22528.f+center.x);entry.v=22528.f+center.z;
   for(float d:{0.f,2.356f,3.74f}){
    MovingPanel panel;
    panel.update(entry,center+normal*d);
    const float reach=d<1.f?1.067f:d<3.f?.5335f:0.f;
    require(length(panel.moved(center)-(center+track*side*reach))<.002f,"East entrance rail or sensor shifted");
   }
  }
  require(crossing(float3{0,1.278f,3.77f},float3{0,0,-4.5f},-.585f,0,1.17f,8192,8192)>4.49f,"Ceiling fan grabbed the camera");
  // Compare the layered bounds with a full sweep. Hit the first and
  // last groups in each chunk, including the last unfilled chunk.
  {
   vector<Vertex> v;
   vector<uint32_t> idx;
   constexpr size_t faces=SightLines::span*SightLines::group/3*3+1;
   for(size_t k=0;k<faces;k++){
    const float x=2+float(k%7)*.43f,z=.875f*k;
    for(float3 pt:{float3{x,-1,z-.36f},float3{x,1,z-.36f},float3{x,0,z+.36f}}){
     Vertex a={};a.x=pt.x;a.y=pt.y;a.z=pt.z;a.mat=78;
     idx.push_back(uint32_t(v.size()));v.push_back(a);
    }
   }
   SightLines sight;
   for(size_t k=0;k<faces;k++){
    const float z=.875f*k;
    for(float shift:{0.f,.34f,.43f}){
     Sweep full(float3{0,.03f,z+shift},float3{6,0,0}),tree=full;
     for(size_t j=0;j<idx.size();j+=3)full.face(v[j].pos(),v[j+1].pos(),v[j+2].pos());
     sight.scan(tree,v.data(),idx.data(),unsigned(idx.size()));
     require(fabsf(tree.best-full.best)<.00001f,"Layered bounds skipped a lens contact");
    }
   }
   require(sight.chunks.size()==4,"Incomplete final group missing");
  }
  printf("PASS geometry, grouped lens sweep and moving panels\n");
  auto dev=MTLCreateSystemDefaultDevice();
  if(!dev||argc==1)return argc==1?0:2;
  City city(dev,@"build/ready");
  Renderer renderer(dev,city);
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
   if(count%31==0){
    // Moving within the prediction radius must agree with a fresh
    // search of the whole city, even after a jump between districts.
    float3 pivot=base+float3{3.44f,-.246f,-2.79f};
    float3 arm=delta*1.25f;
    float local=city.clearance(pivot,arm);
    city.vicinity.radius=-1;
    require(fabsf(city.clearance(pivot,arm)-local)<.000001f,"Changed contact after camera recenter");
   }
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
  // Walk through the approach to the marquee as filmed, including a
  // half-metre band of parallel paths. A hard contact with the green
  // lamp once moved the camera by 1.4 metres in just one frame.
  float worst=0;
  for(int rate:{24,30,60,120})for(float z:{-9.673f,-9.585f,-9.321f,-9.233f}){@autoreleasepool{
   city.view(33.018f,z,.098f,.231f);
   city.p.fov=59;
   city.load(65,3,true);
   float h=1.f/rate;
   for(int j=0;j<16;j++)city.tick(h,0,0,0,0,18);
   float3 last=city.lens().pos();
   auto eased=[](float t){return t*t*(3-2*t);};
   for(int j=0;j<5*rate;j++){@autoreleasepool{
    float turn=eased((j+1)*h*.2f)-eased(j*h*.2f);
    city.tick(h,0,1,-.123f*turn,.025f*turn,18);
    auto eye=city.lens().pos(),anchor=city.p.pos()-float3{0,.264f,0};
    auto advance=length(eye-last)*rate;
    worst=std::max(worst,advance);
    require(advance<3.21f,"A frame jumped on the theatre walk");
    require(length(eye-anchor)>3.72f,"A shoulder caught a post");
    require(city.clearance(anchor,eye-anchor)>.995f,"Theatre walk crosses a barrier");
    last=eye;
   }}
   require(city.p.x>42.9f,"Theatre test did not reach the lamp");
  }}
  printf("Marquee walk across four frame rates, peak camera speed %.3f m/s\n",worst);
  return 0;
 }catch(const std::exception& e){fprintf(stderr,"%s\n",e.what());return 1;}}
}
