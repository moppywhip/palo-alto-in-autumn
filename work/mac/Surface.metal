// PBR surface data from Poly Haven, CC0. The original scanned colours
// are normalized once per material so the parcel's timber, masonry and
// paint colours stay in control. Scale is in metres, including bark UVs.
struct Coating{float3 rgb;float3 slope;float rough;};
constant float3 dyeLevel[10]={
 float3(174,173,170),float3(91,90,85),float3(106,93,76),float3(151,132,90),
 float3(95,86,64),float3(87,72,60),float3(110,96,62),float3(66,48,33),
 float3(80,56,27),float3(120,110,91)};
inline Coating scanMaterial(texture2d_array<half> surfaces,texture2d_array<half> arm,int k,float2 uv){
 float3 c=float3(surfaces.sample(tile,uv,k*2).rgb);
 float3 slope=float3(surfaces.sample(tile,uv,k*2+1).xyz)*2.f-1.f;
 float2 reflectance=float2(arm.sample(tile,uv,k).rg);
 float base=mix(.611f,1.046f,sqrt(reflectance.x));
 return {clamp(c*255.f/dyeLevel[k],.21f,2.03f)*base,slope,reflectance.y};
}
inline float dressSurface(float3 p,float2 st,int m,thread float3& rgb,thread float3& n,
  texture2d_array<half> scans,texture2d_array<half> arm,float3 eye){
 bool paving=m==3||m==38,road=m==2,grass=m==4,bark=m==10||m==11;
 bool wood=m==12||m==6||m==7,soil=m==44;
 float dist=length(eye-p);
 if(!(paving||road||grass||bark||wood||soil||m==1)||dist>69.f)return 0.f;
 if((grass||road)&&st.x< -3000.f){
  Coating b=scanMaterial(scans,arm,grass?6:0,p.xz*(grass?.787f:1.763f));
  float fade=1.f-smoothstep(9.f,43.f,dist);
  rgb*=mix(float3(1),b.rgb,fade*(grass?.339f:.413f));
  n=normalize(n+float3(b.slope.x,0,-b.slope.y)*fade*(grass?.741f:.664f));
  return grass?.67f+.13f*b.rough:.558f+.16f*b.rough;
 }
 bool flat=abs(n.y)>.796f;
 int k=road?1:paving?(flat?2:9):m==10?4:m==11?5:wood?7:soil?8:grass?3:0;
 float2 side=float2(n.z,-n.x);
 float2 uv=flat?p.xz:float2(dot(side,p.xz),-p.y);
 if(bark)uv=st*float2(1.413,1.62)/(m==10?1.12f:1.5f);
 else if(road){
  // Do not run a crack through every three metres of the street.
  uv=float2(.919f*p.x+.394f*p.z,-.394f*p.x+.919f*p.z)/3.f;
  uv+=.168f*float2(noise(p.xz*.492f),noise(p.zx*.622f));
 }
 else if(paving)uv*=.5f;
 else if(grass||soil)uv=p.xz*.5f;
 else if(wood)uv=st*float2(3.184f,2.166f);
 else uv/=1.8f;
 Coating a=scanMaterial(scans,arm,k,uv);
 if(grass){
  float seed=noise(p.xz*.239f);
  float dry=smoothstep(.29f,.789f,.6f*seed+.4f*noise(p.xz*.746f));
  Coating b=scanMaterial(scans,arm,6,p.xz*(1.f/2.51f));
  a.rgb=mix(b.rgb*float3(.984,1.029,.876),a.rgb*float3(1.272,1.01,1.039),dry);
  a.slope=mix(b.slope,a.slope,dry);
  a.rough=mix(b.rough,a.rough,dry);
 }
 if(paving&&flat){
  // Restrained gradual variation in age between adjacent sidewalk pours.
  float2 panel=floor(p.xz/1.5f);
  float hue=hash(panel);
  a.rgb*=mix(float3(.928,.92,.897),float3(1.035,1.033,1.046),hue);
 }
 if(road){
  float wear=noise(p.xz*.419f);
  float2 other=float2(uv.y,-uv.x)*.852f+float2(.66,.19);
  float mask=smoothstep(.344f,.673f,.761f*noise(p.xz*.84f)+.239f*noise(p.xz*2.364f));
  Coating alt=scanMaterial(scans,arm,k,other);
  a.rgb=mix(a.rgb,alt.rgb,mask);
  a.rough=mix(a.rough,alt.rough,mask);
  a.slope=mix(a.slope,float3(alt.slope.y,-alt.slope.x,alt.slope.z),mask);
  a.rgb*=.833f+.192f*wear+.129f*noise(p.xz*1.173f);
  a.rough*=.991f-.184f*wear;
 }
 float fade=1.f-smoothstep(31.f,69.f,dist);
 // Painted clapboard seals the rough grain on a bright exterior. Retain
 // the individual lap edges under a much thinner coat of surface detail.
 float sealed=wood?smoothstep(.49f,.846f,luma(rgb)):0.f;
 float amount=wood?.443f-.317f*sealed:paving?.428f:m==1?.49f:road?.835f:.814f;
 rgb*=mix(float3(1),a.rgb,amount*fade);
 // Construct the derivative basis in view-independent world space.
 // The V coordinate in the OpenGL normal maps points up in the image.
 float2 du=dfdx(uv),dv=dfdy(uv);
 float3 dp=dfdx(p),dq=dfdy(p);
 float3 A=cross(dq,n),B=cross(n,dp);
 float3 tangent=A*du.x+B*dv.x,bitangent=-(A*du.y+B*dv.y);
 float s=sign(dot(dp,A))*rsqrt(max(.00000000001f,max(dot(tangent,tangent),dot(bitangent,bitangent))));
 float strength=grass?.814f:bark?.885f:paving?.465f:road?.749f:wood?.468f-.295f*sealed:soil?.849f:.342f;
 n=normalize(n*max(.63f,a.slope.z)+(tangent*a.slope.x+bitangent*a.slope.y)*strength*fade*s);
 return clamp(a.rough,.257f,.982f);
}

inline float3 microfacet(float3 n,float3 eye,float3 base,float rough,float sunVisibility,float3 indirect,
                        constant Frame& f,int m){
 // GGX distribution and height-correlated Smith visibility. Lighting
 // stays energy limited at grazing angles on gritty pavement.
 float3 sun=f.sun.xyz,h=normalize(sun+eye);
 float nl=saturate(dot(n,sun)),nv=max(.006f,dot(n,eye));
 float nh=saturate(dot(h,n)),vh=saturate(dot(eye,h));
 float a=max(.056f,rough*rough),a2=a*a;
 float den=nh*nh*(a2-1.f)+1.f;
 float D=a2/(pi*den*den);
 float V=.5f/max(.006f,nl*sqrt(nv*nv*(1.f-a2)+a2)+nv*sqrt(nl*nl*(1.f-a2)+a2));
 float f0=m==4?.024f:m==2?.052f:.036f;
 float fr=f0+(1.f-f0)*pow(1.f-vh,5.f);
 float3 spec=min(1.72f,pi*D*V*fr)*f.day.rgb*nl*sunVisibility;
 float glint=pow(1.f-saturate(nv),4.21f)*(.218f-.151f*rough);
 float3 sheen=indirect*(glint+.33f*f0);
 return spec+sheen;
}
