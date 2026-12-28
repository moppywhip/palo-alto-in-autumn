import assert from 'node:assert/strict'
import {walk,report,w,height,g} from './eastWalks.js'
import {checkExits} from './eastInteriors.js'
import {checkCell} from '../src/verify.js'
import {Batch} from '../src/mesh.js'
import {M} from '../src/palette.js'
import {roomAt,rooms} from '../src/rooms.js'
import {tower} from '../src/towerBuilding.js'
import {doorsill,schoolPoint,onCampus,mainDoor} from '../src/schoolFrame.js'
import {perimeter} from '../src/wallTrees.js'
import {studyGuests,centerName,studyX,towerZones,quadGate,libraryGate,frontGate,entryWidth,exitWidth,libraryWidth} from '../src/towerStudyPlan.js'
const {hypot,abs}=Math,near=perimeter(w.data)
const p=([a,b])=>schoolPoint(a,b),id=rooms.findIndex(r=>r.name===centerName)
const crown=w.data.t.find(t=>hypot(t[0]+459.18451,t[1]-933.057)<.016)
assert.equal(crown,undefined)
const garden=w.data.t.filter(t=>{
 const [a,b]=onCampus(...t)
 return a< -19&&a> -24&&b>15&&b<19
})
assert(garden.length>=1)
for(let t of garden)assert(near(t).some(o=>o.id===59414&&o.d>1.5))
const entry=[[mainDoor,2.528],[mainDoor,-5.554]]
const hall=[...entry,[studyX,-5.554],[studyX,-2.346]]
const left=[...hall,[studyX-3.51,-2.346],[studyX-3.51,2.219],[studyX-2.033,3.169],[studyX-1.717,5.538]]
const right=[...hall,[studyX+3.465,-2.346],[studyX+3.465,2.084],[studyX+2.053,4.035],[studyX+2.132,13.132],[studyX+.768,15.332],[studyX+.728,18.297]]
const through=[...entry,[2.014,-5.554],[2.014,-14.797],[2.468,-17.068],[2.479,-19.694]]
let lamps=0
for(let zone of towerZones)for(let [x,y,z]of zone.lights){
 assert(y>1&&y<zone.ceiling&&roomAt(x,z)===id)
 lamps++
}
const routes=checkExits({name:centerName,y:doorsill,lights:[]},[entry,hall,left,right].map(line=>line.map(p)),12700)
walk(through.map(p))
walk([[2.479,-19.694],[2.479,-25.24]].map(p),.162,false)
let people=0
studyGuests((q,act,k)=>{
 const guest=w.life.crowd.patrons.find(a=>a.k===k&&hypot(a.x-q.x,a.z-q.z)<.004)
 assert(guest&&abs(guest.y-q.y)<.004)
 assert(g.inside(q.x,q.z)||g.occupied(q.x,q.z,.142))
 assert.equal(roomAt(q.x,q.z),id)
 assert.equal(height(q.x,q.z),doorsill)
 people++
})
const hinges=[quadGate().sub(-exitWidth/2,0)]
for(let s of [-1,1])hinges.push(frontGate().sub(s*entryWidth/2,0),libraryGate().sub(s*libraryWidth/2,0))
let triangles=[]
for(let i=0;i<3;i++){
 const b=new Batch(),motion=hinges.map(()=>0)
 tower(b,i)
 checkCell({x:-444,z:955,extra:0,k:'Tower'},b)
 triangles.push(b.ii/3)
 let top=0,lit=0
 for(let j=0;j<b.vi;j++){
  const [x,y,z,u,v]=b.v.subarray(j*5,j*5+5),m=b.n[4*j+3]
  if(abs(u)>2048&&v>2048){
   const n=hinges.findIndex(q=>hypot(q.x-abs(u)+4096,q.z-v+4096)<.001)
   assert(n>=0)
   motion[n]++
  }
  if(m===M.GLOW)lit++
  if(m===78){
   const [a,r]=onCampus(x,z)
   if(abs(a-studyX)<1.668&&abs(r-19.12)<.021)top=Math.max(top,y)
  }
 }
 assert(motion.every(n=>n>76)&&top>8.81)
 if(i)assert(lit>2000)
}
console.log({routes,triangles,people,lamps})
report()
