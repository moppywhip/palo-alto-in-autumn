#include <metal_stdlib>
#include <metal_raytracing>
using namespace metal;
// CPU and shader structs are concatenated at startup.
//
// Pass 1 stores color, occlusion, surface type and full precision normals.
// Lighting runs once per visible pixel even deep inside a canopy.
struct Vertex {
 packed_float3 p;
 packed_float2 uv;
 uchar4 color;
 char4 info; // signed normal xyz, unsigned material in byte four
};
enum MotionSource : ushort {ordinaryPose,looseLeaf,railPose};
struct Draw {
 float4 position [[position]];
 float3 fromEye;
 half2 drift;
 half travelZ;
 half3 norm;
 half4 color;
 float2 uv;
 ushort mat [[flat]];
 ushort detail [[flat]];
 half fade [[flat]];
};
struct Cast {
 float4 position [[position]];
 float2 uv;
 int mat [[flat]];
 half fade [[flat]];
 float phase [[flat]];
};
struct GPixel {
 half4 dye [[color(0)]];
 half4 shape [[color(1)]];
 half2 motion [[color(2)]];
};
struct Pane {uint2 layer [[color(3)]];};
constant float pi=3.14159265358979f;
constexpr sampler tile(filter::linear,mip_filter::linear,address::repeat,max_anisotropy(4));
constexpr sampler card(filter::linear,mip_filter::linear,address::clamp_to_edge,max_anisotropy(4));
constexpr sampler linearClamp(filter::linear,address::clamp_to_edge);
constexpr sampler pointClamp(filter::nearest,address::clamp_to_edge);
constexpr sampler depthTest(filter::linear,address::clamp_to_edge,compare_func::less_equal);
inline float sqr(float v){return v*v;}
inline float3 sqr(float3 v){return v*v;}
inline float3 toLinear(float3 rgb){return sqr(rgb)*(.793+.207*rgb);}
inline float luma(float3 v){return dot(v,float3(.2126,.7152,.0722));}
// Paired with mac/letterpress.mjs. Direct rays, reflections and
// diffuse bounces must all see the same part of the same page.
inline uint pageIndex(float2 st){return uint(floor(st.x*.5f+.25f));}
inline float2 pageUV(float2 st){return st-float2(pageIndex(st)*2u,0);}
inline float2 imageUV(float2 st){return float2(st.x,1-st.y);}
// Multiply camera-relative coordinates by the linear part of the
// projection. Adding the near-plane term last avoids cancellation when
// the camera is over a kilometre from the world origin.
inline float4 projectEye(float3 v,constant Frame& f){
 float4 clip=f.clip*float4(v,0.f);
 clip.z+=f.proj.y;return clip;
}
inline float4 projectPast(float3 v,constant Frame& f){
 float4 clip=f.previous*float4(v,0.f);
 clip.z+=f.proj.y;return clip;
}
inline float2 pixelUV(float4 clip){return clip.xy/clip.w*float2(.5,-.5)+.5;}
inline float3 unpremul(half4 c){return float3(c.rgb)/max(.02f,float(c.a));}
inline float hash(float2 v){
 float3 t=fract(v.xyx*.1031f);
 t+=dot(t,t.yzx+33.33f);
 return fract((t.x+t.y)*t.z);
}
constant float2 ditherAxis=float2(.06711056f,.00583715f);
inline float dither(float2 v){return fract(52.982f*fract(dot(v,ditherAxis)));}
// Fine shoots and their matching sprays occupy opposite sides of the
// same coverage threshold. The skeleton (rank zero) is always solid.
inline half shootCoverage(int rank,float progress,float span){
 if(!rank)return 1.h;
 half a=half(smoothstep(0.f,span,progress+1.f-float(abs(rank))));
 if(rank>0)return a;
 return a>0.h?-a:1.h;
}
inline bool absent(half fade,float threshold){
 return fade<0.h?threshold< -float(fade):threshold>=float(fade);
}
float noise(float2 p){
 float2 x=floor(p),f=fract(p);f=f*f*(3-2*f);
 return mix(mix(hash(x),hash(x+float2(1,0)),f.x),mix(hash(x+float2(0,1)),hash(x+1),f.x),f.y);
}
#include "Foliage.metal"
inline bool leaf(int m){return (m>=25&&m<=32)||blade(m)||m==126;}
inline bool mask(int m){return (m>=25&&m<=35)||m==47;}
inline bool beaconIcon(int m){return m==200||m==201||m==205||m==206;}
inline bool beaconOn(int m,constant Frame& f){return (f.crossingLamps&(1u<<uint(m-197)))!=0;}
inline bool label(int m){return m==21||m==22||m==45||m==81||(m>=69&&m<=72)||beaconIcon(m);}
inline bool window(int m){return m==23||m==41;}
inline bool reflectant(int m){return m==16||m==19||m==168||m==60||m==61||window(m)||m==48||m==58||m==59||m==79||m==92||m==94||m==95||m==96||m==97||m==128||m==162||m==163||m==164||m==166||m==167||m==173||m==178||m==179||m==182;}
inline float2 turn(float2 v,float2 a){return float2(v.x*a.x+v.y*a.y,v.y*a.x-v.x*a.y);}

// Three rows per bone. The same pose is used in both passes, so that
// each moving foot and wheel also casts its own moving shadow.
inline void pose(thread float3& p,thread float3& n,float2 bind,device const float4* joints,int first){
 int k=first+3*int(bind.x);
 float4 X=joints[k],Y=joints[k+1],Z=joints[k+2];
 float weight=fract(bind.y);
 if(weight>.0001f){
  int u=first+3*int(bind.y);
  X=mix(X,joints[u],weight);Y=mix(Y,joints[u+1],weight);Z=mix(Z,joints[u+2],weight);
 }
 float4 v=float4(p,1);
 p=float3(dot(v,X),dot(v,Y),dot(v,Z));
 n=float3(dot(n,X.xyz),dot(n,Y.xyz),dot(n,Z.xyz));
}
// Lettering pages are spaced two UV units apart. A perfectly valid
// accessibility decal on sheet 27 used to spin about a fictitious axle.
inline bool wheelUV(float2 uv,int m){return !label(m)&&uv.x>42.f;}
// Local forward is +X. Keep accumulated tread angle through a stop and
// turn the front wheels about their knuckles in both depth and colour.
inline void carPose(thread float3& p,thread float3& n,float2 uv,int m,device const Instance& ob){
 if(uv.x< -10.f&&ob.flex.y==0.f){p=0;return;}
 // The two shuttle doors clear their seals before sliding apart.
 if((uv.x==-82.f||uv.x==-83.f)&&ob.flex.y>1.f){
  float open=saturate(ob.last.y-1.f);
  p.z+=.083f*smoothstep(0.f,.31f,open);
  p.x+=(uv.x==-82.f?-.445f:.445f)*smoothstep(.146f,1.f,open);
 }
 if(wheelUV(uv,m)){
  float2 center=float2(uv.x-64.f,uv.y);
  float spin=ob.last.w/max(.21f,uv.y);
  float2 pivot=float2(cos(spin),sin(spin));
  p.xy=center+turn(p.xy-center,pivot);n.xy=turn(n.xy,pivot);
  if(center.x>0.f){
   float side=sign(p.z);
   float steer=ob.flex.x*(1.f+side*ob.flex.x*.268f);
   float2 swivel=float2(cos(steer),-sin(steer));
   float2 hub=float2(center.x,side*ob.flex.y);
   p.xz=hub+turn(p.xz-hub,swivel);n.xz=turn(n.xz,swivel);
  }
 }else if(m!=62){
  float2 lean=ob.flex.y==0.f?float2(0):ob.flex.zw;
  p.y+=dot(lean,p.xz);
  p.xz-=(p.y-.63f)*lean;
  n.y+=dot(lean,n.xz);n.xz-=n.y*lean;
 }
}
// Turn low limbs away from glass while leaving sky-facing boughs free
// above the parapet. The bend starts with zero slope, approaches the
// measured wall clearance smoothly, and never cuts off a branch or leaf.
inline float2 clearEaves(float2 offset,float y,float4 wall){
 if(wall.w<=0.f)return offset;
 float up=max(0.f,y-wall.w);
 float span=min(1.429f,.437f*wall.z);
 float flex=max(0.f,dot(offset,wall.xy)-wall.z+span-.71f*up*up);
 return offset-wall.xy*(flex*flex/(flex+span));
}
// The two collectors point toward opposite ends of a consist. Rotate
// tagged roof parts before pitching the car, also in shadows and rays.
inline void trainRoof(thread float3& p,thread float3& n,thread Vertex& a,device const Instance& ob){
 if(a.uv.x> -96.f)return;
 a.uv=packed_float2(-128.f-a.uv.x,a.uv.y);
 if(ob.flex.y<0.f){p.xz=-p.xz;n.xz=-n.xz;}
}
inline void slidingSteps(thread float3& p,float at,float side,float opening){
 if(abs(abs(p.x)-at)<.809f&&side*p.z>1.39f){
  if(abs(p.z)>1.53f&&p.y>.551f&&p.y<2.681f)
   p.x+=sign(p.x-sign(p.x)*at)*.757f*opening;
  // The lower tread projects from beneath the fixed threshold before
  // the doors fully part. It stays within the platform lip at 1.81 m.
  else if(p.y>.294f&&p.y<.388f)
   p.z+=sign(p.z)*.14f*smoothstep(.014f,.778f,opening);
 }
}
inline void model(thread float3& p,thread float3& n,thread float4& c,int m,device const Instance& s,constant Frame& f){
 if(s.spin.w<.5f)return;
 if(s.spin.w==2.f||s.spin.w==4.f){
  // The cross slope of the road acts on both axles. Moving cars
  // carry it in wallA.x, separate from suspension roll in carPose.
  if(s.spin.w==2.f){
   float bank=s.flex.y==0.f?s.flex.w:s.wallA.x;
   p.yz=float2(p.y+p.z*bank,p.z-p.y*bank);
   n.yz=float2(n.y+n.z*bank,n.z-n.y*bank);
  }
  float pitch=s.last.x;
  p.xy=float2(p.x-p.y*pitch,p.y+p.x*pitch);
  n.xy=float2(n.x-n.y*pitch,n.y+n.x*pitch);
  if(m==60||m==61){
   if(s.flex.y==0.f)c.rgb*=m==60?.574f:.847f;
   else if(m==61&&s.last.y>.5f)c.rgb*=float3(1.61,1.24,1.16);
   else if(m==60)c.rgb*=1.28f;
  }
 }
 if(s.spin.w==4.f)slidingSteps(p,s.flex.w,s.last.w,s.last.y);
 if(s.spin.w==3.f){
  c.rgb*=s.pigment.rgb;
  float2 a=float2(cos(s.last.x),sin(s.last.x)),b=float2(cos(s.last.y),sin(s.last.y));
  p.xy=turn(p.xy,a);n.xy=turn(n.xy,a);
  p.zy=turn(p.zy,b);n.zy=turn(n.zy,b);
 }
 float y=p.y;
 p.xz=turn(p.xz,s.spin.xy)*s.center.w;
 n.xz=turn(n.xz,s.spin.xy);
 p.y*=s.spin.z;
 if(s.spin.w==1.f){
  // First three circular harmonics of the surveyed horizontal outline.
  // Bearings are geographic, independent of the object's seed rotation.
  float2 a=p.xz*rsqrt(max(.00001f,dot(p.xz,p.xz)));
  float2 b=float2(a.x*a.x-a.y*a.y,2.f*a.x*a.y);
  float2 h=float2(a.x*b.x-a.y*b.y,a.y*b.x+a.x*b.y);
  float radius=mix(abs(s.last.z),1.f+dot(s.flex,float4(b,h)),smoothstep(1.68f,4.469f,y));
  p.xz=p.xz*radius+s.last.xy*smoothstep(2.18f,8.34f,y);
  // Preserve a monotone crown on short garden trees. With a fixed
  // clearance, a 4 m sapling folds its upper branches into its skirt.
  float trim=min(4.04f*max(-.644f,1.f-s.spin.z),3.48f*s.spin.z-.239f);
  p.y+=s.last.z<0.f?pathCrownLift(y,s.spin.z):trim*smoothstep(.16f,3.8f,y)*(1.f-smoothstep(4.f,13.74f,y));
  if(s.wallA.w>0.f){
   p.xz=clearEaves(p.xz,p.y+s.center.y,s.wallA);
   if(s.wallB.w>0.f){
    // At an acute corner continue along the wall, never back into the
    // other face. The tangent removes no part of the second clearance.
    float2 A=s.wallA.xy,B=s.wallB.xy;
    float up=max(0.f,p.y+s.center.y-s.wallA.w);
    float limit=s.wallA.z+.71f*up*up;
    float before=dot(p.xz,A);
    float2 bent=clearEaves(p.xz,p.y+s.center.y,s.wallB);
    float past=max(0.f,dot(bent,A)-(.84f*limit+.16f*before));
    float d=dot(A,B);
    p.xz=bent-(A-d*B)*(past/max(.00001f,1.f-d*d));
   }
  }
  n.y*=clamp(radius*s.center.w/s.spin.z,.47f,1.961f);
  if(leaf(m))c.rgb*=s.pigment.rgb;
 }else if(s.spin.w==6.f){
  if(m==18||m==1){
   if(s.last.w<.5f)p=0;
   if(m==18)c.rgb*=s.flex.rgb;
  }else if(leaf(m))c.rgb*=s.pigment.rgb;
  n.y*=s.center.w/s.spin.z;
 }else{
  if(m==58||m==75)c.rgb*=s.pigment.rgb;
 }
 p+=s.center.xyz;
}
inline void rustle(thread float3& p,float2 uv,int m,constant Frame& f){
 if(m>=25&&m<=32){
  float t=f.breeze.x*.85f;
  float phase=dot(p.xz,float2(.52,.32))+p.y*.54f;
  float off=sin(t+phase)*.115f+sin(2.31f*t+phase*2.2f)*.055f+sin(t*4.1f+phase*4.f)*.024f;
  float str=clamp(p.y*.066f,.12f,1.f)*(.54f+.46f*uv.y);
  if(m==32)str=.108f*uv.y*uv.y;
  p.xz+=float2(off,off*.36f)*str;
  p.y+=.034f*cos(phase*3.f+t*2.67f)*str;
 }
 if(m==126){
  float angle=dot(p.xz,float2(.443,.912))+f.breeze.x*1.76f;
  float flutter=sin(angle)*.025f+.008f*sin(angle*2.9f+uv.x*.193f);
  p.xz+=flutter*float2(.944,.473)*uv.y*uv.y;
 }
 if(m==15&&uv.x>=255.99f&&uv.x<259.f){
  float x=uv.x-256.f,t=f.breeze.x;
  float phase=5.1f*x-4.38f*t+uv.y*.514f;
  float gust=sin(phase)+.28f*sin(phase*2.83f+.182f*uv.y);
  p.xz+=x*float2(-.968f,.222f)*(gust*.069f+.064f*sin(t*1.846f));
  p.y+=.026f*x*sin(2.f*x-2.84f*t);
 }
 if(m==49){
  float t=f.eyeTime.w;
  if(uv.x>=32.f){
   // Each drop follows the parabola y = v*t - g*t*t/2.
   float h=uv.x-32.f;
   float u=fract(t*rsqrt(.8154944f*h)+floor(uv.y)/64.f);
   float a=fract(uv.y)*6.283185f;
   p.xz+=float2(cos(a),sin(a))*u*(.133f+.508f*h);
   p.y+=4.f*h*u*(1.f-u)-.065f*u;
  }else{
   p.x+=.011f*sin(p.y*19.f+t*8.f);
   p.y+=.042f*sin(p.x*8.f+t*7.5f);
   p.z+=.013f*sin(p.x*8.f+t*6.1f);
  }
 }
}
// Windows at the old Fine Arts theatre. Head, eyes and ears share a
// single yaw pivot. Local eye and ear displacements precede the rotation.
// Both vertex passes use this same clock and the walker's position.
inline bool kittenVertex(float2 uv,int m){
 return uv.y<=-8388608.f&&(m==0||m==18);
}
inline void kittenMotion(thread float3& p,thread float3& n,float2 uv,float4 walker){
 uint u=uint(uv.x),v=uint(-uv.y),part=v&7u;
 float id=float((v>>3)&31u);
 bool sleep=(u&8388608u)!=0u,tail=part==4u;
 float2 r=(float2(u&2047u,(u>>11)&2047u)-1024.f)*(tail?1.f/1024.f:1.f/4096.f);
 float t=walker.w+5.6713f*id,angle=0.f;
 if(tail){
  // Steady base, slow sweep, a little wave travelling down to the tip.
  float along=float((v>>8)&32767u)/32767.f;
  float ease=.28f+.72f*smoothstep(-.33f,.72f,cos(.622f*t));
  angle=(sleep?.029f:.161f)*along*ease*sin(2.223f*t-1.637f*along);
 }else{
  float yaw=float(((u>>16)&64u)|((v>>17)&63u))*.0490873852f;
  float2 nose=float2(cos(yaw),sin(yaw));
  float offset=(float((v>>8)&511u)-256.f)/2048.f;
  float phase=.526f*t+.31f*sin(.71f*t);
  if(!sleep){
   // Settle between glances. Only track a passer-by in front, tapering
   // off the response at the pane and at the far side of the sidewalk.
   float2 delta=walker.xz-(p.xz-r);
   float dist=length(delta);
   float2 to=delta/max(.16f,dist);
   float attention=(1.f-smoothstep(1.5f,4.9f,dist))*smoothstep(.08f,.64f,dot(to,nose));
   float glance=sin(phase)*smoothstep(-.47f,.58f,cos(t*.844f));
   angle=.114f*glance+.242f*attention*dot(to,float2(nose.y,-nose.x));
   if(part==2u||part==3u){
    // A short close, then a slower opening. Catchlights move with iris.
    float beat=fract(t*(.176f+.017f*sin(id*1.73f)));
    float close=smoothstep(.17f,.186f,beat)*(1.f-smoothstep(.199f,.232f,beat));
    p.y-=.969f*close*offset;
   }
  }
  if(part>=5u){
   float beat=fract(.113f*t+.147f*float(part));
   float twitch=smoothstep(.50f,.522f,beat)*(1.f-smoothstep(.522f,.569f,beat));
   float2 lean=nose*((sleep?.092f:.194f)*twitch);
   r+=lean*max(0.f,offset);
   n=normalize(float3(n.x,n.y-dot(n.xz,lean),n.z));
   p.xz+=lean*max(0.f,offset);
  }
  p.y+=(sleep?.0017f:.0011f)*sin(2.194f*t);
 }
 float2 basis=float2(cos(angle),sin(angle));
 p.xz+=turn(r,basis)-r;
 n.xz=turn(n.xz,basis);
}
// Doors are rigid groups, authored relative to a vertical hinge. Both the
// glass and handle vertices rotate, even when emitted in different passes.
inline bool hinged(float2 uv){return uv.y>2048.f&&abs(uv.x)>2048.f;}
inline void swing(thread float3& p,thread float3& n,float2 uv,float4 eyeTime){
 // Both panes share the sensor, with opposite signs on the track.
 if(uv.y>10240.f){
  SlidingRail r=slidingRail(uv.y);
  float2 rail=float2(r.x,r.z);
  float2 d=abs(uv)-r.tag-eyeTime.xz;
  p.xz+=sign(uv.x)*slidingReach(length(d+rail*dot(rail,d)*.317f))*rail;
  return;
 }
 // The high second range encodes the fan motors in Local Union.
 bool fan=uv.y>6144.f;
 float2 hinge=abs(uv)-(fan?8192.f:4096.f);
 float angle=fan?eyeTime.w*3.14f+hinge.y:sign(uv.x)*(1.f-smoothstep(2.775f,5.024f,distance(eyeTime.xz,hinge)))*1.559f;
 float2 basis=float2(cos(angle),sin(angle));
 p.xz=hinge+turn(p.xz-hinge,basis);n.xz=turn(n.xz,basis);
}
inline half2 hingeMotion(float3 p,Vertex a,constant Frame& f){
 if(f.shake.w<=.00001f)return 0;
 float3 then=a.p,oldN=0;
 swing(then,oldN,a.uv,f.pastWalker);
 float4 now=projectPast(p-f.pastEye.xyz,f),before=projectPast(then-f.pastEye.xyz,f);
 if(now.w>.005f&&before.w>.005f)return half2(pixelUV(before)-pixelUV(now));
 return 0;
}
// Route panels on the cars share one atlas strip. Each instance gets
// the row of its own train, even as opposing services pass each other.
inline float2 onboardDisplay(float2 uv,int m,device const Instance& ob){
 if(ob.spin.w==4.f){
  if(m==22&&uv.y< -4.5f)uv.y+=6.f-ob.flex.x*(242.f/4096.f);
  // Fixed car numbers run north to south. In southbound service the
  // intermediate cars face the other way, so reverse the WC arrows.
  if(m==21&&uv.y< -8.5f)uv.y+=10.f-(ob.flex.z<7.f?240.f/4096.f:0.f);
  else if(m==21&&uv.y< -6.5f)uv.y+=8.f-ob.flex.z*(84.f/4096.f);
 }
 return uv;
}
// California Avenue's amber displays share the timetable in train.js.
// Each atlas cell spans 110 printed pixels including its own ink margin.
// Test the same row for reflections, including cutout letter shapes.
inline float2 trainBoard(float2 uv,int m,constant Frame& f){
 if(m!=22||uv.y>=-1.f)return uv;
 bool south=uv.y> -2.5f;
 float t=f.eyeTime.w+f.railOffset-(south?170.47652f:123.52348f);
 t-=207.f*floor((t+188.f)/207.f);
 // Minute estimates count to arrival, 7.5 seconds before mid-dwell.
 // Boarding stops when the closing warning begins.
 float row=t< -157.5f?0.f:t< -97.5f?1.f:t< -37.5f?2.f:t< -20.f?3.f:
           t< -5.47f?4.f:t<4.36f?5.f:t<7.5f?6.f:7.f;
 uv.y+=(south?2.f:4.f)-row*(110.f/4096.f);
 return uv;
}
// Only the Palo Alto Avenue gates fold at the elbow. At Churchill the
// two road arms and the four footway arms rise in one piece. The direct
// and shadow passes share the phases stored in caltrainChurchill.js.
inline void crossingArm(thread float3& p,thread float3& n,thread float4& col,float2 uv,int m,float time){
 if(uv.y< -4216.f){
  // The upper heads at California Avenue turn to stop as the first
  // axle passes. Southbound includes the station dwell before release.
  bool south=uv.x>0.f;
  float elapsed=time-(south?138.916207f:145.520365f);
  elapsed-=207.f*floor(elapsed/207.f);
  float release=south?60.f:31.f;
  float lamp=elapsed<release?1.f:(elapsed<release+19.f?2.f:3.f);
  col.rgb=abs(uv.x)==lamp?col.rgb*1.58f:float3(.011f,.012f,.013f);
  return;
 }
 bool churchill=p.z>1300.f;
 float2 offset=churchill?float2(time-94.02319f,time-199.97681f):float2(time-127.f,time-167.f);
 float2 next=offset-207.f*floor((offset+24.f)/207.f);
 float t=min(next.x,next.y);
 bool tip=uv.y< -4104.f;
 if(m==20){
  float phase=fract(time*1.13f);
  bool show=uv.y< -4152.f?(phase<.5f)==(uv.x<0.f):(phase<.5f)==tip;
  col.rgb*=t<10.67f&&show?2.14f:.081f;
 }
 if(uv.y< -4152.f)return;
 float angle=1.474f*(1.f-smoothstep(-18.f,-12.31f,t)+smoothstep(6.62f,10.61f,t));
 float d=sign(uv.x),c=cos(angle),s=d*sin(angle);
 if(tip&&!churchill){
  p.yz+=4.032f*float2(d*s,d*(c-1.f));
 }else{
  float2 pivot=float2(1.364f,churchill?abs(uv.x):-abs(uv.x)),rot=float2(c,s);
  p.yz=pivot+turn(p.yz-pivot,rot);
  n.yz=turn(n.yz,rot);
 }
}
// The same pose functions drive the surface pass and the reflected image.
// Expand the moving LOD's indices once, sharing this stream with the ray
// builder and each lighting pass. No CPU skinning or position readback.
kernel void movingTriangles(device const Vertex* mesh [[buffer(0)]],
 device const uint* indices [[buffer(1)]],device const float4* joints [[buffer(2)]],
 device const Instance& actor [[buffer(3)]],constant Frame& f [[buffer(4)]],
 device Vertex* dst [[buffer(5)]],uint k [[thread_position_in_grid]]){
 Vertex a=mesh[indices[k]];int m=uchar(a.info.w);
 float3 p=a.p,n=float3(a.info.xyz)/126.f;
 float4 c=float4(a.color)/float4(255,255,255,222);
 if(actor.spin.w==2.f)carPose(p,n,a.uv,m,actor);
 if(actor.spin.w==5.f)pose(p,n,a.uv,joints,int(actor.last.w));
 if(actor.spin.w==4.f){
  trainRoof(p,n,a,actor);
  a.uv=packed_float2(onboardDisplay(a.uv,m,actor));
 }
 model(p,n,c,m,actor,f);
 a.p=packed_float3(p);
 a.info.xyz=char3(round(clamp(n,-1.f,1.f)*126.f));
 a.color.rgb=uchar3(round(saturate(c.rgb)*255.f));
 dst[k]=a;
}
// The pupil and iris never leave the aperture. Keep coordinates in
// millimetres along the eyes, with the same pivot as the lid bone.
#include "Portrait.metal"
// The small campus leaf patches recycle only beyond the end of this
// taper. Shrink all nine vertices about their common midrib without
// cutting pixels in and out across frames. Use the same rule for sun.
inline void settleBlade(thread float3& p,device const Vertex* v,uint k,
                        device const Instance& ob,constant Frame& f){
 if(ob.last.w>=0.f)return;
 float3 centre=v[(k/9u)*9u+4u].p;
 p=mix(p,centre,smoothstep(9.42f,13.45f,length(centre-f.eyeTime.xyz)));
}
vertex Draw surface(device const Vertex* v [[buffer(0)]],constant Frame& f [[buffer(1)]],device const Instance* objects [[buffer(2)]],device const float4* joints [[buffer(4)]],device const LeafPose* loose [[buffer(5)]],device const uint* links [[buffer(6)]],device const char* ranks [[buffer(7)]],uint k [[vertex_id]],uint idx [[instance_id]]){
 Vertex a=v[k];int m=uchar(a.info.w);
 float3 p=a.p,n=float3(a.info.xyz)/126.f;float4 c=float4(a.color)/float4(255,255,255,222);
 device const Instance& ob=objects[idx];
 if(ob.spin.w==2.f)carPose(p,n,a.uv,m,ob);
 if(ob.spin.w==5.f)pose(p,n,a.uv,joints,int(ob.last.w));
 if(ob.spin.w==4.f)trainRoof(p,n,a,ob);
 float3 local=p;
 model(p,n,c,m,ob,f);
 if(a.uv.y< -4090.f&&(m==17||m==20))crossingArm(p,n,c,a.uv,m,f.eyeTime.w+f.railOffset);
 if(a.uv.y==12288.f)pose(p,n,float2(a.uv.x-12288.f,0),joints,0);
 else if(hinged(a.uv))swing(p,n,a.uv,f.walker);
 else if(kittenVertex(a.uv,m))kittenMotion(p,n,a.uv,f.walker);
 if(m==149){
  float t=f.eyeTime.w*6.43f+a.uv.x;
  float h=a.uv.y;
  float sway=sin(t+.61f*sin(1.371f*t))+.35f*cos(2.117f*t-2.43f*h);
  p.xz+=h*h*float2(.0027f*sway,.00156f*sin(.77f*t+.39f*sway));
  p.y+=h*.00175f*sin(1.74f*t+.43f*cos(t*.481f));
 }
 if(ob.spin.w!=6.f&&ob.spin.w!=1.f)rustle(p,a.uv,m,f);
 float3 flutter=0;
 if(blade(m)&&a.uv.y<0.f&&ob.spin.w==0.f){
  settleBlade(p,v,k,ob,f);
  flutter=sweepBlade(a,p,n,ob,loose,links);
 }
 if(ob.spin.w==1.f){
  float3 rest=p;
  float flex=flexibility(p-ob.center.xyz);
  p+=canopyShift(p,a.uv,m,f.breeze.x,flex);
  if(f.shake.w>0.f)flutter=p-(rest+canopyShift(rest,a.uv,m,f.breeze.y,flex));
 }
 if(ob.spin.w==6.f){
  float3 rest=p;
  float sway=smoothstep(.04f,.82f,a.p.y)*.475f;
  int surface=blade(m)?m:125;
  p+=canopyShift(rest,a.uv,surface,f.breeze.x,sway);
  if(f.shake.w>0.f)flutter=p-(rest+canopyShift(rest,a.uv,surface,f.breeze.y,sway));
 }
 Draw o;o.fromEye=p-f.eyeTime.xyz;o.position=projectEye(o.fromEye,f);
 const bool hasPriorPose=ob.spin.w==5.f&&ob.last.x>0.5f;
 o.fade=ob.spin.w==5.f&&abs(ob.last.x)>.5f?half(ob.last.y):1.h;
 if(ob.spin.w==1.f||ob.spin.w==2.f||ob.spin.w==4.f||ob.spin.w==6.f)o.fade=half(ob.pigment.w);
 if(ob.spin.w==1.f&&ob.last.w>0.f)o.fade=shootCoverage(int(ranks[k]),ob.last.w,f.breeze.z);
 o.detail=ob.spin.w==3.f?looseLeaf:ordinaryPose;
 o.travelZ=0.h;
 // Only a blade about to cross the actual near plane loses coverage.
 // Keep the curl, its shadow and its velocity at full physical scale.
 if(o.detail==looseLeaf)o.fade=half(smoothstep(.184f,.405f,length(ob.center.xyz-f.eyeTime.xyz)));
 o.drift=half2(0);
 if((ob.spin.w==1.f||ob.spin.w==6.f||(ob.spin.w==0.f&&ob.last.x>0.f&&blade(m)))&&f.shake.w>0.f){
  // Reproject the previous vertex with w=1. Only the displacement is
  // a direction, so it enters the matrix with w=0.
  float4 now=projectPast(p-f.pastEye.xyz,f),before=now-f.previous*float4(flutter,0);
  if(now.w>.005f&&before.w>.005f)o.drift=half2(pixelUV(before)-pixelUV(now));
 }
 if(ob.spin.w==0.f&&hinged(a.uv)&&a.uv.y!=12288.f){
  // The sensor follows the walker. The camera can be several metres
  // behind. Reconstruct the actual old rotation for the whole doorway.
  o.drift=hingeMotion(p,a,f);
  if(m==21||m==22){
   // src/doors.js stores the artwork coordinates in the pigment bytes.
   uint pack=as_type<uint>(a.color);
   a.uv=float2((pack>>26u)*2u,0u)+float2(pack&8191u,(pack>>13u)&8191u)/8192.f;
   c=1.f;
  }
 }
 if(kittenVertex(a.uv,m)){
  if(f.shake.w>.00001f){
   float3 then=a.p,oldN=n;
   kittenMotion(then,oldN,a.uv,f.pastWalker);
   float4 now=projectPast(p-f.pastEye.xyz,f),before=projectPast(then-f.pastEye.xyz,f);
   if(now.w>.005f&&before.w>.005f)o.drift=half2(pixelUV(before)-pixelUV(now));
  }
  a.uv=float2(0);
 }
 if(hasPriorPose&&f.shake.w>.00001f){
  // Reproject the deformed mesh from the previous rendered pose. A single
  // root velocity leaves trails around moving shoes, fingers and spokes.
  float3 then=a.p,oldN=0;
  pose(then,oldN,a.uv,joints,int(ob.last.w)+60);
  then.xz=turn(then.xz,float2(cos(ob.flex.w),-sin(ob.flex.w)));
  then=then*ob.center.w+ob.flex.xyz;
  float4 now=projectPast(p-f.pastEye.xyz,f),before=projectPast(then-f.pastEye.xyz,f);
  if(now.w>.005f&&before.w>.005f)o.drift=half2(pixelUV(before)-pixelUV(now));
 }else if(ob.spin.w==8.f&&ob.last.x>.5f&&f.shake.w>.00001f){
  // The server approaches the near edge of the table. Stabilize each
  // ingredient against its own previous position during that movement.
  float3 then=a.p;
  then.xz=turn(then.xz,float2(cos(ob.flex.w),-sin(ob.flex.w)));
  float4 now=projectPast(p-f.pastEye.xyz,f),before=projectPast(then+ob.flex.xyz-f.pastEye.xyz,f);
  if(now.w>.005f&&before.w>.005f)o.drift=half2(pixelUV(before)-pixelUV(now));
 }else if(ob.spin.w==7.f&&f.shake.w>.00001f){
  // Elevator car, sliding leaves and indicator translate independently.
  float3 then=a.p;
  then.xz=turn(then.xz,float2(cos(ob.flex.w),-sin(ob.flex.w)));
  then+=ob.flex.xyz;
  float4 now=projectPast(p-f.pastEye.xyz,f),before=projectPast(then-f.pastEye.xyz,f);
  if(now.w>.005f&&before.w>.005f)o.drift=half2(pixelUV(before)-pixelUV(now));
 }else if(ob.spin.w==3.f&&f.shake.w>.00001f){
  // The leaf may be near the lens, with its midrib moving quite
  // differently from the tips. Transform each vertex through its old
  // pose, including the size change just before landing.
  uint pack=uint(ob.last.z);
  float2 angles=float2(pack&4095u,pack>>12)*(4.f/4095.f)-2.f;
  float3 then=a.p;
  then.xy=turn(then.xy,float2(cos(angles.x),sin(angles.x)));
  then.zy=turn(then.zy,float2(cos(angles.y),sin(angles.y)));
  then.xz=turn(then.xz,float2(cos(ob.flex.w),-sin(ob.flex.w)));
  then=then*ob.last.w+ob.flex.xyz;
  float4 now=projectPast(p-f.pastEye.xyz,f),before=projectPast(then-f.pastEye.xyz,f);
  if(now.w>.005f&&before.w>.005f)o.drift=half2(pixelUV(before)-pixelUV(now));
 }else if(ob.spin.w==4.f){
  if(ob.wallA.w>0.f){
   // Rebuild the previous coach pose, including both leaves of each
   // doorway and the retractable step. Interpolate a world distance.
   // Projecting at vertices first bends the motion on large panels.
   float3 then=local;
   then.xy=float2(local.x-local.y*ob.wallB.z,local.y+local.x*ob.wallB.z);
   slidingSteps(then,ob.flex.w,ob.last.w,ob.wallB.w);
   then.xz=turn(then.xz,ob.wallB.xy);
   float3 travel=p-(then+ob.wallA.xyz);
   o.drift=half2(travel.xy);
   o.travelZ=half(travel.z);
   o.detail=railPose;
  }
 }else if(ob.spin.w>=2.f&&ob.spin.w<=5.f&&f.shake.w>.00001f){
  float pitch=ob.spin.w==2.f?ob.last.x:0.f;
  float3 travel=float3(ob.spin.x,pitch,-ob.spin.y)*ob.last.z*f.shake.w;
  if(ob.spin.w==2.f&&wheelUV(a.uv,m)&&abs(ob.last.z)>.001f){
   float2 center=float2(a.uv.x-64.f,a.uv.y);
   float2 v=a.p.xy-center;
   float2 angle=(ob.last.w-ob.last.z*float2(0,f.shake.w))/max(.21f,a.uv.y);
   float2 wheel=turn(v,float2(cos(angle.x),sin(angle.x)))-turn(v,float2(cos(angle.y),sin(angle.y)));
   travel+=float3(ob.spin.x*wheel.x,wheel.y,-ob.spin.y*wheel.x);
  }
  float4 now=projectPast(p-f.pastEye.xyz,f),before=now-f.previous*float4(travel,0);
  if(now.w>.005f&&before.w>.005f)o.drift=half2(pixelUV(before)-pixelUV(now));
 }
 o.norm=half3(n);o.uv=trainBoard(onboardDisplay(a.uv,m,ob),m,f);o.color=half4(c);o.mat=m;
 if(m==78&&a.color.g==77&&a.color.b>=232)o.uv=turn(a.uv,ob.spin.xy);
 if(ob.spin.w==2.f&&(m==60||m==61))o.uv=float2(abs(a.p.z)+4.f+2.f*a.uv.y,a.p.y);
 if(ob.spin.w==5.f&&m==129)
  o.uv=float2(a.p.x+.294f*a.p.z,a.p.y+.821f*a.p.z-.288f*a.p.x);
 if(ob.spin.w==5.f&&m==146){
  int first=int(ob.last.w);
  int row=first+3*int(a.uv.x);
  float scale=length(float3(joints[row].y,joints[row+1].y,joints[row+2].y));
  float3 aperture=corneaUV(float3(a.p),a.color.a,joints[first+4].x,scale,f.eyeTime.w);
  o.uv=aperture.xy;
  o.color.a=half(aperture.z);
 }
 if(ob.spin.w==5.f&&(m==147||m==148)){
  o.uv.y=a.p.y+a.p.x*.139f+a.p.z*.16f;
  o.uv.x=m==147?a.p.z*.807f+.51f*a.p.x-.16f*a.p.y:c.a;
  if(m==148)o.color.a=.925h;
 }
 if(ob.spin.w==5.f&&(m==75||m==76||m==77))
  o.uv=float2(a.p.x*.713f+a.p.z*.781f,a.p.y+.082f*a.p.z-.046f*a.p.x);
 return o;
}
vertex Cast shadowMap(device const Vertex* v [[buffer(0)]],constant Frame& f [[buffer(1)]],device const Instance* objects [[buffer(2)]],device const float4* joints [[buffer(4)]],constant float4x4& proj [[buffer(3)]],device const LeafPose* loose [[buffer(5)]],device const uint* links [[buffer(6)]],device const char* ranks [[buffer(7)]],uint k [[vertex_id]],uint idx [[instance_id]]){
 Vertex a=v[k];int m=uchar(a.info.w);
 float3 p=a.p,n=0;float4 c=0;
 if(objects[idx].spin.w==2.f)carPose(p,n,a.uv,m,objects[idx]);
 if(objects[idx].spin.w==5.f)pose(p,n,a.uv,joints,int(objects[idx].last.w));
 if(objects[idx].spin.w==4.f)trainRoof(p,n,a,objects[idx]);
 model(p,n,c,m,objects[idx],f);
 if(blade(m)&&a.uv.y<0.f&&objects[idx].spin.w==0.f){
  settleBlade(p,v,k,objects[idx],f);
  sweepBlade(a,p,n,objects[idx],loose,links);
 }
 if(objects[idx].spin.w==1.f&&objects[idx].pigment.w>0.f){
  // Reach still air before the edge of the refresh rectangle. Use
  // continuous light coordinates even when a smaller scissor is active.
  float2 xy=abs((proj*float4(p,1)).xy);
  float edge=1.f-smoothstep(.288f,.361f,max(xy.x,xy.y));
  float amplitude=objects[idx].pigment.w*flexibility(p-objects[idx].center.xyz);
  p+=canopyShift(p,a.uv,m,f.breeze.x,amplitude*edge);
 }
 if(a.uv.y< -4090.f&&(m==17||m==20))crossingArm(p,n,c,a.uv,m,f.eyeTime.w+f.railOffset);
 if(kittenVertex(a.uv,m)){
  kittenMotion(p,n,a.uv,f.walker);
  a.uv=float2(0);
 }
 Cast o;o.position=proj*float4(p,1);o.uv=a.uv;o.mat=m;
 o.fade=objects[idx].spin.w==2.f?half(objects[idx].pigment.w):1.h;o.phase=0.f;
 if(objects[idx].spin.w==1.f&&objects[idx].last.w>0.f){
  o.fade=shootCoverage(int(ranks[k]),objects[idx].last.w,f.breeze.z);
  // orthoLight snaps the origin to texels. Subtract that translation
  // so a refreshed shadow map keeps the pattern attached to the street.
  float2 shift=round(proj[3].xy*float2(1,-1)*f.breeze.w);
  o.phase=fract(-dot(shift,ditherAxis));
 }
 return o;
}
// Stadium chain link has 70 x 83 mm diamonds. Integrate both sets
// of wires over the footprint of a pixel to avoid a crawl on the turn.
// The whole-number UV bias preserves the other platform's tile pattern.
inline float2 wirePosition(float2 uv){
 // Square rope mesh on rolling goals, recorded in metres of netting.
 if(uv.x>=255.f)return (uv-float2(256.f,0.f))/.119f;
 float2 d=(uv-float2(64.f,0.f))*float2(2.22f/.070f,2.28f/.083f);
 return float2(d.x+d.y,d.x-d.y);
}
inline float2 wireIntegral(float2 x){
 return floor(x)*.058f+min(fract(x),float2(.058f));
}
inline float wireCover(float2 s){
 float2 w=max(fwidth(s),float2(.008f));
 float2 p=fract(s+.029f);
 float2 a=(wireIntegral(p+.5f*w)-wireIntegral(p-.5f*w))/w;
 return saturate(a.x+a.y-a.x*a.y);
}
fragment void cutout(Cast i [[stage_in]],texture2d_array<half> maps [[texture(0)]]){
 int m=i.mat;
 if(i.fade<1.h&&absent(i.fade,fract(52.982f*fract(dot(i.position.xy,ditherAxis)+i.phase))))discard_fragment();
 if(label(m)||m==73||m==74||m==62||m==35||m==42||m==43||m==49||hinged(i.uv))discard_fragment();
 if(blade(m)){
  int bank=bladeOffset(m,i.uv);
  if(maps.sample(botanic,bladeUV(imageUV(i.uv),bank),bladeLayer(m,bank)).a<.339h)discard_fragment();
 }else if(m==47&&i.uv.x>=63.f){
  if(wireCover(wirePosition(i.uv))<dither(i.position.xy))discard_fragment();
 }else if(m==32){
  if(maps.sample(card,imageUV(i.uv),m).a<.32h)discard_fragment();
 }else if(mask(m)&&maps.sample(tile,imageUV(i.uv),crownLayer(m,i.uv)).a<(m==28?.302h:.385h))discard_fragment();
}

