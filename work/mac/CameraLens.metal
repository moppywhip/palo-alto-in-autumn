// The temporal buffer stores signed eye-space Z. Meter a small patch,
// rejecting isolated wires and glints. Keep the last distance in diopters
// on the GPU so that neither focusing nor recomposing stalls the CPU.
kernel void meterFocus(constant Frame& f [[buffer(0)]],constant float4& control [[buffer(1)]],
 device float4& setting [[buffer(2)]],texture2d<half> scene [[texture(0)]]){
 float D;
 if(control.w>2.5f)D=setting.x;
 else{
  float readings[9];
  const float stepPx=max(1.f,f.viewRect.y*.003f);
  for(int j=0;j<9;j++){
   float2 uv=control.xy+float2(j%3-1,j/3-1)*stepPx*f.viewRect.zw;
   float d=abs(float(scene.sample(pointClamp,uv).w));
   int i=j;
   while(i>0&&readings[i-1]>d){readings[i]=readings[i-1];i--;}
   readings[i]=d;
  }
  D=1.f/max(.152f,readings[4]);
  if(control.w<.5f&&f.film.z>.5f){
   float previous=setting.x;
   float ease=1.f-exp(-22.f*clamp(f.shake.w,.004f,.064f));
   D=mix(previous,D,ease);
  }
 }
 // Thin lens, 24 mm sensor height. Difference of reciprocal depths
 // times the lens factor gives a signed defocus radius in image pixels.
 float focal=.024f*f.up.w/f.viewRect.y;
 float scale=.5f*focal*f.up.w/(control.z*max(.2f,1.f-focal*D));
 float limit=min(30.f,.019f*f.viewRect.y);
 setting=float4(D,scale,limit,control.z);
}
inline float circleRadius(float z,float4 lens){
 return clamp((1.f/max(.053f,abs(z))-lens.x)*lens.y,-lens.z,lens.z);
}

// At a silhouette a foreground and a background colour have different
// radii. Keep the more defocused layer for the wide gather. Revisit
// the original full-resolution colour and depth when resolving.
kernel void lensCircles(constant Frame& f [[buffer(0)]],device const float4& lens [[buffer(2)]],
 texture2d<half,access::read> scene [[texture(0)]],texture2d<half,access::write> circles [[texture(1)]],
 uint2 k [[thread_position_in_grid]]){
 uint2 last=uint2(f.viewRect.xy)-1u;
 float4 taps[4];
 float radius=0;
 for(int i=0;i<4;i++){
  float4 s=float4(scene.read(min(last,k*2u+uint2(i&1,i>>1))));
  float r=.5f*circleRadius(s.w,lens);
  taps[i]=float4(s.rgb,r);
  if(abs(r)>abs(radius))radius=r;
 }
 float3 rgb=0;float count=0;
 for(int j=0;j<4;j++){
  float weight=1.f-smoothstep(.4f,1.91f,abs(radius-taps[j].w));
  rgb+=taps[j].rgb*weight;count+=weight;
 }
 circles.write(half4(half3(rgb/count),half(radius)),k);
}

