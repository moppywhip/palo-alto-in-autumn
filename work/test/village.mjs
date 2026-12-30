// Check full runs of gallery, not just the points where the map drops you.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {Batch} from '../src/mesh.js'
import {M} from '../src/palette.js'
import {setPrinter} from '../src/atlas.js'
import {arrangeGoods} from '../src/villageGoods.js'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {box,overlaps} from './parkedCars.mjs'
import {tour} from './sidewalkTour.mjs'
import {village,arcadeGrade,lotGrade,villageLocal,villagePos} from '../src/villagePlan.js'
import {runs,villageStructure} from '../src/villageRoofs.js'
import {units} from '../src/villageDirectory.js'
import {suiteByName} from '../src/villageSuitePlan.js'
import {location} from '../src/sidewalk.js'
const world=new World(JSON.parse(readFileSync('geo/world.json')),null)
const g=world.nav,c=world.life.crowd
let samples=0
function clear(x,z,pad,label){
 if(g.skin(x,z)!==11||g.occupied(x,z,pad)||g.inside(x,z)){
  const coords=villageLocal(x,z).map(n=>n.toFixed(3))
  assert.fail(label+' at '+coords+' blocked at '+pad+' m radius')
 }
 assert.equal(g.floor({x,z}),arcadeGrade)
 samples++
}
assert.equal(units.length,72)
assert.deepEqual(units.filter(v=>v.run===6).map(v=>v.unit),['65','67','74','75','77'])
assert.deepEqual(units.filter(v=>v.run===7).map(v=>v.unit),['77','83'])
assert.equal(units.filter(v=>v.scene==='peet'&&v.entry!==null).length,1)
assert.equal(units.filter(v=>!v.text).length,1)
assert.equal(units.find(v=>v.scene==='forthcoming').text,'FASHIONPHILE')
setPrinter(()=>[0,0,1,1])
for(let v of units)for(let l=0;l<=2;l++){
 const b=new Batch(),f=village(b).sub(0,0,0,arcadeGrade)
 arrangeGoods(f,v,l)
 for(let i=0;i<b.vi;i++){
  const m=b.n[4*i+3]
  const [x,y,z,u,t]=b.v.subarray(5*i,5*i+5)
  assert(Number.isFinite(x+y+z+u+t),v.scene+' invalid display vertex')
  assert(m<50||m>57,v.scene+' fell back to the storefront photo atlas')
 }
 // The first surface is the interior floor. It used to flicker against the
 // continuous arcade slab under the windows while panning.
 if(v.scene==='books'||v.scene==='howie')assert(b.n[3]===M.FABRIC&&b.v[3]>=512)
 else if(v.scene==='gotts')assert.equal(b.n[3],M.CONCRETE)
 else if(v.scene==='huhu')assert.equal(b.n[3],M.MATTE)
 else if(v.scene==='peet')assert.equal(b.n[3],M.LIMESTONE)
 else if(v.scene==='bath'||v.scene==='kitchen'||v.scene==='juice'||v.scene==='box')assert.equal(b.n[3],M.TERRAZZO)
 else assert([M.MAPLE,M.STONE].includes(b.n[3]))
 for(let i=0;i<4;i++)assert(b.v[i*5+1]>arcadeGrade+.01)
 if(['forthcoming','unlisted'].includes(v.scene))assert(b.vi<=20)
 else if(l)assert(b.vi>20,v.scene+' empty at '+l)
}
for(let [k,[x,z,a,L,d]] of runs.entries()){
 const f=village(null).sub(x,z,a)
 // Runs 1 and 10 terminate against a service wall, square on.
 for(let i=.566;i<L-.566;i+=.1){
  let p=f.sub(i,d/2)
  clear(p.x,p.z,.41,'Arcade '+k)
 }
 const shops=units.filter(v=>v.run===k).sort((a,b)=>a.at-b.at)
 let end=0
 for(let v of shops){
  assert(Math.abs(v.at-v.w/2-end)<.011,'Open seam on row '+k)
  end+=v.w
  if(v.entry===null)continue
  const openings=[v.entry*v.w,...(suiteByName.get(v.text)?.extraDoors||[]).map(d=>d.offset)]
  for(const u of openings)for(let j=.545;j<d*.51;j+=.125){
   let p=v.q.sub(u,j)
   clear(p.x,p.z,.286,'Entry '+v.text)
  }
 }
 if(shops.length)assert(Math.abs(end-L)<.013)
}
let walkers=0
for(let {path,walkers:group,tag} of c.ways)if(tag==='gallery'){
 walkers+=group.length
 for(let i=0;i<path.len;i+=.2){
  let [x,y,z]=location(path,i)
  clear(x,z,.222,'Shopper')
  assert.equal(y,arcadeGrade)
 }
}
assert(walkers>20)
assert(world.village.cars>250&&world.village.placed>480)


