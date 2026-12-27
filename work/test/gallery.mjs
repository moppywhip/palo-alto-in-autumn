import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Batch} from '../src/mesh.js'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {setPrinter} from '../src/atlas.js'
import {at180,fraser} from '../src/fraser.js'
import {rooms,roomAt} from '../src/rooms.js'

const {abs,min,max,hypot,sin,cos}=Math
const data=JSON.parse(readFileSync('geo/world.json'))
const world=new World(data,null),g=world.nav,walk=new Walker(world)
const id=rooms.findIndex(r=>r.name==='NODE')
const r=data.b.find(t=>t[0]===59681)
setPrinter(()=>[0,0,1,1])
const b=new Batch(),hinges=[]
fraser(b,r,2)
const unique=new Map(),screens=new Set()
for(let j=0;j<b.vi;j++){
 const [x,y,z,u,v]=b.v.subarray(j*5,j*5+5),m=b.n[j*4+3]
 if(m>=87&&m<92)screens.add(m)
 if(y<.519||y>1.943)continue
 if(abs(u)>2048&&v>2048){
  let X=abs(u)-4096,Z=v-4096
  hinges.push([X,Z,x-X,z-Z,Math.sign(u)])
  continue
 }
 if(g.inside(x,z)||g.occupied(x,z,.235))continue
 if(at180(x,z))unique.set([x.toFixed(1),z.toFixed(1)].join('/'),m)
}
assert.equal(screens.size,5)
assert(hinges.length>0)
console.log('Unprotected',unique.size,[...unique].slice(0,12))
let closest=99,where
for(let x=-13.55;x< -9.15;x+=.075)for(let z=11.4;z<15.855;z+=.075){
 if(g.inside(x,z)||g.occupied(x,z,.287))continue
 for(let [X,Z,a,c,d] of hinges){
  let u=min(1,max(0,(hypot(x-X,z-Z)-2.775)/2.249)),v=d*(1-u*u*(3-2*u))*1.559
  let dist=hypot(x-X-a*cos(v)-c*sin(v),z-Z-c*cos(v)+a*sin(v))
  if(dist<closest){closest=dist;where=[x,z]}
 }
}
console.log('Nearest moving handle',closest,where)
let ok=0,N=0,stuck=[]
for(let x=-29.417;x< -9.163;x+=.463)for(let z=11.461;z<64.801;z+=.473){
 if(!at180(x,z)||g.inside(x,z)||g.occupied(x,z,.287))continue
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
 if(!at180(p.x,p.z))ok++
}
console.log('Guided exits',ok,N,stuck.length,stuck.slice(0,6))
for(let [x,z] of [[-12.05,14.363],[-21.725,31.691],[-19.531,37.821],[-16.079,42.558],[-25.065,49.217],[-21.911,57.138],[-14.722,63.536]]){
 walk.go({x,z,a:0,b:0})
 assert.equal(walk.place,'NODE')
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

