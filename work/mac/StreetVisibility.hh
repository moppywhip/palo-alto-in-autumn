#pragma once
// A cell can hold both sides of an intersection and the contents of a
// dozen shops. Keep small contiguous batches in the original index order
// so equal-depth trim, glass, the camera and reflections all agree.
struct StreetParts {
 struct Group {float3 center,extent;uint32_t first,count;};
 struct Wall {float3 corners[4];};
 vector<Group> groups;
 vector<Wall> walls;
 static bool opaque(int m){
  return m==0||m==1||m==3||(m>=5&&m<=9)||m==12||m==14||m==17||m==18||
         m==23||m==37||m==39||m==40||m==41||m==79||(m>=82&&m<=86);
 }
 void collect(Vertex* v,const uint32_t* indices,uint32_t count){
  // Extract only flat upright quads with uninterrupted depth. The
  // second triangle shares the exact diagonal. Never use panes, doors,
  // cutout cards or a building footprint as an occluding surface.
  float3 lo={1e9f,1e9f,1e9f},hi=-lo;
  uint32_t start=0;
  float pad=0;
  for(uint32_t j=0;j<count;j+=3){
   const auto* tri=indices+j;
   auto& a=v[tri[0]];
   uint8_t m=uint8_t(a.mat);
   if(j+6<=count&&tri[3]==tri[0]&&tri[4]==tri[2]&&opaque(m)){
    auto p=a.pos(),q=v[tri[1]].pos(),s=v[tri[2]].pos(),t=v[tri[5]].pos();
    if(fabsf(t.y-p.y)>1.f&&length_squared(q.xz-p.xz)>.84f&&
       simd_all(p.xz==t.xz)&&simd_all(q.xz==s.xz)&&p.y==q.y&&s.y==t.y&&
       fabsf(a.v)<1800.f&&fabsf(v[tri[1]].v)<1800.f&&
       fabsf(v[tri[2]].v)<1800.f&&fabsf(v[tri[5]].v)<1800.f)
     walls.push_back({p,q,s,t});
   }
   for(int k=0;k<3;k++){
    auto& b=v[tri[k]];
    lo=simd_min(lo,b.pos());hi=simd_max(hi,b.pos());
    if(fabsf(b.v)>2048.f||m==49)pad=16.f;
    else if((m>=25&&m<=32)||m==15||m==126||m==149)pad=std::max(pad,.65f);
   }
   uint32_t size=j+3-start;
   if(j+3==count||size>=3*1536||
      (size>=3*208&&size%(3*32)==0&&length_squared(hi-lo)>96.f)){
    groups.push_back({(lo+hi)*.5f,(hi-lo)*.5f+(.066f+pad),start,size});
    lo=float3{1e9f,1e9f,1e9f};hi=-lo;pad=0;start=j+3;
   }
  }
 }
};

// A conservative depth grid for the *current* eye. Fill a square only
// if its four corners are inside the projected polygon. Keep the far
// side of the wall. Reject a box only if its nearest possible depth is
// behind every covered square. No feedback from an earlier camera pose.
struct StreetVisibility {
 static constexpr int X=128,Y=80;
 float depth[Y][X];
 float4x4 projection;
 float4 ax,ay,az;
 bool enabled=true;
 size_t skipped=0;
 void reset(float4x4 clip){
  projection=clip;
  ax=simd_abs(clip.columns[0]);ay=simd_abs(clip.columns[1]);az=simd_abs(clip.columns[2]);
  for(auto& row:depth)std::fill_n(row,X,1e9f);
  skipped=0;
 }
 void paint(const StreetParts::Wall& wall){
  float2 uv[4];
  float far=0.f;
  float2 lo={X,Y},hi={0,0};
  for(int i=0;i<4;i++){
   auto v=projection*float4{wall.corners[i].x,wall.corners[i].y,wall.corners[i].z,1};
   if(v.w<.1f||v.w>150.f)return;
   far=std::max(far,v.w);
   uv[i]=(v.xy/v.w+1.f)*float2{X*.5f,Y*.5f};
   lo=simd_min(lo,uv[i]);hi=simd_max(hi,uv[i]);
  }
  int y0=std::max(0,int(ceilf(lo.y))),y1=std::min(Y,int(floorf(hi.y)));
  if(y0>=y1||hi.x<1.f||lo.x>X-1.f||hi.x-lo.x<1.f)return;
  // Express each edge as inward half-space n.p >= c. Erode it by
  // one square in the direction of its most exposed corner.
  float2 center=(uv[0]+uv[1]+uv[2]+uv[3])*.25f;
  float2 n[4];float c[4];
  for(int i=0;i<4;i++){
   auto e=uv[(i+1)&3]-uv[i];float2 a={-e.y,e.x};
   if(dot(a,center-uv[i])<0)a=-a;
   if(dot(a,center-uv[i])<.001f)return;
   n[i]=a;
   c[i]=dot(a,uv[i])-std::min(0.f,a.x)-std::min(0.f,a.y)+.023f*(fabsf(a.x)+fabsf(a.y));
  }
  for(int y=y0;y<y1;y++){
   float left=0,right=X-1;
   for(int i=0;i<4;i++){
    float rhs=c[i]-n[i].y*y;
    if(n[i].x>0)left=std::max(left,rhs/n[i].x);
    else if(n[i].x<0)right=std::min(right,rhs/n[i].x);
    else if(rhs>0){right=-1;break;}
   }
   if(left>right)continue;
   int stop=int(floorf(right));
   for(int x=int(ceilf(left));x<=stop;x++)depth[y][x]=std::min(depth[y][x],far+.08f);
  }
 }
 bool sees(float3 center,float3 half){
  if(!enabled)return true;
  auto clip=projection*float4{center.x,center.y,center.z,1};
  auto extent=ax*half.x+ay*half.y+az*half.z;
  float near=clip.w-extent.w,far=clip.w+extent.w;
  if(far<=.01f||simd_any(simd_abs(clip.xy)>extent.xy+far))return false;
  if(near<.24f)return true;
  float2 a=clip.xy-extent.xy,b=clip.xy+extent.xy;
  float2 lo=(simd_min(a/near,a/far)+1.f)*float2{X*.5f,Y*.5f};
  float2 hi=(simd_max(b/near,b/far)+1.f)*float2{X*.5f,Y*.5f};
  int x0=std::clamp(int(lo.x),0,X-1),x1=std::clamp(int(hi.x),0,X-1);
  int y0=std::clamp(int(lo.y),0,Y-1),y1=std::clamp(int(hi.y),0,Y-1);
  if(depth[(y0+y1)/2][(x0+x1)/2]>=near)return true;
  for(int y=y0;y<=y1;y++)for(int x=x0;x<=x1;x++)if(depth[y][x]>=near)return true;
  ++skipped;return false;
 }
};