#include "Mayfield.metal"
#include "Timber.metal"
#include "Drapery.metal"
#include "Surface.metal"
#include "Ramona.metal"

// When a third-person camera enters low branches, open just the
// line of sight to the walker. Keep shadows and reflections intact.
inline bool hidesWalker(float3 delta,constant Frame& f,float2 screen){
 if(dot(delta,delta)>=36.f)return false;
 float3 line=f.walker.xyz-f.eyeTime.xyz;
 if(dot(line,line)<=.16f)return false;
 line.y-=.549f;
 float along=dot(delta,line)/max(.04f,dot(line,line));
 if(along>=1.046f)return false;
 float t=saturate(along);
 float3 offset=delta-t*line;
 offset.y*=mix(.844f,.477f,t);
 float feather=smoothstep(.158f,.509f,dot(offset,offset));
 feather=max(feather,smoothstep(.963f,1.046f,along));
 return feather<1.f&&feather<=dither(screen+f.shake.z*9.13f);
}

fragment GPixel material(Draw i [[stage_in]],constant Frame& f [[buffer(1)]],texture2d_array<half> maps [[texture(0)]],texture2d_array<half> signs [[texture(1)]],
 texture2d_array<half> scans [[texture(3)]],texture2d_array<half> arm [[texture(4)]]){
 int m=i.mat;
 float glint=0;
 if(i.detail!=looseLeaf&&(leaf(m)||m==125)&&hidesWalker(i.fromEye,f,i.position.xy))discard_fragment();
 if(i.fade<1.h){
  float stipple=fract(dither(i.position.xy)+f.shake.z*(7.f/16.f));
  // Both tree or garden meshes use the same noise value at a pixel.
  // Keep exactly one representation, even where their leaves overlap.
  if(absent(i.fade,stipple))discard_fragment();
 }
 float3 n=normalize(float3(i.norm)+float3(0,1.e-7f,0));
 float3 geometric=n;
 float3 p=i.fromEye+f.eyeTime.xyz;
 float3 base=float3(i.color.rgb);
 float2 uv=imageUV(i.uv);
 float scatter=0.f;
 if(beaconIcon(m)&&!beaconOn(m,f))discard_fragment();
 if(m>=69&&m<=72){
  float u=fmod(f.eyeTime.w+(m>=71?18.f:0.f),36.f);
  bool walk=u<10.f;
  if(walk!=(m==70||m==72)||(!walk&&u<13.f&&fract(u*1.67f)<.489f))discard_fragment();
 }
 if((m==60||m==61)&&i.uv.x>3.f){
  // Fluted reflectors set back behind the outer lens. Band-limit the
  // horizontal ridges and the much finer vertical etch separately.
  int slot=int((i.uv.x-4.f)*.5f);
  float2 at=i.uv-float2(4.f+2.f*slot,0.f);
  if(m==60&&(slot==1||slot==10||slot==11)){
   // Headlights made with a single reflector shell in the source:
   // twin projector bowls in the Golf and E90, round bezel on the Mini.
   float2 d=at-(slot==11?float2(.648f,.73f):slot==10?float2(.579f,.646f):float2(.553f,.668f));
   float2 size=slot==11?float2(.122f,.135f):float2(.068f,.066f);
   if(slot!=11)d.x=abs(d.x)-.079f;
   float t=length(d/size);
   float lens=1.f-smoothstep(.37f,.714f,t);
   float edge=1.f-smoothstep(.049f,.171f,abs(t-.858f));
   base*=.328f+.72f*lens+edge*(slot==10?.644f:.373f);
  }
  if(m==61&&(slot==1||slot==10||slot==11)){
   float split=abs(at.y-(slot==11?.807f:slot==10?.835f:.848f));
   if(split<.027f)base=mix(base,float3(.515,.469,.438),.76f);
  }
  float2 st=at*float2(247.f,563.f);
  float2 weight=1.f-smoothstep(.95f,3.14f,fwidth(st));
  float2 groove=cos(st)*weight;
  base*=.94f+dot(groove,float2(.058f,.091f));
  n=normalize(n+float3(.007f*groove.x,.081f*groove.y,.029f*groove.x));
 }else if(m==62){
  float2 q=abs(i.uv-.5f)*2;
  float cut=pow(pow(q.x,5.f)+pow(q.y,5.f),.2f);
  if(cut>.988f)discard_fragment();
  float pen=1-smoothstep(.52f,.998f,cut);
  base=float3(.333,.329,.35)*float3(maps.sample(tile,p.xz/6.2f,2).rgb)*1.257f;
  base*=1.f-.682f*pen;
 }else if(blade(m)){
  int bank=bladeOffset(m,uv),layer=bladeLayer(m,bank);
  uv=bladeUV(uv,bank);
  half4 paint=maps.sample(botanic,uv,layer);
  float cut=.341f+.182f*(dither(i.position.xy+f.shake.z*11.f)-.5f);
  if(float(paint.a)<cut)discard_fragment();
  base=leafSkin(maps,layer,uv,p,f.eyeTime.xyz,n,base,unpremul(paint),scatter);
 }else if(m==47&&uv.x>=63.f){
  float2 s=wirePosition(i.uv);
  float2 section=fract(s+.5f)-.5f;
  float t=length(i.fromEye);
  float alpha=wireCover(s)*(1.f-smoothstep(18.f,49.f,t));
  if(alpha<.002f||alpha<dither(i.position.xy+f.shake.z*11.f))discard_fragment();
  float2 r=abs(section);
  float gleam=1.f-smoothstep(.001f,.016f,min(r.x,r.y));
  base*=.723f+.64f*gleam;
 }else if(mask(m)){
  bool needle=isBough(m,uv);
  // The sedge root touches the bottom of its tile. Repeat filtering
  // would wrap those dark stems over the tips of the flowers.
  half4 paint=m==32?maps.sample(card,uv,m):maps.sample(tile,uv,crownLayer(m,uv));
  float threshold=needle?.314f:m==47?.415f:(m>=33?.306f:.218f);
  threshold+=(dither(i.position.xy+f.shake.z*11)-.5f)*.21f;
  if(paint.a<threshold)discard_fragment();
  if(needle){
   const float3 local=unpremul(paint);
   base=needleSkin(local,base);
   n=shootNormal(n,p,uv,local,f.eyeTime.xyz);
  }else base*=unpremul(paint)*1.257f;
  if(m==35)base*=.846f;
 }else if(label(m)){
  // Temporal reconstruction supplies subpixel samples over successive
  // frames. Preserve the ink needed for narrow letter strokes.
  half4 ink=signs.sample(card,pageUV(uv),pageIndex(uv),bias(f.display.w));
  if(ink.a<.33h)discard_fragment();
  base*=unpremul(ink);
 }else if(m==7&&abs(n.y)<.684f){
  cedarSiding(p,base,n);
 }else if(m==5&&abs(n.y)<.78f){
  // Continue a running bond across separate piers and spandrels. World
  // space also keeps coursing at the same height as the LOD changes.
  float2 t=float2(n.z,-n.x);
  float2 u=float2(dot(p.xz,t),p.y)*float2(4.59f,13.12f);
  float2 dx=dfdx(u),dy=dfdy(u);
  float2 fw=max(.0004f,abs(dx)+abs(dy));
  float3 body=float3(maps.sample(tile,u/float2(9.f,24.f),5).rgb)*1.26f;
  float k=1.f-smoothstep(.47f,1.1f,max(fw.x,fw.y));
  float2 e=u+float2(.5f*fmod(floor(u.y),2.f),0.f);
  float firing=hash(floor(e));
  float2 d=(fract(e)-.5f);
  float2 e1=(.5f-abs(d))*float2(.218f,.0762f);
  float2 aa=.0008f+fw*float2(.107f,.0378f);
  float2 mixCell=1.f-smoothstep(.0044f-aa,.0044f+aa,e1);
  float mortar=max(mixCell.x,mixCell.y);
  float3 joint=mix(base,float3(luma(base)),.787f)*1.11f;
  float density=(.876f+.212f*firing);
  float3 clay=base*(.87f+body*.13f)*density;
  clay*=float3(.962f+.086f*firing,1.f,1.066f-.123f*firing);
  float2 site=float2(dot(p.xz,t),p.y);
  float fine=1.f-smoothstep(.00091f,.00553f,max(fw.x*.218f,fw.y*.0762f));
  float grit=(noise(site*319.f)-.5f)*fine+(noise(site*59.f)-.5f)*k*.34f;
  base=mix(base*body,mix(clay,joint,mortar),k)*(1.f+.14f*grit);
  float2 bevel=max(0.f,1.f-abs(.0061f-e1)/(.0023f+aa))*sign(d);
  bevel*=k*.234f/(1.f+80.f*aa);
  n=normalize(n+float3(t.x*bevel.x,bevel.y,t.y*bevel.x));
  base*=1.f-.116f*k*mortar;
 }else if(m==127){
  // Barrel tile, projected in courses from a measured pitched roof.
  // Smooth the grooves to their mean once a course falls below a pixel.
  float2 st=i.uv;
  float2 a=fwidth(st);
  float u=fract(st.x)-.5f;
  float pan=1.f-smoothstep(.149f,.97f,abs(u)*2.f);
  float v=fract(st.y+.074f*pan);
  float clear=1.f-smoothstep(.26f,1.016f,a.x);
  float seam=(1.f-smoothstep(.012f,.065f+a.y,v))*(1.f-smoothstep(.09f,.69f,a.y));
  float grain=hash(floor(st+float2(0,.074f*pan)));
  float tone=.937f+grain*.111f;
  float3 tileColor=float3(.98f+.047f*grain,.89f+.202f*grain,.831f+.264f*grain);
  base*=mix(float3(.96f),tileColor*(tone+.119f*pan-.253f*seam-.092f*(1.f-pan)),clear);
  float3 lateral=float3(n.z,0,-n.x);
  lateral=normalize(lateral)*sign(dot(lateral,dfdx(p))*dfdx(st.x)+dot(lateral,dfdy(p))*dfdy(st.x));
  float3 downhill=normalize(float3(n.x,0,n.z)-n*dot(n.xz,n.xz));
  n=normalize(n+clear*(lateral*sin(2*pi*u)*.714f+downhill*seam*.116f));
 }else if(m==207){
  playingFields(i.uv,base,n);
 }else if(m==194){
  // Fine flecks in the poured rubber at the playground. World-space
  // projection continues up the mound. Fade the grain below one pixel.
  float2 surface=p.xz+p.y*float2(.38f,-.43f);
  float2 chip=surface*126.f;
  float grain=1.f-smoothstep(.48f,1.6f,length(fwidth(chip)));
  float2 speck=float2(noise(chip),noise(chip.yx+17.31f))-.5f;
  float wear=.57f*noise(surface*1.97f)+.43f*noise(surface*.396f);
  base*=.942f+.106f*wear+grain*(.393f*speck.x+.205f*speck.y);
  n=normalize(n+float3(speck.x,0,speck.y)*(.221f*grain));
 }else if((m==2||m==4)&&uv.x< -3000.f){
  // The rubber track, synthetic grass and painted courts have their own
  // binder and fibre response, independent of potholes and lawn straw.
  float2 band=turn(p.xz-float2(-256.94062f,1288.94835f),float2(-.01479314f,.99989058f));
  float2 soccer=turn(p.xz-float2(-481.80975f,1045.9491f),float2(-.17141296f,.98519927f));
  float2 q=abs(band.y)<83.f?band:soccer;
  float2 s=p.xz*3.91f;
  float tone=noise(q*.143f);
  float detail=1.f-smoothstep(.008f,.082f,length(fwidth(s))*.25f);
  float grit=noise(s*24.f)-.5f;
  if(m==4){
   float x=q.x*.687171f;
   // The stadium's alternating turf rolls meet at five yard intervals.
   float rib=abs(band.y)<52.f?smoothstep(-.031f,.031f,sin(x))*2.f-1.f:.55f*sin(x)+.45f*sin(x*2.f+.66f);
   float pile=noise(q*float2(13.1f,89.9f));
   float brush=.5f+rib*.5f;
   base*=mix(float3(.859f,.936f,.834f),float3(1.059f,1.047f,.973f),brush);
   base*=.949f+tone*.091f+detail*((pile-.5f)*.247f+grit*.44f);
   base+=float3(.008f,.007f,.006f)*(noise(q*.495f)-.45f);
  }else{
   base*=.919f+.098f*tone+.065f*noise(q*.87f)+detail*grit*.351f;
  }
  n=normalize(n+float3(grit,0,noise(s*17.f)-.5f)*detail*(m==4?.31f:.153f));
 }else if(m==13&&i.uv.x< -3000.f){
  uv=float2(i.uv.x+4096.f,i.uv.y);
  // Sand, pebble pockets and soil. The bend in the terrain is encoded
  // by the surface normal. The footpath masks out the coarse fraction.
  float2 st=p.xz+float2(.27f,-.065f)*p.y;
  float thin=1.f-smoothstep(.003f,.038f,length(fwidth(st)));
  float pocket=noise(st*.327f+noise(st*2.17f)*.221f);
  float speckle=noise(st*67.3f)-.5f;
  float coarse=saturate(uv.x*(.986f+.3f*(pocket-.5f))*(1.f-uv.y*.79f));
  float2 silt=float2(.86602f*st.x-.5f*st.y,.5f*st.x+.86602f*st.y);
  float3 gravel=float3(maps.sample(tile,silt*.787f,13).rgb);
  float3 dirt=float3(maps.sample(tile,st*.391f,44).rgb);
  float3 wash=mix(dirt*(.967f+.105f*pocket),gravel,coarse);
  float ripple=sin(19.f*(silt.y+1.13f*noise(st*.914f)));
  base*=wash*1.241f*(.899f+.2f*pocket+.038f*ripple*coarse+thin*speckle*.342f);
  float grad=luma(wash)*(.664f+coarse*.32f)+.065f*thin*speckle;
  float3 a=dfdx(p),b=dfdy(p),r1=cross(b,n),r2=cross(n,a);
  float det=dot(a,r1);
  float3 dn=(dfdx(grad)*r1+dfdy(grad)*r2)*(sign(det)*.0117f/max(1e-8f,abs(det)));
  n=normalize(n-clamp(dn,-.327f,.327f));
  if(f.film.w>2.5f&&length(i.fromEye)<42.f){
   Coating soil=scanMaterial(scans,arm,8,st*.564f);
   float k=(1.f-smoothstep(24.f,42.f,length(i.fromEye)))*(1.f-.685f*coarse);
   base*=mix(float3(1),soil.rgb,.474f*k);
   n=normalize(n+k*.741f*float3(soil.slope.x,0,-soil.slope.y));
  }
 }else if(m==3&&uv.x< -3000.f){
  // Lime streaks run straight down from the wet tank. Project in two
  // planes so a turn around the shaft never reveals a longitude seam.
  float2 xz=p.xz+float2(134.993f,402.294f);
  float2 fp=fwidth(p.xz);
  float detail=1.f-smoothstep(.004f,.039f,max(max(fp.x,fp.y),fwidth(p.y)));
  float runoff=0.f;
  float grain=0.f;
  float blend=smoothstep(.18f,.81f,abs(n.x));
  for(int a=0;a<2;a++){
   float2 u=float2(a?xz.y:xz.x,p.y);
   float weight=a?blend:1.f-blend;
   float leak=noise(u*float2(2.76f,.291f))+.53f*noise(u*float2(14.73f,.247f));
   runoff+=weight*smoothstep(.536f,1.209f,leak);
   grain+=weight*(noise(u*float2(48.9f,5.24f))+.43f*noise(u*102.f)*detail);
  }
  float mineral=smoothstep(6.8f,13.87f,p.y)*(1.f-smoothstep(14.83f,15.28f,p.y));
  float age=noise(p.xz*1.53f+p.y*.218f);
  float lime=.942f-.21f*runoff+.127f*age+.093f*(grain-.7f);
  lime+=mineral*(.39f*runoff+.073f*age);
  base*=float3(.941f,.977f,1.029f)*lime;
 }else if(m==3&&uv.x>3000.f){
  // Cast concrete on the two rail underpasses. The sidewalk grid never
  // continues up a wall or across a soffit. Bleed lines from the forms,
  // small aggregate and occasional dark pores remain at walking distance.
  float2 v=abs(n.y)>.75f?p.xz:float2(dot(p.xz,float2(n.z,-n.x)),p.y);
  float2 fw=fwidth(v);
  float fine=1.f-smoothstep(.0031f,.018f,max(fw.x,fw.y));
  float grain=noise(v*53.f);
  float pores=pow(noise(v*167.f),6.f)*fine;
  float wash=noise(v*float2(5.12,.618))+.7f*noise(v*float2(24.8,1.05));
  float lines=smoothstep(1.08f,1.48f,wash)*(1.f-smoothstep(.037f,.127f,fw.x));
  base*=.924f+.106f*noise(v*1.88f)+.055f*grain-.184f*pores-.079f*lines;
 }else if(m<16||m==36||m==37||m==38||m==44){
  float3 tex=float3(maps.sample(tile,uv,m).rgb);
  float paint=(m==12?smoothstep(.465f,.864f,luma(base)):0.f);
  base*=mix(tex*1.257f,float3(.974f),paint*.781f);
  if(m==2||m==3||m==4||m==38||m==44){
   float3 h=float3(maps.sample(tile,p.xz*.021f,36).rgb);
   base*=.723f+h*.361f;
   if(m==4)base*=mix(float3(1),float3(1.29,1.025,.933),sqr(noise(p.xz*.16f)));
  }
  if(m!=0){
   // Scale-aware surface gradient bump mapping on the repeating pigment.
   float grad=luma(tex)*(1.f-.633f*paint);
   float3 a=dfdx(p),b=dfdy(p),r1=cross(b,n),r2=cross(n,a);
   float det=dot(a,r1);
   float strength=m==1?.0026f:(m==4||m==10||m==11)?.011f:.0053f;
   float3 dn=(dfdx(grad)*r1+dfdy(grad)*r2)*(sign(det)*strength/max(1e-8f,abs(det)));
   n=normalize(n-clamp(dn,-.23f,.23f));
  }
 }else if(m==82||m==83||m==193){
  // Split-face CMU and exposed aggregate on Florence. The raking light
  // catches the individual broken faces without paying for geometry.
  float2 t=float2(n.z,-n.x);
  // The matching park buildings use 8 by 16 inch ground-face
  // block. Polishing exposes the grain but levels the broken faces.
  bool polished=m==193;
  bool vertical=m!=83&&abs(n.y)<.8f;
  float2 d=abs(n.y)<.8f?float2(dot(p.xz,t),p.y):p.xz;
  float2 fw=fwidth(d);
  float fade=1.f-smoothstep(.008f,.038f,max(fw.x,fw.y));
  float3 gn=float3(maps.sample(tile,d/1.282f,13).rgb);
  float f1=noise(d*158.f),f2=noise(d*79.f),f3=noise(d*36.f);
  float chips=(f1-.5f)*1.239f+.58f*(f2-.5f)+.31f*(f3-.5f);
  float bump=chips*fade*(polished?.162f:1.f);
  if(vertical){
   float2 span=polished?float2(.4064f,.2032f):float2(.403f,.185f);
   float2 u=d/span;
   u.x+=fmod(floor(u.y),2.f)*.5f;
   float2 edge=(.5f-abs(fract(u)-.5f))*span;
   float stone=hash(floor(u));
   float2 joint=1.f-smoothstep(.0043f-fw*.52f,.0046f+fw*.58f,edge);
   float seam=max(joint.x,joint.y);
   base*=polished?.919f+.058f*stone+.033f*f3:.853f+.144f*stone+.071f*f3;
   base*=1.f-.241f*seam;
   bump-=.543f*seam;
  }
  float3 a=dfdx(p),b=dfdy(p),r1=cross(b,n),r2=cross(n,a);
  float det=dot(a,r1);
  float3 tilt=(dfdx(bump)*r1+dfdy(bump)*r2)*(sign(det)*.0054f/max(1e-8f,abs(det)));
  n=normalize(n-clamp(tilt,-.42f,.42f));
  base*=(1.f+(polished?.216f:vertical?.432f:.595f)*fade*chips)*(.41f+.737f*gn);
 }else if(m==86){
  // A 2:1 brick is two cells along the local x or z axis. The start
  // of each run moves one cell with each row. Paired cells share firing.
  bool forecourt=p.z>764.f&&p.z<1048.f&&p.x< -291.f&&p.x> -434.f&&p.y<.31f;
  // Pale concrete pavers laid at 45 degrees, identified by the
  // negative UV strip. Keep the marked outline through all LODs.
  bool pavers=i.uv.x< -61.f;
  float2 q=p.xz/(forecourt?.127f:.107f);
  if(pavers)q=float2(q.x+q.y,q.y-q.x)*.707107f;
  if((p.x< -400.f&&p.z>800.f)||forecourt)q=float2(dot(q,float2(-.18568f,.98261f)),dot(q,float2(-.98261f,-.18568f)));
  float2 cell=floor(q),t=fract(q),fw=max(float2(.0003f),fwidth(q));
  float s=fract((cell.x+cell.y)*.25f)*4.f;
  bool vertical=s>=2.f;
  float offset=vertical?s-2.f:s;
  t=vertical?t.yx:t;
  t.x+=offset;
  if(forecourt){
   q.x+=fmod(floor(q.y),2.f);
   cell=floor(q*float2(.5f,1.f));
   t=(q-cell*float2(2.f,1.f));
   vertical=false;
   offset=0.f;
  }
  float2 edge=float2(1.f,.5f)-abs(t-float2(1.f,.5f));
  float2 d=(vertical?fw.yx:fw)*.588f;
  float2 seam=1.f-smoothstep(.021f-d,.027f+d,edge);
  float mot=max(seam.x,seam.y);
  float v=hash(cell-(vertical?float2(0,offset):float2(offset,0)));
  float density=noise(p.xz*87.f)*.234f+.317f*v+.77f;
  float fade=1.f-smoothstep(.6f,1.59f,max(fw.x,fw.y));
  float3 pigment=base*float3(.98f+v*.059f,.877f+v*.196f,.928f+v*.197f)*density;
  if(forecourt)pigment=base*(.844f+v*.138f+noise(p.xz*84.f)*.149f);
  float3 grout=forecourt?float3(.204f,.193f,.176f):float3(.617f,.546f,.476f);
  if(pavers){
   pigment=base*float3(.913f+.158f*v,.931f+.148f*v,.965f+.092f*v);
   grout=base*.643f;
  }
  float wear=mix(.5f,hash(floor(p.xz*269.f)),saturate(.023f/max(fw.x,fw.y)));
  base=mix(base*1.036f,mix(pigment,grout,mot),fade)*(.934f+.133f*wear);
  float2 bevel=(1.f-smoothstep(.011f,.052f+d,abs(edge-.044f)))*.139f*fade;
  bevel*=sign(t-float2(1.f,.5f))*saturate(.069f/d);
  if(vertical)bevel=bevel.yx;
  if(pavers)bevel=.52f*float2(bevel.x-bevel.y,bevel.x+bevel.y);
  if(forecourt)bevel=float2(-.18568f*bevel.x-.98261f*bevel.y,.98261f*bevel.x-.18568f*bevel.y);
  n=normalize(n+float3(bevel.x,0,bevel.y));
 }else if(m==85){
  // Fine exposed aggregate and parallel broom marks on the curb ramps.
  // The joints are modelled. Do not repeat the sidewalk texture on each tile.
  float2 q=abs(n.y)>.71f?p.xz:float2(dot(p.xz,float2(n.z,-n.x)),p.y);
  float2 fp=fwidth(q);
  float detail=1.f-smoothstep(.004f,.031f,max(fp.x,fp.y));
  float chips=hash(floor(q*231.f));
  float grain=noise(q*67.f)*.258f+chips*.274f-.251f;
  float aging=noise(q*1.728f)*.054f+noise(q*6.97f)*.053f;
  float wear=noise(q*float2(361,4.35))-.5f;
  float wetting=smoothstep(.72f,.923f,noise(q*132.f));
  base*=.939f+aging+(grain+wear*.094f-.091f*wetting)*detail;
  float fade=.048f*detail;
  n=normalize(n+fade*float3(grain+chips-.54f,0,wear*1.73f));
 }else if(m==173){
  // End-grain meets the next five-inch run at a right angle. Index
  // both the seams and the grain by the starting cell of each board.
  float2 q=float2(p.x+p.z,p.z-p.x)*(.70710678f/.127f);
  float fp=max(length(dfdx(q)),length(dfdy(q)));
  float2 cell=floor(q);
  float s=cell.x+cell.y;
  float j=s-floor(s*.1f)*10.f;
  bool vertical=j>=5.f;
  float2 start=vertical?cell-float2(0,j-5.f):cell-float2(j,0);
  float2 local=vertical?(q-start).yx:q-start;
  float2 edge=min(local,float2(5,1)-local);
  float distanceToEdge=min(edge.x,edge.y);
  float fleck=hash(start+float2(277.5f,134.8f));
  float bend=noise(local*float2(.754f,2)+fleck*45.f);
  float curl=local.y+.139f*bend+.065f*sin(1.594f*local.x+fleck*5.848f);
  float grain=noise(float2(local.x*.803f,curl*24.f)+fleck*55.f);
  float pore=noise(float2(local.x*3.83f,curl*67.f)+fleck*91.f);
  float seal=(1.f-smoothstep(.0063f,.012f+fp*.668f,distanceToEdge))*(1.f-smoothstep(.011f,.178f,fp));
  float close=1.f-smoothstep(.009f,.221f,fp);
  float tint=.957f+.231f*(fleck-.5f)+(vertical?.026f:-.026f)+bend*.077f;
  tint+=close*(.161f*grain+.092f*pore-.131f);
  base*=mix(1.f,tint-.28f*seal,1.f-smoothstep(.246f,.778f,fp));
  float tilt=.084f*seal*(edge.x<edge.y?sign(local.x-2.5f):sign(local.y-.5f))+.026f*close*(pore-.5f);
  n=normalize(n+float3(tilt,0,(vertical?1.f:-1.f)*tilt));
 }else if(m==171||m==172){
  base=live541(i.uv,f.eyeTime.w,m==171);
 }else if(m==170){
  // Fine eggshell finish on painted interior plaster. Lock roller
  // stipple to world space and integrate it out at subpixel scale.
  float2 q=abs(n.y)>.7f?p.xz:float2(dot(p.xz,n.zx*float2(1,-1)),p.y);
  float px=max(length(dfdx(q)),length(dfdy(q)));
  float layer=noise(q*float2(4.2f,.574f))-.5f;
  float fine=1.f-smoothstep(.0007f,.0048f,px);
  float grain=noise(213.f*q)-.5f;
  float coat=noise(29.7f*q)-.5f;
  float wall=1.f-smoothstep(.04f,.58f,p.y-.156f);
  base*=.989f+.038f*layer+.036f*coat*(1.f-smoothstep(.007f,.039f,px))
        +.082f*grain*fine-.067f*wall*(1.f+layer);
  n=normalize(n+.024f*fine*float3(coat,grain,grain-coat));
 }else if(m==169){
  // Courtyard spolia. The joints belong to the individual blocks.
  // Continue the sandstone bedding across every facet of a broken
  // face instead of repeating a square stone texture on each triangle.
  float2 uv=abs(n.y)>.704f?p.xz:float2(p.x+p.z,p.y);
  float footprint=max(length(dfdx(uv)),length(dfdy(uv)));
  float near=1.f-smoothstep(.0025f,.014f,footprint);
  float far=1.f-smoothstep(.018f,.068f,footprint);
  float broad=noise(uv*2.14f);
  float2 q=uv+float2(.04f*broad,.056f*broad+.009f*noise(uv*8.1f));
  float band=noise(q*float2(5.13f,38.7f))-.5f;
  float strata=noise(q*float2(15.8f,153.2f))-.5f;
  float grit=noise(uv*193.f),pit=smoothstep(.736f,.963f,1.f-grit);
  float dark=1.f-smoothstep(.067f,.63f,p.y);
  float fine=float(maps.sample(tile,uv*.814f,3).r);
  base*=1.042f+.147f*(broad-.51f)+far*(.104f*band+.126f*(fine-.579f))
      +near*(.088f*strata+.133f*(grit-.5f)-.241f*pit)-.123f*dark*(1.42f-broad);
  base*=mix(float3(.99f,1.f,1.07f),float3(1.025f,1.f,.96f),broad);
  n=normalize(n+float3(.058f*near*strata,.053f*far*band,.084f*near*(grit-pit-.49f)));
 }else if(m==84){
  // Vein-cut travertine with a random saw origin per block and shallow
  // pores. The vein direction follows the horizontal bedding around
  // external corners. Filter out the finest strata in the distance.
  float2 u=float2(p.x+p.z,abs(n.y)>.5f?p.z:p.y);
  float2 cell=u/float2(1.067f,.305f);
  cell.x+=fmod(floor(cell.y),3.f)*.334f;
  float2 fw=max(float2(.00016f),fwidth(u));
  float2 seam=(.5f-abs(fract(cell)-.5f))*float2(1.067f,.305f);
  float2 joint=(1.f-smoothstep(.0018f-fw*.53f,.0023f+fw*.53f,seam))*saturate(.014f/fw);
  float k=hash(floor(cell));
  float2 fiber=u+float2(.23f,1.25f)*k;
  fiber.y+=.0075f*noise(fiber*7.7f)+.047f*noise(fiber*1.621f);
  float2 freq=float2(4.9f,79.f);
  float2 low=float2(2.42f,16.f);
  float grain=noise(fiber*low)*.122f+noise(fiber*freq)*.17f;
  float holes=pow(noise(fiber*float2(98,169)),5.f)*saturate(.012f/max(fw.x,fw.y));
  float exposure=saturate(.026f/fw.y);
  float value=(.876f+.132f*k)+mix(.052f,grain-.078f,exposure)-.18f*holes;
  base*=value*(1.f-.243f*max(joint.x,joint.y))*float3(.991f+k*.018f,1.f,1.042f-k*.084f);
 }else if(m==93){
  // Integral diagonal bands of concrete and porous pavers.
  float2 axis=float2(p.x+p.z-34.696f,p.x-p.z)*.70710678f;
  float center=fract(axis.x/3.356637f+.5f)-.5f;
  float cell=center*3.356637f;
  float dark=1.f-smoothstep(.584f,.62f,abs(cell));
  float edge=1.f-smoothstep(.012f,.029f,abs(abs(cell)-.61f));
  float2 t=float2((cell+.61f)/.1525f,axis.y/.3048f);
  t.y+=.5f*fmod(floor(t.x),2.f);
  float2 mark=.5f-abs(fract(t)-.5f);
  float fw=clamp(length(fwidth(t)),.009f,.483f);
  float mortar=(1.f-smoothstep(.01f-fw*.4f,.01f+fw*.4f,min(mark.x,mark.y*2.f)))*(1.f-smoothstep(.131f,.39f,fw));
  float slab=(1.f-smoothstep(.002f,.014f,.89f-1.78f*abs(fract(axis.y/1.78f)-.5f)));
  float porous=hash(floor(t))*.227f+hash(floor(p.xz*189.f))*.158f;
  float aggregate=float(maps.sample(tile,p.xz*.471f,2).r);
  base*=float3(.814f+.269f*aggregate+.119f*noise(axis*5.f))*mix(float3(1.f-.255f*slab),float3(.418f,.485f,.571f)*(.803f+porous-.464f*mortar),dark)*(1.f-.592f*edge);
 }else if(m==92){
  // Polished boards and worn field of the 180 University galleries.
  float2 q=p.xz;
  float2 u=float2((q.x+24.f)*5.1f,q.y*.464f);
  u.y+=hash(float2(floor(u.x),19.f));
  float2 joint=.5f-abs(fract(u)-.5f);
  float2 fw=max(float2(.001f),fwidth(u));
  float2 cut=1.f-smoothstep(float2(.008,.0008)-fw*.53f,float2(.008,.0008)+fw*.53f,joint);
  float grain=noise(q*float2(125.f,4.f));
  float board=hash(floor(u));
  float k=grain*.155f+board*.173f+noise(q*1.52f)*.143f;
  base*=.721f+k-min(.26f,.235f*max(cut.x,cut.y));
  n=normalize(n+float3(grain-.5f,0,board-.5f)*.022f);
 }else if(m==167){
  // Quarter-turn borders, a central quatrefoil and a smaller flower in
  // the corners of the ochre and blue tiles in the Ramona creperie.
  float2 q=p.xz/.309f;
  float2 uv=abs(fract(q)-.5f);
  float2 v=float2(max(uv.x,uv.y),min(uv.x,uv.y));
  float w=clamp(length(fwidth(q))*.492f,.002f,.114f);
  float a=length(uv);
  float r=length(v-float2(.149f,0));
  float d=length(v-float2(.5f));
  float petals=1.f-smoothstep(.123f-w,.123f+w,r);
  float ink=abs(r-.121f);
  ink=min(ink,min(abs(d-.179f),abs(d-.229f)*.66f));
  ink=min(ink,abs(a-.054f));
  ink=min(ink,abs(v.x+v.y-.489f)*.591f);
  ink=min(ink,abs(v.x-.449f));
  float edge=(1.f-smoothstep(.009f-w,.009f+w,ink));
  float3 paper=float3(.867f,.733f,.539f);
  float3 gold=float3(.633f,.357f,.135f);
  float3 coat=mix(paper,gold,petals*.624f+.328f*(1.f-smoothstep(.222f-w,.222f+w,d)));
  coat=mix(coat,float3(.079f,.142f,.181f),edge);
  float gap=smoothstep(.494f-w,.494f+w,v.x);
  float coarse=smoothstep(.029f,.093f,w);
  base*=mix(mix(coat,float3(.139f,.116f,.087f),gap),float3(.64f,.487f,.366f),coarse)*(.949f+.098f*hash(floor(q)));
  m=94;
 }else if(m==166){
  // The Cardinal's floor is built from small square tesserae. Pale
  // crosses are laid on the diagonal. Filter the pattern and the
  // thin grout at different scales as they recede down the hallway.
  float2 u=(p.xz-float2(59.89f,116.902f))/.023f;
  float2 cell=floor(u),tile=fract(u)-.5f;
  float2 q=abs(fract((cell+.5f)/8.f)-.5f)*8.f;
  float diamond=min(q.x+q.y,8.f-q.x-q.y);
  float blossom=1.f-step(2.98f,diamond);
  float pin=1.f-step(1.48f,diamond);
  float fp=max(.001f,length(fwidth(u)));
  float fine=1.f-smoothstep(.24f,1.089f,fp);
  float flower=1.f-smoothstep(.65f,2.79f,fp);
  float3 cream=float3(.697f,.514f,.352f);
  float3 sienna=float3(.467f,.27f,.201f);
  float3 oxblood=float3(.328f,.168f,.129f);
  float3 mosaic=mix(mix(sienna,cream,blossom),oxblood,pin);
  mosaic=mix((sienna*20.f+cream*8.f+oxblood*4.f)/32.f,mosaic,flower);
  float edge=max(abs(tile.x),abs(tile.y));
  float joint=smoothstep(.466f-fp*.45f,.466f+fp*.45f,edge);
  float rim=smoothstep(.35f,.488f,edge)*fine;
  mosaic*=.887f+.19f*mix(.5f,hash(cell),fine)+.119f*(noise(p.xz*3.f)-.5f);
  base*=mix(mosaic,float3(.27f,.204f,.164f),mix(.115f,joint,fine));
  n=normalize(n+float3(tile.x,0,tile.y)*(.13f*rim));
 }else if(m==163){
  // Round tiles on a staggered bed of grout. Test both candidate rows,
  // then make diagonals that turn every four courses. Filter the broad
  // stripe separately from the much smaller gaps between the rounds.
  float2 u=p.xz/.0254f;
  float2 pitch=float2(1.f,1.7320508f);
  float2 a0=(fract(u/pitch+.5f)-.5f)*pitch;
  float2 a1=(fract(u/pitch)-.5f)*pitch;
  float2 v=dot(a0,a0)<dot(a1,a1)?a0:a1;
  float2 cell=u-v;
  float band=abs(fract(cell.y/6.928203f)-.5f)*4.f;
  float white=step(.5f,fract((cell.x-band+.75f)/3.f));
  float fp=max(.0001f,length(fwidth(u)));
  float r=length(v);
  float disk=1.f-smoothstep(.456f-fp*.43f,.456f+fp*.43f,r);
  float pattern=(white-.5f)*(1.f-smoothstep(.54f,2.24f,fp));
  float strength=.5f+pattern;
  float3 tile=mix(float3(.126f,.129f,.139f),float3(.902f,.906f,.895f),strength);
  float fine=1.f-smoothstep(.18f,.732f,fp);
  tile*=1.f+.142f*(hash(cell)-.5f)*fine;
  base*=mix(float3(.079f,.071f,.067f),tile,mix(.754f,disk,fine));
  float rim=smoothstep(.332f,.449f,r)*disk*fine;
  n=normalize(n+float3(v.x,0,v.y)*(.209f*rim));
 }else if(m==164){
  // White, grey and bottle-green chips in polished black terrazzo.
  float2 u=p.xz;
  float fp=length(fwidth(u));
  float speck=(noise(u*192.f)-.5f)*(1.f-smoothstep(.0014f,.008f,fp));
  float3 stone=float3(.119f,.119f,.113f)+speck*.091f;
  for(int j=0;j<2;j++){
   float2 v=(j?u:float2(dot(u,float2(.61f,.7924f)),dot(u,float2(-.7924f,.61f))))*(j?39.f:103.f);
   float span=(j?39.f:103.f)*fp;
   float fine=1.f-smoothstep(.149f,.837f,span);
   float3 chipMean=(j?.192f:.151f)*float3(1.f,.999f,.977f);
   if(fine<=0.f){stone+=chipMean;continue;}
   v+=float2(.72f,.98f)*noise(v*.319f);
   float2 id=floor(v),p0=fract(v)-.5f;
   float s=hash(id+13.23f),t=hash(id-49.7f);
   float2 e=p0-.278f*float2(t-.5f,s-.5f);
   float2 ax=normalize(float2(hash(id+8.214f),hash(id-12.639f))-.49997f);
   float2 q=float2(dot(e,ax),dot(e,ax.yx*float2(-1,1)));
   q.y*=1.07f+.614f*t;
   float d=max(max(abs(q.x-.21f*q.y),abs(q.y+.113f*q.x)),.778f*abs(q.x+q.y));
   float width=.182f+s*(j?.297f:.237f);
   float mask=1.f-smoothstep(width-span*.51f,width+span*.51f+.012f,d);
   float3 chip=t>.584f?float3(.852f,.839f,.792f):t>.226f?float3(.497f,.527f,.539f):float3(.091f,.182f,.158f);
   stone+=mix(chipMean,chip*mask,fine);
  }
  base*=min(1.f,stone);
  n=normalize(n+float3(speck,.0f,noise(u*18.f)-.5f)*.006f);
 }else if(m==165){
  // Red threads crossing in two directions on off-white linen. Average
  // the two thread families separately for foreshortened table skirts.
  float2 u=(abs(n.y)>.65f?p.xz:float2(dot(p.xz,n.zx*float2(1,-1)),p.y))/.072f;
  float2 fw=max(float2(.001f),fwidth(u));
  float2 c=abs(fract(u)-.5f);
  float2 line=mix(1.f-smoothstep(.25f-fw*.45f,.25f+fw*.45f,c),float2(.5f),smoothstep(.36f,1.08f,fw));
  float w=.409f*(line.x+line.y)+.182f*line.x*line.y;
  float fiber=(noise(u*19.f)-.5f)*(1.f-smoothstep(.01f,.062f,max(fw.x,fw.y)));
  base*=mix(float3(.969f,.928f,.814f),float3(.657f,.043f,.037f),w)*(1.f+.124f*fiber);
 }else if((m==191||m==192)&&abs(n.y)<.2f){
  // Saw-cut siding and the narrower painted balcony boards on Hawthorne.
  // Evaluate the antiderivative of each periodic groove at both pixel
  // edges. This retains its average shadow through distant tracking shots.
  bool screen=m==192;
  float pitch=screen?.129f:.201f;
  float gap=screen?.091f:.044f;
  float3 across=float3(n.z,0,-n.x);
  float at=dot(p,across);
  float u=at/pitch;
  float d=max(fwidth(u),.00035f);
  float2 x=u+float2(-.5f,.5f)*d;
  float2 area=floor(x)*gap+min(fract(x),gap);
  float groove=saturate((area.y-area.x)/d);
  float fade=1.f-smoothstep(.28f,1.21f,d);
  float fine=1.f-smoothstep(.017f,.104f,d);
  float shift=fract(u-.5f*gap+.5f)-.5f;
  float bevel=(1.f-smoothstep(.009f,.038f,abs(abs(shift)-gap*.5f)))*fine;
  float grain=noise(float2(at*99.f,p.y*3.7f));
  float drift=(hash(float2(floor(u),17))-.5f)*fade;
  float wash=noise(float2(at*4.56f,p.y*.386f));
  base*=(1.f+(grain-.5f)*.104f*fine+drift*.077f+(wash-.5f)*.112f)
         *(1.f-(screen?.877f:.593f)*groove);
  n=normalize(n-across*sign(shift)*bevel*.41f);
 }else if(m==177){
  // Narrow standing ribs on the black storefront cladding. Average
  // each of the two frequencies independently over the pixel footprint
  // so the louvres stay quiet as the camera pans across the windows.
  float t=i.uv.x*6.2831853f;
  float footprint=length(float2(dfdx(i.uv.x),dfdy(i.uv.x)));
  float w=exp(-2.484f*footprint*footprint);
  float a=w*(1.f-smoothstep(.61f,1.05f,footprint));
  float b=a*a*a*a;
  float slope=-.407f*a*sin(t)-.052f*b*sin(2.f*t);
  float3 across=float3(n.z,0,-n.x);
  base*=.811f+.169f*a*cos(t)+.064f*b*cos(2.f*t);
  n=normalize(n+across*slope);
  m=17;
 }else if(m==176){
  // Small green and ivory mosaic squares. Integrate each stripe across
  // the pixel footprint before multiplying them, including at glancing
  // angles through the window. A binary checker flashes as the eye turns.
  float2 u=float2(.698605f*i.uv.x+.715507f*i.uv.y,-.715507f*i.uv.x+.698605f*i.uv.y);
  float2 du=max(fwidth(u),float2(.0001f));
  float2 lo=u-.5f*du,hi=u+.5f*du;
  float2 odd=(abs(fract(hi*.5f)*2.f-1.f)-abs(fract(lo*.5f)*2.f-1.f))/du;
  odd*=1.f-smoothstep(1.f,2.f,du);
  float k=.5f+.5f*odd.x*odd.y;
  float grout=max(1.f-smoothstep(.024f-.5f*du.x,.024f+.5f*du.x,abs(fract(u.x+.5f)-.5f)),
                  1.f-smoothstep(.024f-.5f*du.y,.024f+.5f*du.y,abs(fract(u.y+.5f)-.5f)));
  float3 tile=mix(float3(.024f,.161f,.091f),float3(.961f,.927f,.813f),k);
  base*=mix(tile,float3(.427f,.441f,.346f),mix(grout,.091f,smoothstep(.14f,.62f,max(du.x,du.y))));
 }else if(m==96){
  // Twelve-inch linoleum squares, razor-thin seams and scuffed wax.
  float2 u=p.xz/.3048f;
  float2 dp=max(.00005f,fwidth(u));
  float fade=1-smoothstep(.32f,1.27f,max(dp.x,dp.y));
  float2 id=floor(u);
  float2 s=fract(u)-.5f;
  float2 edge=.5f-abs(s);
  float wear=noise(p.xz*float2(19,71));
  float dark=abs(fmod(id.x+id.y,2.f));
  float grain=hash(floor(p.xz*201.f));
  float3 tile=mix(float3(.968f,.931f,.856f),float3(.163f,.164f,.162f),dark);
  tile*=.962f+.061f*hash(id)+.061f*(wear-.5f)+.06f*(grain-.5f)*saturate(.018f/max(dp.x,dp.y));
  float2 joint=1.-smoothstep(.0026f-dp*.52f,.0026f+dp*.52f,edge);
  tile=mix(tile,float3(.287f,.253f,.233f),max(joint.x,joint.y));
  base*=mix(float3(.56f,.548f,.517f),tile,fade);
  float2 bevel=sign(s)*.078f*(1.f-smoothstep(.002f,.018f+dp,edge))*saturate(.014f/dp);
  n=normalize(n+float3(bevel.x,0,bevel.y));
 }else if(m==212||m==213){
  // Leather grain and the flecks in the charcoal non-slip floor move
  // with the saloon. Integrate them out at the end of the aisle.
  float2 st=i.uv;
  float2 fp=max(float2(.00005f),fwidth(st));
  float footprint=max(fp.x,fp.y);
  if(m==212){
   float grain=noise(st*339.f)-.5f;
   float sheen=noise(st*13.f)-.5f;
   float near=1.f-smoothstep(.0011f,.0041f,footprint);
   base*=1.f+.064f*sheen+.094f*grain*near;
  }else{
   float speck=hash(floor(st*284.f));
   float dust=noise(st*74.f);
   float coverage=1.f-smoothstep(.0024f,.0098f,footprint);
   base*=.94f+dust*.092f*(1.f-smoothstep(.013f,.038f,footprint));
   base+=coverage*(.037f*(speck-.5f)+.084f*smoothstep(.889f,.991f,speck));
  }
 }else if(m==214){
  // The upper saloon has three closely punched rows per bay. Filter
  // first to a grey band, then to its average when the band is smaller
  // than a pixel. Avoid temporal sparkle as the camera passes each bay.
  float2 st=i.uv;
  float2 width=max(fwidth(st),float2(.00001f));
  float x=abs(fract(st.x/.394f+.5f)-.5f)*.394f;
  float y=(fract(st.y/.0094f+.5f)-.5f)*.0094f;
  float dx=x-min(1.f,floor(x/.0094f+.5f))*.0094f;
  float aa=.52f*max(width.x,width.y);
  float hole=1.f-smoothstep(.00192f-aa,.00192f+aa,length(float2(dx,y)));
  float band=1.f-smoothstep(.0139f-.5f*width.x,.0139f+.5f*width.x,x);
  float fade=smoothstep(.0024f,.0095f,max(width.x,width.y));
  float ink=mix(hole,.134f*band,fade);
  ink=mix(ink,.0094f,smoothstep(.043f,.24f,width.x));
  float panel=(1.f-smoothstep(.959f,.965f,st.y))*smoothstep(.026f,.034f,abs(st.y-.334f)-.046f);
  base*=1.f-.79f*ink*panel;
 }else if(m==97){
  float2 q=abs(n.y)>.61f?p.xz:float2(dot(p.xz,n.zx*float2(1,-1)),p.y);
  float2 fw=max(.00005f,fwidth(q));
  float whorl=noise(q*float2(35,5));
  float fine=hash(floor(q*303.f));
  base*=.965f+whorl*.065f+.079f*(fine-.5f)*saturate(.0026f/max(fw.x,fw.y));
 }else if(m==15&&i.uv.x>=511.99f&&i.uv.x<610.f){
  // Heathered loop-pile carpet. The two tones follow the nap of each
  // 24 inch square, with a quarter turn at every other seam. Filter
  // the yarn detail separately from the broad changes of direction.
  float2 st=i.uv-float2(512.f,0);
  float2 dp=max(float2(.0001f),fwidth(st));
  float foot=max(dp.x,dp.y);
  float2 cell=floor(st/.6096f);
  float2 axis=fmod(cell.x+cell.y,2.f)<1.f?st:st.yx;
  float2 edge=.6096f*(.5f-abs(fract(st/.6096f)-.5f));
  float2 seam=1.f-smoothstep(.0003f-dp*.58f,.001f+dp*.58f,edge);
  float small=1.f-smoothstep(.0016f,.0083f,foot);
  float mid=1.f-smoothstep(.006f,.038f,foot);
  float tuft=noise(axis*float2(335,159))-.5f;
  float fibers=noise(axis*float2(96,14.2))-.5f;
  float tone=(hash(cell)-.5f)*.075f+(noise(st*2.854f)-.5f)*.061f;
  tone+=.08f*noise(st*22.f)-.04f;
  base*=1.f+tone+.421f*tuft*small+(.189f*fibers-.09f*max(seam.x,seam.y))*mid;
  n=normalize(n+float3(fibers,0,tuft)*.184f*small);
 }else if(m==129){
  // Follow the coat in rest space. Suppress individual hairs before
  // they become subpixel, leaving the longer ripples in the undercoat.
  float2 st=i.uv;
  float2 width=fwidth(st);
  float aa=max(width.x,width.y);
  float detail=1.f-smoothstep(.0013f,.0062f,aa);
  float mid=1.f-smoothstep(.004f,.024f,aa);
  float wave=noise(21.f*st)*.011f;
  st.y+=wave;
  float groups=noise(st*float2(19,148))-.5f;
  float hairs=noise(st*float2(69,766))-.5f;
  base*=1.f+.145f*groups*mid+.248f*hairs*detail;
  n=normalize(n+float3(groups*.081f*mid,hairs*.127f*detail,hairs*.091f*detail));
 }else if(m==98){
  // Pressed tin ceiling divided into two-foot coffers.
  float2 uv=p.xz/.6096f;
  float2 d=fwidth(uv);
  float2 s=fract(uv)-.5f;
  float box=max(abs(s.x),abs(s.y)),r=length(s);
  float arc=length(abs(s)-.302f);
  float fade=1.f-smoothstep(.009f,.063f,max(d.x,d.y));
  float rim=exp(-abs(box-.472f)*100.f)+exp(-abs(box-.387f)*73.f);
  float ring=exp(-abs(r-.307f)*79.f)+exp(-abs(arc-.062f)*71.f)+exp(-abs(r-.093f)*102.f);
  float petals=exp(-abs(r-.203f-.043f*cos(8.f*atan2(s.x,s.y)))*95.f);
  base*=.98f+.034f*hash(floor(uv))-(rim*.18f+ring*.148f+petals*.142f)*fade;
  n=normalize(n+float3(s.x,0,s.y)*(ring-rim+petals)*.43f*fade);
 }else if(m==95){
  // Burnished concrete with translucent layers of ochre stain.
  float2 v=p.xz;
  float2 uv=v+float2(noise(v*3.42f),noise(v*4.28f))*.094f;
  float grain=noise(v*3.24f)*.426f+noise(uv*8.f)*.316f+noise(v*15.f)*.191f+noise(v*61.f)*.067f;
  base*=float3(.726f,.721f,.684f)+grain*float3(.576f,.642f,.706f);
  n=normalize(n+float3(noise(v*3.4f)-.5f,0,noise(v*4.3f)-.5f)*.015f);
 }else if(m==94){
  // Ground aggregate in polished concrete. Vary the orientation, grade
  // and tint of the stone. Fade each grade to its mean at pixel scale.
  float2 u=p.xz+p.y*float2(.373f,.926f);
  float fp=length(fwidth(u));
  float2 fg=float2(.844f*u.x-.536f*u.y,.536f*u.x+.844f*u.y);
  float grain=noise(fg*226.f)-.5f;
  float dust=noise(fg*74.f)-.5f;
  base*=.933f+grain*.144f*(1-smoothstep(.001f,.0073f,fp))
    +dust*.068f*(1-smoothstep(.0035f,.017f,fp))+.026f*(noise(u*2.739f)-.5f);
  for(int i=0;i<2;i++){
   float scale=i?44.f:105.f;
   float aa=scale*fp;
   float weight=1-smoothstep(.184f,.686f,aa);
   if(weight<=0)continue;
   float2 v=(i?u:fg)*scale+7.41f;
   float2 id=floor(v);
   float s=hash(id+18.3f),t=hash(id-37.8f);
   float2 off=fract(v)-.224f-.552f*float2(s,t);
   float r=hash(id+64.1f);
   float2 n0=normalize(float2(r-.5f,hash(id-.712f)-.5f)+.00013f);
   float2 e=float2(dot(off,n0),dot(off,n0.yx*float2(-1,1)));
   e.y*=1.153f+.877f*t;
   float dist=max(max(abs(e.y+.261f*e.x),abs(e.x-.327f*e.y)),.787f*abs(e.x+e.y));
   float size=.035f+.186f*hash(id-4.3f);
   float k=weight*(1-smoothstep(size-.013f-aa*.59f,size+.014f+aa*.59f,dist));
   float3 stone=r<.38f?float3(1.346f,1.346f,1.251f):r<.513f?float3(1.135f,.771f,.586f):float3(.538f,.524f,.551f);
   base*=mix(float3(1),stone+.218f*(s-.5f),k);
  }
 }else if(m==147||m==148){
  // The cross-ribbon coordinate follows the part through the turns in
  // each lock. Use the same coordinate for the elongated highlight.
  bool ribbon=m==148;
  float along=i.uv.y*50.f;
  float across=i.uv.x*(ribbon?4.7f:518.f);
  float dt=fwidth(across);
  float gate=1-smoothstep(.228f,1.01f,dt);
  float h=across+.227f*sin(.831f*along+across*.42f);
  float sheen=0;
  if(dt<1.25f&&f.film.w>1.5f){
   float strand=noise(float2(h*1.53f,along*.39f))-.5f;
   float threadLight=sin(h*6.2832f+sin(h*2.18f+along*.516f));
   sheen=gate*(.287f*strand+.156f*threadLight);
  }
  float3 du=dfdx(p)*dfdy(across)-dfdy(p)*dfdx(across);
  float3 axis=du*rsqrt(max(dot(du,du),1.e-22f));
  float3 eye=-normalize(i.fromEye);
  float3 l=normalize(eye+float3(.396f,.88f,.281f));
  float3 sun=normalize(eye+f.sun.xyz+float3(0,.001f,0));
  float front=saturate(dot(n,l)+.24f);
  float silk=pow(saturate(1.f-sqr(dot(l,axis))),11.8f)*front;
  // The first highlight is cool and narrower. The second is displaced
  // toward the pigment by the tilt of the scales along the shaft.
  float tangent=abs(dot(sun,axis));
  float white=exp(-119.f*sqr(tangent-.081f));
  float warm=exp(-34.f*sqr(tangent-.257f));
  float sunlit=saturate(.448f+.792f*dot(n,f.sun.xyz));
  float mass=ribbon?1.f:.663f;
  float stable=1.f-smoothstep(.983f,4.29f,dt);
  glint=mass*sunlit*mix(.236f,.649f*white+.35f*warm,stable)*(.911f+sheen);
  n=normalize(n+cross(n,axis)*sheen*.37f);
  base*=sqrt(float(i.color.a))*(1.f+sheen);
  base+=float3(.092f,.089f,.086f)*mass*mix(.221f*front,silk,stable)*(1.f+sheen);
  m=147;
 }else if(m==146){
  base=eyeColor(i.uv,base,f);
  m=76;
 }else if((m==75||m==76||m==77)&&f.film.w>1.5f){
  // Cloth fibres in the unposed mesh. Keeping the coordinates independent
  // of the moving skin prevents a distracting crawl on the backpack.
  float2 st=i.uv,dp=max(.00008f,fwidth(st));
  float cutoff=1-smoothstep(.004f,.013f,max(dp.x,dp.y));
  float cloud=noise(st*float2(26,65))-.5f;
  float wrinkle=noise(st*float2(93,159))-.5f;
  if(m==76){
   // Colour variation and pores stay in the unposed surface, including
   // when the head turns and a camera pan covers several pixels per frame.
   float fine=hash(floor(st*497.f))-.5f;
   float2 skin=st*float2(237.f,284.f);
   float grain=noise(skin)-.5f;
   float pore=noise(float2(st.x*1067.f-st.y*421.f,st.y*952.f+st.x*347.f))-.5f;
   float detail=1-smoothstep(.00046f,.0016f,max(dp.x,dp.y));
   base*=1.f+cloud*.016f+cutoff*grain*.037f+detail*pore*.036f;
   base+=float3(.009f,-.006f,-.008f)*wrinkle*cutoff;
   n=normalize(n+float3(fine,pore,grain)*(.032f*detail));
  }else{
   // Fade each weave before its repeats fall between pixels. In a long
   // walking shot only the irregular dye and the stitching should read.
   float span=max(dp.x,dp.y);
   float warp=dot(st,float2(2433.f,913.f));
   float weft=dot(st,float2(-1266.f,2011.f));
   float phase=noise(st*76.f)*4.6f;
   float a=sin(warp+phase)*(1.f-smoothstep(1.23f,3.31f,fwidth(warp)));
   float b=sin(weft-phase)*(1.f-smoothstep(1.23f,3.31f,fwidth(weft)));
   float weave=(a+b+.74f*a*b)*(m==75?.042f:.026f);
   float nap=(noise(st*644.f)-.5f)*(1.f-smoothstep(.00083f,.00244f,span));
   float slub=wrinkle*(1.f-smoothstep(.0021f,.00647f,span));
   cloud*=1.f-smoothstep(.0066f,.0174f,span);
   base*=1.f+cloud*.111f+slub*.097f+nap*.153f+weave;
   n=normalize(n+float3(nap+weave,weave,slub)*.098f);
  }
 }else if(m==79){
  // Honed limestone. Negative U selects a continuous coursed veneer.
  float2 u=float2(p.x+p.z,dot(p,abs(n.y)>.5f?float3(.24,0,.43):float3(0,1,0)));
  float2 fiber=u*float2(1.39f,18.4f);
  fiber.y+=noise(u*2.f)*2.f;
  float stone=noise(fiber)*.07f+noise(fiber*5.f)*.046f;
  base*=.931f+stone+.026f*noise(u*165.f);
  if(abs(p.z+24.083f)<4.664f&&abs(p.x-136.632f)<.459f&&abs(p.y-1.204f)<.056f){
   // Dark soapstone at the bar. Veins cross the rounded edge and
   // reappear on the apron under the stools.
   float2 slab=float2(p.z+24.083f,p.x-p.y*.87f);
   float f=slab.y*2.39f+slab.x*.837f;
   f+=noise(slab*2.7f)*.417f+noise(slab*17.f)*.084f;
   float width=max(.001f,fwidth(f));
   float line=1.f-smoothstep(.0007f,.004f+width*.5f,abs(fract(f+.5f)-.5f));
   float crossing=1.f-smoothstep(.0f,.006f+width*.65f,abs(fract(f*.751f+slab.x*.391f)-.5f));
   float chalk=(line+.33f*crossing)*min(1.f,.006f/width)*smoothstep(.29f,.83f,noise(1.97f*slab));
   base+=float3(.286f,.254f,.214f)*chalk;
   base+=.018f*(noise(slab*43.f)-.42f);
  }
  if(i.uv.x< -68.f){
   bool buff=i.uv.x< -72.f;
   float2 module=buff?float2(.834f,.654f):float2(1.269f,.652f);
   float2 q=(u+float2(.413f,-.113f))/module;
   float2 deriv=max(.00008f,fwidth(q));
   float2 width=(buff?.008f:.005f)/module;
   float2 d=abs(fract(q+.5f)-.5f);
   // Fraction of the fragment covered by the thin recessed joint.
   float2 lo=max(d-deriv*.5f,-width*.5f);
   float2 hi=min(d+deriv*.5f, width*.5f);
   float2 line=saturate((hi-lo)/deriv)*(1.f-smoothstep(.18f,.97f,deriv));
   float tone=hash(floor(q))-.5f;
   base*=(1.f-(buff?.353f:.201f)*max(line.x,line.y))*
         (1.f+tone*(buff?.042f:.017f)*(1.f-smoothstep(.18f,.83f,length(deriv))));
  }
 }else if(m==80||m==144){
  float2 wood=float2(p.x+p.y*.13f,p.z+p.y*.4f);
  if(m==144){
   if(n.y>.96f)wood=stripOak(p,base,n);
   m=80;
  }
  // Install maple along the room's own axis. Board widths are in metres.
  if(i.uv.y>=99.f&&i.uv.y<150.f&&n.y>.976f&&p.x< -140.f&&p.z>480.f){
   float2 q=(i.uv-float2(0,100))*float2(5.826f,.54f);
   float2 fw=max(.0001f,fwidth(q));
   q.y+=hash(float2(floor(q.x),.57f))*2.79f;
   float2 lines=1.f-smoothstep(float2(0),float2(.012f,.0012f)+fw*.48f,abs(fract(q+.5f)-.5f));
   float2 seams=lines*min(1.f,float2(.035f,.0047f)/fw);
   float panel=hash(floor(q))-.5f;
   float shift=panel*(1.f-smoothstep(.249f,1.116f,fw.x));
   base*=float3(1.01f+shift*.201f,.972f+shift*.328f,.94f+shift*.315f)*(1.f-.318f*max(seams.x,seams.y));
   wood=i.uv+shift*.84f;
  }
  if(abs(p.x-134.93f)<3.596f&&abs(p.z+12.16f)<.159f&&p.y>3.171f&&p.y<3.87f){
   wood=p.yx+float2(.444f*floor((p.y-3.194f)/.148f),0);
  }
  float grain=noise(wood*float2(77,2.18)+float2(noise(wood*2.f)*2.3f,0))*.143f;
  base*=.903f+grain+.047f*noise(wood*float2(239,7));
 }else if(window(m)){
  float3 eye=normalize(f.eyeTime.xyz-p);
  base=curtainedWindow(i.uv,n,eye,base,m,f.mood.z);
 }else if(m==46){
  float2 st=p.xz;
  float aggregate=float(maps.sample(tile,st*.35f,2).r);
  float rough=hash(floor(st*157.f)),fading=noise(st*8.725f);
  float loss=(1.f-smoothstep(.002f,.027f,length(fwidth(st))))*
                smoothstep(.96f,1.31f,.781f*rough+.549f*fading);
  float broad=noise(st*2.45f);
  base*=(.68f+.261f*aggregate+.147f*broad)*(1.f-.571f*loss);
 }else if(m==209){
  base*=sawnTrunk(i.uv,p.y,n);
 }else if(m==210){
  base*=timberSlat(i.uv,base.r);
 }else if(m==208){
  // Weathering steel. The irregular oxide and fine vertical traces are
  // fixed in world space. Retire the fine grain below one screen pixel.
  float2 st=float2(p.x-.71f*p.z,p.y+.37f*p.z);
  float footprint=length(fwidth(st));
  float oxide=noise(st*4.2f+noise(st*1.78f)*1.75f);
  float runs=noise(st*float2(61,3.37f));
  float grain=(noise(st*237.f)-.5f)*(1.f-smoothstep(.001f,.005f,footprint));
  float streak=(runs-.5f)*(1.f-smoothstep(.003f,.026f,footprint));
  base*=float3(.832f,.808f,.774f)+float3(.356f,.392f,.431f)*oxide+streak*.122f+grain*.27f;
 }else if(m==180){
  // Mineral traces in the worn castings. Weight the patina by
  // exposure to rainfall and leave bronze under overhanging forms.
  float2 st=p.xz+float2(.37f,.91f)*p.y;
  float fp=length(fwidth(st));
  float a=noise(st*16.1f+noise(7.1f*st)*1.83f);
  float b=noise(st*114.2f);
  float worn=smoothstep(.116f,1.297f,a+.638f*b+.242f*n.y);
  float h=(noise(st*379.17f)-.5f)*(1.f-smoothstep(.0009f,.004f,fp));
  float3 bronze=base*float3(1.263f,.671f,.548f);
  float3 aqua=base*float3(1.047f,1.317f,1.684f);
  base=mix(bronze,aqua,worn)*(.841f+.317f*b+.428f*h);
  n=normalize(n+float3(b-.5f,h,h*.73f-b+.5f)*(.179f*(1.f-smoothstep(.004f,.026f,fp))));
 }else if(m==178){
  // Shallow reflecting pool. The broad wind field, standing ripples
  // and much finer capillaries travel at different speeds. Fade out
  // unresolved slopes before tracing the ray against the scenery.
  float t=f.eyeTime.w,fp=length(fwidth(p.xz));
  float2 flow=float2(.136f,-.117f);
  float2 a=p.xz+flow*t;
  float r=noise(a*5.1f),s=noise(p.xz*10.3f-flow*.68f*t);
  float m0=1.f-smoothstep(.032f,.14f,fp);
  float m1=1.f-smoothstep(.007f,.054f,fp);
  float2 tilt=float2(r-.5f,s-.5f)*(.097f*m0);
  tilt+=float2(sin(p.z*9.51f+1.88f*t+7.f*s),cos(p.x*15.f-t*2.675f+4.f*r))*(.013f*m0);
  float2 c=p.xz*47.f+float2(5.f*r-t*2.6f,4.f*s+t*3.1f);
  tilt+=float2(noise(c)-.5f,noise(c.yx*.791f)-.5f)*(.112f*m1);
  n=normalize(n+float3(tilt.x,0.f,tilt.y));
  float d=noise((p.xz+tilt*.23f)*18.011f);
  base*=.717f+.47f*d+.192f*s;
  // The tile marking in a clear swimming pool is on the floor.
  // Project through the rippling surface and attenuate with optical
  // distance. U = 64 marks the transition from shallow to deep water.
  if(i.uv.x>58.f&&i.uv.x<78.f&&abs(i.uv.y)<8.f){
   float2 q=i.uv-float2(64.f,0.f);
   float3 through=refract(normalize(i.fromEye),n,.75019f);
   float2 slope=through.xz/max(.54f,-through.y);
   float depth=.91f+1.526f*smoothstep(-.08f,5.4f,q.x);
   float2 floorXZ=q+depth*slope;
   depth=.91f+1.526f*smoothstep(-.08f,5.4f,floorXZ.x);
   floorXZ=q+depth*slope;
   float falloff=exp2(-.42f*depth*length(float3(slope,1.f)));
   float aa=clamp(.72f*fp,.006f,.182f);
   float stripe=1.f-smoothstep(.061f-aa,.061f+aa,abs(floorXZ.x));
   float2 cell=floorXZ*2.38f+float2(.521f*t,-.633f*t);
   float streak=sin(cell.x+2.43f*sin(cell.y+.279f*t))+sin(cell.y+1.48f*sin(cell.x*.67f-.531f*t));
   float focus=sqr(1.f-smoothstep(0.f,.362f,abs(streak)))*m0;
   float3 plaster=mix(float3(1.32f,1.26f,1.17f),float3(.081f,.178f,.293f),stripe);
   base=mix(base*float3(.46f,.726f,.918f),base*plaster*(1.12f+.369f*focus),falloff);
  }
  // The return trough carries air away from the impact line.
  // Its v coordinate is distance from the wall, in metres.
  if(i.uv.y>=0.f&&i.uv.y<.5f&&i.uv.x>=32.f&&i.uv.x<58.f){
   float2 fuv=i.uv;
   float travel=max(0.f,fuv.y-.121f);
   float2 advect=float2(fuv.x,travel-.24f*t);
   float billow=noise(12.f*advect+2.48f*r);
   float fade=1.f-smoothstep(.041f,.332f,travel);
   float mist=saturate((billow-.42f)*1.7f+(.597f+1.46f*(noise(103.f*advect)-.5f)*m1)*fade);
   mist*=fade*smoothstep(.081f,.166f,fuv.y);
   base=mix(base,float3(.863f,.893f,.911f),mist);
   n=normalize(n+float3(billow-.5f,0.f,d-.5f)*mist*.48f);
  }
 }else if(m==179){
  // u measures metres along the weir, v is flight time from its lip.
  // The geometry is sampled in equal time steps under gravity, so
  // streaks accelerate continuously as they travel down the sheet.
  float2 uv=i.uv;
  float t=f.eyeTime.w;
  float2 st=float2(uv.x,uv.y-t);
  float2 fp=fwidth(st);
  float broad=noise(float2(st.x*6.82f,st.y*3.5f));
  float striae=noise(float2(st.x*23.f+broad*1.76f,st.y*7.3f))-.5f;
  float hi=1.f-smoothstep(.005f,.047f,max(fp.x,fp.y*1.42f));
  float broken=noise(float2(st.x*87.f+striae,st.y*32.f))-.5f;
  float impact=smoothstep(.213f,.294f,uv.y)*(1.f-smoothstep(.31f,.357f,uv.y))+smoothstep(.478f,.576f,uv.y);
  float3 side=normalize(cross(float3(0,1,0),n)+float3(.00001f,0,0));
  float3 under=cross(n,side);
  n=normalize(n+side*(striae*.43f+.22f*broken*hi)+under*((broad-.5f)*.202f+broken*.55f*hi));
  float aeration=saturate(.026f+.48f*uv.y+.481f*impact+.63f*striae+.598f*hi*broken);
  base=mix(base,float3(.916f,.946f,.957f),aeration);
 }else if(m==48){
  float2 st=p.xz*4.4f;float t=f.eyeTime.w;
  float r=noise(st+t*.904f)+noise(st*2.9f+t*.77f)*.36f;
  float2 ripple=float2(r-.68f,noise(st-t*.42f)-.46f)*.158f;
  if(p.z< -456.f){
   float drift=noise(p.xz*.536f+t*.118f);
   float2 bent=p.xz+ripple*.457f;
   float3 bed=float3(maps.sample(tile,bent*.648f,13).rgb);
   float shore=smoothstep(.002f,.069f,i.uv.x);
   base*=bed*(.861f+.316f*drift)*mix(.73f,1.f,shore);
   ripple*=(.31f+.499f*drift)*(.544f+.456f*shore);
   float2 boot=p.xz-f.walker.xz;
   float radius=length(boot);
   float depth=(p.y-f.walker.y)+1.67f;
   float wave=smoothstep(.02f,.11f,radius)*smoothstep(-.01f,.061f,depth)
       *(1.f-smoothstep(.37f,1.249f,radius));
   ripple+=boot/max(.1f,radius)*(.048f*wave*sin(radius*26.f-8.731f*t));
   r=.456f+.36f*drift;
  }else if(p.x>8.f&&p.x<20.f){
   const float2 heads[]={float2(12.916,14.574),float2(13.978,14.525),float2(12.865,15.628)};
   float froth=0.f;
   for(uint j=0;j<3;j++){
    float2 v=p.xz-heads[j];
    float d=max(.04f,length(v));
    float q=cos(d*32.f-t*13.f+r*1.1f)*.084f/(.311f+d*d);
    ripple+=q*(v/d);
    froth+=saturate(1.f-abs(d-.35f)*4.24f)*saturate((noise(v*27.f+t*4.24f)-.26f)*1.57f);
   }
   base+=float3(.46f,.479f,.49f)*froth;
   // A few millimetres of clear water over glass-seeded concrete.
   float2 seeds=(p.xz+ripple*.039f)*123.f;
   float grain=(hash(floor(seeds))-.5f)*.634f+(noise(seeds*.62f)-.5f)*.354f;
   float scatter=.192f+grain*.276f;
   ripple+=float2(grain,hash(floor(seeds.yx))-.5f)*.069f;
   base+=float3(.796f,.851f,.748f)*(scatter+noise(p.xz*67.f)*.115f);
  }
  else if(p.x< -390.f&&p.x> -437.f&&p.z>1136.f&&p.z<1188.f){
   // Outdoor pool. Trace through the disturbed water to a painted tile
   // bed and attenuate the markings in the deeper diving well.
   float2 axis=float2(-.18223956f,.98325416f);
   float2 q=turn(p.xz-float2(-413.21123f,1162.11352f),axis);
   float depth=1.741f+1.828f*(1.f-smoothstep(-13.2f,-8.2f,q.x));
   ripple*=.713f;
   ripple+=float2(.021f*sin(p.z*11.f-t*1.47f),.017f*sin(4.f*st.x+2.f*t));
   float3 a=refract(normalize(p-f.eyeTime.xyz),normalize(float3(ripple.x,1.f,ripple.y)),.7502f);
   float2 floorP=q+turn(a.xz,axis)*(depth/max(.064f,-a.y));
   float panel=abs(fract(floorP.x/2.22f)-.5f)*2.22f;
   float mark=1.f-smoothstep(.092f,.148f,panel);
   mark*=1.f-smoothstep(9.54f,9.66f,abs(floorP.y));
   mark=max(mark,(1.f-smoothstep(.061f,.154f,abs(abs(floorP.y)-9.6f)))*(1.f-smoothstep(.355f,.445f,panel)));
   float2 tiles=abs(fract(floorP*4.923f)-.5f);
   float lines=smoothstep(.43f,.493f,max(tiles.x,tiles.y));
   float wave=.436f*sin(floorP.x*13.34f+t*1.47f+2.899f*r);
   float rip=sin(floorP.y*17.942f+t*.954f+wave*2.41f)+cos(floorP.x*10.363f+1.33f*t+wave);
   float caustic=pow(max(0.f,1.f-abs(rip)*1.721f),2.3f);
   float3 ceramic=mix(float3(.356f,.778f,.794f),float3(.014f,.132f,.173f),mark)*(1.f-.116f*lines+.25f*caustic);
   float side=max(abs(floorP.x)-17.762f,abs(floorP.y)-11.423f);
   float fog=1.f-exp(-.255f*depth/(-a.y));
   base=mix(ceramic,float3(.025f,.38f,.506f),fog);
   base=mix(base,float3(.19f,.615f,.632f),smoothstep(-.039f,.073f,side));
   r=.478f+.127f*r;
  }
  n=normalize(n+float3(ripple.x,0,ripple.y));
  base=base*(.762f+.267f*r)+float3(.125,.17,.216)*pow(saturate(cos(10*r)),27.f);
 }
 if(tableMaterial(m))tableSurface(i.uv,m,base,n);
 if(m==139)walnutSurface(p,base,n,max(.00002f,length(fwidth(p.xz))));
 if(m==142&&abs(n.y)<.17f)subwayTile(p,base,n);
 if(m==140&&abs(n.y)<.15f)paintedBrick(p,base,n);
 if(m==143&&abs(n.y)<.15f)castConcrete(p,base,n);
 if(m==141){
  float2 q=float2(p.x+p.y*.43f,p.z+p.y);
  float amount=1.f-smoothstep(.00042f,.004f,length(fwidth(q)));
  base*=.967f+.067f*noise(q*24.f)+.098f*amount*(noise(q*496.f)-.5f);
 }
 float roughness=0.f;
 if(f.film.w>2.5f)roughness=dressSurface(p,uv,m,base,n,geometric,scans,arm,f.eyeTime.xyz);
 // Irregular thickness in old leaded glazing. The optical slope is
 // anchored in wall space, including across the small fanlight panes.
 if(m==16&&i.uv.x< -30.f&&!hinged(i.uv)){
  float3 side=float3(n.z,0,-n.x);
  float2 v=float2(dot(side,p),p.y);
  float fade=1.f-smoothstep(15.f,47.f,length(i.fromEye));
  float2 a=v*float2(7.71f,2.46f);
  float2 ripples=float2(noise(a),noise(a.yx+33.f))-.5f;
  float grain=noise(29.f*v)*.5f+noise(6.3f*v)*.5f;
  base*=1.f+.148f*(grain-.5f)*fade;
  n=normalize(n+(side*ripples.x+float3(0,ripples.y,0))*(.072f*fade));
  // Ordinary glass has no scanned roughness. Reserve the fractional
  // channel for the optical model, including on the faster presets.
  roughness=.75f;
 }
 GPixel o;
 o.dye=half4(half3(base*.82f),m==147?half(glint):i.color.a*.85h);
 if(i.mat==166||i.mat==167)roughness=.36f;
 // Only a finished floor receives the clear coat. Dark sashes,
 // tables and structural members share the same maple base material.
 bool oak=i.mat==144;
 bool maple=i.uv.y>=99.f&&i.uv.y<150.f&&p.x< -140.f&&p.z>480.f;
 int surface=m==80&&(oak||maple)&&n.y>.976f?162:m;
 o.shape=half4(half3(n),half(float(surface)+.5f*(blade(m)?scatter:roughness)));
 o.motion=i.drift;
 if(i.detail==railPose){
  // The lighting pass adds camera motion at this pixel. Cancel that
  // exact projection, including its fallback behind the old camera.
  float3 at=i.fromEye+(f.eyeTime.xyz-f.pastEye.xyz);
  float4 now=projectPast(at,f),before=projectPast(at-float3(float2(i.drift),float(i.travelZ)),f);
  float2 projected=now.w>.005f?pixelUV(now):i.position.xy*f.viewRect.zw+2.f;
  o.motion=half2((before.w>.005f?pixelUV(before):float2(2))-projected);
 }
 return o;
}

