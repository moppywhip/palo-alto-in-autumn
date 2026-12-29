// Refraction in a filled tumbler or bottle. Use the real facets for the first
// interface, then solve a truncated cone for the far wall, waterline or
// foot. Height is in metres and the two fitted radii follow waterGlass.js.
// The entrance and exit through the thin glass wall are locally parallel.
inline float waterPath(float3 direction,float3 face,uint pane,uint normal,thread float3& offset,thread float3& through){
 bool bottle=!(pane&0x1000000u);
 float slope=bottle?0.f:.105f,heel=bottle?.011f:.0071f,base=bottle?.046f:.0274f;
 float top=bottle?.105f+.01f*float((normal>>10u)&7u):.061f;
 float angle=(float((pane>>16)&255u)-127.5f)*.02463994f;
 float u=float(pane>>25)*(1.f/127.f);
 bool surface=abs(face.y)>.969f;
 float y=surface?top:clamp(u*(bottle?.18f:.06375f),heel,top);
 float r=surface?(bottle?.046f:.034f)*u:base+slope*(y-heel);
 float3 p=float3(cos(angle)*r,y,sin(angle)*r);
 float3 ray=refract(direction,face,.75019f);
 float3 start=p;
 float lengthInWater=0.f;
 for(int i=0;i<2;i++){
  float R=base+slope*(p.y-heel),s=slope*ray.y;
  float A=dot(ray.xz,ray.xz)-s*s,B=dot(ray.xz,p.xz)-s*R;
  float C=dot(p.xz,p.xz)-R*R;
  float side=A>.00001f?max(0.f,(sqrt(max(0.f,B*B-A*C))-B)/A):1.f;
  float cap=(ray.y>0?top-p.y:p.y-heel)/max(.00001f,abs(ray.y));
  float t=min(side,cap);
  p+=t*ray;
  lengthInWater+=t;
  float3 out=side<cap?normalize(float3(p.x,-slope*R,p.z)):float3(0,sign(ray.y),0);
  through=refract(ray,-out,1.333f);
  if(dot(through,through)>.5f)break;
  // Internal reflection off the base is often visible at eye height.
  ray=reflect(ray,out);
  through=ray;
 }
 offset=p-start;
 return lengthInWater;
}
