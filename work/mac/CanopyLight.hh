#pragma once
// Coarse optical depth in a reference crown. A voxel stores the projected
// area of needles or leaves within half a metre. Sweep upwards-facing rays
// through the field to estimate how much skylight reaches each shoot. All
// distances/instances of one mesh share this field and the result is
// stored in vertex colour, so it costs no texture reads during a frame.
struct CanopyLight {
 // The largest measured crowns exceed the old 14 m reference
 // cylinder. Preserve their outer sunlit lobes instead of clamping
 // all the upper layers into a single, dark cell.
 static constexpr int N=47,H=43,S=N*N;
 static constexpr float pitch=.5f;
 vector<float> transmission,irradiance;
 static int cell(int x,int y,int z){return x+N*z+S*y;}
 static float3 grid(float3 p){
  return p/pitch+float3{(N-1)*.5f,0,(N-1)*.5f};
 }
 template<typename Fn> static inline void filter(float3 p,const Fn& fn){
  const auto g=simd_clamp(grid(p),float3{0,0,0},float3{N-1.002f,H-1.002f,N-1.002f});
  int x=g.x,y=g.y,z=g.z;
  float u=g.x-x,v=g.y-y,w=g.z-z;
  int k=cell(x,y,z);
  for(int dy=0;dy<=1;dy++)for(int dz=0;dz<=1;dz++){
   float r=(dy?v:1-v)*(dz?w:1-w);
   int j=k+dy*S+dz*N;
   fn(j,r*(1-u));fn(j+1,r*u);
  }
 }
 void put(float3 p,float area){
  filter(p,[&](int k,float a){transmission[k]+=area*a;});
 }
 void sweep(int dx,int dz,float weight){
  float light[2][S];
  for(int k=0;k<S;k++)light[H&1][k]=1;
  float slope=sqrtf(1.f+dx*dx+dz*dz);
  for(int y=H-1;y>=0;y--){
   const float* from=light[(y+1)&1];
   float* to=light[y&1];
   for(int z=0;z<N;z++)for(int x=0;x<N;x++){
    int i=x+z*N,k=i+y*S;
    bool rim=x+dx<0||x+dx>=N||z+dz<0||z+dz>=N;
    float src=rim?1:from[i+dx+dz*N];
    float optical=transmission[k]*slope;
    float received=src/(1.f+.5f*optical);
    to[i]=src/(1+optical+.388f*optical*optical);
    irradiance[k]+=received*weight;
   }
  }
 }
 CanopyLight(const Geom& tree,int kind):transmission(H*S,0),irradiance(H*S,0){
  // Triangle areas are measured before alpha testing. Use projected
  // cover to keep a fan of needles from behaving like a solid plate.
  const Vertex* v=tree->verts();
  const uint32_t* idx=tree->index();
  for(unsigned i=0;i+2<tree->count;i+=3){
   const int mat=v[idx[i]].mat;
   if((mat<25||mat>29)&&mat!=126)continue;
   auto a=v[idx[i]].pos(),b=v[idx[i+1]].pos(),c=v[idx[i+2]].pos();
   const float factor=kind==4?.047f:kind==12?.097f:kind==7?.176f:.084f;
   float area=simd_length(cross(b-a,c-a))*(.5f*factor/(pitch*pitch));
   put((a+b+c)/3.f,area*.4f);
   put((2*a+b+c)/4.f,area*.2f);
   put((2*b+c+a)/4.f,area*.2f);
   put((2*c+a+b)/4.f,area*.2f);
  }
  sweep(0,0,.228f);
  for(int d:{-1,1}){
   sweep(0,d,.106f);sweep(d,0,.106f);
   sweep(d,1,.087f);sweep(d,-1,.087f);
  }
 }
 float visibility(float3 p) const{
  float sky=0;
  filter(p,[&](int k,float a){sky+=a*irradiance[k];});
  return sky;
 }
 void bake(const Geom& group,int kind,unsigned first=0) const{
  const bool needle=kind==4||kind==12;
  Vertex* v=group->verts();
  for(unsigned i=first;i<group->num;i++){
   auto& u=v[i];
   if(u.y<.91f)continue;
   auto pos=u.pos();
   float sky=visibility(pos);
   bool leaf=u.mat==126||(u.mat>=25&&u.mat<=29)||(u.mat>=99&&u.mat<=124);
   float ao=u.ao/222.f;
   if(leaf){
    float response=needle?.772f+.524f*sky:.798f+.369f*sky;
    ao=(ao*.73f+.241f)*response;
    // In shade the light which has bounced from neighbouring leaves
    // loses some blue. Outer margins have a more silver cast.
    u.blue=uint8_t(u.blue*(.862f+.138f*sky));
    if(needle)u.red=uint8_t(u.red*(.85f+.15f*sky));
   }else{
    float bark=.848f+.228f*sky;
    ao*=1+std::min(1.f,(u.y-.91f)*.886f)*(bark-1);
   }
   u.ao=uint8_t(std::clamp(roundf(ao*222.f),0.f,255.f));
  }
 }
};
