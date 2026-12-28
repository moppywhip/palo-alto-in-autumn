// Two original silent shorts at 430 Emerson. The projected picture is
// evaluated in metres on a real, recessed screen, including in reflections.
// The Last Ridge follows a flight of geese past the shoulder of a mountain.
// Still October watches the evening train from the edge of a salt pond.
inline float aqSpire(float u,float density,float h,float seed){
 float n=floor(u*density),q=abs(fract(u*density)-.5f);
 return h*max(0.f,1-2.45f*q)*(.16f+.83f*hash(float2(n,seed)));
}
inline float aqFir(float2 p,float base,float density,float h,float seed,float width,float dx){
  float id=floor(p.x*density);
  float r=hash(float2(seed,id));
  float axis=fract(p.x*density)-.5f+.053f*(hash(float2(id,31.f))-.5f);
  float dy=h*(.174f+.86f*r);
  float top=base+dy;
  float u=1.f-(p.y-base)/dy;
  float sprig=fract(7.2f*u+4.f*r);
  float length=width*sqrt(saturate(u))*(.739f+.241f*sprig+.093f*sin(p.y*393.13f+axis*5.f+8.f*r));
  length*=1.131f-.36f*smoothstep(.73f,1.f,u);
  float d=min(top-p.y,max(.011f,length)/density-abs(axis/density));
  return smoothstep(-dx,dx,max(base-p.y,d));
}
inline float aqMountain(float x,float h){
 float v=noise(float2(x*2.413f,h))*.162f+noise(float2(x*8.93f,17.2f+h))*.073f;
 v+=noise(float2(x*28.513f,5.3f+h))*.036f;
 return v+noise(float2(x*93.8f,h*11.42f))*.012f;
}
inline float3 aqFog(float3 low,float3 high,float2 p,float t){
 float cloud=noise(p*float2(4.7f,15.1f)+float2(2.32f+t*.019f,1.92f));
 cloud+=.397f*noise(p*float2(23.1f,82.4f)+float2(t*.031f,7.23f));
 float3 color=mix(low,high,saturate((p.y-.292f)*1.38f));
 return color+.179f*smoothstep(.622f,1.256f,cloud);
}
inline float3 aqRidge(float2 p,float t,float dx){
 const float pi=3.14159265f;
 float sweep=sin(t*.103f-.874f),dusk=.5f+.5f*cos(t*.067f);
 float2 sun=float2(.371f-.087f*sweep,.703f+.108f*dusk);
 float2 q=p;
 q.x+=.131f*sweep;
 float d=distance(q,sun);
 float3 glow=mix(float3(1.082,.573,.249),float3(.671,.817,.738),dusk);
 float3 c=aqFog(glow,float3(.043,.202,.311),q,t);
 c+=float3(1.31,.932,.525)*(exp(-sqr(5.23f*d))*.49f+gate(.087f,d,dx)*1.18f);
 // Little v-shaped geese, sliding in and out of formation and banking
 // in sequence. Their apparent velocity follows the slow pan of the sky.
 float wing=fract((t+4.f)/18.1f);
 for(int i=0;i<7;i++){
  float f=float(i);
  float2 u=q-float2(2.873f*wing-1.241f-.056f*f,.716f+.067f*sin(t*.202f+f*.449f));
  if(i&1)u.y+=.064f;
  float a=abs(u.x),r=.0191f-.00089f*f;
  float phase=3.283f*t+f*4.982f;
  float edge=.369f*sin(a/r*pi)*r+(.469f*sin(phase)+.14f)*a;
  float bird=gate(r,a,dx)*gate(r*.056f,abs(u.y-edge),dx);
  c=mix(c,float3(.024,.053,.066),bird);
 }
 // Parallel ridges in atmospheric perspective.
 float a=aqMountain(q.x+.312f,2.41f)+.428f+.081f*cos(q.x*6.15f-.192f);
 c=mix(c,float3(.202,.307,.349)+.291f*glow*saturate(3.44f*(a-q.y)),smoothstep(-dx,dx,a-q.y));
 float h=q.x+.108f*sweep;
 float b=.279f+.134f*abs(h+.053f)+aqMountain(h,8.93f)+aqSpire(h,132.f,.022f,3.3f);
 c=mix(c,float3(.069,.171,.192)+glow*.181f*saturate(6.62f*(b-q.y)),smoothstep(-dx,dx,b-q.y));
 h+=.161f*sweep;
 float e=.221f+.244f*abs(h-.371f)+.35f*aqMountain(h,.429f);
 float cool=aqFir(float2(h,q.y),e,52.f,.059f,2.3f,.482f,dx);
 float3 treeline=float3(.017,.071,.089)+float3(.113,.186,.196)*saturate(1.959f*(e-q.y));
 c=mix(c,treeline,cool);
 // Mist along the water and the broken disk of the sun.
 float v=.274f-q.y;
 if(v>-.023f){
  float rip=noise(q*float2(17.f,171.f)+float2(0,t*.335f));
  float silver=smoothstep(.51f,.876f,rip);
  float shine=exp(-sqr((q.x-sun.x+.132f*(rip-.5f))*7.861f))*silver;
  float3 lake=mix(float3(.093,.269,.338),glow,.296f+.633f*shine+.057f*rip);
  c=mix(c,lake,smoothstep(-dx,dx,v-.005f*(rip-.5f)));
 }
 h+=.335f*sweep;
 float bank=.029f+.117f*sqr(h)+.024f*noise(float2(h*6.27f,83.f));
 float grove=aqFir(float2(h,q.y),bank+.028f,39.21f,.129f,91.f,.391f,dx);
 float trees=aqFir(float2(h-.071f,q.y),bank,18.f,.179f,42.f,.486f,dx);
 c=mix(c,float3(.027,.086,.092),grove);
 c=mix(c,float3(.009,.034,.042),trees);
 return c;
}
inline float3 aqOctober(float2 p,float t,float dx){
 float drift=.057f*cos(t*.149f);
 float2 q=float2(p.x+drift,p.y);
 float reflect=.281f-q.y;
 float ripple=0.f;
 if(reflect>0.f){
  // Stretch the horizon vertically and horizontally in the pond.
  float2 v=q*float2(9.7f,91.4f)+float2(0.f,-.76f*t);
  ripple=noise(v)+.289f*noise(v*3.027f+.411f*t);
  q+=float2(.033f,.096f)*(.618f-ripple)*smoothstep(.001f,.086f,reflect);
  q.y=.562f-q.y;
 }
 float dusk=.5f+.5f*cos(t*.229f);
 float d=distance(q,float2(-.399f,.664f+.096f*dusk));
 float3 c=aqFog(float3(.974,.317,.117),float3(.264,.057,.123),q,t);
 c+=float3(1.164,.625,.182)*(gate(.121f,d,dx)+.63f*exp(-3.341f*d));
 float a=q.x+.036f*cos(t*.157f);
 float line=.382f+.063f*cos(5.122f*a-.25f)+.069f*sin(4.23f*a)+.68f*aqMountain(a,2.17f);
 c=mix(c,float3(.372,.081,.086),smoothstep(-dx,dx,line-q.y));
 a+=drift;
 line=.321f+.049f*cos(7.39f*a)+.037f*sin(3.24f*a)+.49f*aqMountain(a,19.f)+aqSpire(a,98.f,.042f,6.42f);
 c=mix(c,float3(.169,.034,.049),smoothstep(-dx,dx,line-q.y));
 float3 ink=float3(.043,.014,.029);
 float x=q.x+.672f;
 // Low trestle and cross-braced bents, with a wire strung between
 // slim catenary poles. The sleeper deck stays above the high water.
 float post=abs(fract(x*7.6f)-.5f);
 if(q.y<.359f){
  float truss=gate(.061f,post,dx*7.6f);
  truss=max(truss,gate(.055f,abs(post-(q.y-.274f)*5.44f),dx*7.6f));
  truss=max(truss,smoothstep(.343f-dx,.343f+dx,q.y));
  c=mix(c,ink,truss);
 }
 float m=fract(x*2.533333f)-.5f;
 float wire=.503f-.038f*(abs(m)-sqr(m));
 c=mix(c,ink,max(gate(.0014f,abs(q.y-wire),dx),gate(.006f,abs(m),dx*2.533333f)*(1-smoothstep(.522f,.523f,q.y))));
 // A train appears from the right, then recedes through the reeds.
 float head=1.176f-3.598f*fract((t+2.131f)/14.88f);
 float u=(q.x-head)*5.692f,v=q.y-.364f,j=fract(u);
 if(u>=0&&u<6.f){
  float top=.067f-.023f*(1-smoothstep(.023f,.192f,u))-.006f*step(5.f,u);
  float shape=gate(.478f,abs(j-.5f),dx*5.692f)*gate(top*.5f,abs(v-top*.5f),dx);
  float3 paint=mix(float3(.178,.028,.028),float3(.813,.341,.128),gate(.0043f,abs(v-.027f),dx));
  float win=gate(.373f,abs(j-.5f),dx*5.692f)*gate(.369f,abs(fract(j*6.f)-.5f),dx*34.f);
  win*=max(gate(.0059f,abs(v-.017f),dx),gate(.0072f,abs(v-.044f),dx));
  c=mix(c,mix(paint,float3(1.28,.829,.34),win*(.479f+.491f*hash(float2(floor(u),floor(j*5.f))))),shape);
 }
 c+=float3(1.56,.836,.338)*exp(-sqr(72.f*distance(q,float2(head,.388f))));
 if(reflect>0.f)c*=float3(.765,.732,.827)*(.657f+.616f*ripple);
 q.x+=drift*2.f;
 float reeds=.023f+aqSpire(q.x,95.f,.077f,39.f)+.142f*sqr(q.x)+.044f*noise(float2(13.42f*q.x,18.f));
 return mix(c,float3(.026,.013,.032),smoothstep(-dx,dx,reeds-p.y));
}
float3 aqPicture(int m,float3 p,float d,constant Frame& f){
 float t=floor(f.eyeTime.w*24.f)/24.f;
 float2 q=float2((-p.z-79.62f+(m==87?3.579f:-3.579f))/3.042f,(p.y-1.1f)/3.042f);
 float dx=clamp(d*.000186f,.000381f,.0063f);
 float3 c=m==87?aqRidge(q,t,dx):aqOctober(q,t,dx);
 float vignette=1.f-.134f*dot(q-float2(0,.5f),q-float2(0,.5f));
 float grain=hash(floor(q*751.f)+float2(floor(t*24.f),503.4f))-.5f;
 return float3(.012f,.013f,.014f)+c*vignette*(1.137f+.087f*grain);
}
// Interior-only ceiling light, wall washes and screen bounce. Local
// illumination fades before it can tint the roof or the sidewalk.
float3 aqLight(float3 p,float3 n,float3 eye,int m,float ao,float3 base,float3 rgb,constant Frame& f){
 float depth=-p.x-10.10f;
 float offset=abs(p.z+79.62f);
 float y=p.y;
 float inside=smoothstep(1.811f,2.293f,depth)*(1-smoothstep(7.002f,7.085f,offset));
 inside*=smoothstep(.087f,.148f,y)*(1-smoothstep(4.319f,4.388f,y));
 if(inside<.001f)return rgb;
 if(depth<7.507f){
  // Timber canopy and the seven small pendants above concessions.
  float x=-p.z-79.62f,u=clamp(round(x/1.061f),-3.f,3.f)*1.061f;
  float3 d=float3(depth-4.781f,2.663f-y,x-u);
  float cone=smoothstep(-.13f,.51f,d.y);
  float fall=cone/(.81f+dot(d,d));
  float wash=exp(-sqr(.35f*x)-sqr(6.91f-depth)-sqr(.62f*(y-2.18f)));
  float power=.274f+.83f*fall+.533f*wash;
  float3 light=float3(1.176f,.857f,.593f)*power;
  float gloss=(m==17||m==19?.17f:m==18||m==94?.048f:.009f);
  float spec=pow(saturate(dot(n,normalize(normalize(d)+eye))),34.f)*gloss;
  return rgb+(base*light*ao+spec*float3(1.08f,.862f,.521f))*inside;
 }
 // The four pairs of wall sconces light up and down along the
 // fabric joints. Their shades shield the gangway from direct light.
 float x=offset-3.579f;
 float edge=abs(x);
 float ceiling=4.317f-y;
 float spacing=4.6936f;
 float id=clamp(round((depth-7.466f)/spacing),1.f,4.f);
 float h=2.503f+.36f*(.476f-.314f*saturate((depth-8.06f)/20.303f));
 float s=7.466f+spacing*id-depth;
 float spot=exp(-sqr((edge-3.352f)*1.347f)-sqr(s*(2.29f-.53f*abs(h-y)))-sqr((h-y)*.971f));
 float soft=exp(-sqr((edge-3.146f)*.579f)-sqr(s*.792f)-sqr((h-y)*.694f));
 float d=30.702f-depth;
 bool left=p.z> -79.62f;
 float3 film=left?float3(.596f,.799f,.884f):float3(1.f,.516f,.186f);
 float phase=f.eyeTime.w;
 float pulse=left?.896f+.086f*sin(.176f*phase):.926f+.067f*cos(.274f*phase);
 float3 screen=film*(.194f+.646f/(1+.085f*d*d))*pulse;
 float3 stage=float3(1.19,.986,.793)*(.144f+1.74f*spot+.316f*soft);
 float lamp=exp(-sqr((edge-2.41f)*1.808f)-sqr((fract((depth-18.254f)/4.095f)-.5f)*8.71f)-sqr(ceiling-1.39f));
 float3 lit=screen*(.556f+.652f*saturate(-n.x))+stage+lamp*float3(.279f,.21f,.114f);
 float floorLine=exp(-sqr(4.93f*(x-2.472f))-sqr(4.93f*(y-.319f)));
 lit+=float3(.026f,.136f,.789f)*floorLine;
 float3 r=rgb*.151f+base*lit*ao;
 // The screen is the broad specular source on black leather.
 if(m==18){
  float3 ray=normalize(float3(-7.66f,2.632f-y,copysign(1.f,-p.z-79.62f)*x));
  float shininess=pow(saturate(dot(n,normalize(eye+ray))),13.f);
  float glow=pow(saturate(dot(n,normalize(eye+float3(0,1,0)))),23.f);
  float seam=pow(1-saturate(dot(eye,n)),2.951f);
  r+=ao*(screen*shininess*.131f+glow*stage*.198f+float3(.037f,.038f,.039f)*seam);
 }
 return mix(rgb,r,inside);
}
