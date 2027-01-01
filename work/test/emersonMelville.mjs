import assert from 'node:assert/strict'
import {melvillePlans} from '../src/emersonMelville.js'
import {checkPorches} from './streetside.js'
import {surface} from './surface.js'

const plan={
 50501:[0,.788,1.68,1.307],
 50478:[4.256,.436,-.03,2.303],
 50477:[1.29,.695,0,3.127]
}
assert.deepEqual(Object.keys(plan),Object.keys(melvillePlans))
let projections=0
function sections({id,b,f,l,nav,data}){
 const check=(x,y,min,max,far=.36)=>{
  const hit=surface(b,f,x,y,far)
  assert(hit>=min&&hit<=max,JSON.stringify({id,l,x,y,hit,min,max}))
  projections++
 }
 if(id===50478){
  // Through the barrel, behind both columns. The transom and the oval
  // need glass at the wall plane. The old roof filled this opening.
  check(4.256,4.252,.033,.177)
  check(4.221,2.855,.148,.296,1.748)
  check(5.12,2.027,1.303,1.609,1.712)
  check(4.215,3.239,1.42,1.58,1.76)
  check(5.106,3.211,-.019,.155,1.76)
 }
 if(id===50477){
  // Both dormers meet the pitch above the walk. Check the separate
  // projecting bay and that the porch roof clears the fanlight.
  check(-3.34,4.801,-1.329,-.97)
  check(4.53,4.685,-1.369,-1.069)
  check(-3.653,1.712,.427,.778,.85)
  check(1.335,3.174,.116,.254,2.31)
  check(1.318,3.865,1.681,2.163,2.31)
  const palm=data.t.filter(t=>Math.hypot(t[0]+14.84,t[1]-1114.37)<.56)
  assert.equal(palm.length,1)
  assert.equal(palm[0][2],7)
  // The return along Melville must clear the bark on its inner face.
  const [X,,Z]=f.p(-14.47,0,1.459)
  assert(Math.hypot(X-palm[0][0],Z-palm[0][1])>palm[0][5]*.5+.16)
  assert(palm[0][3]>10&&palm[0][3]<11)
  assert(nav.occupied(palm[0][0],palm[0][1],.25))
 }
 if(id===50501){
  // A low, open porch. No two-storey wall between the columns,
  // and the room above the door stops behind the canopy.
  for(const [u,v,Y,Z] of [[.274,4.488,-1.783,-1.324],[2.169,2.147,-.116,.071],
      [-4.518,2.186,-2.099,-1.789],[4.238,2.229,-1.728,-1.394],[7.962,4.622,-2.299,-2.046]]){
   check(u,v,Y,Z)
  }
  const [X,,Z]=f.p(5.469,0,3.146)
  const vehicles=data.surveyHomeCars.filter(([x,z])=>Math.hypot(x-X,z-Z)<.064)
  assert.equal(vehicles.length,1)
  assert.equal(vehicles[0][3],2)
  assert(Math.abs(vehicles[0][2])<.2)
  for(const [x,z] of [[-4.42,5.32],[2.623,4.21],[5.469,3.146],[9.72,-1.983]]){
   const [X,,Z]=f.p(x,0,z)
   assert(nav.occupied(X,Z,.322)||nav.inside(X,Z),'yard obstruction '+[id,x,z])
  }
 }
}
const result=checkPorches(plan,sections,open=>{
 for(let z=1031;z<1115;z+=.089)
  for(const x of [-7.89,-7.54,-7.21,7.29,7.61,7.91])open(x,z,.316)
})
assert.equal(projections,45)
assert.equal(result.rays,27)
console.log(result,projections,'facade depths')
