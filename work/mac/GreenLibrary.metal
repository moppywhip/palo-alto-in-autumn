// Match the Bing Wing survey frame in geo/stanford/green_library_site.py.
// x runs along the long west loggia. The Grand Stair climbs toward -z.
constant float2 greenLibraryU=float2(-.91561969f,.40204550f);
constant float2 greenLibraryV=float2(-.40204550f,-.91561969f);

inline bool nearGreenLibrary(float3 p){
 return p.x> -1862.f&&p.x< -1771.f&&p.z>821.f&&p.z<916.f&&p.y>5.76f&&p.y<28.04f;
}

inline float3 greenLibraryVector(float3 d){
 return float3(dot(d.xz,greenLibraryU),d.y,dot(d.xz,greenLibraryV));
}

// Highlights follow the 24 flutes to the catch basin. The parabolic
// streams accelerate away from the rim and leave rings at the waterline.
inline float3 greenLibraryWater(float2 d,float y,float3 base,float3 rgb,float dusk,float t){
 float radius=length(d);
 float phase=atan2(d.y,d.x)*3.819718634f;
 float flank=fract(phase+.5f)-.5f;
 float landing=length(float2(radius-2.242f,flank*.59f));
 float ripples=cos(70.f*landing-9.35f*t+.8f*sin(phase));
 float spout=sin(55.3f*radius-7.14f*t);
 float bath=exp(-4.6f*landing);
 float bowl=exp(-1.24f*radius);
 float surface=abs(y-6.461f)<.002f?bath*(.46f+.38f*ripples):bowl*(.33f+.25f*spout);
 float path=sqrt(max(.0f,7.787f-y));
 float cascade=.5f+.5f*sin(41.7f*path-18.5f*t+floor(phase+.5f)*3.73f);
 float fall=smoothstep(6.471f,6.511f,y)*(1.f-smoothstep(7.749f,7.773f,y));
 float ripple=noise(5.8f*d+float2(.632f*t,-.926f*t));
 float sparkle=surface+.76f*cascade*fall+sqr(smoothstep(.41f,.93f,ripple));
 float light=1.f-.752f*dusk;
 float basin=abs(y-6.461f)<.002f||abs(y-7.775f)<.002f?1.f:0.f;
 float3 water=base*float3(.687f,.797f,.909f)+sparkle*float3(.546f,.746f,.787f);
 return rgb+light*(water+basin*float3(.018f,.131f,.127f)*(.62f+1.22f*ripple));
}

