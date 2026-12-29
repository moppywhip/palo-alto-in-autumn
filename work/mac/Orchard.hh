#pragma once
// All trees of a given habit and seed share one canopy mesh. The standing
// branches and twigs are the same as in the coarser models. At street level
// each bud grows short forked shoots with a blade attached at each node.
struct Orchard {
 struct Tip{float x,y,z,scale,hue,warmth,azimuth;};
 static_assert(sizeof(Tip)==7*sizeof(float));
 uint32_t seed;
 int kind;
 bool metres;
 vector<Vertex> v;
 vector<uint32_t> ix,wood,sprays;
 shared_ptr<CanopySteps> cuts=make_shared<CanopySteps>();
 const float3 up={0,1,0};
 static constexpr float tau=6.283185307f;
 Orchard(int k,int variant,const Geom& tree,int count):seed(160761+37*k+variant*1441),kind(k),metres(variant>=200){
  auto old=tree->verts();auto index=tree->index();
  v.reserve(tree->num+count*1416);ix.reserve(tree->count+count*2736);
  v.assign(old,old+tree->num);
  for(int i=0;i<tree->count;i+=3){
   int mat=old[index[i]].mat;
   auto& group=mat>=25&&mat<=28?sprays:wood;
   group.insert(group.end(),index+i,index+i+3);
  }
 }
 float unit(){
  seed=seed*1664525u+1013904223u;
  return float(seed>>8)/16777216.f;
 }
 float rand(float a,float b){return a+(b-a)*unit();}
 float3 radial(float az,float r,float h){return float3{r*cosf(az),h,r*sinf(az)};}
 static float3 direction(float3 u){return u*simd_rsqrt(std::max(1.e-10f,simd_length_squared(u)));}
 static uint8_t pack(float x){return uint8_t(sat(x)*255.f+.5f);}
 void vert(float3 p,float3 n,float u,float t,float3 rgb,float ao,int m){
  v.push_back({p.x,p.y,p.z,u,t,pack(rgb.x),pack(rgb.y),pack(rgb.z),uint8_t(std::min(255.f,ao*222.f)),
   int8_t(n.x*126),int8_t(n.y*126),int8_t(n.z*126),int8_t(m)});
 }
 void face(uint32_t a,uint32_t b,uint32_t c,uint32_t d){
  ix.push_back(a);ix.push_back(b);ix.push_back(c);
  ix.push_back(a);ix.push_back(c);ix.push_back(d);
 }
 void twig(float3 a,float3 b,float3 tangent,float thickness){
  auto i=uint32_t(v.size());
  const auto along=direction(b-a);
  auto d=cross(tangent,along);
  if(simd_length_squared(d)<.0001f)d=cross(fabsf(along.y)<.96f?up:float3{0,0,1},along);
  d=direction(d);auto e=cross(along,d);
  const float3 color={.339f,.243f,.152f};
  for(float3 side:{d,e}){
   auto n=cross(side,along);
   vert(a-side*thickness,n,0,0,color,.84f,125);
   vert(a+side*thickness,n,1,0,color,.84f,125);
   vert(b+side*thickness*.53f,n,1,1,color,.95f,125);
   vert(b-side*thickness*.53f,n,0,1,color,.95f,125);
   face(i,i+1,i+2,i+3);i+=4;
  }
 }
 int specimen(float age){
  if(kind==8)return 26+int(unit()*3);
  if(kind==1)return 29+int(unit()*3);
  if(kind==5)return 32+int(unit()*2);
  if(kind==11)return 34+int(unit()*2);
  if(kind==15)return 36+int(unit()*2);
  if(kind==16)return 38+int(unit()*2);
  if(kind==18)return 40+int(unit()*3);
  if(kind==17)return 43+int(unit()*2);
  if(kind==0||kind==6){
   if(age<.12f)return 16+int(unit()*2);
   if(age>.884f)return 23+int(unit()*3);
   if(age>.739f)return 9+int(unit()*3);
   return int(unit()*9);
  }
  if(kind==3)return unit()<.771f?12+int(unit()*2):18+int(unit()*3);
  if(kind==10||kind==14)return unit()<.54f?14+int(unit()*2):18+int(unit()*3);
  return age>.562f?21+int(unit()*2):18+int(unit()*3);
 }
 // V is measured away from the end of the petiole. Keep the attachment
 // point fixed when the scanned leaf is asymmetric and when it folds.
 void blade(float3 root,float3 dir,float3 norm,float size,float age,float shade){
  static const float ox[]={.506,.528,.468,.520,.458,.534,.529,.619,.476,.679,.314,.313,.522,.412,.456,.648,.429,.428,.553,.509,.523,.67,.563,.629,.488,.448};
  static const float oy[]={.055,.057,.041,.061,.057,.035,.055,.049,.018,.063,.033,.008,.094,.154,.07,.008,.086,.008,.055,.055,.037,.064,.018,.051,.137,.063};
  static const float studies[]={1.061f,1.061f,1.061f,1.041f,1.041f,1.041f,.549f,.549f,.249f,.249f,.734f,.734f,.668f,.668f,.737f,.737f,.737f,.584f,.584f};
  int j=specimen(age),m=j>=26?99:99+j;
  const float extra=j>=26?2.f*(j-25):0;
  const float aspect=j>=26?studies[j-26]:j<12||j==16||j==17?1.f:j<23?.667f:.5f;
  size*=rand(.761f,1.19f)*(kind==0?1.091f:kind==5?1.204f:kind==1?.93f:kind==10?.819f:kind==15?1.644f:kind==17?.82f:kind==16?.657f:kind==8?.83f:kind==11?1.437f:1.f);
  float width=size*aspect*rand(.86f,1.127f);
  float3 axis=direction(dir);
  float3 side=cross(axis,norm);
  if(simd_length_squared(side)<.00001f)side=cross(axis,fabsf(axis.y)<.96f?up:float3{0,0,1});
  side=direction(side);
  float3 normal=cross(side,axis);
  const float fold=rand(-.372f,.489f);
  const float curl=rand(-.216f,.244f);
  const float petiole=j>=26?.016f:oy[j];
  const float rib=j>=26?.5f:ox[j];
  auto base=root-(axis+normal*(curl*.466f))*(size*petiole);
  auto i=uint32_t(v.size());
  auto dye=float3{1,1,1}*rand(.866f,1.f);
  for(int l=0;l<3;l++){
   // Fold through the actual vein, which need not be at the midpoint
   // in the source scan. The socket lies exactly on the woody shoot.
   float u=l==1?rib:.5f*l;
   float t=u-rib;u+=extra;
   float3 p=base+side*t*width+normal*(fold*std::abs(t)*width);
   float3 n=normal-side*(fold*(l-1));
   vert(p,direction(n-normal*.006f+axis*curl),u,0,dye,shade*.824f,m);
   vert(p+axis*size+normal*(curl*size*.466f),direction(n-axis*curl),u,1,dye,shade,m);
  }
  face(i,i+2,i+3,i+1);face(i+2,i+4,i+5,i+3);
 }

