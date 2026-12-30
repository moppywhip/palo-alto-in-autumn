#pragma once
#include "Support.hh"
#include "CampusField.hh"
#include <bit>

// Short-range height queries against actual paving triangles. A leaf can
// tumble off a curb, or hit its face and lose energy in the gutter. Keep a
// copy of the nearby faces only. Streamed blocks can be evicted at any time.
struct Paving {
 static constexpr int size=32;
 float2 origin={1e5f,1e5f};
 vector<MeadowPatch> surface;
 array<vector<uint32_t>,size*size> grid;
 void add(const MeadowPatch& t){
  if(t.right<origin.x||t.left>=origin.x+size||t.bottom<origin.y||t.top>=origin.y+size)return;
  int x0=std::max(0,int(t.left-origin.x)),x1=std::min(size-1,int(t.right-origin.x));
  int z0=std::max(0,int(t.top-origin.y)),z1=std::min(size-1,int(t.bottom-origin.y));
  uint32_t n=uint32_t(surface.size());
  surface.push_back(t);
  for(int z=z0;z<=z1;z++)for(int x=x0;x<=x1;x++)grid[z*size+x].push_back(n);
 }
 void around(const vector<Geom>& blocks,float2 p,bool force){
  if(!force&&simd_all(simd_abs(p-origin-size*.5f)<4.f))return;
  origin=float2{floorf(p.x),floorf(p.y)}-size*.5f;
  surface.clear();
  for(auto& cells:grid)cells.clear();
  for(auto& g:blocks){
   if(simd_any(simd_abs(g->center.xz-p)>g->radius+size))continue;
   for(auto& t:g->meadow)add(t);
  }
 }
 float at(float2 p)const{
  float2 local=p-origin;
  if(simd_any(local<0.f)||simd_any(local>=float(size)))return -1;
  float y=0;
  for(uint32_t n:grid[int(local.y)*size+int(local.x)]){
   const auto& t=surface[n];
   if(p.x<t.left||p.x>t.right||p.y<t.top||p.y>t.bottom)continue;
   float2 u=t.b-t.a,v=t.c-t.a,q=p-t.a;
   float det=u.x*v.y-u.y*v.x;
   float b=(q.x*v.y-q.y*v.x)/det,c=(q.y*u.x-q.x*u.y)/det;
   if(b>=-.00002f&&c>=-.00002f&&b+c<=1.00002f)
    y=std::max(y,t.ya+b*(t.yb-t.ya)+c*(t.yc-t.ya));
  }
  return y;
 }
};

