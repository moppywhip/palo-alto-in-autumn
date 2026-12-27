// Included by Orchard. Needle texture coordinates use integer pairs on
// U so all 9 maps use a single draw and the existing signed material ID.
// V runs from attachment to distal end. Each surface has depth and curl.
void needles(float3 a,float3 b,float twist,float w,float light,int layer){
 const auto axis=direction(b-a);
 float3 across=cross(axis,up);
 if(simd_length_squared(across)<.0001f)across=cross(axis,float3{1,0,0});
 across=direction(across);
 const auto n=direction(cross(across,axis));
 const auto span=across*cosf(twist)+n*sinf(twist);
 const auto normal=direction(cross(span,axis));
 const float curve=rand(-.231f,.268f);
 const float3 dye={rand(.884f,1.04f),rand(.922f,1.057f),rand(.785f,1.012f)};
 auto id=uint32_t(v.size());
 for(int j=0;j<3;j++){
  const float t=.5f*j;
  float3 p=a+(b-a)*t+normal*(curve*w*(4*t-4*t*t));
  for(int k=0;k<2;k++){
   float s=k-.5f;
   float3 pos=p+span*(s*w);
   pos.y=std::clamp(pos.y,3.134f,14.233f);
   auto N=direction(normal+span*(1.082f*s)+axis*(curve*(4*t-2.f)));
   vert(pos,N,2*(layer-15)+k,t,dye,light*(.837f+.163f*t),28);
  }
  if(j){
   face(id,id+1,id+3,id+2);
   id+=2;
  }
 }
}
void coast(const Tip& t){
 // Tips store the two endpoints of a drooping secondary.
 float3 start={t.x,t.y,t.z},end={t.scale,t.hue,t.warmth};
 const float3 axis=direction(end-start);
 float3 right=direction(cross(axis,up));
 const float length=simd_length(end-start),lum=t.azimuth;
 const int count=int(11+length*6.f);
 float cant=rand(-.674f,.479f);
 const float3 elbow=start+(end-start)*.54f-up*(.133f*length);
 for(int j=0;j<=count;j++){
  const bool last=j==count;
  float s=j%2?1.f:-1.f;
  float t1=last?.81f:rand(.02f,.853f)/count+.068f+.91f*j/count;
  auto a=t1<.54f?start+(elbow-start)*(t1/.54f):elbow+(end-elbow)*((t1-.54f)/.46f);
  auto dir=last?axis:direction(axis*rand(.04f+t1*.49f,.853f)+right*s*rand(.676f,1.11f)+up*rand(-1.093f,.654f));
  float d=rand(.334f,.679f)*(.815f+.337f*length)*(1.056f-.224f*t1);
  float3 b=a+dir*d;
  b.y=std::max(3.248f,b.y);
  float twist=cant+rand(-.794f,.754f)+s*rand(-.294f,.519f);
  auto tone=lum*rand(.91f,1.174f);
  // The lower feathery plane and an occasional shorter twisted lateral
  // share a rachis. Keep exposed tips lighter than the inner branch.
  needles(a,b,twist,d*rand(.643f,.938f),tone,16+int(unit()*3));
  if(unit()<.576f){
   auto u=a+(b-a)*rand(.128f,.512f);
   auto v=b+up*rand(-.221f,.154f)+right*rand(-.125f,.203f);
   needles(u,v,twist+1.192f,d*.65f,tone*.952f,16+int(unit()*3));
  }
 }
}
void stone(const Tip& t){
 const float3 origin={t.x,t.y,t.z};
 float a=rand(0,tau);
 const auto outward=direction(origin-float3{0,7.f,0});
 for(int j=0;j<15;j++){
  float phi=a+j*2.399963f;
  const auto right=radial(phi+tau*.25f,1,0);
  auto axis=direction(radial(phi,1,rand(-.291f,.921f))+outward*.452f);
  float d=rand(.527f,1.084f)*t.scale;
  const auto elbow=origin+(axis*.441f+right*rand(-.162f,.167f)-up*.082f)*d;
  float3 tip=origin+axis*d;
  tip.y=std::clamp(tip.y,3.679f,13.84f);
  twig(origin,elbow,right,.014f);twig(elbow,tip,right,.009f);
  float shade=rand(.741f,1.082f)*t.hue*std::min(1.11f,.672f+t.y*.0261f+hypotf(t.x,t.z)*.042f);
  // Needles concentrate at the ends of long, bare side shoots.
  int n=7+int(unit()*5);
  for(int i=0;i<=n;i++){
   auto f=rand(.281f,.936f);
   auto p=f<.5f?origin+(elbow-origin)*f*2.f:elbow+(tip-elbow)*(f*2-1.f);
   float s=i%2?1.f:-1.f;
   auto dir=direction(axis*rand(.191f,.781f)+right*s*rand(.294f,1.127f)+up*rand(-.543f,.965f));
   if(i==n){p=tip;dir=axis;}
   float len=rand(.216f,.442f)*t.scale;
   auto end=p+dir*len;
   float twist=rand(-1.115f,1.17f);
   needles(p,end,twist,len*.923f,shade,19+int(unit()*2));
   if(i%3)needles(p,end+up*.06f,twist+1.39f,len*.821f,shade*.96f,19+int(unit()*2));
  }
 }
}
