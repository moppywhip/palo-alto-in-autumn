// Both sidewalks, public patios and private drives on the 400 block.
// The optional path selects the southern survey before publication.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {localSites} from '../src/localSites.js'
import {Walker} from '../src/walker.js'
import {Frame} from '../src/mesh.js'
import {specs} from '../src/motors.js'
import {seatApproach,nearBench} from '../src/benches.js'
import {calAsh,calAshGuests} from '../src/calAsh.js'
import {ash,atAsh} from '../src/calAshPlan.js'
import {catFront,catArrival,catFloor,catTown,loungePoint} from '../src/calAshCatPlan.js'
import {roomAt,rooms} from '../src/rooms.js'
import {walkInsFor} from '../src/directory.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
assert(data.oldPaloAlto,'Requires the California Avenue survey')
const world=new World(data),g=world.nav,f=ash(null)
for(const s of calAsh){
 assert(data.b.some(b=>b[0]===s.id),'Missing surveyed outline for '+s.id)
 assert.equal(localSites[s.id],s)
}
const point=([x,z])=>f.sub(x,z)
const where=({x,z})=>atAsh(x,z).map(v=>+v.toFixed(3))
let steps=0
function walk(route,peak=0,jump=.16){
 for(const path of [route,route.slice().reverse()]){
  const {x,z}=point(path[0]),p={x,z}
  g.stream.spawn(p,false)
  let high=g.floor(p)
  for(let k=1;k<path.length;k++){
   const {x,z}=point(path[k-1]),{x:X,z:Z}=point(path[k])
   const n=Math.ceil(Math.hypot(X-x,Z-z)/.073),dx=(X-x)/n,dz=(Z-z)/n
   for(let i=1;i<=n;i++){
    const h=g.floor(p)
    g.move(p,dx,dz)
    const y=g.floor(p)
    assert(Math.hypot(p.x-x-dx*i,p.z-z-dz*i)<.027,'Blocked at '+where(p)+' toward '+path[k])
    assert(y>-.002&&Math.abs(h-y)<=jump,'Abrupt rise at '+[where(p),h,y])
    high=Math.max(y,high)
    steps++
   }
  }
  assert(high+.0001>=peak,'Missed elevation '+peak+' from '+path[0])
 }
}
// Both sides of the monument, the two El Camino cycle lanes, then
// both directions through the offset aisle around the breakfast decks.
for(const z of [-2,0])walk([[-144,z],[0,z]])
walk([[-144,2],[-113.5,2],[-109,.533],[-96.39,.533],[-91,2],[-36,2],[-32.25,.716],[-9.214,.716],[-5,2],[0,2]])
walk([[-38,-3.321],[-23,-3.312],[-13,-3.09]])
for(const z of [-6.24,-4.52])walk([[-181,z],[-171,z],[-153,-2.93],[-144,-2]])
walk([[-181,4.59],[-176.85,4.59],[-173,4.23],[-158,3.61],[-144,2]])
for(let x=-10;x>=-140;x-=10)walk([[x,-2.7],[x,x>=-30||x===-100?.88:2.7]])
// Ash to Country Sun, the former bank's two side drives and the gate.
walk([[-30,0],[-30,-8],[-15.949,-8],[-15.949,-48.329]])
walk([[-45,-12.496],[-33,-12.495],[-22,-12.182]])
walk([[-16,-9.867],[.351,-9.934]])
walk([[-7.632,-2],[-7.632,-12.4]])
walk([[-16,-12.527],[-45,-11.967]])
walk([[-44.056,-12.138],[-44.056,-16.295],[-46.57,-19.428],[-46.533,-48.291]])
// Terra cotta court. The stair turns on a broad landing at 1.241 m.
const staircase=f.sub(-177.549,-13.945,.0076)
walk([[7.756,1.654],[7.756,-1.268],[10.652,-1.268],[10.652,-8.685]].map(([u,v])=>{
 const p=staircase.sub(u,v)
 return atAsh(p.x,p.z)
}),4.309,.182)
walk([[-176,-11.348],[-161,-11.354]])
walk([[-155,-11.423],[-141,-11.536],[-134.726,-12.373],[-132.712,-12.335],[-132.405,-11.647],[-128.666,-11.758],[-112.044,-12.249]])
walk([[-108.489,-10.664],[-89.128,-10.62],[-78.645,-10.316]])
walk([[-88.287,-11.176],[-88.27,-19.335]])
// Bank, bagels, dining patios and the two narrow shop passages.
walk([[-180,16.437],[-180,40.124],[-178.615,40.135],[-146.663,40.067],[-146.48,14.445]])
walk([[-153.41,8.631],[-153.526,9.483],[-148.483,9.53],[-148.162,13.543],[-146.428,13.664]])
walk([[-157.227,9.419],[-165.982,9.501],[-175.641,9.466]])
walk([[-141.86,3.029],[-140.419,4.975],[-140.449,9.295],[-137.846,10.316],[-135.557,11.146]])
walk([[-130.024,11.327],[-120.217,11.282]])
walk([[-118.081,2.933],[-118.089,11.28]])
walk([[-108.828,2.441],[-109.449,10.91],[-109.39,39.442]])
walk([[-119.917,11.306],[-110.897,11.244],[-104.897,11.09],[-97.637,11.078],[-97.46,34.378]])
walk([[-97.319,11.112],[-92.694,11.341],[-86.377,10.369],[-83.177,11.057]])
walk([[-86.324,2.327],[-82.435,4.364]])
walk([[-82.063,11.758],[-76.544,11.867],[-70.485,11.678],[-68.459,12.027]])
walk([[-68.459,12.027],[-62.731,11.426],[-58.491,11.476],[-52.514,11.79],[-49.76,11.317],[-46.87,11.271]])
// Both pairs of lounge doors, the back of the room and the play window.
walk([[-58.455,10.875],[-58.455,19.466],[-56.59,20.32],[-56.59,35.335]],catFloor)
walk([[-58.455,11],[-58.455,19.911],[-56.47,20.44],[-56.295,17.867],[-55.084,17.719],[-54.911,16.942]],catFloor)
walk([[-54.012,2.127],[-54.016,11.462]])
walk([[-47.131,11.984],[-47.131,54.412]])
// Return to Ash, around the corner to Jacaranda and up the covered stair.
walk([[-47.131,11.984],[-44.663,11.526],[-37.537,11.399],[-32.644,11.775],[-31.225,11.242],[-25.963,10.772],[-24.192,10.745],
 [-18.531,10.673],[-14.392,9.718],[-10.671,10.323],[-7.142,12.671],[-7.142,40.673]])