// Check the paths which lead out of the arcades. The El Camino sidewalk
// is narrower by the palm beds and the bench at the south end.
const site=village(null)
function walkThrough(f,points,name,pad=.365){
 let count=0,prev=null
 for(let j=1;j<points.length;j++){
  const [a,b]=points[j-1],[A,B]=points[j],n=Math.ceil(13*Math.hypot(A-a,B-b))
  for(let k=0;k<=n;k++){
   const p=f.sub(a+(A-a)*k/n,b+(B-b)*k/n),h=g.floor(p)
   assert(!g.occupied(p.x,p.z,pad)&&!g.inside(p.x,p.z),name+' obstruction at '+villageLocal(p.x,p.z))
   assert(prev===null||Math.abs(h-prev)<.158,name+' abrupt step')
   prev=h
   count++
  }
 }
 samples+=count
}
const west=site.sub(-7.87,-25.32,1.142)
walkThrough(west,[[-8,10.822],[109,10.823],[114,10.346],[120,10.317],[138,10.716],[147,10.761]],'El Camino')
walkThrough(west,[[1,1.017],[13.991,1.025],[13.967,2.684],[18.824,2.615],[19.523,1.162],[22.7,1.184]],'Serena patio')
walkThrough(site,[[86.646,49.226],[116.131,49.226],[122.99,47.749],[126,47.813],[130,48.218],[138,48.376]],'Service lane',.5)
walkThrough(site,[[102.717,-1.991],[102.717,-14.972]],'Encina east windows')
walkThrough(site,[[118.694,-13.44],[118.694,-4.095]],'Jamba side')
walkThrough(site,[[166.14,41.669],[170.677,41.669]],'Pharmacy doors')
walkThrough(site,[[220.559,-3.764],[220.559,-13.691]],'Stanford side')

// The surveyed rack used to intersect the Peet’s post. Test the actual
// handlebar and tyres, including the wider geometry on the closest mesh.
let racks=0
for(const {list} of world.blocks.values())for(const [draw,data] of list){
 if(data?.[4]!=='bicycle_parking')continue
 const [x,z]=villageLocal(data[0],data[2])
 if(x<125||x>129||z<86||z>88)continue
 racks++
 assert.equal(data[1],arcadeGrade)
 for(const l of [1,2]){
  const b=new Batch()
  draw(b,data,l)
  assert(b.vi>300)
  for(let i=0;i<b.vi;i++){
   const x=b.v[i*5],z=b.v[i*5+2],[u,v]=villageLocal(x,z)
   assert.equal(g.floor({x,z}),arcadeGrade)
   assert(u>125.369&&u<128.723&&v>86.52&&v<87.524)
  }
 }
}
assert.equal(racks,1)
const corner=[[109,85.687],[128.138,85.687],[130.645,84.04],[130.862,81.219],[130.862,61.73]]
walkThrough(site,corner,'Los Trancos to Coastal Oak',.439)
tour(world,{coffee:corner.map(p=>villagePos(...p))})
for(let j=7;j<=16;j++){
 const {x,z}=site.sub(62.65+66.48*j/16,87.458)
 assert.equal(g.floor({x,z}),arcadeGrade,'Arcade post in the parking lot')
}

// The paired middle rows meet nose to nose. Both aisles must be
// traversable past them. Sweep a full-sized pickup down each lane and
// ride in both directions with the third-person camera enabled.
const parked=world.lotCars.filter(([x,z])=>{
 const [u,v]=villageLocal(x,z)
 return u>62&&u<144&&v>86&&v<118
}).map(box)
for(let j=0;j<parked.length;j++)for(let i=0;i<j;i++)assert(!overlaps(parked[i],parked[j],.03))
const rider=new Walker(world)
rider.follow.enabled=true
for(const [a,b,z,Z] of [[68,137,95.205,94.825],[67,139,109.87,109.235]]){
 const lane=u=>site.sub(u,z+(Z-z)*(u-72)/56,Math.atan2(Z-z,56))
 for(let u=a;u<=b;u+=.118){
  const {x,z,a}=lane(u),truck=box([x,z,a,7,0,lotGrade])
  assert.equal(g.floor({x,z}),lotGrade)
  assert(!g.occupied(x,z,1.5),'Drive aisle blocked at '+villageLocal(x,z))
  assert(parked.every(other=>!overlaps(truck,other,.2)))
 }
 for(const sign of [-1,1]){
  const start=lane(sign>0?a:b),end=lane(sign>0?b:a)
  rider.go({x:start.x,z:start.z,a:start.a+(sign===1?0:Math.PI),b:-.06})
  rider.bike=true
  const distance=Math.hypot(end.x-start.x,end.z-start.z)
  let meters=0
  for(let j=0;j<650&&meters<distance;j++){
   rider.stepFrame(1/60,0,1,false,1,false)
   const p=rider.p
   meters=Math.hypot(p.x-start.x,p.z-start.z)
   assert(rider.follow.active&&!g.occupied(p.x,p.z,.639))
  }
  assert(Math.hypot(rider.p.x-end.x,rider.p.z-end.z)<.2,'Bike caught in a drive aisle')
 }
}

// Test the same batches the renderer requests, including the subset
// generated on distant tiles. Door aperture order is validated in serviceWall.
const mock={nav:{rect(){},post(){}},lotCars:[],light:{add(){}}}
const fixtures=[]
villageStructure(mock,(x,z,draw,key)=>fixtures.push([x,z,draw,key]))
let roofs=0
for(let [x,z,draw,key] of fixtures){
 if(draw.name==='unload')assert.equal(g.floor({x,z}),arcadeGrade)
 if(draw.name==='mainRoof')roofs++
 for(let l of [0,1,2]){
  const b=new Batch(8192)
  draw(b,key,l)
  assert(b.vi>0&&b.ii>0,draw.name+' is missing detail '+l)
  assert(b.v.subarray(0,b.vi*5).every(Number.isFinite))
  assert(b.i.subarray(0,b.ii).every(n=>n<b.vi))
 }
}
assert.equal(roofs,6)
console.log(samples,'clear samples,',units.filter(v=>v.entry!==null).length,'entries,',walkers,'walking shoppers,',fixtures.length,'checked batches')
