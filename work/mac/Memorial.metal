// Interior of Memorial Church. The longitudinal axis follows the nave from
// the bronze entrance to the chancel. Distances are in metres.
constant float2 churchX=float2(-.38237551f,-.92400673f);
constant float2 churchZ=float2(.92400673f,-.38237551f);
inline float3 churchDir(float3 w){
 return float3(dot(w.xz,churchX),w.y,dot(w.xz,churchZ));
}
inline float3 churchPoint(float3 p){
 return churchDir(p-float3(-1968.686751f,7.636f,693.449996f));
}
inline bool nearChurch(float3 p){
 return abs(p.x+1968.7f)<33.f&&abs(p.z-693.45f)<28.f&&p.y>7.508f&&p.y<30.2f;
}
inline float reliefLine(float d,float width,float pixel){
 return 1.f-smoothstep(width,width+pixel,abs(d));
}
// Carved vine, almond-shaped leaves and a pearl border. Work in the
// unrolled coordinate of the arch so the design follows the radius.
inline void frieze(float2 uv,thread float3& base,thread float& rough){
 float2 d=max(fwidth(uv),float2(.002f));
 float k=1.f-smoothstep(.133f,.391f,d.x);
 float dx=min(.083f,max(d.x,d.y));
 float a=fract(uv.x),b=fract(uv.y);
 float2 q=float2(a-.5f,b-.5f);
 float r=length(q);
 float angle=atan2(q.y,q.x);
 float bloom=.204f+.068f*cos(angle*6.f);
 float stem=.242f*sin(6.28319f*a);
 float centre=reliefLine(r,.073f,dx);
 float w=reliefLine(q.y-stem,.021f,dx);
 float petal=reliefLine(r-bloom,.034f,dx);
 float inside=reliefLine(r-bloom*.577f,.011f,dx);
 float rim=reliefLine(abs(q.y)-.451f,.024f,dx);
 float2 seed=float2(fract(a*6.f)-.5f,(abs(q.y)-.363f)*7.1f);
 float pearl=reliefLine(length(seed),.207f,dx*5.f);
 float f=clamp(.082f+.316f*centre+.331f*w+.584f*petal+.273f*inside+.61f*rim+.527f*pearl,0.f,1.f);
 float value=mix(.332f,f,k);
 base=mix(float3(.472f,.354f,.222f),float3(.997f,.888f,.682f),value);
 rough=.819f-.329f*value;
}
// Painted geometric lights over the gallery. Work in the coordinate of a
// single opening so the came follows the roundel and the arched border.
inline float3 jewelLight(float2 uv,float3 q){
 float2 p=float2(uv.x-.5f,(uv.y-.234f)*2.245f);
 float pix=clamp(max(fwidth(p).x,fwidth(p).y),.002f,.25f);
 float radius=length(p);
 float edge=length(float2(p.x,min(p.y,0.f)));
 float theta=atan2(p.y,p.x+.00001f);
 float stem=.254f+.103f*cos(8.f*theta);
 float2 lozenge=float2(p.y+p.x,p.y-p.x)*4.652f;
 float2 cells=floor(lozenge);
 float2 lead=abs(fract(lozenge)-.5f);
 float seed=hash(floor(3.f*q.zx+q.yy));
 float choice=hash(cells+float2(48.f,73.f)*sign(q.x));
 float3 glass=mix(float3(.046f,.083f,.256f),float3(.289f,.63f,.837f),choice);
 if(p.y<.423f){
  glass=mix(float3(.49f,.111f,.124f),float3(.241f,.482f,.703f),step(stem,radius));
  if(radius<.121f)glass=float3(.901f,.705f,.311f);
  if(abs(radius-stem)<.031f)glass=float3(.912f,.613f,.145f);
 }else if(abs(p.x)<.303f&&choice>.417f)
  glass=mix(float3(.564f,.184f,.119f),float3(.972f,.712f,.515f),choice);
 float seam=smoothstep(.481f-pix,.491f,max(lead.x,lead.y));
 if(edge>.407f){
  glass=abs(edge-.456f)<.028f?float3(.751f,.503f,.189f):float3(.085f,.126f,.231f);
  seam=reliefLine(abs(edge-.453f)-.027f,.009f,pix);
 }
 return glass*(.916f+seed*.148f)*(1.f-.926f*seam*(1.f-smoothstep(.068f,.18f,pix)));
}

