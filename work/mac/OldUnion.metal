// Centre of the octagonal pool in old_union_site.py. The two water
// planes meet the foot of the urn and the inside of the rolled lip.
constant float3 unionPool=float3(-2099.65625f,10.794f,852.6851f);
constant float unionHead=12.426f-10.794f;
inline bool insideOldUnionPool(float3 p){
 float2 d=p.xz-unionPool.xz;
 return dot(d,d)<16.f;
}

// The shallow oval ribs show warm metal through the darker wet stem.
// The underside carries mineral streaks and a green bloom at the roll.
inline void unionBronze(float3 p,float t,thread float3& dye,thread float3& n,thread float& rough){
 float3 q=p-unionPool;
 float2 dir=normalize(q.xz);
 float2 st=dir*.66f+float2(.17f,.48f)*q.y;
 float fp=length(fwidth(st));
 float micro=1.f-smoothstep(.004f,.019f,fp);
 float grain=(noise(188.f*st)-.5f)*micro;
 float stain=noise(7.14f*st+noise(2.44f*st)*2.1f)+grain*.34f;
 float flutes=sin(24.f*atan2(dir.y,dir.x)+.094f*stain)*(1.f-smoothstep(.024f,.126f,fp));
 float wear=smoothstep(.89f,1.4f,q.y);
 float oxide=smoothstep(.422f,.825f,stain)*(.397f+.436f*wear);
 float lip=smoothstep(1.575f,1.628f,q.y);
 float3 bronze=mix(float3(.545f,.402f,.242f),float3(.731f,.591f,.417f),lip);
 bronze*=.846f+.24f*stain+.44f*grain+.108f*flutes;
 dye=mix(bronze,float3(.31f,.503f,.389f),oxide);
 float sheen=noise(17.5f*st+q.y*2.23f+t*.27f);
 rough=.277f+.09f*oxide+.135f*sheen-.095f*lip;
 n=normalize(n+float3(-dir.y,.014f,dir.x)*(.026f*flutes+.074f*grain));
}

inline void unionBasin(float3 p,constant Frame& f,thread float3& dye,thread float3& n,thread float& rough){
 float2 q=p.xz-unionPool.xz;
 const float t=f.eyeTime.w;
 bool upper=p.y>unionPool.y+1.f;
 float fp=length(fwidth(q));
 float fine=1.f-smoothstep(.004f,.041f,fp);
 float detail=1.f-smoothstep(.036f,.14f,fp);
 float2 current=float2(.679f,-.823f)*t;
 float2 wave=float2(noise(q*6.3f+current),noise(q.yx*5.6f-current))-.5f;
 float2 ripple=float2(noise(q*22.4f+3.14f*current),noise(q.yx*29.2f+wave-4.25f*current))-.5f;
 float r=length(q);
 float2 outward=q/max(r,.001f);
 // The lower pool is agitated on an annulus, not at the White Plaza
 // jet positions 52 metres away. Waves move both inwards and outwards.
 float gap=r-(upper?.064f:1.052f);
 float d=abs(gap)+dot(wave,outward)*.134f;
 float froth=exp(-d*d*(upper?123.f:25.f));
 float foam=froth*(.57f+.86f*ripple.y+.38f*wave.x);
 float pressure=sin(d*32.68f-9.53f*t)*exp(-1.8f*abs(d));
 float2 slope=.162f*detail*wave+(.136f+.438f*froth)*fine*ripple;
 slope+=outward*(gap>0?1.f:-1.f)*(.122f*pressure*detail);
 n=normalize(float3(slope.x,1.f,slope.y));
 float pigment=.38f+.46f*wave.y+.31f*ripple.x*fine;
 dye=mix(float3(.153f,.28f,.304f),float3(.344f,.49f,.512f),pigment);
 dye=mix(dye,float3(.835f,.931f,1.f),saturate(foam));
 rough=.144f+froth*.246f;
}

