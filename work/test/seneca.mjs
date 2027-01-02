// The map marker, walk to the cottage and both junctions at the
// fork share a single collision world, with curbside cars in place.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Batch,Frame} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {senecaHouse,senecaGarage} from '../src/seneca.js'
import {limitBar,crescentCorner} from '../src/senecaStops.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const w=new World(data),g=w.nav
assert(data.seneca)
const batch=new Batch(256),ink=new Set()
setPrinter(id=>{ink.add(id);return [0,0,1,1]})
for(const site of [senecaHouse,senecaGarage]){
 const records=data.b.filter(r=>r[0]===site.id)
 assert.equal(records.length,1)
 assert(data.localSites.includes(site.id))
 const faces=[0,1,2].map(l=>{
  batch.vi=batch.ii=0
  site.draw(batch,records[0],l)
  assert(batch.v.subarray(0,5*batch.vi).every(Number.isFinite))
  assert(batch.i.subarray(0,batch.ii).every(k=>k<batch.vi))
  return batch.ii/3
 })
 assert(faces[0]>0&&faces[0]<faces[1]&&faces[1]<faces[2])
 console.log(site.id,faces.join(' / '),'triangles')
}
assert([...ink].some(id=>id.startsWith('701/')))
const apron=g.aprons.filter(r=>r[7]===senecaGarage.id)
assert.equal(apron.length,1)
assert(Math.abs(apron[0][1]-332.218)<.02)
const trees=data.t.filter(([x,z])=>x>1202&&x<1204&&z>292&&z<331)
assert.equal(trees.length,6)
for(const t of trees){
 assert.equal(t.at(-1),'Platanus acerifolia')
 assert(g.occupied(t[0],t[1],.15))
}
for(const [x,z] of [[1212.912,306.53],[1205.685,297.44],[1214.651,333.31]])
 assert(g.occupied(x,z,.25),'Missing wall or pickets at '+[x,z])

let steps=0
function walk(line,maxStep=.04){
 const p={x:line[0][0],z:line[0][1]}
 g.stream.spawn(p,false)
 for(const [X,Z] of [...line.slice(1),...line.slice(0,-1).reverse()]){
  const n=Math.ceil(Math.hypot(X-p.x,Z-p.z)/.063)
  const dx=(X-p.x)/n,dz=(Z-p.z)/n
  for(let i=0;i<n;i++){
   const h=g.floor(p)
   g.move(p,dx,dz)
   assert(Math.abs(h-g.floor(p))<=maxStep,'Step at '+[p.x,p.z])
   steps++
  }
  assert(Math.hypot(X-p.x,Z-p.z)<.002,'Blocked en route to '+[X,Z]+' at '+[p.x,p.z])
 }
}
walk([[1205.45,290.81],[1226,290.81]])
walk([[1204.397,295.175],[1204.397,337.66]])
walk([[1204.397,295.175],[1204.385,307.603],[1206.79,307.62],
 [1207.87,307.53],[1210.148,306.719],[1212.38,306.561]],.16)
assert.equal(g.height(1212.38,306.561),.448)
walk([[1202.12,333.26],[1214.12,333.26]])
const corners=data.diagonal.filter(([x,z])=>x>985&&z> -178&&z<470)
assert(corners.length>=31)
for(const [x,z,a,d]of corners){
 const f=new Frame(null,x,z,a)
 walk([-.23,d+.4].map(t=>{const q=f.sub(0,t);return [q.x,q.z]}))
}
let bars=0
for(const [x,z,arms,,signs]of data.i.filter(([u,v])=>crescentCorner(u,v))){
 for(const i of signs){
  const [name,a,half,,paint]=arms[i]
  if(paint)continue
  const {pose,width}=limitBar(x,z,name,a,half)
  for(const k of [-.5,0,.5])for(const d of [0,3.1]){
   const q=pose.sub(k*(d?2.721:width),d)
   assert.equal(g.skin(q.x,q.z),1,'Limit bar off the road on '+name+' at '+[q.x,q.z])
  }
  bars++
 }
}
assert(bars>=8)
const roads=w.life.traffic.filter(l=>['Forest Avenue','University Avenue','Hamilton Avenue'].includes(l.name))
assert.equal(roads.length,6)
for(const lane of roads){
 assert.equal(lane.stops.filter(s=>lane.point(s.t)[0]>978).length,2)
 const start=lane.street.project(894,0)[0]
 assert(lane.point(lane.len-22)[0]>1310)
 for(let t=start;t<lane.len-22;t+=.35){
  const [x,z]=lane.point(t)
  for(const d of [-1.108,0,1.108]){
   assert.equal(g.skin(x,z+d),1,lane.name+' off pavement at '+[x,z+d])
   assert(!g.occupied(x,z+d,.119),lane.name+' clearance at '+[x,z+d])
  }
 }
}
console.log('Seneca',steps,'steps,',corners.length,'ramps,',bars,'limit bars,',roads.length,'traffic lanes')
