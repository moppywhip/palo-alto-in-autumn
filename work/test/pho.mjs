import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Batch} from '../src/mesh.js'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {setPrinter} from '../src/atlas.js'
import {in185,pho} from '../src/pho185.js'
import {rooms,roomAt} from '../src/rooms.js'

const {abs,min,max,hypot,sin,cos}=Math
const data=JSON.parse(readFileSync('geo/world.json'))
const world=new World(data,null),g=world.nav,walk=new Walker(world)
const id=rooms.findIndex(r=>r.name==='Phở Hà Nội')
const r=data.b.find(t=>t[0]===59625)
setPrinter(()=>[0,0,1,1])
const b=new Batch(),hinges=[]
pho(b,r,2)
const unique=new Map()
for(let j=0;j<b.vi;j++){
 const [x,y,z,u,v]=b.v.subarray(j*5,j*5+5),m=b.n[j*4+3]
 if(y<.519||y>1.943)continue
 if(abs(u)>2048&&v>2048){
  let X=abs(u)-4096,Z=v-4096
  hinges.push([X,Z,x-X,z-Z,Math.sign(u)])
  continue
 }
 if(g.inside(x,z)||g.occupied(x,z,.235))continue
 if(in185(x,z))unique.set([x.toFixed(1),z.toFixed(1)].join('/'),m)
}
assert(hinges.length>0)
console.log('Unprotected',unique.size,[...unique].slice(0,12))
let closest=99,where
for(let x=-12.55;x< -8.53;x+=.075)for(let z=-14.52;z< -10.55;z+=.075){
 if(g.inside(x,z)||g.occupied(x,z,.287))continue
 for(let [X,Z,a,c,d] of hinges){
  let u=min(1,max(0,(hypot(x-X,z-Z)-2.775)/2.249)),v=d*(1-u*u*(3-2*u))*1.559
  let dist=hypot(x-X-a*cos(v)-c*sin(v),z-Z-c*cos(v)+a*sin(v))
  if(dist<closest){closest=dist;where=[x,z]}
 }
}
console.log('Nearest moving handle',closest,where)
let ok=0,N=0,stuck=[]
for(let x=-24.29;x< -9.161;x+=.283)for(let z=-40.438;z< -11.46;z+=.287){
 if(!in185(x,z)||g.inside(x,z)||g.occupied(x,z,.287))continue
 N++
 assert.equal(roomAt(x,z),id)
 let p={x,z}
 assert.equal(g.floor(p),.162)
 const exit=walk.planner.fromStore([x,z],id)
 if(!exit){stuck.push([x,z]);continue}
 for(let [X,Z] of exit.slice(1)){
  g.move(p,X-p.x,Z-p.z)
  if(hypot(p.x-X,p.z-Z)>.032){stuck.push([x,z,X,Z]);break}
 }
 if(!in185(p.x,p.z))ok++
}
console.log('Guided exits',ok,N,stuck.length,stuck.slice(0,6))
for(let [x,z] of [[-11.2,-13.439],[-15.463,-19.247],[-15.831,-32.945],[-21.811,-14.168],[-11.961,-25.68]]){
 walk.go({x,z,a:0,b:0})
 assert.equal(walk.place,'Phở Hà Nội')
 assert(hypot(x-walk.p.x,z-walk.p.z)<.1,'Bad start '+[x,z])
 assert(walk.guide(8))
 let i=0
 while(!walk.trail.finished&&i++<22000){
  walk.trail.advance(g,walk.p,.154)
  assert(walk.trail.stalled<1.1,'Stalled at '+[walk.p.x,walk.p.z])
 }
 assert(walk.trail.finished)
 console.log('Paly from',x,z,Math.round(walk.trail.total),'m')
}
assert.equal(unique.size,0)
assert(closest>.25&&closest<.5)
assert.equal(stuck.length,0)
assert.equal(ok,N)


import {pose,Stride,transform,dining} from '../src/pose.js'
import {shoulders} from '../src/person.js'
const bones=new Float32Array(Stride)
let tests=0,grasp=0,stretch=0,bowl=0
const gap=(a,b)=>hypot(...a.map((v,i)=>b[i]-v))
for(let person of world.life.crowd.patrons){
 if(person.act!==dining)continue
 const {k,s,y,phase}=person
 let w=shoulders(k),near=1,down=1
 for(let i=0;i<260;i++){
  pose(bones,0,dining,i/28,0,0,0,k,phase,0,1.19,w)
  const point=(j,x,y,z)=>transform(bones,j,[x,y,z])
  const hand=point(14,0,.774,.194*w)
  const chopsticks=point(15,.173,0,0)
  const tip=point(15,0,0,0)
  const mouth=point(1,.122,1.558,0)
  near=Math.min(near,gap(tip,mouth))
  let onBar=y>.361
  const dx=onBar?.436:person.x< -17.13?.378:person.x>-11.1?.361:.424
  const dy=onBar?1.226-y+.162:.871
  down=Math.min(down,gap(tip.map(x=>x*s),[dx,dy,0]))
  grasp=Math.max(grasp,gap(hand,chopsticks))
  for(let d of [-1,1]){
   let arm=d>0?12:6,z=.194*w*d
   for(let a of [0,1]){
    const p=point(arm+a,0,a?.843:1.113,z)
    const q=point(arm+a+1,0,a?.843:1.113,z)
    stretch=Math.max(stretch,gap(p,q))
   }
  }
  tests++
 }
 bowl=Math.max(bowl,down)
 assert(near<.005,'missed mouth '+near)
}
console.log(tests,'gesture samples. Miss distances in m',{grasp,stretch,bowl})
assert(tests>6000&&grasp<.003&&stretch<.002&&bowl<.078)

