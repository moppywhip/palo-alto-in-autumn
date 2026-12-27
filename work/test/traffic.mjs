import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {signalPhase} from '../src/traffic.js'
const w=new World(JSON.parse(readFileSync('geo/world.json')),null)
const {traffic,list}=w.life
console.log(list.length,'parked,',traffic.reduce((s,l)=>s+l.tracks.length,0),'driving')
for(let l of traffic){
 let through=0,tail=0
 for(let i=0;i<l.valid.length;i++)if(!l.valid[i]){
  const [x,z]=l.point(i)
  if(x>=-584&&x<=884&&z>=-344&&z<=1453)through++
  else tail++
 }
 assert.equal(through,0,l.name+' leaves the pavement')
}
let min=1e6,bad=0,frames=0
for(let i=0;i<2500;i++){
 let time=i*.063
 w.life.frame(62,-.91,time)
 for(let l of traffic){
  for(let j=0;j<l.tracks.length;j++){
   let car=l.tracks[j],next=l.tracks[(j+1)%l.tracks.length]
   min=Math.min(min,(next.at-car.at+l.len)%l.len)
   if(!Number.isFinite(car.v+car.at))bad++
  }
 }
 assert.ok(signalPhase(time,true)===0||signalPhase(time,false)===0)
 frames++
}
assert.equal(bad,0);assert.ok(min>5.8)
console.log(frames,'updates, closest spacing in metres',min.toFixed(2))

// Cross both lanes at a midblock, at a light, and near the high school.
// Measure against each rendered vehicle in its own coordinate system,
// including when the camera is placed directly in the path of a queued car.
const {specs}=await import('../src/motors.js')
let overlaps=0,draws=0,yields=0
function cross(x,z,t,allow=false){
 let [n,a]=w.life.frame(x,z,t)
 for(let j=0;j<n*16;j+=16){
  if(a[j+7]!==2)continue
  let [L,W]=a[j]===86||a[j]===87?[11.196,2.568]:specs[a[j]],u=Math.cos(a[j+4]),v=Math.sin(a[j+4])
  let dx=x-a[j+1],dz=z-a[j+3]
  if(Math.abs(dx)+Math.abs(dz)<10)draws++
  assert(Math.abs(dx*u+dz*v)>L*.5+.143||Math.abs(dx*v-dz*u)>W*.5+.143)
 }
 for(let l of traffic){
  for(let car of l.tracks){
   if(car.overlap&&!allow)overlaps++
   if(car.braking&&car.v<.241){
    let [u,v]=l.point(car.at)
    if(Math.hypot(x-u,z-v)<6)yields++
   }
  }
 }
}
let t=160
for(let p of [[328.614,-.044],[21.35,0],[111.44,0],[171.952,0],[340.912,0],[-337.36,823.2]]){
 for(let side of [-1,1])for(let s of [1.828,3.7,8.55]){
  let x=p[0],z=p[1],r=x<0?15:8.8
  let player={x,z:z-r*side}
  // Isolate moving traffic from footway objects on the test transects.
  const nav={move(p,i,j){p.x+=i;p.z+=j},floor(){return 0}}
  for(let a=-r;a<r;a+=s/30){
   cross(player.x,player.z,t+=1/30)
   w.life.pedestrianStep(nav,player,0,s*side/30)
  }
 }
}
assert(draws>0&&yields>0)
assert.equal(overlaps,0,'a crossing entered a vehicle')
// The campus approach extends beyond the walkable area. Select a car
// on the visible part of University for the fast-travel overlap check.
let l=traffic[0],c=l.tracks.find(q=>l.valid[Math.round(q.at)]&&Math.abs(l.point(q.at)[0])<570)
assert(c)
cross(...l.point(c.at),t,true)
assert(c.overlap)
console.log(draws,'nearby cars observed,',overlaps,'overlap frames,',yields,'yield frames')

