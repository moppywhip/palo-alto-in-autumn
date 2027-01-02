// Inspect all levels, then walk Leland to the brick frontage and
// return via both curb cuts, with parked cars and trees in place.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Batch,Frame} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {specs} from '../src/motors.js'
import {sundance} from '../src/sundance.js'
import {room,canopy,front} from '../src/sundancePlan.js'
import {ring} from '../src/willowApproachCraft.js'
import {Obstacles} from '../src/obstacles.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const w=new World(data),g=w.nav
const rec=data.b.find(r=>r[0]===sundance.id)
assert(rec&&data.localSites.includes(sundance.id))
const batch=new Batch(2048),ink=new Set()
setPrinter(id=>{ink.add(id);return [0,0,1,1]})
const counts=[0,1,2].map(l=>{
 batch.vi=batch.ii=0
 sundance.draw(batch,rec,l)
 assert(batch.v.subarray(0,5*batch.vi).every(Number.isFinite))
 assert(batch.i.subarray(0,batch.ii).every(k=>k<batch.vi))
 return batch.ii/3
})
assert(counts[0]<counts[1]&&counts[1]<counts[2])
assert(ink.has('Sundance door hours')&&ink.has('Sundance cedar fascia'))
const cars=w.lotCars.filter(([x,z])=>x> -703&&x< -654&&z>1999&&z<2046)
assert.equal(cars.length,14)
const blocks=new Obstacles()
for(const p of [room,canopy])blocks.poly(ring(front(null),p))
for(const [x,z,,,,r]of data.t)if(x> -707&&x< -650&&z>1995&&z<2050)blocks.disc(x,z,r)
const lines=[
 [[-692.24,2001.864],[-692.611,2004.14],[-693.383,2008.909],[-694.91,2014.281],[-695.476,2018.392],[-695.273,2020.852],[-696.822,2022.066],
 [-697.356,2026.333],[-697.174,2030.56],[-698.406,2035.19],[-699.115,2039.34],[-701.132,2051.31]],
 [[-697.53,2021.742],[-695.016,2020.47]],
 [[-701.66,2043.21],[-687.892,2041.958],[-681.859,2041.43],
  [-680.887,2039.782],[-665.10,2038.47],[-664.298,2030.24],
  [-664.104,2017.31],[-667.921,2014.085],[-669.617,2009.42],[-678.12,2009.398],[-679.623,1997.47]]
]
let steps=0
for(const path of lines){
 const p={x:path[0][0],z:path[0][1]}
 g.stream.spawn(p,false)
 for(const [X,Z] of [...path.slice(1),...path.slice(0,-1).reverse()]){
  const n=Math.ceil(Math.hypot(X-p.x,Z-p.z)/.068),dx=(X-p.x)/n,dz=(Z-p.z)/n
  for(let i=0;i<n;i++){
   const h=g.floor(p)
   g.move(p,dx,dz)
   assert(Math.abs(g.floor(p)-h)<.046,'Step at '+[p.x,p.z])
   steps++
  }
  assert(Math.hypot(X-p.x,Z-p.z)<.002,'Obstructed at '+[p.x,p.z])
 }
}
for(const [x,z,a,k,,h]of cars){
 const f=new Frame(null,x,z,a),[length,width]=specs[k]
 for(let i=-10;i<=10;i++)for(let j=-4;j<=4;j++){
  const q=f.sub(length*i*.05,width*j*.125)
  assert(Math.abs(g.height(q.x,q.z)-h)<.016,'Stall grade '+[q.x,q.z])
  assert(!blocks.occupied(q.x,q.z,.095),'Stall clearance '+[q.x,q.z])
 }
 blocks.rect(f,0,0,length,width)
}
console.log('Sundance',steps,'steps,',cars.length,'cars,',counts.join(' / '),'triangles')
