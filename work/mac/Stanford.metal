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
  if(art==-10||art==-11){
   // The three transoms were recorded in deep shade. Relight the
   // figures with the sun and bounced light under the portico.
   if(art==-10)base*=float3(2.61f,2.77f,2.96f);
   // Venetian glass pieces are only visible at the lowest mip levels.
   // Filter out the relief before a cell shrinks to a single pixel.
   float2 st=float2(dot(p.xz,float2(.917716f,-.39724f)),p.y)*51.f;
   float close=1.f-smoothstep(.26f,.83f,max(length(dfdx(st)),length(dfdy(st))));
   float2 at=floor(st+.5f);
   float pebble=hash(at)-.5f;
   float joint=1.f-smoothstep(.015f,.108f,min(abs(fract(st.x)-.5f),abs(fract(st.y)-.5f)));
   base*=1.f+close*(.21f*pebble-.143f*joint);
   rough+=close*.29f*pebble;
  }
 }else if(look.record.w==-16){
  // Joints in the exposed-aggregate walk follow the edges of each
  // panel. Only add small mineral inclusions, fading below a pixel.
  float2 st=p.xz;
  float pixel=max(length(dfdx(st)),length(dfdy(st)));
  float wash=noise(st*2.72f);
  float pits=(noise(st*49.f)-.5f)*(1.f-smoothstep(.005f,.022f,pixel));
  float quartz=(noise(st*158.f)-.5f)*(1.f-smoothstep(.0018f,.008f,pixel));
  base*=.947f+.088f*wash+.238f*pits+.379f*quartz;
  rough=clamp(.838f+.132f*pits+.193f*quartz,.65f,.97f);
 }else if(look.record.w==-15){
  // Dark powder coat over expanded metal. Integrate the small openings
  // as they pass below pixel size so the table does not sparkle.
  float2 st=float2(dot(p.xz,float2(.918f,-.397f)),dot(p.xz,float2(.397f,.918f)))*78.f;
  float mesh=length(fract(float2(st.x+st.y,st.x-st.y))-.5f);
  float pixel=max(length(dfdx(st)),length(dfdy(st)));
  float hole=1.f-smoothstep(.061f,.356f+min(pixel,.089f),mesh);
  float pattern=mix(.174f,hole,1.f-smoothstep(.113f,.52f,pixel));
  base*=1.f-.726f*pattern*smoothstep(.4f,.91f,abs(n.y));
  rough=.568f;
 }else if(look.record.w==-14||look.record.w==-17){
  // Cut stone panels and the carved faces overhead carry their
  // own joints. Use continuous mineral grain within each piece.
  float2 st=float2(p.z-.512f*p.x,p.y+.047f*p.x+.113f*p.z);
  float d=max(length(dfdx(st)),length(dfdy(st)));
  float visible=1.f-smoothstep(.0014f,.009f,d);
  float pore=visible*(noise(st*136.f)-.5f);
  float wash=noise(st*float2(3.751f,.941f)+.061f*noise(st*16.f));
  float lines=noise(st*float2(4.128f,26.f)+.154f*wash);
  float vein=smoothstep(.768f,.931f,.78f*wash+.22f*lines);
  base*=.852f+.153f*wash+.048f*lines+.171f*pore;
  base*=1.f-vein*float3(.097f,.124f,.162f);
  rough=clamp(.814f+.189f*pore,.68f,.96f);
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
 if(look.record.w==-8){
  m=22;
  base*=1.46f;
 }else if(look.record.w==-9){
  // Folded velour shows a soft grazing sheen and a darker nap.
  base*=.843f+.26f*noise(uv*float2(89.f,29.f));
  base+=.058f*sqr(1.f-saturate(abs(dot(n,normalize(i.fromEye)))));
  rough=.93f;
 }else if(look.record.w==-7&&m==12&&look.record.x>=0){
  // Orient the laid boards along the actual stage. Reduce the seams
  // below a pixel so they remain stable from the back of the house.
  float2 board=uv*float2(36.f,24.f)-float2(18.f,2.f);
  float row=board.y/.156f;
  float end=board.x/2.84f+.368f*floor(row);
  float2 edge=abs(fract(float2(end,row)+.5f)-.5f)*float2(2.84f,.156f);
  float footprint=max(.001f,max(length(dfdx(board)),length(dfdy(board))));
  float seam=(1.f-smoothstep(.001f,footprint+.0024f,min(edge.x,edge.y)))*min(1.f,.009f/footprint);
  float tone=noise(floor(float2(end,row))*.89f);
  float grain=noise(float2(board.x*.927f,board.y*72.f+2.156f*tone));
  base*=.919f+.128f*tone-.366f*seam+.069f*(grain-.5f)*saturate(1.f-14.f*footprint);
  rough=.37f+.19f*tone;
 }
 if(look.record.w==-12||look.record.w==-13){
  // Brown-black cast bronze with a cooler residue in weathered patches.
  // Keep the specular response on the raised and polished surfaces.
  float2 stain=float2(p.y+.652f*p.x,.321f*p.x+p.z);
  float patina=smoothstep(.42f,.83f,noise(stain*4.356f));
  float wear=smoothstep(.042f,.715f,n.y);
  m=181;
  // Amber on the exposed ridges, dull blue-green in the recesses.
  // Suppress the very fine pitting once it falls below a pixel.
  float footprint=max(length(dfdx(stain)),length(dfdy(stain)));
  float pores=(noise(stain*109.f)-.5f)*(1.f-smoothstep(.0015f,.009f,footprint));
  if(look.record.x>=0||look.record.w==-13){
   // The tablet texture already records the warmer worn edges.
   base*=mix(float3(.886f,.935f,.921f),float3(.718f,.963f,1.018f),patina);
  }else base*=mix(float3(1.244f,1.064f,.888f),float3(.871f,1.117f,1.056f),patina);
  base*=.808f+.329f*noise(stain*23.f)+.202f*wear+.251f*pores;
  rough=clamp(rough+.075f+.137f*patina-.091f*wear+.103f*pores,.295f,.626f);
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

// A warm wash on the drape and a fan of stationary pools on the deck.
// Work in the stage frame so the beams illuminate the player, instruments
// and cases as well as the floor, without washing over the auditorium.
inline float3 frostLight(float3 p,float3 n,float dusk){
 float2 rel=p.xz-float2(-1422.5845f,771.0315f);
 float2 line=float2(-.68464619f,-.72887557f);
 float2 track=float2(-line.y,line.x);
 float x=dot(rel,line),z=dot(rel,track),y=p.y+3.621f;
 if(abs(x)>14.f||z<.74f||z>21.f||y<-.016f||y>7.82f)return 0.f;
 float warm=.331f+1.125f*smoothstep(.08f,.61f,dusk);
 float backdrop=smoothstep(.77f,3.85f,z)*(1.f-smoothstep(4.43f,7.42f,z));
 float silk=1.f-smoothstep(5.39f,6.94f,y);
 float along=abs(fract((x+.084f*y)/2.303f+.5f)-.5f);
 float wallLight=backdrop*silk*(.134f+.827f*exp(-sqr(along*3.94f)))*
             (1.f-smoothstep(6.8f,8.7f,abs(x)));
 float3 fill=float3(2.15f,.282f,.104f)*wallLight;
 float across=x/(1.613f+.041f*y);
 float drift=1.13f+.067f*y;
 float visibility=saturate(.18f+n.y*.814f-dot(n.xz,track)*.34f);
 // Overlap adjacent bowls of light. The two lobes must meet without
 // a line down the middle even when the filters are different colours.
 float3 pools=0.f;
 for(int i=0;i<2;i++){
  float row=floor(across)+float(i);
  float dx=(across-row)*1.74f*drift;
  float dz=(z-16.748f+.322f*y+.062f*row*row)*.746f*drift;
  float r=dx*dx+dz*dz;
  float cut=(1.f-smoothstep(.12f,1.29f,r))*.664f+.193f*exp(-.943f*r);
  float3 hue=abs(row)==2.f?float3(.27f,.556f,1.174f):
             abs(row)==4.f?float3(1.35f,.238f,.073f):float3(1.16f,.798f,.48f);
  if(abs(row)<5.5f)pools+=hue*cut;
 }
 float halo=exp(-sqr((z-9.41f)*.235f)-sqr(x*.167f));
 fill+=float3(1.04f,.539f,.282f)*halo*(.219f+.156f*visibility);
 return warm*(fill+pools*visibility);
}
