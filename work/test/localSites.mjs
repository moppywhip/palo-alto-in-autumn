import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {checkSite,clearSurface} from './siteSurvey.js'
import {World} from '../src/world.js'
import {localGrade} from '../src/localSites.js'
const data=JSON.parse(readFileSync('geo/world.json'))
const world=new World(data,null),g=world.nav

// The garage is in the Bryant wing. There is a pedestrian gate on
// Channing. Approaching that gate from the road used to mean walking
// through a hedge instead of climbing the steps.
const cases=[
 [50601,[178.48,587.382,235.779,632.337],6.915,37317,['911','PALO ALTO','POST ACUTE']],
 [59634,[178.427,496.357,252.83,554.629],14.483,119571,['WOODMARK','325 CHANNING AVENUE','CAUTION   LOW CLEARANCE']]
]
for(const spec of cases)checkSite(data,...spec)
const clear=(x,z,r)=>clearSurface(g,x,z,r)
for(let x of [214.821,216.43]){
 let heights=new Set()
 for(let z=555.29;z>547.912;z-=.04){
  const h=clear(x,z)
  if(h>.19)heights.add(h)
 }
 assert.equal(heights.size,5)
 assert(Math.abs(clear(x,548.351)-.847)<.004)
 assert(g.occupied(x,547.339,.359))
}
assert(g.occupied(215.665,550.51,.29))
const ramp=g.aprons.find(k=>k[7]===59634)
assert(ramp&&Math.abs(ramp[0]-176.216)<.037&&Math.abs(ramp[1]-509.079)<.1&&ramp[4]>3.11)
for(let z of [507.1,509.08,511.112]){
 let last=0
 for(let x=175.9;x<183.539;x+=.093){
  const h=clear(x,z)
  assert(Math.abs(last-h)<.035,'driveway step '+[x,z,h,last])
  last=h
 }
}
assert(g.occupied(183.984,509.05,.29))
assert.equal(localGrade(235,555),null)
// Follow the splayed aggregate walk on both sides of the island.
for(let i=0;i<2;i++){
 const s=i?-1:1
 const p=[[179.793,600.962],[180.331,601.054+s*.631],[181.752,601.051+s*2.231],
  [183.612,601.042+s*2.529],[184.703,601.026+s*2.075],[185.391,601.003+s*1.019],[185.548,599.982]]
 for(let j=1;j<p.length;j++){
  for(let k=0;k<=25;k++){
   const [x,z]=p[j].map((u,d)=>p[j-1][d]+(u-p[j-1][d])*k/25)
   assert.equal(clear(x,z,.334),.157,'left the entry walk at '+[x,z])
  }
 }
}
assert(g.occupied(182.971,601.024,.324))
assert(g.occupied(186.445,600.168,.347))
console.log({addresses:cases.length,stairs:5,apron:2*ramp[4]})
