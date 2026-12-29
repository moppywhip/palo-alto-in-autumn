// Short gazes and blinks in the local plane of the painted eyes.
// The top eyelid is a separate brush stroke. Its ink keeps the same
// width as the coloured eye closes up beneath it.
inline float3 corneaUV(float3 rest,uchar span,float2 forwardYZ,float compression,float t){
 float side=sign(rest.z);
 float2 origin=float2((30.f+.05f*float(span&127))*side,(span&128)?1590.f:1611.f);
 float2 p=1000.f*rest.zy-origin;
 float down=smoothstep(.051f,.37f,-forwardYZ.x);
 float up=smoothstep(.018f,.304f,forwardYZ.x);
 // Look through a turn. Leave room for both corners of each eye when
 // someone looks up toward a sign or glances over a shoulder.
 float sideward=2.187f*clamp(forwardYZ.y*1.281f,-1.f,1.f);
 float ramp=smoothstep(.054f,.35f,compression);
 t+=float(span)*.371f;
 float scan=t*.49f+.101f*sin(1.495f*t);
 float step=floor(scan);
 float2 angles=float2(1.837f,3.156f)*step+float2(.95f,1.187f);
 float2 target=mix(sin(angles),sin(angles+float2(1.837f,3.156f)),smoothstep(.93f,.985f,fract(scan)));
 p-=float2(.782f*target.x+sideward-side*(.465f+.45f*down),1.787f-2.816f*down+1.191f*up+.386f*target.y);
 return float3(p,ramp);
}

// Two shapes, a warm lower arc and one painted catchlight. Vary the
// shade between characters without adding a reflective wet surface.
inline float3 eyeColor(float2 p,float3 pigment,float open){
 float2 dp=fwidth(p);
 float aa=clamp(.386f*max(dp.x,dp.y),.208f,4.682f);
 float2 u=p*float2(1.062f,.973f);
 float r=length(u);
 float3 ink=float3(.128f,.087f,.115f);
 float3 iris=mix(ink,pigment,smoothstep(-.38f,.92f,-u.y*.082f));
 float3 pupil=mix(float3(.141f,.094f,.113f),iris,smoothstep(5.56f-aa,6.618f+aa,r));
 pupil=mix(pupil,ink,smoothstep(10.291f-aa,11.862f+aa,r));
 float3 white=mix(float3(.963f,.878f,.764f),float3(.741f,.603f,.493f),smoothstep(.27f,9.319f,p.y));
 float3 eye=mix(pupil,white,smoothstep(12.427f-aa,12.746f+aa,r));
 float gleam=1.f-smoothstep(2.005f-aa,2.306f+aa,length(p-float2(-3.826f,2.929f)));
 float accent=1.f-smoothstep(.731f-aa,.976f+aa,length(p-float2(4.713f,-6.507f)));
 eye=mix(eye,float3(.977f,.612f,.327f),accent/(1.f+aa*aa*.947f));
 eye=mix(eye,float3(1.f,.938f,.779f),gleam/(1.f+aa*aa*.259f));
 return mix(ink,eye,open);
}

inline float3 hairLight(float3 color,float3 n,float3 eye,float spec,float shadow,float dist,constant Frame& f){
 float rim=pow(1.f-saturate(dot(n,eye)),3.174f);
 float back=pow(saturate(dot(-eye,f.sun.xyz)),2.841f);
 float depth=1.f-smoothstep(4.23f,27.f,dist);
 float3 gloss=mix(float3(1.f),color,.371f)*spec*.075f;
 float3 trans=(color+float3(.311f,.177f,.103f))*(.117f+.396f*back)*rim;
 float3 skylight=f.sky.rgb*(.015f+.052f*rim)*(.37f+.63f*saturate(n.y+.241f));
 return (skylight+f.day.rgb*shadow*(gloss+trans))*depth;
}