// The reading room has long rows of study lights, a broad laylight and
// a north-facing wall of arched sash. Leave some reflected exterior light
// on the cases nearest the glass, even after the sun has set.
inline float3 greenLibraryReading(float3 pos,float3 N,float3 R,float3 base,float3 rgb,
                                  int m,float ao,float dusk){
 float x=pos.x,y=pos.y,z=pos.z;
 float side=x+22.576f;
 float a=abs(side);
 float north=x+28.896f;
 float day=1.f-.845f*dusk;
 float floor=saturate(N.y);
 float3 warm=float3(1.132f,.899f,.664f);
 float3 air=float3(.896f,.984f,1.128f);
 float3 light=float3(.184f,.162f,.146f)+.123f*saturate(.53f+.46f*dot(N,float3(.4f,.72f,.56f)));
 float window=(fract((z+20.20909f)/4.9037f+.5f)-.5f)*4.9037f;
 float open=1.f-smoothstep(1.28f,2.81f,abs(window));
 float shaft=exp(-.021f*sqr(north))*(.565f+.435f*open);
 float3 direction=float3(-north,max(2.1f,17.574f-y),-window);
 float reach=saturate(dot(N,normalize(direction)));
 float beam=1.f-smoothstep(3.62f,6.19f,a);
 float lit=smoothstep(-61.23f,-57.1f,z)*(1.f-smoothstep(-22.917f,-18.24f,z));
 light+=day*air*((.111f+.254f*beam*lit)*(.69f+.506f*floor)+shaft*(.111f+.64f*reach));
 float chain=exp(-.271f*sqr(a-4.025f)-.266f*sqr(window));
 light+=warm*(.126f+.092f*dusk+.217f*chain)*(.768f+.38f*N.y);
 // Narrow uplights along the case cornices between arched bays.
 float wall=exp(-1.722f*sqr(a-5.71f));
 float lightBay=2.452f-abs(window);
 float patch=exp(-sqr(lightBay)/(.033f+.212f*sqr(y-13.91f))-.896f*sqr(y-14.317f));
 light+=warm*wall*(.072f+1.279f*patch);
 if(y<14.118f){
  // Distance to the nearest cloth shade. Use one value per bank so the
  // pool does not jump at the shared ends of two reading tables.
  float dz=min(abs(z+25.288f),min(abs(z+32.587f),abs(z+54.318f)));
  float d2=sqr(a)+sqr(dz);
  float row=min(abs(z+23.413f),min(abs(z+34.305f),abs(z+55.654f)));
  d2=min(d2,sqr(a-3.599f)+sqr(row-.869f));
  d2=min(d2,sqr(side+3.652f)+sqr(abs(z+42.32f)-2.211f));
  float chairs=sqr(a-2.439f)+sqr(min(abs(z+29.173f),abs(z+51.124f)));
  float spot=exp(-2.825f*d2-2.781f*sqr(y-12.55f));
  float chair=exp(-2.384f*chairs-2.822f*sqr(y-12.365f));
  light+=float3(1.273f,.971f,.62f)*(spot+chair)*(.134f+.645f*floor);
  if(abs(y-11.72f)<.008f)light*=.966f+.057f*noise(pos.xz*62.f);
 }
 float3 cast=light*base;
 if(m==12&&N.y>.862f&&R.x<-.021f){
  // The window reflected across a varnished table top.
  float t=north/-R.x;
  float h=y+t*R.y;
  float w=abs(fract((z+t*R.z+20.20909f)/4.9037f+.5f)-.5f)*4.9037f;
  float aperture=1.f-smoothstep(1.197f,1.884f,length(float2(w,max(.0f,h-17.1f))));
  cast+=air*aperture*day*.045f*smoothstep(13.568f,14.472f,h);
 }
 return ao*cast+rgb*(.135f+.492f*shaft);
}

