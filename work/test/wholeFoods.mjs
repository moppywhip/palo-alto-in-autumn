// Validate both entrances to the parking loop, the through aisle, the
// pedestrian connection and the store against the same world used to render.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Batch,Frame,inside} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {checkCell} from '../src/verify.js'
import {specs} from '../src/motors.js'
import {wholeCars,wholeShelter,wholeLot,lotBays,picnicGuests} from '../src/wholeFoodsLot.js'
import {prepareWhole} from '../src/wholeFoodsPlan.js'
import {wholeCrosswalk,crossX} from '../src/wholeFoodsStreet.js'
const data=JSON.parse(readFileSync('geo/world.json'))
const world=new World(data,null),g=world.nav
const {sin,cos,abs,hypot,ceil,min,max,round,pi}=Math
const count=[data.t.length,data.diagonal.length,data.s.length]
prepareWhole(data)
assert.deepEqual([data.t.length,data.diagonal.length,data.s.length],count)
const clear=(x,z,r=.313)=>!g.occupied(x,z,r)&&!g.inside(x,z)
let samples=0
function walk(points,r=.313){
 for(let j=2;j<points.length;j+=2){
  const x=points[j-2],z=points[j-1],u=points[j]-x,v=points[j+1]-z,n=ceil(hypot(u,v)/.054)
  for(let k=0;k<=n;k++){
   const X=x+u*k/n,Z=z+v*k/n
   assert(clear(X,Z,r),'route blocked '+[X,Z])
   samples++
  }
 }
}
const cars=wholeCars()
assert.equal(cars.length,53)
assert.equal(lotBays.filter(b=>b.type==='pickup').length,2)
assert.equal(lotBays.filter(b=>b.type==='accessible').length,3)
for(let [x,z,a,k,c,h]of cars){
 const q=new Frame(null,x,z,a),[w,d]=specs[k]
 const near=g.footprints.filter(p=>abs(p[0]-x)<9&&abs(p[1]-z)<9)
 assert.equal(world.life.list.filter(v=>v[0]===x&&v[1]===z).length,1,'duplicate car '+[x,z])
 assert.equal(g.skin(x,z),6)
 assert(abs(g.height(x,z)+.003-h)<.002)
 assert.equal(near.filter(p=>inside(x,z,p)).length,1)
 for(let i=-5;i<=5;i++)for(let j=-2;j<=2;j++){
  const [X,,Z]=q.p((w/2+.036)*i/5,0,(d/2+.066)*j/2)
  assert.equal(g.skin(X,Z),6,'tire outside lot '+[X,Z])
  assert(!near.some(p=>!inside(x,z,p)&&inside(X,Z,p)),'overlap at '+[X,Z])
 }
}
walk([-36.512,443,-35.349,431.38,crossX,431.38,crossX,416.28])
walk([-78.894,469.23,-55,469.284,-36.301,469.388,-34.479,482,-34.03,512.47,-27.367,512.55,-20.231,516.501,-4.326,516.237])
walk([-53.568,427.166,-53.532,465.722,-51.471,469.306,-36.74,469.319,-36.71,427.717])
assert.equal(data.surveyedAprons.filter(t=>t[7]===51709).length,4)
assert(data.diagonal.some(([x,z])=>abs(x-crossX)<.013&&abs(z-417.48)<.013))
assert(data.diagonal.some(([x,z])=>abs(x-crossX)<.013&&abs(z-428.38)<.013))
assert(world.life.crowd.ways.filter(t=>t.tag==='market').length>=4)
let diners=0
picnicGuests((q,x,z,a,m)=>{assert.equal(m,5);diners++})
assert.equal(diners,3)
const labels=new Set()
setPrinter((id,w,h)=>{assert(w>0&&h>0);labels.add(id);return [0,0,1,1]})
const b=new Batch()
const emit=(x,z,make,p)=>{
 for(let l=0;l<3;l++){
  b.vi=b.ii=0
  make(b,p,l)
  checkCell({x,z,extra:0,k:make.name},b)
  assert.equal(b.ii%3,0)
  for(let i=0;i<b.ii;i++)assert(b.i[i]<b.vi)
 }
}
emit(-31,437,wholeShelter,null)
emit(crossX,423,wholeCrosswalk,null)
wholeLot({light:{add(){}}},emit)
console.log({wholeFoodsParking:cars.length,lotBays:lotBays.length,picnicTables:2,parkingWalkChecks:samples})
