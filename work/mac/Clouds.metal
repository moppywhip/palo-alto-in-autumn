// A shallow layer of scattered cumulus below a wind-sheared veil. Coordinates
// in the 3D maps are east, south, height. Horizontal noise tiles in both
// directions. The high-frequency channel wraps vertically as well.
constexpr sampler drift(coord::normalized,filter::linear,address::repeat);
constant float cloudSpan=9880.f,cloudDepth=896.f;
inline float parcel(int3 k,int3 repeat){
 uint3 v=uint3((k+repeat*8)%repeat);
 uint a=v.x*16777619u+v.y*36074981u+v.z*24668867u;
 a=(a^(a>>16))*0x7feb352du;a=(a^(a>>15))*0x846ca68bu;
 return float((a^(a>>16))>>8)*(1.f/16777216.f);
}
inline float weatherNoise(float3 p,int3 wrap){
 int3 v=int3(floor(p));
 float3 u=fract(p);u=u*u*(3.f-2.f*u);
 float4 a=float4(parcel(v,wrap),parcel(v+int3(1,0,0),wrap),
                 parcel(v+int3(0,1,0),wrap),parcel(v+int3(1,1,0),wrap));
 v.z++;
 float4 b=float4(parcel(v,wrap),parcel(v+int3(1,0,0),wrap),
                 parcel(v+int3(0,1,0),wrap),parcel(v+int3(1,1,0),wrap));
 float4 t=mix(a,b,u.z);
 float2 r=mix(t.xz,t.yw,u.x);
 return mix(r.x,r.y,u.y);
}
inline float puff(float3 p,int n,float depth){
 return weatherNoise(p*float3(n,n,depth),int3(n,n,64));
}
kernel void condense(texture3d<half,access::write> seed [[texture(0)]],uint3 k [[thread_position_in_grid]]){
 const float3 dims=float3(seed.get_width(),seed.get_height(),seed.get_depth());
 float3 uvw=(float3(k)+.5f)/dims;
 float h=uvw.z;
 float3 q=uvw+float3(.031f*h,.013f*h,1.459f);
 float a=puff(q,4,.3f),b=puff(q,9,1.18f),c=puff(q,19,2.07f);
 float3 p=q+float3(c-.5f,b-.5f,.54f-a)*float3(.024f,.017f,.109f);
 float d=puff(p,36,3.6f),e=puff(p,75,7.9f);
 float billow=.336f*a+.254f*b+.211f*c+.127f*d+.072f*e;
 // A relatively flat lifting level and more variation in the cloud tops.
 float falloff=.497f*sqr(max(0.f,h-.236f))+5.5f*sqr(max(0.f,.225f-h));
 float density=saturate((billow-.525f-falloff)*6.485f)*smoothstep(.01f,.165f,h);
 float fine=weatherNoise(uvw*float3(89,89,16),int3(89,89,16));
 float eddy=weatherNoise(uvw*float3(39,39,8),int3(39,39,8));
 seed.write(half4(density,mix(eddy,fine,.421f),0,1),k);
}

kernel void scatterClouds(constant Frame& f [[buffer(0)]],texture3d<half> seed [[texture(0)]],
 texture3d<half,access::write> out [[texture(1)]],uint3 k [[thread_position_in_grid]]){
 float3 p=(float3(k)+.5f)/float3(out.get_width(),out.get_height(),out.get_depth());
 float2 s=float2(seed.read(k).rg);
 float above=0,toward=0;
 if(s.x>.003f){
  const float3 sun=f.sun.xzy/float3(cloudSpan,cloudSpan,cloudDepth);
  float d=0,step=29.f;
  for(int i=0;i<8;i++){
   float dist=d+step*.52f;
   float3 a=p+dist*sun,b=p+float3(0,0,dist/cloudDepth);
   if(a.z<1.f)toward+=float(seed.sample(drift,a,level(0)).r)*step;
   if(b.z<1.f)above+=float(seed.sample(drift,b,level(0)).r)*step;
   d+=step;step*=1.47f;
  }
 }
 out.write(half4(s.x,exp(-toward*.0094f),exp(-above*.007f),s.y),k);
}


