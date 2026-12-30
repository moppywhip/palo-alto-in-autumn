// The paint on a car can fill the screen from the curb. Trace one
// changing sample in each 2x2 neighbourhood on continuous reflective
// surfaces. Reconstruct an image-space footprint from matching tangents,
// falling back to exact full-rate rays for thin trim and silhouettes.
inline bool reuseRay(int m,float z){
 // A close window can reflect an entire street down to the narrow
 // painted lines. A changing 2x2 sample can alternate between a bright
 // band and a dark one under a pan. Use a full-rate ray for the sash.
 if((m==23||m==41)&&z<16.f)return false;
 return m==58||m==59||m==79||m==92||m==162||(m>=94&&m<=97)||m==16||window(m);
}
inline uint2 rayPhase(constant Frame& f){
 uint i=uint(f.field.x)&3u;
 return uint2((i^(i>>1))&1u,i&1u);
}
inline float3 paneNormal(uint bits,uint pane){
 float3 n=float3(uint3(bits,bits>>10,bits>>20)&1023u)-511.f;
 if((bits&0xc0000000u)==0xc0000000u&&!(pane&0x1000000u))
  n.y=n.y>500.f?sqrt(max(0.f,511.f*511.f-dot(n.xz,n.xz))):round(n.y/511.f)*511.f;
 return normalize(n);
}
// Negative depth reserves the sample for the closest transparent layer.
// The opaque material and its velocity behind that layer remain intact.
kernel void sampleSpecular(constant Frame& f [[buffer(0)]],
 instance_acceleration_structure bvh [[buffer(1)]],device const Vertex* tris [[buffer(2)]],
 primitive_acceleration_structure live [[buffer(3)]],device const Vertex* posed [[buffer(4)]],
 device const uint* fixtures [[buffer(5)]],
 texture2d<half,access::read> shape [[texture(0)]],depth2d<float> depth [[texture(1)]],
 depth2d<float> A [[texture(2)]],depth2d<float> B [[texture(3)]],
 texture2d_array<half> maps [[texture(4)]],texture2d_array<half> signs [[texture(5)]],
 texture2d<half> scatter [[texture(6)]],texture3d<half> volume [[texture(7)]],
 texture2d<half,access::write> spec [[texture(8)]],texture2d<uint,access::read> windows [[texture(9)]],
 texture3d<half> clouds [[texture(10)]],texture2d<half> ridges [[texture(11)]],
 CampusImages survey [[texture(surveySlot)]],uint2 cell [[thread_position_in_grid]]){
 uint2 k=min(uint2(f.viewRect.xy)-1,cell*2+rayPhase(f));
 float2 uv=(float2(k)+.5f)*f.viewRect.zw;
 float d=depth.sample(pointClamp,uv);
 float4 info=float4(shape.read(k));
 uint2 pane=windows.read(k).rg;
 bool glass=pane.x!=0;
 float z=glass?float(pane.x&65535u)*(1.f/160.f):eyeZ(d,f);
 if(z>96.f||(!glass&&(d<=.0000001f||!reuseRay(int(info.w),z)))){spec.write(half4(0),cell);return;}
 float3 ray=viewRay(uv,f),dir=normalize(ray),n=glass?paneNormal(pane.y,pane.x):normalize(info.xyz);
 float3 p=f.eyeTime.xyz+ray*z;
 float3 face=dot(dir,n)>0?-n:n;
 float3 radiance=reflected(p,face,reflect(dir,face),length(ray)*z,f,bvh,tris,live,posed,maps,signs,A,B,scatter,volume,clouds,ridges,fixtures,survey);
 spec.write(half4(half3(radiance),half(glass?-z:z)),cell);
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

// A planar sheet has a constant quantized optical normal. Require that
// exact normal, and a matching depth to exclude parallel panes further
// down the arcade. The depth tolerance covers quantization at 160/m and
// a subpixel step along an oblique plane. Disoccluded pixels trace afresh.
inline float4 matchPane(uint2 pixel,uint normal,float z,constant Frame& f,
 texture2d<uint,access::read> windows,texture2d<half,access::read> spec){
 int2 phase=int2(rayPhase(f)),base=int2(pixel)-phase;
 int2 start=base>>1,limit=int2(spec.get_width(),spec.get_height())-1;
 int2 last=int2(f.viewRect.xy)-1;
 float4 result=0;
 float2 weights=float2(base&1)*.5f;
 for(int y=0;y<2;y++)for(int x=0;x<2;x++){
  float b=(x?weights.x:1-weights.x)*(y?weights.y:1-weights.y);
  int2 cell=clamp(start+int2(x,y),int2(0),limit);
  uint2 k=uint2(min(last,cell*2+phase));
  uint neighbor=windows.read(k).y;
  float4 sample=float4(spec.read(uint2(cell)));
  float w=(sample.w<0.f&&neighbor==normal)?1.f-smoothstep(.012f+.008f*z,.022f+.029f*z,abs(sample.w+z)):0.f;
  result+=float4(sample.rgb,1.f)*(w*b);
 }
 return float4(result.rgb/max(.0001f,result.a),result.a);
}
