import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Batch} from '../src/mesh.js'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {setPrinter} from '../src/atlas.js'
import {inside151 as inside,high} from '../src/high.js'
import {rooms,roomAt} from '../src/rooms.js'

const {abs,min,max,hypot,sin,cos}=Math
const data=JSON.parse(readFileSync('geo/world.json'))
const world=new World(data,null),g=world.nav,walk=new Walker(world)
const id=rooms.findIndex(r=>r.name==='Starbucks')
const r=data.b.find(t=>t[0]===59623)
setPrinter(()=>[0,0,1,1])
const b=new Batch(),hinges=[]
high(b,r,2)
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
for(let x=-74;x< -62.90;x+=.091)for(let z=-22.987;z< -14.233;z+=.097){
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
for(let x=-74.21;x< -54.901;x+=.157)for(let z=-31.73;z< -12.194;z+=.159){
 if(!inside(x,z)||g.inside(x,z)||g.occupied(x,z,.287))continue
 N++
 assert.equal(roomAt(x,z),id)
 let p={x,z}
 assert.equal(g.floor(p),.389)
 const exit=walk.planner.fromStore([x,z],id)
 if(!exit){stuck.push([x,z]);continue}
 for(let [X,Z] of exit.slice(1)){
  g.move(p,X-p.x,Z-p.z)
  if(hypot(p.x-X,p.z-Z)>.032){stuck.push([x,z,X,Z]);break}
 }
 if(!inside(p.x,p.z))ok++
}
console.log('Guided exits',ok,N,stuck.length,stuck.map(([x,z])=>[+x.toFixed(2),+z.toFixed(2)]).slice(0,26))
for(let [x,z] of [[-72.116,-22.81],[-70.633,-25.361],[-66.544,-25.487],[-60.969,-22.354],[-61.758,-15.76],[-64.011,-15.499],[-58.614,-18.109]]){
 walk.go({x,z,a:0,b:0})
 assert.equal(walk.place,'Starbucks')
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



// Walk all the way up both approaches and through both front doors,
// including the moves around the three umbrella tables.
for(let way of [
 [[-71.637,-9.759],[-71.637,-15.849],[-72.249,-20.6],[-72.249,-23]],
 [[-71.637,-9.759],[-71.369,-15.58],[-66.794,-14.889],[-64.09,-15.615],[-61.257,-16.486]],
 [[-78.899,-16],[-74.114,-16]]
]){
 for(let path of [way,way.slice().reverse()]){
  const p={x:path[0][0],z:path[0][1]}
  for(let [X,Z] of path.slice(1)){
   let h=g.floor(p),n=Math.ceil(hypot(X-p.x,Z-p.z)*8),dx=(X-p.x)/n,dz=(Z-p.z)/n
   for(let i=0;i<n;i++){
    g.move(p,dx,dz)
    let y=g.floor(p)
    assert(abs(y-h)<.04)
    h=y
   }
   assert(hypot(p.x-X,p.z-Z)<.001)
  }
 }
}

