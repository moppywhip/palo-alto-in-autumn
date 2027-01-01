// Screen-space integration for the surveyed overhead lines. Each pair of
// endpoints carries a physical radius and a packed sRGB conductor colour.
struct CableSection {float4 start,end;};
struct CableStrip {
 float4 position [[position]];
 float3 strip [[center_no_perspective]]; // signed distance, radius, station (px)
 float3 span [[flat]]; // projected length and the two dimensions of the pixel
 half3 pigment [[flat]];
};
vertex CableStrip cableVertex(constant Frame& f [[buffer(0)]],
 device const CableSection* records [[buffer(1)]],uint index [[instance_id]],uint v [[vertex_id]]){
 CableSection line=records[index];
 CableStrip o={};
 o.position=float4(0,0,-1,1);
 float3 a=line.start.xyz-f.eyeTime.xyz,b=line.end.xyz-f.eyeTime.xyz;
 float nearZ=f.proj.z+.001f;
 float za=dot(f.forward.xyz,a),zb=dot(f.forward.xyz,b);
 if(max(za,zb)<=nearZ)return o;
 // A cable can extend from behind the viewer to the far end of the
 // platform. Clip in eye space before constructing a pixel-space normal.
 if(za<nearZ)a=mix(a,b,(nearZ-za)/(zb-za));
 else if(zb<nearZ)b=mix(b,a,(nearZ-zb)/(za-zb));
 float4 p=projectEye(a,f),q=projectEye(b,f);
 float2 delta=(q.xy/q.w-p.xy/p.w)*f.viewRect.xy*.5f;
 float extent=length(delta);
 if(extent<.01f)return o;
 float2 along=delta/extent,normal=float2(-along.y,along.x);
 bool last=v>=2u;
 o.position=last?q:p;
 float radius=line.start.w*f.up.w/o.position.w;
 float across=(v&1u?1.f:-1.f)*(radius+.718f);
 float cap=last?.51f:-.51f;
 o.position.xy+=(across*normal+along*cap)*(2.f*o.position.w)*f.viewRect.zw;
 o.strip=float3(across,radius,cap+(last?extent:0.f));
 float2 edge=abs(normal);
 o.span=float3(extent,max(edge.x,edge.y),min(edge.x,edge.y));
 uint paint=uint(line.end.w);
 float3 tint=float3(paint>>16,(paint>>8)&255u,paint&255u)*(1.f/255.f);
 float sun=length(cross(f.sun.xyz,normalize(b-a)));
 o.pigment=half3(tint*tint*(f.sky.rgb*.51f+f.day.rgb*(.132f*sun))+.015f*f.sky.rgb);
 return o;
}

// Integral of a unit square cut by a straight edge. In the slivers at
// either corner the area is quadratic. The central strip is linear.
inline float cableEdge(float d,float a,float b){
 float x=abs(d),corner=.5f*(a+b);
 float w=max(0.f,corner-x);
 float area=x<.5f*(a-b)?.5f-x/a:w*w/max(2.f*a*b,.000001f);
 return d<0.f?area:1.f-area;
}
struct CablePixel {
 half4 radiance [[color(0)]];
 half2 flow [[color(1)]];
};
fragment CablePixel cableFinish(CableStrip in [[stage_in]],constant Frame& f [[buffer(0)]],
 half4 scene [[color(0)]],half2 motion [[color(1)]],texture2d<uint,access::read> windows [[texture(0)]]){
 const float a=in.span.y,b=in.span.z;
 float d=abs(in.strip.x),r=in.strip.y;
 float cover=cableEdge(r-d,a,b)-cableEdge(-r-d,a,b);
 // Fade only the fractional pixel at a joint. Joined spans of the
 // same colour otherwise draw a dark dot at every dropper.
 cover*=saturate(min(in.strip.z,in.span.x-in.strip.z)+.55f);
 float2 uv=in.position.xy*f.viewRect.zw;
 float3 un=viewRay(uv,f);
 float z=eyeZ(in.position.z,f),distance=z*length(un);
 cover*=1.f-smoothstep(146.f,210.f,distance);
 if(cover<=.001f)discard_fragment();
 uint2 pane=windows.read(uint2(in.position.xy)).rg;
 if(pane.x&&float(pane.x&65535u)/160.f<z){
  float through=abs(dot(paneNormal(pane.y,pane.x),normalize(un)));
  cover*=.73f*smoothstep(.02f,.49f,through);
 }
 float3 light=atmosphere(float3(in.pigment),normalize(un),distance,f);
 CablePixel out={scene,motion};
 out.radiance.rgb=half3(mix(float3(scene.rgb),light,cover));
 // Let thin edges share the depth of their background. The middle of
 // a nearby conductor has its own parallax on a moving train.
 if(cover>.5f){
  float4 past=projectPast(un*z+(f.eyeTime.xyz-f.pastEye.xyz),f);
  out.radiance.a=half(z);
  out.flow=half2(past.w>.001f?pixelUV(past)-uv+f.texels.zw:float2(2));
 }
 return out;
}
