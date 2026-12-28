import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Frame,Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {building} from '../src/block.js'
import {checkCell} from '../src/verify.js'
import {steps} from '../src/websterPorches.js'
import {blockHouses,websterParking} from '../src/websterBlock.js'
import {tour} from './sidewalkTour.mjs'
const d=JSON.parse(readFileSync('geo/world.json')),world=new World(d,null),g=world.nav
const want={55803:7.34,55801:7.09,55800:7.29,55799:6.01,55886:7.41,55885:6.86}
const labels=new Set
setPrinter(id=>{labels.add(id.split('/')[0]);return [0,0,1,1]})
let triangles=0
for(let id of Object.keys(blockHouses).map(Number)){
 const record=d.b.find(r=>r[0]===id)
 assert(!record[11])
 for(let level of [0,1,2]){
  const b=new Batch
  building(b,record,level)
  assert(b.vi>=19)
  checkCell({x:714.251,z:record[4][1],extra:24,k:id},b)
  triangles+=b.ii/3
  if(!want[id])continue
  let height=0
  for(let j=0;j<b.vi;j++)height=Math.max(height,b.v[5*j+1])
  assert(Math.abs(height-want[id])<(level?.105:.221),id+' roof at '+height)
 }
}
for(let n of ['611','621','627','643'])assert(labels.has(n),'missing '+n)
for(let [i,z]of [[55801,180.67],[55800,194.93],[55799,210.78],[55803,148.073]]){
 const [a,...rest]=g.aprons.filter(p=>p[7]===i)
 assert(a&&Math.abs(a[1]-z)<.04&&!rest.length)
}
for(let car of websterParking){
 const [x,z]=car
 assert(world.lotCars.includes(car)&&g.inside(x,z))
}
for(let [k,[x,z,a,w,d,y,n,t]]of Object.entries(steps)){
 const f=new Frame(null,x,z,a)
 for(let i=0;i<n;i++){
  const [X,,Z]=f.p(0,0,i?d+(i-.5)*t:d*.5)
  const target=y-i*(y-.136)/n
  assert(Math.abs(target-g.height(X,Z))<.002,k+' tread '+i+' height')
 }
}
console.log({triangles,labels:[...labels]})
const approach=Array.from({length:13},(_,i)=>{
 const angle=Math.PI*(i/12-1)/2
 return [691.878+6.916*Math.cos(angle),204.161+5.885*Math.sin(angle)]
})
console.log(tour(world,{
 curb:[[690.187,152.611],[690.436,241.74]],
 webster:[[691.065,152.452],[691.16,243.115]],
 hamilton:[[692.9,150.315],[737.342,150.317]],
 far:[[692.9,151.034],[736.11,151.034]],
 garden:[[690.889,173.11],[698.714,173.11]],
 twinA:[[690.837,185.11],[701.264,185.11]],
 twinB:[[690.723,193.816],[692.197,193.872],[694.974,192.173],[695.672,192.172],[701.264,192.172]],
 shingle:[[690.736,198.276],...approach,[698.773,205.318],[702.522,205.318]],
 sunroom:[[690.696,219.65],[697.606,219.651]],
 cottage:[[690.876,234.16],[698.455,234.18]],
 bay:[[711.137,149.685],[711.137,153.691]],
 garages:[[687.933,180.702],[706.228,180.655]],
 second:[[688.136,194.899],[692.725,194.928]],
 side:[[688.116,210.703],[700.471,210.754]],
 around:[[705.884,180.607],[706.637,179.202],[713.298,179.19],[715.582,180.427],[718.96,180.402]],
 beside:[[690.54,196.305],[699.621,196.306]],
 past:[[690.466,212.257],[717.781,212.251]],
 last:[[690.241,241.272],[717.84,241.272]]
}))
