// Geometry begins in campus survey coordinates, already registered to the
// shared street grid by geo/stanford/bake.py. The G-buffer and light pass
// are the same ones used by the downtown storefronts and their reflections.
struct SchoolFinish {
 int4 record;
 float4 detail;
};
vertex Draw campusVertex(device const Vertex* v [[buffer(0)]],constant Frame& f [[buffer(1)]],uint k [[vertex_id]]){
 Vertex a=v[k];
 Draw o;
 o.fromEye=float3(a.p)-f.eyeTime.xyz;
 o.position=projectEye(o.fromEye,f);
 o.norm=half3(a.info.xyz)/126.h;
 o.uv=a.uv;
 o.color=half4(half3(a.color.rgb)/255.h,1.h);
 o.mat=ushort((int(a.info.w)+64)*256+int(a.color.a));
 o.drift=0;o.fade=1;o.loose=0;
 return o;
}

inline half4 campusPaint(int id,float2 uv,float mip,
 texture2d_array<half> small,texture2d_array<half> regular,
 texture2d_array<half> large,texture2d_array<half> fine){
 uint j=uint(id)&2047u;
 switch(id>>11){
  case 0:return small.sample(tile,uv,j,bias(mip));
  case 1:return regular.sample(tile,uv,j,bias(mip));
  case 2:return large.sample(tile,uv,j,bias(mip));
  default:return fine.sample(tile,uv,j,bias(mip));
 }
}

// Registration from the ornamental relief chart to LC-DIG-highsm-25336.
// The pediment, the row of seven arched windows and the three portals
// have distinct scales. Work in the plane of each one, preserving reveals.
inline float2 memorialInlay(float2 uv){
 float2 g=660.f*uv;
 float x=g.x,y=g.y;
 float upper=clamp((x-335.f)/332.f,-1.f,1.f);
 float side=abs(upper);
 float windowY=363.f+1.265f*(y-219.f);
 windowY+=.142f*min(0.f,y-219.f)-.131f*max(0.f,y-270.f);
 windowY-=.080f*max(0.f,y-396.f);
 float eaves=mix(138.f,404.f,side);
 float rise=saturate((y-side*240.f)/max(12.f,273.f-240.f*side));
 float v=mix(eaves+1.046f*(y-side*240.f),windowY,rise);
 float sill=saturate((y-391.f)/72.f);
 float lower=633.f+(y-455.f)*1.229f;
 v=mix(v,lower,sill);
 float edges=mix(377.f,401.f,saturate(y*.00218f));
 float u=490.f+upper*edges;
 float windows=1.f-smoothstep(181.f,311.f,abs(x-335.f));
 float pane=491.f+1.192f*(x-336.f);
 u=mix(u,pane,windows*smoothstep(191.f,253.f,y)*(1.f-smoothstep(397.f,436.f,y)));
 float portal=x<177.f?282.f+(x-177.f)*1.087f:x<334.f?282.f+(x-177.f)*1.322f:
              x<499.f?489.554f+(x-334.f)*1.261f:697.619f+(x-499.f)*1.164f;
 u=mix(u,portal,smoothstep(447.f,556.f,y));
 float roof=143.f+abs(u-492.f)*.668f;
 return float2(clamp(u,92.f,885.f)/960.f,clamp(max(roof,v),132.f,881.f)/884.5f);
}

