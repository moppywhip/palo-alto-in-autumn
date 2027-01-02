// Geometry begins in campus survey coordinates, already registered to the
// shared street grid by geo/stanford/bake.py. The G-buffer and light pass
// are the same ones used by the downtown storefronts and their reflections.
// Sample stone in volume. A single planar projection collapses into
// long streaks where the surface curves away, especially on columns.
inline float rockGrain(float3 v){
 float h=floor(v.y);
 float k=fract(v.y);
 const float2 offset=float2(7.f,19.f);
 float2 st=v.xz+offset*h;
 return mix(noise(st),noise(st+offset),k*k*(3.f-2.f*k));
}
struct SchoolFinish {
 int4 record;
 float4 detail;
};
vertex Draw campusVertex(device const Vertex* v [[buffer(0)]],constant Frame& f [[buffer(1)]],uint k [[vertex_id]]){
 Vertex a=v[k];
 Draw o;
 float3 p=float3(a.p),n=float3(a.info.xyz)/126.f;
 o.drift=0;
 if(hinged(a.uv)){
  swing(p,n,a.uv,f.walker);
  o.drift=hingeMotion(p,a,f);
 }
 else if(a.uv.x<=-3072.f&&a.uv.x>=-3160.f&&a.uv.y>0.f&&a.uv.y<.022f){
  // The back of each key is closer to its fulcrum. Use actual
  // displacement for motion vectors so a held chord stays sharp.
  uint i=uint(-a.uv.x-3072.f);
  float step=a.uv.y/255.f;
  float3 then=p;
  p.y-=float(f.action[i])*step;
  then.y-=float(f.pastAction[i])*step;
  if(f.shake.w>0.f&&p.y!=then.y){
   float4 now=projectPast(p-f.pastEye.xyz,f),before=projectPast(then-f.pastEye.xyz,f);
   if(min(now.w,before.w)>.005f)o.drift=half2(pixelUV(before)-pixelUV(now));
  }
 }
 o.fromEye=p-f.eyeTime.xyz;
 o.position=projectEye(o.fromEye,f);
 o.norm=half3(n);
 o.uv=a.uv;
 o.color=half4(half3(a.color.rgb)/255.h,1.h);
 o.mat=ushort((int(a.info.w)+64)*256+int(a.color.a));
 o.fade=1;o.detail=ordinaryPose;o.travelZ=0.h;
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

#include "Bing.metal"
#include "Anderson.metal"
#include "GreenLibrary.metal"
#include "Memorial.metal"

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
  if(art==-26){
   // Loose aggregate and flaked pigment along the back of the gallery.
   float px=max(length(dfdx(uv)),length(dfdy(uv)));
   float pitting=(noise(uv*231.f)-.5f)*(1.f-smoothstep(.0008f,.0031f,px));
   float chipped=noise(uv*85.f)*.48f+noise(uv*22.f)*.33f+noise(uv*8.f)*.19f;
   float spall=smoothstep(.63f,.802f,chipped+.307f*pitting+.361f*smoothstep(.8f,.961f,uv.x));
   base=mix(base,float3(.651f,.592f,.498f),spall);
   base*=.711f+.537f*chipped+.492f*pitting;
   rough=.816f+.146f*spall;
  }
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
 }else if(look.record.w<=-27&&look.record.w>=-42){
  bingFinish(p,look.record.w,base,n,rough,m);
 }else if(look.record.w==-21||look.record.w==-22){
  // Veins continue around the turned columns. On the lobby floor turn
  // each slab a quarter turn and cut the joints in the portal frame.
  bool floorSlab=look.record.w==-22;
  float2 v=p.xz-float2(-1696.24685f,874.96283f);
  float2 st=float2(dot(v,float2(-.403396f,-.915026f)),dot(v,float2(.915026f,-.403396f)));
  float2 q=floorSlab?st:float2(st.x+.577f*st.y,p.y-.087f*st.y);
  float pixel=max(.0001f,max(length(dfdx(q)),length(dfdy(q))));
  float joint=0.f;
  if(floorSlab){
   float2 slab=floor(st/.907f+.5f);
   float2 edge=abs(fract(st/.907f+.5f)-.5f);
   joint=(1.f-smoothstep(.00075f,.0012f+pixel,.907f*(.5f-max(edge.x,edge.y))))*min(1.f,.003f/pixel);
   if(hash(slab)>.5f)q=float2(st.y,-st.x);
   q+=9.11f*hash(slab.yx+.375f);
  }
  float cloud=noise(q*1.93f);
  float fine=1.f-smoothstep(.002f,.026f,pixel);
  float line=(noise(q*6.45f)-.5f)*.292f+(noise(q*38.f)-.5f)*.097f*fine;
  float ridge=abs(noise(q*2.412f+cloud*.778f+line)+line-.48f);
  float vein=(1.f-smoothstep(.001f,.036f+pixel*1.93f,ridge))*min(1.f,.013f/pixel);
  float pore=(noise(q*105.f)-.5f)*fine;
  base*=.835f+.288f*cloud+.239f*line+.122f*pore-.464f*joint;
  base=mix(base,float3(.874f,.795f,.747f),vein*(floorSlab?.078f:.065f));
  rough=(floorSlab?.183f:.196f)+.102f*line+.294f*joint+.063f*pore;
 }else if(look.record.w==-23){
  // The pile alternates direction in neighbouring carpet tiles.
  float2 d=p.xz-float2(-1696.24685f,874.96283f);
  float2 st=float2(dot(d,float2(-.403396f,-.915026f)),dot(d,float2(.915026f,-.403396f)));
  float2 tile=floor(st/.611f);
  float px=max(length(dfdx(st)),length(dfdy(st)));
  float nap=fract(.5f*(tile.x+tile.y));
  float2 grain=nap>.1f?st.yx:st;
  float tufts=(noise(grain*float2(149.f,52.f))-.5f)*(1.f-smoothstep(.003f,.018f,px));
  base*=.898f+.115f*nap+.071f*hash(tile)+.421f*tufts+.089f*noise(grain*float2(28.f,6.f));
  rough=.927f;
 }else if(look.record.w==-25){
  // White lime plaster. Fine float marks only show within arm's reach.
  float2 st=float2(p.x+.061f*p.z,p.y+.415f*p.z);
  float foot=max(length(dfdx(st)),length(dfdy(st)));
  float grit=(1.f-smoothstep(.0015f,.009f,foot))*(noise(st*148.f)-.5f);
  float wash=.66f*noise(st*1.87f)+.34f*noise(st*7.25f);
  base*=.967f+.066f*wash+.048f*grit;
  rough=.834f+.13f*grit;
 }else if(look.record.w==-24){
  // 23 mm truncated domes on a 61 mm grid. Fade relief into the
  // average tile colour once a ring falls below the sampling rate.
  float2 st=i.uv/.061f;
  float px=max(length(dfdx(st)),length(dfdy(st)));
  float2 center=fract(st)-.5f;
  float r=length(center);
  float relief=1.f-smoothstep(.081f,.43f,px);
  float ring=smoothstep(.088f,.142f,r)*(1.f-smoothstep(.171f,.223f,r));
  float2 gradient=center*(.79f*ring*relief/max(r,.001f));
  n=normalize(n+float3(dot(gradient,float2(.917712f,.397237f)),0.f,
                       dot(gradient,float2(-.397237f,.917712f))));
  float wash=noise(p.xz*5.514f);
  base*=.966f+.059f*wash+relief*(.092f*(1.f-smoothstep(.107f,.151f,r))-.184f*ring);
  rough=.686f;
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
  float3 stone=p-float3(-1580.f,8.f,741.f);
  float d=max(length(dfdx(i.fromEye)),length(dfdy(i.fromEye)));
  float visible=1.f-smoothstep(.0014f,.009f,d);
  float pore=visible*(rockGrain(stone*136.f)-.5f);
  float wash=rockGrain(stone*float3(3.751f,.941f,3.751f)+.061f*rockGrain(stone*16.f));
  float lines=rockGrain(stone*float3(4.128f,26.f,4.128f)+.154f*wash);
  float vein=smoothstep(.768f,.931f,.78f*wash+.22f*lines);
  base*=.852f+.153f*wash+.048f*lines+.171f*pore;
  base*=1.f-vein*float3(.097f,.124f,.162f);
  rough=clamp(.814f+.189f*pore,.68f,.96f);
  if(look.record.w==-14&&nearChurch(p)){
   // Horizontal bed joints on the nave columns. Project in the church
   // frame, so the arc never changes course with the view direction.
   float3 q=churchPoint(p);
   float h=q.y;
   if(abs(n.y)<.39f&&inMemorial(q)&&h>.957f&&h<7.417f){
    float2 delta=abs(float2(abs(q.x)-7.66f,abs(q.z+8.05f)-7.66f));
    float column=min(length(delta-float2(.925f,0.f)),length(delta-float2(0.f,.925f)));
    float nave=length(float2(abs(q.x)-7.82f,(fract((q.z-6.36f)/5.475f+.5f)-.5f)*5.475f));
    bool shaft=column<.682f||(nave<.533f&&h<4.117f);
    float2 axis=churchDir(n).xz;
    float pitch=shaft?.483f:.551f;
    float id=floor((h-.963f)/pitch);
    float vertical=fract((h-.963f)/pitch);
    float joint=reliefLine(min(vertical,1.f-vertical)*pitch,.0029f,d);
    float unit=(abs(axis.x)>abs(axis.y)?q.z:q.x)/1.129f+.5f*id;
    if(!shaft)joint=max(joint,reliefLine(abs(fract(unit)-.5f),.0018f,d));
    float2 blockId=float2(shaft?12.f:floor(unit+.5f),id);
    base*=.956f+.069f*hash(blockId)-.317f*joint*min(1.f,.0031f/max(.0001f,d));
   }
  }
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
 // Preserve the printed wall art, polished concrete and oak boards in
 // Anderson. The outdoor paving scans would cover their individual grain.
 bool andersonImage=look.record.x>=0&&(look.record.w==-7||look.record.w==-18)&&nearAnderson(p);
 if(!andersonImage&&look.detail.w>0.f&&look.record.w>-27&&(m==2||m==3||m==4||m==44)){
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
 if(!andersonImage&&f.film.w>2.5f&&look.record.w>-21){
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
 if(look.record.w==-20){
  // The newer bronze castings still have a warm blush, the older
  // bells have a mottled blue-green patina below their headstocks.
  float2 uv=float2(p.x*.669f+p.z,p.y+.095f*p.x);
  float detail=1.f-smoothstep(.002f,.018f,max(length(dfdx(uv)),length(dfdy(uv))));
  float pits=detail*(noise(uv*117.f)-.5f);
  float age=smoothstep(.43f,.874f,noise(uv*6.7f)*.65f+.35f*noise(uv*23.f));
  base*=mix(float3(1.119f,1.067f,.995f),float3(.789f,1.053f,1.185f),age);
  base*=.861f+.23f*noise(uv*31.624f)+.134f*pits+.132f*saturate(n.y);
  rough=.425f+.143f*age+.117f*pits;
  m=181;
 }
 if(look.record.w==-12&&m==181){
  // Memorial Court's dark waxed casts. The vertex colour includes
  // hemispherical occlusion and wear on the high points. Disturb the
  // sky reflection with uneven clay marks, fading at their pixel size.
  float3 delta=p-float3(-1847.f,7.f,650.f);
  float2 q=float2(delta.x+.619f*delta.y,delta.z+.457f*delta.y);
  float footprint=max(length(dfdx(p)),length(dfdy(p)));
  float grit=1.f-smoothstep(.001f,.008f,footprint);
  float tool=1.f-smoothstep(.005f,.028f,footprint);
  float3 dents=float3(noise(delta.xy*31.31f),noise(delta.yz*28.07f),
                      noise(delta.zx*35.64f))-.5f;
  float2 pits=float2(noise(q*101.78f),noise(q.yx*92.45f))-.5f;
  n=normalize(n+dents*(tool*.267f)+float3(pits.x,pits.y,pits.x-pits.y)*(.117f*grit));
  float residue=smoothstep(.55f,.829f,noise(q*5.32f)+.224f*dents.y);
  base*=mix(float3(.69f,.725f,.785f),float3(.574f,.782f,.782f),residue);
  base*=.968f+.126f*tool*dents.x+.17f*grit*pits.y;
  rough=clamp(rough+.087f*residue+.15f*tool*dents.z,.25f,.46f);
 }else if(look.record.w==-12||look.record.w==-13){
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
 if(look.record.w<=-43&&look.record.w>=-59)
  memorialFinish(p,look.record.w,uv,base,n,rough,m);
 if(m==16)rough=.48f;
 if(m==178){
  if(insideOldUnionPool(p))unionBasin(p,f,base,n,rough);
  else whiteBasin(p,f,base,n,rough);
 }
 if(m==180){
  if(insideOldUnionPool(p))unionBronze(p,f.eyeTime.w,base,n,rough);
  else wetBronze(p,f.eyeTime.w,base,n,rough);
 }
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


// Local coordinates match the centre of the front landing. The two arrays
// of spots graze the case walls. Daylight recedes under the groin vault.
// Limit the light to the actual gallery and lift footprints.
inline float3 towerLight(float3 p,float3 n,float3 eye,float3 base,float dusk){
 float3 rel=p-float3(-1696.24685f,6.045f,874.96283f);
 float2 u=float2(-.403396f,-.915026f),v=float2(.915026f,-.403396f);
 float x=dot(rel.xz,u),z=dot(rel.xz,v),y=rel.y;
 float2 shaft=abs(float2(x+3.358f,z+22.677f));
 float car=(1.f-smoothstep(.83f,1.055f,shaft.x))*(1.f-smoothstep(.883f,1.27f,shaft.y));
 float3 warm=float3(1.19f,.965f,.71f);
 float3 lamp=car*(.663f+.415f*n.y)*warm;
 if(y>8.51f)return lamp*base;
 float w=abs(x);
 float center=(1.f-smoothstep(4.251f,4.66f,w))*(1.f-smoothstep(-.739f,-.398f,z))*smoothstep(-13.68f,-13.14f,z);
 float side=smoothstep(4.383f,4.833f,w)*(1.f-smoothstep(16.24f,16.62f,w))*
            smoothstep(-14.704f,-14.41f,z)*(1.f-smoothstep(-5.742f,-5.471f,z));
 float west=(1.f-smoothstep(3.012f,3.19f,abs(x+1.44f)))*(1.f-smoothstep(-13.614f,-13.231f,z))*smoothstep(-21.71f,-21.327f,z);
 float3 N=float3(dot(n.xz,u),n.y,dot(n.xz,v));
 float fade=1.f-smoothstep(8.261f,8.498f,y);
 float3 from=float3(-x,6.09f-y,-8.421f-z);
 float horizon=.956f*exp(-.137f*(sqr(z+1.325f)+.53f*x*x))*(1.f-dusk);
 float bounce=.433f+.72f*saturate(dot(N,normalize(from))+.18f)/(1.f+.031f*dot(from,from));
 float column=length(abs(float2(x,z+8.427f))-2.676f);
 float edgeGlow=exp(-3.16f*sqr(column-.478f)-.993f*sqr(y-5.757f));
 float3 light=center*fade*(float3(1.23f,1.104f,1.029f)*bounce+float3(.41f,.352f,.241f)*edgeGlow+horizon*float3(.912f,.985f,1.079f));
 float dz=abs(z+10.088f);
 float cast=exp(-.67f*sqr(dz-3.161f)-.783f*sqr(fract((w-.409f)/1.69f)*2.f-1.f));
 float lit=.447f+.877f*cast*smoothstep(.0f,.93f,y)*(1.f-smoothstep(2.63f,4.24f,y));
 float3 caseLight=float3(1.132f,1.017f,.919f)*lit;
 float2 aisle=float2(abs(x+1.41f)-1.72f,fract((z+1.128f)/2.662f)-.5f);
 float bulbs=.37f+.348f/(1.f+dot(aisle,aisle)+.174f*sqr(y-3.3f));
 light+=(caseLight*side+warm*bulbs*west)*(1.f-smoothstep(3.36f,4.299f,y));
 // Reflect the entrance on the polished stone. Project onto the vertical
 // plane of the arch so the transom and mullions stay put as one walks.
 float3 ray=reflect(-eye,n);
 float3 R=float3(dot(ray.xz,u),ray.y,dot(ray.xz,v));
 float grazing=sqr(saturate(1.f-abs(dot(n,eye))));
 float3 gleam=0.f;
 if(center>0.f&&(column<.899f||y<.013f)){
  float door=0.f;
  float3 sky=float3(1.033f,1.136f,1.289f)*(1.f-.931f*dusk);
  if(R.z>.029f){
   float depth=(-.691f-z)/R.z;
   float2 hit=float2(x,y)+R.xy*depth;
   float blur=.025f+.031f*depth;
   float radial=length(float2(hit.x,max(hit.y-4.294f,0.f)));
   float masks=1.f-smoothstep(1.394f-blur,1.394f+blur,radial);
   float iron=exp(-sqr(hit.x/blur))+.74f*exp(-sqr((hit.y-3.42f)/blur));
   door=masks*smoothstep(-.23f,.236f,hit.y)*(1.f-.531f*iron);
  }
  if(column<.458f&&y>.429f&&y<4.494f){
   // Tall soft panels of cool daylight from the adjacent exhibition
   // cases. Sample both directions on the cylinder, even in the rear.
   float along=(4.49f-sign(R.x)*x)/max(.039f,abs(R.x));
   float2 corner=float2(z+8.74f,y-1.72f)+R.zy*along;
   float panel=exp(-.919f*sqr(corner.x)-.187f*sqr(corner.y));
   gleam+=center*(.065f+.24f*grazing)*(.214f*warm+1.87f*panel+2.83f*sky*door);
  }else if(column<.873f&&y>=4.494f&&y<5.304f){
   // Warmer specular response of the gilt leaves at the spring line.
   float gleamUp=smoothstep(.31f,.95f,R.y);
   gleam+=center*float3(1.331f,.905f,.463f)*(.084f*gleamUp+.51f*door+.035f*grazing);
  }else if(y<.013f&&n.y>.91f&&R.y>.002f){
   float2 slab=fract(float2(x,z)/.907f+.5f);
   float seam=min(min(slab.x,slab.y),min(1.f-slab.x,1.f-slab.y));
   float polish=.67f+.31f*smoothstep(.001f,.009f,seam);
   // Reflections of the pale upper vault and dark column silhouettes.
   float2 b=float2(x,z+8.427f);
   float pillars=1.f;
   for(int i=0;i<4;++i){
    float2 d=float2(i&1?2.676f:-2.676f,i&2?2.676f:-2.676f)-b;
    float t=clamp(dot(d,R.xz)/max(.001f,dot(R.xz,R.xz)),0.f,4.94f/R.y);
    pillars*=smoothstep(.135f,.58f+.05f*t,length(d-t*R.xz));
   }
   gleam+=center*polish*(.026f+.113f*grazing)*(.583f*warm+2.92f*sky*door)*pillars;
  }
 }
 if(y<.013f&&n.y>.91f&&west>0.f&&R.y>.002f){
  float2 ceiling=float2(x,z)+R.xz*(3.35f/R.y);
  float2 grid=float2(abs(ceiling.x+1.41f)-1.72f,2.662f*(fract((ceiling.y+1.128f)/2.662f)-.5f));
  gleam+=warm*west*(.007f+.086f*exp(-12.38f*dot(grid,grid)))*smoothstep(-21.6f,-20.83f,ceiling.y);
 }
 return (light+lamp)*base+gleam;
}

// Indirect light from the eight open arches, plus the recessed lights
// in the booth and the cylindrical pendants inside the carillon cage.
// The walk shares the regular shadow pass and ambient occlusion.
inline float3 galleryLight(float3 p,float3 n,float dusk){
 float3 rel=p-float3(-1716.4793f,65.5393f,885.2846f);
 float2 u=float2(-.403396f,-.915026f),v=float2(.915026f,-.403396f);
 float x=dot(rel.xz,u),z=dot(rel.xz,v),h=rel.y;
 float2 r=abs(float2(x,z));
 float upper=1.f-smoothstep(6.53f,7.32f,h);
 float area=upper*(1.f-smoothstep(6.051f,6.979f,length(r)))*smoothstep(-.111f,-.01f,h);
 if(area<=0.f)return 0;
 float side=dot(normalize(float3(rel.x,.0001f,rel.z)),n);
 float skyward=.123f+.153f*saturate(side*.6f+n.y*.51f+.44f);
 float3 window=float3(1.022f,1.004f,.983f)*skyward*(1.f-.686f*dusk);
 float2 d=r-float2(1.292f,2.297f);
 float3 toward=float3(u.x,0,u.y)*(-d.x*sign(x))+float3(v.x,0,v.y)*(-d.y*sign(z));
 toward.y=5.486f-h;
 float cast=smoothstep(2.22f,2.795f,h)*(1.f-smoothstep(2.783f,3.87f,max(r.x,r.y)));
 float flux=(.41f+1.96f*saturate(dot(n,normalize(toward))))/(.841f+dot(toward,toward));
 float stage=cast*(.253f+flux);
 float room=(1.f-smoothstep(2.12f,2.87f,abs(z)))*(1.f-smoothstep(1.757f,2.474f,abs(x-.693f)));
 float2 spot=float2(abs(x-.584f)-1.256f,r.y-1.723f);
 float down=2.37f-h;
 float lamps=room*(1.f-smoothstep(2.21f,2.46f,h));
 float fill=.314f+.974f*(.583f+.417f*n.y)/(1.f+dot(spot,spot)+.222f*down*down);
 return area*(window+(stage+.713f*lamps*fill)*float3(1.12f,.99f,.789f));
}
