// The two public paths through Sarah Wallis and both ends of the raised court.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {nearBench,seatApproach} from '../src/benches.js'
import {localSites} from '../src/localSites.js'
import {cal,local} from '../src/calBirchPlan.js'
import {surface} from './surface.js'
import {checkSiteFaces} from './planeFaces.js'
const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const world=new World(data),g=world.nav,f=cal(null)
const ids=[43234,43236,43240,43241],sites=ids.map(id=>localSites[id])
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
 // Street walks and cross-block passage.
 [[6.186,115.167],[97.288,115.276],[102.585,115.953],[104.493,116.195]],
 [[105.643,115.368],[105.325,190.539]],
 // At Ash the stop sits roughly a metre in from the flared curb.
 [[4.826,116.567],[5.474,117.643],[5.475,118.783],[4.829,119.998],[4.851,192.659]],
 [[6.533,194.486],[103.997,194.659]],
 [[4.813,151.651],[105.301,151.651]],
 [[5.171,115.347],[43.892,115.455],[44.113,117.548]],
 [[91.916,112.252],[91.926,118.543]],
 [[72.218,112.164],[72.219,117.507]],
 [[75.374,196.763],[75.374,190.467]],
 // Steps between Grant and Birch, private garden edges left intact.
 [[63.336,194.732],[63.376,189.649],[65.268,188.433],[98.68,154.743],[105.421,154.743]],
 [[65.114,192.615],[65.138,188.637],[75.477,178.291],[73.723,176.384],[71.635,178.637],[58.846,178.512]],
 [[91.372,189.121],[96.092,189.122],[96.083,191.739],[95.94,193.721]],
 [[105.542,154.547],[98.803,154.111],[90.034,162.858],[85.164,167.283],[82.238,166.087],[76.476,166.009],[72.816,164.449],[61.059,164.449]],
 [[48.319,166.498],[48.154,175.979],[50.617,177.025],[60.421,177.043]],
 // Follow the bend around the maple. Reach the art garden from Ash.
 [[5.074,156.564],[10.706,156.622],[14.127,158.321],[17.154,160.311],[19.39,162.292],[21.228,163.071],[25.397,163.553],[27.447,164.816],[27.876,166.32],[26.791,168.477],[24.291,170.871],[24.215,173.437],[25.643,176.537],[27.553,178.557],[27.787,184.853],[26.867,189.522],[27.275,194.457]],
 [[18.74,161.495],[19.528,164.353],[20.441,167.229],[21.922,168.951],[24.073,170.261],[25.81,169.636]],
 [[5.077,180.596],[8.7,180.488],[10.802,178.913],[11.401,177.027],[13.568,176.556],[14.881,177.64],[15.061,178.776],[14.135,180.236]],
 [[10.57,178.745],[12.482,172.523],[15.863,167.688],[19.569,165.839]]
]
for(let line of routes)both(line)
// The edges behind the garden and the corner piers must stay inside the
// buildings. Every exposed drop exceeding a riser needs a physical barrier.
let edges=0
function checkGrade(a,b){
 const p={x:a.x,z:a.z},P={x:b.x,z:b.z}
 if(Math.abs(g.floor(p)-g.floor(P))<.178)return
 assert(g.inside(a.x,a.z)||g.inside(b.x,b.z)||g.occupied(a.x,a.z,.245)||g.occupied(b.x,b.z,.245),'Open drop at '+where(p))
 edges++
}
for(let u=34.611;u<105;u+=.18)for(let v=152.427;v<193.1;v+=.18){
 const a=f.sub(u,v)
 checkGrade(a,f.sub(u+.181,v))
 checkGrade(a,f.sub(u,v+.181))
}
assert(edges>950)
const seats=g.seatRows.filter(s=>s.site==='Sarah Wallis Park')
assert.equal(seats.length,8)
for(let s of seats){
 const [u,v,d]=seatApproach(s),p={x:s.x+u*d,z:s.z+v*d}
 assert.equal(nearBench(world,p),s,'Missing seat approach at '+where(s))
 assert(Math.abs(g.floor(p)-s.base)<.007,'Ground at '+where(p))
 assert(!g.occupied(p.x,p.z,.248)&&!g.inside(p.x,p.z))
}
function inspect(id,b,l){
 function exposed(q,x,y,target){
  const d=surface(b,q,x,y,.59)
  assert(Math.abs(d-target)<.006,'Obstruction at '+[id,l,x,y,d])
 }
 if(id===43236){
  exposed(f.sub(44.527,116.989,Math.PI),.321,5.213,.193)
  exposed(f.sub(10.138,116.989,Math.PI),.43,4.157,.278)
 }
 if(id===43241){
  // The back of the drive and its underside must stop short of the
  // diagonal street wall. Cast horizontally along the upper approach.
  const q=f.sub(72.076,186.11,Math.PI/4)
  for(let v of [.928,1.157,1.941]){
   const hit=surface(b,q,0,1.135+v,0)
   assert(hit< -4,'Wall across terrace at '+[l,v,hit])
  }
 }
 if(id===43240)exposed(f.sub(8.874,169.177,Math.PI/2),.182,.941,.151)
}
const triangles=checkSiteFaces(sites,data,localSites,inspect)
console.log({sites:ids.length,steps,edges,seats:seats.length,triangles})
