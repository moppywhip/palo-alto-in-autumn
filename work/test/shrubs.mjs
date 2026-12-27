import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {plantBed,shrubModel,gardenModels} from '../src/understory.js'
import {setPrinter} from '../src/atlas.js'
import {checkCell} from '../src/verify.js'
import assert from 'node:assert/strict'
setPrinter(()=>[0,0,1,1])
let catalog=0
for(let type=0;type<gardenModels;type++)for(let level=0;level<5;level++){
 const b=shrubModel(type,level)
 assert(b.v.subarray(0,b.vi*5).every(Number.isFinite))
 let n=0,r=0,h=0
 for(let i=0;i<b.vi;i++){
  r=Math.max(r,Math.hypot(b.v[5*i],b.v[5*i+2]));h=Math.max(h,b.v[5*i+1])
  const mat=b.n[4*i+3]
  if(mat===30){
   const bank=Math.floor(b.v[5*i+3]*.5+.125)
   assert(bank>=1&&bank<=8)
  }
  if(mat>=99&&mat<=124)n++
 }
 assert(h>.589&&h<1.78&&r<1.814,[type,level,r,h].join(','))
 if(level>1)assert(n>1000)
 catalog+=b.ii/3
 assert(b.i.subarray(0,b.ii).every(i=>i<b.vi))
}
const d=JSON.parse(readFileSync('geo/world.json')),w=new World(d,null)
const g=w.nav,cell=w.batch
let spots=0,instances=0,wood=0
for(let i=0;i<d.shrub.length;i+=3){
 let [x,z,v]=[d.shrub[i]*.125,d.shrub[i+1]*.125,d.shrub[i+2]]
 let r=Math.floor(v/1000)*.01,h=v%1000
 assert(r>.25&&r<2.2)
 assert(h>=25&&h<370)
 assert(!g.inside(x,z))
 assert([0,7].includes(g.skin(x,z)))
 if(h>=119){assert(g.occupied(x,z,.12));wood++}
}
for(let part of w.blocks.values()){
 for(let [fn,bed] of part.list)if(fn===plantBed){
  cell.vi=cell.ii=0;cell.growth=[]
  plantBed(cell,bed,2);checkCell(part,cell)
  assert.equal(bed.length%7,0);spots+=bed.length/7
  assert.equal(cell.growth.length%9,0);instances+=cell.growth.length/9
  assert(cell.growth.every(Number.isFinite))
  for(let i=0;i<cell.growth.length;i+=9){
   let key=cell.growth[i+6]
   assert(Number.isInteger(key)&&key>=0&&key<gardenModels)
  }
 }
}
assert.equal(spots,d.shrub.length/3)
assert(spots>60000)
console.log({spots,wood,instances,catalog})

