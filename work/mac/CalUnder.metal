// The light pools follow the two surveyed paths. Only the ceiling row
// inside the blue crossing and the paired tubes at the station run all
// day. The street and train platforms above remain in the outdoor pass.
inline float3 calUnderLight(float3 p,float3 n,float3 rgb,float3 base,float ao){
 if(p.z<2510.f){
  float2 d=p.xz-float2(-207.284f,2492.719f);
  float2 along=float2(.99627734f,-.08620389f);
  float u=dot(d,along),v=abs(dot(d,float2(-along.y,along.x)));
  float end=min(u,46.2702f-u);
  float mask=smoothstep(-1.75f,1.6f,end)*(1.f-smoothstep(1.212f,1.388f,v));
  if(mask<=.0001f)return rgb;
  float h=p.y+3.062f-.004755f*u;
  float row=(fract(u/3.85585f)-.5f)*3.85585f;
  float pool=exp(-.871f*row*row-.396f*v*v);
  float spill=exp(-1.647f*row*row-1.7f*v-abs(2.43f-h)*2.68f);
  float portal=exp(-.312f*max(0.f,end));
  float3 sky=float3(.273f,.364f,.461f)*portal;
  float3 warm=float3(1.f,.903f,.744f)*(.25f+.241f*pool+.705f*spill);
  float3 fill=float3(.075f,.137f,.156f)+sky+warm;
  float3 cast=rgb*.368f+base*ao*fill;
  return mix(rgb,cast,mask);
 }
 if(p.z<2603.f||p.y>-.025f)return rgb;
 float u=p.x+201.575f;
 float v=abs(p.z-2632.961f+.01745f*u);
 float end=min(u,15.762f-u);
 float under=smoothstep(-1.41f,1.42f,end)*(1.f-smoothstep(1.414f,1.584f,v));
 if(under>.0001f){
  float row=fract(u/2.627f)-.5f;
  float side=abs(v-1.33f);
  float rail=exp(-side*2.16f-abs(p.y+1.917f)*2.863f);
  float strip=exp(-14.f*row*row);
  float portal=exp(-.497f*max(0.f,end));
  float3 warm=float3(1.104f,.872f,.535f);
  float3 sky=float3(.514f,.568f,.592f)*portal;
  float fall=.216f+.061f*strip+(.32f+1.03f*strip)*rail;
  rgb=mix(rgb,rgb*.384f+base*ao*(sky+warm*fall),under);
 }
 bool east=p.x> -194.f;
 float start=east?2609.222f:2608.026f;
 float len=east?19.461f:19.077f;
 float s=(p.z-start)/len;
 float dx=abs(p.x-(east?mix(-184.461f,-184.621f,s):mix(-203.8725f,-203.947f,s)));
 float roof=smoothstep(-.056f,.065f,min(s,1.f-s))*(1.f-smoothstep(1.114f,1.32f,dx));
 if(roof>.0001f){
  float slot=(fract(s*5.f)-.5f)*3.84f;
  float pool=exp(-.62f*slot*slot-.51f*dx*dx);
  float3 lamp=float3(.461f,.389f,.274f)*(.553f+.627f*pool);
  rgb=mix(rgb,rgb*.537f+base*ao*lamp,roof);
 }
 return rgb;
}