inline float3 illuminatedPrint(float3 pigment,float2 st,float pixel){
 // Restore light through the cut glass while keeping the silhouettes
 // in each engraving. The paper would otherwise read as a white lamp.
 float2 g=float2(.877f*st.x+.427f*st.y,.749f*st.y-.63f*st.x);
 g=g*5.72f+.37f*float2(noise(st*2.41f),noise(st*3.67f));
 float key=hash(floor(g));
 float2 lead=abs(fract(g)-.5f);
 float border=smoothstep(.448f,.493f,max(lead.x,lead.y));
 float field=noise(st*2.361f);
 float3 sapphire=float3(.132f,.328f,.588f);
 float3 amber=float3(.733f,.412f,.116f);
 float3 dye=mix(sapphire,float3(.683f,.128f,.052f),smoothstep(.307f,.747f,field));
 dye=mix(dye,amber,smoothstep(.572f,.859f,key));
 float ink=dot(pigment,float3(.2126f,.7152f,.0722f));
 float3 glass=mix(dye,float3(.668f,.741f,.839f),.208f+.429f*ink);
 glass*=pigment*(.938f+.121f*key);
 return glass*(1.f-.819f*border*(1.f-smoothstep(.019f,.071f,pixel)));
}
// Three interlocked marble roundels on the landing. The central flower is
// laid out about the axis of the red runner. The side ones taper with the
// curve of the steps.
inline void sanctuaryPavement(float2 p,float pixel,thread float3& base){
 float x=abs(p.x);
 bool side=x>2.51f;
 float2 q=side?float2((x-4.481f)*1.23f,p.y+17.592f):p+float2(0.f,16.813f);
 float r=length(q)*.448f;
 float angle=atan2(q.y,q.x+.00001f);
 float width=.449f*pixel;
 float gold=reliefLine(r-.32f,.017f,width)+reliefLine(r-.72f,.008f,width);
 float band=reliefLine(r-.821f,.033f,width)+reliefLine(r-.98f,.008f,width);
 float rose=.384f+.143f*cos(6.f*angle);
 band+=reliefLine(r-rose,.009f,width);
 gold+=reliefLine(r-rose*.371f,.024f,width);
 float spiral=reliefLine(r-.903f-.028f*cos(42.f*angle),.017f,width);
 float wreath=reliefLine(r-.216f,.029f,width);
 float fleck=.251f*noise(q*18.f);
 base=mix(base,float3(.473f,.283f,.13f)+fleck,saturate(gold));
 base=mix(base,float3(.542f,.197f,.146f)+fleck,saturate(band));
 base=mix(base,float3(.273f,.298f,.204f)+fleck,saturate(wreath+spiral));
}
inline void memorialFinish(float3 p,int art,float2 uv,thread float3& base,
                           thread float3& n,thread float& rough,thread int& m){
 float3 q=churchPoint(p),N=churchDir(n);
 float2 st=abs(N.y)>.644f?q.xz:float2(abs(N.x)>abs(N.z)?q.z:q.x,q.y);
 float pixel=clamp(max(length(dfdx(st)),length(dfdy(st))),.00038f,.51f);
 float close=1.f-smoothstep(.007f,.034f,pixel);
 m=187;
 if(art==-43||art==-46||art==-47){
  bool floorboard=art==-43;
  if(floorboard||art==-47)st=abs(N.y)>.447f?q.zx:st;
  if(art==-47)st=abs(q.z+8.05f)<7.94f?q.zx:q.xz;
  float w=floorboard?.1197f:.178f;
  float plank=floor(st.x/w);
  float h=hash(float2(plank,3.f));
  float2 hq=float2(st.x/w,st.y*.37f+h*4.f);
  float2 joints=min(fract(hq),1.f-fract(hq))*float2(w,2.7f);
  float cut=1.f-smoothstep(.00078f,.00078f+pixel,min(joints.x,joints.y));
  float grain=noise(float2(st.x*17.f,st.y*1.77f));
  float lines=noise(float2(st.x*184.f+grain*2.69f,st.y*6.f));
  float light=.861f+.115f*grain+.149f*noise(float2(st.x*43.f,st.y*2.07f));
  light+=.118f*close*(lines-.5f);
  if(art!=-46)light*=.92f+.159f*h-.482f*cut*(1.f-smoothstep(.005f,.038f,pixel));
  base*=light;
  rough=(floorboard?.338f:.484f)+.103f*(grain-.39f);
  m=floorboard?190:188;
 }else if(art==-44||art==-45){
  float2 scale=float2(1.76f,.673f);
  float a=noise(st*scale+3.655f),b=noise(st*7.47f);
  float vein=1.f-smoothstep(.015f,.129f,abs(.428f-a-.083f*b));
  base*=.92f+.13f*a+.09f*b-.109f*vein;
  if(art==-44){
   float2 f=st/.624f;
   float2 edge=min(fract(f),1.f-fract(f));
   base*=1.f-.249f*reliefLine(min(edge.x,edge.y),.002f,pixel/.624f)*close;
   m=190;
  }
  rough=.327f;
  if(art==-44&&abs(q.y-.924f)<.02f&&q.z< -13.f)
   sanctuaryPavement(q.xz,pixel,base);
 }else if(art==-58){
  // Diamond ornament between the arched glass lights. Keep the gold
  // ground continuous and let the ultramarine inlay catch shadow.
  float2 fg=float2(uv.x+uv.y,uv.y-uv.x);
  float2 tile=fract(fg)-.5f;
  float2 grid=abs(tile);
  float arc=atan2(tile.y,tile.x+.000001f);
  float r=length(tile);
  float dx=clamp(max(fwidth(fg).x,fwidth(fg).y),.003f,.428f);
  float radius=.211f+.076f*cos(arc*4.f);
  float rim=reliefLine(max(grid.x,grid.y)-.461f,.024f,dx);
  float petal=1.f-smoothstep(radius,radius+dx,r);
  float stitch=reliefLine(r-radius*.556f,.019f,dx);
  float stem=reliefLine(min(grid.x,grid.y),.02f,dx);
  float glyph=saturate(rim+petal+stem*.734f-stitch*.832f);
  float motif=mix(glyph,.394f,smoothstep(.065f,.34f,dx));
  float sparkle=hash(floor(st*58.f))-.5f;
  float3 gold=mix(float3(.693f,.469f,.214f),float3(.856f,.595f,.336f),noise(st*5.f));
  base=mix(gold,float3(.121f,.14f,.156f),.811f*motif);
  base*=(1.f+.229f*sparkle*close)*.586f;
  rough=.319f+.334f*motif;
  m=185;
 }else if(art==-59){
  float ink=(1.f-smoothstep(.206f,.562f,base.g))*(1.f-smoothstep(.011f,.042f,pixel));
  base=mix(float3(.85f,.736f,.57f),float3(.113f,.069f,.031f),ink*.929f);
  base*=.94f+.103f*noise(st*7.29f)+close*.082f*(noise(st*105.f)-.5f);
  rough=.693f;
 }else if(art==-48){
  float d=abs(q.x);
  float border=reliefLine(abs(d-.829f)-.018f,.0043f,pixel);
  float narrow=reliefLine(d-.781f,.0077f,pixel);
  float hem=smoothstep(.858f,.91f,d);
  float nap=.873f+.147f*noise(st*28.f)+close*.192f*(noise(st*341.f)-.5f);
  base=mix(base,float3(.884f,.63f,.386f),border*.84f+narrow*.16f)*nap*(1.f-.333f*hem);
  rough=.884f;
 }else if(art==-49){
  base*=.905f+.161f*noise(st*15.7f);
  rough=.278f;m=186;
 }else if(art==-51||art==-52){
  if(art==-52){
   float3 c=base;
   // Increase contrast in the high-key Resurrection and Ascension
   // panels. Leave the lower, richly coloured glass at full exposure.
   if(q.z< -24.f){
    float outer=smoothstep(1.73f,3.82f,abs(q.x));
    float gain=mix(1.327f,.598f,outer);
    base=c*mix(1.f,.405f+.678f*c.g,outer)*gain;
   }else base=c*.741f;
  }
  m=183;rough=.151f;
 }else if(art==-56||art==-57){
  base=art==-56?illuminatedPrint(base,st,pixel):jewelLight(uv,q);
  m=183;rough=.152f;
 }else if(art==-53){
  float2 xy=st*58.f;
  float2 cell=floor(xy+float2(.109f,.172f));
  float seed=hash(cell)-.5f;
  float2 edge=abs(fract(xy)-.5f);
  float seam=smoothstep(.401f,.494f,max(edge.x,edge.y));
  base*=1.f+close*(.283f*seed-.179f*seam);
  rough=.523f+.366f*seed*close;m=185;
 }else if(art==-54){
  rough=.157f;m=184;
 }else if(art==-55){
  frieze(uv,base,rough);
 }else{
  rough=.77f;
  base*=.942f+.087f*noise(st*7.14f)+.137f*close*(noise(st*135.f)-.5f);
 }
}

