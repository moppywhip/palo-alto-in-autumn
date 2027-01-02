// White Memorial Fountain. Orthogonal frame of the pool edge in metres.
// Use a common trajectory in the particle and receiver shaders. The
// contacts come from the survey's thirteen low water arcs. Spouts higher
// up use tips of the bronze folded sheets as their starting points.
constant float3 whiteOrigin=float3(-2079.081f,10.26f,901.078f);
constant float2 whiteU=float2(.91771511f,-.39723853f);
constant float2 whiteV=float2(.39723853f,.91771511f);
constant float2 strikes[]={
 { .014f,2.0f},{-1.827f,1.279f},{-1.835f,.235f},{-1.558f,-.579f},
 {-1.273f,-1.418f},{-.558f,-2.201f},{.533f,-2.229f},{1.277f,-1.463f},
 {1.555f,-.602f},{1.806f,.206f},{1.821f,1.238f},{1.097f,2.054f},{-1.063f,2.059f},
 {-2.788f,.777f},{2.556f,.691f},{-.731f,2.578f},{-.637f,-2.395f},
 {.981f,-2.593f},{.385f,-2.051f},{-2.06f,1.817f}
};
constant float3 outlets[]={
 { .011f,.151f,1.035f},{-.841f,.151f,.598f},{-1.023f,.15f,.129f},
 {-.967f,.152f,-.356f},{-.683f,.154f,-.76f},{-.246f,.154f,-.993f},
 {.241f,.154f,-.995f},{.687f,.153f,-.773f},{.957f,.151f,-.362f},
 {1.026f,.15f,.123f},{.861f,.149f,.585f},{.488f,.148f,.918f},{-.472f,.148f,.923f},
 {-2.119f,2.788f,.672f},{1.583f,2.095f,.351f},{-.211f,3.456f,.956f},
 {-.755f,4.86f,-.889f},{.443f,4.952f,-1.077f},{-.251f,5.864f,-1.12f},
 {-1.126f,1.273f,1.426f}
};
constant float heights[]={1.881f,2.21f,2.821f,1.513f,2.036f,3.472f,3.877f,2.965f,
 2.387f,1.519f,2.473f,3.19f,2.509f,3.06f,2.99f,3.796f,5.105f,5.436f,5.886f,3.69f};

inline float2 poolLocal(float2 p){
 return float2(dot(p-whiteOrigin.xz,whiteU),dot(p-whiteOrigin.xz,whiteV));
}
inline float3 poolVector(float3 p){
 float2 q=whiteU*p.x+whiteV*p.z;
 return float3(q.x,p.y,q.y);
}

// The copper still shows through the high points of the patina. Thin
// wet films darken the sheltered metal and sharpen the highlights.
inline void wetBronze(float3 p,float t,thread float3& dye,thread float3& normal,thread float& rough){
 float3 d=p-whiteOrigin;
 float2 st=d.xz+float2(.57f,.718f)*d.y;
 float fp=length(fwidth(st));
 float grain=noise(137.f*st)-.5f;
 float oxidized=noise(st*8.69f+noise(1.947f*st)*2.77f)+.486f*grain;
 float3 c=mix(float3(.591f,.439f,.245f),float3(.219f,.438f,.343f),
              smoothstep(.011f,.944f,oxidized+.237f*normal.y));
 float flowing=noise(float2(13.4f*dot(d.xz,float2(.668f,.781f)),d.y*2.39f+3.971f*t));
 float micro=1.f-smoothstep(.003f,.028f,fp);
 float wet=saturate(.44f+.58f*flowing-.164f*normal.y);
 rough=.376f-.24f*wet;
 dye=(c*.759f+dye*.471f)*(.957f-.117f*wet+.242f*micro*grain);
 normal=normalize(normal+float3(.084f*grain,.038f*flowing,.049f*(oxidized-.57f))*micro);
}

