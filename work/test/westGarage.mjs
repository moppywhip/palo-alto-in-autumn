import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {garageR} from '../src/westLotR.js'
import {Batch} from '../src/mesh.js'
import {World} from '../src/world.js'
import {setPrinter} from '../src/atlas.js'

import {westCars} from '../src/westShops.js'
import {specs} from '../src/motors.js'

const data=JSON.parse(readFileSync('geo/world.json')),world=new World(data,null),g=world.nav
// The north paseo and the passage between the offset entrances go
// between paved streets. Clearance needs to hold in both directions,
// including beneath the beam, purple projecting sign and turn lights.
const routes=[
 [-163.18,58.661,-91.79,58.661],
 [-163.18,56.66,-163.18,87.67],
 [-91.963,56.71,-91.963,87.67],
 [-164.431,77.368,-153.659,77.368],
 [-153.659,69.916,-153.659,77.368],
 [-153.659,69.916,-100.278,69.916],
 [-100.278,69.916,-100.278,79.268],
 [-100.278,79.268,-96.302,79.268],
 [-96.302,79.268,-96.302,81.831],
 [-96.302,81.831,-91.761,81.831]
]
const cars=westCars().filter(([x,z])=>x>-162&&x<-92&&z>59&&z<88)
assert(cars.length>18)
const levels=new Set()
for(let [x,z,a,t,c,h] of cars){
 assert(g.inside(x,z),'Car outside solids at '+[x,z,h])
 assert(world.lotCars.some(v=>v[0]===x&&v[1]===z&&v[5]===h))
 assert(cars.every(([X,Z,,,,H])=>x===X&&z===Z||Math.abs(h-H)>2.64||Math.hypot(x-X,z-Z)>2.22))
 if(h<1)assert.equal(g.floor({x,z}),h-.004)
 levels.add(h)
}
assert.equal(levels.size,5)
let samples=0,triangles=0
for(let [x,z,X,Z] of routes){
 const n=Math.ceil(Math.hypot(X-x,Z-z)*16)
 for(let s of [-1,1]){
  const p=s===1?{x,z}:{x:X,z:Z}
  for(let j=0;j<=n;j++){
   let t=s===1?j/n:1-j/n,u=x+t*(X-x),v=z+t*(Z-z)
   assert(!g.occupied(u,v,.303)&&!g.inside(u,v),'Blocked at '+[u,v])
   let h=g.floor(p)
   g.move(p,u-p.x,v-p.z)
   assert(Math.abs(g.floor(p)-h)<.184,'Step too high at '+[u,v])
   assert(Math.hypot(p.x-u,p.z-v)<.0001,'Deflected at '+[u,v])
   samples++
  }
 }
}

function clipped(triangle,x,z,X,Z,lo=.349,height=1.743){
 const r=.19
 // From shoe height through the top of the head, omit flat pavement.
 let p=triangle
 for(let [a,s,h] of [[1,1,lo],[1,-1,-height-lo],[0,1,x-r],[0,-1,-X-r],[2,1,z-r],[2,-1,-Z-r]]){
  const q=[]
  for(let j=0;j<p.length;j++){
   let v=p[j],w=p[(j+1)%p.length],d=s*v[a]-h,D=s*w[a]-h
   if(d>=0)q.push(v)
   if(d*D<0)q.push(v.map((t,i)=>t+(w[i]-t)*d/(d-D)))
  }
  if(!q.length)return false
  p=q
 }
 return true
}

// Clip the full envelope of every vehicle against the deck, beams,
// retaining walls and adjacent columns in its own coordinate frame.
// Four short vertical probes must hit a deck directly beneath the tires.
function checkCars(batch,id,l){
 const {v,i,ii}=batch
 for(let [x,z,a,t,c,h] of cars){
  const [L,W,H,B]=specs[t],cosa=Math.cos(a),sina=Math.sin(a)
  let tires=0
  for(let k=0;k<ii;k+=3){
   let p=5*i[k],q=5*i[k+1],r=5*i[k+2]
   if(Math.min(v[p+1],v[q+1],v[r+1])>h+H||Math.max(v[p+1],v[q+1],v[r+1])<h-.007)continue
   if(Math.min(v[p],v[q],v[r])>x+2.68||Math.max(v[p],v[q],v[r])<x-2.68)continue
   if(Math.min(v[p+2],v[q+2],v[r+2])>z+2.68||Math.max(v[p+2],v[q+2],v[r+2])<z-2.68)continue
   const tri=[p,q,r].map(j=>[(v[j]-x)*cosa+(v[j+2]-z)*sina,v[j+1],(v[j+2]-z)*cosa-(v[j]-x)*sina])
   if(clipped(tri,.204-L/2,.204-W/2,L/2-.204,W/2-.204,h+.134,H-.157))assert.fail('Car '+[x,z,h]+' cuts into '+tri.join(' | ')+' at LOD '+l)
   if(tri.every(v=>Math.abs(v[1]-h+.004)<.00005))for(let j=0;j<4;j++){
    let u=B*(j&1?.5:-.5),w=W*(j&2?.441:-.441)
    if(clipped(tri,u+.186,w+.186,u-.186,w-.186,h-.006,.003))tires|=1<<j
   }
  }
  assert.equal(tires,15,'Unsupported wheels at '+[x,z,h])
 }
}

const ceiling=Math.max(...routes.map(p=>(p[4]||.349)+1.743))
function check(batch,id,l){
 let {v,i,vi,ii}=batch
 assert(v.subarray(0,vi*5).every(Number.isFinite),'Invalid vertex in '+id)
 assert(i.subarray(0,ii).every(k=>k<vi),'Invalid index in '+id)
 triangles+=ii/3
 for(let k=0;k<ii;k+=3){
  let a=5*i[k],b=5*i[k+1],c=5*i[k+2]
  if(Math.min(v[a+1],v[b+1],v[c+1])>ceiling||Math.max(v[a+1],v[b+1],v[c+1])<.349)continue
  let x=Math.min(v[a],v[b],v[c])-.192,X=Math.max(v[a],v[b],v[c])+.192
  let z=Math.min(v[a+2],v[b+2],v[c+2])-.192,Z=Math.max(v[a+2],v[b+2],v[c+2])+.192
  for(let p of routes){
   if(p[0]>X||p[1]>Z||p[2]<x||p[3]<z)continue
   const tri=[a,b,c].map(j=>[v[j],v[j+1],v[j+2]])
   if(clipped(tri,...p))assert.fail('Route '+p+' clips building '+id+' LOD '+l+' at '+tri[0])
  }
 }
}
setPrinter(()=>[0,0,1,1])
let batch=new Batch(8000)
for(const [id,make] of Object.entries(garageR)){
 const record=data.b.find(r=>r[0]===+id)
 assert(record,'Building id absent '+id)
 for(let l=0;l<=2;l++){
  batch.vi=batch.ii=0
  make(batch,record,l)
  check(batch,id,l)
  checkCars(batch,id,l)
 }
}
console.log('Checked',samples,'walking samples and',triangles,'triangles and',cars.length,'vehicles on',levels.size,'decks')


