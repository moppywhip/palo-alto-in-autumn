import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {plantBed,shrubModel,gardenModels,ornamentalStart} from '../src/understory.js'
import {Batch,Frame} from '../src/mesh.js'
import {gardenTree} from '../src/garden.js'
import {setPrinter} from '../src/atlas.js'
import {checkCell} from '../src/verify.js'
import assert from 'node:assert/strict'
setPrinter(()=>[0,0,1,1])
let catalog=0
const tree=new Batch(),at=new Frame(tree,18,814,Math.PI*.5,.41)
tree.growth=[];tree.expandGarden=true
const varieties=new Set()
for(let j=0;j<320;j++){
 const tall=j%2===0,thin=j%3===0,pink=thin?0xdd997b:0
 const points=[]
 for(let level of [1,2]){
  tree.growth=[]
  gardenTree(at,1,3,tall?4.1:3.1,1.512,0x475645,j+51.24,level,pink,thin)
  assert.equal(tree.vi,0)
  assert.equal(tree.growth.length,9)
  const [x,y,z,r,h,c,m,a,f]=tree.growth
  assert.equal(x,15);assert.equal(z,815);assert(Math.abs(y-.504)<1e-6)
  assert(Number.isFinite(a));assert(m>=ornamentalStart&&Number.isInteger(m)&&m<gardenModels)
  assert.equal(f,pink)
  if(thin)assert(m>=26)
  points.push(tree.growth)
  varieties.add(m)
 }
 assert.deepEqual(points[0],points[1])
}
assert.equal(varieties.size,gardenModels-ornamentalStart)
const leafCounts=[]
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
 if(type>=ornamentalStart){
  assert.equal(n%6,0)
  if(level>1)assert(n/6>(leafCounts[type]||0))
  leafCounts[type]=n/6
  let bark=0
  for(let i=0;i<b.vi;i++){
   if(b.n[4*i+3]===10)bark++
   assert(Math.hypot(b.n[4*i],b.n[4*i+1],b.n[4*i+2])>118)
  }
  assert(bark>38)
 }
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
// Four planted beds in Bowden Park are laid out by hand. These 17
// plants share the same renderer and do not come from laser returns.
assert.equal(spots,d.shrub.length/3+(d.oldPaloAlto?17:0))
assert(spots>60000)
console.log({spots,wood,instances,catalog,smallTrees:leafCounts.slice(ornamentalStart)})