// Short waves are attenuated according to the pixel footprint to avoid
// speckling in the long view. At each jet add outward rings, overlapping
// pressure waves, trapped air and a much narrower white contact patch.
inline void whiteBasin(float3 p,constant Frame& frame,thread float3& dye,thread float3& n,thread float& rough){
 float t=frame.eyeTime.w;
 float2 q=poolLocal(p.xz);
 float fp=length(fwidth(q));
 float detail=1.f-smoothstep(.009f,.066f,fp);
 float medium=1.f-smoothstep(.064f,.276f,fp);
 float2 drift=float2(t*.638f,-t*.789f);
 float2 g=q*7.27f+drift;
 float a=noise(g),b=noise(q.yx*8.11f+.946f*drift);
 float2 chop=float2(a-.5f,b-.5f)*.168f;
 float2 ridges=25.5f*q+chop*3.19f-4.42f*drift;
 float2 ripple=float2(noise(ridges),noise(ridges.yx+3.76f))-.5f;
 float2 slope=medium*chop+detail*ripple*.129f;
 float foam=0,stirred=0;
 float dist=length(q);
 float2 bent=q+(chop*.61f+.032f*ripple);
 for(int j=0;j<20;j++){
  float2 gap=bent-strikes[j];
  float d2=dot(gap,gap);
  if(d2>13.7f)continue;
  float r=sqrt(.0001f+d2);
  float speed=7.75f+.28f*float(j%5);
  float wave=sin(r*(19.54f+float(j%7))-t*speed+float(j));
  float damp=saturate(1.f-r*.271f);
  slope+=(gap/r)*(.048f*wave*damp*damp*medium);
  float effervescent=max(0.f,1.f-1.389f*r);
  foam+=effervescent*effervescent;
  stirred+=damp*damp*damp;
 }
 float2 current=stirred*ripple;
 slope+=detail*.047f*current;
 float2 world=whiteU*slope.x+whiteV*slope.y;
 float2 boots=p.xz-frame.walker.xz;
 float d=length(boots);
 float depth=p.y+1.67f-frame.walker.y;
 float wake=smoothstep(.002f,.108f,depth)*(1.f-smoothstep(.065f,1.49f,d));
 world+=boots/max(.057f,d)*(.111f*wake*sin(35.5f*d-18.3f*t));
 foam+=.66f*wake*wake;
 n=normalize(float3(world.x,1.f,world.y));
 float tile=1.f-smoothstep(.439f,.506f,max(abs(fract(q.x*5.92f)-.5f),abs(fract(q.y*5.92f)-.5f)));
 float shimmer=smoothstep(.18f,.63f,a*b+.22f*detail*ripple.x);
 float bubbles=noise(q*129.f+3.11f*drift+.98f*chop);
 float air=saturate(foam*(.894f+detail*(.751f*bubbles+.654f*ripple.y))+.037f*stirred);
 air+=smoothstep(.17f,.876f,stirred*.18f)*.179f;
 float3 paint=mix(float3(.148f,.369f,.388f),float3(.277f,.594f,.581f),saturate(.303f*shimmer+.117f*tile*detail+.162f*b+.267f*a));
 paint*=.752f+.289f*smoothstep(2.42f,5.84f,dist);
 dye=mix(paint,float3(.899f,.955f,.994f),saturate(air));
 rough=.137f+min(.478f,air*.467f);
}

