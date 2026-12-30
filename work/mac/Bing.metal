// The hall turns twelve degrees away from the glazed entrance. Match
// geo/stanford/bing.py so all passes (including a reflection ray) use the
// same stage, light wells and boundaries.
constant float2 bingU=float2(.58040287f,.81432949f);
constant float2 bingV=float2(-.81432949f,.58040287f);

inline bool nearBing(float3 p){
 return p.x> -1337.f&&p.x< -1233.f&&p.z>574.f&&p.z<701.f&&p.y<18.08f;
}

inline float2 bingXZ(float3 p){
 float2 d=p.xz-float2(-1281.64338f,640.88152f);
 return float2(dot(d,bingU),dot(d,bingV));
}

inline float2 bingFoyer(float2 q){
 return float2(.978018f*q.x+.208521f*q.y+.14319f,
               -.208521f*q.x+.978018f*q.y+.00038f);
}


inline float bingWood(float2 q,float2 st,bool stage,float pixel,thread float3& base){
 float micro=1.f-smoothstep(.002f,.011f,pixel);
 float fine=1.f-smoothstep(.014f,.056f,pixel);
 float tone=noise(st*float2(8.18f,2.92f));
 // The stage boards are Alaskan yellow cedar. Beech on the backs and
 // pans is bent across the grain and has a coarser, warmer figure.
 float2 w=stage?q.yx:st.yx;
 float2 plank=w/float2(2.523f,stage?.125f:.207f);
 plank.x+=floor(plank.y)*.372f;
 float2 end=abs(fract(plank+.5f)-.5f)*float2(2.523f,.125f);
 float joint=(1.f-smoothstep(.00031f,.0014f+pixel,min(end.x,end.y)))*min(1.f,.007f/max(.0001f,pixel));
 float b=noise(w*float2(1.82f,12.64f));
 float fibres=noise(w*float2(4.67f,119.f)+float2(0.f,2.484f*b));
 float growth=noise(w*float2(2.31f,37.92f)+2.63f*float2(b,tone));
 float board=stage?.087f*(hash(floor(plank))-.5f)-.206f*joint:0.f;
 base*=1.f+board+.057f*(b-.53f)+fine*.118f*(growth-.5f)+micro*.2f*(fibres-.5f);

 return (stage?.416f:.493f)+.078f*(b-.5f);
}

