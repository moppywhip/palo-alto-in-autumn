// The El Camino crossings share one small lamp word with the native
// renderer. Exercise both sides, including an entire crossing in traffic.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {ash,atAsh} from '../src/calAshPlan.js'
import {caminoBeacons} from '../src/calOxfordBeacons.js'
import {beaconFrame,beaconSites,college,grant} from '../src/calBeaconCycle.js'
import {collegeWalk,grantWalk} from '../src/calCaminoLanes.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const world=new World(data),{life,nav:g}=world,f=ash(null)
const {hypot,abs,max,min}=Math
const lamps=(word,i)=>word>>>(5*i)&31
const hand=8,red=3,amber=4,walk=16
const combos=new Set()
setPrinter(()=>[0,0,1,1])
for(const lod of [0,1,2]){
 const stats=new Map()
 const nav={
  height:(x,z)=>g.height(x,z),
  disc(x,z,r){
   assert(g.occupied(x,z,.01),'Unregistered post at '+atAsh(x,z))
   assert(!g.acrossLanding(x,z,r+.055),'Post on ramp at '+atAsh(x,z))
   assert(g.skin(x,z)!==1,'Post in traffic at '+atAsh(x,z))
  }
 }
 caminoBeacons({nav,light:{add(){}}},(x,z,draw,row,r)=>{
  const b=new Batch()
  draw(b,row,lod)
  for(let i=0;i<b.vi;i++){
   const m=b.n[i*4+3]&255
   stats.set(m,1+(stats.get(m)||0))
   assert(hypot(b.v[i*5]-x,b.v[i*5+2]-z)<r+.01,'Beacon outside tile at '+atAsh(x,z))
  }
 })
 for(const start of [college,grant])for(let i=0;i<5;i++){
  const count=stats.get(start+i)
  assert(count,'Missing indication '+[start+i,lod])
  if(i>2)assert.equal(count,8,'Two pedestrian faces per crossing')
  else assert.equal(count,stats.get(start),'Red and amber lens count')
 }
}
const roads=life.traffic.filter(l=>l.name==='El Camino Real')
let steps=0,passed=0,t=32
life.traffic=roads
function point(b,s,d=0){return [b.x+s*b.u-d*b.v,b.z+s*b.v+d*b.u]}
for(const [i,ramps]of [collegeWalk,grantWalk].entries()){
 const b=life.beacons[i]
 const bars=roads.map(l=>{
  const stop=l.stops.find(s=>s.beacon===b)
  const [x,z]=atAsh(...l.point(stop.t)),[u,v,U,V]=b.bars[l.side>0?0:1]
  assert(x>u&&x<U&&abs(z-v-(x-u)*(V-v)/(U-u))<.02,'Lane missed limit line')
  return {l,at:stop.t-stop.d*l.side}
 })
 for(const s of [1,-1]){
  const end=s===1?0:b.length
  const sites=beaconSites()
  const enter=(time,dist,offset=0)=>lamps(beaconFrame(sites,time,...point(b,end+s*dist,offset)),i)
  assert.equal(enter(0,-1),hand)
  assert.equal(enter(.49,-1),hand)
  assert.equal(enter(.51,-1,4),hand)
  assert.equal(enter(1,.31),hand|amber)
  assert.equal(enter(1.61,.31),hand)
  assert.equal(enter(6,.31),hand|amber)
  assert.equal(enter(9,.31),hand|red)
  assert.equal(enter(11,.31),walk|red)
  assert.equal(enter(17.73,.31),hand|1)
  assert.equal(enter(18.31,.31),2)
  assert.equal(enter(42,.31),hand)
  assert.equal(enter(47,.31),hand)
  assert.equal(enter(48,-4),hand)
  assert.equal(enter(49,0),hand)
  assert.equal(enter(50,0),hand|amber)

  // Exercise real ramp grades and player collision, including the
  // bicycle wheels one half metre ahead of and behind the player.
  const [u,v]=ramps[s>0?0:1]
  const from=f.sub(u,v)
  assert(data.ramps.some(([x,z])=>hypot(x-from.x,z-from.z)<.002))
  for(const bike of [false,true]){
   const distance=b.length+3.78,start=end-s*1.89,n=Math.ceil(distance/.042)
   const [x,z]=point(b,start),p={x,z}
   g.stream.spawn(p,false)
   for(let j=1;j<=n;j++){
    const D=start+s*distance*j/n,[x,z]=point(b,D),y=g.floor(p)
    life.pedestrianStep(g,p,x-p.x,z-p.z,bike)
    // A straight ramp has a 28 mm toe down to the asphalt.
    assert(abs(g.floor(p)-y)<.029,'Curb lip at '+atAsh(x,z))
    assert(hypot(p.x-x,p.z-z)<.01,'Blocked crossing at '+atAsh(x,z))
    if(bike)for(const d of [-.552,.552])assert(!g.occupied(...point(b,D+d),.236),'Blocked wheel at '+atAsh(x,z))
    steps++
   }
  }
  // Start a driver on each approach. After a steady red, a car may
  // re-enter only after stopping and letting the person reach the kerb.
  for(const {l,at}of bars){
   const seed=l.tracks[0]
   l.tracks=[86,224].map(distance=>({model:seed.model,color:seed.color,pace:14,v:12,at:at-distance*l.side}))
  }
  const dt=1/30
  for(let j=0;j<48*30;j++){
   const elapsed=j*dt,d=min(b.length+4,-1+max(0,elapsed-10)*1.65)
   life.move(dt,t+j*dt,...point(b,end+s*d))
   assert.equal(lamps(life.crossingLamps,1-i),hand)
   const bits=lamps(life.crossingLamps,i)
   combos.add(bits)
   if(elapsed>10&&elapsed<16)assert.equal(bits,walk|red)
   if(elapsed>12&&d<b.length-.4)for(const {l,at}of bars){
    const car=l.tracks[0],gap=(at-car.at)*l.side
    assert(abs(gap)<.031&&car.v<.08,'Lead driver moved during crossing at '+[i,s,j,gap,car.v])
   }
   if(elapsed>43)for(const {l,at}of bars)
    assert((l.tracks[0].at-at)*l.side>7,'Queue did not release')
  }
  passed+=2
  t+=48
 }
}
assert.deepEqual(combos,new Set([hand,hand|amber,hand|red,walk|red,hand|1,2]))
console.log({steps,passed,indications:combos.size})
