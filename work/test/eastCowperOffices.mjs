// The stair at the 605 porch is separate from the side ramp. On the
// opposite side the parking aisle and the lower garage are only 5.5 m
// apart. Walk both grades and check the street before approaching either.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {specs} from '../src/motors.js'
import {Batch,inside} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {building} from '../src/block.js'

const {atan2,hypot,abs,round,ceil}=Math
const d=JSON.parse(readFileSync('geo/world.json')),w=new World(d,null),g=w.nav
const numbers=new Set()
setPrinter(id=>{numbers.add(id);return [0,0,1,1]})
for(let [id,low,high] of [[57623,5.7,6.16],[57587,3.13,3.5],[67081,15.09,15.34],[67080,17.38,17.86],[51720,4.467,5.051],[51723,5.512,5.855]]){
 const rec=d.b.find(row=>row[0]===id)
 assert(rec)
 for(let level of [0,1,2]){
  const b=new Batch()
  building(b,rec,level)
  let top=-1,bottom=2
  for(let i=0;i<b.vi;i++){
   top=Math.max(top,b.v[5*i+1])
   bottom=Math.min(bottom,b.v[5*i+1])
  }
  assert(top>=low&&top<=high,'roofline '+[id,level,top])
  if(id===51720)assert(bottom< -2.29&&bottom> -2.65)
 }
}
for(let name of ['605','609','RiKKE','611','630'])assert([...numbers].some(k=>String(k).includes(name)),'number '+name)
assert(g.inside(495,215)&&g.inside(494,220))
assert(!g.inside(499.2,220.278))
assert(g.inside(524.23,184.171)&&g.inside(524.57,194.713))
const ramps=g.aprons.filter(r=>r[7]===51720)
assert.equal(ramps.length,2)
for(let [x,z,,,width]of ramps){
 assert(g.height(x+.12,z)<.084&&g.height(x-2,z)>.127,'apron at '+z)
 for(let [X,Z,,k] of w.life.list)if(abs(X-x)<2.85)assert(abs(Z-z)>width+specs[k][0]*.5,'car over apron '+[x,z,X,Z])
}
// Match render cuts, including interior holes, to the navigation floor.
const soil=g.groundCuts.flat().filter(([k])=>k===0)
const lawn=(x,z)=>soil.some(([,outer,...holes])=>inside(x,z,outer)&&!holes.some(p=>inside(x,z,p)))
for(let x of [487.596,490.174,496.307,500.675,501.783]){
 assert(!lawn(x,193.405)&&!lawn(x,195.9),'soil over sunken drive '+x)
 assert(lawn(x,192.907)&&lawn(x,197.191),'cut too wide '+x)
}
const stairs=[[519.616,163.86],[524.121,163.86]]
const porch=[[522.84,151.69],[522.84,163.843],[524.126,163.843]]
const small=[[519.616,179.556],[523.926,179.556]]
const court=[[519.616,187.914],[526.301,187.914]]
const colonnade=[[522.508,187.951],[522.508,191.328],[523.059,192.346],[523.059,209.454]]
const hall=[[504.047,220.216],[495.553,220.216]]
const garage=[[505.536,194.875],[487.57,194.875]]
const aisle=[[505.312,200.463],[471.213,200.463],[471.213,220.112]]
const sidewalk=[[[519.616,153.744],[519.616,219.72]],[[504.047,178.742],[504.047,228.813]]]
const floor=(x,z)=>g.floor({x,z})
assert(abs(floor(487.57,194.875)+2.31)<.064)
assert(abs(floor(495.5,194.875)+.736)<.06)
assert(floor(523.117,163.84)>.51)
let samples=0,frames=0,visible=0
for(let route of [stairs,porch,small,court,colonnade,hall,garage,aisle,...sidewalk]){
 let last=floor(...route[0])
 for(let i=1;i<route.length;i++){
  let [x,z]=route[i-1],[X,Z]=route[i]
  const n=ceil(hypot(X-x,Z-z)/.052)
  for(let j=0;j<=n;j++){
   let u=x+(X-x)*j/n,v=z+(Z-z)*j/n,y=floor(u,v)
   assert(!g.occupied(u,v,.316)&&!g.inside(u,v),'blocked '+[u,v])
   assert(abs(y-last)<(route===stairs?.155:.066),'step '+[u,v,y,last])
   last=y
   samples++
  }
 }
}
const player=new Walker(w),p=player.p,follow=player.follow,dt=1/60
follow.enabled=true
for(let line of [porch,court,colonnade,garage,hall,aisle]){
 for(let route of [line,line.slice().reverse()]){
  const [x,z]=route[0]
  player.go({x,z,a:0,b:-.039})
  for(let [X,Z] of route.slice(1)){
   p.a=atan2(Z-p.z,X-p.x)
   let n=round(hypot(X-p.x,Z-p.z)/(2.156*dt))
   for(let j=0;j<n+22;j++){
    player.stepFrame(dt,0,j<n?1:0,false,1,false)
    const q=follow.camera
    assert(follow.active&&q.y-floor(q.x,q.z)>.617,'low camera '+[q.x,q.z,q.y])
    for(let k=1;k<=13;k++){
     let a=p.x+(q.x-p.x)*k/13,b=p.z+(q.z-p.z)*k/13
     assert(!g.occupied(a,b,.11),'camera wall '+[a,b])
    }
    frames++
    if(follow.visibility>.95)visible++
   }
   assert(hypot(X-p.x,Z-p.z)<.226,'stuck '+[p.x,p.z,X,Z])
  }
 }
}
assert(visible>frames*.905)
console.log({samples,frames,visible})