// Ninety-six positions around the lip, each with a handful of nearby
// launch angles. The time of flight to the basin is about 0.57 seconds.
// A photograph freezes both the descending water and the rebound.
vertex SprayQuad unionSpray(constant Frame& f [[buffer(0)]],uint index [[instance_id]],uint v [[vertex_id]]){
 uint jet=index%96u,id=index/96u,seed=37u*index+719u;
 float a=jetRandom(seed),b=jetRandom(seed+1u),c=jetRandom(seed+2u);
 float r=jetRandom(seed+3u),phase=jetRandom(seed+4u);
 float lane=jetRandom(jet*11u);
 float t=f.eyeTime.w;
 float angle=6.2831853f*(float(jet)+1.27f*lane)/96.f;
 float2 outward=float2(cos(angle),sin(angle)),across=float2(-outward.y,outward.x);
 bool core=id>=132u,impact=id>=88u&&!core;
 float height=core?unionHead:impact?0.f:unionHead-.017f;
 float vy=core?sqrt(19.62f*(.268f+.19f*a)):impact?sqrt(19.62f*(.014f+.109f*r*r)):-.063f;
 float duration=(vy+sqrt(vy*vy+19.62f*(core?0.f:height)))/9.81f;
 float age=fract(t/duration+phase),sec=age*duration;
 float2 jitter=outward*(a-b)+across*(c+r-1.f);
 float2 base=outward*(core?.033f:impact?1.052f:.998f);
 base+=jitter*(core?.025f:impact?.113f:.012f);
 float2 drift=outward*(.004f+.102f*lane)+jitter*(core?.17f:impact?.99f:.084f);
 float3 q=float3(base.x,height,base.y);
 float3 velocity=float3(drift.x,vy,drift.y);
 q+=sec*velocity;
 q.y-=4.905f*sec*sec;
 velocity.y-=9.81f*sec;
 float3 toEye=f.eyeTime.xyz-(unionPool+q);
 float glint=pow(saturate(dot(-normalize(toEye),f.sun.xyz)),5.f);
 float3 sky=f.sky.rgb*.68f+f.horizon.rgb*.446f;
 float3 light=sky+f.day.rgb*(.141f+.57f*glint+.083f*q.y);
 float flash=smoothstep(.73f,1.f,b)*(.86f+glint*1.1f);
 float3 radiance=light*float3(.831f,.922f,.984f)*(.624f+.475f*r+flash);
 float radius=(core?.014f:impact?.0079f:.0068f)*(.713f+.71f*r);
 float amount=core?.56f:impact?.38f:mix(.121f,.774f,lane);
 amount*=1.f-smoothstep(64.f,121.f,length(toEye));
 return projectDrop(f,v,toEye,velocity,radius,.0021f,age,radiance,amount);
}

// Narrow ceiling strips running across the lounge, with a separate
// contribution from each of the three tall doorways. Keep the bounce
// inside the walls so it cannot wash across the outdoor court.
inline float3 unionLight(float3 p,float3 n,float dusk){
 float2 q=poolLocal(p.xz);
 float depth=-q.y-77.814f;
 if(depth<0.f||depth>15.618f||abs(q.x)>6.617f)return 0.f;
 float3 localN=float3(dot(n.xz,whiteU),n.y,dot(n.xz,whiteV));
 float skylight=0.f;
 for(int j=-1;j<=1;j++){
  float3 d=float3(4.942f*float(j)-.013f-q.x,12.793f-p.y,depth+.118f);
  float r=dot(d,d);
  float facing=saturate(.151f+.883f*dot(localN,d)*rsqrt(.25f+r));
  skylight+=facing/(1.f+.132f*r);
 }
 float x=min(abs(abs(q.x)-.67f),abs(abs(q.x)-5.083f));
 float z=2.248f*(fract((depth-1.619f)/2.248f+.5f)-.5f);
 float wash=.155f+.236f/(1.f+.084f*x*x+.291f*z*z);
 float strips=wash*(.768f+.396f*localN.y)*(.603f+.47f*dusk);
 return skylight*(.452f-.334f*dusk)*float3(.98f,1.f,1.12f)+float3(1.f,.779f,.49f)*strips;
}

