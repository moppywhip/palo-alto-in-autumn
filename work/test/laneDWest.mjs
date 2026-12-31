import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {lincolnHomes} from '../src/lincoln.js'
import {laneDGarages} from '../src/laneDGarages.js'
import {laneDWest} from '../src/laneDWest.js'
import {laneDGrade} from '../src/laneDGround.js'

setPrinter(()=>[0,0,1,1])
const data=JSON.parse(readFileSync('geo/world.json')),w=new World(data),g=w.nav
const {hypot,abs}=Math
let samples=0
function walk(x,z,X,Z,pad=.339){
 const n=Math.ceil(hypot(X-x,Z-z)/.031)
 let last=g.height(x,z)
 for(let i=0;i<=n;i++){
  const u=x+(X-x)*i/n,v=z+(Z-z)*i/n
  assert(!g.inside(u,v)&&!g.occupied(u,v,pad),'obstruction '+[u,v,pad])
  const y=g.height(u,v)
  assert(Number.isFinite(y)&&abs(y-last)<.17,'tall step '+[u,v,last,y])
  last=y
  samples++
 }
}
// Room for passing immediately to either side of the central line.
for(let dx of [-1.028,0,1.028]){
 walk(43.53+dx,703.31,43.26+dx,843.56)
 walk(43.26+dx,843.56,43.53+dx,703.31)
}
for(let z of [710.68,835.623])walk(41.34,z,45.345,z)
// Approach each actual opening, including both swing doors and the
// neighboring 251 Lincoln garage. The angled threshold used to be fenced.
for(let [x,z] of [[41.88,732.54],[41.388,744.514],[41.33,747.01],[44.986,748.197],
 [44.944,753.311],[41.999,762.47],[41.621,770.178],[46.528,776.717],
 [45.404,793.472],[45.311,808.815],[46.133,815.16],[41.223,816.479],
 [40.863,810.144],[40.869,812.405]])walk(43.4,z,x,z,.32)
// Enter and turn around under the hip roof without going through a brace.
for(let z of [805.921,806.61,807.123])walk(43.52,z,34.591,z,.309)
walk(34.708,805.835,34.708,807.121,.301)
walk(39.324,805.711,39.324,807.685,.302)
// The low tool shelf takes up the inside corner of the bay.
assert(g.occupied(35.447,807.843,.183))
assert(g.occupied(39.975,810.144,.196))
assert(g.occupied(39.864,805.199,.122))
assert(g.occupied(36.861,805.194,.142))
assert(g.occupied(33.801,806.802,.122))
for(const [x,z,y] of [[41.32,732.922,.139],[45.244,728.05,.136],[41.323,770.432,.141],
 [45.728,788.837,.143],[38.097,806.751,.144],[41.419,810.68,.144],[41.041,816.93,.138]]){
 assert.equal(laneDGrade(x,z),y)
 assert.equal(g.height(x,z),y)
}
const canopies=data.t.filter(([x,z])=>x>31&&x<51&&z>771&&z<814)
assert(canopies.length>=10)
for(let [x,z]of canopies){
 assert(!(x>33.639&&x<39.983&&z>805.072&&z<813.26),'trunk through carport')
 assert(x<41.83||x>45.08,'trunk in centre of lane')
}
for(let [x,z]of [[43.21,777.05],[42.732,785],[43.29,798.744],[39.97,805.31],[37.676,810.142]]){
 assert(canopies.some(([u,v,,h,r])=>h>=6&&hypot(x-u,z-v)<r),'no crown around '+[x,z])
}
const ids=[66872,50529,50563,67374,50536,50530,67375,50570,50569]
assert.equal(g.skin(45.654,760.81),7)
assert.equal(g.skin(38.095,806.75),2)
const sections=[],lotCars=[]
laneDWest({lotCars,nav:{rect(){},wall(){},disc(){},post(){}}},(x,z,f,args)=>sections.push([f,args]))
assert.equal(sections.length,4)
assert.equal(lotCars.length,2)
for(let [x,z,,,,height]of lotCars)assert(abs(height-g.height(x,z))<.005)
const faces=[]
for(const l of [0,1,2]){
 const b=new Batch()
 for(const id of ids){
  const row=data.b.find(r=>r[0]===id)
  assert(row&&row[1]===5)
  assert.equal(lincolnHomes[id],laneDGarages[id])
  const start=b.ii
  lincolnHomes[id](b,row,l,null)
  assert(b.ii-start>=36,'empty garage '+id)
 }
 for(const [f,q]of sections)f(b,q,l)
 assert(b.v.subarray(0,b.vi*5).every(Number.isFinite))
 faces.push(b.ii/3)
}
assert(faces[0]<faces[1]&&faces[1]<faces[2])
console.log({samples,garages:ids.length+1,canopies:canopies.length,faces})
