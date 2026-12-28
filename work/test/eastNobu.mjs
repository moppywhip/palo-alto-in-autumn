// The roller gate at the 164 party line, both hotel entrances, dining
// room glazing, planted screen, and transition to the 1922 arcade.
import assert from 'node:assert/strict'
import {Batch} from '../src/mesh.js'
import {building} from '../src/block.js'
import {rampX,rampZ,landing,rise,run,newTrees,hoops} from '../src/eastNobuSite.js'
import {nobuGuests} from '../src/eastNobuDining.js'
import {d,g,height,walk,buildingCheck,checkLabels,checkCuts,report} from './eastWalks.js'

buildingCheck(59267,13.63,13.76,[
 [-44.01,149.67,151.888],[-50.067,149.882,151.808]
])
buildingCheck(59268,25.13,25.34,[
 [-7.758,149.518,177.61],[-8.136,150.125,177.401],
 [-8.934,161.735,163.687],[-12.189,149.231,150.282],
 [-14.571,149.119,152.303],[-15.213,149.319,152.243],
 [-17.281,149.411,150.156],[-26.397,149.33,150.206],
 [-35.563,148.191,151.328]
])
buildingCheck(51647,6.648,6.947,[
 [-7.752,177.459,190.817],[-8.124,177.501,190.29],[-9.983,187.615,189.105]
])
checkLabels(['NOBU','180','164'])
checkCuts(59268,1)
for(let x of newTrees)assert(d.t.some(([u,v])=>Math.abs(u-x)<.147&&v>148&&v<149.34))
for(let x of hoops)assert(g.occupied(x,148.476,.051))
for(let [id,glass]of [[59267,8],[59268,32],[51647,4]]){
 const row=d.b.find(r=>r[0]===id)
 for(let level of [0,1,2]){
  const b=new Batch()
  building(b,row,level)
  let count=0
  for(let i=0;i<b.vi;i++){
   let m=b.n[4*i+3]
   assert(m<50||m>57,'shared storefront image at '+id)
   if(m===78)count++
  }
  assert(count>=glass,'glazing missing at '+[id,level,count])
 }
}
for(let i=0;i<=20;i++){
 const y=landing-rise+i*rise/20
 for(let s of [-.68,0,.68])assert(Math.abs(height(rampX+s,rampZ+i*run/20)-y)<.003,'ramp height at '+[s,i])
}
const here=[]
nobuGuests(({x,z,y})=>{
 assert(g.inside(x,z),'dining room seat on street')
 assert(y>=.219&&y<=.367)
 for(let [u,v]of here)assert(Math.hypot(x-u,z-v)>.578)
 here.push([x,z])
})
assert.equal(here.length,12)
for(let z of [149.388,149.533])walk([[-54.164,z],[-7.791,z],[-7.791,194.342]])
walk([[-8.137,194.612],[-8.137,150.125],[-12.396,150.125]])
for(let x of [-43.995,-50.431,-35.723])walk([[x,149.533],[x,151.263]])
for(let x of [rampX-.609,rampX,rampX+.617])walk([[x,149.477],[x,152.274]])
for(let [z,x]of [[162.795,-9.04],[188.191,-10.027],[181.443,-8.73]])walk([[-7.397,z],[x,z]])
for(let [x,z]of [[-35.759,151.812],[rampX,152.737],[-9.514,162.624],[-9.161,180.717],[-10.523,188.312]])assert(g.occupied(x,z,.113)||g.inside(x,z))
report()
