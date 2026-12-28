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
constexpr sampler azimuth(coord::normalized,filter::linear,address::repeat);
// Projected ridges recede into cool haze. Showing the successive slopes
// preserves valleys and shoulders on both sides of the bay.
inline float3 landscape(float3 sky,float3 v,constant Frame& f,texture2d<half> ridges){
 if(v.y>.103f)return sky;
 float horizontal=max(length(v.xz),.0001f);
 float slope=v.y/horizontal;
 float bearing=atan2(v.z,v.x)*.159154943f+.5f/float(ridges.get_width());
 float feather=clamp(.62f/max(1.f,f.up.w),.00029f,.0022f);
 float3 haze=air(normalize(float3(v.x,.008f,v.z)),f);
 float3 back=mix(f.sky.rgb,float3(.32f,.378f,.442f)*f.day.rgb,.33f);
 float3 copper=mix(float3(.76,.873,.847),float3(.734,.634,.685),f.mood.y);
 float3 cover=0;float open=1.f;
 for(int i=0;i<int(ridges.get_height());i++){
  float4 layer=float4(ridges.sample(azimuth,float2(bearing,(i+.5f)/float(ridges.get_height())),level(0)));
  float alpha=smoothstep(-feather,feather,layer.x-slope);
  if(alpha<.0002f)continue;
  float r=layer.y;
  float veiling=1.f-exp(-r*.056f-.146f);
  float hill=layer.z;
  float3 pigment=back*copper*(.441f+.37f*hill)+float3(.106,.077,.027)*f.day.rgb*hill;
  float3 color=mix(pigment,haze*(.737f+.13f*veiling),veiling);
  // Very low flat portions are the valley floor behind the trees.
  color=mix(haze*.492f,color,smoothstep(0.f,.011f,layer.x));
  cover+=color*(alpha*open);
  open*=1-alpha;
  if(open<.002f)break;
 }
 return cover+open*sky;
}
