import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {Paths,scenicStops} from '../src/walk.js'
import {start,paly} from '../src/places.js'
import {schoolPoint,onCampus,mainDoor,hallDoor,doorsill} from '../src/schoolFrame.js'
const d=JSON.parse(readFileSync('geo/world.json'))
const w=new World(d,null),g=w.nav,guide=new Paths(g)
let samples=0
function test(u,v,clear=true,pad=.289){
 let [x,z]=schoolPoint(u,v)
 const occupied=g.occupied(x,z,pad)||g.inside(x,z)
 assert.equal(occupied,!clear,'clear path '+[u,v]+' -> '+[x,z]+' kind '+g.skin(x,z))
 samples++
 return g.floor({x,z})
}
function cross(u,v,x,z,d,up=false){
 let n=Math.ceil(Math.hypot(x-u,z-v)/.084),prev=0
 for(let j=0;j<=n;j++){
  let h=test(u+(x-u)*j/n,v+(z-v)*j/n,true,d)
  if(j&&up)assert(h>=prev-.004&&h<prev+.169,'stair from '+[u,v]+' to '+[x,z]+' '+[prev,h])
  prev=h
 }
 if(up)assert(Math.abs(prev-doorsill)<.011)
}
cross(3.16,29.71,2.069,17.01,.328)
cross(2.069,17.01,mainDoor,9.19,.334)
cross(mainDoor,9.19,mainDoor,-3.889,.355,true)
cross(3.942,-30.02,3.942,-18.877,.312,true)
cross(-61,-1.27,-39.15,hallDoor,.315)
cross(-39.15,hallDoor,-33.49,hallDoor,.304,true)
for(let p of [[-7,1.8],[0,8.51],[8,8.54],[3.707,25.86],[4.146,19.607],[5.73,0],[3.1,-10.7]])test(...p,false)
for(let [x,z] of scenicStops){
 assert(!g.occupied(x,z,.334,true)&&!g.inside(x,z),'blocked scenic stop '+[x,z])
}
const goal=onCampus(paly.x,paly.z)
assert(Math.hypot(goal[0]-3.16,goal[1]-28.64)<.1)
// The two arts buildings have different approaches and elevations.
cross(-98.662,-39.622,-98.662,-52.78,.311)
cross(-98.662,-52.78,-98.949,-52.78,.311)
cross(-60.127,-47.879,-50.84,-47.879,.313)
assert(Math.abs(test(-50.817,-47.879)-1.073)<.004)
test(-46.619,-47.815,false)
test(-106.024,-55.882,false)
test(-65.123,-71.473,false)
let tr=guide.build(start,paly,true)
assert(tr&&tr.total>2034&&tr.total<2486)
for(let s=110;s>0;s-=.082){
 let [x,z]=tr.point(tr.total-s)
 test(...onCampus(x,z),true,.255)
}
assert(w.towerLot.count>=150&&w.towerLot.spots>240)
console.log(samples,'points from Tower Drive and along three landings.',Math.round(tr.total),'m scenic walk.',w.towerLot)