inline float3 greenLibraryLight(float3 p,float3 n,float3 eye,float3 base,float3 rgb,
                                int m,float ao,float dusk,float time){
 float3 pos=greenLibraryVector(p-float3(-1825.732038f,0.f,856.42709f));
 float x=pos.x,y=pos.y,z=pos.z;
 float a=abs(x);
 if(z>4.35f){
  if(m==16&&y>6.38f&&y<8.41f){
   float2 d=pos.xz-float2(-.158f,32.359f);
   if(dot(d,d)<7.958f)return greenLibraryWater(d,y,base,rgb,dusk,time);
  }
  return rgb;
 }
 if(m==22||y<6.39f||z< -66.997f)return rgb;
 float3 N=greenLibraryVector(n);
 float3 warm=float3(1.09f,.878f,.687f);
 float3 air=float3(.88f,.949f,1.096f);
 float day=1.f-.847f*dusk;
 // Lanterns under the entry arches. The long returns are in open shade.
 if(z> -1.936f||(x>28.91f&&z> -6.58f)){
  if(y>10.72f){
   if(z<1.42f||a>16.37f||y>24.79f)return rgb;
   // Above the portals, match the two surveyed planes of blue glazing.
   // Amber pendants are visible through the upper row after sundown.
   float bay=a<4.7615f?a:abs(a-9.523f);
   float evening=smoothstep(.096f,.84f,dusk);
   if(abs(z-2.4907f)<.0014f&&y>22.77f&&y<24.69f&&bay<3.01f){
    float dx=fract(bay/1.265f+.5f)-.5f;
    float disc=exp(-44.f*dx*dx-64.f*sqr(y-23.368f));
    float shade=exp(-3.736f*sqr(y-23.462f)-8.2f*dx*dx);
    float lamp=(.13f+.93f*evening)*(.063f+.171f*shade+.675f*disc);
    return rgb+lamp*float3(1.172f,.754f,.418f);
   }
   if(abs(z-1.5204f)<.0014f&&y>13.6f&&y<21.f&&bay<3.08f){
    float low=1.f-smoothstep(13.73f,17.359f,y);
    float bank=smoothstep(1.498f,1.828f,bay);
    float side=exp(-1.34f*sqr(bay-2.63f)-.677f*sqr(y-15.63f));
    float warmth=evening*(.027f+.086f*low+.157f*side+.055f*low*bank);
    return rgb+float3(1.069f,.701f,.395f)*warmth+air*.027f*day*low;
   }
   // Grazing light on the four pale buttresses leaves their margins
   // darker. The trefoil niches still pick up the porch pendants.
   float patch=exp(-1.115f*sqr(bay-4.76f)-.037f*sqr(y-12.277f));
   float lamp=exp(-.192f*bay*bay-.571f*sqr(y-10.463f));
   float relief=saturate(.556f+.368f*N.x+.29f*N.z);
   return rgb+base*ao*warm*relief*((.092f+.344f*evening)*patch+
                     (.243f+.472f*evening)*lamp+.084f*day);
  }
  if(x< -29.338f||x>36.5f)return rgb;
  float center=1.f-smoothstep(15.74f,16.356f,a);
  float inward=smoothstep(-1.965f,-1.612f,z)*(1.f-smoothstep(1.319f,3.832f,z));
  float exit=x>28.91f?1.f-smoothstep(2.03f,4.124f,abs(z+2.4f)):0.f;
  float dt=(fract(x/4.7615f+.5f)-.5f)*4.7615f;
  float pool=exp(-.367f*dt*dt-.257f*sqr(z)-.276f*sqr(y-9.287f));
  float fill=max(exit,inward)*(.107f+.192f*dusk)+pool*center*(.144f+.434f*dusk);
  return rgb+base*ao*warm*fill*(.833f+.188f*N.y);
 }
 // Daylight arriving through the laylights, clerestory and end windows
 // fades to blue. The small opal pendants have their own warmer lamp code.
 if(m==1&&y>14.f&&z< -12.83f){
  bool lane=x> -28.93f&&x< -16.46f;
  bool ceiling=abs(y-20.388f)<.002f&&lane&&abs(x+22.576f)<4.11f;
  ceiling=ceiling||(abs(y-18.825f)<.002f&&z< -36.45f&&x<13.79f&&x> -16.55f);
  bool endLight=lane&&min(abs(z+12.932f),abs(z+66.716f))<.002f&&
                abs(abs(x+22.576f)-2.034f)<1.527f;
  bool passage=abs(a-7.9075f)<.002f&&z> -35.38f&&y>14.98f&&y<18.38f;
  float2 q=abs(pos.xz-float2(-.2f,-42.281f));
  float octagon=max(max(q.x,q.y),.70710678f*(q.x+q.y));
  bool domeLight=abs(octagon-3.172f)<.002f&&y>25.073f&&y<26.87f;
  if(ceiling||endLight||passage||domeLight){
   float height=ceiling?.907f:saturate((y-(domeLight?25.08f:14.018f))*(domeLight?.568f:.235f));
   float sky=1.f-smoothstep(.0f,.87f,dusk);
   float3 noon=air*(.538f+.347f*height)+warm*.136f;
   float3 blue=float3(.047f,.078f,.172f)*(.87f+.49f*height);
   float bounce=ceiling?.139f:.058f+.076f*sqr(1.f-height);
   return (mix(blue,noon,sky)+warm*bounce)*(.887f+ao*.113f);
  }
 }
 float3 R=greenLibraryVector(reflect(-eye,n));
 if(x< -16.451f&&x> -28.893f&&z< -12.788f&&y>11.682f&&y<20.601f)
  return greenLibraryReading(pos,N,R,base,rgb,m,ao,dusk);
 float floor=saturate(N.y);
 float3 light=float3(.178f,.162f,.149f)+.114f*saturate(.56f+.41f*N.y);
 float3 gleam=0.f;
 float reflectance=.144f;
 if(z> -16.501f&&y<11.68f){
  if(a>16.274f||(a>8.348f&&z< -12.948f))return rgb;
  float dx=min(a,abs(a-9.523f));
  float spot=min(abs(z+4.41f),abs(z+9.742f));
  float pool=exp(-.42f*sqr(min(abs(a-5.373f),abs(a-11.338f)))-.38f*spot*spot);
  pool+=exp(-.112f*x*x-.226f*sqr(z+6.906f));
  float door=exp(-.084f*sqr(dx)-.044f*sqr(z+1.991f));
  light+=warm*(.227f+.387f*pool+.084f*dusk)*(.865f+.362f*N.y);
  light+=air*day*door*(.222f+.361f*saturate(.542f*N.y+.871f*N.z));
  reflectance+=.367f*door;
  if(floor>.868f&&R.z>.04f&&y<6.794f){
   float t=(-1.94f-z)/R.z;
   float sx=abs(x+t*R.x);
   float h=y+t*R.y;
   float bay=min(sx,abs(sx-9.523f));
   float w=1.f-smoothstep(.821f,1.307f,abs(bay-1.593f));
   gleam+=air*day*w*(1.f-smoothstep(9.42f,10.395f,h))*.071f;
  }
 }else if(z> -36.47f){
  if(a>8.397f||z> -12.618f||y>20.285f)return rgb;
  float span=(fract((z+15.52f)/4.589f+.5f)-.5f)*4.589f;
  float inner=1.f-smoothstep(3.245f,4.097f,a);
  float edge=exp(-.071f*sqr(a-7.741f)-.158f*span*span);
  float display=exp(-1.563f*sqr(a-7.142f)-1.837f*sqr(y-13.012f));
  float steps=exp(-.252f*sqr(a))*(.68f+.32f*cos(1.0724f*(z+19.232f)));
  light+=air*day*(.122f+edge*(.187f+.331f*saturate(sign(x)*N.x+.327f*N.y)));
  light+=warm*(.199f+.24f*steps+.089f*inner+.448f*display)*(.92f+.346f*N.y);
  light+=warm*.158f*saturate(-N.y);
 }else{
  float along=abs(z+42.32f);
  float2 axes=float2(a,along);
  float radius=length(axes);
  if(x< -16.613f||x>13.875f||z< -53.38f||(along>5.989f&&a>8.348f)
     ||(y>19.11f&&radius>6.371f)||(y>22.16f&&radius>3.856f))return rgb;
  float3 toSky=float3(-x-.2f,26.41f-y,-z-42.281f);
  float up=saturate(dot(N,toSky*rsqrt(.04f+dot(toSky,toSky))));
  float dome=exp(-.024f*radius*radius);
  float2 sorted=float2(max(a,along),min(a,along));
  float candle=exp(-.212f*sqr(sorted.x-7.243f)-.324f*sqr(sorted.y-2.819f));
  float wall=1.f-smoothstep(.108f,.741f,abs(N.y));
  light+=day*air*(.142f+.182f*dome+up*(.179f+.32f*dome));
  light+=warm*(.232f+.11f*dusk+.32f*candle)*(.854f+.373f*N.y);
  light+=warm*wall*(.219f*exp(-.042f*sqr(y-17.56f))+.083f*up);
  float high=smoothstep(18.f,24.45f,y);
  light+=warm*.119f*high*(1.f-.766f*dusk);
  light*=1.f-.224f*dusk*high;
  light+=air*.081f*dusk*high;
  // The polished red and buff floor reflects the lantern and chandelier
  // rings with a soft edge. Check the reflected ray against their heights.
  if(floor>.9f&&abs(y-11.72f)<.036f&&R.y>.029f){
   float2 hit=pos.xz+R.xz*(4.75f/R.y)-float2(0.f,-42.32f);
   float2 v=abs(hit);
   float2 knob=float2(max(v.x,v.y),min(v.x,v.y))-float2(7.243f,2.819f);
   gleam+=warm*.069f*exp(-4.638f*sqr(length(knob)-.61f));
   float2 domeHit=pos.xz+R.xz*(13.388f/R.y)-float2(-.2f,-42.281f);
   gleam+=air*day*.109f*exp(-.184f*sqr(length(domeHit)-3.04f));
  }
 }
 if(m==17)gleam+=warm*.049f*exp(-sqr((R.y-.748f)*6.34f));
 return ao*(base*light+gleam)+rgb*reflectance;
}
