import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Frame} from '../src/mesh.js'
import {tablesOnUni,covered} from '../src/terrace.js'
import {canopies,curbSeats} from '../src/patios271.js'
import {panels,deckSeats} from '../src/crepevine.js'
import {stalls} from '../src/avenue.js'
import {specs} from '../src/motors.js'
import assert from 'node:assert/strict'
const d=JSON.parse(readFileSync('geo/world.json')),w=new World(d,null),g=w.nav
let count=0
const bays=d.r.flatMap(r=>stalls(r,d.edgeGuides))
const lanes=w.life.traffic.filter(t=>t.name==='University Avenue')
const marks=new Map()
for(let bay of bays){
 const {x,z,rot,q,last,angled,side}=bay
 assert.ok(Math.cos(rot)*side>.52)
 if(angled)assert.ok(Math.sin(rot)*side>.52)
 for(let frame of last?[q,last]:[q]){
  for(let s of [-.5,0,.5]){
   let [a,,b]=frame.p(s*(angled?3.365:2.061),0,0)
   assert.equal(g.skin(a,b),1,'parking paint off road '+a+', '+b)
   count++
  }
 }
}
let minStrip=100
for(let [x,z,a,m] of w.life.list){
 if(x<=-85||x>=683||Math.abs(z)>=7.62)continue
 let bay=bays.find(k=>Math.hypot(k.x-x,k.z-z)<.31)
 assert.ok(bay,'No bay for '+[x,z])
 assert.ok(!marks.has(bay))
 marks.set(bay,[x,z])
 const [l,b]=specs[m]
 const q=new Frame(null,x,z,a)
 let lane=lanes.find(t=>Math.sign(z)===t.side)
 for(let i=-10;i<=10;i++)for(let j=-4;j<=4;j++){
  let [u,,v]=q.p(i*l/20,0,j*b/8)
  assert.equal(g.skin(u,v),1,'corner over curb '+u+', '+v)
  let [t]=lane.street.project(u,v)
  let [X,Z]=lane.point(t)
  const room=Math.hypot(u-X,v-Z)-1.005
  minStrip=Math.min(room,minStrip)
  assert(room>.25,'beside moving lane '+[u,v,X,Z,room])
  count++
 }
}
let chairs=0,occupied=0
deckSeats(null,null,(c,i,d)=>{
 const seats=w.life.crowd.static.filter(v=>Math.hypot(v.x-c.x,v.z-c.z)<.004)
 assert(seats.length<=1)
 occupied+=seats.length
 chairs++
 assert(g.inside(c.x,c.z))
})
assert(chairs===16&&occupied===11)
covered(null,null,(c,i,d)=>{
 const seats=w.life.crowd.static.filter(v=>Math.hypot(v.x-c.x,v.z-c.z)<.004)
 assert(seats.length<=1&&g.inside(c.x,c.z))
 occupied+=seats.length
 chairs++
})
assert(chairs===40&&occupied===28)
curbSeats(null,null,(c,i,d)=>{
 const seats=w.life.crowd.static.filter(v=>Math.hypot(v.x-c.x,v.z-c.z)<.004)
 assert(seats.length<=1&&g.inside(c.x,c.z))
 occupied+=seats.length
 chairs++
})
assert(chairs===88&&occupied>=48)
for(const [L,R] of [...panels,...tablesOnUni,...canopies]){
 const lane=lanes.find(t=>t.side===-1)
 for(let x=L-.11;x<R+.11;x+=.039){
  let z=L<150?-5.143:L<260?-4.521:-5.307
  const [t]=lane.street.project(x,z),[u,v]=lane.point(t)
  assert(Math.hypot(u-x,v-z)>1.82)
  for(const [X,Z] of marks.values()){
   const dz=Math.max(0,Math.max(z-Z,Z+7.62))
   assert(Math.hypot(X-x,dz)>2.535)
  }
 }
}
console.log(chairs,'outdoor seats,',occupied,'diners clear of cars')
assert(marks.size>75)
console.log(bays.length,'painted bays,',marks.size,'vehicles,',count,'checks. Minimum gap to a 2.01 m vehicle on its lane centre',minStrip.toFixed(2),'m')
const found=new Set()
for(let t of d.t.filter(q=>q[7]===1)){
 const p=d.edgeGuides[0].find(([x,z])=>x===t[0]&&z*t[1]>0)
 assert(p&&!found.has(p))
 assert(Math.abs(Math.abs(t[1]-p[1])-.93)<.002)
 found.add(p)
}
assert.equal(found.size,63)
for(let x of [213.98,242.93])assert([...found].some(([a,b])=>x===a&&b>0))
console.log(found.size,'matched crowns in',d.edgeGuides[0].length,'surveyed wells')