#include "Fountain.metal"
#include "OldUnion.metal"
#include "Stanford.metal"
#include "Grove.metal"
#include "Meadow.metal"

// One optical interface, with a full 3D normal for pitched skylights.
// Keep the nearest panel using tile-local colour reads. The room behind
// the panel keeps its opaque depth, motion and ambient occlusion.
fragment Pane shopGlass(Draw i [[stage_in]],constant Frame& f [[buffer(1)]],uint2 old [[color(3)]]){
 if(i.fade<1.h&&absent(i.fade,fract(dither(i.position.xy)+f.shake.z*(7.f/16.f))))discard_fragment();
 float3 v=i.fromEye;
 float3 n=normalize(float3(i.norm));
 // Byte 77 denotes a turned or cut glass object. Keep both faces
 // visible when peering down into a bowl, including its far wall.
 bool curved=abs(i.color.g-half(77.f/255.f))<.001h;
 bool structural=i.color.g>.5h||curved;
 if(dot(n,v)>=0){
  if(!structural)discard_fragment();
  n=-n;
 }
 uint dist=uint(clamp(round(160.f*dot(v,f.forward.xyz)),1.f,65535.f));
 if(old.x && (old.x&65535u)<=dist)discard_fragment();
 uint3 q=uint3(round(n*511.f+511.f));
 uint coating=uint(round(255.f*float(i.color.r)));
 // The blue channel stores the fraction of frosted interlayer in vertical
 // sun screens. Preserve the nearest surface and the eye-space depth.
 uint frit=uint(round(127.f*float(i.color.b)));
 // On a moving door the sign stores the direction of motion. It must
 // not change the optical treatment on only one half of the opening.
 bool tinted=i.uv.x< -1.5f&&!hinged(i.uv);
 uint blue=uint(round(255.f*float(i.color.b)));
 if(curved&&blue>=232u&&blue<240u){
  // Through the shoulder a ray can enter the water without passing
  // through the mouth. Include the offset through 2.85 mm of glass.
  float3 ray=normalize(v);
  float3 wall=refract(ray,n,.657895f);
  wall*=.00285f/max(.3f,-dot(wall,n));
  float t=(float(i.color.r)*.16f+wall.y)/max(.00001f,-ray.y);
  float2 hit=(i.uv*.046f+wall.xz+t*ray.xz)/.046f;
  coating=29u;
  frit=0u;
  if(ray.y<0.f&&t>0.f&&length_squared(hit)<.884f){
   float a=length_squared(hit)>.000001f?atan2(hit.y,hit.x):0.f;
   coating=uint(clamp(round(127.5f+a*40.58451f),0.f,255.f));
   frit=uint(round(127.f*length(hit)));
   // Retain XZ of the first interface for reflections. Mark the
   // horizontal waterline and use its depth in the transmission pass.
   q.y=1016u|(blue-232u);
   dist+=uint(round(160.f*dot(wall+t*ray,f.forward.xyz)));
   structural=false;
   tinted=true;
  }
 }else if(curved&&(blue==255u||(blue>=240u&&blue<248u))){
  // A submerged wall needs the direction to its axis and the height
  // above the heel. On the horizontal surface encode radius instead.
  float2 radius=i.uv;
  float a=dot(radius,radius)>.000001f?atan2(radius.y,radius.x):0.f;
  coating=uint(clamp(round(127.5f+a*40.58451f),0.f,255.f));
  frit=uint(round(127.f*saturate(abs(n.y)>.969f?length(radius):float(i.color.r))));
  tinted=true;
  if(blue!=255u){
   // The vertical cylinder and horizontal water have exact Y normals.
   // This leaves three bits free for the bottle's fill level. Bit 24 is
   // redundant on curved glass and distinguishes it from a tumbler.
   structural=false;
   q.y=(q.y&~7u)|(blue-240u);
  }
 }
 return {uint2(dist|(coating<<16)|(uint(structural)<<24)|(frit<<25),q.x|(q.y<<10)|(q.z<<20)|(tinted?0x40000000u:0u)|(curved?0x80000000u:0u))};
}

