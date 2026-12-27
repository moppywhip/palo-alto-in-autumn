import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Batch,bounds} from '../src/mesh.js'
import {World} from '../src/world.js'
import {building} from '../src/block.js'
import {setPrinter} from '../src/atlas.js'
import {emersonDisplayGuests} from '../src/emersonMarket.js'

const d=JSON.parse(readFileSync('geo/world.json'))
const w=new World(d,null),g=w.nav
const labels=new Set()
setPrinter((id)=>{labels.add(id.split('/')[0]);return [0,0,1,1]})
const models=[
 [59683,'WASSON BLDG.','530','532','emerson-bare','BOWLS'],
 [59682,'The New York Times','emerson-macs','emerson-roundel','Smoke Shop','534','PAPERS'],
 [59679,'KITCHEN  NAIL  BAR','540','emerson-lattice','nail bar'],
 [59678,'HE&C TEA + POT','544','emerson-teapot','emerson-hottea']
]
let triangles=[0,0,0]
for(const [id,...names] of models){
 const r=d.b.find(a=>a[0]===id)
 const [x,z,X,Z]=bounds(r[4])
 for(let l=0;l<3;l++){
  const b=new Batch()
  labels.clear()
  building(b,r,l)
  let glass=0
  for(let j=0;j<b.vi;j++){
   const [u,y,v,s,t]=b.v.subarray(j*5,j*5+5),m=b.n[j*4+3]
   assert(u>x-2&&u<X+2&&v>z-4&&v<Z+4&&y> -1&&y<12&&Number.isFinite(s+t),[id,l,u,y,v])
   assert(m<50||m>57,'Unrelated interior photo on '+id)
   if(m===78)glass++
  }
  assert(glass>=8,'Missing transparent glass at '+id)
  assert(b.ii%3===0&&b.i.subarray(0,b.ii).every(v=>v<b.vi))
  triangles[l]+=b.ii/3
  if(l)for(let label of names)assert(labels.has(label),id+' needs '+label)
 }
}
let guests=0
emersonDisplayGuests((f,x,z,a,p,k)=>{
 const t=f.sub(x,z,a)
 const inCrowd=w.life.crowd.patrons.find(g=>Math.hypot(t.x-g.x,t.z-g.z)<.005&&Math.abs(g.a-t.a)<.005)
 assert(inCrowd,'Guest absent at '+[t.x,t.z])
 assert(g.inside(t.x,t.z))
 guests++
})
assert.equal(guests,13)
assert(!g.occupied(-9.796,78.413,.332),'Public passage from Emerson to Lane 5 East')
for(let [x,z] of [[-8.96,73.25],[-8.68,96.97],[-8.72,101.3]])assert(g.occupied(x,z,.015))
for(let s of [1,-1]){
 let p={x:-7.872,z:s>0?66:102}
 for(let j=0;j<360;j++){
  g.move(p,0,.1*s)
  assert.notEqual(g.skin(p.x,p.z),1)
  assert(Math.abs(p.x+7.872)<.001)
 }
 assert(Math.abs(p.z-(s>0?102:66))<.001)
}
console.log('Emerson display windows passed',models.length,'locations,',guests,'people,',triangles,'triangles')

