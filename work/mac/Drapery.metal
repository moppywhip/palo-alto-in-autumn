// The per-opening address and pane size live in the UV offset. Vertex
// colour still describes the tint. The lighting is evaluated from the
// room side of the glass, then combined with the reflected street.
inline float3 curtainedWindow(float2 uv,float3 n,float3 eye,float3 base,int m,float warmth){
 if(any(uv>-.5f))return base*float3(.224f,.24f,.267f);
 int2 bits=int2(floor(-.5f*uv+.75f))-1;
 float2 st=uv+2.f*(float2(bits)+1.f);
 float2 size=.05f*float2(bits&int2(127));
 int address=(bits.x>>7)+((bits.y>>7)<<3);
 float key=(float(address)+.5f)/64.f;
 float2 variant=fract((float(address)+.001f)*float2(.3819f,.7272f)+float2(.12f,.095f));
 float facing=max(.18f,abs(dot(eye,n)));
 float2 along=float2(dot(eye,float3(n.z,0,-n.x)),eye.y)/facing;
 float2 aperture=(st-.5f)*size;
 float2 footprint=fwidth(aperture);
 float reach=.051f+.056f*variant.x;
 float2 behind=aperture-along*reach;
 float2 q=behind/size+.5f;
 float2 edgeDist=.5f*size-abs(aperture);
 float frame=smoothstep(.001f,.056f,min(edgeDist.x,edgeDist.y));
 float window=smoothstep(.04f,.271f,min(size.x,size.y));
 float lit=window*smoothstep(.541f,.643f,key);
 float strength=mix(.145f,1.f,smoothstep(.168f,.931f,warmth));
 float3 source=mix(float3(1.166f,.624f,.301f),float3(1.083f,.788f,.509f),variant.y);
 float2 lampPos=float2(variant.x-.5f,.509f-variant.y*.24f)*min(float2(2.1f,1.8f),size);
 float2 lamp=behind-along*.084f-lampPos;
 float pool=exp2(-1.22f*length_squared(lamp));
 float3 room=float3(.028f,.044f,.063f)+float3(.054f,.062f,.076f)*saturate(q.y+.12f);
 room+=source*lit*strength*(.361f+.486f*pool+.098f*variant.y);
 // The hem is a little wider than the top. Project the folds back to
 // the glass, leaving the centre clear when the panels are tied back.
 float edge=abs(q.x-.5f)+sin(5.8f*q.y+variant.y*3.f)*.058f;
 float drape=smoothstep(.061f+.347f*variant.x,.088f+.347f*variant.x,edge);
 float pleat=behind.x*(38.f+19.f*variant.y)+.38f*sin(behind.y*4.21f+q.x*7.f);
 float ripples=1.f-smoothstep(.013f,.124f,footprint.x);
 float cloth=.744f+(.224f*cos(pleat)+.074f*sin(2.03f*pleat))*ripples;
 float3 linen=mix(float3(1.1f,.883f,.736f),float3(.713f,.883f,.978f),variant.x);
 float3 fabric=(.194f*linen+room*.946f)*cloth;
 float3 backing=mix(room,fabric,drape);
 // A lowered blind sits closer than the cloth. Band-limit the slats,
 // seams and cords by their actual size at the current viewing angle.
 if(m==41||variant.y<.352f){
  float fall=m==41?1.15f:.125f+variant.x*.864f;
  float2 shade=aperture-along*.033f;
  float dz=shade.y+size.y*(fall-.5f);
  float bleed=.0028f+.485f*footprint.y;
  float blind=smoothstep(-bleed,bleed,dz);
  float pitch=.039f+.027f*variant.y;
  float alias=1.f-smoothstep(.28f,1.112f,footprint.y/pitch);
  float slats=(fract(dz/pitch)-.5f)*alias;
  float cord=1.f-smoothstep(.0018f,.0031f+footprint.x,abs(abs(shade.x)-size.x*.346f));
  float light=.875f+.376f*slats-.206f*cord*(1.f-smoothstep(.0021f,.024f,footprint.x));
  float trim=(1.f-smoothstep(.012f,.015f+bleed,abs(dz)))*.36f;
  backing=mix(backing,(.181f*linen+room*.823f)*(light-trim),blind);
 }
 float3 dye=mix(base,float3(.85f,.844f,.813f),.45f);
 return backing*dye*(.602f+.398f*frame);
}
