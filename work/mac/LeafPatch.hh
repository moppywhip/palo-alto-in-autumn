#pragma once
// Mark the curled nine-vertex meshes from fallen() once, after decoding
// the immutable block. The normal color draw still submits one index range.
// Put their triangles last, so only their shadows go in the moving pass.
struct LooseBlade {
 float3 pos={},velocity={};
 float angle=0,pitch=0,roll=0,spin=0,elapsed=0,cooldown=0;
 bool asleep=false;
 // Keep the two rendered poses, including after contact and slowdown.
 float4 rotation={0,0,0,1},past={},prior={0,0,0,1};
};
struct LeafPatch {
 vector<float4> centers;
 uint32_t indices=0;
 // Only the render queue updates these. Separated from the immutable
 // centers so visiting one pile never allocates state for a whole street.
 std::unordered_map<uint32_t,LooseBlade> shifted;
 uint32_t instance=0;
 bool campus=false;
 float2 lo={1e6f,1e6f},hi={-1e6f,-1e6f};
 static bool tagged(const Vertex& v){
  return v.mat>=99&&v.mat<=124&&v.v<0.f;
 }
 bool near(float2 p,float d)const{
  return !centers.empty()&&simd_all(p>=lo-d)&&simd_all(p<=hi+d);
 }
 void collect(Vertex* v,uint32_t n,uint32_t* tri,uint32_t count){
  for(uint32_t i=0;i<n;i++){
   if(!tagged(v[i]))continue;
   if(i+9>n||v[i].v!=-2.f||v[i+4].v!=-1.5f||v[i+8].v!=-1.f)
    throw std::runtime_error("Broken ground leaf.");
   auto p=v[i+4].pos();
   float size=length(v[i+7].pos().xz-v[i+1].pos().xz);
   float width=length(v[i+5].pos().xz-v[i+3].pos().xz);
   centers.push_back(float4{p.x,p.y,p.z,(size+width)*.5f});
   lo=simd::min(lo,p.xz);hi=simd::max(hi,p.xz);
   float offset=2.f*(centers.size()-1);
   for(int k=0;k<9;k++)v[i+k].v-=offset;
   i+=8;
  }
  if(centers.empty())return;
  indices=uint32_t(24*centers.size());
  if(indices>count)throw std::runtime_error("Ground leaf index overflow.");
  // Preserve submission order, including adjacent panes and coplanar paint.
  vector<uint32_t> tail;
  tail.reserve(indices);
  uint32_t head=0;
  for(uint32_t i=0;i<count;i+=3){
   if(tagged(v[tri[i]]))tail.insert(tail.end(),tri+i,tri+i+3);
   else{
    if(i!=head)memcpy(tri+head,tri+i,12);
    head+=3;
   }
  }
  if(tail.size()!=indices)throw std::runtime_error("Ground leaf triangle count.");
  memcpy(tri+head,tail.data(),indices*sizeof(uint32_t));
 }
};
