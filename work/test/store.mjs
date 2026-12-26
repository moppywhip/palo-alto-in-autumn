import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {apple,inStore} from '../src/university340.js'
import {seated} from '../src/pose.js'

const world=new World(JSON.parse(readFileSync('geo/world.json')),null),g=world.nav
const shoppers=world.life.crowd.shoppers
assert(shoppers.length>=15)
for(let a of shoppers){
 assert(inStore(a.x,a.z))
 if(a.act!==seated)assert(!g.inside(a.x,a.z),'shopper in counter')
 for(let b of shoppers)if(a!==b)assert(Math.hypot(a.x-b.x,a.z-b.z)>.61)
}
// Center panel, either side of all four rows, between both rows of trees,
// up to the screen and back out of the store through the swinging doors.
const aisles=[
 [[0,-1.17],[0,2.361],[1.757,2.525],[1.807,23.475],[.023,24.272],[.023,36.204]],
 [[0,-1.17],[0,2.361],[-1.754,2.525],[-1.807,23.731],[-2.229,31.622]],
 [[-5.398,7.616],[5.452,7.616]],
 [[-5.392,12.982],[5.434,12.982]],
 [[-5.367,18.1],[5.447,18.1]]
]
let steps=0
const all=[]
for(const line of aisles){
 for(let r=0;r<2;r++){
  line.reverse()
  const p={x:line[0][0]+257,z:line[0][1]+11.47}
  for(let j=1;j<line.length;j++){
   const [x,z]=line[j-1],[X,Z]=line[j]
   const n=Math.ceil(Math.hypot(X-x,Z-z)*20)
   for(let k=0;k<=n;k++){
    let a=257+x+(X-x)*k/n,b=11.47+z+(Z-z)*k/n
    assert(!g.inside(a,b)&&!g.occupied(a,b,.306),'blocked '+[a-257,b-11.47])
    g.move(p,a-p.x,b-p.z)
    assert(Math.hypot(a-p.x,b-p.z)<.002)
    assert(Math.abs(.162-g.floor(p))<.06)
    if(!r&&k%5===0)all.push([p.x,p.z])
    steps++
   }
  }
 }
}
console.log(steps,'steps in the store and at the entry')
const batch=new Batch(10000)
setPrinter(()=>[0,0,1,1])
for(let l=0;l<=2;l++){
 batch.vi=batch.ii=0
 apple(batch,l)
 assert(batch.v.subarray(0,batch.vi*5).every(Number.isFinite))
 assert(batch.i.subarray(0,batch.ii).every(n=>n<batch.vi))
 const hinges=new Map(),a=batch.v
 for(let i=0;i<batch.vi;i++){
  const j=i*5,u=a[j+3],v=a[j+4]
  if(v<2048||Math.abs(u)<2048)continue
  let x=Math.abs(u)-4096,z=v-4096
  assert(Math.abs(Math.abs(x-257)-1.753)<.001)
  assert(Math.abs(z-11.456)<.001)
  let list=hinges.get(u)||[]
  list.push([a[j]-x,a[j+2]-z])
  hinges.set(u,list)
 }
 assert.equal(hinges.size,2)
 for(let [u,points] of hinges){
  for(let [x,z] of all){
   const X=x-(Math.abs(u)-4096),Z=z-11.456
   let t=Math.max(0,Math.min(1,(Math.hypot(X,Z)-2.775)/(5.024-2.775)))
   let yaw=Math.sign(u)*(1-t*t*(3-2*t))*1.559
   let c=Math.cos(yaw),s=Math.sin(yaw)
   for(let [dx,dz]of points)assert(Math.hypot(X-c*dx-s*dz,Z-c*dz+s*dx)>.305)
  }
 }
 console.log('mesh',l,batch.ii/3,'triangles, two clear swinging doors')
}
const walker=new Walker(world)
for(let [x,z]of [[257,46.1],[258.81,27.61],[255.22,30.49]]){
 walker.go({x,z,a:.345,b:0})
 assert.equal(walker.place,'340 University Avenue')
 assert(walker.guide(8),'route from '+[x,z])
 let n=0
 while(!walker.trail.finished&&n++<22000){
  walker.trail.advance(g,walker.p,.159)
  assert(walker.trail.stalled<1.1,'stuck on way to Paly '+[walker.p.x,walker.p.z])
 }
 assert(walker.trail.finished)
 console.log('guided from',x,z,'to Paly',Math.round(walker.trail.total),'m')
}


let total=0,errors=[]
for(let x=250.941;x<263.17;x+=.479)for(let z=11.519;z<48.73;z+=.462){
 if(g.inside(x,z)||g.occupied(x,z,.287))continue
 total++
 const path=walker.planner.fromStore([x,z])
 if(!path){errors.push([x,z,'isolated']);continue}
 const p={x,z}
 for(let [X,Z]of path.slice(1)){
  g.move(p,X-p.x,Z-p.z)
  if(Math.hypot(p.x-X,p.z-Z)>.015){errors.push([x,z,X,Z]);break}
 }
}
console.log(total,'additional starts on the sales floor,',errors.length,'failed exits')
if(errors.length)console.log(errors.slice(0,4))
assert.equal(errors.length,0)

