// Original works for the walk through 180 University. Evaluate both
// visible screens and rays reflected in the black polished floor at the
// same point in time. Coordinates are fixed in the frame of the building.
inline float gate(float width,float r,float dx){
 return 1.f-smoothstep(width-dx,width+dx,r);
}
inline float3 eveningSky(float v,float t){
 const float3 dawn=float3(.894f,.292f,.176f);
 float3 peach=float3(1.28f,.576f,.243f);
 float3 blue=mix(float3(.172f,.177f,.411f),float3(.024f,.106f,.217f),.5f+.5f*cos(t*.228f));
 return mix(mix(peach,dawn,smoothstep(.47f,.837f,v)),blue,smoothstep(.58f,1.1f,v));
}
float3 foothillPanel(float2 p,float t,float dx){
 // A low sun over five overlapping ridgelines. Slow variations in
 // parallax correspond to moving sideways along the bay.
 float2 q=p;
 float3 c=eveningSky(q.y,t);
 float2 sun=q-float2(2.295f+.387f*sin(.097f*t),.642f+.106f*cos(.127f*t));
 float r=length(sun);
 c+=float3(.49f,.334f,.102f)*exp(-r*5.1f);
 c=mix(c,float3(2.42f,1.892f,1.177f),gate(.121f,r,dx));
 float mist=noise(float2(q.x*1.29f-t*.054f,q.y*23.f));
 mist+=.52f*noise(float2(q.x*1.478f-t*.069f,q.y*98.f));
 c=mix(c,float3(1.713f,1.083f,.72f),smoothstep(.89f,1.34f,mist)*.455f*smoothstep(.27f,.668f,q.y));
 for(int j=0;j<5;j++){
  float k=float(j);
  float u=q.x+t*(.0024f+k*k*.00086f)+k*11.71f;
  float h=.56f-k*.098f+.076f*sin(u*2.7f)+.037f*cos(u*6.8f+.66f*k);
  h+=.118f*(noise(float2(u*3.f,k))-.5f);
  h+=.038f*(noise(float2(u*19.f,6.13f+k))-.5f);
  float ridge=h+.014f*noise(float2(u*97.f,k));
  float3 ink=mix(float3(.935f,.271f,.159f),float3(.035f,.028f,.098f),smoothstep(-.26f,4.22f,k));
  ink*=float3(.92f,1.08f,1.21f)-.086f*noise(q*float2(3.1f,1.84f)+k);
  float glow=saturate(.514f+.476f*cos(u*2.4f))*.296f;
  ink+=glow*float3(.379f,.265f,.157f)*exp(-sqr((q.y-ridge+.116f)*10.f));
  float edge=gate(ridge,q.y,dx);
  c=mix(c,ink,edge);
  if(j>=2){
   // Individual narrow peaks break up the silhouette of each ridge.
   float treeU=u*(109.f-14.f*k);
   float phase=hash(float2(floor(treeU),k));
   float top=ridge+.07f*phase*phase;
   float w=(top-q.y)*9.f;
   float z=abs(fract(treeU)-.5f);
   float mask=saturate((w-z)*.026f/max(dx,.001f))*gate(top,q.y,dx);
   c=mix(c,ink*.92f,mask*(1-edge));
  }
 }
 // A flock crosses in front of the last light.
 for(int j=0;j<9;j++){
  float k=float(j),b=abs(k-4.f);
  float2 d=q-float2(fract(t*.023f+.25f)*4.6f-.384f-b*.067f,.818f+.029f*(k-4.f)+.014f*sin(.836f*t+k));
  float y=(d.y-.002f)-abs(d.x)*(.21f+.48f*cos(5.2f*t+k));
  float w=gate(.022f-.0011f*b,abs(d.x),dx)*gate(.0022f,abs(y),dx);
  c=mix(c,float3(.029,.017,.06),w);
 }
 return c;
}
float3 tidePanel(float2 p,float t,float dx,float v){
 // Luminous rings intersect a soft-moving surface. At either end of the
 // room the viewer's distance from the display changes its centre.
 float angle=t*.43f+p.x*3.2f;
 float2 center=float2(.157f*sin(t*.825f),.084f*cos(t*.673f));
 float2 q=p-center;
 q.x+=.044f*sin(q.y*6.f+t*.31f);
 q.y+=.071f*sin(p.x*3.81f+t*.8f);
 float r=length(q);
 float phase=r*5.12f+v*.644f-t*1.163f;
 float h=.5f+.5f*cos(phase);
 float3 c=mix(float3(.012f,.027f,.081f),float3(.046f,.842f,.797f),h*h);
 c=mix(c,float3(1.637f,.331f,.089f),saturate(.5f+.5f*sin(phase*.73f-r*.122f+v)));
 c+=float3(.626f,.747f,1.16f)*pow(saturate(.5f+.5f*cos(phase*3.014f)),15.f)*(.37f+.326f*cos(angle));
 c+=float3(.898f,.535f,.293f)*exp(-12.f*r*r);
 c*=.64f+.31f*noise(p*3.759f+t*.077f);
 c+=gate(.006f,abs(fract(phase*.3467f)-.5f),dx+.002f)*float3(.816f,.685f,.513f);
 return c;
}
float3 orchardPanel(float2 p,float t,float dx){
 // Thousands of points describe an orchard disturbed by a travelling
 // gust. Bend whole rows first. Keep each tiny light at its own phase.
 float2 q=p;
 q.x+=.164f*cos(p.y*7.69f+1.82f*sin(q.x*2.86f+t*.43f)+t*.482f);
 q.y+=.147f*cos(p.x*4.15f+t*.652f)+.043f*sin(q.x*9.373f+q.y*4.f-t*.33f);
 float2 tile=q*54.5f;
 float2 id=floor(tile);
 float k=hash(id),r=hash(id+float2(37.4f,8.f));
 float2 c=fract(tile)-.5f;
 c+=.219f*float2(cos(2.32f*t+k*43.f),sin(t+r*41.f));
 float phase=id.x*.061f-id.y*.048f+t*.714f;
 float glow=.52f+.43f*cos(phase)+.048f*sin(id.y*.337f+t);
 float val=saturate(glow*.75f+.293f*r)*(.27f+.81f*k);
 float3 pigment=mix(float3(.099,.204,.792),float3(.026f,1.12f,.916f),saturate(.621f+.686f*cos(phase*1.49f)));
 pigment=mix(pigment,float3(1.49f,.763f,.327f),smoothstep(.756f,1.f,glow*.63f+r*.379f));
 float d=length(c);
 float z=gate(.062f+.224f*val,d,max(.010f,dx*49.f));
 return float3(.003f,.003f,.026f)+pigment*(.086f+.177f*glow+1.381f*z)*val;
}
float3 galleryEmission(int m,float3 p,float d,constant Frame& f){
 float t=fmod(f.eyeTime.w,9814.f);
 float dx=max(.00042f,d*.000242f);
 if(m==87)return foothillPanel(float2((25.942f-p.z)/3.048f+1.785f,(p.y-.414f)/3.048f),t,dx);
 if(m==88){
  float dir=sign(39.524f-p.z);
  float2 offset=float2(p.x+19.285f,p.y-2.003f);
  float2 pull=float2(f.eyeTime.x+19.285f,f.eyeTime.y-1.63f);
  offset-=clamp(pull,-1.f,1.f)*.24f;
  return tidePanel(offset,t,dx,dir);
 }
 if(m==89)return tidePanel(float2(p.x+19.285f,(p.z-39.524f)*.764f),t,dx,0.f);
 if(m==90)return orchardPanel(float2((-p.x-13.1335f)/3.329f,(p.y-.4185f)/3.329f),t,dx);
 float2 pt=p.xz-float2(-20.123f,60.203f);
 float a=atan2(pt.x,pt.y);
 float g=p.y-1.461f;
 float az=a-.323f*t+g*2.035f;
 float3 c=eveningSky(g+.533f+sin(az*3.f)*.292f,t);
 float v=sin((g+sin(az*3.f)*.061f)*88.f+t*.746f);
 return c*(v*.24f+.612f)+smoothstep(.824f,.982f,cos(3.f*az))*float3(.212,.113,.071);
}


