#pragma once
// All trees of a given habit and seed share one canopy mesh. The standing
// branches and twigs are the same as in the coarser models. At street level
// each bud grows short forked shoots with a blade attached at each node.
struct Orchard {
 struct Tip{float x,y,z,scale,hue,warmth,azimuth;};
 static_assert(sizeof(Tip)==7*sizeof(float));
 uint32_t seed;
 int kind;
 vector<Vertex> v;
 vector<uint32_t> ix,wood,sprays;
 shared_ptr<CanopySteps> cuts=make_shared<CanopySteps>();
 const float3 up={0,1,0};
 static constexpr float tau=6.283185307f;
 Orchard(int k,int variant,const Geom& tree,int count):seed(160761+37*k+variant*1441),kind(k){
  auto old=tree->verts();auto index=tree->index();
  v.reserve(tree->num+count*995);ix.reserve(tree->count+count*2097);
  v.assign(old,old+tree->num);
  for(int i=0;i<tree->count;i+=3){
   int mat=old[index[i]].mat;
   auto& group=mat>=25&&mat<=28?sprays:wood;
   group.insert(group.end(),index+i,index+i+3);
  }
 }
 float unit(){
  seed=seed*1664525u+1013904223u;
  return float(seed>>8)/16777216.f;
 }
 float rand(float a,float b){return a+(b-a)*unit();}
 float3 radial(float az,float r,float h){return float3{r*cosf(az),h,r*sinf(az)};}
 static float3 direction(float3 u){return u*simd_rsqrt(std::max(1.e-10f,simd_length_squared(u)));}
 static uint8_t pack(float x){return uint8_t(sat(x)*255.f+.5f);}
 void vert(float3 p,float3 n,float u,float t,float3 rgb,float ao,int m){
  v.push_back({p.x,p.y,p.z,u,t,pack(rgb.x),pack(rgb.y),pack(rgb.z),uint8_t(std::min(255.f,ao*222.f)),
   int8_t(n.x*126),int8_t(n.y*126),int8_t(n.z*126),int8_t(m)});
 }
 void face(uint32_t a,uint32_t b,uint32_t c,uint32_t d){
  ix.push_back(a);ix.push_back(b);ix.push_back(c);
  ix.push_back(a);ix.push_back(c);ix.push_back(d);
 }
 void twig(float3 a,float3 b,float3 tangent,float thickness){
  auto i=uint32_t(v.size());
  const auto along=direction(b-a);
  auto d=direction(cross(tangent,along)),e=cross(along,d);
  const float3 color={.339f,.243f,.152f};
  for(float3 side:{d,e}){
   auto n=cross(side,along);
   vert(a-side*thickness,n,0,0,color,.84f,125);
   vert(a+side*thickness,n,1,0,color,.84f,125);
   vert(b+side*thickness*.53f,n,1,1,color,.95f,125);
   vert(b-side*thickness*.53f,n,0,1,color,.95f,125);
   face(i,i+1,i+2,i+3);i+=4;
  }
 }
 int specimen(float age){
  if(kind==8)return 26+int(unit()*3);
  if(kind==1)return 29+int(unit()*3);
  if(kind==5)return 32+int(unit()*2);
  if(kind==11)return 34+int(unit()*2);
  if(kind==15)return 36+int(unit()*2);
  if(kind==16)return 38+int(unit()*2);
  if(kind==18)return 40+int(unit()*3);
  if(kind==17)return 43+int(unit()*2);
  if(kind==0||kind==6){
   if(age<.12f)return 16+int(unit()*2);
   if(age>.884f)return 23+int(unit()*3);
   if(age>.739f)return 9+int(unit()*3);
   return int(unit()*9);
  }
  if(kind==3)return unit()<.771f?12+int(unit()*2):18+int(unit()*3);
  if(kind==10||kind==14)return unit()<.54f?14+int(unit()*2):18+int(unit()*3);
  return age>.562f?21+int(unit()*2):18+int(unit()*3);
 }
 // V is measured away from the end of the petiole. Keep the attachment
 // point fixed when the scanned leaf is asymmetric and when it folds.
 void blade(float3 root,float3 dir,float3 norm,float size,float age,float shade){
  static const float ox[]={.506,.528,.468,.520,.458,.534,.529,.619,.476,.679,.314,.313,.522,.412,.456,.648,.429,.428,.553,.509,.523,.67,.563,.629,.488,.448};
  static const float oy[]={.055,.057,.041,.061,.057,.035,.055,.049,.018,.063,.033,.008,.094,.154,.07,.008,.086,.008,.055,.055,.037,.064,.018,.051,.137,.063};
  static const float studies[]={1.061f,1.061f,1.061f,1.041f,1.041f,1.041f,.549f,.549f,.249f,.249f,.734f,.734f,.668f,.668f,.737f,.737f,.737f,.584f,.584f};
  int j=specimen(age),m=j>=26?99:99+j;
  const float extra=j>=26?2.f*(j-25):0;
  const float aspect=j>=26?studies[j-26]:j<12||j==16||j==17?1.f:j<23?.667f:.5f;
  size*=rand(.761f,1.19f)*(kind==0?1.091f:kind==5?1.204f:kind==1?.93f:kind==10?.819f:kind==15?1.644f:kind==17?.82f:kind==16?.657f:kind==8?.83f:kind==11?1.437f:1.f);
  float width=size*aspect*rand(.86f,1.127f);
  float3 axis=direction(dir);
  float3 side=direction(cross(axis,norm));
  float3 normal=cross(side,axis);
  const float fold=rand(-.372f,.489f);
  const float curl=rand(-.216f,.244f);
  auto base=root-axis*(size*(j>=26?.016f:oy[j]));
  auto i=uint32_t(v.size());
  auto dye=float3{1,1,1}*rand(.866f,1.f);
  for(int l=0;l<3;l++){
   float u=.5f*l;
   float t=u-(j>=26?.5f:ox[j]);u+=extra;
   float3 p=base+side*t*width+normal*(fold*std::abs(t)*width);
   float3 n=normal-side*(fold*(l-1));
   vert(p,direction(n-normal*.006f+axis*curl),u,0,dye,shade*.824f,m);
   vert(p+axis*size+normal*(curl*size*.466f),direction(n-axis*curl),u,1,dye,shade,m);
  }
  face(i,i+2,i+3,i+1);face(i+2,i+4,i+5,i+3);
 }

