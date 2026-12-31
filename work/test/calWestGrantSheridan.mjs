// Full-scale pedestrian routes through both sides of the Sheridan
// entrance, the pair of parking gates, and the cross-block sidewalk.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {bounds,inside} from '../src/mesh.js'
import {World} from '../src/world.js'
import {localSites} from '../src/localSites.js'
import {cal} from '../src/calBirchPlan.js'
import {surface} from './surface.js'
import {survey} from './calWestGrantSurvey.js'
import {checkSiteFaces} from './planeFaces.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const world=new World(data),g=world.nav,f=cal(null)
const sites=[43212].map(id=>localSites[id])
const measurements=survey(data,world),{where,both,parked,foot}=measurements
const cars=parked(sites,7)
both([[-124.287,299.268],[-76.598,299.273],[-40.291,299.303],[-17.616,299.372]])
const stop=(x,z)=>{
 const p=f.sub(x,z)
 assert(g.occupied(p.x,p.z,.223)||g.inside(p.x,p.z),'Missing obstruction at '+where(p))
}
const door=f.sub(-70.685,291.415)
for(let s of [-1,1]){
 const x=-70.685+s*4.887
 both([[x,299.211],[x,294.386],[-70.827,294.352],[-70.826,291.886]])
 for(let j=0;j<4;j++){
  const p=f.sub(x,297.211-(j+.5)*.375)
  assert(Math.abs(g.floor(p)-(.149+.575*(j+1)/4))<.001,'First flight '+where(p))
 }
 for(let j=0;j<6;j++){
  const p=f.sub(-70.685+s*(3.667-(j+.5)*2.043/6),294.116)
  assert(Math.abs(g.floor(p)-(.724+.865*(j+1)/6))<.001,'Upper flight '+where(p))
 }
 stop(-70.685+s*.847,291.429)
}
const drives=[[-108.453,293.84],[-32.223,294.55]]
for(let [x,z]of drives){
 stop(x,z)
 for(let dx of [-1.641,0,1.572]){
  both([[x+dx,301.783],[x+dx,299.273],[x+dx,z+.481]])
  let prev=2
  for(let v=298.39;v>284.33;v-=.047){
   const p=f.sub(x+dx,v),y=g.floor(p)
   assert(y-prev<.0001&&y>prev-.011||prev===2,'Drive grade at '+where(p))
   prev=y
  }
  assert(prev< -1.325)
 }
}
const terrain=data.s.map(([,p,...voids])=>({p,voids,b:bounds(p)}))
 .filter(({b:[x,z,X,Z]})=>x< -563&&X> -705&&Z>2754&&z<2833)
function inspect(id,b,l){
 if(id!==43212)return
 for(let dx of [-.483,.539]){
  const d=surface(b,door,dx,3.104)
  assert(Math.abs(d)<.008,'Lobby pane covered at '+[l,dx,d])
 }
 for(let s of [-1,1]){
  for(let j=0;j<4;j++)foot(b,-70.685+s*4.887,297.211-(j+.5)*.375)
  for(let j=0;j<6;j++)foot(b,-70.685+s*(3.667-(j+.5)*2.043/6),294.116)
  foot(b,-70.685+s*4.887,294.431)
 }
 foot(b,-70.884,291.989)
 for(let [x,z]of drives)for(let dx of [-1.812,.118,1.592]){
  for(let v=284.546;v<298.422;v+=.477){
   if(Math.abs(v-z)>.166)foot(b,x+dx,v)
   const q=f.sub(x+dx,v)
   if(l||g.floor(q)>.102)continue
   for(let {p,voids}of terrain){
    if(inside(q.x,q.z,p))assert(voids.some(h=>inside(q.x,q.z,h)),'Terrain over descending drive '+where(q))
   }
  }
 }
}
const triangles=checkSiteFaces(sites,data,localSites,inspect)
console.log(sites.length+' Sheridan and Sherman sites, '+measurements.steps+' walking steps, '+cars.length+' parked cars, '+measurements.contacts+' ground contacts and '+triangles+' triangles')
