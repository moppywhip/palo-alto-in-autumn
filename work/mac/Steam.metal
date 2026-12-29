// Thin columns of condensing water. Evaluate in metres relative to the
// moving drink, in scene-linear light. Camera motion never selects a
// different billboard or a new noise phase.
inline float plume(float3 p,float4 shape,float now){
 float h=shape.x,base=shape.y,u=p.y/h;
 float phase=shape.z;
 float age=u*1.19f;
 // Bending starts at the liquid surface. A disturbance travels up the
 // column with the hot air and fans out as it encounters a breeze.
 float t=now-age;
 float a=phase+3.81f*t,b=phase*2.937f+5.46f*t;
 float2 drift=float2(.022f+sin(1.434f*t)*.032f,.038f+.021f*cos(t*1.733f))*shape.w;
 float2 curl=float2(sin(a)+.51f*cos(1.78f*b),cos(b)+.4f*sin(2.08f*a));
 float2 delta=p.xz-age*drift-curl*(.126f*h)*u;
 float width=base*(.692f+.19f*sin(b))+.136f*h*u;
 float2 s=delta/width;
 float core=exp2(-1.719f*dot(s,s));
 // A cooler secondary strand peels away from the column, thins
 // and breaks up. These are continuous material coordinates.
 s+=float2(cos(1.533f*a),sin(1.276f*b))*u*3.1f;
 float wisps=exp2(-3.17f*dot(s,s));
 float pulse=noise(float2(phase+t*2.713f+8.6f*p.x,t*1.175f+13.f*p.z));
 float warmth=.42f+1.33f*smoothstep(.103f,.942f,pulse);
 return warmth*(core+.79f*wisps)*smoothstep(0.f,.113f,u)*(1.f-smoothstep(.18f,1.f,u))/width;
}
kernel void mist(constant Frame& f [[buffer(0)]],constant float4* data [[buffer(1)]],
 texture2d<half,access::read_write> hdr [[texture(0)]],
 texture2d<uint,access::read> panes [[texture(1)]],depth2d<float> shadow [[texture(2)]],
 uint2 k [[thread_position_in_grid]]){
 k+=uint2(data[2].xy);
 const float4 source=data[0],shape=data[1];
 float2 uv=(float2(k)+.5f)*f.viewRect.zw;
 float3 un=viewRay(uv,f),dir=normalize(un);
 float3 eye=f.eyeTime.xyz-source.xyz;
 // Intersect the plume cylinder and cut off integration at the first
 // solid surface, even when it's the fingers, rim or edge of a plate.
 float h=shape.x,r=.535f*h+shape.y;
 float len2=max(1e-9f,dot(dir.xz,dir.xz));
 float tc=-dot(eye.xz,dir.xz)/len2;
 float2 foot=eye.xz+tc*dir.xz;
 float side=r*r-dot(foot,foot);
 if(side<=0)return;
 float dr=sqrt(side/len2);
 float invY=1.f/(abs(dir.y)<1e-7f?1e-7f:dir.y);
 float lo=-eye.y*invY,hi=lo+h*invY;
 float start=max(max(tc-dr,min(lo,hi)),.012f);
 float end=min(tc+dr,max(lo,hi));
 if(end<=start)return;
 half4 behind=hdr.read(k);
 end=min(end,abs(float(behind.w))*length(un));
 if(end<=start)return;
 float depth=0,dt=(end-start)/18.f;
 float3 p=eye+dir*(start+.5f*dt);
 for(int i=0;i<18;i++){
  depth+=plume(p,shape,f.eyeTime.w);
  p+=dir*dt;
 }
 float optical=depth*dt*source.w;
 if(optical<.00054f)return;
 float4 clip=f.lightA*float4(source.xyz+float3(0,h*.367f,0),1);
 float visibility=shadow.sample_compare(depthTest,pixelUV(clip),clip.z-.00004f);
 float forward=pow(saturate(dot(dir,f.sun.xyz)),6.f);
 float3 sky=f.sky.xyz*.407f+float3(.224,.199,.151);
 float3 sun=f.day.rgb*visibility*(.327f+.759f*forward);
 float3 mistColor=sky+sun;
 uint glass=panes.read(k).r;
 if(glass&&float(glass&65535u)*(1.f/160.f)*length(un)<start)optical*=.65f;
 // The wider plumes from a dish tend to be viewed from above,
 // against the hot food itself. Keep their edge visible over white china.
 float opacity=1.f-exp2(-mix(.102f,.143f,smoothstep(.016f,.024f,shape.y))*optical);
 hdr.write(half4(half3(mix(float3(behind.rgb),mistColor,opacity)),behind.w),k);
}
