// The Sherman arcade, the walk down Ash and the two Grant entrances.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {localSites} from '../src/localSites.js'
import {cal,local} from '../src/calBirchPlan.js'
import {surface} from './surface.js'
import {checkSiteFaces} from './planeFaces.js'
const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const world=new World(data),g=world.nav,f=cal(null)
const ids=[59745,59746,59747,66074,43221],sites=ids.map(id=>localSites[id])
let steps=0
const where=({x,z})=>local(x,z).map(t=>+t.toFixed(3))
function travel(points,start){
 const q=f.sub(...points[0]),p=start||{x:q.x,z:q.z}
 if(!start)g.stream.spawn(p,false)
 for(let [u,v]of points.slice(1)){
  const {x,z}=p,end=f.sub(u,v),n=Math.ceil(Math.hypot(end.x-x,end.z-z)/.061)
  const du=(end.x-x)/n,dv=(end.z-z)/n
  for(let j=1;j<=n;j++){
   const y=g.floor(p)
   g.move(p,du,dv)
   const h=g.floor(p)
   assert(Math.hypot(p.x-x-j*du,p.z-z-j*dv)<.021,'Blocked at '+where(p)+' toward '+[u,v])
   assert(Math.abs(y-h)<.178,'Step at '+[where(p),y,h])
   steps++
  }
 }
 return p
}
function both(points){
 for(let path of [points,points.slice().reverse()])assert(!travel(path).deck)
}
const routes=[
 [[-9.341,193.259],[-19.367,193.26]],
 [[4.693,185.463],[4.834,191.491],[5.791,193.622],[10.878,193.853]],
 // Through route, plus both directions along each half of the sidewalk.
 [[-59.138,114.716],[-7.913,114.727],[-6.057,116.324],[-5.831,155.644],[-5.741,169.092],[-6.592,190.823],[-7.154,193.205],[-9.227,194.03],[-19.98,194.139]],
 [[-57.34,114.256],[-7.804,114.46]],
 [[-5.566,117.821],[-5.743,144.058],[-5.685,172.537],[-5.726,189.47]],
 [[-6.467,117.541],[-6.64,142.573],[-6.884,153.651],[-6.232,161.115],[-5.663,165.162],[-6.376,176.136],[-6.741,191.354]],
 [[-19.781,193.52],[-7.445,193.576]],
 // Use all five arches and take the covered passage to its ends.
 [[-28.561,114.481],[-28.555,117.023],[-18.724,117.042],[-18.716,114.563]],
 [[-26.088,114.365],[-26.088,117.057],[-21.156,117.017],[-21.156,114.283]],
 [[-23.622,114.717],[-23.622,117.183],[-18.781,117.178]],
 [[-29.697,117.069],[-17.565,117.03]],
 // Door walks. The loading pole, planters and hydrant leave a clear lane.
 [[-15.891,114.013],[-15.879,115.489]],
 [[-5.392,120.853],[-7.094,120.714]],
 [[-5.582,127.392],[-7.112,127.31]],
 [[-5.344,131.893],[-7.088,131.827]],
 [[-5.483,138.73],[-7.125,138.738]],
 [[-3.459,175.503],[-15.885,175.52]],
 // Split flights have separate lanes, with a real landing and a broad
 // right angle under the canopy. Neither planter is a walking shortcut.
 [[-6.052,181.331],[-13.169,181.319],[-13.246,187.914],[-15.791,187.924],[-15.843,194.365]],
 [[-5.93,183.915],[-13.192,183.933],[-13.229,187.82],[-18.568,187.826],[-18.554,194.432]],
 [[-6.561,181.014],[-13.885,181.037],[-13.961,184.174],[-6.435,184.123]],
 [[-15.507,194.107],[-15.53,187.625],[-18.806,187.638],[-18.779,194.174]]
]
for(let line of routes)both(line)
let edges=0
function checkGrade(a,b){
 const p={x:a.x,z:a.z},P={x:b.x,z:b.z}
 if(Math.abs(g.floor(p)-g.floor(P))<.178)return
 assert(g.inside(a.x,a.z)||g.inside(b.x,b.z)||g.occupied(a.x,a.z,.245)||g.occupied(b.x,b.z,.245),'Open drop at '+where(p))
 edges++
}
for(let u=-20.581;u< -7;u+=.099)for(let v=179.22;v<193.3;v+=.099){
 const a=f.sub(u,v)
 checkGrade(a,f.sub(u+.1,v))
 checkGrade(a,f.sub(u,v+.1))
}
assert(edges>345)
// Probe the actual contact height on every step of both approaches,
// with a sample in each lane. Check each face of the planted divider.
let treads=0
for(const [u,v,yaw,d]of [[-11.537,182.608,-Math.PI/2,3.839],[-17.198,188.88,0,3.624]]){
 const q=f.sub(u,v,yaw)
 for(let j=0;j<12;j++){
  const z=d*(j+.5)/12
  const y=2.016-(2.016-.145)*j/12
  for(let x of [-1.297,1.297]){
   const p=q.sub(x,z)
   assert(Math.abs(g.floor(p)-y)<.002,'Stair height at '+where(p))
   treads++
  }
  const h=q.sub(0,z)
  assert(g.inside(h.x,h.z)||g.occupied(h.x,h.z,.245),'Open planter at '+where(h))
 }
}
// No missing ground where the Grant curb sweeps around the southwest.
for(let [u,v] of [[-7.075,144.157],[-7.172,193.191],[-8.032,193.46],[-15.774,193.519],[-18.222,193.56]]){
 const p=f.sub(u,v)
 assert(g.floor(p)>.135,'Bare corner at '+where(p))
}

function inspect(id,b,l){
 function exposed(q,x,y,target){
  const d=surface(b,q,x,y,.59)
  assert(Math.abs(d-target)<.006,'Obstruction at '+[id,l,x,y,d])
 }
 if(id===59747){
  const q=f.sub(-23.622,116.011,Math.PI)
  exposed(q,.266,1.721,-1.581)
  for(let x of [-4.932,4.932])exposed(q,x,1.455,-1.589)
 }
 if(id===43221){
  // Look through the drive and the Ash entrance from the upper landing.
  exposed(f.sub(-14.658,183.123,-Math.PI/2),.318,3.241,.059)
  exposed(f.sub(-17.273,186.871),-.327,3.166,.059)
  const q=f.sub(-14.991,175.454,-Math.PI/2)
  assert(surface(b,q,.274,1.499,.758)<-1.66)
 }
}
const triangles=checkSiteFaces(sites,data,localSites,inspect)
console.log({sites:ids.length,routes:routes.length,steps,edges,treads,triangles})
