// Per-pixel direct light from individual fixtures. The baked field also
// contains the broad bounce from these surfaces. This sharper term adds
// direction to faces, tableware, reflective trim and the undersides of beams.
struct Fixture {float4 point;float4 intensity;};
#include "LampGrid.inc"
inline void fixtureLight(float3 p,float3 n,float3 eye,float ao,int m,
                         thread float3& ambient,thread float3& specular){
 float edge=0;
 ushort2 span=localLamps(p,edge);
 if(!span.y)return;
 bool metal=m==17||m==19;
 float glossy=metal?.39f:m==128?.348f:m==76?.034f:m==80||m==95||m==96?.09f:.013f;
 float exponent=metal?41.f:m==128?59.f:m==76?15.f:21.f;
 float3 fill=0,shine=0;
 for(uint i=span.x;i<uint(span.x)+span.y;i++){
  Fixture lamp=lamps[lampKeys[i]];
  float3 d=lamp.point.xyz-p;
  float r2=dot(d,d),f=max(0.f,1.f-r2*lamp.point.w);
  if(f<=0.f)continue;
  float3 l=d*rsqrt(max(r2,.0001f));
  float facing=saturate(dot(l,n));
  float falloff=f*f*(2.86f/(1.f+.924f*r2));
  float3 energy=lamp.intensity.rgb*falloff;
  fill+=energy*(.17f+.96f*facing);
  float3 h=eye+l;
  float nh=saturate(dot(n,h)*rsqrt(max(dot(h,h),.0001f)));
  shine+=energy*facing*pow(nh,exponent);
 }
 ambient+=edge*ao*fill;
 specular+=edge*glossy*ao*shine;
}
