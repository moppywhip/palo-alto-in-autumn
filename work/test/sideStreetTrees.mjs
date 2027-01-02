// Keep measured specimens attached to the final wells. The school and
// residential surveys can relocate a curb point or replace a mature tree.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {prepareSites,prepareWorld} from '../src/world.js'
import {firstMeasured,avenueRecords,registerSideStreets,alongProfile,trunkFootprint,trunkProfile} from '../src/avenueSurvey.js'
import {sideStreetRecords} from '../geo/sideStreetCrowns.js'
import {calAveRecords} from '../geo/calAveCrowns.js'
import {identity,materials} from '../src/botany.js'
import {sprout,plantedModel} from '../src/forest.js'
import {M} from '../src/palette.js'

const fresh=()=>JSON.parse(readFileSync('geo/world.json'))
const sites=fresh(),world=fresh()
prepareSites(sites)
prepareWorld(world)
const start=firstMeasured+avenueRecords.length
const all=world.t.filter(t=>t[10]>=start)
const streets=sideStreetRecords.concat(calAveRecords)
assert.equal(sideStreetRecords.length,81)
assert.equal(calAveRecords.length,93)
// On College the old scan still contains a pair of carob crowns where
// a sapling now stands. Neither the trunk fitter nor the point survey
// should repopulate the well from the earlier canopy.
const sapling=world.t.find(t=>t[0]===-455.159&&t[1]===2315.053)
assert.ok(sapling&&sapling[3]<4&&sapling[4]<1.2&&sapling[5]<.12)
assert.ok(!world.t.some(([x,z])=>x> -462&&x< -454&&z>2314&&z<2316&&x!==sapling[0]))
assert.equal(all.length,streets.length)
// A wide crown should not widen the obstacle on the sidewalk. Check
// the swept wood and a walker's narrower stance near the roots against
// the same disc used by free movement and automatic steering.
for(let id=firstMeasured;id<start+all.length;id++){
 const {x,z,line}=trunkProfile(id)
 const [X,Z,R]=trunkFootprint(id)
 for(let k=0;k<=87;k++){
  const y=k*.02,[u,v,r]=alongProfile(line,y)
  const girth=.174+.112*Math.min(1,Math.max(0,(y-.22)/.54))
  assert(Math.hypot(x+u-X,z+v-Z)+r+girth<=R+.286001,'Trunk at '+[id,y])
 }
}

const baseline=JSON.stringify(all)
registerSideStreets(world)
assert.equal(JSON.stringify(all),baseline)
const wells=new Map(sites.t.map(t=>[t.slice(0,2).join(),t]))
const colors=new Set(),kinds=new Set(),keys=new Set()
let count=0,foliage=0,outer=0,lower=0
for(const t of all){
 const [x,z,k,h,w,d,site,well,,species,id]=t
 const anchor=wells.get([x,z].join())
 const kind=identity(t)
 assert(!keys.has(id))
 keys.add(id)
 assert.deepEqual([k,d,site,well,species], [anchor[2],anchor[5],anchor[6],anchor[7],anchor[9]??null])
 assert.equal(identity(anchor),kind)
 assert(![4,7,12].includes(kind))
 kinds.add(kind)
 const rec=streets[id-start], [leaf,bark]=materials(kind)
 assert.deepEqual(rec.slice(0,2),[x,z])
 assert(Math.abs(rec[4]*.01-d)<.0051)
 assert(rec[5]>=290&&rec[5]<h*60)
 const row=plantedModel(t,.119)
 assert.deepEqual(row.slice(0,5),[x,z,kind,id,0])
 assert.equal(row[12],1)
 colors.add(row[7])
 assert(row.every(Number.isFinite))
 for(let lod=0;lod<3;lod++){
  const b=sprout(kind,id,lod)
  assert(b.v.subarray(0,b.vi*5).every(Number.isFinite))
  assert(b.i.subarray(0,b.ii).every(n=>n<b.vi))
  assert.equal(b.n[3],bark)
  let n=0
  for(let i=0;i<b.vi;i++){
   const mat=b.n[4*i+3]
   if(mat===leaf)n++
   if(mat===M.PLANE&&kind===0)assert(b.v[5*i+3]>=24)
  }
  assert.equal(n,rec[8].length*[2,4,9][lod]*4)
  if(lod===2){
   assert.equal(b.terminals.length,rec[8].length*7)
   assert(b.terminals.every(Number.isFinite))
  }
 }
 for(const [a,y,c,s] of rec[8]){
  assert(y>311&&y<h*100+52&&s>=31&&s<197)
  assert(Math.hypot(a,c)+s<w*141)
  count++
  foliage+=s*s
  if(y<600)lower++
  if(Math.hypot(a,c)>450)outer++
 }
}
assert.equal(Math.max(...keys),start+all.length-1)
assert(kinds.size>=11&&colors.size>=45)
assert(count>12000&&lower>2000&&outer>1200&&foliage>1.e8)
console.log(all.length,'individual street trees in',kinds.size,'habits,',count,'shoot groups,',lower,'below 6 m and',outer,'beyond 4.5 m')