// Simultaneously integrate sunlight, diffuse sky visibility and optical
// depth. Keeping the steps fixed in height avoids a swimming horizon on
// slow turns. The short path for reflections uses the same coordinates.
inline float4 cumulus(float3 v,float3 origin,texture3d<half> clouds,constant Frame& f,bool mirror){
 float y=v.y;
 if(y<=.026f)return 0;
 float facing=saturate(dot(f.sun.xyz,v));
 float haze=smoothstep(.028f,.249f,y);
 float dist=1.f/max(.073f,y);
 float2 wind=float2(5.84f,1.468f)*f.breeze.x;
 float2 base=(origin.xz-wind+(1430.f-origin.y)*dist*v.xz)/cloudSpan+float2(.361f,.618f);
 float2 stretch=dist*v.xz*(cloudDepth/cloudSpan);
 // At grazing angles a fixed height interval can span several cloud
 // cells. Shorten it gradually so the lower surface has no contour lines.
 float samples=mirror?clamp(6.85f*dist,13.f,38.f):
               f.film.w>2.5f?clamp(15.f*dist,28.f,97.f):clamp(8.742f*dist,16.f,61.f);
 int count=int(ceil(samples));
 float step=1.f/samples;
 float extinction=-.0117f*cloudDepth*step*dist;
 float trans=1,lit=0,openSky=0;
 for(int i=0;i<count;i++){
  float t=(float(i)+.5f)*step;
  float3 pos=float3(base+stretch*t,t);
  float4 s=float4(clouds.sample(drift,pos,level(0)));
  if(s.x<.0025f)continue;
  float3 u=pos*float3(3.6f,3.6f,1.82f);
  float detail=float(clouds.sample(drift,u,level(0)).a);
  float erosion=(detail-.561f)*.634f+(s.a-.563f)*.261f;
  float density=max(0.f,s.x+erosion*smoothstep(0.f,.176f,s.x));
  float through=exp(extinction*density);
  float w=(1-through)*trans;
  lit+=w*s.g;
  openSky+=w*s.b;
  trans*=through;
  if(trans<.013f)break;
 }
 float weight=1.f-trans;
 float3 ambient=f.sky.rgb*(.445f*weight+.421f*openSky);
 // Silver lining and a peach underside. Thin edges stay bright. In
 // thicker lobes the blue light from above cools the shadows.
 float side=pow(facing,5.5f);
 float grazing=weight*(1.f-weight);
 float glow=.158f*weight+.195f*openSky+.218f*grazing;
 float3 light=f.day.rgb*(.794f+.216f*sqr(facing)+.892f*side);
 float3 shade=ambient+f.horizon.rgb*(.063f*weight+.052f*openSky)+light*(lit+.106f*glow);
 shade+=float3(1.f,.884f,.66f)*grazing*(.078f+.394f*side)*f.mood.y;
 if(f.mood.x>.5f){
  float3 blue=float3(.021f,.042f,.099f)*weight+f.sky.rgb*.538f*openSky;
  float3 rose=mix(float3(.163f,.076f,.067f),float3(.679f,.221f,.137f),side);
  float warmth=lit*.861f+grazing*.471f+.107f*weight;
  shade=blue+rose*warmth;
 }
 return float4(shade,weight)*haze;
}
inline float3 cirrus(float3 color,float3 v,float3 origin,constant Frame& f){
 if(v.y<=.058f)return color;
 float2 p=(origin.xz+v.xz*(6351.f/max(v.y,.062f)))/5787.f;
 p-=float2(.0028f,.00032f)*f.breeze.x;
 float2 q=float2(dot(p,float2(.874f,.485f)),dot(p,float2(-.485f,.874f)));
 float sheet=.604f*noise(q*.975f+34.4f)+.396f*noise(q*2.75f+11.f);
 q.y+=.084f*noise(q*3.56f)+.018f*noise(q*15.31f)+.0031f*noise(q*48.f);
 float2 band=q*float2(3.1f,10.7f);
 float wisps=.47f*noise(band)+.24f*noise(band*2.313f)+.163f*noise(band*5.131f)+.087f*noise(band*13.34f)+.04f*noise(band*36.1f);
 float vapor=smoothstep(.441f,.784f,sheet)*smoothstep(.362f,.789f,wisps);
 float3 back=f.sky.rgb*.545f+f.horizon.rgb*.217f+f.day.rgb*.504f;
 return mix(color,back,vapor*.214f*smoothstep(.141f,.517f,v.y));
}
inline float3 clouded(float3 v,float3 origin,constant Frame& f,texture3d<half> clouds){
 float4 fog=cumulus(v,origin,clouds,f,true);
 return cirrus(air(v,f),v,origin,f)*(1.f-fog.a)+fog.rgb;
}