// West door frame in tresidder_site.py, measured from the change in
// direction at the foot of the wing. Positive z runs to the east patio.
constant float2 tresidderU=float2(-.74022173f,.67236284f);
constant float2 tresidderD=float2(.67236284f,.74022173f);
inline float2 tresidderCoord(float2 d){
 return float2(dot(d,tresidderU),dot(d,tresidderD));
}
constant float coffeeX[]={26.18f,29.029f,31.838f,35.351f};
constant float coffeeD[]={1.633f,4.883f,7.758f,10.820f,14.424f};
__attribute__((noinline)) float3 coffeeLight(float3 p,float3 n,float3 v,float3 base,float ao,int m,float dusk){
 float2 q=tresidderCoord(p.xz-float2(-2214.85014f,832.2588f));
 if(q.x<24.76f||q.x>37.942f||q.y<-.6f||q.y>16.48f)return 0.f;
 float h=p.y-13.269f;
 float2 N=tresidderCoord(n.xz);
 float3 normal=float3(N.x,n.y,N.y);
 float2 V=tresidderCoord(v.xz);
 float3 eye=float3(V.x,v.y,V.y);
 // The last light in each direction is attenuated before it leaves
 // the stencil. A camera crossing a table never switches a lamp on.
 float warm=0.f,gloss=0.f;
 int i0=clamp(int(floor((q.x-26.18f)/2.96f)),0,2);
 int j0=clamp(int(floor((q.y-1.633f)/3.19f)),0,3);
 for(int j=j0;j<=j0+1;j++)for(int i=i0;i<=i0+1;i++){
  float3 L=float3(coffeeX[i]-q.x,(i==3?2.731f:2.445f)+.051f*((i+j)%3)-h,coffeeD[j]-q.y);
  float r=dot(L,L);
  float edge=1.f-smoothstep(4.95f,7.29f,dot(L.xz,L.xz));
  L*=rsqrt(.021f+r);
  float strength=edge*(.042f+.958f*saturate(1.7f*L.y))/(.72f+.293f*r);
  warm+=strength*(.112f+.888f*saturate(dot(L,normal)));
  float3 H=eye+L;
  float c=saturate(dot(H,normal)*rsqrt(.001f+dot(H,H)));
  float lobe=powr(c,34.f);
  gloss+=strength*(.168f*lobe+.832f*lobe*lobe*lobe);
 }
 float sky=0.f;
 for(int i=0;i<2;i++){
  float d=(i?15.862f:0.f)-q.y;
  float y=1.839f-h;
  float facing=(y*n.y+d*N.y)*rsqrt(.88f+y*y+d*d);
  sky+=(.27f+.84f*saturate(facing))/(1.f+.212f*d*d);
 }
 // Diffuse bounce from the bar and portrait wall. The floor directly
 // under a slab sees much less of the nearest pendant than the aisle.
 float2 cell=float2(26.216f,4.307f)+float2(2.676f,3.205f)*clamp(round((q-float2(26.216f,4.307f))/float2(2.676f,3.205f)),0.f,2.f);
 float2 offset=(q-cell)*float2(1.f,1.074f);
 float cover=(1.f-smoothstep(.082f,.924f,dot(offset,offset)))*(1.f-smoothstep(.55f,.771f,h));
 float bar=smoothstep(34.61f,35.38f,q.x)*(1.f-smoothstep(1.27f,2.936f,abs(h-1.66f)));
 float wall=(1.f-smoothstep(24.91f,25.817f,q.x))*(.24f+.76f*saturate(N.x));
 float3 amber=float3(1.f,.785f,.581f);
 float3 fill=amber*(.114f+.167f*wall+.186f*bar+.711f*warm);
 fill+=float3(.92f,1.f,1.17f)*sky*(.283f-.241f*dusk);
 float polish=m==12?.087f:m==182?.418f:m==17?.211f:.029f;
 float reach=smoothstep(-.58f,.39f,min(q.y,15.874f-q.y));
 return (base*fill+amber*gloss*polish)*ao*reach*(1.f-.81f*cover);
}