// The two ends of a sweep are positions of the same point on a shoe
// or tyre, from the same rendered poses the velocity pass receives.
struct Brush {
 float3 start,end;
 float2 aim;
 float speed;
 bool wheel,player;
};
struct Leaves {
 Paving floor;
 const CampusField* field=nullptr;
 vector<Brush> trail;
 vector<LeafPose> poses;
 vector<uint32_t> links;
 Buffer pose[3],link[3];
 float3 last={};
 float clock=-1;
 unsigned brushed=0,footprints=0,rolling=0,active=0;
 struct Deposit{LooseBlade leaf;unsigned stamp=0;};
 std::unordered_map<uint64_t,Deposit> deposits;
 unsigned frame=0,landings=0;
 void setup(GPU dev){
  for(int i=0;i<3;i++){
   pose[i]=buffer(dev,128*sizeof(LeafPose),@"Tumbling leaves");
   link[i]=buffer(dev,16384*sizeof(uint32_t),@"Ground leaf indices");
  }
 }
 static float score(float2 x){
  float t=x.x*.17281f+x.y*1.9745f;
  t=sinf(t)*15427.3951f;return t-floorf(t);
 }
 static float3 foot(const float* joint,float3 body,float angle,float side,float scale){
  constexpr float toe=.151f,sole=.011f;
  float a=(joint[0]*toe+joint[1]*sole+joint[2]*side+joint[3])*scale;
  float y=(joint[4]*toe+joint[5]*sole+joint[6]*side+joint[7])*scale;
  float t=(joint[8]*toe+joint[9]*sole+joint[10]*side+joint[11])*scale;
  float u=cosf(angle),v=sinf(angle);
  return body+float3{u*a-v*t,y,v*a+u*t};
 }
 void strokes(const City& city,float dt){
  trail.clear();
  if(dt<=0.f||city.lower)return;
  auto pos=city.p.pos();
  bool visible=false;
  auto sweep=[&](float3 a,float3 b,bool wheel,bool player){
   float2 q=b.xz-a.xz;
   float d=length(q),speed=d/dt;
   // Turns while standing still and discontinuities between poses do
   // not sweep the pavement. Cap the speed of a swinging toe at toe-off.
   if(speed<.225f||speed>24.f||d>2.f)return;
   if((std::min(a.y,b.y)>.54f||std::max(a.y,b.y)<-.05f)&&(!field||!field->sample(b.xz)))return;
   trail.push_back({a,b,q/d,std::min(speed,12.7f),wheel,player});
  };
  for(const auto& a:city.traffic){
   if(a.kind!=5||a.data[0]<.5f||(a.key>=114&&a.key<=118))continue;
   bool player=a.key==64||a.key==65;
   if(player)visible=true;
   if(a.data[2]<.082f||sq(a.x-pos.x)+sq(a.z-pos.z)>81.f)continue;
   float3 body={a.x,a.y,a.z},past={a.data[4],a.data[5],a.data[6]};
   if(a.key==65||(a.key>=40&&a.key<=43)){
    auto wheel=[&](float angle){return float3{cosf(angle),.0f,sinf(angle)}*(a.scale*.552f);};
    for(float d:{-1.f,1.f})sweep(past+wheel(a.data[7])*d,body+wheel(a.angle)*d,true,player);
   }else{
    auto joint=city.joints.data()+int(a.data[3])*4;
    for(int i=0;i<2;i++){
     auto m=joint+12*(i?11:5);
     float lateral=i?.089f:-.089f;
     sweep(foot(m+240,past,a.data[7],lateral,a.scale),foot(m,body,a.angle,lateral,a.scale),false,player);
    }
   }
  }
  // The first-person view has no visible rig. The eye follows the same
  // ground and the path distance drives the alternating foot positions.
  if(!visible&&city.p.speed>.15f){
   float2 d=pos.xz-last.xz;
   float dist=length(d);
   if(dist>.00001f&&dist<2.f){
    d/=dist;
    bool bike=city.cycling;
    float3 anchor={d.x,0.f,d.y};
    float3 down={0,bike?1.759f:1.636f,0};
    if(bike){
     for(float a:{-.552f,.552f})sweep(last-down+anchor*a,pos-down+anchor*a,true,true);
    }else{
     float s=.09f*sinf(city.p.walked*4.35f);
     float3 offset=anchor*.241f+float3{-d.y*s,.026f,d.x*s};
     sweep(last-down+offset,pos-down+offset,false,true);
    }
   }
  }
 }
 // A glancing brush just tips a blade over. The middle of the shoe
 // throws it forward, and the leading tyre edge pushes leaves outward.
 static float strike(LooseBlade& state,const Brush& b,float4 origin){
  float3 path=b.end-b.start;
  float t=sat(dot(state.pos.xz-b.start.xz,path.xz)/std::max(.0000001f,dot(path.xz,path.xz)));
  float3 hit=b.start+path*t;
  float dy=hit.y-state.pos.y;
  if(dy<-.068f||dy>.123f)return 0;
  auto r=state.pos.xz-hit.xz;
  float width=(b.wheel?.093f:.121f)+origin.w*.698f;
  float dist=length(r);
  if(dist>=width)return 0;
  float strength=(1.f-sq(dist/width))*(1.f-sat((dy-.028f)/.095f));
  if(strength<.022f)return 0;
  float seed=score(origin.xz);
  float2 across={-b.aim.y,b.aim.x};
  float side=dot(across,r);
  float sign=side<0?-1.f:1.f;
  float uv=sqrtf(strength);
  float power=uv*(.61f+.39f*seed)*std::min(1.23f,sqrtf(.204f*b.speed));
  float sideKick=sign*(b.wheel?2.182f:.761f+1.206f*dist/width);
  float2 move=b.aim*(b.wheel?1.692f:2.431f)+across*sideKick;
  state.velocity.xz=move*power;
  state.velocity.y=power*(b.wheel?.916f:1.556f)*(.824f+.347f*(1.f-seed));
  state.spin=sign*power*(7.5f+7.4f*seed);
  state.elapsed=0;
  state.cooldown=.326f;
  state.asleep=false;
  return power;
 }

