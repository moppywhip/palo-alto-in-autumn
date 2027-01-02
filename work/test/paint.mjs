import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {atAsh} from '../src/calAshPlan.js'
import {setPrinter} from '../src/atlas.js'
import {signalPhase} from '../src/traffic.js'
import {specs} from '../src/motors.js'
import {crossing} from '../src/sidewalk.js'
import {landing} from '../src/crosswalk.js'
import {Batch} from '../src/mesh.js'
const {abs,sin,cos,hypot,min,max}=Math
const d=JSON.parse(readFileSync('geo/world.json'))
const w=new World(d,null),g=w.nav
const em=d.i.find(([x,z])=>!x&&!z)
const arms=em[2]
const all=d.i.flatMap(i=>i[2].filter(arm=>arm[4]))
const count=all.reduce((acc,t)=>acc+((t[5]||0)&1)+((t[5]||0)>>1),0)
// The additional two-way crossings are surveyed in the Cal Ave frame.
// Check the more recent crossings individually. Keep the original
// shopping street and Grant counts independent of subsequent extensions.
const dedicated=d.ramps.slice(count)
const avenue=dedicated.filter(([x,z])=>x< -220&&x> -760&&z>2450&&z<2732)
const additions=[
 [-506.282,-90.146,1.288], // accessible aisle at the College Terrace Library
 [-55.428,-107.087,1.258],[-55.978,-94.594,.954], // Cambridge at Peral
 [274.822,-107.016,1.197],[274.827,-94.589,1.196], // 240 Cambridge to the market
 [237.955,190.052,1.294],[250.116,190.048,1.433], // Grant at Park
 [-223.288,-193.225,1.163], // Staunton at College
 [-179.368,-215.09,1.296],[-149.293,-203.824,1.143], // El Camino north of College
 [-213.752,210.709,1.388],[-181.885,210.968,1.012] // Grant to the Mayfield gate
]
const ramps=new Set()
if(d.oldPaloAlto)for(const [u,v,width]of additions){
 const hits=dedicated.filter(([x,z,,w])=>{
  const [a,b]=atAsh(x,z)
  return hypot(a-u,b-v)<.01&&abs(w-width)<.001
 })
 assert.equal(hits.length,1,'Curb ramp at '+[u,v])
 ramps.add(hits[0])
}
const oregon=dedicated.filter(([x,z,a,w])=>Math.hypot(x+152.39,z-2608.722)<.01&&Math.abs(a+.060355)<.001&&w===1.129)
const original=avenue.filter(r=>!ramps.has(r))
assert.equal(original.length,d.oldPaloAlto?22:0)
assert.equal(oregon.length,d.oldPaloAlto?1:0)
const camino=dedicated.filter(([x,z,,w])=>x< -650&&x> -750&&z>1755&&z<2120&&w===1.076)
assert.equal(camino.filter(([,z])=>z<1800).length,d.oldPaloAlto?7:0)
assert.equal(camino.filter(([,z])=>z>2090).length,d.oldPaloAlto?8:0)
assert.equal(count+original.length+ramps.size+oregon.length+camino.length,d.ramps.length)
assert(all.length>=250)
assert(count>=70)
for(let a of all){
 const [style,lo,hi,limit]=a[4]
 assert(style>=1&&style<=3&&hi>lo&&lo>0&&(!limit||limit>hi))
}
for(let arm of arms){
 let [style,lo,hi,limit]=arm[4]
 assert(style===2&&hi-lo>4.4&&hi-lo<4.71&&limit>hi&&arm[5]===3)
}
setPrinter(()=>[0,0,1,1])
for(let r of d.ramps){
 const [x,z,a,width]=r
 const b=new Batch()
 landing(b,r,2)
 assert(b.vi>300)
 assert(b.v.subarray(0,b.vi*5).every(Number.isFinite))
 const at=t=>[x-sin(a)*t,z+cos(a)*t]
 let h=g.height(...at(-.1))
 for(let j=0;j<32;j++){
  let p=at(j*.048)
  let y=g.height(...p)
  assert(y>=h-.002&&y<h+.006)
  h=y
  if(abs(x)+abs(z)<20)assert(!g.occupied(...p,.312))
 }
 assert(h>.14&&width>.787)
}
// Examine each actual signal face. A red head and its two lower lenses
// should look into the junction. Verify each orientation from both sides.
const lights=[]
for(let k of [0,-1,-1000,-1001]){
 for(let l of [0,1,2]){
  const {v,n,vi}=w.emit(w.blocks.get(k),l)
  assert(v.subarray(0,vi*5).every(Number.isFinite))
  for(let j=0;l===2&&j<vi;j++){
   let t=n[4*j+3],x=v[5*j],z=v[5*j+2]
   if((t!==63&&t!==66)||abs(x)>12||abs(z)>12)continue
   let u=n[4*j]/126,q=n[4*j+2]/126
   assert(u*x+q*z<0)
   assert.equal(t===63,abs(u)>.92)
   let id=[Math.sign(x),Math.sign(z),t].join('/')
   if(!lights.includes(id))lights.push(id)
  }
 }
}
assert.equal(lights.length,8)
let people=w.life.crowd.crossings.filter(r=>abs(r.x)+abs(r.z)<14)
assert.equal(people.length,4)
let lanes=w.life.traffic.filter(t=>arms.some(a=>a[0]===t.name))
let stops=lanes.map(l=>{
 let n=l.stops.find(t=>hypot(...l.street.pos(t.t,0).slice(0,2))<2)
 assert(n?.signal)
 assert.equal(n.d,n.margins[l.side])
 return [l,n]
})
let passages=0,observations=0,queues=0,bad=0,closest=1e4,where
for(let j=0;j<3600;j++){
 const time=j*.054
 w.life.move(.054,time,9999,9999)
 const pos=people.map(r=>{
  const [x,z]=crossing(time,r)
  assert(!g.occupied(x,z,.312))
  if(g.height(x,z)<.074){
   const arm=arms.find(([,a])=>x*cos(a)+z*sin(a)>7.42)
   // Near the corner two crosswalks can be close in projection.
   let [,t,,,[,lo,hi]]=arms.find(([,a])=>r.x*cos(a)+r.z*sin(a)>9.45)
   const along=x*cos(t)+z*sin(t)
   assert(arm&&along>=lo+.218&&along<=hi-.218)
   assert.equal(signalPhase(time,!r.along),0)
   passages++
  }
  return [x,z]
 })
 for(let [lane,stop] of stops){
  for(let car of lane.tracks){
   let dist=lane.side*(stop.t-car.at)
   if(abs(dist)>20)continue
   let [X,Z]=lane.point(car.at)
   let {u,v}=lane.street.from(car.at)
   let [L,W]=specs[car.model]
   if(!signalPhase(time,lane.along)&&car.v<.079&&dist>0&&dist<22){
    queues++
    assert(dist-L/2>stop.d-3.202)
   }
   for(let [x,z] of pos){
    let dx=x-X,dz=z-Z
    const gap=hypot(max(0,abs(dx*u+dz*v)-L/2),max(0,abs(dz*u-dx*v)-W/2))
    observations++
    if(gap<closest){closest=gap;where=[time,lane.name,x,z,X,Z]}
    if(gap<.31)bad++
   }
  }
 }
}
console.log(all.length,'marked approaches,',count,'sloped landings and',lights.length,'vehicle signals at Emerson')
console.log(passages,'observations inside the paint,',observations,'clearances,',queues,'stopped cars sampled, closest',closest.toFixed(2),where)
assert.equal(bad,0)
assert(queues>0&&observations>2000&&passages>1000)
