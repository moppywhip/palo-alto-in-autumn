import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {nearBench,seatApproach} from '../src/benches.js'
import {Stride,transform} from '../src/pose.js'
import {abs,cos,sin,hypot,pi} from '../src/palette.js'

const w=new World(JSON.parse(readFileSync('geo/world.json')),null)
const g=w.nav,c=w.life.crowd,p=new Walker(w),f=p.follow
const all=new Set([...w.benches.values()].flat())
const sites={},stationary=[...c.static,...c.patrons]
function standAt(s,d=.93){
 const deck=s.layer?{layer:s.layer,y:s.base}:null
 if(s.aisle){
  const [u,v,reach]=seatApproach(s)
  p.go({deck,x:s.x+u*reach,z:s.z+v*reach,a:s.center+pi,b:-.08})
  return
 }
 if(s.walkBehind)d=-d
 p.go({deck,x:s.x+s.u*d,z:s.z+s.v*d,a:s.center+pi,b:-.08})
}
let stances=0,guests=0,northernParks=0,backs=0
assert(all.size>=390)
assert(c.static.filter(a=>a.support?.bench).length>=49)
for(const s of g.seatRows){
 if(!all.has(s))continue
 const {x,z,u,v,base,site}=s,plane=g.above(s.layer)
 sites[site]=(sites[site]||0)+1
 if(!s.aisle&&z< -580)northernParks++
 for(const a of stationary){
  if(abs(a.y-base)>1.57)continue
  assert(hypot(x-a.x,z-a.z)>=.68)
  assert(hypot(x+u*.515-a.x,z+v*.515-a.z)>=.644)
 }
 standAt(s)
 const before={...p.p}
 assert.equal(p.bench,s)
 assert(!p.auditorium)
 assert(!plane.inside(p.p.x,p.p.z)&&!plane.occupied(p.p.x,p.p.z,.281))
 if(s.layer)assert.notEqual(nearBench(w,{...p.p,deck:null}),s,'seat on another floor')
 for(const tag of ['cut','terrace','below','lift'])assert(!nearBench(w,{...p.p,[tag]:true}))
 const rear=s.walkBehind?-.94:.94
 const back=nearBench(w,{x:x-u*rear,z:z-v*rear,deck:before.deck})
 assert.notEqual(back,s)
 if(!back)backs++
 else{
  // At paired rows the back of one seat can be in front of another.
  const dx=x-u*rear-back.x,dz=z-v*rear-back.z
  const [du,dv]=seatApproach(back)
  const approach=dx*du+dz*dv
  assert(approach>.41&&hypot(dx,dz)<1.62)
 }
 f.enabled=true
 assert(p.sit())
 assert.deepEqual(p.p,before)
 assert(!p.trail&&!p.bike)
 // These four chairs also register with table service. The player
 // should get one order prompt and return to the same free aisle.
 if(s.odori){
  assert.equal(p.seat.site,'odori')
  assert.equal(p.seat.table.id,s.odori)
  assert.equal(p.seat.raise,s.raise)
  assert.equal(p.seat.packOffset,s.packOffset)
  assert(hypot(p.seat.x-x+.038*u,p.seat.z-z+.038*v)<.001)
  for(const orbit of [false,true,false]){
   p.seat.orbiting=orbit
   f.reset()
   for(let j=0;j<12;j++){
    p.aim(.224,.14*cos(pi*j/6))
    p.stepFrame(1/60,0,0)
    const cam=f.camera
    assert.equal(f.active,orbit)
    assert(Number.isFinite(cam.x+cam.y+cam.z+cam.a+cam.b))
    assert(hypot(cam.x-x,cam.y-base-1.162,cam.z-z)<5.19)
    stances++
   }
  }
  p.p.fov=27
  p.stepFrame(.015,0,0,false,1,true)
  assert(!f.active&&f.camera.fov===27)
  p.p.fov=before.fov
  assert(!p.sit())
  assert.deepEqual(p.p,before)
  continue
 }
 assert.deepEqual(p.seat.site,site)
 for(let j=0;j<12;j++){
  p.aim(j?pi/6:0,.211*cos(2*pi*j/12))
  p.stepFrame(1/60,0,0)
  const cam=f.camera
  assert(f.active&&Number.isFinite(cam.x+cam.y+cam.z+cam.a+cam.b))
  assert(hypot(cam.x-x,cam.y-base-1.162,cam.z-z)<5.19)
  assert(p.seat&&p.velocity===0&&!p.footfall)
  stances++
 }
 // Sample actual player joints in each location. The pack must leave
 // the shoulders and sit squarely on the pavement beside the shoes.
 const framing=globalThis.cameraLimit
 globalThis.cameraLimit=()=>1
 p.aim(0,-p.seat.b)
 for(let t=0;t<24;t++)p.stepFrame(1/60,0,0)
 const draws=[]
 c.used=0
 f.emit({count:0,stream:[],crowd:c,push(...args){draws.push(args)}},53.913)
 assert.equal(draws.length,1)
 assert.deepEqual(draws[0].slice(0,5),[64,s.x,s.base+.001,s.z,s.center])
 assert.equal(c.used,2*Stride)
 const bag=transform(c.joints,15,[-.18,.949,0])
 // Wider picnic-table slabs leave the bag farther down the bench.
 const offset=s.packOffset??(s.aisle?.467:.383)
 // The cafe counter stools leave a narrower gap between legs. Check
 // the actual bag contact below as well as the intended side spacing.
 if(site==='The Good Salad')assert(s.walkBehind&&s.aisle&&offset===.35)
 else if(site==='Pop Tea Bar')assert(s.aisle&&offset===.454)
 // The single seats in the dog runs leave the pack beside the
 // rider's feet. The picnic tables use a wider aisle instead.
 else if(site==='Peers Park'&&s.packOffset!==undefined)assert.equal(offset,s.aisle?.708:.476)
 else if(s.packOffset!==undefined)assert(s.aisle&&offset>=.467&&offset<.80)
 assert(abs(bag[0]-(s.aisle?.091:.586))<.001&&abs(abs(bag[2])-offset)<.001)
 if(s.aisle)assert(!plane.occupied(x+bag[0]*u-bag[2]*v,z+bag[0]*v+bag[2]*u,.141))
 const floor=(X,Z)=>plane.floor({x:x+X*u-Z*v,z:z+X*v+Z*u})-base
 assert(abs(bag[1]-floor(bag[0],bag[2]))<.008)
 for(const j of [0,1]){
  let d=j*2-1,a=6*j,z=.194*d
  let hand=transform(c.joints,a+8,[0,.843,z])
  let cuff=transform(c.joints,a+7,[0,.843,z])
  assert(hypot(...hand.map((v,i)=>v-cuff[i]))<.002)
  let knee=transform(c.joints,a+3,[.084,.593+d*.016,.089*d])
  let palm=transform(c.joints,a+8,[0,.751,z])
  assert(hypot(...palm.map((v,i)=>v-knee[i]))<.054)
 }
 globalThis.cameraLimit=framing
 if(sites[site]===1){
  const [n,stream,joints,size]=w.life.frame(p.p.x,p.p.z,56.21,f)
  const off=(n-1)*16
  assert.equal(stream[off],64)
  assert(joints.subarray(0,size).every(Number.isFinite))
  guests+=n
 }
 p.p.fov=27
 p.stepFrame(.015,0,0,false,1,true)
 assert(!f.active&&f.camera.fov===27)
 assert(abs(f.camera.y-base-1.236-s.raise)<.001)
 assert(f.camera.x===x&&f.camera.z===z)
 p.p.fov=before.fov
 p.sit();p.stepFrame(.015,0,0)
 assert(!p.seat&&f.active&&abs(p.p.x-before.x)<.001&&abs(p.p.z-before.z)<.001)
 f.enabled=false
 p.sit();p.stepFrame(.015,0,0)
 assert(p.seat&&!f.active)
 p.stepFrame(.015,0,1)
 assert(!p.seat&&hypot(p.p.x-before.x,p.p.z-before.z)<.02)
}
assert(sites['Taro San Japanese Noodle Bar']>=12,'tables inside and on Clarion Court')
assert(sites['Hummus Mediterranean Kitchen']>=14,'olive banquettes and patio')
assert(sites['Pottery Barn']>=16,'both floors of the sofa displays')
assert(sites['Blue Bottle Coffee']>=3,'reach the window tables from the inside aisle')
if(w.data.oldPaloAlto)assert.equal(sites['Odori Sushi'],4,'Both booths and both sushi stools')
if(w.data.oldPaloAlto)assert.equal(sites['Lowell little library'],2,'Both cushions face Bryant from the verge')
assert(sites['Pacific Catch']>=18,'counter aisles and terrace seating')
assert(sites['Dumpling Time']>=14,'main room and pergola')
for(const [layer,min]of [38,12,28].entries()){
 const seats=[...all].filter(s=>s.site==='RH Palo Alto'&&(s.layer||0)===layer)
 assert(seats.length>=min,'RH open seating on level '+(layer+1))
}
assert(sites.Zaytinya>=22,'terrace, dining room and bar')
assert(sites.Kappo>=1,'unoccupied stool at the glass end of the counter')
assert(sites['NM Café']>=11,'third floor café')
assert(sites['The Melt']>=17,'pergola and dining chairs')
assert(sites['Sushi Roku']>=23,'free aisle seats at both patios and inside')
assert(sites.University>=33&&sites['Lytton Plaza']>=4&&sites.Varsity===8)
assert(sites.Paly>=12&&sites.Tower&&sites.Stadium&&northernParks>=9)
assert(sites.Depot>=5&&sites.Northbound&&sites.Caltrain>=8)
assert([...all].some(s=>abs(s.x+174)<.5&&abs(s.z+659.1)<.4))
// A short clearance behind the seat should switch shoulder just once,
// and switching to eye level should still face the original view.
let s=all.values().next().value
standAt(s)
let calls=0
globalThis.cameraLimit=(x,y,z,dx,dy,dz)=>{
 calls++
 return dx*s.u+dz*s.v< -1?.22:1
}
f.enabled=true
p.sit();p.stepFrame(.016,0,0)
assert(abs(p.seat.orbit)>1.1&&calls>2)
let initial=calls
p.stepFrame(.016,0,0)
assert.equal(calls,initial+1)
f.enabled=false;p.stepFrame(.016,0,0)
assert.equal(f.camera.a,s.center)
p.go(0)
assert(!p.seat)
delete globalThis.cameraLimit
console.log({sites,count:all.size,stances,backs,northernParks,guests})
