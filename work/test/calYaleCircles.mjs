import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Batch} from '../src/mesh.js'
import {M} from '../src/palette.js'
import {setPrinter} from '../src/atlas.js'
import {ash,atAsh} from '../src/calAshPlan.js'
import {williamsStop,williamsLamp} from '../src/calYaleSouthCross.js'
import {yaleRims,drawRim} from '../src/calYaleRims.js'
import {yaleCircles,yaleStops} from '../src/calYaleCircles.js'
import {checkBatchFaces} from './planeFaces.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const w=new World(data),g=w.nav,f=ash(null)
let steps=0,worst=0
const art=new Set()
setPrinter(id=>{art.add(id);return [0,0,1,1]})
const tiles=[]
yaleCircles({light:{add(){}},nav:{disc(){},height:g.height.bind(g)}},(x,z,draw,params,r)=>tiles.push({x,z,draw,params,r}))
const tris=[]
for(let l=0;l<=2;l++){
 const b=new Batch()
 for(let t of tiles){
  const start=b.vi
  t.draw(b,t.params,l)
  for(let i=start;i<b.vi;i++){
   const u=b.v[i*5],v=b.v[i*5+2]
   assert(Math.hypot(u-t.x,v-t.z)<t.r+.039,'outside streaming extent at '+atAsh(u,v))
  }
 }
 checkBatchFaces(b,l,'Yale')
 tris.push(b.ii/3)
}
for(const id of ['Yale three arrows','Yale cross traffic','stopline'])assert(art.has(id),id)

function travel(path,maxRise=.164,inc=.071){
 const start=f.sub(...path[0]),p={x:start.x,z:start.z}
 g.stream.spawn(p,false)
 for(let i=1;i<path.length;i++){
  const {x,z}=f.sub(...path[i-1]),{x:X,z:Z}=f.sub(...path[i])
  const n=Math.ceil(Math.hypot(X-x,Z-z)/inc),dx=(X-x)/n,dz=(Z-z)/n
  for(let j=1;j<=n;j++){
   const y=g.floor(p)
   g.move(p,dx,dz)
   const step=Math.abs(g.floor(p)-y)
   worst=Math.max(worst,step)
   assert(Math.hypot(x+j*dx-p.x,z+j*dz-p.z)<.013,'Blocked on Yale at '+atAsh(p.x,p.z))
   assert(step<maxRise,'Bump at '+atAsh(p.x,p.z)+' '+step)
   steps++
  }
 }
}
function both(path,...args){
 travel(path,...args)
 travel(path.slice().reverse(),...args)
}