walk([[-25.631,51.387],[-25.631,41.739],[-29.968,41.649],[-29.97,47.153],[-9.711,47.14]])
walk([[-35.09,1.624],[-35.006,12.271]])
walk([[-22.532,1.516],[-22.562,12.634]])
walk([[-9.161,1.532],[-9.243,12.434]])
walk([[-42.477,11.771],[-42.472,13.926]])
walk([[-7.177,39.176],[-10.249,39.176],[-13.569,39.179],[-18.817,39.168]],4.366,.177)
const lounge=catFront(null)
const entry=walkInsFor(data).find(t=>t.room===catTown.name)
assert.deepEqual([entry.x,entry.z,entry.a],catArrival)
assert.equal(walkInsFor({}).find(t=>t.room===catTown.name),undefined)
assert.equal(roomAt(entry.x,entry.z),-1)
for(const [u,d]of [[1.865,2.308],[-2.971,4.833],[.011,11.504],[.122,22.334]]){
 const p=lounge.sub(u,-d)
 assert.equal(rooms[roomAt(p.x,p.z)].name,catTown.name)
 assert(Math.abs(g.floor(p)-catFloor)<.001)
 const [x,y]=loungePoint(p.x,p.z)
 assert(Math.hypot(x-u,y-d)<1e-7)
}
assert.equal(catTown.lights.length,12)
for(const [x,y,z]of catTown.lights){
 assert(catTown.contains(x,z))
 assert(y>2.5&&y<catTown.ceiling)
}
const visitors=[]
calAshGuests(()=>assert.fail('Patron outside survey'),{})
calAshGuests((q,x,z,a)=>visitors.push(q.sub(x,z,a)),data)
assert.equal(visitors.length,79)
for(const p of visitors){
 const patrons=world.life.crowd.patrons.filter(t=>Math.hypot(t.x-p.x,t.z-p.z)<.052)
 assert.equal(patrons.length,1,'Missing visitor at '+where(p))
}
const seats=g.seatRows.filter(p=>{
 const [x,z]=atAsh(p.x,p.z)
 return x<=.36&&x>=-180&&z>=-16&&z<37
})
const available=new Set([...world.benches.values()].flat()),walker=new Walker(world)
assert.equal(seats.filter(p=>p.site===catTown.name).length,12)
assert.equal(seats.length,135)
// A chair with an isolated gap beside it would still pass nearBench.
// Flood the free walking space from the centre of the promenade.
const stride=.121,nx=1330,nz=456
const cell=(x,z)=>Math.round((x+159.5)/stride)+Math.round((z+17)/stride)*nx
const location=i=>f.sub(i%nx*stride-159.5,Math.floor(i/nx)*stride-17)
const reach=new Int8Array(nx*nz),stack=[cell(-65,0)]
while(stack.length){
 const i=stack.pop()
 if(reach[i]||i<nx||i>=nx*(nz-1)||i%nx===0||i%nx===nx-1)continue
 reach[i]=-1
 const {x,z}=location(i)
 if(g.inside(x,z)||g.occupied(x,z,.292))continue
 reach[i]=1
 for(const j of [i-1,i+1,i-nx,i+nx])if(!reach[j])stack.push(j)
}
function approach(p,s){
 const k=cell(...atAsh(p.x,p.z))
 for(let radius=0;radius<5;radius++)for(let u=-radius;u<=radius;u++)for(let v=-radius;v<=radius;v++){
  if(Math.max(Math.abs(u),Math.abs(v))!==radius)continue
  const i=k+u+v*nx
  if(reach[i]!==1)continue
  const a=location(i)
  if(nearBench(world,a)===s)return {x:a.x,z:a.z}
 }
}
for(const seat of seats){
 const [u,v,d]=seatApproach(seat)
 const p={x:seat.x+u*d,z:seat.z+v*d}
 assert(available.has(seat),'Unused chair at '+where(seat))
 assert.equal(nearBench(world,p),seat,'Wrong seat at '+where(p))
 const here=approach(p,seat)
 assert(here,'No path from promenade to '+seat.site+' at '+where(p))
 Object.assign(walker.p,here)
 assert(walker.sit(),'Cannot sit at '+where(p))
 assert.equal(walker.seat.site,seat.site)
 walker.stand()
 assert(!walker.seat&&Math.hypot(walker.p.x-here.x,walker.p.z-here.z)<.001)
}
const lotCars=[]
for(const site of calAsh)site.extra?.({lotCars})
assert.equal(lotCars.length,24)
for(const [x,z,a,k,color,y]of lotCars){
 const same=world.lotCars.filter(c=>Math.hypot(c[0]-x,c[1]-z)<.194)
 assert.equal(same.length,1,'Parking conflict at '+where({x,z}))
 assert(g.inside(x,z)||g.occupied(x,z,.289),'Unblocked car at '+where({x,z}))
 const [,w,,run]=specs[k],q=new Frame(null,x,z,a)
 for(const s of [-1,1])for(const t of [-1,1]){
  const [X,,Z]=q.p(s*run/2,0,t*(w/2-.12))
  assert(Math.abs(y-g.height(X,Z))<.008,'Car hovering at '+[where({x:X,z:Z}),y,g.height(X,Z)])
 }
}
console.log({steps,seats:seats.length,patrons:visitors.length,cars:lotCars.length})
