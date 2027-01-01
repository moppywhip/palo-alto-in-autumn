import assert from 'node:assert/strict'
import {Obstacles,walker} from '../src/obstacles.js'
import {lowell658} from '../src/lowell658.js'
import {bay,walls,walkEdge} from '../src/lowell658Plan.js'
import {Batch} from '../src/mesh.js'
import {M} from '../src/palette.js'
import {Triangle,Vector3} from '../vendor/package/build/three.core.min.js'
import {plot} from '../src/lowell658Plan.js'
import {sections,roof} from '../src/lowell658Roof.js'
import {checkSiteFaces} from './planeFaces.js'

const site=lowell658,rec=[site.id]
assert.equal(site.id,49079)
rec[11]=[1,2,3]
const data={b:[rec],localSites:[site.id]}
site.prepare(data,rec)
assert.equal(rec[11],null)
const g=new Obstacles()
site.walls(g)
const clear=(x,z,r=walker)=>!g.occupied(800+x,1700+z,r)&&!g.inside(800+x,1700+z)
const grade=(x,z)=>site.grade(x+800,1700+z)

for(const loop of [walls,bay]){
 let length=0
 for(let i=0,j=loop.length-2;i<loop.length;j=i,i+=2){
  length+=Math.hypot(loop[j]-loop[i],loop[j+1]-loop[i+1])
 }
 for(const [[x,y,z],[X,Y,Z]] of sections(loop,loop===bay)){
  assert(Math.min(y,Y)>2.65)
  length-=Math.hypot(x-X,z-Z)
 }
 assert(Math.abs(length)<.001,'Wall sections miss the roof by '+length)
}

let steps=0
function walk(x,z,X,Z,r,paving=true){
 const n=Math.ceil(Math.hypot(X-x,Z-z)/.043)
 let prev
 for(let i=0;i<=n;i++){
  const u=x+(X-x)*i/n,v=z+(Z-z)*i/n
  assert(clear(u,v,r),'Blocked at '+[u,v])
  const y=grade(u,v)
  if(paving){
   assert(Number.isFinite(y),'Paving gap at '+[u,v])
   if(i)assert(Math.abs(y-prev)<.16,'Missed a tread at '+[u,v])
  }
  prev=y
  steps++
 }
}
// Clear public walk with 30 cm on either side of the sampled route.
for(const z of [-7.95,-7.61,-7.213])walk(-1.46,z,13.773,z,.296,false)
for(let x=.01;x<13.61;x+=.073)assert.equal(grade(x,walkEdge(x)-.007),null)
// Enter between the two box planters, mount both risers and stop at
// the handle. Approach both locked gates on solid paving as well.
walk(5.132,walkEdge(5.132)+.01,5.655,-1.148,.424)
walk(5.655,-1.148,5.655,.175,.38)
assert.equal(grade(5.655,-1.182),.286)
assert.equal(grade(5.655,-.538),.417)
walk(10.466,walkEdge(10.466)+.007,10.466,-1.222,.622)
walk(-.157,walkEdge(-.157)+.01,-.123,.821,.318)
for(let x=7.412;x<13.26;x+=.056)assert(!clear(x,-.478),'Gap across gate '+x)
for(let x=-1.215;x<.828;x+=.034)assert(!clear(x,1.313),'Gap at side '+x)
for(let [x,z] of [[4.054,-6.509],[6.298,-6.431],[5.664,.496],[10.513,13.338],
 [4.18,.152],[7.218,-.35],[4.124,3.91],[4.256,31.692]]){
 assert(!clear(x,z),'Missing obstacle at '+[x,z])
}

// Every tile nose must sit within its 31 mm build-up of a sloping
// roof triangle, including at hip and valley cuts. Checking the peak
// alone would miss courses suspended above either of the lower roofs.
const roofBatch=new Batch()
roof(plot(roofBatch),2)
const faces=[],point=i=>new Vector3().fromArray(roofBatch.v,i*5)
const mat=i=>roofBatch.n[i*4+3]
for(let i=0;i<roofBatch.ii;i+=3){
 const [a,b,c]=roofBatch.i.subarray(i,i+3)
 if(mat(a)===M.SHAKE)faces.push(new Triangle(point(a),point(b),point(c)))
}
let noses=0
const near=new Vector3()
for(let i=0;i<roofBatch.vi;i++){
 if(mat(i)!==M.MATTE)continue
 const p=point(i)
 assert(faces.some(t=>t.closestPointToPoint(p,near).distanceTo(p)<.032),
  'Unsupported tile at '+p.toArray())
 noses++
}
assert(noses>300,'Missing courses on the pitched roofs')

const counts=[]
checkSiteFaces([site],data,{[site.id]:site},(id,b,l)=>{
 let high=-1
 for(let i=0;i<b.vi;i++)high=Math.max(high,b.v[i*5+1])
 assert(high>8.564&&high<8.685,'Roof peak '+high)
 counts.push(b.ii/3)
})
console.log('658 Lowell, '+steps+' steps, '+g.barriers.length+
 ' obstacles, triangles '+counts)