// The shop illumination is confined to the ground-floor window bays.
// Use the measured gallery axes so the fill dies at each door sill and
// stays off the arcade, lawn and occupied terrace above the ceiling.
__attribute__((noinline)) float3 retailUnionLight(float3 p,float3 n,float3 v,float dusk,int m){
 float2 w=tresidderCoord(p.xz-float2(-2214.85014f,832.2588f));
 float2 u=tresidderU;
 float2 q=w;
 float span=53.576f;
 float floor=12.824f;
 float3 tint=float3(1.f,.91f,.813f);
 if(w.x>-.06f&&w.y>-.06f&&w.x<53.58f&&w.y<15.9f&&(w.x>5.06f||w.y<7.96f)){
  bool front=w.y<7.95f;
  if(!front){q=float2(53.576f-w.x,15.897f-.0006f*w.x-w.y);u=-u;}
  if(w.x>24.633f&&w.x<(front?36.79f:38.03f))return 0.f;
  if(front&&w.x<39.51f&&w.x>36.79f){
   if(w.y>1.781f)return 0.f;
   floor=13.676f;
  }else if(w.x>38.f){
   floor=front?(w.x<43.57f?13.902f:w.x<48.388f?14.215f:14.567f):(q.x<7.319f?14.398f:14.037f);
   tint=float3(.865f,.939f,1.f);
  }else if(front){
   floor=w.x<8.21f?12.824f:w.x<15.78f?12.856f:12.999f;
   if(w.x>15.78f)tint=float3(1.22f,1.183f,1.151f);
  }else{
   floor=q.x<34.91f?13.035f:12.865f;
   tint=q.x<34.91f?float3(1.22f,1.183f,1.151f):float3(1.084f,.812f,.565f);
  }
 }else{
  float2 d=p.xz-float2(-2207.90553f,847.42399f);
  u=float2(.91721705f,-.39838786f);
  q=float2(dot(d,u),dot(d,float2(u.y,-u.x)));
  span=36.667f;
  if(q.y>14.f){
   u=float2(.40033606f,.9163684f);
   d=p.xz-float2(-2225.15605f,808.66859f);
   q=float2(dot(d,u),dot(d,float2(u.y,-u.x)));
   span=25.743f;
   floor=q.x<6.44f?12.965f:q.x<12.848f?12.858f:12.805f;
  }else if(q.x<6.295f)tint=float3(1.084f,.812f,.565f);
 }
 if(q.y<=.1f||q.y>7.98f||q.x<0.f||q.x>span||p.y<floor-.17f)return 0.f;
 float2 inward=float2(u.y,-u.x);
 float boundary=smoothstep(.1f,.79f,q.y)*smoothstep(0.f,.43f,min(q.x,span-q.x));
 float sky=(.195f+.582f*saturate(-dot(n.xz,inward)))*(1.f-.91f*dusk)/(1.f+q.y*q.y*.184f);
 float2 d=float2(2.4f,3.72f)*(round((q-float2(1.19f,2.618f))/float2(2.4f,3.72f)));
 d+=float2(1.19f,2.618f)-q;
 float3 lamp=float3(0,17.f-p.y,0);
 lamp.xz=d.x*u+d.y*inward;
 float d2=dot(lamp,lamp);
 lamp*=rsqrt(max(.01f,d2));
 float transition=1.f-smoothstep(.72f,1.f,max(abs(d.x)/1.2f,abs(d.y)/1.86f));
 float spot=mix(saturate(n.y),saturate(dot(lamp,n)),transition);
 float soft=saturate(.68f+.43f*n.y);
 float hot=transition*pow(saturate(dot(lamp,reflect(-v,n))),18.f)*(m==12?.06f:.021f);
 float lo=(.223f+.196f*soft)+spot*.836f/(1.f+.326f*d2);
 return (tint*(lo+hot)+sky*float3(.729f,.833f,1.f))*boundary;
}
