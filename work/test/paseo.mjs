import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {setPrinter} from '../src/atlas.js'
import {Batch} from '../src/mesh.js'
import {building} from '../src/block.js'
import assert from 'node:assert/strict'

// Use the OSM footway junctions and follow the polygonal chain, including
// the crossing between the Ramona Street and Bryant Street entrances.
const data=JSON.parse(readFileSync('geo/world.json')),w=new World(data,null),g=w.nav
let n=0
const lines=[
 [[91.92,43.14],[101.6,43.13],[112.23,43],[125.32,43.13],[127.07,43.04],[162.8,43.09]],
 [[125.91,7.51],[125.84,11.78],[125.81,14.28],[125.32,43.13],[127.07,43.04],[128.22,98.34],[127.93,131.02],[128.63,141.66]],
 [[92.5,9.65],[92.5,132]],
 [[95.822,10.14],[96.91,12.404],[95.127,13.986],[93.326,13.986]]
]
for(let pts of lines)for(let reverse=0;reverse<2;reverse++){
 if(reverse)pts.reverse()
 let p={x:pts[0][0],z:pts[0][1]}
 for(let j=0;j<pts.length-1;j++){
  let [x,z]=pts[j],[X,Z]=pts[j+1]
  let N=Math.ceil(Math.hypot(X-x,Z-z)*16)
  for(let i=0;i<=N;i++){
   let u=x+(X-x)*i/N,v=z+(Z-z)*i/N
   assert(!g.occupied(u,v,.305)&&!g.inside(u,v),'barrier at '+[u,v])
   g.move(p,u-p.x,v-p.z)
   assert(Math.hypot(p.x-u,p.z-v)<1e-5)
   n++
  }
 }
}
console.log(n,'steps on',lines.length,'routes in both directions')
setPrinter(()=>[0,0,1,1])
let b=new Batch(8000)
for(let r of data.b)if([1012,1013,59401,59404,59687].includes(r[0])){
 let counts=[]
 for(let l=0;l<=2;l++){
  b.vi=b.ii=0
  building(b,r,l)
  assert(b.v.subarray(0,b.vi*5).every(Number.isFinite))
  assert(b.i.subarray(0,b.ii).every(i=>i<b.vi))
  counts.push(b.ii/3)
 }
 console.log(r[8],r[0],counts)
}
