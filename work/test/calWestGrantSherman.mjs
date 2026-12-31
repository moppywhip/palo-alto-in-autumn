// Real approach on either side of El Camino, the closed pool and office,
// the open stair to the gallery and the ground-level return beneath it.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Batch} from '../src/mesh.js'
import {World} from '../src/world.js'
import {localSites} from '../src/localSites.js'
import {cal,local} from '../src/calBirchPlan.js'
import {stair,landing,entrance} from '../src/calWestGrantNorthPlan.js'
import {surface} from './surface.js'
import {survey} from './calWestGrantSurvey.js'
import {checkSiteFaces} from './planeFaces.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const world=new World(data),g=world.nav,f=cal(null)
const sites=[44717,67556,67554,44749,44743].map(id=>localSites[id])
const measurements=survey(data,world),{where,travel,both,parked,foot}=measurements
const cars=parked(sites,83)
const stop=(x,z,nav=g)=>{
 const p=f.sub(x,z)
 assert(nav.occupied(p.x,p.z,.209)||nav.inside(p.x,p.z),'Missing obstruction at '+where(p))
}
both([[-180.197,49.312],[-180.443,67.173],[-179.992,86.74],[-179.796,96.607],[-179.47,98.864],[-178.684,99.728],[-177.463,99.762],[-150.093,99.784]])
both([[-175.597,62.321],[-175.661,67.958],[-169.486,72.003],[-169.108,100.787]])
both([[-169.047,99.79],[-169.012,81.36],[-159.288,81.331],[-159.394,90.681]])
both([[-146.701,99.437],[-146.718,53.226]])
both([[-156.646,99.771],[-157.423,97.124],[-157.434,88.207],[-157.416,61.139]])
for(let x of [-159.706,-159.402,-159.071]){
 const climb=[[x,89.624],[x,91.053],[x,96.501],[-157.288,96.491],[-157.256,81.447],[-157.013,75.871],[-157.133,70.198],[-157.292,61.274]]
 const top=travel(climb)
 assert.equal(top.deck?.layer,1,'Step off onto the gallery at '+where(top))
 assert(Math.abs(g.floor(top)-landing)<.001)
 const ground=f.sub(-157.292,61.274)
 assert(Math.abs(g.floor(ground)-entrance)<.001)
 const back=travel(climb.slice().reverse(),top)
 assert(!back.deck&&Math.abs(g.floor(back)-entrance)<.002)
}
stop(-157.803,75.688,g.above(1))
stop(-158.294,74.87,g.above(1))
stop(-159.399,94.975)
stop(-158.896,63.527)
stop(-174.095,61.578)
stop(-156.383,73.045)
stop(-177.482,61.896)
// Both lanes from Jacaranda, the three from the southeast crossover,
// the Peral return and the inset frontage stay clear of trees and cars.
both([[-150.101,99.815],[-141.274,99.873],[-76.533,100.169],[-46.291,99.832]])
both([[-146.03,52.791],[-133.487,52.734],[-115.938,52.592],[-72.669,52.613]])
for(let [u,U,v]of [[-133.72,-133.61,52.724],[-116.96,-116.13,52.914],[-99.71,-99.97,72.379],[-84.15,-83.47,72.575],[-68.59,-68.36,72.767]]){
 both([[u,104.571],[u,98.951],[U,v]])
}
both([[-99.99,72.363],[-91.637,72.426],[-83.481,72.571],[-68.351,72.755],[-61.743,72.756]])
both([[-60.333,73.312],[-60.328,94.996],[-60.381,96.214],[-60.383,99.843]])
both([[-53.04,99.788],[-52.967,98.668],[-52.925,96.769]])
stop(-53.02,96.306)
stop(-91.74,84.74)
stop(-125.17,85.31)
for(let [u,v]of [[-140.279,96.64],[-105.124,74.97],[-123.47,96.86],[-77.82,96.96],[-62.73,97.14],[-110.29,96.28],[-93.46,76.09]])stop(u,v)
// A continuous walk from the Peral junction to Ash, two returns to
// the concrete service courts and both doors under the Jacaranda roof.
both([[-146.412,52.391],[-69.482,52.863],[-61.954,54.021],[-41.669,53.974],[-8.167,53.267]])
both([[-143.174,52.421],[-142.677,41.528]])
both([[-102.944,53.574],[-103.134,37.769]])
both([[-91.201,52.731],[-90.989,35.465]])
both([[-62.996,53.423],[-62.934,63.184]])
both([[-52.943,53.632],[-52.947,58.07]])
for(let [x,z]of [[-65.68,60.648],[-63.02,64.324],[-60.717,59.688],[-51.317,58.974],[-49.115,57.213],[-140.291,48.459],[-64.419,42.222],[-84.118,35.984]])stop(x,z)
// Both entrances on the hipped 410 building. Pairs of posts leave
// the centreline of the portico open. The public return passes the
// hydrant and stop on the west side of Ash.
both([[-46.381,100.152],[-26.329,100.237],[-10.531,100.489],[-8.259,99.173],[-8.134,95.338],[-7.897,74.707]])
both([[-40.24,100.353],[-40.201,91.864],[-39.198,89.726],[-39.022,85.136]])
both([[-22.995,100.154],[-23.066,96.867],[-23.834,92.479],[-26.137,90.386]])
for(let [u,v]of [[-7.052,97.204],[-7.004,89.146],[-35.831,87.689],[-26.572,92.271],[-24.13,89.817],[-32.351,98.297],[-23.13,80.917]])stop(u,v)
// The two lower doors and the gated recess are separate from the
// corner entry. Keep the signpost and the planting clear of the walk.
both([[-7.897,74.707],[-7.757,62.413],[-7.59,55.702],[-7.616,52.777]])
both([[-7.762,64.524],[-9.799,64.493]])
both([[-43.67,53.601],[-43.64,56.774]])
both([[-24.977,53.328],[-24.984,55.217]])
both([[-32.678,53.825],[-32.584,56.7],[-32.695,60.154]])
for(let [u,v]of [[-8.48,55.814],[-9.74,57.414],[-10.308,64.498],[-24.962,55.985],[-43.633,57.505],[-32.689,60.676],[-30.62,57.701]])stop(u,v)
function inspect(id,b,l){
 if(id===44743){
  for(let z=63.844;z<65.109;z+=.288)for(let u of [-8.992,-9.377,-9.863])foot(b,u,z)
  for(let z=55.558;z<60.512;z+=.419)foot(b,-32.727,z)
  for(let z=55.469;z<56.944;z+=.277)foot(b,-43.644,z)
  foot(b,-24.988,55.552)
  const q=f.sub(-10.284,66.498,-Math.PI/2)
  assert(Math.abs(surface(b,q,2.07,1.596)-.156)<.006,'2458 Ash entrance')
  assert(Math.abs(surface(b,q,4.619,4.538,.714)-.65)<.014,'Shuttered window')
  for(let [u,v]of [[-24.963,55.653],[-43.631,57.206]]){
   const d=surface(b,f.sub(u,v,Math.PI),.061,1.714)
   assert(Math.abs(d+.317)<.008,'Jacaranda door pane at '+[u,l,d])
  }
  return
 }
 if(id===44749){
  for(let z=85.491;z<99.209;z+=.615)foot(b,-40.098,z)
  for(let [u,v]of [[-26.137,90.386],[-25.537,90.991],[-23.834,92.479],[-22.986,98.145]])foot(b,u,v)
  const q=f.sub(-29.52,92.93,Math.atan2(-13.49,13.24))
  assert(Math.abs(surface(b,q,4.453,1.354)-.126)<.026,'410 door panels')
  assert(Math.abs(surface(b,q,1.908,.807,1.789)-1.749)<.011,'410 address')
  return
 }
 if(id===67554){
  for(let z=55.877;z<63.448;z+=.446)foot(b,-62.933,z)
  for(let z=55.545;z<58.123;z+=.381)foot(b,-52.943,z)
  for(let z=37.658;z<49.951;z+=.918){
   foot(b,-103.09,z)
   foot(b,-90.97,z)
  }
  const q=f.sub(-49.754,57.924,Math.PI+.007273)
  assert(Math.abs(surface(b,q,3.084,1.389)+.687)<.009,'421 lobby glass')
  return
 }
 if(id===67556){
  for(let x of [-145.917,-133.542,-116.834,-99.641,-83.89,-68.407]){
   for(let z=74.362;z<99.117;z+=3.557)foot(b,x,z)
  }
  const q=f.sub(-59.911,96.888,.007362)
  for(let z of [-.13,.392,.778,1.774]){
   const {x,z:v}=q.sub(6.92,z)
   foot(b,...local(x,v))
  }
  assert(Math.abs(surface(b,q,7.357,1.934)+.658)<.008,'Fortuna lobby glazing')
  return
 }
 if(id!==44717)return
 for(let v of [61.274,63.772,70.148,74.512,76.673,83.91,91.387,96.352]){
  foot(b,-157.156,v)
  foot(b,-157.111,v,landing)
 }
 for(let j=0;j<stair.count;j++){
  const v=stair.base+(stair.top-stair.base)*(j+.5)/stair.count
  foot(b,stair.x,v,entrance+(landing-entrance)*(j+1)/stair.count)
 }
 for(let v=71.432;v<99.213;v+=.779)foot(b,-169.045,v)
 const q=f.sub(-175.039,61.618),d=surface(b,q,-.391,1.662)
 assert(Math.abs(d)<.008,'Office door pane at '+[l,d])
}
const triangles=checkSiteFaces(sites,data,localSites,inspect)
// The far end by Peral lies outside the building cell. Its own draw
// should stay inside the advertised bounds at every level of detail.
const office=localSites[67556],row=data.b.find(r=>r[0]===67556)
for(let l=0;l<3;l++){
 function confined(draw,r,x,z,radius){
  const b=new Batch()
  draw(b,r,l)
  assert(b.vi>80)
  for(let i=0;i<b.vi;i++){
   const dx=b.v[i*5]-x,dz=b.v[i*5+2]-z
   assert(dx*dx+dz*dz<radius*radius,'Outside drawing radius at '+[l,x,z,i])
  }
 }
 const origin=f.sub(-53.042,83.751)
 confined(office.draw,row,origin.x,origin.z,19)
 let count=0
 office.extra({lotCars:[]},(x,z,draw,r,radius)=>{
  count++
  assert(radius<56)
  confined(draw,r,x,z,radius)
 })
 assert.equal(count,1)
 const small=localSites[67554],entry=f.sub(-58.623,64.19)
 confined(small.draw,data.b.find(r=>r[0]===67554),entry.x,entry.z,15.31)
 small.extra({lotCars:[]},(x,z,draw,r,radius)=>{
  count++
  assert(radius<48)
  confined(draw,r,x,z,radius)
 })
 assert.equal(count,3)
}
console.log(sites.length+' north Sherman sites, '+measurements.steps+' walking steps, '+cars.length+' parked cars, '+measurements.contacts+' ground contacts and '+triangles+' triangles')
