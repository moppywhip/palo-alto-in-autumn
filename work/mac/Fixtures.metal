// Per-pixel direct light from individual fixtures. The baked field also
// contains the broad bounce from these surfaces. This sharper term adds
// direction to faces, tableware, reflective trim and the undersides of beams.
// The grid lives in a read-only device buffer. Adding a room changes
// the scene resource and leaves the compiled illumination kernels intact.
inline uint2 localLamps(float3 p,thread float& edge,device const uint* grid){
 int2 tile=int2(floor(p.xz*(1.f/16.f)))-int2(int(grid[2]),int(grid[3]));
 uint2 q=uint2(tile);
 if(q.x>=grid[4]||q.y>=grid[5])return uint2(0);
 uint at=16+2*(q.x+q.y*grid[4]);
 uint start=grid[6]+grid[at],stop=start+grid[at+1];
 for(uint i=start;i<stop;i++){
  device const uint* room=grid+grid[7]+12*grid[i];
  float low=as_type<float>(room[6]),high=as_type<float>(room[7]);
  if(p.y<=low||p.y>=high)continue;
  float2 d=p.xz-as_type<float2>(uint2(room[0],room[1]));
  float2 axis=as_type<float2>(uint2(room[2],room[3]));
  float2 size=as_type<float2>(uint2(room[4],room[5]));
  float2 uv=float2(dot(d,axis)+size.x,d.x*axis.y-d.y*axis.x);
  float2 gap=min(uv,float2(size.x*2.f,size.y)-uv);
  if(any(gap<=0.f))continue;
  uint2 dims=uint2(room[9],room[10]);
  uint2 cell=min(uint2(uv*as_type<float>(room[8])),dims-1u);
  uint slot=grid[8]+2*(room[11]+cell.y*dims.x+cell.x);
  edge=smoothstep(0.f,.161f,min(gap.x,gap.y))*smoothstep(low,low+.072f,p.y)*(1.f-smoothstep(high-.21f,high,p.y));
  return uint2(grid[9]+grid[slot],grid[slot+1]);
 }
 return uint2(0);
}
inline void fixtureLight(float3 p,float3 n,float3 eye,float ao,int m,
                         thread float3& ambient,thread float3& specular,device const uint* grid){
 float edge=0;
 uint2 span=localLamps(p,edge,grid);
 if(!span.y)return;
 bool metal=m==17||m==19;
 float glossy=metal?.39f:m==128?.348f:m==76?.034f:m==80||m==95||m==96?.09f:.013f;
 float exponent=metal?41.f:m==128?59.f:m==76?15.f:21.f;
 if(m==142){glossy=.284f;exponent=51.f;}
 if(m==139){glossy=.229f;exponent=37.f;}
 if(m==141){glossy=.121f;exponent=21.f;}
 if(m>=130&&m<=138){
  glossy=m==130?.349f:m==132?.568f:m==134?.281f:m==133?.139f:m==135?.253f:.038f;
  exponent=m==130?29.f:m==132?62.f:m==134?104.f:26.f;
 }
 float3 fill=0,shine=0;
 for(uint i=span.x;i<uint(span.x)+span.y;i++){
  device const uint* lamp=grid+grid[10]+grid[i]*8;
  float4 point=as_type<float4>(uint4(lamp[0],lamp[1],lamp[2],lamp[3]));
  float3 d=point.xyz-p;
  float r2=dot(d,d),f=max(0.f,1.f-r2*point.w);
  if(f<=0.f)continue;
  float3 l=d*rsqrt(max(r2,.0001f));
  float facing=saturate(dot(l,n));
  float falloff=f*f*(2.86f/(1.f+.924f*r2));
  float3 energy=as_type<float3>(uint3(lamp[4],lamp[5],lamp[6]))*falloff;
  fill+=energy*(.17f+.96f*facing);
  float3 h=eye+l;
  float nh=saturate(dot(n,h)*rsqrt(max(dot(h,h),.0001f)));
  shine+=energy*facing*pow(nh,exponent);
 }
 ambient+=edge*ao*fill;
 specular+=edge*glossy*ao*shine;
}
