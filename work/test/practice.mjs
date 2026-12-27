import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {pose,walk,transform,Stride} from '../src/pose.js'
import {World} from '../src/world.js'
import {ovalPosition,radius,laneWidth,straight,lapLength} from '../src/oval.js'
import {shoulders} from '../src/person.js'
import {circuit} from '../src/stadiumPractice.js'
const w=new World(JSON.parse(readFileSync('geo/world.json')),null),g=w.nav,c=w.life.crowd
const {sin,cos,hypot,abs,max}=Math
let frames=0,poses=0,best=Infinity,err=0
assert.equal(new Set(w.life.catalog).size,w.life.catalog.length)
assert.equal(c.team.length,9)
assert(c.static.filter(a=>a.atStadium).length>=18)
let J=new Float32Array(Stride)
for(let a of c.team){
 let last=null,start=circuit(a,0)
 let l=lapLength(a.r),lap=l/a.pace,end=circuit(a,lap)
 assert(hypot(end[0]-start[0],end[1]-start[1])<.001)
 assert(abs(end[4]-start[4]-lapLength(a.r+a.inset))<.0001)
 // Full running laps. Interior and outer runners cover different
 // distances even though they start in the same heat.
 for(let j=0;j<=4096;j++){
  let t=lap*j/4096
  const [x,z,yaw,speed,d]=circuit(a,t)
  const [u,v]=ovalPosition(x,z)
  assert(abs(hypot(max(abs(u)-straight,0),v)-a.r-a.inset)<.055)
  assert(!g.occupied(x,z,.267)&&!g.inside(x,z))
  assert.equal(g.skin(x,z),14)
  if(last){
   let dx=x-last[0],dz=z-last[1],dir=dx*cos(yaw)+dz*sin(yaw)
   err=max(abs(d-last[2]-dir),err)
   assert(dir>.071&&dir<.141&&d>last[2])
  }
  for(let b of c.team)if(b.index<a.index){
   let [p,q]=circuit(b,t)
   best=Math.min(best,hypot(p-x,q-z))
  }
  last=[x,z,d]
  ++frames
  if(j%8)continue
  const arm=shoulders(a.k)
  pose(J,0,walk,t,d/a.step+a.delta,1,d/a.s,a.index,a.phase,speed,a.step/a.s,arm,a.form)
  for(let k=0;k<2;k++){
   let z=.194*arm*(k?1:-1)
   const shoulder=transform(J,6+6*k,[0,1.402,z])
   const elbow=transform(J,7+6*k,[0,1.113,z])
   const wrist=transform(J,8+6*k,[0,.843,z])
   const dist=(p,q)=>hypot(...p.map((x,i)=>x-q[i]))
   assert(abs(dist(shoulder,elbow)-.289)<.0001)
   assert(abs(dist(elbow,wrist)-.27)<.0001)
   const leg=.089*(k?1:-1)
   for(let toe of [-.066,.179]){
    const [,y]=transform(J,5+6*k,[toe,.002,leg])
    assert(y>-.0075&&y<.86)
   }
  }
  ++poses
 }
}
assert(err<.00014,'stride drift '+err)
assert(best>.83,'team overlap '+best)
console.log(frames,'running samples,',poses,'poses, minimum separation',best.toFixed(3),'m, maximum step error',(err*1000).toFixed(3),'mm')

