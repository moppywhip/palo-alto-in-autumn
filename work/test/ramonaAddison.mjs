// Walk Ramona and climb all eight sets of stairs on the west side
// between Addison and Lincoln. Run with node test/ramonaAddison.mjs.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {building} from '../src/block.js'
import {M} from '../src/palette.js'
import {ramonaAddisonRoofs} from '../src/ramonaAddisonRoofs.js'
import {ramonaAddisonHomes,ramonaAddisonGrade} from '../src/ramonaAddison.js'
import {checkMesh,checkPaving,follow} from './siteSurvey.js'

const data=JSON.parse(readFileSync('geo/world.json'))
const g=new World(data).nav
const homes=[
 [50564,8.579,.739,[[78.7,744.44],[73.875,744.479],[70.845,744.418]],[[54.24,743.432],[56.044,743.466]]],
 [50562,[7.891,8.118,8.23],.887,[[78.7,758.947],[73.621,758.669],[71.404,758.71],[71.238,759.647]],[[54.232,755.342],[59.683,755.149]]],
 [67373,[6.743,6.837,6.837],.656,[[78.7,773.519],[73.829,773.286],[69.171,773.189]],[[54.207,773.391],[56.124,773.401]]],
 [50537,8.078,.707,[[78.7,787.868],[73.142,787.796]],[[54.343,788.342],[59.961,788.311]]]
]
assert.equal(Object.keys(ramonaAddisonHomes).length,4)
assert.deepEqual(Object.keys(ramonaAddisonRoofs),Object.keys(ramonaAddisonHomes))

let planes=0,samples=0
for(const [id,peak,landing,front,back]of homes){
 const row=data.b.find(r=>r[0]===id)
 const [angle,outline,mesh,porch]=ramonaAddisonRoofs[id]
 assert.equal(row[11],null)
 assert.deepEqual(row[9],[angle])
 assert.deepEqual(row[4],outline)
 assert.deepEqual(row[10],mesh)
 checkMesh(id,building,row,[54,734,81,796],peak,21000,[])
 const [,,v,faces,profiles,perimeter]=mesh
 assert.equal(outline.length,2*profiles.length)
 assert(v.every(Number.isInteger)&&v.length%3===0)
 const count=new Map()
 function trace(loop){
  assert(loop.length>=3&&new Set(loop).size===loop.length)
  for(const [i,a]of loop.entries()){
   assert(a>=0&&a<v.length/3)
   const b=loop[(i+1)%loop.length]
   const key=Math.min(a,b)*1000+Math.max(a,b)
   count.set(key,1+(count.get(key)||0))
  }
 }
 trace(perimeter)
 for(const [dx,dz,...loops]of faces){
  const intercept=loops.flat().map(i=>v[3*i+2]-(dx*v[3*i]+dz*v[3*i+1])/1000)
  const error=(Math.max(...intercept)-Math.min(...intercept))/Math.hypot(1,dx/1000,dz/1000)
  assert(error<1.51,'non-planar roof '+id)
  loops.forEach(trace)
  planes++
 }
 for(const n of count.values())assert.equal(n,2,'open roof seam '+id)
 for(const route of [front,back]){
  const levels=follow(g,route,.339,.163)
  assert.equal(levels.at(-1),landing)
  assert(levels[0]<.16&&levels.every((h,j)=>j===0||h>=levels[j-1]-.01))
  assert(g.occupied(route===front?front.at(-1)[0]-.453:back.at(-1)[0]+.454,route.at(-1)[1]),'missing door wall '+id)
  samples+=levels.length
 }
 if(porch)assert(front.at(-1)[0]<outline[0]-porch[2]*.5,'door recess '+id)
}

const material=(id,checks)=>checkPaving(g,[[building,data.b.find(r=>r[0]===id)]],checks)
material(50564,[[76.766,744.399,M.CONCRETE],[72.536,744.381,M.CONCRETE],[71.232,744.445,M.CONCRETE],[54.426,743.439,M.GRAVEL],[55.486,743.5,M.PLANK]])
material(50562,[[76.165,758.828,M.CONCRETE],[72.648,758.683,M.CONCRETE],[71.32,759.109,M.CONCRETE],[59.548,755.141,M.PLANK],[55.408,755.177,M.GRAVEL]])
material(67373,[[74.04,773.34,M.CONCRETE],[70.912,773.248,M.BRICKWALK],[69.825,773.24,M.BRICKWALK],[55.623,773.391,M.PLANK]])
material(50537,[[76.037,787.837,M.BRICKWALK],[74.685,787.803,M.BRICKWALK],[73.53,787.853,M.BRICKWALK],[59.368,788.307,M.CONCRETE],
 [80.393,786.927,M.BRICKWALK],[80.371,789.419,M.BRICKWALK]])
for(const x of [78.307,78.744,79.12]){
 samples+=follow(g,[[x,735.031],[x,795.43]]).length
}
for(const z of [738.202,769.231,770.196,775.426,786.94,789.449]){
 assert(!g.acrossLanding(80.364,z,.496),'blocked curb entrance '+z)
}
for(const z of [786.94,789.449]){
 samples+=follow(g,[[78.619,z],[80.946,z]]).length
}
for(const z of [738,742,751,758,774,786,789,792]){
 assert.equal(ramonaAddisonGrade(53.98,z),null)
 assert.equal(ramonaAddisonGrade(78.744,z),null)
}
console.log('Ramona Street and Lane D West, 4 houses, '+planes+' roof planes, '+samples+' walk samples')
