struct Specimen {float4 root,form;};
inline float3 plantPosition(float3 local,Specimen ob){
 return ob.root.xyz+float3(local.x*ob.form.x-local.z*ob.form.y,
                           local.y*ob.root.w,local.x*ob.form.y+local.z*ob.form.x);
}
inline float3 plantNormal(float3 n,Specimen ob){
 return normalize(float3(n.x*ob.form.x-n.z*ob.form.y,n.y*dot(ob.form.xy,ob.form.xy)/ob.root.w,
                         n.x*ob.form.y+n.z*ob.form.x)+float3(0,1.e-6f,0));
}
inline float3 arborGust(float3 p,float strength,float t){
 float a=dot(p.xz,float2(.337f,-.571f))+p.y*.16f;
 float b=sin(a+t*1.33f)*.71f+sin(a*.826f+t*1.93f)*.29f;
 return strength*float3(b,.105f*cos(1.83f*a+t*2.3f),b*.37f);
}
vertex Draw groveVertex(device const Vertex* vertices [[buffer(0)]],constant Frame& f [[buffer(1)]],
 device const Specimen* poses [[buffer(10)]],device const uint* group [[buffer(11)]],
 uint k [[vertex_id]],uint j [[instance_id]]){
 Vertex v=vertices[k];
 uint key=group[j];
 Specimen ob=poses[key&1048575u];
 float3 p=plantPosition(v.p,ob);
 Draw o;
 o.color=half4(half3(v.color.rgb)*half(ob.form.z/255.f),half(p.y-ob.root.y));
 o.mat=ushort(uchar(v.info.w))*256u+ushort(v.color.a);
 o.norm=half3(plantNormal(float3(v.info.xyz),ob));
 o.uv=v.uv;
 o.fade=half(int(key)>>20)/2047.h;
 o.detail=ushort((key*228719u)&1023u);
 o.drift=0;o.travelZ=0.h;
 if(v.info.w&8){
  float amount=clamp((p.y-ob.root.y)*.005f,0.f,.066f);
  amount*=1.f-smoothstep(17.f,47.f,length(f.eyeTime.xyz-ob.root.xyz));
  if(amount>0.f){
   float3 delta=arborGust(p,amount,f.breeze.x);
   float3 m=delta-arborGust(p,amount,f.breeze.y);
   p+=delta;
   float4 now=projectPast(p-f.pastEye.xyz,f),before=now-f.previous*float4(m,0);
   if(now.w>.005f&&before.w>.005f)o.drift=half2(pixelUV(before)-pixelUV(now));
  }
 }
 o.fromEye=p-f.eyeTime.xyz;
 o.position=projectEye(o.fromEye,f);
 return o;
}
vertex Cast groveShadow(device const Vertex* vertices [[buffer(0)]],constant float4x4& proj [[buffer(3)]],
 device const Specimen* poses [[buffer(10)]],device const uint* group [[buffer(11)]],
 uint k [[vertex_id]],uint j [[instance_id]]){
 Vertex v=vertices[k];uint key=group[j];
 float3 p=plantPosition(v.p,poses[key&1048575u]);
 Cast c;
 c.uv=v.uv;c.mat=int(uchar(v.info.w))*256+int(v.color.a);
 c.position=proj*float4(p,1.f);c.fade=half(int(key)>>20)/2047.h;c.phase=0;
 return c;
}

#define PLANT_TEXTURES texture2d_array<half> small [[texture(9)]], texture2d_array<half> regular [[texture(10)]], texture2d_array<half> large [[texture(11)]], texture2d_array<half> strip [[texture(12)]], texture2d_array<half> fan [[texture(13)]], texture2d_array<half> tall [[texture(14)]]
inline half4 groveMap(int slot,float2 uv,float mip,texture2d_array<half> small,texture2d_array<half> regular,
 texture2d_array<half> large,texture2d_array<half> strip,texture2d_array<half> fan,texture2d_array<half> tall){
 const uint j=slot&255;
 switch((slot>>8)&7){
  case 0:return small.sample(tile,uv,j,bias(mip));
  case 1:return regular.sample(tile,uv,j,bias(mip));
  case 2:return large.sample(tile,uv,j,bias(mip));
  case 3:return strip.sample(tile,uv,j,bias(mip));
  case 4:return fan.sample(tile,uv,j,bias(mip));
  default:return tall.sample(tile,uv,j,bias(mip));
 }
}
fragment void groveCut(Cast i [[stage_in]],PLANT_TEXTURES){
 if(i.fade<1.h&&absent(i.fade,dither(i.position.xy)))discard_fragment();
 if((i.mat&2048)&&groveMap(i.mat,i.uv,-.22f,small,regular,large,strip,fan,tall).a<.335h)discard_fragment();
}