// Restrict the light to the connected interior. Keep the nearby sandstone,
// the outdoor return of the portal and the roof tiles under the open sky.
inline bool inMemorial(float3 q){
 float x=abs(q.x),y=q.y,z=q.z,a=abs(z+8.05f);
 if(z>28.207f||y<-.06f)return false;
 if(x<7.958f&&a<8.08f&&y<22.397f)return true;
 if(z>-.684f&&x<7.888f&&y<19.636f-.749f*x)return true;
 if(z>5.19f&&x<10.791f&&y<(z>22.619f?5.91f:7.648f))return true;
 float r=length(float2(x,min(0.f,z+20.15f)));
 if(z<-15.51f&&r<7.902f&&y<18.61f-.813f*r)return true;
 float d=length(float2(a,max(0.f,x-(q.x>0.f?15.46f:14.52f))));
 return d<7.942f&&y<18.61f-.813f*d;
}

// Area under a seat receives less skylight. The contact fades round the
// end boards. At the crossing the rows are arcs, centred behind the rail.
inline float pewShade(float x,float z){
 float u=abs(x), cover=0.f;
 if(z>5.94f&&z<21.053f){
  float rank=clamp(round((z-6.825f)/1.03f),0.f,13.f);
  float d=z-(6.825f+1.03f*rank);
  float ends=max(1.02f-u,u-6.495f);
  cover=exp2(-9.7f*d*d)*(1.f-smoothstep(-.11f,.21f,ends));
 }else if(z<5.886f){
  float r=length(float2(x,z+22.12f));
  if(u<7.67f&&z> -9.f){
   constexpr float last[13]={5.162f,5.538f,5.89f,6.264f,6.656f,7.04f,6.342f,
                             5.646f,5.414f,5.471f,5.579f,5.705f,5.811f};
   int i=clamp(int(round((r-14.686f)/1.027f)),0,12);
   float d=r-(14.686f+1.027f*float(i));
   float ends=max(1.02f-u,u-last[i]);
   cover=exp2(-9.3f*d*d)*(1.f-smoothstep(-.11f,.21f,ends));
  }
  if(u>6.f&&z<0.f&&z> -12.528f){
   float t=atan2(u,z+22.12f);
   float j=clamp(round((r-14.52f)/1.059f),0.f,9.f);
   float d=r-(14.52f+1.059f*j-.073f*max(0.f,j-6.f));
   float end=min(.762f-.009f*j,.692f+.011f*abs(j-2.f));
   float ends=max(.502f+.006f*j-t,t-end);
   if(j==5.f||j==6.f)ends=max(ends,.031f-abs(t-.63f));
   cover=max(cover,exp2(-9.3f*d*d)*(1.f-smoothstep(-.128f,.271f,r*ends)));
  }
  if(u>11.5f&&z< -1.f){
   bool outer=x< -17.41f;
   float i=clamp(round(outer?(u-17.955f)/.989f:(u-12.936f)/1.032f),0.f,3.f);
   float d=u-(outer?17.955f+.989f*i:12.936f+1.032f*i);
   float ends=outer?max(-13.03f+1.041f*i-z,z+3.18f+.934f*i):
                    max(-14.187f-z,z+11.18f-1.192f*i);
   cover=max(cover,exp2(-9.3f*d*d)*(1.f-smoothstep(-.13f,.29f,ends)));
  }
 }
 return 1.f-.697f*cover;
}
inline float3 memorialLight(float3 p,float3 n,float3 eye,float3 base,float3 rgb,
                             int m,float ao,float dusk){
 float3 q=churchPoint(p);
 if((m<183||m>190)&&!inMemorial(q))return rgb;
 float day=1.f-.79f*dusk;
 if(m==184)return base*(q.y>21.f?6.9f*day:5.27f+1.6f*dusk);
 if(m==183){
  // Painted shadows stay dark in the middle of a luminous window.
  return base*float3(2.53f,2.65f,2.83f)*day+sqrt(max(0.f,base))*.063f;
 }
 float3 N=churchDir(n);
 float3 V=churchDir(eye);
 float3 R=reflect(-V,N);
 float x=q.x,y=q.y,z=q.z,u=abs(x),a=z+8.05f;
 float r2=x*x+a*a;
 float3 cream=float3(.945f,.862f,.736f);
 float3 warm=float3(1.092f,.748f,.509f);
 float3 sky=float3(.645f,.799f,1.073f)*day;
 float3 L=float3(.071f,.052f,.044f)+float3(.052f,.067f,.069f)*day;
 float3 glint=0.f;
 float lift=saturate(.56f+.47f*N.y);
 float edge=1.f-saturate(dot(N,V));
 float shiny=.019f;
 if(m==186)shiny=.783f;
 if(m==185)shiny=.208f;
 if(m==188||m==190)shiny=.308f;
 float3 top=float3(-x,19.44f-y,-a);
 float3 key=normalize(top);
 float skylight=exp2(-r2*.0074f);
 float rim=saturate(dot(key,N));
 L+=sky*skylight*(.192f+1.183f*rim)*(.581f+.419f*lift);
 // Broad light over the chancel, four crossing piers and the gilded apse.
 float chancel=exp2(-.0084f*sqr(z+20.491f)-.0074f*x*x);
 float3 spot=normalize(float3(-2.62f,12.53f,-17.211f)-q);
 float facing=saturate(dot(spot,N));
 L+=cream*chancel*(.259f+.921f*facing+.186f*lift);
 float goldWall=exp2(-.14f*sqr(y-6.7f))*chancel;
 L+=warm*.357f*goldWall;
 // The three large pendants repeat at the same pitch as the transverse ties.
 float zLamp=clamp(round((z-3.37f)/8.16f),0.f,2.f)*8.16f+3.37f;
 float3 offset=float3(-x,10.726f-y,zLamp-z);
 if(abs(a)<7.81f&&u>6.39f)
  offset=float3(sign(x)*11.863f-x,9.664f-y,-a);
 float r=dot(offset,offset);
 float fall=32.f/(25.f+r);
 float3 dir=offset*rsqrt(.001f+r);
 float cone=saturate(dot(dir,N));
 L+=warm*fall*(.228f+.829f*cone);
 float align=saturate(dot(R,dir));
 glint+=warm*(2.05f*powr(align,67.f)+.29f*powr(align,7.f))*fall;
 glint+=cream*.617f*chancel*powr(saturate(dot(spot,R)),24.f);
 glint+=sky*skylight*powr(saturate(dot(key,R)),13.f);
 // Blue-white light on the window reveals, with ruby and amber shafts
 // broken by the piers. Project in room coordinates so they stay fixed
 // on both the runner and the visitor when the camera moves.
 float nave=smoothstep(.29f,5.39f,z)*(1.f-smoothstep(20.55f,23.46f,z));
 float edgeZ=(z-9.0975f)/5.475f;
 float loc=fract(edgeZ+.5f)-.5f;
 float along=5.475f*loc;
 float pane=exp2(-.236f*sqr(y-4.531f)-.58f*along*along)*nave;
 float3 toward=normalize(float3(sign(x+.005f)*10.6f-x,4.43f-y,-along));
 float open=smoothstep(6.44f,9.3f,u);
 L+=sky*pane*(.44f+1.185f*saturate(dot(toward,N)))*(.36f+.64f*open);
 float3 tint=float3(.343f,.494f,.81f);
 if(nave>.001f){
  // The pool on the floor is displaced from the window that cast it.
  // Choose the nearest *projected* bay, so there is no seam a stride
  // before the colour reaches the centre aisle.
  float depth=10.52f-x;
  float projected=z-.139f*depth-9.0975f;
  float windowZ=clamp(round(projected/5.475f),0.f,2.f)*5.475f;
  float2 st=float2(4.83f-depth*.419f-y,projected-windowZ);
  float speck=noise(st*3.416f);
  float dye=noise(st*1.827f+64.f);
  tint=mix(tint,float3(1.03f,.082f,.067f),smoothstep(.42f,.71f,dye));
  tint=mix(tint,float3(1.143f,.683f,.247f),smoothstep(.442f,.764f,speck));
  float shaft=exp2(-1.126f*sqr(st.y)-.571f*sqr(st.x-.29f));
  float mask=1.f-smoothstep(1.96f,2.49f,abs(st.y));
  float clearance=smoothstep(.12f,.684f,st.x+1.41f);
  float3 painted=tint*shaft*(.614f+1.58f*speck)*mask*clearance;
  L+=day*nave*(painted+cream*exp2(-.183f*dot(st,st))*.208f)*(.186f+.856f*lift);
  // Warm wall wash above the stone dado and under the aisle arches.
  float rib=exp2(-.324f*sqr(u-8.06f)-.148f*sqr(y-4.369f));
  float fill=smoothstep(5.076f,8.3f,u)*exp2(-.054f*sqr(y-4.79f));
  L+=nave*(float3(1.062f,.733f,.497f)*(.153f+.309f*lift+rib*.576f+fill*.414f));
 }
 if(y>9.f){
  // Gently light the underside of the dark rafters from the cornice.
  float height=smoothstep(9.f,13.7f,y);
  float flux=.7f+.43f*exp2(-sqr(loc*5.f));
  float well=exp2(-.214f*sqr(u-6.4f)-.272f*sqr(y-14.61f));
  L+=warm*height*flux*(.248f+.832f*well);
  L+=cream*skylight*smoothstep(12.f,17.5f,y)*(.354f+.689f*day);
 }
 if(z>21.123f&&y<6.041f){
  float hall=smoothstep(21.123f,23.53f,z)*(1.f-smoothstep(4.54f,6.041f,y));
  float portal=exp2(-.24f*sqr(z-28.395f)-.42f*sqr(x));
  L=mix(L,float3(.329f,.266f,.214f)+sky*(portal*.946f+.153f*lift),hall);
 }
 // Reflected amber over the apse beams and thin blue strips across the
 // deep gallery ceiling. Wall lamps shape the pools below the galleries.
 if(u>9.83f&&abs(a)<8.01f){
  float under=(1.f-smoothstep(4.806f,6.481f,y))*smoothstep(9.83f,14.71f,u);
  float2 radius=float2(u-(x>0.f?15.46f:14.52f),a);
  float theta=atan2(radius.y,max(.001f,radius.x));
  float t=round(theta/.592f)*.592f;
  float2 foot=7.26f*float2(cos(t),sin(t))-radius;
  float3 lamp=float3(sign(x)*foot.x,4.566f-y,foot.y);
  float reach=4.84f/(3.16f+dot(lamp,lamp));
  float3 ray=normalize(lamp);
  L+=under*(sky*(reach*(.311f+1.413f*saturate(dot(ray,N))))+cream*.211f);
  glint+=under*sky*.926f*reach*powr(saturate(dot(ray,R)),15.f);
  float window=exp2(-.094f*sqr(length(radius)-7.29f)-.271f*sqr(y-9.1f));
  L+=sky*window*.734f;
  float coffers=exp2(-.247f*sqr(u-14.801f)-.18f*sqr(y-3.681f));
  L+=warm*coffers*(.487f+.732f*lift);
 }
 if(z< -16.37f){
  float radial=sqrt(x*x+sqr(z+20.15f));
  float cornice=exp2(-.218f*sqr(radial-6.43f)-.092f*sqr(y-11.8f));
  float vault=smoothstep(10.7f,14.6f,y);
  float glow=smoothstep(16.37f,19.89f,-z);
  L+=warm*glow*(cornice*.572f+vault*.721f);
  if(m==188) L+=warm*glow*(.574f*cornice+.796f*vault);
 }
 // Contact beneath each row, without stamping a shadow onto moving people.
 if(m==190&&y<.022f)L*=pewShade(x,z);
 float local=.249f+.751f*saturate(ao);
 float3 reply=base*L+shiny*glint*(.277f+.723f*edge)*(.731f*base+.113f);
 float bounce=m==185?.838f:(m==188?.439f:.614f);
 if(m==190&&z< -13.91f&&u<7.51f)bounce*=.751f;
 return reply*local*bounce+rgb*.039f;
}