// Low spatial frequencies reflected onto the room. Full detail, with
// correct parallax, is sampled by the reflection rays on polished surfaces.
float3 exhibitionLight(float3 p,float3 n,constant Frame& f){
 float t=f.eyeTime.w;
 if(p.z<34.f){
  float3 lamp=float3(-23.617f,2.032f,clamp(p.z,20.754f,31.222f));
  float3 toLamp=lamp-p;
  float facing=.593f+.407f*dot(normalize(toLamp+.001f),n);
  float scale=1.633f/(1.f+.216f*dot(toLamp,toLamp));
  return float3(1.f,.426f,.229f)*facing*scale+float3(.13f,.199f,.203f);
 }
 if(p.z<45.44f){
  float3 a=tidePanel(float2((p.x+19.285f)*.25f,(p.z-39.524f)*.213f),t,.014f,0.f);
  float band=abs(p.x+19.285f);
  float rim=1.f-smoothstep(.03f,.728f,abs(band-2.18f));
  float fade=smoothstep(34.f,36.f,p.z)*(1.f-smoothstep(43.f,45.5f,p.z));
  float dl=abs(p.z-39.524f);
  float gate=(1.f-smoothstep(.886f,1.09f,dl));
  float w=(1.f-smoothstep(1.85f,2.94f+1.176f*gate,band))*(1.f-smoothstep(3.71f,4.146f,dl));
  float line=rim*(1.f-smoothstep(.15f,.821f,min(abs(p.y-.162f),abs(p.y-4.162f))));
  return float3(.062f,.391f,.418f)*(.76f+fade*(1.664f+line*4.4f))*(1.f-.5f*w)+
   a*(.22f+w*1.298f)*fade+float3(.086f);
 }
 if(p.z<55.776f){
  float3 lamp=float3(clamp(p.x,-26.394f,-13.255f),2.121f,55.131f);
  float3 dl=lamp-p;
  return float3(.103f,.255f,.602f)*(.265f+(1.541f+dot(n,normalize(dl+.001f)))/(1.f+.083f*dot(dl,dl)));
 }
 return float3(.391f,.375f,.362f);
}

