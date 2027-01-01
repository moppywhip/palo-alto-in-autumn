import assert from 'node:assert/strict'
import {Batch} from '../src/mesh.js'
import {M} from '../src/palette.js'
import {atAsh} from '../src/calAshPlan.js'
import {lowellScarlet,lowellScarletGarage} from '../src/lowellScarlet.js'
import {walk as back,drive,center,door,face,sill} from '../src/lowellScarletPlan.js'
import {lots} from './calYaleLots.js'

const test=lots([lowellScarlet,lowellScarletGarage],[48836,48837],1,2)
const {g}=test
const walk=p=>test.both(p.map(([x,z])=>atAsh(x+780,z+1660)))
const blocked=(x,z)=>g.inside(x+780,z+1660)||g.occupied(x+780,z+1660,.168)
const h=(x,z)=>g.height(x+780,z+1660)

// The three public lines go right through the driveway and continue
// past the brick crossing, the street hedge and the next utility pole.
for(const d of [.371,.731,1.147]){
 walk([[-4.581,back(-4.581)+d],[13.9195,back(13.9195)+d],[19.614,back(19.614)+d]])
}
for(const d of [-.252,0,.252]){
 walk([[13.736+d,19.168],[13.736+d,14.921],[13.841+d,13.416],
  [14.111+d,12.192],[14.775+d,9.836],[door+d,7.421],[door+d,face+.27]])
}
for(const d of [-1.162,-.482,0,.541,1.219]){
 walk([[drive+d,20.436],[drive+d,16.368],[-1.516+d,13.161],[-.847+d,6.654],
  [-.756+d,3.304]])
}
// Reach both sides of the white crossover and the north stoop.
walk([[-.612,3.517],[-1.968,1.281],[-2.212,-3.666],[-2.572,-7.364]])
walk([[-.612,3.517],[1.164,1.234],[1.394,-2.534],[1.848,-6.447],[.031,-7.23]])
walk([[1.365,-3.831],[2.186,-6.753],[4.505,-7.301],[5.251,-8.904],
 [5.991,-8.924],[5.991,-6.593]])
walk([[4.115,-8.567],[4.126,-11.278],[4.005,-15.68],[.367,-16.769]])
for(const [x,z]of [[door,face-.394],[door+.803,3.543],[center,5.032],
 [3.645,3.121],[7.246,-11.617],[15.268,-8.335],
 [-.356,-10.921],[-4.186,-19.327],[-.314,-3.294],[4.32,20.732],
 [1.501,18.462],[11.083,18.617],[15.426,18.59],
 [8.736,15.561],[10.174,14.584],[16.995,8.258]]){
 assert(blocked(x,z),'Walk-through at '+[x,z])
}
for(const [x,z,y]of [[13.738,18.633,.141],[13.738,16.484,.151],
 [13.738,16.181,.278],[13.738,15.764,.407],[door,6.231,.407],
 [door,6.022,.536],[door,5.641,.664],[door,5.306,.792],[door,4.834,sill],
 [drive,14.692,.154],[-.223,2.851,.154],[-1.561,-6.051,.154],
 [5.971,-7.728,.281],[5.971,-7.357,.414],[5.971,-6.852,.539]]){
 assert.equal(h(x,z),y,'Grade at '+[x,z])
}
for(let j=-24;j<=24;j++)for(const x of [drive-1.614,drive,drive+1.573,13.36,14.003])
 assert(h(x,back(x)+j*.0005)>.137,'Paving seam at '+[x,j])

// Ray probes test the ridge offset, both low shoulders, raised eyebrow,
// bay cap and the steeper double pitch above the garage.
function surfaceY(b,x,z,material=M.ROOF){
 const v=k=>{
  const i=b.i[k]*5
  return [b.v[i]-780,b.v[i+2]-1660,b.v[i+1]]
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
 lowellScarlet.draw(b,null,l)
 lowellScarletGarage.draw(b,null,l)
 for(const [x,z,y]of [[center,-1.246,9.114],[center,2.767,7.765],
  [5.393,-3.534,8.472],[10.748,-5.341,9.106],[10.237,-9.583,8.593],
  [3.957,1.814,5.347],[16.121,2.494,4.931],[door,3.937,4.463],
  [-.298,-8.314,4.221],[2.811,-11.651,3.129]]){
  const a=surfaceY(b,x,z)
  assert(Math.abs(a-y)<.126,'Roof at '+[l,x,z,y,a])
 }
 assert(Math.abs(surfaceY(b,center,4.991,M.METAL)-4.14)<.026,'Bay cap')
 for(let z=-12.301;z<4.11;z+=.49){
  const a=z< -6.325?7.076:z<-.744?2.895:5.922
  const bnd=z< -11.136?13.563:z< -5.912?15.31:z<-.744?16.546:13.453
  for(let x=a;x<bnd;x+=.497){
   const y=surfaceY(b,x,z)
   assert(y>6.855&&y<9.224,'Gap in hip at '+[l,x,z,y])
  }
 }
}
test.finish()
