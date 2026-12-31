import assert from 'node:assert/strict'
import {planPass,guidedPoint,walkingPace} from '../src/guidePassing.js'
import {Trail} from '../src/walk.js'

const same={floor:()=>0,height:()=>0,occupied:()=>false,move(p,u,v){p.x+=u;p.z+=v}}
const straight=[[0,0],[3,0],[5,0],[9,0],[13,0],[19,0],[20,0]]
const crowd=(x,z=0,fx=0,fz=0,y=0)=>({x,z,y,fx,fz,r:.296})
let frames=0,cases=0,events=0
const run=(nav,start,pace,hz,gap=.6,direction=0)=>{
 const path=new Trail(straight,{}),p={x:0,z:0}
 const dt=1/hz,step=dt*pace
 let closest=100,left=0,right=0
 for(let i=0;!path.finished;i++){
  assert(i<25*hz)
  const before=path.at,a=p.x,b=p.z
  const t=i*dt,list=start.map(q=>({...q,x:q.x+q.fx*t,z:q.z+q.fz*t}))
  const prior=path.pass
  planPass(path,nav,p,list,pace,pace>6,dt)
  if(path.pass!==prior)events++
  path.advance(nav,p,step)
  assert(path.at>before&&path.at<=path.total)
  assert(Math.hypot(p.x-a,p.z-b)<=step+.027)
  assert(!nav.occupied(p.x,p.z,.29)&&nav.height(p.x,p.z)===0)
  const [x,z]=guidedPoint(path,path.at)
  assert(Math.hypot(x-p.x,z-p.z)<.029)
  for(const q of list)if(Math.abs(q.y)<1){
   closest=Math.min(closest,Math.hypot(q.x+dt*q.fx-p.x,q.z+dt*q.fz-p.z))
  }
  left=Math.min(left,p.z);right=Math.max(right,p.z)
  frames++
 }
 assert.equal(path.left,0)
 assert.deepEqual(path.line,straight)
 assert(Math.hypot(p.x-20,p.z)<.026)
 assert(closest>=gap,JSON.stringify({hz,pace,closest,left,right,start}))
 if(direction<0)assert(left<-.56&&right===0)
 if(direction>0)assert(right>.56&&left===0)
 if(!gap)assert.equal(left+right,0)
 cases++
}
for(const hz of [30,60,120])for(const pace of [1.8,3.22,8.4,12.2]){
 run(same,[crowd(8.6,0,0,0,4)],pace,hz,0)
 run(same,[crowd(8.6,.02)],pace,hz)
 run({...same,height:(x,z)=>z>.41?-.16:0},[crowd(9)],pace,hz,.61,-1)
 run({...same,occupied:(x,z,r)=>z>1-r},[crowd(9,.12)],pace,hz,.61,-1)
 run({...same,occupied:(x,z,r)=>z<r-.91},[crowd(8.2,.1)],pace,hz,.61,1)
 run(same,[crowd(9,-1.21*9/pace,0,1.21)],pace,hz)
 run(same,[crowd(8,.05),crowd(11.08,.01)],pace,hz)
 run(same,[crowd(14.5,.1,-1.33)],pace,hz)
}
// Two people fill a curb ramp. The stationary person is the nearer
// obstacle, but the oncoming one sets the need to brake. Reverse the
// discovery order and then move that pedestrian to a different lane.
for(const hz of [30,60,120])for(const reverse of [false,true]){
 const nav={...same,occupied:(x,z,r)=>Math.abs(z)+r>1.07}
 const pause=crowd(4.15,.387)
 for(const lane of [-.47,-2.41]){
  const path=new Trail(straight,{}),p={x:0,z:0}
  const opposing={...crowd(5.121,lane,-1.32),signal:t=>[5.121-1.32*t,lane]}
  const list=reverse?[opposing,pause]:[pause,opposing]
  const dt=1/hz
  planPass(path,nav,p,list,8.4,true,dt)
  const pace=walkingPace(path,nav,p,list,8.4,dt,8.4,true)
  assert.equal(pace<8.4,lane===-.47)
  assert(pace>=8.4-9.61*dt)
 }
}
console.log({cases,frames,events})