 // Integrate in short steps so a bicycle frame cannot skip a curb.
 // Paper has little inertia. Air drag and ground drag are distinct, and
 // the blade opens back out on contact instead of tumbling indefinitely.
 void advance(LooseBlade& b,float4 origin,float dt,bool campus=false)const{
  if(dt<=0.f||b.asleep)return;
  const float seed=score(origin.xz);
  auto below=[&](float2 p){
   if(!campus)return floor.at(p);
   const auto plane=field?field->sample(p):0;
   return plane?CampusField::surface(plane,p):CampusWalk::missing;
  };
  auto liftOff=[&](float h){
   return h+(!campus&&h<.01f?.0137f:.0051f)+.0041f*seed;
  };
  float lift=0;
  int steps=std::max(1,int(ceilf(dt*120.f)));
  const float h=dt/steps;
  for(int i=0;i<steps;i++){
   float2 q=b.pos.xz+b.velocity.xz*h;
   float surface=below(q);
   if(campus?surface==CampusWalk::missing:surface<0.f)break;
   float y=liftOff(surface);
   if(y>b.pos.y+.035f){
    // Test horizontal components separately and let the remaining
    // tangential speed carry it along the kerb.
    if(below(float2{q.x,b.pos.z})>b.pos.y+.028f)b.velocity.x*=-.187f;
    if(below(float2{b.pos.x,q.y})>b.pos.y+.028f)b.velocity.z*=-.187f;
    q=b.pos.xz+b.velocity.xz*h;
    surface=below(q);
    if(surface>b.pos.y+.035f||surface==CampusWalk::missing){q=b.pos.xz;b.velocity.xz*=-.15f;surface=below(q);}
    y=std::min(b.pos.y+.033f,liftOff(surface));
   }
   b.pos.xz=q;
   b.elapsed+=h;
   b.cooldown=std::max(0.f,b.cooldown-h);
   b.velocity.y-=(6.712f+b.velocity.y*3.977f)*h;
   b.pos.y+=h*b.velocity.y;
   bool landed=b.pos.y<=y;
   if(landed){b.pos.y=y;b.velocity.y=b.velocity.y<-.52f?-.212f*b.velocity.y:0.f;}
   float damp=expf(-(landed?12.721f:2.912f+seed*.731f)*h);
   b.velocity.xz*=damp;
   b.angle+=b.spin*h;b.spin*=damp;
   lift=sat((b.pos.y-y)/std::max(.01f,.526f*origin.w));
   if(landed&&b.velocity.y==0.f&&dot(b.velocity,b.velocity)<.00027f&&b.cooldown<=0.f){
    b.asleep=true;b.velocity=0;b.spin=0;break;
   }
  }
  float t=b.elapsed;
  b.pitch=lift*(.494f+.586f*sinf(13.24f*t+1.81f*seed));
  b.roll=lift*(.76f*sinf(19.73f*t+4.91f*seed));
  auto a=simd_quaternion(b.angle,float3{0,1,0});
  auto r=simd_quaternion(b.roll,float3{1,0,0});
  auto p=simd_quaternion(b.pitch,float3{0,0,1});
  b.rotation=simd_mul(a,simd_mul(r,p)).vector;
 }
 bool brush(City& city,LooseBlade& leaf,float4 center,bool campus=false){
  if(leaf.cooldown>0)return false;
  for(const auto& b:trail){
   if(simd_any(simd_abs(b.end.xz-leaf.pos.xz)>.41f+simd_abs(b.start.xz-b.end.xz)))continue;
   if(!campus&&floor.at(leaf.pos.xz)>leaf.pos.y+.039f)continue;
   auto hit=strike(leaf,b,center);
   if(hit<=0)continue;
   brushed++;
   if(b.player){
    if(b.wheel)rolling++;else footprints++;
    float2 r=leaf.pos.xz-city.p.pos().xz;
    float angle=city.third?city.observer.a:city.p.a;
    float pan=dot(r,float2{-sinf(angle),cosf(angle)});
    float weight=.23f+.676f*hit;
    city.leafSide+=(std::clamp(pan*1.45f,-.35f,.35f)-city.leafSide)*weight/(city.dryLeaves+weight);
    city.dryLeaves+=weight;
   }
   return true;
  }
  return false;
 }
 // After the final rebound both bend angles are zero and the world-space
 // landing point stays fixed. Use those coordinates as a stable key even
 // as the actor list changes order and another leaf falls from that shoot.
 void landed(City& city,float dt){
  frame++;
  for(auto& a:city.traffic){
   if(a.kind!=3||a.data[0]!=0||a.data[1]!=0||a.y<-.01f||a.y>.36f)continue;
   uint64_t key=(uint64_t(std::bit_cast<uint32_t>(a.x))<<32)|std::bit_cast<uint32_t>(a.z);
   auto it=deposits.find(key);
   auto origin=float4{a.x,a.y,a.z,a.scale};
   if(it==deposits.end()&&(trail.empty()||simd_any(simd_abs(origin.xz-city.p.pos().xz)>11.f)))continue;
   LooseBlade fresh={};fresh.pos=origin.xyz;fresh.asleep=true;
   auto& b=it==deposits.end()?fresh:it->second.leaf;
   auto past=b.pos;
   float angle=b.angle,pitch=b.pitch,roll=b.roll;
   if(simd_all(simd_abs(b.pos.xz-city.p.pos().xz)<=11.f)){
    bool hit=brush(city,b,origin);
    if(it==deposits.end()){
     if(!hit)continue;
     landings++;
    }
    advance(b,origin,dt);
   }
   if(it==deposits.end())deposits.emplace(key,Deposit{b,frame});
   else it->second.stamp=frame;
   a.data[2]=roundf((2-pitch)*1023.75f)+4096.f*roundf((2+roll)*1023.75f);
   a.data[4]=past.x;a.data[5]=past.y;a.data[6]=past.z;a.data[7]=a.angle-angle;
   a.x=b.pos.x;a.y=b.pos.y;a.z=b.pos.z;a.angle-=b.angle;
   a.data[0]=-b.pitch;a.data[1]=b.roll;
  }
  std::erase_if(deposits,[&](auto& item){return item.second.stamp!=frame;});
 }
 void animate(City& city,LeafPatch& patch,float dt){
  // Snapshot before applying a new impulse, including a second kick
  // to a blade that has already come to rest elsewhere.
  for(auto& [i,b]:patch.shifted){
   b.past=vec4(b.pos);b.prior=b.rotation;
  }
  auto here=city.p.pos().xz;
  if(!trail.empty())for(uint32_t i=0;i<patch.centers.size();i++){
   auto center=patch.centers[i];
   if(simd_any(simd_abs(center.xz-here)>12.f)||(!patch.campus&&(center.y<-.01f||center.y>.36f)))continue;
   auto it=patch.shifted.find(i);
   LooseBlade fresh={};
   fresh.pos=center.xyz;fresh.past=vec4(fresh.pos);
   auto& leaf=it==patch.shifted.end()?fresh:it->second;
   if(brush(city,leaf,center,patch.campus)&&it==patch.shifted.end())patch.shifted.emplace(i,leaf);
  }
  for(auto& [i,b]:patch.shifted){
   if(!b.asleep){
    if(simd_all(simd_abs(b.pos.xz-here)<=11.f))advance(b,patch.centers[i],dt,patch.campus);
    if(!b.asleep)active++;
   }
  }
 }
 // Compact mapping per touched block. A zero means the original vertex.
 // Each buffer belongs to its in-flight frame and grows independently.
 template<class T>static void upload(GPU dev,Buffer __strong& data,const vector<T>& rows){
  size_t bytes=rows.size()*sizeof(T);
  if(!bytes)return;
  if(bytes>data.length)data=buffer(dev,bytes*2,data.label);
  memcpy(data.contents,rows.data(),bytes);
 }
 void update(City& city,const vector<Geom>& blocks,float time,bool enabled,int slot,Buffer instances,int& cursor,int end){
  auto p=city.p.pos();
  float d=time-clock;
  bool cut=clock<0||d<0||d>.22f||length(p-last)>3.2f;
  float dt=enabled&&!cut?d:0.f;
  if(enabled)floor.around(blocks,p.xz,cut);
  city.leafSide=0;city.dryLeaves=0;active=0;
  strokes(city,dt);
  landed(city,dt);
  last=p;clock=time;
  poses.clear();links.clear();
  for(auto& g:blocks){
   auto& t=g->litter;
   t.instance=0;
   if(t.centers.empty())continue;
   if(enabled&&t.near(p.xz,13.f))animate(city,t,dt);
   if(cursor>=end)continue;
   if(t.shifted.empty()){
    if(t.campus){
     Instance object={};object.last.w=-1.f;
     t.instance=cursor;((Instance*)instances.contents)[cursor++]=object;
    }
    continue;
   }
   uint32_t base=uint32_t(links.size());
   links.resize(base+t.centers.size());
   for(auto& [index,b]:t.shifted){
    links[base+index]=uint32_t(poses.size())+1;
    const auto center=vec4(b.pos);
    poses.push_back({t.centers[index],center,b.rotation,dt>0?b.past:center,dt>0?b.prior:b.rotation});
    b.past=center;b.prior=b.rotation;
   }
   Instance object={};object.last.x=float(base+1);object.last.w=t.campus?-1.f:0.f;
   t.instance=cursor;
   ((Instance*)instances.contents)[cursor++]=object;
  }
  upload(city.dev,link[slot],links);
  upload(city.dev,pose[slot],poses);
 }
 void bind(Encoder e,int slot)const{
  [e setVertexBuffer:pose[slot] offset:0 atIndex:5];
  [e setVertexBuffer:link[slot] offset:0 atIndex:6];
 }
};
