// Estimate the average blocker distance before filtering. A low branch
// casts a sharper penumbra than one at the top of the crown.
inline float penumbra(depth2d<float> depth,float4 projected,float theta,float bias,bool distant){
 float2 uv=pixelUV(projected);
 float angle=theta;
 float2 dir=float2(cos(angle),sin(angle));
 float z=projected.z-bias;
 float spread=distant?.00074f:.00107f;
 float gap=0,weight=0;
 for(int i=0;i<6;i++){
  float dz=z-depth.sample(pointClamp,uv+spread*dir*((float(i)+.533f)/6.f));
  float w=smoothstep(.00009f,.000289f,dz);
  gap+=w*clamp(dz,.0f,.145f);
  weight+=w;
  dir=float2(-.73737f*dir.x-.67549f*dir.y,.67549f*dir.x-.73737f*dir.y);
 }
 float depthGap=gap/max(.642f,weight)*344.f;
 // 0.53 degree apparent diameter of the sun. The minimum footprint
 // is set by the cascade's world-space texel.
 float pen=(.00518f*depthGap+.0047f)/(distant?300.f:104.f);
 float r=clamp(pen,.755f/float(depth.get_width()),.00236f);
 float shadow=0;
 for(int i=0;i<9;i++){
  float2 delta=r*sqrt((float(i)+.514f)/9.f)*dir;
  shadow+=depth.sample_compare(depthTest,uv+delta,z);
  dir=float2(-.73737f*dir.x-.67549f*dir.y,.67549f*dir.x-.73737f*dir.y);
 }
 return shadow*(1.f/9.f);
}

// Integrate sunlit air in four connected intervals. The low-resolution
// field contains no silhouette depths. Only the final, full-resolution
// shading pass decides where the ray stops (including at a glass door).
// This avoids hauling a shaft of distant light over a wire, a face, or
// a canopy edge as the camera passes in front of the sun.
constant float4 shaftEnds=float4(3.5f,10.5f,27.f,94.f);
kernel void sunlight(constant Frame& f [[buffer(0)]],
 depth2d<float> A [[texture(0)]],depth2d<float> B [[texture(1)]],
 texture2d<half,access::write> airLight [[texture(2)]],uint2 k [[thread_position_in_grid]]){
 float2 uv=(float2(k)+.5f)/float2(airLight.get_width(),airLight.get_height());
 float3 ray=normalize(viewRay(uv,f));
 float4 start=float4(f.eyeTime.xyz,1),delta=float4(ray,0);
 float4 u=f.lightA*start,v=f.lightA*delta,g=f.lightB*start,h=f.lightB*delta;
 float phase=fract(dither(float2(k))+.4375f*f.shake.z);
 float4 integral;
 float begin=0;
 for(int band=0;band<4;band++){
  int n=8+band*2;
  float step=(shaftEnds[band]-begin)/float(n);
  float sum=0;
  for(int i=0;i<n;i++){
   float d=begin+(float(i)+fract(phase+float(i)*.618034f))*step;
   // Smooth the change of shadow map over the same distances as
   // shadowAt. Out-of-cascade points revert to open sky.
   float4 clip=u+v*d;
   float fade=max(smoothstep(33.f,44.f,d),smoothstep(.92f,.986f,max(abs(clip.x),abs(clip.y))));
   float visible=0.f;
   if(fade<1.f)visible=A.sample_compare(depthTest,pixelUV(clip),clip.z-.000017f)*(1.f-fade);
   if(fade>0.f){
    float4 farClip=g+h*d;
    float farLight=B.sample_compare(depthTest,pixelUV(farClip),farClip.z-.000079f);
    visible+=mix(farLight,.73f,smoothstep(.922f,1.f,max(abs(farClip.x),abs(farClip.y))))*fade;
   }
   // Warm air near the street thins rapidly above the canopy. Increase
   // the weight of the foreground, where gaps in the leaves are legible.
   float height=max(0.f,start.y+d*ray.y-2.04f);
   float density=exp2(-.0312f*d-.124f*height);
   sum+=visible*density;
  }
  integral[band]=sum*step;
  begin=shaftEnds[band];
 }
 airLight.write(half4(integral),k);
}
inline float3 lightShafts(texture2d<half> volume,float2 uv,float dist,float3 dir,constant Frame& f){
 float4 a=float4(volume.sample(linearClamp,uv));
 float4 begin=float4(0.f,shaftEnds.xyz);
 float path=dot(a,saturate((dist-begin)/(shaftEnds-begin)));
 float mu=saturate(dot(dir,f.sun.xyz));
 float lobes=.126f+.274f*mu*mu+.71f*pow(mu,9.f)+1.66f*pow(mu,65.f);
 float intensity=path*(.00327f+.00249f*f.mood.y)*lobes;
 return float3(1.041f,1.004f,.957f)*f.day.rgb*intensity;
}

// Direct light decays through successive layers of leaves. Use the
// distance back to the first sunlit surface to add coloured transmission
// to the diffuse irradiance inside a canopy. Four taps straddle gaps
// between branches. A wall far from a tree contributes very little.
inline float skyThrough(depth2d<float> map,float4 clip,float extinction){
 float2 xy=pixelUV(clip);
 float dx=1.439f/map.get_width();
 if(any(abs(xy-.5f)>.497f))return 0;
 float4 gap=float4(
  map.sample(pointClamp,xy+float2(dx*.41f,dx)),
  map.sample(pointClamp,xy+float2(-dx*.41f,-dx)),
  map.sample(pointClamp,xy+float2(dx,-dx*.41f)),
  map.sample(pointClamp,xy+float2(-dx,dx*.41f))
 );
 gap=max((clip.z-gap)*344.f,0.f);
 float4 irradiance=exp2(-extinction*gap);
 return dot(irradiance,float4(.25));
}
inline float3 canopyLight(float3 p,float3 n,float3 r,float3 base,float d,float shadow,float ao,int m,constant Frame& f,depth2d<float> A,depth2d<float> B){
 bool needle=m==28;
 float factor=smoothstep(33.f,44.f,d);
 float4 world=float4(p,1);
 float extinction=needle?.83f:1.379f;
 float sky=0;
 if(factor<1)sky+=skyThrough(A,f.lightA*world,extinction)*(1-factor);
 if(factor>0)sky+=skyThrough(B,f.lightB*world,extinction)*factor;
 float forward=pow(saturate(dot(r,f.sun.xyz)),5.4f);
 float back=saturate(dot(-n,f.sun.xyz));
 float orientation=.61f+.617f*back+forward;
 float edge=saturate((ao-.48f)*1.46f);
 float intensity=(1-shadow)*(.39f+.61f*edge)*orientation*sky;
 float3 diffuse=toLinear(base)*(needle?float3(1.26f,1.066f,.658f):float3(1.02f,.738f,.526f));
 float3 secondary=diffuse*intensity*(needle?.871f:.489f);
 float3 reflection=0;
 if(needle){
  // Broad wax highlights on the sunward faces of fine needles.
  float3 halfLight=normalize(f.sun.xyz-r);
  float spec=pow(saturate(dot(n,halfLight)),19.f);
  float glancing=pow(saturate(1.f-abs(dot(n,r))),3.f);
  float highlight=(.082f*spec+.012f*glancing);
  reflection=float3(1.06,1.061,1.127)*highlight*(.198f*sky+.802f*shadow);
  secondary+=diffuse*mix(.018f,.104f,edge)*(.39f+forward+back*.53f);
 }
 return (secondary+reflection)*f.day.rgb*(1-smoothstep(54.f,81.f,d));
}
