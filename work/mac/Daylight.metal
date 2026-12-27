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

// Optically thin scattering measured along the view ray. Shadows under
// trees and porticos discount the sun, including when it is off screen.
kernel void sunlight(constant Frame& f [[buffer(0)]],
 depth2d<float> depth [[texture(0)]], depth2d<float> A [[texture(1)]],depth2d<float> B [[texture(2)]],
 texture2d<half,access::write> airLight [[texture(3)]],uint2 k [[thread_position_in_grid]]){
 float2 uv=(float2(k)+.5f)/float2(airLight.get_width(),airLight.get_height());
 float3 ray=viewRay(uv,f);
 float extent=min(116.f,length(ray)*eyeZ(depth.sample(pointClamp,uv),f));
 ray=normalize(ray);
 float forward=saturate(dot(ray,f.sun.xyz));
 float haze=.00261f+f.mood.y*.00112f;
 float intensity=.068f+.299f*pow(forward,4.f)+.572f*pow(forward,16.f)+2.18f*pow(forward,111.f);
 float offset=dither(float2(k)+float2(17.1,14.3)*f.shake.z);
 float4 start=float4(f.eyeTime.xyz,1);
 float4 delta=float4(ray,0);
 float4 u=f.lightA*start,v=f.lightA*delta,g=f.lightB*start,h=f.lightB*delta;
 float sum=0;
 for(int i=0;i<29;i++){
  float t=(float(i)+offset)/29.f;
  float d=t*t*extent;
  bool near=d<38.f;
  float4 clip=near?u+v*d:g+h*d;
  float2 xy=pixelUV(clip);
  float visibility=near?A.sample_compare(depthTest,xy,clip.z-.000031f):B.sample_compare(depthTest,xy,clip.z-.00014f);
  sum+=2.f*t*visibility*exp(-haze*d);
 }
 float volume=sum*(1.f/29.f)*extent*haze;
 float3 beam=f.day.rgb*float3(1.01,1.016,1.072)*intensity*volume;
 airLight.write(half4(half3(beam),half(extent)),k);
}
inline float3 lightShafts(texture2d<half> volume,float2 uv,float dist){
 float4 a=float4(volume.sample(linearClamp,uv));
 // Never put a column of distant light on a foreground silhouette.
 return a.rgb*saturate((dist+.023f)/(a.w+.023f));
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
