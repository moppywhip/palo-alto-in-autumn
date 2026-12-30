import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {playerModels,player} from '../src/player.js'
import {places,paly} from '../src/places.js'
import {Stride,Bones,pose,transform,walk,riding} from '../src/pose.js'
import {smooth,pi,TAU,hypot,abs,max,min,cos,sin} from '../src/palette.js'
import {rooms,roomAt,roomStep} from '../src/rooms.js'
const d=JSON.parse(readFileSync('geo/world.json')),world=new World(d,null)
const g=world.nav,w=new Walker(world),f=w.follow,p=w.p
let animated=0,visits=0,swept=0,passing=0,count=0
const dt=1/60
for(let id of playerModels)for(let l=0;l<3;l++){
 const b=player(id,l)
 assert(b.vi>3000&&b.ii>9000)
 assert(b.v.subarray(0,b.vi*5).every(Number.isFinite))
 assert(b.i.subarray(0,b.ii).every(u=>u<b.vi))
 for(let i=0;i<b.vi;i++){
  const bone=b.v[5*i+3],alt=b.v[5*i+4]
  assert(bone>=0&&bone<Bones&&alt>=0&&alt<Bones)
  // 146–148 mark eyes and hair. 176–177 are the painted face and
  // line work. Read the material as an unsigned byte beside the normal.
  const material=b.n[4*i+3]&255
  assert(material<128||(material>=146&&material<=148)||material===176||material===177)
 }
 animated+=b.vi
}
const joints=new Float32Array(Stride)
for(let speed of [0,1.113,2.154,3.224,4.217,6.11])for(let h=0;h<200;h++){
 let u=h/200,jog=smooth(2.08,4.71,speed)
 let stride=1.546+jog*1.36
 const system={jog,head:0,pitch:.21,floor:()=>0}
 pose(joints,0,walk,1+u,u,smooth(0,1,speed),0,0,.448,speed,stride,1,system)
 assert(joints.every(Number.isFinite))
 for(let j=0;j<2;j++){
  const x=5+6*j,z=j?.089:-.089
  const foot=transform(joints,x,[0,.083,z])
  // Test actual points on the model's outsole in both swing and stance.
  for(let toe of [-.066,.179]){
   const [X,Y]=transform(joints,x,[toe,.002,z])
   assert(Y>-.0075&&Y<.871,'Sole depth '+[speed,u,j,X,Y])
  }
  if(speed>0&&jog===0&&u>.114&&u<.397&&!j)assert(abs(foot[0]-(.254-u)*stride)<.0022)
 }
}
function tick(x=0,z=0,jog=false,photo=false,doRender=false){
 w.stepFrame(dt,x,z,jog,1,photo)
 count++
 const q=f.camera
 assert([q.x,q.y,q.z,q.a,q.b,q.fov].every(Number.isFinite))
 assert.equal(f.active,f.enabled&&!photo)
 if(!f.active){
  assert(q.x===p.x&&q.z===p.z&&q.y===p.y)
 }else{
  assert(hypot(q.x-p.x,q.z-p.z)<5.16)
  assert(abs(Math.sin(p.a-q.a))<.0002)
  if(!p.cut&&!g.occupied(p.x,p.z,.15)){
   for(let t=.19;t<1.003;t+=.165){
    const x=p.x+(q.x-p.x)*t,z=p.z+(q.z-p.z)*t
    assert(!g.occupied(x,z,.135),'Camera obstruction '+[x,z,p.x,p.z,p.a])
    swept++
   }
  }
 }
 if(doRender){
  const [n,s,v,u]=world.life.frame(p.x,p.z,4+w.t,f)
  assert(n<2048&&n>0)
  assert(v.subarray(0,u).every(Number.isFinite))
  for(const [actor,i] of world.life.crowd.closeActors){
   assert(f.active&&!actor.passenger&&i%16===0&&i<n*16)
   assert.equal(s[i+7],5)
   assert(s[i+9]>=0&&s[i+9]<=1&&s[i+11]*4+Stride<=u)
   assert(hypot(p.x-s[i+1],p.z-s[i+3])<7.301)
   passing++
  }
  const expected=f.active&&f.visibility>.001
  const key=s[16*(n-1)]
  assert.equal(key===64||key===65,expected)
  if(expected){
   assert.equal(key,w.bike?65:64)
   const o=s[16*(n-1)+11]*4
   assert.equal(o+2*Stride,u)
   assert(abs(p.x-s[16*(n-1)+1])<.00017)
   assert(abs(p.z-s[16*(n-1)+3])<.00017)
   visits++
  }
 }
}
f.enabled=true
for(let i=0;i<places.length;i++){
 w.go(i);tick(0,0,false,false,true)
 const yaw=f.yaw
 assert(f.arm>1.8,'Obstructed map stop '+i+' at '+f.arm)
 for(let j=0;j<120;j++){
  w.aim(TAU/120,.066*cos(TAU*j/120))
  tick(0,0,false,false,j%20===0)
  assert.equal(f.yaw,yaw)
 }
 tick(0,0,false,true,true)
 f.enabled=false;tick(0,0,false,false,true)
 f.enabled=true
}
for(let r of rooms){
 const [x,z,W,H,index]=r.grid
 w.go({x:x+roomStep*(index%W),z:z+roomStep*Math.floor(index/W),a:.24,b:.04})
 for(let i=0;i<144;i++){w.aim(pi/72,0);tick(0,0,false,false,i%48===1)}
}
// Walk down the sloped carriageway on Forest, turn in the garage court,
// then climb both stair flights to the garden. The camera and soles must
// share this grade, including the 2.28 m below sidewalk level.
const court=[[616.5,290],[616.5,307.7],[626.89,307.7],[626.89,320],[626.89,336]]
for(const route of [court,court.slice().reverse(),[[629.5,290],[629.5,302]]]){
 let [x,z]=route[0],lowest=Infinity
 w.go({x,z,a:0,b:-.035})
 for(const [X,Z] of route.slice(1)){
  p.a=Math.atan2(Z-z,X-x)
  const n=Math.round(hypot(X-x,Z-z)/(2.156*dt))
  for(let i=0;i<n+18;i++){
   tick(0,i<n?1:0)
   lowest=min(lowest,w.height)
   assert(f.visibility>.99,'Lost sight of walker on Forest at '+[p.x,p.z])
   assert(f.camera.y>g.floor(f.camera)+.87)
  }
  assert(hypot(p.x-X,p.z-Z)<.236,'Blocked approach on Forest')
  x=X;z=Z
 }
 assert(route.length===2?lowest>=0:lowest< -2.1)
}
w.go({x:183,z:434,a:.068,b:.096})
for(let [x,z] of [[0,1],[1,0],[-1,0],[0,-1],[0,0]]){
 for(let i=0;i<64;i++)tick(x,z,i>32,false,i%5===0)
}
w.go(0);w.bike=true
for(let j=0;j<166;j++)tick(0,1,j>68,false,j%3===0)
w.bike=false;w.go(0)
assert(w.guide(8))
const path=w.trail.total
let frames=0,shown=0
while(w.guiding&&frames++<60000){
 tick(0,0,false,false,frames%360===0)
 if(f.visibility===1)shown++
 if(w.arrival===paly)break
}
assert(w.arrival===paly)
assert(hypot(p.x-paly.x,p.z-paly.z)<.5)
assert(visits>74&&shown>frames*.82)
assert(passing>50)
console.log({passing,animated,visits,count,swept,meters:path,frames,shown})