inline void bingFinish(float3 p,int art,thread float3& base,thread float3& n,
                       thread float& rough,thread int& material){
 float2 q=bingXZ(p);
 float pixel=max(length(dfdx(p)),length(dfdy(p)));
 float micro=1.f-smoothstep(.002f,.011f,pixel);
 float fine=1.f-smoothstep(.014f,.056f,pixel);
 float2 v=float2(dot(n.xz,bingU),dot(n.xz,bingV));
 float2 t=bingFoyer(q);
 float2 st=abs(n.y)>.72f?q:float2(abs(v.x)<.711f?q.x:q.y,p.y);
 float tone=noise(st*float2(8.18f,2.92f));
 if(art==-40){
  // White gypsum soffit, interrupted by a grid of flanged downlights.
  float2 uv=(t+float2(.031f,1.21f))/3.059f;
  float d=length(fract(uv+.5f)-.5f)*3.059f;
  float rim=1.f-smoothstep(.098f,.106f+pixel,d);
  float bezel=1.f-smoothstep(.127f,.138f+pixel,d);
  float glow=1.f-smoothstep(.071f,.079f+pixel,d);
  base=float3(.937f,.91f,.855f)*(.962f+.013f*tone);
  base*=1.f+.03f*bezel-.391f*rim;
  if(d<.079f){
   base=float3(1.382f,1.24f,1.069f)*(.844f+.234f*glow);
   material=22;
  }
  rough=.751f;
 }else if(art==-42){
  // Project the powder-coated mesh on both the curved sling and the
  // round table. Fade the small perforations into their area average.
  float2 grid=st*105.f;
  float hole=length(fract(grid)-.5f);
  float shade=1.f-smoothstep(.133f,.358f,hole);
  base*=1.066f-.69f*mix(.219f,shade,1.f-smoothstep(.137f,.49f,pixel*105.f));
  rough=.632f;
  material=17;
 }else if(art==-41){
  float2 d=abs(n.y)>.65f?q:st;
  float phase=d.x*21.72f;
  float footprint=max(.0001f,fwidth(phase));
  float close=1.f-smoothstep(.233f,.628f,footprint);
  float groove=1.f-smoothstep(.011f,.127f+min(.174f,.53f*footprint),abs(fract(phase)-.5f));
  float grain=(noise(float2(175.f,4.97f)*d)-.5f);
  float varnish=.12f*(noise(float2(4.76f,.31f)*d)-.5f);
  base=base*float3(.968f,1.018f,1.063f)*(.944f+varnish+close*(
         .107f*(hash(float2(floor(phase),9.f))-.5f)-.257f*groove+
         .037f*sin(phase*6.283f))+.267f*grain*micro);
  rough=.476f;
  material=12;
 }else if(art==-38){
  float blade=noise(float2(q.x+q.y,p.y)*191.f);
  base*=.88f+.163f*noise(q*3.1f)+micro*.18f*(blade-.5f);
  rough=.761f;
 }else if(art==-39){
  float2 p0=q*23.f;
  float2 jitter=fract(p0);
  float shade=0.f,weight=0.f;
  for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
   float2 shift=float2(i,j);
   float2 k=floor(p0)+shift;
   float s=hash(k);
   float2 delta=jitter-shift-float2(.16f+.62f*s,.17f+.63f*hash(k-1.37f));
   float radius=length(delta*float2(.84f,1.08f));
   float touch=1.f-smoothstep(.347f,.604f,radius);
   if(touch>weight){
    shade=.695f+.734f*s-.412f*dot(delta,float2(.338f,.846f));
    weight=touch;
   }
  }
  base*=mix(.753f,.334f+weight*.643f*shade,fine);
  rough=.914f;
 }else if(art==-37){
  base*=.924f+.112f*tone+micro*.267f*(noise(st*166.f)-.5f);
  rough=.935f;
 }else if(art==-27){
  // Foyer paving. Stagger the end joints, then close each one when
  // the projected footprint exceeds the joint width.
  float2 row=t/float2(1.211f,.607f);
  row.x+=.5f*floor(row.y);
  float2 gap=abs(fract(row+.5f)-.5f)*float2(1.211f,.607f);
  float joint=(1.f-smoothstep(.0009f,.0012f+pixel,min(gap.x,gap.y)))*min(1.f,.005f/max(pixel,.0001f));
  float quartz=micro*(noise(q*172.f)-.5f);
  float fleck=noise(q*39.2f)-.5f;
  base*=.95f+.042f*hash(floor(row))+.063f*(tone-.15f)+.316f*quartz+.137f*fleck*fine-.249f*joint;
  rough=.292f+.08f*fleck+.19f*joint;
  material=14;
 }else if(art==-28||art==-32||art==-31){
  // The side rails are built from individually sculpted horizontal ribs.
  // The casts at the back of the room have a finer undulating profile.
  bool cast=art!=-28;
  float2 d=art==-31?q:st;
  float period=cast?.077f:.0834f;
  float band=d.y/period;
  float relief=1.f-smoothstep(.215f,.779f,pixel/period);
  float wave=d.x*4.911f;
  float cell=floor(band);
  float taper=sin(1.846f*wave-.315f*band+.56f*sin(2.8f*wave+band*.238f));
  float ripple=sin(wave+.387f*band)*.51f+.183f*taper;
  float levelWind=.177f*sin(.441f*wave+.586f*band);
  band+=cast?ripple*.495f:levelWind+.14f*sin(.953f*wave-.51f*band);
  float ledge=fract(band);
  float seam=1.f-smoothstep(.019f,.039f+min(.361f,pixel/period),min(ledge,1.f-ledge));
  float bevel=.821f-1.719f*smoothstep(.217f,.893f,ledge);
  float edge=noise(float2(d.x*2.32f,cell*1.438f))-.5f;
  float profile=cast?.48f+.41f*ripple:.472f*sin(.923f*wave+.73f*band)+.742f*edge;
  float indent=bevel*profile+.313f*edge;
  float roughness=noise(d*float2(8.92f,193.f));
  float factor=cast?(art==-31?.45f:.842f):1.f;
  base*=1.f+factor*(relief*(.121f*indent+.154f*edge-.218f*seam)+
                    .025f*ripple+.056f*fine*(roughness-.5f));
  float3 along=art==-31?float3(bingV.x,0.f,bingV.y):float3(0,1,0);
  n=normalize(n+along*relief*factor*(.184f*indent+.049f*taper));
  rough=cast?.894f:.589f;
 }else if(art==-29||art==-34||art==-36){
  rough=bingWood(q,st,art==-29,pixel,base);
  material=12;
 }else if(art==-33){
  // Velvet changes value from the hollow of a seat to its rolled edge.
  float fibre=(noise(st*132.1f)-.5f)*micro;
  base*=.879f+.174f*tone+.147f*fibre+.078f*abs(n.y);
  rough=.924f;
 }else if(art==-35){
  material=182;
  rough=.087f;
 }else{
  float pit=micro*smoothstep(.634f,.813f,noise(st*173.f));
  base*=.971f+.049f*tone+.052f*(noise(st*33.2f)-.5f)*fine-.132f*pit;
  rough=.834f;
 }
}