// Sky, sky light and distance falloff share one scene-linear palette.
inline float3 viewRay(float2 uv,constant Frame& f){
 float2 t=(uv-.5f-f.shake.xy)*float2(2,-2);
 return f.forward.xyz+t.x*f.right.xyz+t.y*f.up.xyz;
}
inline float eyeZ(float depth,constant Frame& f){return f.proj.y/(depth+f.proj.x);}
// Low sun and high sky are separate light sources. A deep scattering
// column just above the ridge warms the west while east-facing streets
// see a thinner peach band above the blue-grey shadow of the earth.
inline float3 air(float3 v,constant Frame& f){
 float elevation=max(0.f,v.y+.023f);
 float mu=saturate(dot(v,f.sun.xyz));
 float west=sqr(saturate(.5f+.5f*dot(v.xz,f.sun.xz)));
 float toward=west*west;
 float amber=smoothstep(.12f,1.f,f.mood.y);
 float bank=exp2(-68.f*sqr(elevation-.135f));
 float3 band=float3(.209f,.081f,.073f)*bank*(1.f-toward);
 if(f.mood.x>.5f){
  float3 cold=float3(.013f,.046f,.148f);
  float3 glow=mix(float3(.109f,.187f,.371f),float3(1.153f,.446f,.179f),toward);
  float3 twilight=mix(cold,glow,exp2(-8.35f*elevation));
  twilight+=float3(.18f,.054f,.097f)*bank*west;
  return twilight+.57f*band;
 }
 float3 rim=mix(mix(float3(.893f,1.116f,1.31f),float3(1.049f,.796f,.798f),amber),f.horizon.rgb,toward);
 float optical=exp2(-(4.63f+1.665f*amber-1.173f*west)*elevation);
 float3 sky=mix(f.zenith.rgb,rim,optical);
 float3 glow=mix(float3(1,.892,.778),float3(1,.579,.262),amber);
 sky+=glow*f.day.r*(.108f*pow(mu,2.6f)+.177f*pow(mu,10.f));
 return sky+band*amber;
}
#include "Clouds.metal"
// One source of scattered light for distant buildings, tree crowns,
// hills and the valley between them. This keeps a sunlit canopy from
// ending at a horizontal seam against a much darker foothill.
inline float againstSun(float3 ray,constant Frame& f){
 float u=saturate(dot(ray,f.sun.xyz));
 return sqr(sqr(sqr(u)));
}
inline float3 airborne(float3 ray,float d,float sun,constant Frame& f){
 float3 low=f.fog.rgb*float3(.817f,.899f,.979f);
 float3 high=air(ray,f)*(.416f+.061f*f.mood.x);
 float3 glare=mix(float3(1,.821f,.591f),float3(.878f,.506f,.216f),f.mood.y);
 return mix(low,high,smoothstep(95.f,1560.f,d))+glare*(sun*.237f*f.day.r);
}
float3 atmosphere(float3 color,float3 ray,float d,constant Frame& f){
 float against=againstSun(ray,f);
 float dist=max(0.f,d-2.f);
 // Leave openings between the trees clear, then blend up to the
 // valley layer. The effect is strongest against a low western sun.
 float density=(.000581f+.000214f*f.mood.y)*mix(1.f,1.46f,smoothstep(85.f,416.f,dist));
 float extinction=density*(min(dist,465.f)+max(0.f,dist-465.f)*.49f);
 float haze=1.f-exp(-extinction*(1.f+.694f*against));
 return mix(color,airborne(ray,dist,against,f),haze);
}
#include "Horizon.metal"
#include "Vista.metal"
float3 skyColor(float3 ray,constant Frame& f,texture3d<half> clouds){
 float sun=saturate(dot(ray,f.sun.xyz));
 float3 sky=cirrus(air(ray,f),ray,f.eyeTime.xyz,f);
 float4 fog=cumulus(ray,f.eyeTime.xyz,clouds,f,false);
 sky=sky*(1-fog.a)+fog.rgb;
 float spread=pow(sun,41.f)*.48f+pow(sun,366.f)*1.12f+pow(sun,2301.f)*4.84f+smoothstep(.999977f,.999995f,sun)*27.f;
 sky+=float3(1,.792,.544)*spread*(1.f-f.mood.x)*(1.f-fog.a*.954f);
 sky=mix(air(float3(ray.x,-.025f,ray.z),f),sky,smoothstep(-.092f,.028f,ray.y));
 return sky;
}
#include "Daylight.metal"
// Tent filtering on stabilized cascades, rotated with the sample pattern.
float pcf(depth2d<float> map,float4x4 light,float3 wp,float size,float bias,float theta){
 float4 clip=light*float4(wp,1);
 float2 uv=pixelUV(clip);
 if(any(abs(uv-.5f)>.498f))return .784f;
 float2 v=float2(cos(theta),sin(theta))*size;
 float z=clip.z-bias;
 float k=map.sample_compare(depthTest,uv,z)*2;
 k+=map.sample_compare(depthTest,uv+v,z);
 k+=map.sample_compare(depthTest,uv-v,z);
 float2 w=float2(-v.y,v.x);
 k+=map.sample_compare(depthTest,uv+w,z);
 k+=map.sample_compare(depthTest,uv-w,z);
 return k/6.f;
}
float shadowAt(float3 p,float3 n,float d,float incidence,bool canopy,bool skin,float theta,constant Frame& f,depth2d<float> A,depth2d<float> B){
 float slope=1-abs(incidence);
 float3 off=canopy?f.sun.xyz*.048f:n*sign(incidence)*(.009f+.032f*slope);
 // The wrapped skin diffuse term stays lit slightly past the terminator.
 // Reversing normal bias there used to cut a sharp stripe across a cheek.
 if(skin)off=n*.011f+f.sun.xyz*(.014f+.007f*slope);
 float factor=smoothstep(33.f,44.f,d);
 float a=1,b=1;
 bool soft=f.film.w>2.5f&&!canopy&&(skin||incidence>.085f);
 if(soft&&factor<1)a=penumbra(A,f.lightA*float4(p+off,1),theta,.000021f+.000027f*slope,false);
 else if(factor<1)a=pcf(A,f.lightA,p+off,f.texels.x,.000019f+.000015f*slope,theta);
 if(soft&&factor>0&&d<72.f)b=penumbra(B,f.lightB*float4(p+off*3.8f,1),theta,.000075f+.000113f*slope,true);
 else if(factor>0)b=pcf(B,f.lightB,p+off*3.8f,f.texels.y,.000057f+.000108f*slope,theta);
 return mix(mix(a,b,factor),.616f,smoothstep(90.f,134.f,d));
}
// Folds in a leaf may stand just 5 mm above the ground, closer than the
// bias on the street shadow map. At walking distance test the first 13 cm
// of a sun ray against visible depth. Reject pixels outside the ground
// footprint of the ray to prevent silhouettes projecting across the road.
inline float2 closeRelief(float2 uv,float3 p,float z,float3 n,float theta,constant Frame& f,depth2d<float> depth){
 float3 light=f.sun.xyz;
 float2 v=float2(cos(theta),sin(theta));
 float2 step=float2(.5,-.5)*(f.clip*float4(light,0)).xy;
 float dw=dot(light,f.forward.xyz);
 float3 origin=p-f.eyeTime.xyz;
 float2 d=step-(uv-.5f)*dw;
 float jitter=.48f*v.y+.5f,shadow=0;
 float minHeight=max(.00184f,1.422f*z*f.viewRect.w);
 float occ=0;
 for(int j=0;j<10;j++){
  float t=(float(j)+jitter)*.1f;
  float len=.0024f+.128f*t*t;
  float2 rayUV=uv+d*(len/(z+dw*len));
  float hit=eyeZ(depth.sample(pointClamp,rayUV),f);
  float gap=z+dw*len-hit;
  float sense=smoothstep(minHeight,minHeight+.00371f,gap)*(1-smoothstep(.024f,.082f,gap));
  shadow=max(shadow,sense);
  // The much smaller second spiral also picks up mutual shading inside
  // a pile on an already shaded path. Use actual texel centres for depth.
  float radius=.041f*(.139f+.861f*t);
  float2 xy=uv+v*(radius/z)*float2(.5625,1);
  xy=(floor(xy*f.viewRect.xy)+.5f)*f.viewRect.zw;
  float3 delta=viewRay(xy,f)*eyeZ(depth.sample(pointClamp,xy),f)-origin;
  float r2=dot(delta,delta);
  float a=saturate(dot(n,delta)*rsqrt(r2+.00001f)-.091f);
  occ+=a*saturate(1-r2*133.33f);
  v=float2(-.73737f*v.x-.67549f*v.y,.67549f*v.x-.73737f*v.y);
 }
 float fade=1-smoothstep(4.6f,9.f,z);
 return float2(1-.919f*fade*shadow,1-fade*min(.526f,.139f*occ));
}
#include "Contact.metal"
// Near-field obscurance. The sampling spiral changes phase per jittered frame.
float contact(float2 uv,float3 ray,float z,float3 n,float theta,constant Frame& f,depth2d<float> depth){
 if(z>74)return 1;
 float2 v=float2(cos(theta),sin(theta));
 float radius=min(1.81f,.451f+z*.082f);
 float span=min(99.f,radius*f.up.w/z);
 float occ=0;
 float3 src=ray*z;
 const int total=12;
 for(int j=0;j<total;j++){
  float k=(float(j)+.5f)/float(total);
  float2 st=uv+v*f.viewRect.zw*(2.f+span*k*k);
  float dz=eyeZ(depth.sample(pointClamp,st),f);
  float3 diff=dz*viewRay(st,f)-src;
  float r2=dot(diff,diff);
  occ+=saturate(dot(diff,n)*rsqrt(r2+.00009f)-.082f)*saturate(1-r2/(radius*radius));
  v=float2(-.73737f*v.x-.67549f*v.y,.67549f*v.x-.73737f*v.y);
 }
 return 1-min(.579f,occ*.119f)*(1-smoothstep(44.f,74.f,z));
}
float3 distant(float3 p,float3 r,constant Frame& f){
 float2 w=r.xz+p.xz*.005f;
 float canopy=smoothstep(.21f,.66f,r.y+noise(w*5.f)*.26f+noise(w*31.f+r.y*11.f)*.19f);
 float3 cloud=float3(.069,.0701,.0521)+float3(.192,.102,.038)*noise(w*33.f+r.y*11.f);
 return mix(cloud*(1-.66f*f.mood.x),air(r,f),canopy);
}
#include "Gallery.metal"
#include "Aquarius.metal"
#include "Fixtures.metal"
#include "Tumbler.metal"
#include "CalUnder.metal"
// The contact map is always two texels per metre. Its southern edge
// follows the staged streets, so use the dimensions of the supplied art.
inline float2 contactUV(float2 p,texture2d<half> scatter){
 // The Terrace adds 1664 texels to the west of older contact maps.
 const float origin=scatter.get_width()>5248?2048.f:1216.f;
 return (p+float2(origin,960))/(.5f*float2(scatter.get_width(),scatter.get_height()));
}
// Shared by surface pixels and secondary rays. Keep one compiled copy
// of each lighting function. Inlining them into every glass, water and
// metal branch also slowed pixels that never entered those branches.
__attribute__((noinline)) float3 directLight(float3 p,float3 n,float3 eye,float3 pigment,float ao,int m,float shade,float caustic,float dist,float4 bounced,float blocked,constant Frame& f,texture2d<half> scatter,texture3d<half> volume,device const uint* fixtures){
 if((m==87||m==90)&&p.z< -60.f)return aqPicture(m,p,dist,f);
 if(m>=87&&m<=91)return galleryEmission(m,p,dist,f);
 float3 base=toLinear(pigment);
 float incidence=dot(f.sun.xyz,n),ndotl=saturate(incidence);
 float height=saturate(.5f+.5f*n.y);
 float3 soil=f.sky.rgb*float3(.534,.412,.298)+f.day.rgb*.054f;
 float3 hemi=mix(soil,f.sky.rgb,height);
 float3 ambient=mix(hemi,bounced.rgb+hemi*.106f,bounced.w*.844f)*sqr(ao);
 float3 direct=f.day.rgb*ndotl*shade*min(1.f,1.18f*ao);
 if(p.y<5.f&&p.y>-.25f){
  float3 spot=float3(scatter.sample(linearClamp,contactUV(p.xz,scatter)).rgb);
  float ambientShadow=(1-spot.r)*(1-smoothstep(.072f,1.716f,p.y));
  ambient*=1-ambientShadow*(.862f-.451f*bounced.w);
  direct*=1-ambientShadow*.431f;
  ambient+=spot.g*float3(1.5,.68,.179)*sqr(f.mood.z)*(1-smoothstep(2.55f,4.79f,p.y));
  // Extra light on merchandise beneath the gallery roof. Contact and
  // normal terms keep the undersides of the fittings and shelves dark.
  if(spot.b>.001f&&p.y>.267f&&p.y<3.16f){
   float head=1.f-smoothstep(3.005f,3.16f,p.y);
   float pool=spot.b*head*(1.f-.819f*ambientShadow);
   float sheen=pow(saturate(dot(n,normalize(eye+float3(.03f,1,-.07f)))),24.f);
   ambient+=float3(.989f,.945f,.865f)*ao*pool*(.413f+.667f*height+.273f*spot.b+sheen*(m==17||m==19?.642f:m==128?.371f:.057f));
  }
 }
 if(leaf(m)||m==33||m==34){
  float trans=pow(saturate(dot(-eye,f.sun.xyz)),4.45f);
  float3 sky=f.sky.rgb*mix(.549f,1.f,height)*float3(1.02,1,.95);
  float3 spill=f.day.rgb*(.39f+.65f*ndotl+.64f*trans+.261f*max(-incidence,0.f))*(shade*.891f+.109f);
  float local=blade(m)?smoothstep(.32f,1.1f,p.y):m>=32?.281f:1.f;
  ambient=mix(ambient,sky*ao*ao,local);
  direct=mix(direct,spill*ao,local);
  base*=1.f+.18f*trans;
 }
 if(m==76){
  float3 scatter=float3(.428f,.316f,.244f);
  float3 wrap=saturate((incidence+scatter)/(1.f+scatter));
  direct=f.day.rgb*wrap*shade*min(1.f,1.121f*ao);
  ambient+=float3(.172f,.136f,.117f)*(.162f+.823f*height)*ao;
  float edge=pow(1-saturate(dot(eye,n)),3.12f);
  ambient+=float3(.157f,.091f,.05f)*edge*ao;
 }
 if(m==129){
  float fuzz=pow(1.f-saturate(dot(eye,n)),3.6f);
  float rim=saturate(dot(-eye,f.sun.xyz));
  ambient+=f.sky.rgb*(.135f+.373f*fuzz)*ao;
  direct+=f.day.rgb*shade*(.071f+.47f*fuzz*(.7f+rim));
 }
 if(m==75||m==77){
  float fuzz=pow(1-saturate(dot(eye,n)),2.73f);
  ambient+=f.sky.rgb*(.047f+.141f*height+fuzz*.462f)*ao;
  direct+=f.day.rgb*(.28f*shade*fuzz*ndotl);
 }
 // Diffuse contribution of the ceiling tracks and the light boxes on
 // either side of the walk-in sales floor. Same lighting in reflections.
 float aisle=abs(p.x-257.f);
 if(aisle<6.51f&&p.z>10.16f&&p.z<49.36f&&p.y<7.85f){
  float falloff=smoothstep(10.16f,13.52f,p.z);
  float spot=.65f+.35f*cos(1.992f*(p.z-13.57f));
  float shelf=smoothstep(3.4f,5.9f,aisle)*(1.f-smoothstep(.2f,2.88f,abs(p.y-1.6f)));
  float wash=.119f+.164f*height+.245f*shelf+.129f*spot+.171f*f.mood.z;
  float occlusion=1;
  if(p.y<1.066f){
   occlusion=float(scatter.sample(linearClamp,contactUV(p.xz,scatter)).r);
   occlusion=mix(.212f+.788f*occlusion,1.f,smoothstep(.17f,1.f,p.y));
  }
  ambient+=float3(1.065f,1.01f,.916f)*ao*falloff*wash*occlusion;
  if(m==79||m==80)direct*=.64f;
 }
 // The volume contains hemispherical sky visibility and the diffuse
 // contribution from static luminous geometry in the first 9 m above
 // grade. Bias the sample toward the visible side of a thin wall.
 if(p.y<9.4f&&p.y>-.21f&&!leaf(m)&&dist<95.f){
  float3 q=(p+n*.252f-f.probe.xyz)/f.probe.w;
  float cell=f.probeGrid.z,depth=f.probeGrid.w;
  float2 size=f.probeGrid.xy*cell;
  float2 edges=min(q.xz,size-q.xz);
  float taper=smoothstep(0.f,9.f,min(edges.x,edges.y))*saturate(min(q.y,depth-q.y)*.54f)*(1-smoothstep(72.f,95.f,dist));
  if(taper>.0001f){
   uint2 tile=uint2(floor(q.xz/cell));
   uint4 page=uint4(float4(volume.read(uint3(tile,0)))*255.f+.5f);
   float4 light=float4(0,0,0,1);
   if(page.w){
    float2 xz=float2(page.xy)*(cell+2.f)+1.f+q.xz-float2(tile)*cell;
    float y=1.f+float(page.z)*depth+clamp(q.y,.5f,depth-.5f);
    float3 uvw=float3(xz,y)/float3(volume.get_width(),volume.get_height(),volume.get_depth());
    float4 value=float4(volume.sample(linearClamp,uvw));
    light=page.w==1?value:float4(0,0,0,value[(page.w-2u)&3u]);
   }
   float closed=1.f-smoothstep(.013f,.961f,light.a);
   ambient*=1.f-(.406f-.292f*bounced.w)*closed*taper;
   float3 source=light.rgb*light.rgb*4.f;
   // Large clusters (the chandelier showroom and marquee in particular)
   // occupy many cells. Compress their combined fluence, preserving hue.
   float peak=max(source.x,max(source.y,source.z));
   source=mix(source,float3(dot(source,float3(.283,.612,.105))),.118f)*(1.282f/(1.f+1.426f*peak));
   float gain=(.565f+.617f*height)*(.451f+.373f*closed+.297f*f.mood.z);
   ambient+=float3(.057,.043,.032)*ao*taper*closed;
   float metallic=m==17||m==19?.164f:.031f;
   float shine=metallic*pow(saturate(dot(n,normalize(eye+float3(0,1,.013)))),12.f);
   ambient+=source*(gain*taper*ao+.72f*shine);
  }
 }
 // Shop windows along El Palo Alto Avenue. The coordinate frame follows
 // the shopfront, including the brass heads under GreenRow's ceiling tracks.
 if(p.x> -420.f&&p.x< -382.f&&p.z>570.f&&p.z<610.f&&p.y>.26f&&p.y<3.09f){
  const float2 frame=float2(.83315947f,.55303282f);
  float2 uv=turn(p.xz+float2(406.4615f,-590.0242f),frame);
  if(abs(uv.x)<6.35f&&uv.y<.015f&&uv.y> -13.63f){
   float2 step=float2(2.05067f,2.47636f);
   float2 cell=float2(1.02533f,-1.385f);
   float2 offset=(.5f-fract((uv-cell)/step+.5f))*step;
   float2 ray=turn(offset,float2(frame.x,-frame.y));
   float3 dir=normalize(float3(ray.x,max(.17f,2.751f-p.y),ray.y));
   float cone=exp(-1.51f*dot(offset,offset));
   float3 track=float3(.826f,.793f,.747f)*(.265f+.63f*cone)*saturate(.28f+dot(n,dir));
   float window=(1.f-smoothstep(0.f,7.19f,-uv.y))*(1.f-.743f*f.mood.z);
   float tint=saturate(.619f+.51f*dot(n,float3(-frame.y,.116f,frame.x)));
   float head=smoothstep(2.241f,3.02f,p.y);
   float edge=smoothstep(-.041f,.411f,-uv.y);
   float3 windowLight=float3(.581f,.611f,.658f)*window*(.316f+.623f*tint);
   float3 wash=float3(.267f,.23f,.182f)*(.57f+.543f*height+.447f*head);
   float edgeLight=smoothstep(4.11f,6.321f,abs(uv.x));
   float gloss=(m==17||m==19?.373f:m==14||m==18?.084f:.019f)*pow(saturate(dot(n,normalize(dir+eye))),34.f);
   ambient+=edge*((track+windowLight+wash+float3(.193f,.164f,.127f)*edgeLight)*ao+gloss);
  }
 }
 // 575 Miishien. Brass pendants around the central archway and narrow
 // wall washers over the walnut relief. Fade inside the glass line so
 // neither the apron nor actors on University pick up restaurant light.
 if(p.x>230.055f&&p.x<238.155f&&p.z>12.441f&&p.z<27.49f&&p.y>.138f&&p.y<5.363f){
  float x=p.x-234.105f,z=p.z-12.441f;
  float mask=smoothstep(.0f,.69f,z)*(1.f-smoothstep(14.72f,15.06f,z));
  float room=mask*(1.f-.178f*f.mood.x);
  float radius=x<0.f?-1.998f:2.598f;
  float t=x<0.f?1.40f:1.312f;
  float dz=(.5f-fract((z-t)/2.851f+.5f))*2.851f;
  float3 ray=float3(radius-x,3.949f-p.y,dz);
  float3 v=normalize(ray+float3(0,.0001f,.0001f));
  float spot=exp(-.492f*dot(ray.xz,ray.xz));
  float facing=saturate(.253f+dot(n,v));
  float front=(1.f-smoothstep(0.f,6.041f,z))*(1.f-.885f*f.mood.x);
  float panel=smoothstep(3.29f,3.933f,x)*(1.f-smoothstep(5.527f,5.954f,z));
  float dy=3.011f-p.y;
  float step=(.5f-fract((z-.747f)/1.276f+.5f))*1.276f;
  float cone=exp(-sqr(step/max(.096f,.204f+.249f*dy))-sqr((dy-.379f)*1.73f));
  float pools=panel*cone*smoothstep(-.023f,.166f,dy);
  float3 warm=float3(.915f,.794f,.648f)*(.086f+.371f*spot*facing+.124f*height);
  float3 light=warm+float3(1.26f,1.f,.762f)*pools+front*float3(.137f,.155f,.194f)*saturate(.46f-n.z);
  float spec=pow(saturate(dot(n,normalize(v+eye))),31.f);
  float glass=smoothstep(2.82f,3.3f,p.y)*smoothstep(2.18f,3.7f,x);
  float specular=(m==17||m==19?.476f+.97f*glass:m==14||m==18?.203f:.029f)*spec;
  ambient+=ao*room*(light+float3(1.f,.904f,.794f)*specular);
 }
 // The recessed light strip and the row of downlights above 170.
 if(p.x> -38.448f&&p.x< -32.294f&&p.y>.128f&&p.y<3.048f&&p.z>11.735f&&p.z<33.257f){
  float x=p.x+35.76f;
  float2 off=float2(-.347f-x,(.5f-fract((p.z-12.255f)/1.438f+.5f))*1.438f);
  float3 source=normalize(float3(off.x,max(.18f,2.981f-p.y),off.y));
  float spot=exp(-.846f*dot(off,off));
  float wash=smoothstep(1.66f,2.74f,-x)*(.471f+.523f*height);
  float3 cove=float3(1.21f,.96f,.617f)*wash;
  float3 down=float3(.972f,.88f,.781f)*(.136f+.417f*spot)*saturate(.227f+dot(source,n));
  float3 bar=float3(.29f,.314f,.371f)*smoothstep(.44f,1.49f,x)*saturate(.41f+n.y*.56f-n.x*.72f);
  float gloss=(m==19?.397f:m==17?.304f:m==94||m==96||m==176||m==180||m==97||m==163||m==164||m==80?.149f:.036f);
  float spec=pow(saturate(dot(n,normalize(source+eye))),38.f);
  ambient+=ao*(cove+down+bar+float3(.059f,.044f,.042f))+float3(1.f,.94f,.87f)*gloss*spec;
 }
 // Spotlights in the bike shop pick out the display wall and repair bench.
 if(p.x> -34.831f&&p.x< -24.522f&&p.z< -11.967f&&p.z> -33.06f&&p.y<4.562f&&p.y>.13f){
  float2 q=p.xz+float2(29.661,11.47);
  float cell=1.709f;
  float dz=(.5f-fract((q.y+1.901f)/cell+.5f))*cell;
  float x=q.x< -2.4f?-3.047f:q.x<0.f?-1.526f:q.x<2.1f?1.119f:3.028f;
  float dx=x-q.x;
  float3 u=normalize(float3(dx,3.56f-p.y,dz));
  float spot=exp(-.63f*(dx*dx+dz*dz));
  float wall=smoothstep(3.5f,4.87f,abs(q.x))+smoothstep(17.f,21.1f,-q.y);
  float3 wash=float3(.904f,.818f,.703f)*(.149f+.51f*spot+.548f*wall)*(.235f+.764f*saturate(dot(n,u)+.184f));
  float3 diffuse=float3(.094f,.101f,.129f)+.064f*height;
  float highlight=(m==17||m==19||m==95?.437f:.08f)*pow(saturate(dot(n,normalize(u+eye))),52.f);
  ambient+=ao*(diffuse+wash)+highlight;
 }
 // Diffuse and specular light in the restaurant. The track lights form
 // two stripes either side of the long trellis, with a warmer table wash.
 if(p.z< -11.53f&&p.z> -34.5f&&p.x> -24.27f&&p.x< -9.328f&&p.y<3.9f&&p.y>.105f){
  float rad=length(p.xz+float2(12.269,14.528));
  bool lobby=rad<2.62f;
  if(lobby||p.z< -16.f||p.x< -15.062f){
   float2 s=p.xz+float2(12.574f,19.54f);
   float k=smoothstep(16.f,19.f,-p.z);
   float2 step=mix(float2(1.861f,2.082f),float2(5.876f,2.197f),k);
   float2 offset=mix(p.xz+float2(23.343f,12.387f),s+float2(2.938f,.31f),k);
   float2 v=(.5f-fract(offset/step+.5f))*step;
   float d=length(v);
   float3 toLight=normalize(float3(v.x,max(.23f,3.463f-p.y),v.y));
   float spot=.227f+.659f*exp(-.861f*d*d);
   float3 down=float3(1.22f,1.038f,.788f)*(.451f+.48f*spot*saturate(.327f+dot(toLight,n)));
   float wall=max(smoothstep(-19.f,-16.1f,p.z),smoothstep(-12.21f,-9.177f,p.x));
   float skylight=wall*(1.f-.721f*f.mood.z);
   float cone=1.f-smoothstep(1.57f,2.219f,rad);
   float3 diffuse=float3(.223,.214,.183)+float3(.172,.213,.252)*(cone+.341f*skylight);
   float soffit=smoothstep(2.25f,3.37f,p.y);
   // Smoothly transition to street light along the radiused junction.
   float apron=max(smoothstep(14.97f,15.331f,-p.x),smoothstep(16.029f,16.424f,-p.z));
   float room=max(apron,1.f-smoothstep(2.46f,2.673f,rad));
   ambient+=(diffuse+down*(.706f+.323f*soffit)+float3(.303,.219,.126)*smoothstep(13.871f,16.103f,-p.x)*k)*ao*(.704f*room);
   float gloss=(m==94||m==96||m==176||m==180||m==97||m==163||m==164||m==80||m==17||m==19)?.225f:.011f;
   ambient+=float3(1.31f,.96f,.689f)*pow(saturate(dot(n,normalize(toLight+eye))),39.f)*gloss;
  }
 }
 if(p.x< -9.536f&&p.x> -29.324f&&p.z>11.694f&&p.z<64.498f&&p.y<4.65f&&p.y>.116f){
  bool insideFront=p.z<34.f&&p.x>-24.184f&&p.z-p.x>25.503f;
  bool insideMid=p.z>=34.f&&p.z<45.44f&&p.x>-23.13f&&p.x< -14.78f;
  bool insideRear=p.z>=45.44f&&p.x< -10.54f;
  if(insideFront||insideMid||insideRear){
   float daylight=insideFront?1.f-smoothstep(0.f,6.f,min(-9.59f-p.x,p.z-11.827f)):0.f;
   float d=insideRear&&p.z>55.84f?.527f:.127f;
   ambient=ambient*(d+.638f*daylight)+exhibitionLight(p,n,f)*ao;
   direct*=daylight;
  }
 }
 // Keep the bounced component in the shadow of a pendant. The broad
 // ceiling term uses the same fixture field at a lower contrast.
 float3 localReflection=0;
 float visibility=1.f-.936f*blocked;
 ambient*=1.f-.384f*blocked;
 ambient+=frontLight(p,n,dist,f.mood.z,fixtures+fixtures[1])*(ao*(1.f-.519f*blocked));
 fixtureLight(p,n,eye,ao*visibility,m,ambient,localReflection,fixtures);
 if(p.x< -2032.f&&p.x> -2093.f&&p.z>917.f&&p.z<977.f)
  bookstoreDay(p,n,eye,ao*(1.f-.297f*blocked),m,f,ambient,localReflection);
 cardinalLight(p,n,eye,ao*(1.f-.28f*blocked),m,f,ambient,localReflection);
 unionWindows(p,n,eye,ao*(1.f-.235f*blocked),m,f,ambient,localReflection);
 wildWindows(p,n,eye,ao*(1.f-.234f*blocked),m,f,ambient,localReflection);
 if(m==139||m==141){
  float rim=pow(1.f-saturate(dot(eye,n)),4.f);
  float3 key=normalize(float3(-.22f,.84f,.53f));
  float sheen=pow(saturate(dot(n,normalize(eye+key))),23.f);
  localReflection+=float3(1.16f,1.01f,.883f)*ao*(m==139?.082f:.041f)*(.51f*rim+sheen);
 }
 if(p.x>9.95f&&p.x<22.964f&&p.z>87.729f&&p.z<91.248f&&p.y<3.605f){
  float3 flame=float3(1.0f,.749f,.465f);
  float2 site=float2(p.x-14.799f,p.z-89.374f);
  float gap=1.f-smoothstep(2.12f,3.955f,abs(site.x-1.91f));
  float bottle=smoothstep(89.897f,91.222f,p.z)*gap;
  float downlight=exp(-1.651f*sqr(.76f-abs(site.y)))*(.674f+.326f*cos((p.x-10.65f)*4.128f));
  ambient+=float3(.224f,.198f,.172f)*ao+flame*ao*(bottle*.702f+(.405f+.302f*n.y)*downlight);
  for(int i=0;i<2;i++){
   float3 D=float3(float(i)*3.821f-site.x,2.746f-p.y,-site.y);
   float3 lamp=normalize(D);
   float energy=2.853f/(1.622f+dot(D,D));
   ambient+=flame*ao*energy*(.227f+.841f*saturate(dot(n,lamp)));
   float3 ray=reflect(-eye,n);
   float t=D.y/(abs(ray.y)>.0001f?ray.y:.0001f);
   float halo=length(t*ray.xz-D.xz);
   float shiny=m==17||m==19?.424f:m==12&&n.y>.9f?.163f:.012f;
   if(t>.0f&&t<6.5f)localReflection+=flame*shiny*exp(-5.65f*sqr(halo-.74f))*saturate(1.f-t*.134f);
  }
 }
 if(m==76){
  // Roll off the diffuse floor of shop lights before combining it with
  // the sun and specular response. Keep the cheek contours under LEDs.
  float peak=max(ambient.r,max(ambient.g,ambient.b));
  ambient/=1.f+.441f*max(0.f,peak-.582f);
 }
 if(tableMaterial(m)){
  // Broad window fill and a grazing rim on the glazed bun and fruit.
  float3 card=normalize(float3(-.491f,.838f,.533f));
  float skew=.5f+.5f*dot(n,card);
  float rim=pow(1.f-saturate(dot(n,eye)),4.f);
  float3 lamp=float3(1.05f,.983f,.887f);
  ambient+=lamp*ao*(.084f+.291f*skew+.17f*rim);
  float spot=pow(saturate(dot(n,normalize(eye+card))),m==195?64.f:m==132?57.f:27.f);
  localReflection+=lamp*(m==195?.233f:m==196?.084f:m==174?.149f:m==175?.094f:m==132?.24f:m==130?.167f:m==134?.093f:.028f)*ao*spot;
  localReflection*=.35f+.65f*caustic;
 }
 if(m>=211&&m<=214){
  // The carriage is lit even on an evening run. The diffusers replace
  // most of the brown ground bounce on the underside of the roof, while
  // daylight and moving sun patches still come through the glass.
  float3 bounce=float3(.82f,.823f,.802f)*(.387f+.143f*height);
  ambient=mix(ambient,bounce*ao*ao,m==214?.82f:m==213?.68f:.64f);
  if(m==212){
   float top=pow(saturate(n.y),3.f);
   float edge=pow(1.f-saturate(dot(eye,n)),3.f);
   float spread=pow(saturate(dot(n,normalize(eye+float3(0,1.03f,0)))),21.f);
   localReflection+=ao*float3(.92f,.954f,1.f)*(.013f*edge+.006f*top+.017f*spread);
  }
 }
 float3 rgb=base*(ambient+direct)*caustic+localReflection;
 if(p.z>2482.f&&p.z<2648.f&&p.y<.20f&&p.x> -235.f&&p.x< -134.f)
  rgb=calUnderLight(p,n,rgb,base,ao);
 if(m==76){
  // Broad primary highlight and a much softer contribution from the sky.
  float sheen=pow(saturate(dot(n,normalize(eye+f.sun.xyz))),26.f)*shade;
  float high=pow(saturate(dot(n,normalize(eye+float3(.11,.963,.154)))),9.f);
  rgb+=(f.day.rgb*sheen*.033f+f.sky.rgb*high*.039f)*ao;
 }else if(m==181){
  // The oxidized surface blurs the sky into a broad lobe. Keep the
  // warm reflected gravel and the brighter sun separate from it.
  float3 r=reflect(-eye,n);
  float sky=smoothstep(-.22f,.51f,r.y);
  float3 lobe=mix(soil, f.sky.rgb,sky);
  float3 tint=float3(1.096f,.943f,.716f);
  float rim=pow(1.f-saturate(dot(n,eye)),3.3f);
  float glint=pow(saturate(dot(n,normalize(f.sun.xyz+eye))),81.f);
  rgb+=ao*(mix(ambient,lobe,.83f)*(.073f+.167f*rim)+f.day.rgb*shade*glint*.447f)*tint;
 }else if(m==17||m==15||m==39){
  float3 h=normalize(f.sun.xyz+eye);
  float spec=pow(saturate(dot(h,n)),m==17?94.f:56.f);
  rgb+=f.day.rgb*(spec*.34f*shade);
 }else if(m==2||m==3||m==38){
  float spec=pow(saturate(dot(n,normalize(f.sun.xyz+eye))),11.f);
  float w=sqr(1-saturate(dot(n,eye)));
  rgb+=spec*f.day.rgb*shade*.078f*(.335f+w);
 }
 if(p.y<.410f&&p.x> -235.86f&&p.x< -201.9f&&abs(p.z+111.463f)<1.923f){
  // Daylight filtered through the two panels of glass pavers in the
  // north passage, supplemented by the tube fittings on the south wall.
  float z=p.z+111.463f,h=p.y+2.944f;
  float dx=min(abs(p.x+218.934f),abs(p.x+213.589f));
  float well=exp(-sqr(dx*.612f)-sqr(z*.358f))*(.41f+.13f*h);
  float rail=max(0.f,abs(p.x+218.804f)-13.631f);
  float fall=exp(-.67f*abs(z-1.56f)-.85f*abs(h-2.016f)-rail*1.25f);
  float blend=smoothstep(-235.812f,-233.732f,p.x)*(1-smoothstep(-203.966f,-201.941f,p.x));
  float3 light=float3(.85f,.928f,1.0f)*well+float3(.34f,.241f,.171f)*(.408f+fall*1.82f);
  rgb+=base*light*ao*blend;
 }
 if(p.y<1.56f&&p.x> -212.f&&p.x< -188.f&&p.z>412.f&&p.z<424.f){
  // Homer Avenue. Continuous indirect coves at the blue tile frieze,
  // individual shielded lamps and two pairs of daylight wells.
  float2 d=p.xz-float2(-210.576,415.826);
  float u=dot(d,float2(.980892,.194551));
  float t=abs(dot(d,float2(-.194551,.980892)));
  float portal=smoothstep(-.39f,1.44f,min(u,21.336f-u));
  float side=2.7432f-t;
  float mask=portal*smoothstep(-.16f,.02f,side);
  if(mask>.001f){
   float z=p.y+1.046f;
   float row=(fract(u/1.778f)-.5f)*1.778f;
   float pool=exp(-sqr(row*2.08f)-sqr(side*.99f));
   float slot=exp(-abs(row)*8.6f-abs(side)*11.f)*smoothstep(.06f,1.26f,z)*(1-smoothstep(1.408f,1.572f,z));
   float strip=exp(-abs(side-.149f)*2.95f-abs(z-2.483f)*5.42f);
   float fill=exp(-abs(side-.388f)*1.27f-abs(z-2.19f)*1.97f);
   float falloff=1-smoothstep(.08f,2.03f,z);
   float power=.078f+.087f*fill+.247f*pool*falloff+.311f*slot+2.64f*strip;
   float dx=min(abs(u-7.55f),abs(u-16.682f)),dz=abs(t-1.882f);
   float sky=exp(-(.84f*sqr(dx)+sqr(dz*1.08f)));
   float well=sky*(.445f+.327f*height);
   float3 cool=well*(f.sky.rgb*.62f+f.day.rgb*.079f);
   float3 heat=power*float3(1.689,.871,.247);
   float3 cast=rgb*(.379f+.246f*shade)+base*(heat+cool)*ao;
   // A shallow sheen along the worn cycle lane catches the bright exit.
   if(z<.045f&&t<1.267f)cast+=.044f*pow(saturate(1.f-dot(n,eye)),4.f)*(cool+.49f*f.sky.rgb)*(.63f+.37f*noise(p.xz*11.f));
   rgb=mix(rgb,cast,mask);
  }
 }else if(abs(p.z)<48.5f&&p.y<3.115f&&p.x> -258.f&&p.x< -181.f){
  // The street passes at right angles under a pair of narrow covered
  // ramps. Model each light at the headwall separately from the rows
  // of overhead lights so the two pools meet where the path turns.
  float t=abs(p.z);
  float dx=min(abs(p.x+203.578f),abs(p.x+233.094f));
  float level=-5.637f+6.092f*saturate((t-12.346f)/(p.x>-218.f?34.334f:34.481f));
  float h=p.y-level;
  float roof=smoothstep(-254.f,-244.f,p.x)*(1-smoothstep(-194.f,-183.f,p.x));
  float road=roof*(1-smoothstep(10.56f,11.1f,t))*(1-smoothstep(-1.32f,-.559f,p.y));
  if(road>.001f){
   float row=(fract((p.x+246.304f)/10.9868f+.5f)-.5f)*10.9868f;
   float near=abs(t-4.232f);
   if(t>7.812f){
    row=(fract((p.x+247.808f)/4.938f+.5f)-.5f)*4.938f;
    near=abs(t-9.278f);
   }
   float pool=exp(-sqr(.412f*row)-sqr(.578f*near));
   float tube=exp(-sqr(.83f*row)-sqr(near*1.72f)-sqr((p.y+(t>7.812f?2.746f:1.09f))*1.9f));
   float panel=exp(-sqr(dx*.473f)-sqr((t-10.231f)*.731f)-sqr((p.y+2.842f)*.872f));
   float3 cast=rgb*.625f+base*ao*(float3(.152,.158,.168)+float3(1.11,.925,.669)*(.138f*pool+1.02f*tube+.318f*panel));
   rgb=mix(rgb,cast,road);
  }
  float inside=(1-smoothstep(1.19f,1.264f,dx))*smoothstep(10.018f,11.24f,t)*(1-smoothstep(45.822f,48.187f,t));
  inside*=smoothstep(-.104f,.028f,h)*(1-smoothstep(2.98f,3.193f,h));
  if(inside>.001f){
   float u=min(min(abs(t-12.06f),abs(t-16.707f)),min(abs(t-20.968f),abs(t-25.815f)));
   u=min(u,min(min(abs(t-30.462f),abs(t-34.78f)),min(abs(t-38.952f),min(abs(t-43.346f),abs(t-46.933f)))));
   float y=t<=34.669f?2.769f:1.101f+(t-34.669f)*.112f-level;
   float dist=sqr(u*.79f)+sqr(dx*.91f)+sqr((y-h)*.75f);
   float soft=1.f/(1.f+dist);
   float cone=smoothstep(.129f,.938f,2.942f-h)*exp(-.483f*dist);
   float3 led=float3(1.12f,.968f,.761f)*(.069f+.534f*soft+.158f*cone);
   rgb=mix(rgb,rgb*.87f+led*base*ao,inside);
  }
 }else if(p.y<-.23f&&p.z<2400.f){
  float down=1-smoothstep(-3.2f,-.21f,p.y);
  float roof=smoothstep(-211.f,-193.f,p.x)*(1-smoothstep(-175.f,-155.f,p.x));
  float inset=fract((p.x+200.46f)/6.96f+.5f)-.5f;
  float lum=.57f+.43f*(1-smoothstep(.01f,.52f,abs(inset)));
  rgb=mix(rgb,rgb*float3(.438,.412,.495)+base*float3(.39,.244,.127)*lum,down*roof);
 }
 if(p.x< -11.89f&&p.x> -40.94f&&abs(p.z+79.62f)<7.095f&&p.y<4.399f)
  rgb=aqLight(p,n,eye,m,ao,base,rgb,f);
 if(p.x< -1394.f&&p.x> -1438.f&&p.z>745.f&&p.z<782.f)
  rgb+=frostLight(p,n,f.mood.z)*base*ao;
 if(p.y>65.421f&&p.y<72.877f&&p.x< -1709.f&&p.x> -1724.f)
  rgb+=galleryLight(p,n,f.mood.z)*base*ao;
 if(p.y>5.981f&&p.y<68.165f&&p.x< -1680.f&&p.x> -1724.f&&p.z>850.f&&p.z<902.f)
  rgb+=towerLight(p,n,eye,base,f.mood.z)*ao;
 if(nearChurch(p))
  rgb=memorialLight(p,n,eye,base,rgb,m,ao*caustic,f.mood.z);
 if(nearBing(p))
  rgb=bingLight(p,n,eye,base,rgb,m,ao*caustic,f.mood.z,blocked);
 if(p.y>11.13f&&p.y<15.723f&&abs(p.x+2113.1f)<11.27f&&abs(p.z-822.5f)<10.76f)
  rgb+=base*unionLight(p,n,f.mood.z)*ao;
 if(p.y>13.226f&&p.y<17.12f&&abs(p.x+2232.71f)<11.39f&&abs(p.z-859.21f)<11.42f)
  rgb+=coffeeLight(p,n,eye,base,ao*caustic*sqrt(caustic),m,f.mood.z);
 if(p.y>12.62f&&p.y<17.099f&&abs(p.x+2214.f)<40.54f&&abs(p.z-842.88f)<37.65f)
  rgb+=base*retailUnionLight(p,n,eye,f.mood.z,m)*ao*caustic;
 if(nearGreenLibrary(p))
  rgb=greenLibraryLight(p,n,eye,base,rgb,m,ao*caustic,f.mood.z,f.eyeTime.w);
 if(nearAnderson(p))
  rgb=andersonLight(p,n,eye,base,rgb,m,ao*caustic,f.mood.z,blocked);
 if(m==145)rgb=base*roofRadiance(f);
 if(m==149){
  float v=f.eyeTime.w*6.43f+10.f*sin(p.x*35.f+p.z*29.f);
  rgb=toLinear(base)*(3.358f+.36f*sin(v)*cos(v*.663f)+1.13f*f.mood.z);
 }
 if(m==171||m==172)rgb=base*(1.077f+.56f*f.mood.z);
 if(m==20||m==22||m==42)rgb=base*(1.44f+1.63f*f.mood.z);
 if(m>=63&&m<=68){
  float u=fmod(f.eyeTime.w+(m>=66?18.f:0.f),36.f);
  int phase=u<13?2:u<16?1:0;
  rgb=(m-63)%3==phase?base*(3.248f+1.67f*f.mood.z)+.061f:base*.034f+rgb*.032f;
 }
 if((m>=69&&m<=72)||beaconIcon(m))rgb=base*(2.913f+f.mood.z);
 else if(m>=197&&m<=206)rgb=beaconOn(m,f)?base*(3.248f+1.67f*f.mood.z)+.061f:base*.034f+rgb*.032f;
 if(m==73){
  float illumination=smoothstep(.234f,.74f,f.mood.z);
  rgb=mix(rgb*.575f+.136f*base,base*float3(12.1f,9.78f,6.46f),illumination);
 }
 if(m==60)rgb=mix(rgb*.82f,base,.178f)+base*(.038f+(3.74f*f.mood.x+.307f*f.mood.y)*smoothstep(.76f,1.074f,pigment.b));
 if(m==61)rgb=mix(rgb,base,.146f)+base*(.036f+.582f*f.mood.x*smoothstep(.621f,.73f,pigment.r)+2.54f*smoothstep(.907f,1.05f,pigment.r));
 if(m==62)rgb*=.74f;
 if(m==40)rgb=base*(.672f+.49f*f.mood.z);
 // Black channel letters with translucent faces lit from within at dusk.
 if(m==81)rgb=mix(rgb*.023f+base*.004f,base*float3(3.97f,3.38f,2.86f),smoothstep(.393f,.669f,f.mood.z));
 if(m==45)rgb+=base*(.089f+.46f*f.mood.z);
 if(m==49){
  float water=noise(p.xz*33.53f+float2(p.y*47-f.eyeTime.w*9.78f,p.y*24+f.eyeTime.w*8.4f));
  float shear=pow(1.f-abs(dot(n,eye)),1.8f);
  float3 foam=mix(rgb,base,.366f+.285f*water);
  foam=mix(foam,air(-eye,f),.174f+.393f*shear);
  rgb=foam*(.281f+water*water*1.359f)+float3(.436f,.56f,.65f)*pow(abs(dot(n,eye)),9.f);
 }
 if(p.y<1.21f&&p.x>9.f&&p.x<20.f&&abs(p.x+p.z-30.784f)<1.27f){
  float2 u=float2(p.x-p.z+1.655f,p.x+p.z-30.287f)*.70710678f;
  float lateral=min(min(abs(u.x+4.76f),abs(u.x+1.532f)),min(abs(u.x-1.762f),abs(u.x-4.72f)));
  float d=sqr(lateral)+sqr(u.y-.385f)+sqr(p.y-.313f);
  rgb+=float3(.008,.181,.683)*smoothstep(.17f,.776f,f.mood.z)*.044f/(.032f+d);
 }
 return rgb;
}

