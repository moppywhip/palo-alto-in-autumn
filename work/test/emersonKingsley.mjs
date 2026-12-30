import assert from 'node:assert/strict'
import {kingsleyPlans} from '../src/emersonKingsley.js'
import {surface} from './surface.js'
import {checkPorches} from './streetside.js'

const plan={
 50429:[1.689,.971,1.284,1.852],
 50650:[1.483,.862,2.189,1.767],
 50428:[-.152,.747,0,3.334],
 50488:[.214,.276,2.592,.431],
 50442:[1.342,.283,1.692,.416],
 50487:[-5.464,.348,1.17,-.687],
 50495:[0,.667,0,1.431,null,null,[-5.746,-8.037,.368,-6.515,-6.247]]
}
assert.deepEqual(Object.keys(kingsleyPlans),Object.keys(plan))
const garage={
 50488:[-4.912,.207,5.528],
 50442:[6.987,2.379,5.005],
 50487:[.117,.223,5.076]
}
let doors=0,trunks=0
function sections({id,l,row,b,f,nav}){
 if(garage[id]){
  const [x,front,width]=garage[id],drive=row[11][2][3]
  const [,,,,half,,taper]=nav.aprons.find(k=>k[7]===id)
  assert.equal(width,drive[2])
  assert.equal(x,drive[0])
  assert(2*(half-taper)>width-.28)
  for(let dx of [-2,0,2]){
   const glass=surface(b,f,x+dx,1.769,front+.143)
   assert(Math.abs(glass-front)<.081,JSON.stringify({id,glass,front,l,dx}))
   doors++
  }
  if(l===2)for(const tree of nav.city.t){
   const dx=tree[0]-f.x,dz=tree[1]-f.z
   const X=f.u*dx+f.v*dz-x,Z=f.u*dz-f.v*dx
   if(Z<front||Z>row[6]||Math.abs(X)>4.35)continue
   assert(Math.abs(X)>width/2+tree[5]*.43,JSON.stringify({id,X,Z}))
   trunks++
  }
 }
}
const result=checkPorches(plan,sections,open=>{
 for(let z=890;z<978;z+=.087)
  for(let x of [-7.831,-7.51,-7.156,7.337,7.646,7.939])open(x,z,.316)
})
assert.equal(result.drives,5)
assert.equal(result.rays,63)
assert.equal(doors,27)
assert(trunks>0)
console.log({...result,doors,trunks})
