import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Frame} from '../src/mesh.js'
import {ash,atAsh} from '../src/calAshPlan.js'
import {masts} from '../src/calCamino.js'
import {lights,parkingPosts,stationSign,serviceMeter,fence} from '../src/calStreetLights.js'
import {tubs,posts} from '../src/calPromenade.js'
import {grantStops,grantBox} from '../src/calAvenuePaint.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
assert(data.oldPaloAlto)
const world=new World(data),g=world.nav,f=ash(null)
const where=({x,z})=>atAsh(x,z).map(n=>+n.toFixed(3)).join(', ')
const {abs,hypot,max,ceil}=Math
assert.deepEqual([tubs.length,posts.length,masts.length],[29,9,8])
for(const [u,n,big,k] of [[-177,10,5,3],[0,8,4,2],[106,11,4,4]]){
 const group=tubs.filter(t=>abs(t[0]-u)<9)
 assert.equal(group.length,n)
 assert.equal(group.filter(t=>t[2]).length,big)
 assert.equal(posts.filter(t=>abs(t[0]-u)<9).length,k)
}
const [parkU,parkV,modules,pitch]=fence
const screens=Array.from({length:modules},(_,i)=>[parkU,parkV+(i+.5)*pitch])
assert.equal(lights.length,8)
assert.equal(screens.length,8)
// The contact shape of each square planter and wheel stop also
// blocks placement inside it. Round ones use a radial barrier.
for(const [u,v] of [...tubs,...posts,...masts,...lights,...parkingPosts,...screens,stationSign,serviceMeter,[-3.899,18.684],[4.64,18.684]]){
 const q=f.sub(u,v)
 assert(g.inside(q.x,q.z)||g.occupied(q.x,q.z,.013),'Missing collision at '+where(q))
}
let steps=0,high=0,ramps=0
function cross([u,v,U,V],offset=0){
 const len=hypot(U-u,V-v),n=ceil(len/.055)
 for(const sign of [-1,1]){
  const a=sign<0?U:u,b=sign<0?V:v
  const dir=f.sub(a-(V-v)*offset/len,b+(U-u)*offset/len)
  const {x,z}=dir,p={x,z},end=f.sub(U-u,V-v)
  const dx=sign*(end.x-f.x)/n,dz=sign*(end.z-f.z)/n
  g.stream.spawn(p,false)
  for(let j=1;j<=n;j++){
   const h=g.floor(p)
   g.move(p,dx,dz)
   const change=abs(g.floor(p)-h)
   high=max(change,high)
   assert(change<=.031,'Lip '+change+' at '+where(p))
   assert(hypot(p.x-x-dx*j,p.z-z-dz*j)<.014,'Blocked at '+where(p))
   steps++
  }
 }
}
// Ride through the painted paths on both sides of the bollards.
// The Grant tests follow each ramp pair starting on the back walk.
for(const segment of [
 [-181.42,-6.243,-171,-6.243],
 [-181.42,-4.516,-171,-4.516],
 [99,-3.849,112,-3.849],
 [99,0.818,112,0.818],
 [0.301,11.732,0.301,20.23],
 [-7.672,192.512,6.756,192.512],
 [-9.014,211.047,7.153,211.047],
 [-9.65,193.467,-9.65,210.562],
 [8.13,192.74,8.13,210.8]
])for(const offset of [-.158,0,.158])cross(segment,offset)
for(const [u,v,a,w]of grantStops){
 const q=f.sub(u,v,a)
 for(const x of [-.5,0,.5])for(const z of [-.153,.153,2.231,4.625]){
  const p=q.sub(x*(z<1?w:1.943),z)
  assert.equal(g.skin(p.x,p.z),1,'Paint on curb at '+where(p))
 }
}
// Each side includes the sloped section and a turn toward the
// centre of the paved return, clearing the tips of both medians.
const fan=data.diagonal.map(([x,z,a,d])=>[...atAsh(x,z),a-f.a,d])
for(const [i,[u,v]] of grantBox.entries()){
 const j=fan.find(([x,z])=>hypot(x-u,z-v)<.001)
 assert(j,'Missing Grant curb return')
 cross([u,v,u-Math.sin(j[2])*j[3],v+Math.cos(j[2])*j[3]])
 cross([u,v,...grantBox[(i+1)%4]])
}
// The high corners of the fan ramps must remain usable with the
// traffic signal bases, lamp posts and new roadside plantings in place.
for(const [x,z,a,h] of data.diagonal){
 if(z<2260||x> -593)continue
 const q=new Frame(null,x,z,a)
 for(const u of [-.382,0,.382])for(let i=-12;i<=64;i++){
  const p=q.sub(u,i*h/64)
  assert(!g.occupied(p.x,p.z,.383),'Obstruction on ramp at '+where(p))
 }
 ramps++
}
assert(ramps>=8)
console.log('California and Grant crossings',{steps,ramps,high})