using namespace raytracing;
inline float2 impactUV(device const Vertex* a,float2 s){
 return imageUV(float2(a[0].uv)*(1-s.x-s.y)+float2(a[1].uv)*s.x+float2(a[2].uv)*s.y);
}
#include "SurveyRays.metal"
struct Intersection{
 int k;float2 bary;float dist;
};
inline Intersection trace(float3 o,float3 v,float end,instance_acceleration_structure bvh,device const Vertex* tris,constant Frame& f,texture2d_array<half> maps,texture2d_array<half> signs,CampusImages survey){
 ray incoming(o,v,.022f,end);
 intersection_params params;
 params.assume_geometry_type(geometry_type::triangle);
 intersection_query<triangle_data,instancing> q;
 q.reset(incoming,bvh,0xff,params);
 // Opaque geometry is accepted by Metal. Test the actual silhouettes of the
 // alpha-masked sprays, so tree reflections show the street between leaves.
 // The instance ID holds the base of this run in the current
 // material buffer, even when a block was built on a previous street.
 while(q.next()){
  int prim=int(q.get_candidate_user_instance_id()+q.get_candidate_primitive_id());
  device const Vertex* a=tris+prim*3;
  int m=uchar(a[0].info.w);
  float2 bary=q.get_candidate_triangle_barycentric_coord();
  float2 uv=trainBoard(impactUV(a,bary),m,f);
  if(m>=surveyPaint){
   if(surveyCutout(a,m,uv,bary,f,survey))q.commit_triangle_intersection();
   continue;
  }
  half alpha=label(m)?signs.sample(linearClamp,pageUV(uv),pageIndex(uv),level(1.f)).a:maps.sample(tile,uv,crownLayer(m,uv),level(1.8f)).a;
  if(m==47&&uv.x>=63.f){
   float2 w=abs(fract(wirePosition(float2(uv.x,1.f-uv.y))+.5f)-.5f);
   if(min(w.x,w.y)<.029f)q.commit_triangle_intersection();
  }else if(alpha>.34h)q.commit_triangle_intersection();
 }
 if(q.get_committed_intersection_type()==intersection_type::none)return {-1,float2(0),end};
 int k=int(q.get_committed_user_instance_id()+q.get_committed_primitive_id());
 return {3*k,q.get_committed_triangle_barycentric_coord(),q.get_committed_distance()};
}

