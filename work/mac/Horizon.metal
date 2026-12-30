// USGS 3DEP. Input samples are signed decimetres above downtown grade.
// In each increasing range interval find the highest apparent slope,
// then cache the illumination of its foreground face. The quadratic
// spacing gives the nearby folded foothills the most samples.
inline float terrainAt(float2 p,texture2d<half> land){
 return float(land.sample(linearClamp,.5f+p*(1.f/(2048.f*56.f)),level(0)).r)*3276.7f;
}
kernel void projectTerrain(constant Frame& f [[buffer(0)]],
 texture2d<half> land [[texture(0)]],texture2d<half,access::write> ridge [[texture(1)]],
 uint2 k [[thread_position_in_grid]]){
 const float turn=6.283185307f*float(k.x)/float(ridge.get_width());
 float2 axis=float2(cos(turn),sin(turn));
 float best=-100.f,range=0.f;
 for(int j=0;j<40;j++){
  float l=(float(k.y)+(float(j)+.5f)/40.f)/float(ridge.get_height());
  float r=1000.f+l*(26700.f+l*26200.f);
  float h=terrainAt(f.eyeTime.xz+axis*r,land)-f.eyeTime.y;
  // Apparent earth radius with moderate atmospheric refraction.
  float slope=h/r-r/14840000.f;
  if(slope>best){best=slope;range=r;}
 }
 float2 spot=f.eyeTime.xz+axis*(range-67.f);
 float2 dx=float2(78,0),dz=dx.yx;
 float x=terrainAt(spot-dx,land)-terrainAt(spot+dx,land);
 float z=terrainAt(spot-dz,land)-terrainAt(spot+dz,land);
 float3 normal=normalize(float3(x,156,z));
 float facing=saturate(dot(f.sun.xyz,normal));
 ridge.write(half4(best,range*.001f,facing,normal.y),k);
}

// At each elevation find the first visible hillside. Interpolate the
// crossing within that range and light the ground where the ray hits,
// so gullies run downhill instead of stretching the crest vertically.
// Cache this angular field when the observer moves. During a pan even
// a glossy window only needs one bilinear lookup.
constant float slopeMin=-.075f,slopeSpan=.19f;
inline float aboveRay(texture2d<half> land,float3 eye,float2 axis,float slope,float r){
 return terrainAt(eye.xz+axis*r,land)-eye.y-r*(slope+r/14840000.f);
}
inline float3 hillslope(float2 p,texture2d<half> land){
 float2 step=float2(53,0);
 float x=terrainAt(p-step,land)-terrainAt(p+step,land);
 float z=terrainAt(p-step.yx,land)-terrainAt(p+step.yx,land);
 return normalize(float3(x,106,z));
}
kernel void shadeTerrain(constant Frame& f [[buffer(0)]],
 texture2d<half> land [[texture(0)]],texture2d<half,access::read> ridge [[texture(1)]],
 texture2d<half,access::write> hills [[texture(2)]],uint2 k [[thread_position_in_grid]]){
 float turn=6.283185307f*float(k.x)/float(hills.get_width());
 float2 axis=float2(cos(turn),sin(turn));
 float slope=slopeMin+slopeSpan*float(k.y)/float(hills.get_height()-1);
 float peak=-100.f,range=0.f,summit=0.f,base=0.f;
 for(uint i=0;i<ridge.get_height();i++){
  float2 band=float2(ridge.read(uint2(k.x,i)).xy);
  if(band.x>peak){peak=band.x;summit=band.y;}
  if(band.x>=slope&&range==0.f){
   float l=float(i)/float(ridge.get_height());
   base=1000.f+l*(26700.f+l*26200.f);
   range=band.y*1000.f;
  }
 }
 if(range==0.f){
  // Extend the colour of the crest a pixel into the sky. The subpixel
  // silhouette is stored separately.
  range=summit*1000.f;
  slope=peak;
 }else{
  float delta=(range-base)*.125f;
  for(int j=1;j<8;j++){
   float probe=base+delta*float(j);
   if(aboveRay(land,f.eyeTime.xyz,axis,slope,probe)>=0.f){range=probe;break;}
  }
  base=range-delta;
  for(int j=0;j<4;j++){
   float mid=.5f*(range+base);
   if(aboveRay(land,f.eyeTime.xyz,axis,slope,mid)>=0.f)range=mid;
   else base=mid;
  }
 }
 float2 pos=f.eyeTime.xz+axis*range;
 float3 normal=hillslope(pos,land);
 float3 ray=normalize(float3(axis.x,slope,axis.y));
 float sun=againstSun(ray,f);
 float facing=saturate(dot(f.sun.xyz,normal));
 // Low sunlight disappears first in the ravines. The two roughness
 // scales describe stands of trees and breaks in the dry grass.
 float relief=terrainAt(pos,land);
 float occlusion=0.f;
 for(float r=80.f;r<1400.f;r*=2.22f){
  float h=terrainAt(pos+f.sun.xz*r,land)-relief;
  occlusion=max(occlusion,smoothstep(-.065f,.114f,h/r-f.sun.y));
 }
 float wood=noise(pos*.00634f)+.62f*noise(pos*.026f)+.29f*noise(pos*.0612f);
 float grass=smoothstep(.83f,1.42f,wood+.57f*(normal.y-.94f)+.16f*normal.x);
 float3 reflectance=mix(float3(.097f,.143f,.113f),float3(.302f,.236f,.118f),grass);
 float3 light=f.sky.rgb*(.65f+.26f*normal.y)+f.day.rgb*facing*(1.f-.84f*occlusion);
 float3 pigment=reflectance*light;
 float3 valley=airborne(ray,1700.f,sun,f);
 float3 sky=air(ray,f);
 float distance=range*.001f;
 float crest=smoothstep(.003f,.046f,slope);
 float haze=1.f-exp(-distance*.06f-.258f-.446f*(1.f-crest)-.44f*sun);
 float3 scattered=mix(valley,sky,.78f*(1.f-exp(-.029f*distance)));
 float3 colour=mix(pigment,scattered,haze);
 // At zero elevation the tree line and hills sit in the same haze.
 // Scatter in the forward direction when facing the low evening sun.
 float depth=mix(.19f,.067f,sun);
 colour=mix(valley*mix(.901f,.958f,sun),colour,mix(depth,1.f,smoothstep(.008f,.047f,slope)));
 hills.write(half4(half3(colour),half(peak)),k);
}
constexpr sampler azimuth(coord::normalized,filter::linear,s_address::repeat,t_address::clamp_to_edge);
inline float3 landscape(float3 sky,float3 v,constant Frame& f,texture2d<half> hills){
 if(v.y>.115f)return sky;
 float slope=v.y/max(length(v.xz),.0001f);
 float bearing=atan2(v.z,v.x)*.159154943f+.5f/float(hills.get_width());
 float elevation=(saturate((slope-slopeMin)/slopeSpan)*float(hills.get_height()-1)+.5f)/float(hills.get_height());
 float4 earth=float4(hills.sample(azimuth,float2(bearing,elevation),level(0)));
 float feather=clamp(.68f/max(1.f,f.up.w),.00022f,.0022f);
 return mix(sky,earth.rgb,smoothstep(-feather,feather,earth.w-slope));
}
