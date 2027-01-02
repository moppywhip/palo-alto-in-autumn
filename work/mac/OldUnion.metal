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