inline float glassRange(constant Frame& f){return f.field.w>.5f?float(glassEnd):99.f;}

__attribute__((noinline)) float3 reflected(float3 p,float3 n,float3 v,float dist,constant Frame& f,instance_acceleration_structure bvh,device const Vertex* tris,
 primitive_acceleration_structure live,device const Vertex* posed,
 texture2d_array<half> maps,texture2d_array<half> signs,depth2d<float> A,depth2d<float> B,texture2d<half> scatter,texture3d<half> volume,texture3d<half> clouds,texture2d<half> ridges,device const uint* fixtures,CampusImages survey){
 float3 back=distant(p,v,f);
 if(dist>96||f.field.z<.5f)return back;
 float3 origin=p+n*.014f;
 // The windows across the fountain lawn sit over 100 m apart.
 // The extra reach is confined to campus, inside the geometry margin.
 auto hit=trace(origin,v,glassRange(f),bvh,tris,f,maps,signs,survey);
 // Stop at the first opaque facade. Intersect the moving objects only
 // up to that distance so a passenger never shows through a building.
 bool actor=false;
 if(f.field.z>1.5f&&dist<49.f){
  intersector<triangle_data> dynamicQuery;
  dynamicQuery.assume_geometry_type(geometry_type::triangle);
  auto other=dynamicQuery.intersect(ray(origin,v,.022f,hit.dist),live);
  if(other.type!=intersection_type::none){
   hit={int(other.primitive_id)*3,other.triangle_barycentric_coord,other.distance};
   actor=true;
  }
 }
 if(hit.k<0){
  float horizon=smoothstep(-.114f,.182f,v.y);
  float3 sky=mix(f.fog.rgb*.517f,landscape(clouded(v,p,f,clouds),v,f,ridges),horizon);
  return mix(sky,back,smoothstep(58.f,96.f,dist));
 }
 device const Vertex *a=(actor?posed:tris)+hit.k;
 int m=uchar(a->info.w);
 float2 st=trainBoard(impactUV(a,hit.bary),m,f);
 float4 color=float4(a->color)/float4(255,255,255,222);
 float3 N=normalize(float3(a->info.xyz)+.0001f);
 if(actor){
  float3 w=float3(1.f-hit.bary.x-hit.bary.y,hit.bary);
  N=normalize(float3(a[0].info.xyz)*w.x+float3(a[1].info.xyz)*w.y+float3(a[2].info.xyz)*w.z+.0001f);
 }
 float3 pos=origin+v*hit.dist;
 float z=length(pos-f.eyeTime.xyz);
 float lod=clamp(log2(.24f*(dist+hit.dist)),.5f,5.f);
 // Include the timber grain on the other side of a water glass. This
 // query runs from compute, so estimate the footprint from the ray cone.
 if(m==139){
  float px=(dist+hit.dist)*1.34f/max(800.f,f.viewRect.y);
  float3 colorAtHit=color.rgb;
  walnutSurface(pos,colorAtHit,N,px);
  color.rgb=colorAtHit;
 }
 if(m>=reflectedBark){
  float3 w=float3(1.f-hit.bary.x-hit.bary.y,hit.bary);
  color=float4(reflectedGrove(m,a,w,st,pos,lod,survey),.85f);
  N=normalize(float3(a[0].info.xyz)*w.x+float3(a[1].info.xyz)*w.y+float3(a[2].info.xyz)*w.z+.0001f);
  m=m>=reflectedLeaf?25:10;
  if(dot(N,v)>0.f)N=-N;
 }else if(m>=surveyPaint){
  float3 w=float3(1.f-hit.bary.x-hit.bary.y,hit.bary);
  color=float4(surveyColor(a,w,st,lod,survey),1.f);
  m=int(a[2].color.a);
 }else if(m==surveyTimber){
  float2 q=bingXZ(pos);
  float2 plane=abs(N.y)>.72f?q:float2(abs(dot(N.xz,bingU))<.711f?q.x:q.y,pos.y);
  float3 c=color.rgb;
  float pixel=(dist+hit.dist)*1.34f/max(800.f,f.viewRect.y);
  bingWood(q,plane,a[0].color.a==29,pixel,c);
  color=float4(c,1.f);m=12;
 }else if(isBough(m,st))color.rgb=needleSkin(unpremul(maps.sample(tile,st,crownLayer(m,st),level(lod))),color.rgb);
 else if(mask(m))color.rgb*=unpremul(maps.sample(tile,st,m,level(lod)))*1.257f;
 else if(label(m))color.rgb*=unpremul(signs.sample(card,pageUV(st),pageIndex(st),level(lod)));
 else if(m<16||m==36||m==37||m==38||m==44)color.rgb*=float3(maps.sample(tile,st,m,level(lod)).rgb)*1.257f;
 float shadow=1;
 // Use the forward pass's two-sided bias on cutout foliage.
 bool crown=leaf(m);
 float3 shift=crown?f.sun.xyz*1.6f:N*sign(dot(f.sun.xyz,N));
 float4 clip=(z<40?f.lightA:f.lightB)*float4(pos+shift*(z<40?.03f:.113f),1);
 if(z<134.f){
  float2 uv=pixelUV(clip);
  shadow=z<40?A.sample_compare(depthTest,uv,clip.z-.00011f):B.sample_compare(depthTest,uv,clip.z-.00027f);
  shadow=mix(shadow,.616f,smoothstep(90.f,134.f,z));
 }else shadow=.616f;
 float3 second=directLight(pos,N,-v,color.rgb,color.a,m,shadow,.903f,z,float4(0),0.f,f,scatter,volume,fixtures);
 if(crown&&f.film.w>2.5f&&z<81.f&&pos.y>1.17f)
  second+=canopyLight(pos,N,v,color.rgb,z,shadow,color.a,m,f,A,B);
 if(window(m)||m==16||m==19||m==168)second=mix(second*.093f,distant(pos,reflect(v,N),f),.334f);
 second=atmosphere(second,v,hit.dist,f);
 second=wildView(second,p,v,hit.dist,f);
 if(f.field.w>.5f&&z>113.f)second=mix(second,back,smoothstep(113.f,129.f,z));
 return mix(second,back,smoothstep(58.f,96.f,dist));
}