fragment GPixel campusFinish(Draw i [[stage_in]],constant Frame& f [[buffer(1)]],
 device const SchoolFinish* finishes [[buffer(5)]],
 texture2d_array<half> maps [[texture(0)]],texture2d_array<half> scans [[texture(3)]],
 texture2d_array<half> arm [[texture(4)]],texture2d_array<half> small [[texture(5)]],
 texture2d_array<half> regular [[texture(6)]],texture2d_array<half> large [[texture(7)]],
 texture2d_array<half> fine [[texture(8)]],texture2d<half> shelter [[texture(9)]],
 constant float2& soilOrigin [[buffer(6)]]){
 SchoolFinish look=finishes[i.mat];
 float3 p=f.eyeTime.xyz+i.fromEye;
 float3 n=normalize(float3(i.norm)+float3(0,1.e-7f,0));
 float3 geometric=n;
 int m=look.record.z;
 float3 base=float3(i.color.rgb);
 float2 uv=i.uv;
 float rough=clamp(look.detail.x,.04f,.96f);
 // Asphalt on the two pedestrian and bicycle approaches continues
 // through the gate. Panel joints begin at the concrete paving inside.
 float verge=1.f-smoothstep(12.8f,24.5f,abs(p.z-46.817f+.423f*(p.x+470.195f)));
 verge*=smoothstep(-897.f,-873.f,p.x)*(1.f-smoothstep(-484.f,-459.f,p.x));
 // Match the gate lawn on both sides of the survey boundary. Drier
 // arboretum soil reappears gradually under the first oaks.
 float entry=look.detail.w>0.f&&m==44?verge*smoothstep(-565.f,-537.4f,p.x):0.f;
 if(look.record.w==-1&&verge>.55f){
  m=2;
  base=float3(.451f,.427f,.396f)*(.911f+.13f*noise(p.xz*.24f));
 }
 if(look.record.w==-2&&verge>.55f){
  float3 grain=float3(maps.sample(tile,float2(p.x,-p.z)/5.49f,2).rgb);
  base=float3(.443f,.435f,.424f)*grain*1.257f;
 }else if(look.record.x>=0){
  int art=look.record.w;
  bool inlay=art>0&&!(uv.y<.14f&&(uv.x<.096f||uv.x>.902f));
  half4 image=campusPaint(inlay?art:look.record.x,inlay?memorialInlay(uv):uv,f.display.w,small,regular,large,fine);
  if(inlay){
   // The front faced open shade in the survey photograph.
   base*=float3(1.24f,1.20f,1.11f);
   rough=.54f;
  }
  if(look.detail.z>0.f&&image.a<half(look.detail.z))discard_fragment();
  base*=unpremul(image);
 }else if(m==1||m==3||m==4||m==14||m==44||m==5||m==8||m==12||m==2){
  float2 st=abs(n.y)>.7f?p.xz:float2(dot(p.xz,float2(n.z,-n.x)),p.y);
  float r=m==3||m==2?5.49f:m==4?5.5f:m==14?3.2f:m==12?2.2f:m==5?2.1f:2.4f;
  if(abs(n.y)>.7f)st.y=-st.y;
  float3 ink=float3(maps.sample(tile,st/r,m).rgb);
  base*=mix(1.f,ink*1.27f,m==4?.93f:m==2?.81f:m==12?.52f:.39f);
  float3 a=dfdx(i.fromEye),b=dfdy(i.fromEye),r1=cross(b,n),r2=cross(n,a);
  float det=dot(a,r1),grad=luma(ink);
  float strength=m==1?.0022f:m==4?.0085f:.0041f;
  float3 dn=(dfdx(grad)*r1+dfdy(grad)*r2)*(sign(det)*strength/max(1.e-8f,abs(det)));
  n=normalize(n-clamp(dn,-.31f,.31f));
 }
 if(look.record.y>=0){
  float3 mapped=float3(campusPaint(look.record.y,uv,f.display.w,small,regular,large,fine).rgb)*2.f-1.f;
  // Derive the cotangent frame from screen-space gradients. UV orientation
  // is retained across mirrored pieces and narrow window reveals.
  float3 a=dfdx(i.fromEye),b=dfdy(i.fromEye),s=cross(b,n),t=cross(n,a);
  float2 da=dfdx(uv),db=dfdy(uv);
  float3 tangent=s*da.x+t*db.x,binormal=s*da.y+t*db.y;
  float scale=sign(dot(a,s))*rsqrt(max(1.e-17f,max(dot(tangent,tangent),dot(binormal,binormal))));
  n=normalize(n*max(.18f,mapped.z)+(tangent*mapped.x-binormal*mapped.y)*scale*look.detail.y);
 }
 if(look.detail.w>0.f&&(m==2||m==3||m==4||m==44)){
  float3 mottling=float3(maps.sample(tile,p.xz*.021f,36).rgb);
  base*=.735f+mottling*.367f;
  if(look.record.w==-6){
   float tint=noise(p.xz*.435f+.35f*noise(p.xz*1.89f));
   // Light ochre hardpan with windblown fines and occasional patches
   // of dried grass. Use the same field as the individual seed heads.
   float stones=noise(p.xz*8.69f);
   base*=float3(1.077f,1.012f,.927f)*
         (.849f+.197f*stones+.112f*noise(p.xz*1.762f));
   base*=mix(float3(1.f),float3(.86f,.854f,.697f),smoothstep(.512f,.832f,tint));
  }else if(m==44){
   // Mostly dry annual grass under the arboretum trees, with large
   // patches of bare soil. Darken the natural floor beneath each oak.
   float dry=noise(p.xz*.157f+.73f*noise(p.xz*.828f));
   float tuft=smoothstep(.34f,.76f,dry);
   float3 grass=float3(maps.sample(tile,p.xz*.217f,4).rgb);
   base*=mix(float3(.902f,.819f,.731f),float3(1.29f,1.31f,.978f)*grass,tuft);
  }
  if(m==4)base*=mix(float3(1),float3(1.29,1.025,.933),sqr(noise(p.xz*.16f)));
 }
 if(entry>0.f){
  float2 st=float2(p.x,-p.z);
  float lane=abs(p.z-46.817f+.423f*(p.x+470.195f)+2.093f);
  float side=smoothstep(13.76f,15.1f,lane);
  float3 grass=mix(float3(.529f,.502f,.29f),float3(.525f,.596f,.29f),side);
  grass*=float3(maps.sample(tile,st/3.216f,4).rgb)*1.257f;
  grass*=.723f+.361f*float3(maps.sample(tile,p.xz*.021f,36).rgb);
  grass*=mix(float3(1),float3(1.29,1.025,.933),sqr(noise(p.xz*.16f)));
  base=mix(base,grass,entry);
  if(entry>.68f)m=4;
 }
 if(f.film.w>2.5f){
  float layer=dressSurface(p,uv,m,base,n,geometric,scans,arm,f.eyeTime.xyz);
  if(layer>0.f)rough=mix(rough,layer,1.f-smoothstep(43.f,69.f,length(i.fromEye)));
 }
 // Soil remains darker and less grassy beneath an evergreen canopy.
 // Only the lawn and dry verge receive the root contact. The centre
 // stripe of the adjacent bike path must remain clean.
 if(look.detail.w>0.f&&(m==44||m==4)&&look.record.w!=-5){
  const float distance=length(i.fromEye);
  constexpr sampler ground(filter::linear,address::clamp_to_edge);
  float2 coord=(p.xz-soilOrigin)/32.f;
  if(all(coord>=0.f)&&all(coord<1.f)&&distance<13.46f){
   float2 zone=float2(shelter.sample(ground,coord).rg)*(1.f-smoothstep(9.38f,13.46f,distance));
   if(zone.x>.001f){
    float litter=zone.x*(.471f+.53f*noise(p.xz*1.217f));
    float3 dry=float3(.416f,.326f,.228f)*float3(maps.sample(tile,p.xz*.371f,44).rgb)*1.47f;
    float bare=saturate(zone.y*1.53f+litter*(m==4?.823f:.966f));
    base=mix(base,dry,bare)*(1.f-.536f*zone.y);
    rough=mix(rough,.866f,bare);
   }
  }
 }
 if(look.record.w==-4){
  // The six fixture banks come on as the sun drops behind the press box.
  float lamp=smoothstep(.14f,.38f,f.mood.z);
  if(lamp>.001f){
   m=22;
   base*=.19f+lamp*1.54f;
  }
 }
 if(m==16)rough=.48f;
 if(m==178)whiteBasin(p,f,base,n,rough);
 if(m==180)wetBronze(p,f.eyeTime.w,base,n,rough);
 GPixel o;
 o.dye=half4(half3(.82f*base),.842h);
 o.shape=half4(half3(n),half(float(m)+rough*.5f));
 o.motion=i.drift;
 return o;
}
