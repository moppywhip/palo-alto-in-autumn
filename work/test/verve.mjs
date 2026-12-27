import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Batch} from '../src/mesh.js'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {setPrinter} from '../src/atlas.js'
import {inVerve as inside} from '../src/verve.js'
import {university150} from '../src/university150.js'
import {rooms,roomAt} from '../src/rooms.js'

const {abs,min,max,hypot,sin,cos}=Math
const data=JSON.parse(readFileSync('geo/world.json'))
const world=new World(data,null),g=world.nav,walk=new Walker(world)
const id=rooms.findIndex(r=>r.name==='Verve Coffee Roasters')
const r=data.b.find(t=>t[0]===51644)
setPrinter(()=>[0,0,1,1])
const b=new Batch(),hinges=[]
university150(b,r,2)
const unique=new Map()
for(let j=0;j<b.vi;j++){
 const [x,y,z,u,v]=b.v.subarray(j*5,j*5+5),m=b.n[j*4+3]
 if(y<.519||y>1.943)continue
 if(v===12288)continue
 if(abs(u)>2048&&v>2048){
  let X=abs(u)-4096,Z=v-4096
  hinges.push([X,Z,x-X,z-Z,Math.sign(u)])
  continue
 }
 if(g.inside(x,z)||g.occupied(x,z,.235))continue
 if(inside(x,z))unique.set([x.toFixed(1),z.toFixed(1)].join('/'),m)
}
assert(hinges.length>0)
console.log('Unprotected',unique.size,[...unique].slice(0,12))
let closest=99,where
for(let x=-65.388;x< -55;x+=.09)for(let z=10.03;z<20.093;z+=.092){
 if(g.inside(x,z)||g.occupied(x,z,.287))continue
 for(let [X,Z,a,c,d] of hinges){
  if(Math.abs(x-X)>2.01||Math.abs(z-Z)>2.01)continue
  let u=min(1,max(0,(hypot(x-X,z-Z)-2.775)/2.249)),v=d*(1-u*u*(3-2*u))*1.559
  let dist=hypot(x-X-a*cos(v)-c*sin(v),z-Z-c*cos(v)+a*sin(v))
  if(dist<closest){closest=dist;where=[x,z]}
 }
}
console.log('Nearest moving handle',closest,where)
let ok=0,N=0,stuck=[]
for(let x=-62.929;x< -55.133;x+=.115)for(let z=11.534;z<27.727;z+=.125){
 if(!inside(x,z)||g.inside(x,z)||g.occupied(x,z,.287))continue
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
 if(!inside(p.x,p.z))ok++
}
console.log('Guided exits',ok,N,stuck.length,stuck.slice(0,6))
for(let [x,z] of [[-56.615,13.481],[-56.466,15.617],[-58.654,16.722],[-60.513,19.179],[-62.374,17.857],[-60.278,21.456]]){
 walk.go({x,z,a:0,b:0})
 assert.equal(walk.place,'Verve Coffee Roasters')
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



// Cross the building and patio on foot. Each leg must clear the jambs,
// chairs, till and outdoor dining in both directions without a wall slide.
const path=[[-56.661,9.313],[-56.654,15.615],[-57.175,16.507],[-59.693,17.1],[-60.671,17.854],[-68.748,17.963],[-69.425,14.036],[-70.337,10.183]]
for(let way of [path,path.slice().reverse()]){
 const p={x:way[0][0],z:way[0][1]}
 for(let [x,z] of way.slice(1)){
  let n=Math.ceil(hypot(x-p.x,z-p.z)/.083),dx=(x-p.x)/n,dz=(z-p.z)/n
  for(let j=0;j<n;j++)g.move(p,dx,dz)
  assert(hypot(x-p.x,z-p.z)<1e-5)
 }
}
for(let z=14;z<47;z+=.122){
 let clear=false
 for(let x=-79.658;x< -77.581;x+=.1){
  if(!g.occupied(x,z,.321)&&!g.inside(x,z)){clear=true;break}
 }
 assert(clear,'no sidewalk on High at '+z)
}