float3 glazing(int m,float3 p,float3 n,float3 eye,float3 rgb,float3 pigment,float3 reflection,float shade,float ao,constant Frame& f){
 float facing=abs(dot(eye,n));
 float fresnel=pow(1-facing,3.67f);
 float3 r=reflect(-eye,n);
 float hot=pow(saturate(dot(r,f.sun.xyz)),m==58?320.f:161.f)*shade;
 float3 sun=hot*f.day.rgb;
 float3 base=toLinear(pigment);
 float3 room=base;
 if(m==58){ // two-layer car paint
  float metallic=.099f+fresnel*.433f;
  return mix(rgb,reflection,metallic)+sun*.623f;
 }
 if(m==60||m==61){
  float3 coat=m==61?float3(1,.234,.16):float3(.944,.981,1.f);
  return mix(rgb,reflection*coat,.176f+fresnel*.602f)+sun*.767f;
 }
 if(m==59)return reflection*(.248f+.417f*fresnel)*float3(.812,.89,.98)+base*.31f+sun;
 // Silvered wall glass has a much smaller diffuse return than fittings.
 // A second pass through the glass gives the reflected scene a mild
 // green cast. The front surface flares slightly at grazing angles.
 if(m==168)return mix(base,reflection*float3(.964f,.994f,.976f),.967f+fresnel*.027f)+sun;
 if(m==19)return mix(base,reflection,.69f+fresnel*.25f)+sun*1.1f;
 // Clear glaze above a diffuse ceramic body. Preserve the dark inner
 // return under a lip and pick up the showroom lights at grazing angles.
 // Buffed black casework catches the stage and the front rows.
 if(m==182)return mix(rgb,reflection,.035f+.475f*fresnel);
 if(m==128)return mix(rgb,reflection,.052f+.507f*fresnel)+sun*.434f;
 if(m==92)return mix(rgb,reflection,saturate(.073f+.196f*fresnel))*ao;
 if(m==166||m==167)return mix(rgb,reflection,.013f+.040f*fresnel)+sun*.063f;
 if(m==173)return mix(rgb,reflection,.027f+.084f*fresnel)+sun*.057f;
 if(m==163||m==164)return mix(rgb,reflection,.031f+.092f*fresnel)+sun*.077f;
 if(m==96)return mix(rgb,reflection,.042f+.134f*fresnel)+sun*.107f;
 if(m==162){
  // A thin, worn finish shows the long highlights of high windows and
  // polished patches under the tables. Keep the wood visible at grazing.
  float layer=noise(p.xz*2.431f)*.014f+.029f;
  return mix(rgb,reflection,layer+.193f*fresnel)+sun*.119f;
 }
 if(m==97)return mix(rgb,reflection,.033f+.112f*fresnel)+sun*.282f;
 if(m==95)return mix(rgb,reflection,.043f+.08f*fresnel)+sun*.074f;
 if(m==94)return mix(rgb,reflection,.039f+.107f*fresnel)+sun*.059f;
 if(m==79)return mix(rgb,reflection,.014f+.084f*fresnel)+sun*.083f;
 if(m==16)return mix(rgb*.614f,reflection,.294f+.526f*fresnel)+sun*.619f;
 if(m==178)return mix(rgb*.834f+pigment*.053f,reflection,.201f+.734f*fresnel)+sun*.694f;
 if(m==179)return mix(rgb+pigment*.093f,reflection,.293f+.388f*fresnel)+sun*.87f;
 if(m==48){
  float3 mixColor=rgb*.937f+base*(.108f+.016f*f.mood.z);
  return mix(mixColor,reflection,.154f+.635f*fresnel)+sun*.728f;
 }
 room*=1.06f+f.mood.z*.618f;
 return mix(room,reflection*float3(.761,.876,.91),.277f+.53f*fresnel)*ao+sun*.571f;
}
#include "Skylight.metal"
#include "Specular.metal"
// Footfall.hh writes pavement and lamps in the first half of the
// texture. In the second half evaluate height *before* interpolation.
// Filtering height with empty texels creates dark rings around shoes.
inline float levelContact(texture2d<half> field,uint2 cell,float h){
 float4 p=float4(field.read(cell));
 float2 layer=1.f-smoothstep(.114f,.33f,abs((p.yw*255.f-128.f)*.125f-h));
 return dot(p.xz,layer);
}
inline float shoeContact(texture2d<half> field,float2 q,float h){
 float2 st=clamp(q*768.f-.5f,0.f,766.998f);
 uint2 cell=uint2(st)+uint2(0,768);
 float2 f=fract(st);
 return mix(mix(levelContact(field,cell,h),levelContact(field,cell+uint2(1,0),h),f.x),
            mix(levelContact(field,cell+uint2(0,1),h),levelContact(field,cell+1u,h),f.x),f.y);
}
kernel void illuminate(constant Frame& f [[buffer(0)]],
 instance_acceleration_structure bvh [[buffer(1)]],device const Vertex* tris [[buffer(2)]],
 primitive_acceleration_structure live [[buffer(3)]],device const Vertex* posed [[buffer(4)]],
 device const uint* fixtures [[buffer(5)]],
 texture2d<half,access::read> dye [[texture(0)]],texture2d<half,access::read> shape [[texture(1)]],
 depth2d<float> depth [[texture(2)]],depth2d<float> A [[texture(3)]],depth2d<float> B [[texture(4)]],
 texture2d_array<half> maps [[texture(5)]],texture2d_array<half> signs [[texture(6)]],texture2d<half> scatter [[texture(7)]],
 texture2d<half,access::write> hdr [[texture(8)]],texture2d<half,access::write> velocity [[texture(9)]],
 depth2d<float> activeShadow [[texture(10)]],texture2d<half,access::read> flow [[texture(11)]],texture2d<half> footprints [[texture(12)]],
 texture2d<uint,access::read> windows [[texture(13)]],texture3d<half> volume [[texture(14)]],
 texture2d<half> incoming [[texture(15)]],texture2d<half> localShape [[texture(16)]],texture2d<half> airLight [[texture(17)]],texture2d<half,access::read> spec [[texture(18)]],
 texture3d<half> clouds [[texture(19)]],texture2d<half> ridges [[texture(20)]],texture2d<half,access::read> detail [[texture(21)]],texture2d<half> lampShade [[texture(22)]],
 CampusImages survey [[texture(surveySlot)]],uint2 k [[thread_position_in_grid]]){
 float2 uv=(float2(k)+.5f)*f.viewRect.zw;
 float d=depth.sample(pointClamp,uv),z=eyeZ(d,f);
 float3 un=viewRay(uv,f),dir=normalize(un);
 float3 p=f.eyeTime.xyz+un*z;
 float3 shade;
 uint2 surfaceGlass=windows.read(k).rg;
 uint pane=surfaceGlass.x;
 if(d<.0000001f){
  shade=landscape(skyColor(dir,f,clouds),dir,f,ridges);
  p=f.pastEye.xyz+un*z;
 // Only the distant skyline carries pre-lit color. The tile and
 // porcelain shaders use 127 and 128 and still need the sun and shadows.
 }else if(shape.read(k).w==255.h){
  shade=atmosphere(sqr(float3(dye.read(k).rgb)/.7f),dir,length(un)*z,f);
 }else{
  float4 c=float4(dye.read(k)),info=float4(shape.read(k));
  float3 n=normalize(info.xyz);
  float3 base=c.rgb/.82f;
  int m=int(info.w);
  float d2=length(un)*z;
  bool hair=m==147;
  if(hair)m=77;
  float ao=hair?.946f:c.a/.85f;
  float theta=dither(float2(k)+f.shake.z*float2(7.61,8.813))*2*pi;
  float shadow=shadowAt(p,n,d2,dot(n,f.sun.xyz),leaf(m),m==76,theta,f,A,B);
  // The moving shadow map follows the walker, including on the uphill
  // lawns and terraces at Stanford. Absolute world height is unrelated
  // to caster range. The fade below reaches full daylight at 69 metres.
  if(d2<69.f){
   float3 offset=m==76?n*.017f+f.sun.xyz*.013f:n*.043f*sign(dot(f.sun.xyz,n));
   float blockers=pcf(activeShadow,f.lightMotion,p+offset,.00051f,.000097f,theta);
   shadow=min(shadow,mix(blockers,1.f,smoothstep(52.f,69.f,d2)));
  }
  float contactTerm=1.f;
  if(!leaf(m)&&m!=47&&f.film.w>.5f){
   float2 local=f.film.w>2.5f&&z<36.f?contactAt(k,un,z,n,f,detail):float2(1.f,0.f);
   float broad=local.y<1.f?contact(uv,un,z,n,theta,f,depth):1.f;
   contactTerm=mix(broad,local.x,local.y);
  }
  if(f.film.w>2.5f&&d2<9.f&&p.y<.46f&&n.y>.39f){
   float2 relief=closeRelief(uv,p,z,n,theta,f,depth);
   contactTerm*=relief.y;
   shadow=min(shadow,relief.x);
  }
  if(tableMaterial(m)&&d2<1.423f&&f.film.w>1.5f)
   contactTerm*=.179f+.821f*contactTerm;
  float3 carLight=0;
  if(n.y>.75f&&d2<28.f&&(m<50||m==79||(m>=84&&m<=86)||(m>=92&&m<=97)||m==144||m==164||m==166||m==169||m==173||m==176)){
   float2 q=(p.xz*16.f-floor(f.walker.xz*16.f))/768.f+.5f;
   float fade=1-smoothstep(.44f,.5f,max(abs(q.x-.5f),abs(q.y-.5f)));
   float4 street=float4(footprints.sample(linearClamp,float2(q.x,min(q.y*.5f,.49966f))));
   float shade=street.r*(1.f-smoothstep(.482f,.663f,abs(p.y)));
   if(fade>0.f&&abs(p.y)>.159f)shade+=shoeContact(footprints,q,p.y-floor(f.walker.y));
   contactTerm*=1.f-saturate(shade)*fade;
   if(m==2||m==3||m==46||m==38||m==0){
    float layer=1.f-smoothstep(.196f,1.12f,abs(p.y-(street.a*255.f-220.f)*.05f));
    float3 bulbs=float3(.872f,.933f,1.f)*street.g*(1.481f*f.mood.x+.087f*f.mood.y)
                 +float3(1.f,.046f,.013f)*street.b*(.114f+.724f*f.mood.x);
    carLight=toLinear(base)*bulbs*layer*fade*contactTerm;
   }
  }
  const bool tuft=m==4&&info.w>4.75f;
  if(tuft)contactTerm=mix(contactTerm,1.f,.48f);
  float4 gi=0;
  float blocked=0.f;
  // Chrome and tinted automotive glass have no diffuse term in glazing.
  // Spending a second ray on indirect diffuse here has no visible effect.
  const bool mirror=m==19||m==168||m==59;
  if(f.film.w>2.5f&&f.field.z>.5f&&!leaf(m)&&!mirror){
   gi=lightAt(uv,z,n,incoming,localShape);
   if(z<28.f)blocked=float(lampShade.sample(linearClamp,uv).r)*gi.w*(1.f-smoothstep(19.f,28.f,z));
   if(m==75||m==76||m==77)gi.w*=.668f;
  }
  shade=mirror?float3(0.f):directLight(p,n,-dir,base,ao,m==162?80:m,shadow,contactTerm,d2,gi,blocked,f,scatter,volume,fixtures);
  if(hair)shade+=hairLight(base,n,-dir,c.a,shadow,d2,f);
  if(tuft)shade+=toLinear(base)*(.092f*f.sky.rgb+.074f*f.day.rgb*shadow);
  if(f.film.w>2.5f&&d2<81.f&&p.y>1.17f&&((m>=25&&m<=29)||blade(m)||m==126))
   shade+=canopyLight(p,n,dir,base,d2,shadow,ao,m,f,A,B);
  if(blade(m)){
   // Subsurface transmission and a waxy lobe on the sunlit face. The
   // fractional part of the material ID stores thickness on a blade.
   float light=saturate(dot(n,f.sun.xyz)),back=saturate(dot(-n,f.sun.xyz));
   float thin=fract(info.w)*2.f;
   float forward=pow(saturate(dot(dir,f.sun.xyz)),6.f);
   float gloss=pow(saturate(dot(n,normalize(f.sun.xyz-dir))),27.f);
   float3 wrapped=toLinear(base)*ao;
   float3 pigment=wrapped*f.day.rgb;
   float response=(.61f*(1.f-light)+.19f*light+back*.38f);
   float3 transmission=pigment*(thin*(response+1.214f*forward)*shadow);
   float3 reflection=(.025f+.16f*gloss)*f.day.rgb*light*shadow;
   shade=shade*mix(.938f,.843f,smoothstep(.35f,1.f,p.y))+transmission*smoothstep(.36f,1.097f,p.y)+reflection;
  }else if(f.film.w>2.5f&&m!=16&&fract(info.w)>.01f){
   float roughness=fract(info.w)*2.f;
   float3 incident=mix(f.sky.rgb,gi.rgb,gi.w);
   float3 shine=microfacet(n,-dir,base,roughness,shadow,incident,f,m);
   shade+=shine*ao*contactTerm*(m==2?.82f:m==3?.77f:m==4?.621f:.712f);
  }
  if(pane&&!(pane&0x1000000u)&&!(surfaceGlass.y&0x80000000u)&&!window(m)&&m!=20&&m!=22){
   // Downlight from the shop ceiling. Maintain contact shadows under the
   // merchandise and leave luminous signage and rear photographs alone.
   float lamp=.163f+.094f*f.mood.z+.044f*cos(p.x*2.63f)*cos(p.z*2.63f);
   shade+=toLinear(base)*float3(1,.839,.665)*lamp*(.74f+.26f*n.y)*ao*contactTerm;
  }
  if(reflectant(m)){
   float3 face=dot(dir,n)>0?-n:n;
   float3 r=reflect(dir,face);
   float4 reused=0;
   if(f.field.y>.5f&&reuseRay(m,z))reused=matchSpecular(k,m,z,n,f,shape,spec);
   float3 ref=reused.w>.176f?reused.rgb:reflected(p,face,r,d2,f,bvh,tris,live,posed,maps,signs,A,B,scatter,volume,clouds,ridges,fixtures,survey);
   if(m==16&&fract(info.w)>.25f){
    float cosTheta=saturate(dot(face,-dir));
    float fresnel=.091f+.62f*pow(1.f-cosTheta,4.57f);
    float3 transmitted=toLinear(base)*(.247f+.874f*f.mood.z)*ao;
    shade=mix(transmitted+shade*.48f,ref,fresnel);
   }else shade=glazing(m,p,n,-dir,shade,base,ref,shadow,ao,f)*mix(1.f,contactTerm,.38f);
  }
  shade=atmosphere(shade+carLight,dir,d2,f);
 }
 if(pane&&!(surfaceGlass.y&0xc0000000u)&&(pane&0x1000000u)&&!(pane>>25)&&dir.y>.007f){
  // Solar coating on the vault. A street view can pass through two
  // interfaces, while the glass buffer holds just the nearest one.
  float zCap=(7.657f-f.eyeTime.y)/dir.y;
  float2 strike=f.eyeTime.xz+zCap*dir.xz;
  if(zCap>0&&zCap<z*length(un)&&abs(strike.x-257)<6.354f&&strike.y>11.47f&&strike.y<49.31f){
   float strip=abs(fract((strike.y-13.563f)/3.155f+.5f)-.5f);
   float tint=1.f-.117f*smoothstep(.41f,.493f,strip);
   shade*=float3(.496f,.646f,.758f)*tint;
  }
 }
 if(pane){
  uint normal=surfaceGlass.y;
  float3 face=paneNormal(normal,pane);
  float distance=float(pane&65535u)*(1.f/160.f);
  float3 at=f.eyeTime.xyz+distance*un;
  float3 bounce=reflect(dir,face);
  float4 reused=0;
  if(f.field.y>.5f)reused=matchPane(k,normal,distance,f,windows,spec);
  float3 ref=reused.w>.176f?reused.rgb:reflected(at,face,bounce,length(un)*distance,f,bvh,tris,live,posed,maps,signs,A,B,scatter,volume,clouds,ridges,fixtures,survey);
  float edge=pow(1-saturate(dot(-dir,face)),4.27f);
  float factor=mix(.045f+.155f*float((pane>>16)&255u)/255.f,.852f,edge);
  float sun=pow(saturate(dot(bounce,f.sun.xyz)),180.f);
  if(normal&0x80000000u){
   // Thin turned glass. Reconstruct the offset at the inner surface
   // using Snell's law. The two walls of an empty bowl largely cancel
   // each other's angular deviation. Its heavy foot bends the ray more.
   float wall=float((pane>>16)&255u)*.0001f;
   if(distance<14.f)ref+=lampGlint(at,bounce,distance,fixtures)*(1.f-smoothstep(10.f,14.f,distance));
   float cosI=saturate(dot(-dir,face));
   float3 inside=refract(dir,face,.657895f);
   float path=wall/max(.3f,-dot(face,inside));
   float R=.0426f+.9574f*pow(1.f-cosI,5.f);
   factor=min(.98f,2.f*R/(1.f+R)+.033f);
   bool full=(normal&0x40000000u)!=0;
   float cordial=full?0.f:float(pane>>25)*(1.f/127.f);
   float3 absorption=float3(9.f,3.f,5.f)+cordial*float3(15.f,453.f,282.f);
   if(full){
    // A filled glass is a thick lens. Trace the scene from the other
    // side, even when the table is closer than the normal ray offset.
    float3 offset,through;
    bool surface=!(pane&0x1000000u)&&((normal>>10)&1023u)>=1016u;
    float3 first=surface?float3(0,1,0):face;
    float pathInWater=waterPath(dir,first,pane,normal,offset,through);
    // The inner reflection only receives the portion transmitted at
    // the first wall. Adding it unconditionally exceeds 1 at a tangent.
    factor=abs(face.y)>.969f?.021f+.979f*pow(1.f-cosI,5.f):R+(1.f-R)*.022f;
    if(distance<8.f&&f.field.z>.5f){
     float3 exit=at+offset-.021f*through;
     float3 behind=reflected(exit,float3(0),through,length(un)*distance,f,bvh,tris,live,posed,maps,signs,A,B,scatter,volume,clouds,ridges,fixtures,survey);
     if(surface&&face.y<.969f&&distance<4.f){
      float3 returnRay=reflect(dir,first);
      float3 sky=reflected(at,first,returnRay,length(un)*distance,f,bvh,tris,live,posed,maps,signs,A,B,scatter,volume,clouds,ridges,fixtures,survey);
      float returned=.021f+.979f*pow(1.f-saturate(-dir.y),5.f);
      behind=mix(behind,sky,returned*(1.f-smoothstep(2.5f,4.f,distance)));
     }
     float clarity=1.f-smoothstep(4.f,8.f,distance);
     shade=mix(shade,behind,clarity*.957f);
     // The high-index wall also returns a little of the opening from
     // the inner face. Its image is displaced from the outer reflection.
     float3 inner=reflect(through,face);
     float2 gap=wildAperture(wildLocal(at),wildAxes(inner));
     if(gap.x>0.f&&inWildseed(wildLocal(at)))
      shade+=clarity*(1.f-f.mood.x)*gap.y*(f.sky.rgb+f.horizon.rgb*.167f)*.145f;
    }
    path=(pane&0x1000000u)?.0024f:.00285f;
    shade*=exp(-float3(4.891f,2.489f,1.815f)*pathInWater);
   }else if(distance<9.f&&f.field.z>.5f&&z-distance>.028f){
    float spread=min(.323f,wall*25.f);
    float3 through=normalize(mix(dir,inside,spread));
    float3 exit=at+path*inside;
    float3 behind=reflected(exit,-face,through,length(un)*distance,f,bvh,tris,live,posed,maps,signs,A,B,scatter,volume,clouds,ridges,fixtures,survey);
    float clarity=(1.f-smoothstep(5.f,9.f,distance))*smoothstep(.028f,.076f,z-distance);
    shade=mix(shade,behind,clarity*(.391f+min(.5f,55.f*wall)));
   }
   shade*=exp(-absorption*path*2.f);
  }else if(normal&0x40000000u){
   float tint=float((pane>>16)&255u)/255.f;
   // Eyes just inside the glass adapt to the light outside. Keep
   // the deep tint and reflection on the vehicle seen from the street.
   float outside=smoothstep(.55f,1.34f,distance*length(un));
   float opticalPath=mix(.48f,1.f,outside)*tint/max(.43f,1.f-edge);
   shade*=exp(-opticalPath*float3(1.87f,1.48f,1.37f));
   factor=mix(.056f+.111f*tint,.94f,edge)*mix(.453f,1.f,outside);
  }else if(pane>>25){
   float frit=float(pane>>25)/127.f;
   float through=abs(dot(-dir,face));
   // Silkscreened glass. Diffuse skylight on the opaque dots is seen
   // from both sides. The remaining glass darkens at glancing angles.
   float3 enamel=float3(.74f,.841f,.811f)*
     (.68f*f.sky.rgb+f.day.rgb*(.055f+.146f*abs(dot(face,f.sun.xyz))));
   shade=mix(shade*mix(float3(.42f,.719f,.714f),float3(.8f,.959f,.921f),through),enamel,frit*.837f);
   factor*=.834f;
  }
  shade=mix(shade*float3(.956,.987,.968),ref*float3(.975,1.025,1.05),factor)+sun*f.day.rgb*.279f;
 }
 if(f.film.w>2.5f)shade+=lightShafts(airLight,uv,pane?min(z,float(pane&65535u)/160.f)*length(un):z*length(un),dir,f);
 shade=throughUniversity(shade,dir,d<.0000001f?1000.f:z*length(un),f);
 shade=wildView(shade,f.eyeTime.xyz,dir,d<.0000001f?1000.f:z*length(un),f);
 float4 last=projectPast(un*z+(d<.0000001f?float3(0):f.eyeTime.xyz-f.pastEye.xyz),f);
 float2 delta=last.w>.005f?pixelUV(last)-uv:float2(2);
 float2 local=d>.0000001f?float2(flow.read(k).xy):float2(0);
 delta+=local;
 // Both temporal resolves use UV displacement free of projection jitter.
 velocity.write(half4(half2(delta+f.texels.zw),0,0),k);
 // Use the sign bit of the stored depth to remember independent motion.
 // A panning camera never sets this flag on walls or overhead wires.
 bool moving=length(local*f.viewRect.xy)>.407f;
 hdr.write(half4(half3(min(shade,float3(48))),half(moving?-z:z)),k);
}