 #include "Needles.inc"
 void cluster(const Tip& t){
  if(kind==4){coast(t);return;}
  if(kind==12){stone(t);return;}
  const float3 point={t.x,t.y,t.z};
  const int arms=kind==0?12:kind==3?13:11;
  float3 outward=direction(point-float3{0,7.13f,0});
  const float fall=sat(.403f+t.warmth+t.y*.009f+rand(-.277f,.221f));
  float brightness=(.624f+t.y*.017f+hypotf(t.x,t.z)*.035f)*t.hue;
  float first=rand(0,tau);
  for(int i=0;i<arms;i++){
   float a=first+i*2.399963f+rand(-.318f,.318f);
   float slope=rand(-.808f,.836f);
   auto right=radial(a+tau*.25f,1,0);
   auto axis=direction(radial(a,sqrtf(1-slope*slope),slope)+outward*.437f);
   float reach=t.scale*rand(.594f,1.074f);
   float3 elbow=point+(axis*.467f+right*rand(-.13f,.13f)+up*rand(-.119f,.119f))*reach;
   float3 end=point+axis*reach;
   end.y=std::clamp(end.y,2.767f,14.07f);
   twig(point,elbow,right,.0083f);twig(elbow,end,right,.0049f);
   float age=sat(fall+rand(-.191f,.183f));
   float len=std::clamp(t.scale*.186f,.165f,.241f);
   float phase=rand(-.433f,.433f);
   float shade=std::clamp(brightness*rand(.851f,1.117f),.57f,1.142f);
   int n=(kind==15?7:kind==16?18:kind==8?15:kind==5?11:12)+int(unit()*5);
   for(int j=0;j<n;j++){
    float p=(j+rand(.04f,.91f))/n;
    float k=.111f+.889f*p;
    auto S=k<.5f?point+(elbow-point)*k*2.f:elbow+(end-elbow)*(2*k-1);
    float sign=j%2?1.f:-1.f,roll=phase+rand(-.879f,.872f);
    float3 transverse=right*(cosf(roll)*sign)+up*sinf(roll);
    float3 dir=axis*rand(.093f+p*.36f,.718f+p*.42f)+transverse*rand(.549f,1.091f)+up*rand(-.576f,.412f);
    // Vary torsion leaf by leaf. Most blades receive light from above,
    // with a small number of pendent and overturned blades at the tips.
    auto normal=up*rand(.39f,1.392f)+right*rand(-.91f,.91f)+outward*.27f+axis*rand(-.674f,.712f);
    blade(S,dir,normal,len,sat(age+rand(-.201f,.201f)),shade);
   }
   blade(end,axis+right*rand(-.51f,.51f),up+right*.35f,len,age,shade);
  }
 }
 // One buffer holds fine shoots, the common woody skeleton, then
 // coarse sprays in the same shuffled order. Every quality step is a
 // single contiguous draw, replacing a few terminal branches at a time.
 void populate(const Tip* tips,int count){
  constexpr int bins=CanopySteps::bins;
  const int stride=kind==4?4*4*3:9*2*3;
  if(size_t(count)*stride!=sprays.size())throw std::runtime_error("Shoot and spray counts differ.");
  vector<int> order;
  for(int i=0;i<count;i++){
   order.push_back(i);
   std::swap(order.back(),order[int(unit()*(i+1))]);
  }
  int done=0;
  for(int i=0;i<=bins;i++){
   const int last=i*count/bins;
   while(done<last)cluster(tips[order[done++]]);
   cuts->start[bins-i]=uint32_t(ix.size());
  }
  ix.insert(ix.end(),wood.begin(),wood.end());
  done=0;
  for(int i=0;i<=bins;i++){
   const int last=i*count/bins;
   while(done<last){
    auto start=sprays.begin()+stride*order[done++];
    ix.insert(ix.end(),start,start+stride);
   }
   cuts->size[bins-i]=uint32_t(ix.size())-cuts->start[bins-i];
  }
 }
 Geom finish(id<MTLDevice> gpu,const Geom& tree){
  const auto g=make_shared<Mesh>();
  g->num=uint32_t(v.size());g->count=cuts->size[CanopySteps::bins];g->detail=cuts;
  g->v=[gpu newBufferWithBytes:v.data() length:v.size()*sizeof(Vertex) options:MTLResourceStorageModeShared];
  g->i=[gpu newBufferWithBytes:ix.data() length:ix.size()*sizeof(uint32_t) options:MTLResourceStorageModeShared];
  if(!g->v||!g->i)throw std::runtime_error("Leaf mesh allocation failed.");
  g->center=tree->center;g->radius=tree->radius+1;
  return g;
 }
};