// Use the clock rather than a frame counter. A paused photograph can be
// re-rendered at a higher resolution with exactly the same droplets. The
// long and short dimensions of a droplet follow its projected velocity
// and a small, finite shutter time. The alpha integral stays continuous
// as streaks shrink below one pixel.
struct SprayQuad {
 float4 clip [[position]];
 half2 uv;
 half4 light [[flat]];
};
inline float jetRandom(uint i){
 return hash(float2(float(i%131u)+.48f,float(i/131u)+.61f));
}
inline SprayQuad projectDrop(constant Frame& f,uint v,float3 toEye,float3 moving,
                             float radius,float shutter,float age,float3 radiance,float blend){
 float4 clip=projectEye(-toEye,f);
 float z=max(.07f,clip.w);
 float4 speed=f.clip*float4(moving,0.f);
 float2 drift=(speed.xy-clip.xy*(speed.w/z))*(.5f*f.viewRect.xy/z);
 float motion=length(drift);
 float2 axis=motion>.00001f?drift/motion:float2(0,1);
 float radiusPx=radius*f.up.w/z;
 float shortSide=max(.963f,radiusPx);
 float longSide=shortSide+motion*shutter;
 float2 uv=float2((v&1u)?1.f:-1.f,(v&2u)?1.f:-1.f);
 float2 shift=axis*(uv.x*longSide)+float2(-axis.y,axis.x)*(uv.y*shortSide);
 clip.xy+=2.f*shift*f.viewRect.zw*z;
 blend*=saturate(radiusPx*radiusPx/(shortSide*longSide));
 blend*=smoothstep(.001f,.038f,age)*(1.f-smoothstep(.951f,1.f,age));
 blend*=smoothstep(.224f,.771f,z)*(1.f-smoothstep(77.f,135.f,z));
 return {clip,half2(uv),half4(half3(radiance),half(blend))};
}
vertex SprayQuad sprayVertex(constant Frame& f [[buffer(0)]],uint index [[instance_id]],uint v [[vertex_id]]){
 uint jet=index%20u;
 uint id=index/20u;
 uint seed=index*29u;
 float phase=jetRandom(seed);
 float a=jetRandom(seed+1u),b=jetRandom(seed+2u),c=jetRandom(seed+3u),e=jetRandom(seed+4u);
 float2 off=float2(a+b-1.f,c+e-1.f);
 bool impact=id>=546u,plume=id>=388u&&id<546u;
 bool haze=(id%7u)==0;
 float t=f.eyeTime.w;
 float3 base=outlets[jet];
 float h=heights[jet],y=base.y;
 float2 dst=strikes[jet];
 float weight=1.f;
 float r=jetRandom(seed+7u);
 if(impact){
  // Drops intercepted by the surface break into short, low secondary
  // trajectories. Source and contact areas broaden together.
  base=float3(dst.x,0,dst.y);
  base.xz+=off*.383f;
  y=0.f;h=.013f+.152f*r*r;
  dst+=off*(.29f+a*.49f);
 }else{
  float spread=plume?.36f:jet>=13u?.081f:.127f;
  h=y+(h-y)*(1.f+(a-c)*spread);
  dst+=off*(plume?.624f:jet>=13u?.145f:.254f);
  base.xz+=off*.039f;
  if(plume)weight=.663f;
 }
 float vy=sqrt(max(.001f,19.62f*(h-y)));
 float duration=(vy+sqrt(19.62f*h))/9.81f;
 float age=fract(phase+t/duration);
 float seconds=age*duration;
 float2 velocity=(dst-base.xz)/duration;
 float3 q=base+float3(velocity.x,vy-4.905f*seconds,velocity.y)*seconds;
 float gust=sin(t*1.29f+q.y*.47f)+.462f*cos(t*2.71f);
 q.xz+=float2(.031f,-.017f)*gust*age*(1.f-age)*3.82f;
 float3 moving=poolVector(float3(velocity.x,vy-9.81f*seconds,velocity.y));
 float3 toEye=f.eyeTime.xyz-(whiteOrigin+poolVector(q));
 float radius=(impact?.011f:haze?.104f:plume?.014f:.016f)*(.611f+.972f*r);
 // The shadows of the branches dim the lower jets. Sunward highlights
 // in the mist rise and fall with the same sky as the plaza.
 float3 ray=normalize(toEye);
 float glint=pow(saturate(dot(-ray,f.sun.xyz)),4.f);
 float3 sky=f.sky.rgb*.632f+f.horizon.rgb*.421f;
 float3 sun=f.day.rgb*(.143f+.468f*glint+.134f*smoothstep(1.41f,4.47f,q.y));
 float3 radiance=(sky+sun)*float3(.784f,.891f,.965f)*(.764f+r*.792f);
 float blend=(haze?.051f:impact?.487f:.418f)*weight;
 return projectDrop(f,v,toEye,moving,radius,.0142f,age,radiance,blend);
}
fragment half4 sprayFade(SprayQuad s [[stage_in]]){
 half2 v=s.uv;
 half falloff=saturate(1.h-dot(v,v));
 return half4(s.light.rgb,s.light.a*falloff*falloff);
}