for(const [i,plan] of yaleRims.entries()){
 const {u,v,r,inner}=plan
 const q=f.sub(u,v),b=new Batch()
 drawRim(ash(b).sub(u,v),plan,2)
 assert.equal(plan.arms.length,4-i)
 assert.equal(g.skin(q.x,q.z),1)
 assert(g.occupied(q.x,q.z))
 for(let j=0;j<b.vi;j++){
  const x=b.v[j*5],y=b.v[j*5+1],z=b.v[j*5+2]
  if(b.n[j*4+1]<0)assert.fail('Inverted rim')
  // Saw joints sit 2 mm above the sloping band. Accommodate the
  // 32-bit world coordinates on its steep, 10 mm inside bevel.
  const joint=(b.n[4*j+3]&255)===M.CONCRETE?.002:0
  const d=Math.hypot(x-q.x,z-q.z),s=Math.min(1,(r-.00016)/Math.max(d,.00001))
  const surface=g.height(q.x+(x-q.x)*s,q.z+(z-q.z)*s)
  assert(Math.abs(surface+joint-y)<.00045,'Curb differs from walking surface '+[i,j,x,y,z,surface])
 }
 for(const radius of [inner+.48,r+.15,r+.935,r+1.425]){
  const points=Array.from({length:181},(_,j)=>{
   const t=j*Math.PI/90
   const pos=q.sub(radius*Math.cos(t),radius*Math.sin(t))
   return atAsh(pos.x,pos.z)
  })
  both(points,.014,.041)
 }
 for(let k=0;k<48;k++){
  const a=k*Math.PI/24,dx=Math.cos(a),dz=Math.sin(a)
  const p={x:q.x+(r+1)*dx,z:q.z+(r+1)*dz}
  g.stream.spawn(p,false)
  for(let n=0;n<32;n++)g.move(p,-.126*dx,-.126*dz)
  const stop=Math.hypot(p.x-q.x,p.z-q.z)
  assert(stop>inner+.23&&stop<inner+.385)
  assert(g.floor(p)>.05)
 }
}
for(const [[x,z]]of yaleStops){
 const q=f.sub(x,z)
 assert(g.occupied(q.x,q.z,.03))
}
const ramps=data.diagonal.filter(([x,z])=>{
 const [u,v]=atAsh(x,z)
 return Math.abs(u+318)<10&&(Math.abs(v+201)<11||Math.abs(v+100)<10)
})
assert.equal(ramps.length,6)
assert(ramps.every(r=>r[6]==='yellow'))
for(const point of [[-305.73,-205.66],[-329.362,-195.124]]){
 const {x,z}=f.sub(...point)
 assert.equal(g.skin(x,z),0,'Recessed lawn at '+point)
}
for(let v of [-213,-103,-198,-95]){
 const p=f.sub(-324.883,v)
 assert(!g.occupied(p.x,p.z,.29))
}
// The two northbound curb bays are occupied. Check their centres
// and driver-side edges, then leave an extra metre outside the doors
// when riding between the original lines through the traffic circles.
for(let [u,v]of [[-313.547,-181.396],[-313.586,-140.391]]){
 const q=f.sub(u,v)
 assert.equal(w.lotCars.filter(([x,z])=>Math.hypot(q.x-x,q.z-z)<.05).length,1)
 for(let d of [0,-.84]){
  const b=f.sub(u+d,v)
  assert(g.inside(b.x,b.z)||g.occupied(b.x,b.z,.061),'Missing parked car at '+[u,v])
 }
}
// Follow both sides of Yale through both junctions at bike speed,
// then walk the public path across each street on the west sidewalk.
for(let rate of [60,120]){
 both([[-321.46,-219.51],[-321.848,-200.93],[-321.537,-191.663],
  [-321.68,-109.984],[-321.164,-100.724],[-321.366,-85.742]],.013,8.4/rate)
 both([[-314.15,-219.517],[-313.423,-201.517],[-314.046,-190.036],
  [-315.65,-185.473],[-315.65,-136.471],[-314.228,-130.264],
  [-314.184,-109.181],[-313.777,-99.89],[-314.629,-84.234]],.013,8.4/rate)
}
both([[-324.482,-219.981],[-324.664,-209.102],[-325.217,-193.237],
 [-325.056,-169.671],[-325.293,-112.536],[-325.531,-87.509]])
// Williams has a single stop and returns across the end of the T.
// Cross between its two diagonal ramps and ride past both approaches.
const returns=data.diagonal.filter(([x,z])=>{
 const [u,v]=atAsh(x,z)
 return u>-421&&u<-403&&v>-11&&v<-6
})
assert.equal(returns.length,2)
for(const at of [williamsStop,williamsLamp]){
 const q=f.sub(...at)
 assert(g.occupied(q.x,q.z,.039))
}
for(const route of [
 [[-409.72,-62.922],[-409.89,-17.762],[-409.92,-10.49],[-405.885,-5.46],[-355.449,-5.03]],
 [[-355.23,-9.127],[-368.51,-9.023],[-376.981,-9.22],[-397.24,-9.339],[-404.549,-9.32],[-404.792,-21.57],[-404.816,-43],[-404.653,-66.6]],
 [[-405.03,-21.713],[-405.103,-13.797],[-404.831,-10.805],[-405.518,-8.683],[-406.402,-8.168],[-418.331,-8.075],[-419.432,-8.945],[-419.836,-10.313],[-419.951,-16.474],[-419.851,-48.95]],
 [[-401.359,-9.311],[-405.168,-9.322],[-406.146,-8.084],[-418.597,-8.174],[-420.671,-9.31],[-431.46,-9.33]],
 [[-347,4.34],[-385.048,4.106],[-416,3.872],[-429,3.734]],
 [[-346.777,7.837],[-382.069,7.433],[-421.917,7.021]],
 [[-414.336,-29.721],[-414.419,-12.865],[-414.541,-4.781],[-426.913,-4.65]]
])both(route)
console.log({ramps:ramps.length+returns.length,steps,worst,tris})
