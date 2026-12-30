// Check the actual walking surfaces and the two directions of traffic.
// The native driver checks the continuation over the campus terrain.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
globalThis.stanfordDistrict=true
const {World}=await import('../src/world.js')
const {specs}=await import('../src/motors.js')
const {places}=await import('../src/places.js')
const {inside}=await import('../src/mesh.js')
const {campusOutline}=await import('../src/campusBoundary.js')
const {southWalks}=await import('../src/galvezPlan.js')
const {caminoX}=await import('../src/caminoMedian.js')
const {plant,treeHue}=await import('../src/forest.js')
const {signalPhase}=await import('../src/traffic.js')
const w=new World(JSON.parse(readFileSync('geo/world.json')))
const {life,nav}=w
assert.deepEqual(southWalks.market[0],[places[9].x,places[9].z])
for(let [name,line] of Object.entries(southWalks)){
 let last,peak=0
 assert.ok(inside(...line.at(-1),campusOutline))
 for(let i=1;i<line.length;i++){
  let [x,z]=line[i-1],[X,Z]=line[i],k=Math.ceil(Math.hypot(X-x,Z-z)/.05)
  for(let j=0;j<k;j++){
   let a=x+(X-x)*j/k,b=z+(Z-z)*j/k
   if(inside(a,b,campusOutline))break
   assert.ok(!nav.occupied(a,b,.454),name+' obstructed at '+[a,b])
   let y=nav.height(a,b)
   if(last!==undefined)peak=Math.max(peak,Math.abs(y-last))
   last=y
  }
 }
 console.log(name,'largest curb transition',peak.toFixed(3))
 assert.ok(peak<.065,name+' curb')
}
const lanes=life.traffic.filter(l=>l.projectBoth||l.name==='El Camino Real')
assert.equal(lanes.length,3)
// Check the lane edges as well as the origin of each car. Three
// samples per section catch turn pocket noses that clip a wheel.
const trees=w.data.t.filter(([x,z])=>z>182&&z<1404&&Math.abs(x-caminoX(z))<8)
assert.ok(trees.length>35)
let margin=100
for(let t of trees){
 const [x,z]=t
 assert.equal(nav.skin(x,z),0,'tree outside a bed at '+[x,z])
 assert.ok(Number.isFinite(treeHue(t)))
 assert.ok(plant(t,nav.height(x,z)).every(Number.isFinite))
}
for(let l of lanes.filter(l=>l.name==='El Camino Real')){
 for(let i=0;i<l.len;i+=.25){
  const [x,z]=l.point(i),{u,v}=l.street.from(i)
  if(z<182||z>1404)continue
  for(let j of [0,-1.225,1.225]){
   const X=x-j*v,Z=z+j*u
   assert.equal(nav.skin(X,Z),1,'lane leaves road at '+[X,Z])
   assert.ok(!nav.occupied(X,Z,.12),'lane blocked at '+[X,Z])
  }
  for(let [a,b,,,,dia]of trees)margin=Math.min(margin,Math.hypot(a-x,b-z)-dia*.5)
 }
}
console.log(trees.length,'median trees. Closest trunk',margin.toFixed(2),'m from lane center')
assert.ok(margin>2.3)
let gates=[]
for(let lane of lanes){
 let {side,stops}=lane
 for(let s of stops){
  const [x,z]=lane.point(s.t-s.d*side)
  if(x< -530||x> -467||z<656||z>745)continue
  assert.ok(s.signal)
  gates.push({lane,s,held:new Set(),passed:new Set(),x,z})
 }
}
assert.equal(gates.length,4)
life.traffic=lanes
let closest=10,travel=0
const hz=Number(process.argv[2])||24
const dt=1/hz
function separation(a,b){
 const half=(c,u,v)=>Math.abs(c.u*u+c.v*v)*c.L+Math.abs(c.v*u-c.u*v)*c.W
 const axis=(u,v)=>Math.abs((a.x-b.x)*u+(a.z-b.z)*v)-half(a,u,v)-half(b,u,v)
 return Math.max(axis(a.u,a.v),axis(-a.v,a.u),axis(b.u,b.v),axis(-b.v,b.u))
}
let clearance=100
for(let n=0;n<hz*456;n++){
 const time=n*dt
 life.move(dt,time,-472,655)
 for(let {lane:l,s,held,passed}of gates){
  for(let [i,c]of l.tracks.entries()){
   const ahead=(s.t-c.at)*l.side-s.d
   if(ahead>1||ahead< -1)continue
   if(signalPhase(time,true)===0&&signalPhase(time,false)===0&&c.v<.07)held.add(i)
   if(c.v>.05&&ahead<-.00001&&ahead>=-c.v*dt-.00001&&time>20){
    passed.add(i)
    assert.ok(signalPhase(time,l.along)!==0,'ran red at '+[time,ahead,c.v,...l.point(c.at)])
   }
  }
 }
 const cars=[]
 for(let l of lanes)for(let [i,c]of l.tracks.entries()){
  const [x,z]=l.point(c.at)
  if(time>20&&x> -533&&x< -457&&z>640&&z<750){
   const {u,v}=l.street.from(c.at)
   const [L,W]=specs[c.model],car={x,z,u,v,L:L/2,W:W/2}
   for(let other of cars){
    const gap=separation(car,other)
    clearance=Math.min(clearance,gap)
    assert.ok(gap>.04,'traffic conflict at '+[x,z,other.x,other.z,time,gap])
   }
   cars.push(car)
  }
  const next=l.tracks[(i+1)%l.tracks.length]
  closest=Math.min(closest,(next.at-c.at+l.len)%l.len)
  if(l.projectBoth)travel+=c.v*dt
 }
}
for(let {x,z,held,passed}of gates){
 console.log('Signal',Math.round(x),Math.round(z),'wait',held.size,'pass',passed.size)
 assert.ok(held.size&&passed.size)
}
console.log('Minimum body clearance',clearance.toFixed(3),'m')
console.log('Vehicle spacing',closest.toFixed(3),'m over',Math.round(travel),'m of traffic')
assert.ok(closest>5.86)
assert.ok(travel>52000)