// The temporal resolve works in a luminance-compressed color space. It rejects
// stale samples at depth discontinuities and clamps the rest to the new shading.
#include "Cables.metal"
#include "Film.metal"
#include "CameraLens.metal"
#include "Steam.metal"
inline float3 compress(float3 x){return x/(1+luma(x));}
inline float3 uncompress(float3 x){return x/max(.002f,1-luma(x));}
kernel void accumulate(constant Frame& f [[buffer(0)]],texture2d<half> now [[texture(0)]],
 texture2d<half> past [[texture(1)]],texture2d<half,access::read> velocity [[texture(2)]],
 texture2d<half,access::write> out [[texture(3)]],uint2 k [[thread_position_in_grid]]){
 float2 size=float2(out.get_width(),out.get_height());
 float2 uv=(float2(k)+.5f)/size;
 bool scale=size.x>f.viewRect.x;
 // Resolve on the display grid. A shaded sample has the opposite
 // offset to the displacement of the scene in the projection.
 float2 at=(uv+f.shake.xy)*f.viewRect.xy;
 float2 center=clamp(floor(at),0.f,f.viewRect.xy-1.f);
 float2 shift=scale?at-center-.5f:f.shake.xy*f.viewRect.xy;
 uint2 key=scale?uint2(center):k;
 float2 source=(float2(key)+.5f)*f.viewRect.zw;
 float2 motion=float2(velocity.read(key).xy);
 float2 sample=uv+motion;
 float4 c=float4(now.sample(pointClamp,source));
 if(f.film.z<.5f||any(abs(sample-.5f)>.5f)){
  out.write(scale?half4(now.sample(linearClamp,uv+f.shake.xy).xyz,half(c.w)):half4(c),k);return;
 }
 float4 h=float4(past.sample(linearClamp,sample));
 if(f.film.w>2.5f||scale)h.xyz=historySample(past,sample,size);
 float3 m=0,dev=0;
 float3 hi=0,lo=10;
 float3 reconstructed=0;
 float total=0;
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
  float3 v=compress(float3(now.sample(pointClamp,source+float2(i,j)*f.viewRect.zw).rgb));
  m+=v;dev+=v*v;hi=max(hi,v);lo=min(lo,v);
  float2 delta=float2(i,j)-shift;
  float weight=exp2((scale?-7.72f:-4.838f)*dot(delta,delta));
  reconstructed+=v*weight;total+=weight;
 }
 m*=1.f/9.f;dev=sqrt(max(dev*(1.f/9.f)-m*m,0.f)+.00001f);
 float3 present=compress(c.rgb),prior=compress(h.rgb);
 float speed=length(motion*f.viewRect.xy);
 float movement=smoothstep(.031f,.964f,speed);
 float previousZ=float(past.sample(pointClamp,sample).w);
 bool crossing=(previousZ<0.f)!=(c.w<0.f);
 float err=abs(abs(h.w)-abs(c.w))/(.086f+.055f*abs(c.w));
 // A sub-pixel stem against the sky has two legitimate depths. Avoid
 // throwing away the whole history on every alternating coverage sample.
 // A stationary detail and the gap behind it project together on a
 // pure pan. Treat the depth jump as coverage until the two depths
 // separate on the previous frame, even on a small arc round the player.
 float footprint=f.up.w*length(f.eyeTime.xyz-f.pastEye.xyz);
 float separation=footprint*abs(1.f/max(.055f,abs(previousZ))-1.f/max(.055f,abs(c.w)));
 float coverage=movement*(1.f-smoothstep(.043f,scale?.962f:.47f,separation));
 // A linear sample spans two surfaces at a silhouette. A matching
 // point depth is still a useful subpixel observation of this surface.
 if(scale){
  float error=abs(abs(previousZ)-abs(c.w))/(.086f+.055f*abs(c.w));
  err=min(err,error);
 }
 if(previousZ<0.f||c.w<0.f)coverage=0.f;
 float margin=mix(2.432f,1.467f,movement)+.446f*coverage;
 float envelope=mix(.026f,.002f,movement);
 float3 lower=max(lo,m-margin*dev)-envelope,upper=min(hi,m+margin*dev)+envelope;
 float3 clamped=clamp(prior,lower,upper);
 float factor=mix(.939f,.858f,movement)-.079f*smoothstep(1.f,15.f,speed)+.061f*coverage
  -(movement-.958f*coverage)*.418f*smoothstep(.45f,2.61f,err);
 // When a wheel leaves a pixel, the newly visible background has
 // zero velocity. Reject the moving foreground at its *old* location
 // even for a perfectly stationary camera. Test point depth, since a
 // filtered value can straddle both sides of a spoke.
 if(crossing){
  float gap=abs(abs(previousZ)-abs(c.w));
  float reveal=smoothstep(.007f,.051f,gap/(.181f+min(abs(previousZ),abs(c.w))));
  factor*=1.f-.994f*reveal;
 }
 if(scale){
  float confident=exp2(-12.76f*dot(shift,shift));
  float update=mix(.026f,.194f,confident)+movement*.023f;
  factor=min(1.f-update,factor+.096f*(1.f-confident));
  present=reconstructed/max(.001f,total);
 }else present=mix(present,reconstructed/total,.71f+.23f*movement);
 float3 o=uncompress(mix(present,clamped,factor));
 out.write(half4(half3(o),half(c.w)),k);
}

// Wet glass, illuminated signs, the sun through a leaf. Use the same
// optical response to a bright source at every distance. Begin *after*
// temporal integration so a subpixel filament has a stable footprint.
kernel void glow(constant Frame& f [[buffer(0)]],texture2d<half> scene [[texture(0)]],
 texture2d<half,access::write> out [[texture(1)]],uint2 k [[thread_position_in_grid]]){
 float2 uv=(float2(k)+.5f)/float2(out.get_width(),out.get_height());
 float3 c=max(0.f,float3(scene.sample(linearClamp,uv).rgb));
 float peak=max(c.r,max(c.g,c.b));
 // A soft knee begins below diffuse white. Roll off rare very hot
 // samples by uniformly scaling all channels to retain the emitter hue.
 float shoulder=smoothstep(.188f,1.613f,peak*f.film.x);
 float energy=(.063f+.937f*shoulder)/(1.f+.096f*peak);
 out.write(half4(half3(c*energy),half(sqrt(min(2.f,luma(c))))),k);
}
kernel void spread(texture2d<half> src [[texture(0)]],texture2d<half,access::write> out [[texture(1)]],
 uint2 k [[thread_position_in_grid]]){
 float2 uv=(float2(k)+.5f)/float2(out.get_width(),out.get_height());
 float2 d=1.f/float2(src.get_width(),src.get_height());
 // Filter before reducing. The four inner squares overlap the outer
 // taps so high contrast points do not hop as the camera moves.
 half4 v=src.sample(linearClamp,uv)*.125h;
 for(int a=0;a<4;a++){
  float2 s=d*float2(a&1?1.f:-1.f,a&2?1.f:-1.f);
  v+=src.sample(linearClamp,uv+s)*.125h;
  v+=src.sample(linearClamp,uv+2.f*s)*.03125h;
  v+=src.sample(linearClamp,uv+float2(2.f*s.x,0.f))*.03125h;
  v+=src.sample(linearClamp,uv+float2(0.f,2.f*s.y))*.03125h;
 }
 out.write(v,k);
}
kernel void diffuse(constant Frame& f [[buffer(0)]],texture2d<half> local [[texture(0)]],
 texture2d<half> wider [[texture(1)]],texture2d<half,access::write> out [[texture(2)]],uint2 k [[thread_position_in_grid]]){
 float2 uv=(float2(k)+.5f)/float2(out.get_width(),out.get_height());
 float2 d=.724f/float2(wider.get_width(),wider.get_height());
 half4 a=local.sample(linearClamp,uv);
 half4 b=(wider.sample(linearClamp,uv+d)+wider.sample(linearClamp,uv-d)
       +wider.sample(linearClamp,uv+float2(-d.x,d.y))+wider.sample(linearClamp,uv+float2(d.x,-d.y)))*.25h;
 // Red scatters a little farther. The alpha channel carries only
 // the broad meter reading, so a sharp edge cannot draw an outline.
 const half3 band=half3(.816h,.771h,.728h);
 out.write(half4(mix(a.rgb,b.rgb,band),b.a),k);
}

kernel void present(constant Frame& f [[buffer(0)]],texture2d<half> hdr [[texture(0)]],texture2d<half> soft [[texture(1)]],
 texture2d<half,access::write> out [[texture(2)]],uint2 k [[thread_position_in_grid]]){
 float2 uv=(float2(k)+.5f)/float2(out.get_width(),out.get_height());
 float2 px=1/float2(hdr.get_width(),hdr.get_height());
 float3 c=float3(hdr.sample(linearClamp,uv).rgb);
 float3 a=float3(hdr.sample(linearClamp,uv+float2(px.x,0)).rgb);
 float3 b=float3(hdr.sample(linearClamp,uv-float2(px.x,0)).rgb);
 float3 left=float3(hdr.sample(linearClamp,uv+float2(0,px.y)).rgb);
 float3 right=float3(hdr.sample(linearClamp,uv-float2(0,px.y)).rgb);
 float3 blurred=(a+b+left+right)*.25f;
 // Keep micro-contrast on masonry and type while softening the edges
 // of bright apertures, where a hard sharpening kernel makes a halo.
 float contrast=abs(luma(c-blurred))/(.044f+luma(c)+luma(blurred));
 c+=clamp(c-blurred,-.17f*c,.24f*c)*f.film.y*(.84f-1.216f*smoothstep(.036f,.409f,contrast));
 float4 bloom=float4(soft.sample(linearClamp,uv));
 float adapt=1.054f-.155f*smoothstep(.165f,.811f,bloom.a);
 float3 glowTint=mix(float3(1.05f,1.f,.979f),float3(1.115f,.991f,.883f),f.mood.z);
 c+=bloom.rgb*glowTint*(f.sunXY.w*1.713f);
 c*=adapt*(1-.448f*dot(uv-.5f,uv-.5f));
 c=printFilm(c,f);
 c+=(dither(float2(k))-.5f)*.0071f;
 out.write(half4(half3(saturate(c)),1),k);
}
