import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {entry,finishes} from '../src/houseform.js'
import {setPrinter} from '../src/atlas.js'
setPrinter(()=>[0,0,1,1])
import {house} from '../src/house.js'
import {edge,Frame} from '../src/mesh.js'
import {websterHomes} from '../src/websterHomes.js'
import {surveyHomes} from '../src/homeSurvey.js'
import {lincolnHomes} from '../src/lincoln.js'
import {eastHomes} from '../src/eastHomes.js'
import {ramonaCornerHomes} from '../src/ramonaCorner.js'
import {ramonaAddisonHomes} from '../src/ramonaAddison.js'
import {eastAvenue} from '../src/eastAvenue.js'
import {waverleyHouses} from '../src/waverley.js'
import {localSites} from '../src/localSites.js'
import {lanes} from '../src/lanes.js'
import {hawthorneFronts} from '../src/hawthorneCourt.js'
import {commerce} from '../src/commerce.js'
import {westShops} from '../src/westShops.js'
const d=JSON.parse(readFileSync('geo/world.json'))
const gardens=new Set(d.b.filter(r=>[0,1,5].includes(r[1])&&r[11]?.[3]).map(r=>r[0]))
const w=new World(d,null)
let custom=0
// The facades and entry walks of surveyed properties replace the generic
// garden plan. Account for every removal and keep testing every remaining path.
for(let r of d.b)if(gardens.has(r[0])&&d.localSites.includes(r[0])){
 assert(!r[11]?.[3],'Generated path remains at surveyed property '+r[0])
}
for(let r of d.b)if(gardens.has(r[0])&&!r[11]?.[3]){
 const id=r[0]
 const site=localSites[id]
 const measured=site&&d.localSites.includes(id)&&site.prepare&&site.draw&&site.walls
 assert(measured||surveyHomes.has(id)||hawthorneFronts[id]||websterHomes[id]||lincolnHomes[id]||ramonaAddisonHomes[id]||ramonaCornerHomes[id]||eastHomes[id]||eastAvenue[id]||waverleyHouses.has(id)||lanes[id]||westShops[id]||commerce[id],
  'Garden removed without a site model at '+id)
 custom++
}
const scene=w.nav
let houses=0,meters=0,paths=0,inside=0,unwalkable=0,plants=0,ids=[]
for(let row of d.b){
 if(![0,1,5].includes(row[1]))continue
 houses++
 const b=w.batch
 b.vi=b.ii=0
 house(b,row,2)
 assert(b.v.subarray(0,b.vi*5).every(Number.isFinite))
 assert(b.i.subarray(0,b.ii).every(i=>i<b.vi))
 if(!row[11]?.[3])continue
 let plan=entry(null,row,finishes(row))
 const {dx,f,d,depth,front,top}=plan
 let [part,pts]=row[11][3]
 assert(Math.abs(dx-pts[0])<.012)
 let bad=false
 for(let i=0;i<pts.length-2;i+=2){
  let x=pts[i],z=pts[i+1],u=pts[i+2],v=pts[i+3],n=Math.ceil(Math.hypot(u-x,v-z)*4)
  for(let j=1;j<=n;j++){
   let t=j/n,X=x*(1-t)+u*t,Z=z*(1-t)+v*t
   if(Z<d+.484)continue
   let [a,,b]=f.p(X,0,Z)
   if(scene.occupied(a,b,.286)||scene.inside(a,b)){bad=true;inside++}
   meters++
  }
 }
 if(bad){unwalkable++;ids.push(row[0])}
 paths++
 plants+=row[11][4].length
}
console.log({houses,paths,custom,plants,garaged:w.garaged,samples:meters,obstacles:inside,unwalkable},ids.slice(0,24))
assert.equal(paths+custom,gardens.size)
assert(gardens.size>1600)
assert(w.garaged>150)
assert.equal(unwalkable,0)