inline float3 pigmentFor(int kind,float season){
 switch(kind){
  case 1:return mix(float3(.62f,.39f,.16f),float3(.92f,.72f,.21f),season);
  case 2:return mix(float3(.42f,.342f,.112f),float3(.62f,.523f,.149f),season);
  case 3:return mix(float3(.78f,.166f,.068f),float3(.953f,.573f,.086f),season);
  case 4:return mix(float3(.762f,.51f,.107f),float3(.999f,.87f,.177f),season);
  case 5:return mix(float3(.627f,.114f,.052f),float3(.942f,.324f,.072f),season);
  case 6:return mix(float3(.44f,.41f,.131f),float3(.83f,.659f,.155f),season);
  default:return mix(float3(.399f,.125f,.089f),float3(.657f,.212f,.158f),season);
 }
}

// Clipped hedge interiors and their outer sprays share the source leaf
// colours. The surface under the cutouts is a deeper layer of leaves.
// Kind 8 occupies the high bit of the packed grove material byte.
constant int hedgeKind=8;
inline float3 hedgeDye(float3 ink,float3 tone,bool surface){
 return tone*ink*float3(.91f,1.073f,.57f)*(surface?1.f:.706f);
}

// A reflection looks up the same branches and seasonal pigments as the
// forward pass. The instance tint is stored with the ray vertices, so
// translating the ray neighbourhood never changes a particular tree.
inline float3 plantDye(int kind,float turn,float3 ink,float3 tone,float3 p){
 if(kind==0)return ink*tone*1.335f;
 if(kind==hedgeKind)return hedgeDye(ink,tone,true);
 float paint=max(ink.r,max(ink.g,ink.b));
 float change=sin(dot(p,float3(.324f,.573f,-.681f)))*.144f;
 float3 autumnColor=pigmentFor(kind,saturate(turn+change));
 float green=kind==2?.39f:kind==6?.27f:.086f;
 return mix(autumnColor*(.194f+paint*1.61f)*tone,ink*1.35f*tone,green);
}
// Quantized value on the dry pruned ends, living ribs and fruit sprays.
// Pass the same single shade through the camera, far views and rays.
inline float3 palmStem(int kind,float3 ink,float tone){
 float3 fiber=kind==5?float3(.439f,.303f,.172f):
              kind==6?float3(.354f,.269f,.066f):float3(.822f,.45f,.078f);
 return tone*fiber*(.786f+.638f*dot(ink,float3(.31f,.54f,.15f)));
}
fragment GPixel groveFinish(Draw i [[stage_in]],constant Frame& f [[buffer(1)]],PLANT_TEXTURES,
 texture2d_array<half> scans [[texture(3)]],texture2d_array<half> arm [[texture(4)]]){
 const int slot=i.mat;
 const bool foliage=(slot&2048)!=0;
 float threshold=dither(i.position.xy+f.shake.z*8.97f);
 half4 sample=groveMap(slot,i.uv,f.display.w-.22f,small,regular,large,strip,fan,tall);
 if(i.fade<1.h&&absent(i.fade,threshold))discard_fragment();
 float3 n=normalize(float3(i.norm)),ink=float3(sample.rgb),tone=float3(i.color.rgb);
 float d=length(i.fromEye);
 float3 p=f.eyeTime.xyz+i.fromEye;
 float3 dye=ink*tone;
 float rough=.91f;
 if(foliage){
  if(hidesWalker(i.fromEye,f,i.position.xy))discard_fragment();
  if(float(sample.a)<mix(.405f,.298f,smoothstep(8.f,145.f,d))+(threshold-.5f)*.078f)discard_fragment();
  if(dot(n,i.fromEye)>0.f)n=-n;
  dye=plantDye(slot>>12,float(i.detail)/1023.f,ink,tone,p);
 }else if((slot>>12)==hedgeKind){
  dye=hedgeDye(ink,tone,false);
 }else if((slot>>12)>=5){
  dye=palmStem(slot>>12,ink,tone.x);
  rough=(slot>>12)==7?.61f:.846f;
 }else if((slot>>12)==1){
  // Fibrous brown petiole bases below the crown of Phoenix canariensis.
  // The source bark texture supplies the diamond pattern. Disturb its
  // normals as well as the colour so scars catch low-angle sunlight.
  float vein=dot(ink,float3(.34f,.54f,.12f));
  float fleck=noise(float2(p.x*11.f+7.f*p.z,34.f*p.y));
  float stains=noise(float2(dot(p.xz,float2(3.f,-2.f)),.8f*p.y));
  float strong=1.f-smoothstep(11.f,41.f,d);
  float groove=vein+.073f*fleck;
  float3 a=dfdx(i.fromEye),b=dfdy(i.fromEye),r1=cross(b,n),r2=cross(n,a);
  float det=dot(a,r1);
  float3 dn=(dfdx(groove)*r1+dfdy(groove)*r2)*(sign(det)*.041f/max(1.e-8f,abs(det)));
  n=normalize(n-strong*clamp(dn,-.37f,.37f));
  float2 side=float2(dot(p.xz,float2(.812f,-.584f)),p.y);
  float salt=noise(side*float2(29.f,10.f));
  float streak=noise(i.uv*float2(142,7)+.27f*salt);
  float band=noise(float2(12.64f*p.y+.22f*streak+.33f*stains,2.5f*side.x));
  float age=noise(side*float2(4.3f,2.17f)+.254f*salt);
  float weather=smoothstep(.26f,.73f,age+.26f*(band-.5f));
  float value=.447f+.336f*stains+.23f*(band-.5f)+strong*(.24f*streak+.14f*fleck-.19f);
  float3 rubbed=mix(ink,float3(.255f,.225f,.189f),.148f+.32f*weather);
  dye=tone*rubbed*mix(float3(1.02f,.908f,.811f),float3(1.f,1.032f,1.056f),weather)*value;
 }else if(f.film.w>1.5f&&d<(f.film.w>2.5f?62.f:26.f)){
  // Trunk UVs wrap once around a limb. Use an integral number of
  // repeats to keep the relief continuous across the closing edge.
  const int kind=slot>>12;
  float base=1.f-smoothstep(-.086f,1.07f,float(i.color.a));
  float fade=1.f-smoothstep(14.f,f.film.w>2.5f?60.f:26.f,d);
  float3 original=n,plain=dye;
  const bool dark=kind==2||kind==4;
  float2 uv=i.uv*float2(dark?3.f:2.f,kind==4?.943f:1.52f);
  uv.y=-uv.y;
  uv/=dark?float2(1.413f,1.62f)/1.12f:float2(1.413f,1.62f)/1.5f;
  const float material=dressSurface(p,uv,dark?10:11,dye,n,original,scans,arm,f.eyeTime.xyz);
  if(material>0.f)rough=mix(rough,material,fade);
  dye=mix(plain,dye,fade);
  n=normalize(mix(original,n,fade));
  float stain=.58f+.42f*noise(p.xz*4.63f+p.y*2.374f);
  dye*=mix(float3(1),kind==2?float3(.897f,.842f,.784f):
       kind==4?float3(.944f,.748f,.647f):float3(1.014f,.979f,.924f),fade);
  dye*=1.f-.464f*base*stain*fade;
 }
 GPixel o;
 o.dye=half4(half3(.82f*dye),.849h);
 o.shape=half4(half3(n),(foliage||(slot>>12)==hedgeKind)?25.34h:half(10.f+.5f*rough));
 o.motion=i.drift;
 return o;
}
#include "TreeLine.metal"
#undef PLANT_TEXTURES
