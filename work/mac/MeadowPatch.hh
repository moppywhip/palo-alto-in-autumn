#pragma once
// Extract the terrain and poured surfaces once, on the scene-building queue.
// Only this small subset of a cell's triangles is used for grass placement.
struct MeadowPatch {
 float2 a,b,c;
 float left,right,top,bottom;
 uint8_t type;
 float ya,yb,yc; // height of each corner, for leaves settling on pavement
 static void collect(vector<MeadowPatch>& result,const Vertex* v,const uint32_t* indices,size_t count){
  for(size_t k=0;k+2<count;k+=3){
   auto& a=v[indices[k]];
   if(a.y<.085f||a.y>.31f)continue;
   int m=static_cast<uint8_t>(a.mat);
   if((m>=99&&m<=126)||m==25||m==30||m==32||m==33||m==34||m==35||m==43)continue;
   auto& b=v[indices[k+1]];auto& c=v[indices[k+2]];
   if(abs(b.y-a.y)>.084f||abs(c.y-a.y)>.084f)continue;
   float2 u=a.pos().xz,w=b.pos().xz,z=c.pos().xz;
   float2 lo=simd_min(simd_min(u,w),z),hi=simd_max(simd_max(u,w),z);
   if((hi.x-lo.x)*(hi.y-lo.y)<.0009f)continue;
   if(fabsf((w.x-u.x)*(z.y-u.y)-(w.y-u.y)*(z.x-u.x))<.0002f)continue;
   uint8_t kind=255;
   if(m==4&&a.u> -3000.f&&b.u> -3000.f&&c.u> -3000.f){
    if(fabsf(a.y-.105f)<.0001f)kind=a.red<120?3:1;
    else if(fabsf(a.y-.128f)<.0001f)kind=2;
   }
   result.push_back({u,w,z,lo.x,hi.x,lo.y,hi.y,kind,a.y,b.y,c.y});
  }
 }
};
