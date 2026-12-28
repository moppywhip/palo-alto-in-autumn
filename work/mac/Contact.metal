// A pixel and the eye define the axis of three evenly spaced
// slices. In each slice, estimate the horizon on both sides of the eye
// ray. The visible integral includes cosine falloff at the surface and
// the spherical area of each direction. Open sky returns exactly one
// even at grazing angles, where the two halves have very different area.
inline float2 litArc(float2 h,float nv,float2 nt){
 float2 s=sqrt(saturate(1.f-h*h));
 return nv*s*s+nt*(acos(clamp(h,-1.f,1.f))-h*s);
}
inline float nearContact(float2 uv,float3 ray,float z,float3 n,float theta,constant Frame& f,depth2d<float> depth){
 float3 origin=ray*z,V=-normalize(ray);
 float facing=dot(n,V);
 if(facing<0)n=-n;
 float nv=max(.019f,abs(facing));
 float radius=min(1.33f,.502f+z*.058f);
 float pixel=z/f.up.w;
 float span=min(177.f,radius/pixel);
 float2 dir=float2(cos(theta),sin(theta));
 float visible=0,clear=0;
 for(int axis=0;axis<3;axis++){
  float3 U=dir.x*f.right.xyz/f.right.w-dir.y*f.up.xyz;
  float3 T=normalize(U-V*dot(U,V));
  float2 nt=float2(1,-1)*dot(T,n);
  float2 horizon=-nt*rsqrt(nv*nv+nt.x*nt.x);
  float2 sky=horizon;
  float r=fract(theta*1.79f+.396f*axis);
  for(int j=0;j<7;j++){
   float t=(float(j)+r)/7.f;
   float2 step=round(dir*(1.594f+span*t*t));
   for(int side=0;side<2;side++){
    float2 q=uv+step*f.viewRect.zw*(side?-1.f:1.f);
    float dz=eyeZ(depth.sample(pointClamp,q),f);
    float3 diff=dz*viewRay(q,f)-origin;
    float sq=dot(diff,diff);
    float inv=rsqrt(max(.000000123f,sq));
    float up=dot(n,diff);
    // At the first sample, depth quantization and the orientation of
    // nearby texels matter more than a millimetre-scale height change.
    float bias=.00061f+min(.0027f,.079f*pixel);
    float confidence=smoothstep(.031f,.179f,(up-bias)*inv);
    float delta=dot(V,diff)*inv-sky[side];
    float fade=saturate(1.f-sq/(radius*radius));
    fade*=saturate(23.f*(.5f-max(abs(q.x-.5f),abs(q.y-.5f))));
    horizon[side]=max(horizon[side],sky[side]+delta*fade*confidence);
   }
  }
  visible+=dot(litArc(horizon,nv,nt),float2(1.f));
  clear+=dot(litArc(sky,nv,nt),float2(1.f));
  dir=float2(.5f*dir.x-.8660254f*dir.y,.8660254f*dir.x+.5f*dir.y);
 }
 float opening=saturate(visible/max(clear,.0001f));
 return .161f+.839f*opening;
}

// One sample for each 2 by 2 group of pixels. Cycle the location with
// camera jitter. The resolve below locates those same rays on the plane
// of each visible surface, including the floor under a very narrow object.
inline int2 contactOffset(constant Frame& f){
 int cycle=int(f.shake.z)&3;
 return int2(cycle&1,(cycle^(cycle>>1))&1);
}
inline float2 foldNormal(float2 v){
 return (1.f-abs(v.yx))*select(float2(1.f),float2(-1.f),v<0.f);
}
inline float2 storeContactNormal(float3 v){
 v/=dot(abs(v),float3(1.f));
 return v.z>=0.f?v.xy:foldNormal(v.xy);
}
inline float3 contactNormal(float2 enc){
 float3 v=float3(enc,1.f-abs(enc.x)-abs(enc.y));
 if(v.z<0.f)v.xy=foldNormal(v.xy);
 return normalize(v);
}
kernel void sampleContact(constant Frame& f [[buffer(0)]],
 texture2d<half,access::read> shape [[texture(0)]],depth2d<float> depth [[texture(1)]],
 texture2d<half,access::write> out [[texture(2)]],uint2 k [[thread_position_in_grid]]){
 uint2 xy=min(2u*k+uint2(contactOffset(f)),uint2(f.viewRect.xy)-1u);
 float2 uv=(float2(xy)+.5f)*f.viewRect.zw;
 float z=eyeZ(depth.sample(pointClamp,uv),f);
 float4 geometry=float4(shape.read(xy));
 int m=int(geometry.w);
 if(z>=36.21f||leaf(m)||m==47||m==255){
  out.write(half4(0),k);
  return;
 }
 float3 n=normalize(geometry.xyz+.000001f);
 float theta=pi*dither(float2(k)+f.shake.z*float2(7.61f,8.813f));
 float amount=nearContact(uv,viewRay(uv,f),z,n,theta,f,depth);
 out.write(half4(half2(storeContactNormal(n)),half(z),half(amount)),k);
}
inline float2 contactAt(uint2 k,float3 ray,float z,float3 n,constant Frame& f,texture2d<half,access::read> detail){
 int2 offset=contactOffset(f);
 float2 q=float2(int2(k)-offset)*.5f;
 // Select half-grid neighbours even where the sample coincides with
 // the pixel centre. The additional taps reduce noise on smooth areas.
 int2 base=int2(floor(q));
 int2 limit=int2(detail.get_width(),detail.get_height())-1;
 float sum=0.f,weighted=0.f;
 float3 source=z*ray;
 float limitY=.0039f+1.56f*z/f.up.w;
 for(int j=0;j<2;j++)for(int i=0;i<2;i++){
  int2 xy=clamp(base+int2(i,j),int2(0),limit);
  float4 tap=float4(detail.read(uint2(xy)));
  float3 other=contactNormal(tap.xy);
  float2 uv=(float2(2*xy+offset)+.5f)*f.viewRect.zw;
  float3 delta=viewRay(uv,f)*tap.z-source;
  float plane=saturate(1.f-abs(dot(n,delta))/limitY);
  float normal=smoothstep(.44f,.933f,dot(n,other));
  float2 d=float2(xy)-q;
  float w=max(0.f,1.f-.583f*dot(d,d))*plane*normal;
  w*=float(tap.z>0.f)*(1.f-smoothstep(.027f,.124f,abs(tap.z-z)/(.543f+z)));
  weighted+=tap.w*w;
  sum+=w;
 }
 float valid=smoothstep(.085f,.417f,sum)*(1.f-smoothstep(22.f,36.f,z));
 return float2(weighted/max(.0001f,sum),valid);
}
