import assert from 'node:assert/strict'
import {Batch} from '../src/mesh.js'
import {M} from '../src/palette.js'
import {atAsh} from '../src/calAshPlan.js'
import {lowellIvory,lowellIvoryGarage} from '../src/lowellIvory.js'
import {lowell,middlefield,entry,pass,court,sill} from '../src/lowellIvoryPlan.js'
import {lots} from './calYaleLots.js'

const test=lots([lowellIvory,lowellIvoryGarage],[48831,49074],1,1)
const g=test.g
const walk=p=>test.both(p.map(([x,z])=>atAsh(x+820,z+1660)))
const blocked=(x,z)=>g.inside(x+820,z+1660)||g.occupied(x+820,z+1660,.168)
const h=(x,z)=>g.height(x+820,z+1660)

// Three parallel traversals turn east, then north across the apron.
// Both the hydrant and the mouth of the drive are accessible.
for(const d of [.342,.715,1.086]){
 walk([[.875,lowell(.875)+d],[24.433,lowell(24.433)+d],
  [middlefield(16.683)+d,16.622+d*.875],[middlefield(15.114)+d,15.114],
  [middlefield(-29.332)+d,-29.332]])
}
for(const x of [9.828,10.024,10.264]){
 walk([[x,19.027],[x,13.505],[entry+(x-10.024),8.423],[entry,4.547]])
}
walk([[entry,8.149],[10.673,8.109],[14.081,7.179],[pass,6.324],[pass,3.992]])
walk([[19.213,17.455],[20.412,17.5],[22.668,17.515],[24.699,17.548],
 [26.007,16.652],[25.973,13.086],[26.414,12.489]])
for(const dz of [-1.366,-.502,0,.686,1.393]){
 walk([[27.931,court+dz],[17.991,court+dz]])
}
// The gate stays closed. Independently exercise both of its approaches.
walk([[9.965,-5.846],[9.895,-9.666],[10.914,-12.33],[16.95,court]])
walk([[10.964,-12.664],[12.189,-9.51],[12.213,-7.079]])
for(const [x,z] of [[entry,4.024],[entry+1.055,5.521],[entry-1.038,5.531],
 [pass,3.508],[15.979,-5.133],[17.427,court],[17.421,court+2.147],
 [18.067,-10.57],[23.783,-20.338],[17.534,-9.617],[6.285,-13.251],
 [12.731,11.724],[11.752,15.432],[8.682,14.122],[19.242,15.624],
 [20.534,18.732],[27.138,13.694],[7.213,20.594]]){
 assert(blocked(x,z),'Walk-through at '+[x,z])
}
for(const [x,z,y]of [[entry,8.331,.154],[entry,6.839,.259],[entry,6.521,.377],
 [entry,6.131,.497],[entry,5.877,sill],[pass,4.297,.246],[pass,5.736,.149],
 [12.231,-8.088,.288],[12.231,-7.719,.424],[19.684,court,.15],[22.991,court,.15],[13.572,court,.15],[10.073,-9.991,.153]]){
 assert.equal(h(x,z),y,'Grade at '+[x,z])
}
for(let j=-24;j<=24;j++){
 const t=j*.0005
 for(const x of [9.556,10.278,10.575])assert(h(x,lowell(x)+t)>.137,'Front walk seam')
 for(const z of [court-1.41,court,court+1.36])assert(h(middlefield(z)+t,z)>.137,'Drive seam')
}

// A ray cast distinguishes the two high ridges from the lower valley,
// the projecting porch, the east addition and the detached garage.
function surfaceY(b,x,z,material=M.ROOF){
 const v=k=>{
  const i=b.i[k]*5
  return [b.v[i]-820,b.v[i+2]-1660,b.v[i+1]]
 }
 let y=-Infinity
 for(let j=0;j<b.ii;j+=3){
  const m=4*b.i[j]
  if(b.n[m+3]!==material||b.n[m+1]<8)continue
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
 lowellIvory.draw(b,null,l)
 lowellIvoryGarage.draw(b,null,l)
 const top=surfaceY(b,10.981,-.866,M.METAL)
 assert(top>=9.397&&top<=9.586,'Chimney at '+[l,top])
 for(const [x,z,y]of [[7.131,3.012,8.381],[9.047,3.012,6.733],[10.947,3.012,8.408],
  [entry,5.286,5.036],[18.364,-3.43,6.899],[5.059,-7.021,6.218],
  [5.877,-12.991,5.492],[16.648,3.518,2.647]]){
  const a=surfaceY(b,x,z)
  assert(Math.abs(a-y)<.105,'Roof at '+[l,x,z,y,a])
 }
}
test.finish()
