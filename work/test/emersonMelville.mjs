import assert from 'node:assert/strict'
import {embarcaderoPlans} from '../src/emersonAtEmbarcadero.js'
import {melvillePlans} from '../src/emersonMelville.js'
import {checkPorches} from './streetside.js'
import {surface} from './surface.js'

const plan={
 50498:[.668,.544,2.119,1.026],
 50499:[4.325,.464,0,1.83],
 50510:[1.044,.513,1.417,.993],
 50501:[0,.788,1.68,1.307],
 50478:[4.256,.436,-.03,2.303],
 50477:[1.29,.695,0,3.127]
}
assert.deepEqual(Object.keys(plan),Object.keys({...embarcaderoPlans,...melvillePlans}))
let projections=0
function sections({id,b,f,l,nav,data,row}){
 const check=(x,y,min,max,far=.36)=>{
  const hit=surface(b,f,x,y,far)
  assert(hit>=min&&hit<=max,JSON.stringify({id,l,x,y,hit,min,max}))
  projections++
 }
 if(id===50498){
  // Four open bays. The swinging seat hangs forward of the wall, with
  // glazing behind the end bay and unobstructed sight from Embarcadero.
  assert.equal(row[5],2)
  // Check actual vegetation footprints too. Low hedges have no collision
  // volume and can otherwise cover the diagonal concrete walk unnoticed.
  for(let i=0;i<b.growth.length;i+=9){
   const [x,,z,r]=b.growth.slice(i,i+4)
   if(x> -16.61&&x< -9.06)
    assert(z-1.08*r>1016.69+.402*(x+9.24),JSON.stringify({l,x,z,r}))
  }
  check(4.278,1.476,-1.387,-1.195)
  check(6.897,1.87,-2.102,-1.936)
  check(2.639,2.227,-2.105,-1.912)
  check(3.778,1.955,-.239,.018)
  check(-9.756,1.691,1.129,1.386,1.591)
  const fromSide=surface(b,f.sub(8.27,-.954,-Math.PI/2),.148,1.962)
  assert(fromSide< -1.538,JSON.stringify({id,l,fromSide}))
  for(const [u,v] of [[-8.838,10.814],[-10.368,10.319],[-5.63,4.087]]){
   const [X,,Z]=f.p(u,0,v)
   assert(nav.occupied(X,Z,.241)||nav.inside(X,Z),'sign, mast or seats '+[u,v])
  }
 }
 if(id===50499){
  check(4.31,4.638,.092,.215)
  check(-4.48,1.791,.076,.233)
  check(.092,4.771,.081,.181)
  check(4.329,3.283,1.151,1.445,1.612)
  check(5.438,2.026,-.01,.105)
 }
 if(id===50510){
  check(-1.286,1.611,.032,.22)
  check(2.119,2.181,-.264,-.028)
  check(.344,3.26,-.01,.18)
  check(-3.171,1.761,-1.681,-1.438)
  check(3.246,1.831,-1.429,-1.221)
  // The intersection of the new peak and the long rear slope forms
  // two valleys. Each internal edge must appear twice in the roof.
  const [,,,faces,,edge]=row[10],uses=new Map()
  for(const ring of [edge,...faces.map(face=>face[2])]){
   for(let i=0;i<ring.length;i++){
    const a=ring[i],z=ring[(i+1)%ring.length]
    const k=Math.min(a,z)+':'+Math.max(a,z)
    uses.set(k,(uses.get(k)||0)+1)
   }
  }
  for(const [k,n] of uses)assert.equal(n,2,'open or doubled edge '+k)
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
 for(let x=-15.606;x< -8.379;x+=.061){
  const edge=1013.5+.402*(x+7.08)
  // Pass on the house side of the surveyed tree in the sidewalk.
  const swing=1.032*Math.exp(-(((x+14.713)/1.212)**2))
  for(const t of [.951,1.223,1.465])open(x,edge+t+swing,.293)
 }
 for(let z=1013;z<1115;z+=.089)
  for(const x of [-7.89,-7.54,-7.21,7.29,7.61,7.91])open(x,z,.316)
})
assert.equal(projections,90)
assert.equal(result.rays,54)
console.log(result,projections,'facade depths')