// Diffuse light from the bridges and the audience wallwashers. Also
// evaluate this on visitors and on the piano. All cutoffs are in metres.
// Keep the beam soft at the two sound locks and off the exterior shell.
inline float3 bingLight(float3 p,float3 n,float3 eye,float3 base,float3 rgb,
                        int m,float ao,float dusk,float obstruction){
 float2 q=bingXZ(p);
 float x=q.x,y=p.y,z=q.y;
 float2 a=abs(q);
 float3 N=float3(dot(n.xz,bingU),n.y,dot(n.xz,bingV));
 float2 ell=q/float2(30.56f,20.399f);
 float metric=dot(ell,ell);
 float r=sqrt(metric);
 float3 warm=float3(1.111f,.849f,.619f);
 float3 halfTone=float3(1.f,.917f,.814f);
 float3 ref=reflect(-eye,n);
 float3 w=float3(dot(ref.xz,bingU),ref.y,dot(ref.xz,bingV));
 if(r<.982f&&y<=18.05f){
  float3 pos=float3(x,y,z);
  float inside=1.f-smoothstep(.82f,.981f,r);
  float3 light=float3(.119f,.097f,.087f);
  float3 key=normalize(float3(.39f,12.21f,-1.686f)-pos);
  float3 rim=normalize(float3(10.36f,13.4f,3.721f)-pos);
  float3 fill=normalize(float3(-8.f,14.3f,-3.56f)-pos);
  float incidence=.528f*saturate(dot(key,N))+
                  .247f*saturate(dot(rim,N))+.225f*saturate(dot(fill,N));
  // Broad room light. Chairs in front of the conductor have stronger
  // modelling than the rear row beneath the technical gallery.
  float accent=1.f-.601f*smoothstep(.43f,.833f,r);
  light+=accent*float3(.916f,.634f,.519f)*(.211f+1.058f*incidence);
  float3 bounce=normalize(float3(3.64f,-2.369f,-.364f)-pos);
  float up=saturate(dot(bounce,N));
  light+=up*float3(.263f,.169f,.091f);
  // Wide, overlapping pools of the ring and its two inner bars.
  float stage=1.f-smoothstep(.726f,1.14f,length((q-float2(6.11f,.02f))/float2(10.12f,10.146f)));
  float spot=exp(-.0421f*(sqr(x-2.127f)+sqr(z+.64f)));
  float circle=(1.f-smoothstep(1.9f,5.f,y))*stage;
  float3 ray=mix(warm,float3(.972f,.949f,.923f),stage);
  float apronGlow=exp(-sqr(.131f*x)-sqr(.113f*z));
  light+=ray*(circle*(.425f+.654f*spot)+.416f*apronGlow)*(.175f+incidence);
  // Balance the stage against the dark seating. Preserve the grain of
  // the light floor and the ivory keys in the overlapping beams.
  light*=1.f-.333f*circle*saturate(N.y);
  light*=1.f-.736f*obstruction;
  float gallery=smoothstep(.42f,.74f,r);
  float under=1.f-smoothstep(-1.94f,-1.38f,y);
  float edge=1.f-smoothstep(.0f,.447f,y+2.245f);
  light*=1.f-.322f*gallery*under*edge;
  if(y<2.975f){
   // A low spot outside the exit below each side gallery.
   float2 d=float2(x-.951f,a.y-10.921f);
   float3 toward=float3(-d.x,1.48f-y,-sign(z)*d.y);
   float d2=dot(d,d);
   float down=saturate(dot(N,toward*rsqrt(max(.023f,dot(toward,toward)))));
   float lamp=exp(-d2/(.233f+.447f*sqr(1.211f-y))-.08f*sqr(y-.584f));
   light+=warm*lamp*(.248f+1.93f*down)*(1.f-smoothstep(1.374f,1.649f,y));
   float surface=1.f-smoothstep(-2.24f,-2.132f,y);
   float recess=exp(-sqr(d.x*.568f)-sqr(d.y*.938f))*surface;
   light+=warm*.913f*recess;
   // Indirect falloff down the fronts of the carved gallery walls.
   float vertical=1.f-smoothstep(.144f,.615f,abs(N.y));
   float wall=smoothstep(8.2f,9.811f,a.y)*vertical;
   light*=mix(1.f,.679f+.244f*smoothstep(-2.2f,2.66f,y),wall);
  }
  if(y>2.75f){
   float inlet=1.f-smoothstep(2.47f,5.477f,abs(y-8.771f));
   light+=warm*inlet*(.184f+.214f*up)*(.337f+.524f*incidence);
   float wall=1.f-smoothstep(.64f,1.839f,abs(y-4.331f));
   float across=a.x>17.23f?z:x;
   float spacing=fract(across/1.681f+.5f)-.5f;
   float fan=exp(-sqr(spacing)*13.4f/(.143f+sqr(5.39f-y)));
   light+=float3(.964f,.86f,.789f)*wall*fan*smoothstep(.684f,.85f,r)*.761f;
   float overhead=smoothstep(11.43f,13.041f,y)*(1.f-smoothstep(14.3f,16.5f,y));
   light+=halfTone*overhead*saturate(-N.y)*.201f;
  }
  // Cooler grazers behind the choral terrace. The blue falls across
  // the tall rear fan and fades before the terraced woodwork.
  float well=smoothstep(20.247f,22.773f,x)*(1.f-smoothstep(5.14f,7.384f,a.y))
             *smoothstep(1.28f,6.23f,y);
  float glow=exp(-.052f*z*z-.021f*sqr(y-9.673f));
  light=mix(light,float3(.139f,.338f,1.068f)*(.46f+1.49f*glow),well);
  float3 cast=base*light*ao;
  // Broad reflections of the ring on the varnished deck and instruments.
  if(w.y>.02f&&y<4.2f&&m!=22){
   float2 hit=q+w.xz*((12.33f-y)/w.y)-float2(3.22f,0.f);
   float strip=abs(length(hit)-8.175f);
   float lobe=.036f*exp(-.119f*strip*strip);
   if(m==182){
    float phi=atan2(hit.y,hit.x);
    float lamp=sqr(fract(phi*(48.f/3.14159265f)+.5f)-.5f);
    lobe+=.791f*exp(-17.f*lamp-7.8f*strip*strip)+
          .269f*exp(-sqr((abs(hit.x)-2.922f)*3.07f)-sqr(.124f*hit.y));
   }
   cast+=warm*ao*lobe*(m==182?1.f:circle*saturate(n.y));
  }
  return mix(rgb,rgb*.096f+cast,inside);
 }
 float2 t=bingFoyer(q);
 if(y<1.743f||y>8.174f||t.x< -44.82f||t.x>38.37f||t.y< -25.14f||
    t.y>min(33.23f,29.713f-.39f*t.x))return rgb;
 float perimeter=smoothstep(-44.791f,-39.763f,t.x)*
                 (1.f-smoothstep(31.19f,34.761f,t.y));
 float2 line=abs(fract((t+float2(.031f,1.21f))/3.059f+.5f)-.5f);
 float wash=.61f+.324f*saturate(n.y)+.247f/(.51f+4.131f*dot(line,line));
 float3 room=perimeter*base*ao*warm*(.67f+.541f*dusk)*wash;
 room*=1.f+.51f*smoothstep(5.671f,8.155f,y);
 if(abs(y-1.89f)<.015f&&n.y>.8f&&w.y>.15f){
  float2 ceiling=bingFoyer(q+6.24f*w.xz/w.y);
  float2 lum=abs(fract((ceiling+float2(.031f,1.21f))/3.059f+.5f)-.5f);
  float spread=.029f+.287f*(1.f-w.y);
  float spots=.027f/(spread+.51f)*exp(-dot(lum,lum)/sqr(spread));
  float3 R=float3(dot(w.xz,float2(.978018f,.208521f)),w.y,
                  dot(w.xz,float2(-.208521f,.978018f)));
  float dx=(-40.f-t.x)/min(-.002f,R.x);
  float z0=t.y+R.z*dx;
  float pane=1.f-smoothstep(4.72f,6.36f,dx*R.y);
  float mullion=smoothstep(.01f,.156f,abs(fract((z0-2.08f)/1.785f)-.5f));
  float glass=pane*(.15f+.85f*mullion)*(1.f-smoothstep(21.f,28.f,abs(z0-2.f)));
  room+=ao*(warm*spots+float3(.167f,.21f,.262f)*glass*(1.f-.748f*dusk));
 }
 return rgb+room;
}