 #include "Needles.inc"
 // A bud carries four short shoots. Each has a curved terminal
 // length and alternating lateral growth from actual nodes on the
 // length of the shoot. Woody attachments never span empty air.
 void cluster(const Tip& t,vector<uint32_t>& offsets){
  if(kind==4||kind==12){
   if(kind==4)coast(t);else stone(t);
   offsets.push_back(uint32_t(ix.size()));
   return;
  }
  const float3 p={t.x,t.y,t.z};
  const bool droop=kind==9||kind==11||kind==13;
  const bool wide=kind==3||kind==16||kind==18;
  const bool upright=kind==1||kind==8||kind==10;
  const float fall=sat(.396f+t.warmth+t.y*.009f+rand(-.202f,.22f));
  const float sky=sat(t.y*.072f+hypotf(t.x,t.z)*.038f-.121f);
  const float brightness=(.64f+.356f*sky)*t.hue;
  const float lean=t.azimuth+rand(-.486f,.486f);
  const float lift=droop?-.214f:upright?.319f:wide?.063f:.121f;
  const float bend=droop?.366f:upright?.026f:.131f;
  const float turn=rand(-.262f,.284f);
  // Scans with different margins expose different amounts of sky.
  // Match area rather than stretching the entire branch silhouette.
  const float fill=kind==15?1.038f:kind==5?1.115f:kind==0&&metres?1.214f:
    kind==6||kind==10||kind==11||kind==14||kind==16||kind==17?1.175f:1.119f;
  const float size=std::clamp(t.scale*.181f,.156f,.235f)*fill;
  const float base=metres?2.984f:2.767f,ceiling=metres?22.f:14.07f;
  auto limit=[&](float3 a){a.y=std::clamp(a.y,base,ceiling);return a;};
  const float side=unit()<.5f?-1.f:1.f;
  for(int i=0;i<4;i++){
   // Keep one continuation, two splayed fans, a shorter return.
   const float bearing=lean+side*(i==0?0.f:i==1?1.392f:i==2?-1.276f:2.949f)+rand(-.356f,.352f);
   const float3 right=radial(bearing+tau*.25f,1,0);
   const float3 normal=radial(bearing,1,0);
   const float reach=(metres?1.114f:1.079f)*t.scale*(i==3?rand(.564f,.938f):rand(.797f,1.114f));
   float tilt=(i==0?rand(.221f,.867f):i==3?rand(-.914f,.506f):rand(-.872f,.751f))+lift;
   float3 axis=direction(normal+up*tilt);
   float curl=turn+rand(-.244f,.218f),arch=bend+rand(-.083f,.128f);
   float3 a=limit(p+reach*(axis*.324f+up*(arch*.664f)-right*curl*.273f));
   float3 b=limit(p+reach*(axis*.642f+up*(arch*.49f)+right*curl*.453f));
   float3 c=limit(p+reach*(axis+right*curl-up*(.604f*arch)));
   float stem=std::clamp(reach*.0124f,.0071f,.0173f);
   twig(p,a,right,stem);twig(a,b,right,stem*.773f);twig(b,c,right,stem*.526f);

   float age=sat(fall+rand(-.174f,.158f));
   float shade=std::clamp(brightness*rand(.904f,1.126f),.538f,1.114f);
   float first=i%2?side:-side;
   float twist=rand(-.697f,.641f);
   // A run of slowly turning leaves. The first pair beside a junction
   // shelters under the later ones, and tips catch the cooler skylight.
   auto leaves=[&](float3 u,float3 v,float3 across,int count,float light,float span,bool end){
    auto heading=direction(v-u);
    auto underside=direction(cross(heading,across));
    if(underside.y<0)underside=-underside;
    float phi=twist+rand(-.315f,.413f);
    for(int j=0;j<count;j++){
     const bool bud=end&&j==count-1;
     float f=bud?1.f:(j+rand(.23f,.914f))/count;
     auto site=u+(v-u)*f;
     const float sign=j%2?1.f:-1.f;
     float roll=phi+f*.453f+rand(-.309f,.318f);
     float3 transverse=(across*cosf(roll)+underside*sinf(roll))*sign;
     auto dir=heading*(bud?1.12f:rand(.204f,.667f)+.26f*f)+
              transverse*(bud?.145f:rand(.639f,1.133f))+up*(rand(-.542f,.348f)-.425f*bend);
     auto norm=up*rand(.519f,1.253f)+transverse*rand(-.954f,.936f)+heading*rand(-.741f,.774f)+normal*.12f;
     blade(site,dir,norm,span*(.978f+.062f*f),sat(age+rand(-.161f,.185f)),light*(.918f+.104f*f));
    }
   };
   int n=(kind==15?5:kind==16?12:kind==8?10:kind==5?7:8)+int(unit()*3);
   leaves(p,a,right,n/3,shade*.835f,size*.83f,false);
   leaves(a,b,right,n/2,shade*.954f,size*.956f,false);
   leaves(b,c,right,n-1,shade*1.067f,size,true);
   // Grow extra laterals on a separate random stream so the original
   // forks, orientation and leaf age on the next shoot stay unchanged.
   uint32_t next=0;
   const int forks=metres&&kind==0?6:kind==15||kind==5?4:5;
   for(int k=0;k<forks;k++){
    if(k==3){next=seed;seed^=0x5ad137b9u;}
    float sign=k%2?-first:first;
    float3 fork=k==0?a:k==1?a+(b-a)*rand(.193f,.811f):k==2?b:
                k==3?p+(a-p)*rand(.435f,.907f):k==4?b+(c-b)*rand(.108f,.446f):a+(b-a)*rand(.09f,.94f);
    float3 grow=direction(axis*rand(.026f,.755f)+right*sign*rand(.753f,1.165f)+up*rand(-.991f,.951f));
    float3 across=direction(cross(grow,up));
    float len=t.scale*rand(.453f,.796f)*(k==2?.838f:1.f);
    auto elbow=limit(fork+len*(grow*.467f+up*rand(.009f,.193f)-across*rand(-.143f,.136f)));
    auto tip=limit(fork+len*(grow-up*bend+across*rand(-.254f,.223f)));
    twig(fork,elbow,across,stem*.429f);twig(elbow,tip,across,stem*.283f);
    int count=n+int(unit()*3)-(k==2?1:0);
    float light=shade*rand(.939f,1.105f);
    leaves(fork,elbow,across,count/2,light*.901f,size*.934f,false);
    leaves(elbow,tip,across,count-count/2,light,size,true);
   }
   seed=next;
   offsets.push_back(uint32_t(ix.size()));
  }
 }
 // One index window contains fine shoots, the common skeleton and
 // coarse sprays in matching shuffled order. At the small replacement
 // trees, exchange individual fans to preserve all 64 gradations.
 void populate(const Tip* tips,int count){
  constexpr int bins=CanopySteps::bins;
  const int stride=kind==4?4*4*3:9*2*3;
  if(size_t(count)*stride!=sprays.size())throw std::runtime_error("Shoot and spray counts differ.");
  vector<int> order;
  for(int i=0;i<count;i++){
   order.push_back(i);
   std::swap(order.back(),order[int(unit()*(i+1))]);
  }
  vector<uint32_t> fine{0},coarse{0};
  for(int i:order){
   cluster(tips[i],fine);
   const int splits=kind==4||kind==12?1:4;
   const uint32_t base=coarse.back();
   for(int j=1;j<=splits;j++)coarse.push_back(base+(stride/6*j/splits)*6);
  }
  if(fine.size()!=coarse.size()||fine.size()<=bins||coarse.back()!=sprays.size())
   throw std::runtime_error("Canopy cuts do not cover all the shoots.");
  cuts->sprigs=fine;
  ix.insert(ix.end(),wood.begin(),wood.end());
  auto middle=uint32_t(ix.size());
  for(int i:order){
   auto start=sprays.begin()+stride*i;
   ix.insert(ix.end(),start,start+stride);
  }
  for(int i=0;i<=bins;i++){
   size_t cut=i*(fine.size()-1)/bins;
   cuts->start[bins-i]=fine[cut];
   cuts->size[bins-i]=middle+coarse[cut]-fine[cut];
  }
 }
 Geom finish(id<MTLDevice> gpu,const Geom& tree){
  const auto g=make_shared<Mesh>();
  // Fine geometry is at the front of the index buffer, followed by the
  // permanent skeleton and the matching sprays in reverse order of use.
  // A signed byte per vertex lets the shader fade just those shoots which
  // are changing. The trunk never has to be drawn a second time.
  cuts->ranks=[gpu newBufferWithLength:v.size() options:MTLResourceStorageModeShared];
  if(!cuts->ranks)throw std::runtime_error("Canopy rank allocation failed.");
  auto ranks=static_cast<int8_t*>(cuts->ranks.contents);
  std::fill_n(ranks,v.size(),int8_t(0));
  auto mark=[&](uint32_t first,uint32_t stop,int rank){
   for(auto i=first;i<stop;i++){
    auto& value=ranks[ix[i]];
    if(value&&value!=rank)throw std::runtime_error("Overlapping canopy shoots.");
    value=int8_t(rank);
   }
  };
  for(int i=1;i<=CanopySteps::bins;i++){
   mark(cuts->start[i],cuts->start[i-1],i);
   mark(cuts->end(i),cuts->end(i-1),-i);
  }
  g->num=uint32_t(v.size());g->count=cuts->size[CanopySteps::bins];g->detail=cuts;
  g->v=[gpu newBufferWithBytes:v.data() length:v.size()*sizeof(Vertex) options:MTLResourceStorageModeShared];
  g->i=[gpu newBufferWithBytes:ix.data() length:ix.size()*sizeof(uint32_t) options:MTLResourceStorageModeShared];
  if(!g->v||!g->i)throw std::runtime_error("Leaf mesh allocation failed.");
  g->center=tree->center;g->radius=tree->radius+1;
  return g;
 }
};
