// Small, atlas-free representation of the city's actual far geometry.
// Keep its depth slightly behind the corresponding detailed buildings
// and trees. Matching xy projection prevents a screen-space shadow outline.
// Photograph the detailed arboretum straight on. Save branch and leaf
// luminance separately so the measured autumn pigment can vary by tree.
// Depth gives the distant canopy a light-facing and a shadowed side.
struct Study{
 float4 position [[position]];
 float2 st;
 float3 local;
 half4 color;
 int material [[flat]];
};
vertex Study treeStudy(device const Vertex* source [[buffer(0)]],constant float2& size [[buffer(1)]],uint id [[vertex_id]]){
 Vertex a=source[id];
 Study s;
 s.local=float3(a.p)/size.xyx;
 s.st=imageUV(a.uv);
 s.position=float4(s.local.x/8.74f,(s.local.y+.5f)/8.25f-1.f,.5f+s.local.z/19.f,1);
 s.material=a.info.w;s.color=half4(a.color)/half4(255,255,255,222);
 return s;
}
fragment half4 treePaint(Study a [[stage_in]],texture2d_array<half> maps [[texture(0)]]){
 int m=a.material;
 float3 c=float3(a.color.rgb);
 if(blade(m)){
  int offset=bladeOffset(m,a.st);
  half4 sample=maps.sample(botanic,bladeUV(a.st,offset),bladeLayer(m,offset));
  if(sample.a<.306h)discard_fragment();
  c*=max(.464f,max(unpremul(sample).r,max(unpremul(sample).g,unpremul(sample).b)))*1.23f;
 }else if(mask(m)){
  half4 sample=maps.sample(tile,a.st,crownLayer(m,a.st));
  if(sample.a<.247h)discard_fragment();
  c*=isBough(m,a.st)?float3(.482f+float(sample.r)*.61f):1.21f*unpremul(sample);
 }
 float brightness=dot(c,float3(.34f,.506f,.154f))*(.374f+.626f*float(a.color.a));
 return half4(leaf(m)?brightness:0,leaf(m)?0:brightness,.5f+a.local.z/19.f,1);
}
struct FarVertex{short4 pos; char4 n; uchar4 rgb;};
struct Skyline{
 float4 position [[position]];
 float3 delta;
 half3 normal;
 half4 color;
 int surface [[flat]];
 float2 uv;
 int layer [[flat]];
};
vertex Skyline longView(device const FarVertex* data [[buffer(0)]],constant Frame& f [[buffer(1)]],
 constant float2& tileOrigin [[buffer(3)]],uint id [[vertex_id]]){
 FarVertex a=data[id];
 float3 p=float3(a.pos.xyz)*float3(.04f,.005f,.04f);
 p.xz+=tileOrigin;
 Skyline o;
 o.uv=0;o.layer=0;
 if((int(a.pos.w)&255)==127){
  float2 radial=normalize(f.eyeTime.xz-p.xz);
  float side=sign(float(a.n.y));
  float r=float((int(a.pos.w)>>8)&255)/82.f;
  float u=side>0?1.f:0.f;
  // High bits ride in the magnitude of the signed side byte. Only
  // shared tree forms can be mirrored. See tree() in vista.mjs.
  bool measured=int(a.n.w)==-128;
  if(!measured&&a.n.x<0)u=1.f-u;
  p.xz+=float2(radial.y,-radial.x)*side*(8.74f*r)*(measured?1.f:1.f+float(a.n.w)/127.f);
  o.uv=float2(u,1.f-float(a.n.z)/126.f);
  int index=(abs(int(a.n.y))-1)*256+(int(a.n.x)&255);
  o.layer=measured?114+index:a.n.x<0?-1-int(a.n.x):int(a.n.x);
 }
 o.delta=p-f.eyeTime.xyz;
 o.position=projectEye(o.delta*(a.rgb.w==0?1.048f:1.f),f);
 o.normal=half3(a.n.xyz)/126.h;
 o.color=half4(half3(a.rgb.xyz)/255.h,half((int(a.pos.w)>>8)&255)/222.h);
 o.surface=(int(a.pos.w)&255)+int(a.rgb.w)*256;
 return o;
}
// Match live tree cull radii at each quality. Dissolve gently near the
// switch to avoid a visible fence of tree cards advancing down the road.
fragment GPixel citySilhouette(Skyline i [[stage_in]],constant Frame& f [[buffer(1)]],texture2d_array<half> crowns [[texture(5)]]){
 bool crown=(i.surface&255)==127;
 float d=length(i.delta.xz);
 float range=f.film.w>2.5f?344.f:f.film.w>1.5f?261.f:f.film.w>.5f?211.f:163.f;
 float gate=i.surface>=256?28.f:range-(crown?39.f:32.f);
 if(d<gate)discard_fragment();
 float start=smoothstep(gate,gate+32.f,d);
 if(start<1.f&&start<dither(i.position.xy+f.shake.z*8.97f))discard_fragment();
 float3 n=normalize(float3(i.normal)+float3(.0001f,0,0));
 if(!crown&&dot(n,i.delta)>0.f)n=-n;
 float3 c=float3(i.color.rgb);
 int m=i.surface&255;
 if(m==16||m==23||m==78||m==41||m==40)c=float3(.327,.396,.453);
 if(crown){
  float4 tex=float4(crowns.sample(botanic,i.uv,i.layer));
  if(tex.a<.271f)discard_fragment();
  tex.rgb/=tex.a;
  c=c*(1.22f*tex.r)+float3(1.19,.918,.715)*tex.g;
  float2 radial=normalize(-i.delta.xz);
  float2 side=float2(radial.y,-radial.x);
  float2 lobe=side*(i.uv.x-.5f)+radial*max(.069f,tex.b-.5f);
  n=normalize(float3(lobe.x,.67f-i.uv.y,lobe.y));
 }
 float diffuse=saturate(dot(f.sun.xyz,n))*(crown?.528f:.661f);
 float occlusion=mix(.67f,1.f,saturate((i.delta.y+f.eyeTime.y)*.125f))*(crown?.964f:i.color.a);
 float3 shade=toLinear(c)*(f.sky.rgb*(.52f+.348f*saturate(n.y))+f.day.rgb*(.06f+diffuse))*occlusion;
 GPixel o;
 o.shape=half4(half3(n),255.h);
 // Squared on read to preserve precision in blue hour.
 o.dye=half4(half3(sqrt(max(shade,0.f))*.7f),1.h);o.motion=0.h;
 return o;
}
