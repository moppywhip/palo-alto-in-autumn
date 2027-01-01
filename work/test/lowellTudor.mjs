import assert from 'node:assert/strict'
import {Batch} from '../src/mesh.js'
import {M} from '../src/palette.js'
import {atAsh} from '../src/calAshPlan.js'
import {lowellTudor} from '../src/lowellTudor.js'
import {axis,drive,gate,walkEdge,threshold} from '../src/lowellTudorPlan.js'
import {lots} from './calYaleLots.js'

const test=lots([lowellTudor],[48830],1,0),g=test.g
const walk=points=>test.both(points.map(([x,z])=>atAsh(800+x,1660+z)))
const height=(x,z)=>g.height(800+x,1660+z)
const blocked=(x,z)=>g.inside(800+x,1660+z)||g.occupied(800+x,1660+z,.183)

// The three lines all pass between the bins, guy wire, arbor and fence.
// Walk from each end of the public path and across the driveway landing.
for(const v of [.338,.72,1.116]){
 walk([[-1.401,walkEdge(-1.401)+v],[21.24,walkEdge(21.24)+v]])
}
walk([[axis,20.7],[axis,19.096],[axis,16.383],[axis,gate+.487]])
for(const dx of [-.051,.241]){
 walk([[axis+dx,18.818],[axis+dx,17.22],[axis+dx,15.765]])
}
walk([[drive,20.378],[drive,12.38],[1.961,8.147],[2.171,4.665],[2.213,.687]])
// The gate stays shut. A broad paved route to the recessed porch starts
// by the low front casements and follows the bend through the garden.
walk([[drive,19.874],[drive,13.778],[2.096,8.514],[2.462,5.387],[axis,5.387],[axis,2.379]])
walk([[2.124,13.494],[3.129,9.264],[5.736,6.119],[9.913,5.371],
 [axis,5.321],[axis,11.105],[axis,14.837]])
for(const [x,z] of [[axis,gate],[12.269,1.754],[2.098,.081],[4.521,1.052],[7.39,2.037],
 [9.432,15.28],[18.714,10.572],[4.93,13.15],[5.45,19.06],[-2.598,18.644],
 [10.42,19.827],[11.697,19.889],[12.62,-15.401],[17.172,-13.263],[15.239,-25.662]]){
 assert(blocked(x,z),'Walk-through at '+[x,z])
}

for(const [x,z,h]of [[drive,13.71,.15],[axis,18.719,.147],
 [axis,16.357,.158],[axis,15.999,.279],[axis,15.735,.401],
 [axis,12.821,.158],[axis,4.557,.285],[axis,4.194,.416],[axis,3.114,threshold]]){
 assert.equal(height(x,z),h,'Grade at '+[x,z])
}
for(const x of [drive-.883,drive,drive+1.134,axis-.51,axis,axis+.416]){
 for(let i=-20;i<=20;i++){
  assert(height(x,walkEdge(x)+i*.0005)>.137,'Paving joint at '+[x,i])
 }
}
assert.equal(lowellTudor.grade(810.643,1677.238),null)
assert.equal(lowellTudor.grade(795.845,1676.228),null)

// Probe the upper roof surfaces vertically. A stepped back gable casts
// a separate silhouette on the west side of the main ridge and a seam
// between those peaks is visible from the street at every detail level.
function roofY(b,x,z){
 const v=k=>{
  const i=b.i[k]*5
  return [b.v[i]-800,b.v[i+2]-1660,b.v[i+1]]
 }
 let y=-Infinity
 for(let j=0;j<b.ii;j+=3){
  const m=4*b.i[j]
  if(b.n[m+3]!==M.ROOF||b.n[m+1]<8)continue
  const [a,d,h]=v(j),[u,w,H]=v(j+1),[U,W,K]=v(j+2)
  const det=(u-a)*(W-d)-(U-a)*(w-d)
  if(Math.abs(det)<1e-6)continue
  const s=((x-a)*(W-d)-(U-a)*(z-d))/det,t=((u-a)*(z-d)-(x-a)*(w-d))/det
  if(s<-.0001||t<-.0001||s+t>1.0001)continue
  y=Math.max(y,h+s*(H-h)+t*(K-h))
 }
 return y
}
for(const l of [0,1,2]){
 const b=new Batch()
 lowellTudor.draw(b,null,l)
 for(const [x,z,h]of [[12.982,.39,7.875],[13.903,.24,7.021],[14.882,2.321,7.921],
  [11.117,2.371,3.523],[5.083,-1.322,6.701],[7.428,2.052,3.43],
  [17.511,-6.271,7.934],[16.411,-13.061,3.495],[17.228,-24.571,6.353]]){
  const y=roofY(b,x,z)
  assert(Math.abs(y-h)<.111,'Roof at '+[x,z,l,y,h])
 }
}
test.finish()
