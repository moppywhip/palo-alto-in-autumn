// c++ -O3 -std=c++20 test/streetSearch.cpp -o build/checkStreet
// node test/streetSearch.js build/checkStreet
import '../mac/useCampus.mjs'
import {execFileSync} from 'node:child_process'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {targetsFor} from '../src/directory.js'
import {World} from '../src/world.js'
import {Paths} from '../src/walk.js'
import {streets} from '../mac/streets.mjs'
import {calUnderPaths,street,passage} from '../src/calUnderPlan.js'
import {odoriPoint} from '../src/calOxfordOdoriPlan.js'
import {trackX} from '../src/track.js'
import {withinMap} from '../src/grounding.js'

const cpu=process.argv[2]||'build/checkStreet'
const world=new World(JSON.parse(readFileSync('geo/world.json')),null)
const targets=targetsFor(world.data)
const plan=new Paths(world.nav)
const graph=streets(plan),base=plan.layout.count
const words=a=>Buffer.from(Int32Array.from(a).buffer)
const b=[words([graph.length]),graph]
let cells=0,trips=0,lower=0
function check(id,goal){
 const ids=plan.streetNodes(id,goal)
 assert(ids?.length,'missing path '+[id,goal])
 b.push(words([ids.length,...ids]))
 cells+=ids.length
 trips++
 for(let i of ids)if(i>=base)lower++
 return ids
}
const starts=['theatre','village','gates','paly','whole','lincoln','station','tunnel','alma'].map(name=>{
 const t=targets.find(v=>v.id===name)
 return [t.x,t.z]
})
if(globalThis.stanfordDistrict)starts.push([-475.908,-491.947],[-1059.86,-324.282])
const at=starts.map(t=>plan.anchor(t))
for(let i=0;i<at.length;i++)assert(at[i]!==null,'missing anchor '+starts[i])
for(let i=0;i<at.length;i++){
 for(let j=0;j<at.length;j++)if(i!==j)check(at[i],at[j])
}
assert(lower>500,'missing underpass cases')
if(world.data.oldPaloAlto){
 // Check each crossing in both directions and require the lower deck
 // below the two tracks, not a diversion to the crossing a block away.
 function crossing(from,to,name,limit,ramp=false){
  const a=plan.anchor(from),b=plan.anchor(to)
  assert(a!==null&&b!==null,name+' landings must be reachable')
  for(const [u,v,start,end] of [[a,b,from,to],[b,a,to,from]]){
   const ids=check(u,v)
   const lower=ids.filter(k=>k>=base).map(k=>plan.point(k))
   for(const d of [-1,1])assert(lower.some(([x,z])=>
    Math.abs(x-trackX(z,d,true))<=.5&&(name===street?z>2480&&z<2500:z>2628&&z<2638)
   ),name+' must pass under both tracks')
   // A legal cell path can still fail if line simplification cuts a
   // corner in the chicanes, climbs onto the roof or skips the steps.
   const p={x:start[0],z:start[1],cut:null},goal={x:end[0],z:end[1]}
   const trail=plan.build(p,goal)
   assert(trail&&trail.total<limit,name+' took a detour')
   let y=world.nav.floor(p),under=false
   for(let i=0;!trail.finished&&i<limit*6;i++){
    trail.advance(world.nav,p,.218)
    assert(withinMap(p.x,p.z,world.data),name+' left the map')
    const next=world.nav.floor(p)
    if(ramp)assert(Math.abs(next-y)<.05,'Expected the level approach to the station ramp')
    if(p.cut?.street===name&&next< -2.6&&p.x> -196&&p.x< -192)under=true
    y=next
   }
   assert(under&&trail.finished&&!p.cut,name+' physically cross on foot')
  }
 }
 const main=calUnderPaths.filter(p=>p.name===street)
 crossing(main[0].points[0],main.at(-1).points.at(-1),street,240)
 const atSight=id=>{
  const {x,z}=targets.find(t=>t.id==='walk:'+id)
  return [x,z]
 }
 crossing(atSight('bryant2257'),atSight('cal-ave'),street,1080)
 crossing([-200.31,2690],[-187.74,2690],passage,220)
 crossing([-200.315,2564.56],[-187.635,2564.5],passage,195,true)
 // Exercise the two narrow map extensions with real sidewalk positions.
 // A synthetic grid cannot catch a planter or a garage closing the walk.
 const streets=[
  ['Oxford Avenue',[-708.63,2225.30],[-449.65,2202.30],287],
  ['Oxford to College',[-687.71,2223.44],[-677.80,2335.00],261],
  ['College to Sherman',[-717.64,2338.54],[-703.57,2621.40],439],
  ['Sherman to Grant',[-701.58,2621.22],[-683.21,2714.97],243],
  ['Grant to Sheridan',[-714.09,2717.71],[-687.96,2819.80],222],
  ['Sheridan Avenue',[-696.92,2820.59],[-388.14,2793.17],343],
  ['Oxford to Sheridan',[-449.65,2202.30],[-408.06,2794.94],821]
 ]
 if(world.data.collegeTerrace)streets.push(
  ['Dartmouth park link',atSight('werry'),atSight('weisshaar'),362],
  ['Werry to California',atSight('werry'),atSight('cal-ave'),1650,1],
  ['Weisshaar to station',atSight('weisshaar'),atSight('cal-station'),1690,0])
 if(world.data.seneca)streets.push(
  ['Lytton and Seneca',[1203.83,-106.361],[1204.397,295.175],437],
  ['Palo Alto Avenue',[1251.517,-129.518],[1204.397,295.175],562],
  ['Forest to Seneca',[867.13,291.043],[1204.397,295.175],390],
  ['University to Seneca',[834.02,8.908],[1204.397,295.175],702],
  ['Seneca',[1204.346,13.73],[1204.271,375.04],412],
  ['Boyce',[1044,430.664],[1204.397,295.175],387],
  ['Middlefield to Guinda',[843.731,246.531],[1033.44,231],284],
  ['Theatre to Seneca',[36.22,-10.21],[1204.397,295.175],1983],
  ['Channing to Seneca',[843.83,574.236],[1204.397,295.175],759])
 for(const [name,from,to,limit,finishSkin=2] of streets){
  for(const [start,end] of [[from,to],[to,from]]){
   const [x,z]=start
   assert.equal(world.nav.skin(x,z),start===from?2:finishSkin,name+' surface at '+start)
   assert(!world.nav.occupied(x,z,.4),name+' obstructed start at '+start)
   const a=plan.anchor(start),b=plan.anchor(end)
   assert(a!==null&&b!==null,name+' street grid')
   check(a,b)
   const p={x,z,cut:null},goal={x:end[0],z:end[1]}
   const trail=plan.build(p,goal)
   assert(trail&&trail.total<limit,name+' took a detour')
   let onRow=0
   for(let i=0;!trail.finished&&i<limit*6;i++){
    trail.advance(world.nav,p,.218)
    if(name==='Oxford to College'){
     const [s,d]=odoriPoint(p.x,p.z)
     if(s>.25&&s<31.25){
      assert(d<-.24&&d>-2.38&&world.nav.floor(p)>.125,'Left the Odori sidewalk at '+[s,d])
      onRow++
     }
    }
    assert(withinMap(p.x,p.z,world.data),name+' left the map')
   }
   if(name==='Oxford to College')assert(onRow>=140,'Missed the shopfronts')
   assert(trail.finished&&Math.hypot(p.x-goal.x,p.z-goal.z)<.06,name+' short of destination')
  }
 }
}
execFileSync(cpu,[],{input:Buffer.concat(b)})
console.log('Matching native and JavaScript routes',{trips,cells,lower})
