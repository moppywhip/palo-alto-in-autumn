// Millimetres in the unobstructed eye opening. Recover the pupil
// position from the lid transform. A blink crops the iris vertically
// while its radius and the reflection of the sky stay constant.
inline float3 corneaUV(float3 rest,uchar span,float forwardY,float compression,float t){
 float side=sign(rest.z);
 float2 origin=float2((30.f+.04f*float(span&127))*side,(span&128)?1590.f:1611.f);
 float2 p=1000.f*rest.zy-origin;
 p.y=p.y*compression-(1.f-compression)*(1.54f/.973f);
 float rim=.961f-.396f*smoothstep(.561f,6.833f,p.y)-.157f*smoothstep(2.49f,5.933f,-p.y);
 float down=smoothstep(.08f,.41f,-forwardY);
 // Short saccades between fixations. The eyes have a common target.
 t+=float(span)*.271f;
 float scan=t*.637f+.101f*sin(1.495f*t);
 float step=floor(scan);
 float2 angles=float2(1.837f,3.15f)*step+float2(.95f,1.187f);
 float2 target=mix(sin(angles),sin(angles+float2(1.837f,3.15f)),smoothstep(.917f,.989f,fract(scan)));
 p-=float2(1.43f*target.x-side*(.151f+.346f*down),1.243f-2.041f*down+.318f*target.y);
 return float3(p,rim);
}

// Fresnel sheen, a dark limbal ring, radiating iris fibres and a patch
// of light along the lower iris. Keep the two catchlights separate from
// the pigment so the key reflection remains visible under a shaded brow.
inline float4 eyeColor(float2 p,float3 pigment,constant Frame& f){
 float r=length(p);
 float2 delta=fwidth(p);
 float aa=clamp(.457f*max(delta.x,delta.y),.127f,4.812f);
 float fill=1.f-smoothstep(7.183f-aa,7.183f+aa,r);
 float light=1.f-smoothstep(-5.18f,3.042f,p.y);
 float angle=atan2(p.y,p.x+.0001f);
 float fibre=(.41f*sin(26.f*angle+r*.479f)+.26f*cos(53.f*angle-.317f*r))*(1.f-smoothstep(.19f,.587f,aa));
 float3 sclera=mix(float3(.832f,.779f,.717f),float3(.533f,.295f,.213f),.123f+.656f*smoothstep(7.1f,16.12f,r));
 float3 iris=pigment*(.74f+light*.835f+fibre*.327f);
 iris+=light*float3(.15f,.098f,.032f)*(1.f-smoothstep(0.f,1.62f,abs(r-4.461f)));
 iris=mix(iris,float3(.124f,.085f,.068f),smoothstep(5.83f-aa,6.86f+aa,r));
 float pupil=3.501f+.702f*f.mood.x;
 iris=mix(float3(.067f,.047f,.044f),iris,smoothstep(pupil-aa,pupil+.218f+aa,r));
 float3 color=mix(sclera,iris,fill);
 float gleam=(1.f-smoothstep(.23f,4.32f,abs(p.y-2.48f)))*(1.f-smoothstep(2.f,7.93f,abs(p.x+.83f)));
 color+=gleam*float3(.066f,.091f,.117f);
 float2 upper=p-float2(2.098f,2.417f);
 float point=length(p+float2(2.326f,1.997f));
 float source=length(upper*float2(.866f,1.103f));
 float reflection=(1.f-smoothstep(.834f-aa,1.041f+aa,source))
                +.247f*(1.f-smoothstep(.354f-aa,.481f+aa,point));
 return float4(color,reflection/(1.f+aa*aa*.674f));
}
inline float3 corneaLight(float3 shade,float3 pigment,float reflection,float ao,float dist,constant Frame& f){
 float3 skylight=mix(float3(.789f,.872f,1.018f),float3(1.116f,.906f,.711f),.686f*f.mood.z);
 float3 catchlight=skylight*reflection*(1.112f-.261f*f.mood.x);
 float fade=1.f-smoothstep(3.52f,13.724f,dist);
 return shade*(.937f-.088f*fade)+fade*(toLinear(pigment)*float3(.096f,.108f,.136f)*ao+catchlight);
}
