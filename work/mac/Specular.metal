// The paint on a car can fill the screen from the curb. Trace one
// changing sample in each 2x2 neighbourhood on continuous reflective
// surfaces. Reconstruct an image-space footprint from matching tangents,
// falling back to exact full-rate rays for thin trim and silhouettes.
inline bool reuseRay(int m){
 return m==58||m==59||m==79||m==92||(m>=94&&m<=97)||m==16||window(m);
}
inline uint2 rayPhase(constant Frame& f){
 uint i=uint(f.field.x)&3u;
 return uint2((i^(i>>1))&1u,i&1u);
}
kernel void sampleSpecular(constant Frame& f [[buffer(0)]],
 primitive_acceleration_structure bvh [[buffer(1)]],device const Vertex* tris [[buffer(2)]],
 texture2d<half,access::read> shape [[texture(0)]],depth2d<float> depth [[texture(1)]],
 depth2d<float> A [[texture(2)]],depth2d<float> B [[texture(3)]],
 texture2d_array<half> maps [[texture(4)]],texture2d<half> signs [[texture(5)]],
 texture2d<half> scatter [[texture(6)]],texture3d<half> volume [[texture(7)]],
 texture2d<half,access::write> spec [[texture(8)]],uint2 cell [[thread_position_in_grid]]){
 uint2 k=min(uint2(f.viewRect.xy)-1,cell*2+rayPhase(f));
 float2 uv=(float2(k)+.5f)*f.viewRect.zw;
 float d=depth.sample(pointClamp,uv);
 float4 info=float4(shape.read(k));
 float z=eyeZ(d,f);
 if(d<=.0000001f||z>96.f||!reuseRay(int(info.w))){spec.write(half4(0),cell);return;}
 float3 ray=viewRay(uv,f),dir=normalize(ray),n=normalize(info.xyz);
 float3 p=f.eyeTime.xyz+ray*z;
 float3 face=dot(dir,n)>0?-n:n;
 float3 radiance=reflected(p,face,reflect(dir,face),length(ray)*z,f,bvh,tris,maps,signs,A,B,scatter,volume);
 spec.write(half4(half3(radiance),half(z)),cell);
}
inline float4 matchSpecular(uint2 pixel,int m,float z,float3 n,
 constant Frame& f,texture2d<half,access::read> shape,texture2d<half,access::read> spec){
 int2 base=int2(pixel)-int2(rayPhase(f));
 int2 start=base>>1;
 int2 limit=int2(spec.get_width(),spec.get_height())-1;
 int2 sz=int2(f.viewRect.xy)-1;
 float4 result=0;
 float2 w=float2(base&1)*.5f;
 for(int y=0;y<2;y++)for(int x=0;x<2;x++){
  float b=(x?w.x:1-w.x)*(y?w.y:1-w.y);
  int2 cell=clamp(start+int2(x,y),int2(0),limit);
  uint2 k=uint2(min(sz,cell*2+int2(rayPhase(f))));
  float4 surf=float4(shape.read(k));
  float4 light=float4(spec.read(uint2(cell)));
  float norm=dot(surf.xyz,n);
  float confidence=(int(surf.w)==m&&light.a>0)?smoothstep(.9971f,.9999f,norm):0;
  float distance=saturate(1.f-abs(light.w-z)/(.022f+.029f*z));
  result+=float4(light.rgb,1.f)*confidence*distance*b;
 }
 return float4(result.rgb/max(.0001f,result.a),result.a);
}
