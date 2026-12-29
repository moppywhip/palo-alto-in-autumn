// Coverage independent of the pedestrian grid. A collision mask at
// street level cannot tell if a parked car is supported above a ramp.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {plan} from '../src/stanfordMall/index.js'
import {pos,local} from '../src/stanfordMall/axis.js'
import {inside,Frame} from '../src/mesh.js'
import {specs} from '../src/motors.js'
import {tour} from './sidewalkTour.mjs'
const where=(x,z)=>local(x,z).map(t=>t.toFixed(2)).join(', ')
const parked=plan.deckCars,issues=[]
const {abs,hypot}=Math
function box([x,z,a,t,color,y]){
 const f=new Frame(null,x,z,a),[l,w]=specs[t]
 function limits(u,v){return [u*x+v*z,(abs(f.u*u+f.v*v)*l+abs(f.u*v-f.v*u)*w)/2]}
 return {x,z,y,f,l,w,limits,axes:[[f.u,f.v],[-f.v,f.u]]}
}
function overlaps(a,b){
 if(abs(a.y-b.y)>.1||hypot(a.x-b.x,a.z-b.z)>6)return false
 for(const [u,v]of [...a.axes,...b.axes]){
  const [m,r]=a.limits(u,v),[n,s]=b.limits(u,v)
  if(abs(m-n)>=r+s-.027)return false
 }
 return true
}
const list=[]
for(const car of parked){
 const a=box(car),{x,z,y,f,l,w}=a
 assert(Number.isFinite(car[4]))
 const level=plan.floors.filter(([p,Y])=>abs(Y-y)<.02)
 let miss=false
 for(const u of [-.5,0,.5])for(const v of [-.5,0,.5]){
  const [X,,Z]=f.p(l*u,0,w*v)
  if(!level.some(([p])=>inside(X,Z,p)))miss=true
 }
 if(miss)issues.push('overhang '+where(x,z))
 for(const b of list)if(overlaps(a,b))issues.push('touch '+where(x,z)+' and '+where(b.x,b.z))
 list.push(a)
}
assert(parked.length>180&&new Set(parked.map(a=>a[5])).size===3)
assert.equal(issues.length,0,issues.join('\n'))
const world=new World(JSON.parse(readFileSync('geo/world.json')),null)
const routes={
 quarry:[[-177.58,120.674],[-177.58,129.734],[-177.581,131.228]],
 pear:[[-102.33,120.684],[-102.33,125.727],[-102.33,131.088]],
 corner:[[-52.26,120.679],[-52.26,131.371]],
 olive:[[-343.1,120.751],[-343.1,130.156],[-343.103,134.131]]
}
for(const [key,points] of Object.entries(routes)){
 const [x,z]=points[0],[X,Z]=points[1]
 for(let j=1;j<50;j++){
  const [a,b]=pos(x+(X-x)*j/50,z+(Z-z)*j/50)
  assert(abs(world.nav.floor({x:a,z:b})-.146)<.003,key+' has a lip at '+where(a,b))
 }
 routes[key]=points.map(p=>pos(...p))
}
console.log(parked.length,'upper deck vehicles, both directions at each crossing',tour(world,routes))
