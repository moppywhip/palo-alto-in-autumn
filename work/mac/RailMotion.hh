#pragma once

// The fleet reuses meshes and the visible train can lose an end car at
// a distance. Match car numbers (caltrainDisplay.js), never array indices
// in the traffic stream. Remember the pose we actually sent to the GPU.
struct RailMotion {
 array<Actor,14> cars{};
 void remember(const vector<Actor>& traffic){
  cars.fill({});
  for(const auto& a:traffic)if(a.kind==4){
   const unsigned id=unsigned(a.data[6]);
   if(id<cars.size())cars[id]=a;
  }
 }
 void previous(const Actor& a,Instance& instance)const{
  const unsigned id=unsigned(a.data[6]);
  if(id>=cars.size())return;
  const Actor& p=cars[id];
  // A clock skip can place a different service at a distant station.
  if(p.kind!=4||a.key!=p.key||fabsf(p.z-a.z)>4.f)return;
  if(p.z==a.z&&p.data[1]==a.data[1]&&p.x==a.x&&p.y==a.y&&
     p.angle==a.angle&&p.data[0]==a.data[0])return;
  instance.wallA={p.x,p.y,p.z,1.f};
  instance.wallB={cosf(p.angle),-sinf(p.angle),p.data[0],p.data[1]};
 }
};