// One centre sample and a spiral of equal area samples. A fixed
// orientation per pixel keeps the bokeh still on a stationary camera.
// A near object can reach across a sharp edge, a distant light cannot.
kernel void lensGather(constant Frame& f [[buffer(0)]],device const float4& lens [[buffer(2)]],
 texture2d<half> circles [[texture(0)]],texture2d<half,access::write> farField [[texture(1)]],
 texture2d<half,access::write> nearField [[texture(2)]],uint2 k [[thread_position_in_grid]]){
 const float2 pixel=1.f/float2(circles.get_width(),circles.get_height());
 float2 uv=(float2(k)+.5f)*pixel;
 float4 source=float4(circles.sample(pointClamp,uv));
 float extent=.5f*lens.z;
 float radius=abs(source.a);
 float foreground=max(0.f,source.a);
 float2 axis=float2(1,0);
 for(int j=0;j<8;j++){
  float2 shift=axis*pixel;
  foreground=max(foreground,float(circles.sample(pointClamp,uv+shift*extent*.66f).a));
  foreground=max(foreground,float(circles.sample(pointClamp,uv+shift*min(2.f,extent)).a));
  axis=.70710678f*float2(axis.x-axis.y,axis.x+axis.y);
 }
 if(max(radius,foreground)<.5f){
  farField.write(half4(half3(source.rgb),half(source.a)),k);
  nearField.write(half4(0),k);
  return;
 }
 float3 bg=0,fg=0;
 float back=0,front=0;
 float angle=dither(float2(k))*6.283185f;
 float2 p=float2(cos(angle),sin(angle));
 int N=f.film.w>1.5f?56:32;
 float reach=max(1.f,max(radius,foreground));
 for(int i=0;i<N;i++){
  float distance=reach*sqrt((float(i)+.38f)/N);
  float2 pos=uv+p*distance*pixel;
  float4 sample=float4(circles.sample(linearClamp,pos));
  float4 texel=float4(circles.sample(pointClamp,pos));
  if(abs(sample.a-texel.a)>.27f)sample=texel;
  p=float2(-.73736888f*p.x-.67549029f*p.y,.67549029f*p.x-.73736888f*p.y);
  // Thin highlights keep their radiance right up to the aperture edge.
  float c=sample.a;
  float coverage=saturate(abs(c)-distance+.75f);
  float behind=1.f-smoothstep(-.48f,.67f,c);
  // On the inner edge of a close object, extend the colours just
  // behind it. Otherwise the crisp original silhouette survives
  // underneath the defocused one.
  float fill=smoothstep(.71f,1.53f,source.a);
  float ww=mix(coverage,1.f,fill)*behind*saturate(radius-distance+1.f);
  bg+=sample.rgb*ww;back+=ww;
  // Each near sample carries light proportional to the inverse area
  // of its circle. Accumulate coverage separately from colour.
  float nearWeight=coverage*smoothstep(.31f,1.06f,c)*sqr(reach/max(1.f,c));
  fg+=sample.rgb*nearWeight;front+=nearWeight;
 }
 float central=1.f/(1.f+.09f*radius*radius)+float(N)*saturate(.913f-radius)*.13f;
 if(source.a>.71f&&back>.15f)central=.001f;
 float3 base=(bg+source.rgb*central)/(back+central);
 float3 close=fg/max(.00001f,front);
 float weight=saturate(front/float(N));
 farField.write(half4(half3(base),half(source.a)),k);
 nearField.write(half4(half3(close*weight),half(weight)),k);
}

kernel void lensResolve(constant Frame& f [[buffer(0)]],device const float4& lens [[buffer(2)]],
 texture2d<half,access::read> scene [[texture(0)]],texture2d<half> farField [[texture(1)]],
 texture2d<half> nearField [[texture(2)]],texture2d<half,access::write> result [[texture(3)]],
 uint2 k [[thread_position_in_grid]]){
 float4 sharp=float4(scene.read(k));
 float r=circleRadius(sharp.w,lens);
 float2 halfPixel=1.f/float2(farField.get_width(),farField.get_height());
 float2 uv=(float2(k)+.5f)*.5f*halfPixel;
 float2 grid=(float2(k)+.5f)*.5f-.5f;
 float2 fraction=fract(grid);
 float3 farColor=0;
 float total=0;
 float4 nearColor=0;
 for(int i=0;i<4;i++){
  // Bilateral upsampling keeps focused foreground lines out of
  // the background, even at odd image sizes and half-pixel edges.
  float2 corner=float2(i&1,i>>1);
  float4 farTap=float4(farField.sample(pointClamp,(floor(grid)+corner+.5f)*halfPixel));
  float2 b=1.f-abs(corner-fraction);
  float a=b.x*b.y*(1.f-smoothstep(.42f,1.24f,abs(r*.5f-farTap.a)));
  farColor+=a*farTap.rgb;total+=a;
  float2 delta=(corner-.5f)*halfPixel*.75f;
  nearColor+=float4(nearField.sample(linearClamp,uv+delta))*.25f;
 }
 farColor=total>.001f?farColor/total:sharp.rgb;
 float3 c=mix(sharp.rgb,farColor,smoothstep(.48f,2.31f,abs(r)));
 float coverage=saturate(nearColor.a);
 float3 fg=nearColor.rgb/max(.00001f,coverage);
 float fill=smoothstep(.753f,2.645f,r)*smoothstep(.46f,.91f,coverage);
 c=mix(c,fg,mix(coverage,1.f,fill));
 result.write(half4(half3(c),half(sharp.a)),k);
}
