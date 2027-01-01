// The seat and the steps in the stump share one growth pattern.
// UV is a two dimensional section through the standing tree, in metres.
inline float3 sawnTrunk(float2 uv,float y,float3 n){
 float2 t=(uv-float2(-.037f,.026f))*float2(.766f,1.f);
 float2 drift=float2(.012f,.033f)*y;
 float2 q=t+drift;
 float bend=noise(q*4.51f+y*.71f);
 float grainRadius=length(q)+.029f*(bend-.5f)+.014f*(noise(q*14.41f+y*1.66f)-.5f);
 float bands=grainRadius*92.f+noise(q*8.27f)*.964f;
 float detail=saturate(1.19f-1.76f*fwidth(bands));
 float late=1.f-smoothstep(.007f,.236f,abs(fract(bands)-.684f));
 float sap=smoothstep(.251f,.444f,grainRadius);
 float3 tone=mix(float3(.901f,.797f,.687f),float3(1.122f,1.127f,1.076f),sap);
 float2 p=q*float2(1,.839f)+.0034f*y;
 float scuff=noise(p*13.f+float2(.27f,1.143f)*y);
 float vertical=noise(p*float2(199.f,143.f)+float2(.816f,-4.117f)*y);
 float fp=length(fwidth(float3(p,y)));
 float close=1.f-smoothstep(.002f,.019f,fp);
 float flake=noise(p*71.f+y*27.f);
 float lines=sin(bands*6.28318f)*.016f-.112f*(late-.213f);
 float fibre=1.f-smoothstep(.24f,.832f,abs(n.y));
 float wear=.239f*(bend-.5f)+.207f*(scuff-.5f)+.136f*(flake-.5f)*close;
 // Narrow checks running toward the heart, strongest along the perimeter.
 float2 radial=normalize(q+.0001f);
 float2 check=radial;
 for(int i=0;i<4;i++)check=float2(check.x*check.x-check.y*check.y,2.f*check.x*check.y);
 float gap=abs(check.x+.299f*(scuff-.4f)+.188f*(flake-.5f));
 float split=(1.f-smoothstep(.003f,.034f+fp*5.f,gap))*smoothstep(.154f,.382f+.066f*bend,grainRadius);
 float shade=1.f+.776f*wear+lines*detail*(1.f-.713f*fibre)+(.148f*fibre+.102f)*(vertical-.5f)*close;
 shade*=1.f-.827f*split*(1.f-smoothstep(.002f,.027f,fp));
 return tone*shade;
}
// One length of timber per slat, with UV running along its long axis.
// Warped grain continues behind screw heads. Filter close fibres as
// the board becomes too small on screen to resolve them.
inline float timberSlat(float2 uv,float variant){
 float2 p=uv+float2(variant*11.f,variant*3.11f);
 float shift=.0026f*(noise(p*float2(7,41))-.5f)+.021f*noise(p*float2(2,12));
 float2 q=p+float2(0,shift);
 float streak=noise(q*float2(3.83f,71.f));
 float grain=noise(q*float2(14.93f,369.f));
 float width=fwidth(q.y);
 return .912f+noise(p*float2(2.175f,20.937f))*.182f+
   .218f*(streak-.5f)*(1.f-smoothstep(.006f,.024f,width))+
   .197f*(grain-.5f)*(1.f-smoothstep(.001f,.005f,width));
}
