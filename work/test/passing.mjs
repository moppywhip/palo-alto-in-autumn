// Exercise the collision and camera code on the actual University footway.
// Keep the moving people in the simulation, including anyone behind the lens.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {passPeople,passingSpace,walkClear} from '../src/passing.js'
import {walk,seated,stool,supper,dining} from '../src/pose.js'
import {targets} from '../src/directory.js'
const distance=(x,z,X,Z)=>Math.hypot(x-X,z-Z)
const floor={floor:()=>0,move(p,dx,dz){p.x+=dx;p.z+=dz}}
const next={x:0,z:0},ahead={x:.605,z:0,y:0,r:.296}
const otherSide=[{...ahead,y:3}]
assert.deepEqual(passPeople(floor,next,.125,0,otherSide),[.125,0])
assert.deepEqual(passPeople(floor,next,-.075,0,[ahead]),[-.075,0])
assert.equal(passPeople(floor,next,.075,0,[ahead])[0],0)
const barrier={...floor,move(p){Object.assign(p,{x:.12,z:0,cut:true,below:true,bridge:2})}}
const first={x:0,z:0,cut:null,below:false,bridge:null}
walkClear(barrier,first,.01,.03,[ahead])
assert.deepEqual(first,{x:0,z:0,cut:null,below:false,bridge:null})
const wheel={passers:[]}
passingSpace(wheel,0,0,0,Math.PI/2,.3,.477)
assert.equal(wheel.passers.length,3)
assert(Math.abs(wheel.passers[2].z-.477)<.0001)

const world=new World(JSON.parse(readFileSync('geo/world.json')),null)
const life=world.life,crowd=life.crowd,w=new Walker(world),p=w.p
const seatedActs=[seated,stool,supper,dining]
const standing=[...crowd.static,...crowd.shoppers].filter(a=>!seatedActs.includes(a.act))
assert(standing.length>12)
let timeline,nearBody,nearEye,slips,contact,steps=0
const emit=crowd.emitPose
crowd.emitPose=function(scene,a,x,y,z,yaw,speed,time,...rest){
 emit.call(this,scene,a,x,y,z,yaw,speed,time,...rest)
 if(seatedActs.includes(a.act)||a.k===118||Math.abs(y-w.height)>.77)return
 const gap=distance(x,z,p.x,p.z)
 if(gap>7)return
 const past=timeline.get(a)
 if(a.act===walk&&past&&time>past[2]&&time-past[2]<.05){
  const rate=distance(x,z,past[0],past[1])/(time-past[2])
  slips=Math.max(slips,rate)
 }
 timeline.set(a,[x,z,time])
 if(a.k>=114&&a.k<=117)return // dogs have a shorter capsule
 nearBody=Math.min(nearBody,gap)
 const eye=w.follow.camera
 nearEye=Math.min(nearEye,distance(x,z,eye.x,eye.z))
 steps++
}
function run(x,z,a,start,seconds,hz,{bike=false,pan=0,tilt=0,pitch=.15}={}){
 w.go({x,z,a,b:pitch})
 w.follow.enabled=true;w.bike=bike
 nearBody=nearEye=100;slips=contact=0
 timeline=new Map()
 const frames=seconds*hz
 let last=0
 for(let j=-1;j<frames;j++){
  if(j>=0){
   const u=(j+1)/frames,s=u*u*(3-2*u)
   w.aim(pan*(s-last),tilt*(s-last))
   last=s
   w.stepFrame(1/hz,0,1,false)
  }
  life.passers.length=0;life.count=0
  crowd.update(life,p.x,p.z,start+j/hz,1/hz)
  for(const q of life.passers)if(distance(q.x,q.z,p.x,p.z)<.88)contact++
 }
 const detail=JSON.stringify({x,z,a,start,seconds,hz,slips,nearBody,nearEye,contact,end:[p.x,p.z]})
 assert(nearBody>.52,detail)
 assert(slips<4,detail)
 return detail
}
const street=run(37.19,-9.474,-.003,77.54,5,60,{pan:.046,tilt:.088,pitch:.197})
assert(nearBody>1&&nearEye>1.2&&p.x>47.3,street)
let meetings=0
for(const time of [50,57,76,101,122]){
 for(const [x,z,a=0] of [[30.65,-10.544],[39.617,-10.954],[49.916,-9.57,Math.PI],[-19.21,10.267]]){
  run(x,z,a,time,6,30);meetings+=contact
 }
 run(30.65,-9.677,0,time,5,40,{bike:true})
}
assert(meetings>180&&steps>2000,[meetings,steps].join(' '))
console.log(steps,'observations,',meetings,'close passes. Theatre',street)

// Visit each closest point along the smoothed route. The University
// sidewalk goes beneath both platforms. Carry the walker's actual
// ground layer into the crossing and check the full height of a person.
for(const id of ['creek','village','lincoln','paly']){
 w.bike=false;w.go(0)
 assert(w.guide(targets.findIndex(t=>t.id===id)),id)
 const line=w.trail.line,feet={...p}
 let near=Infinity,underStation=false
 for(let j=1;j<line.length;j++){
  const [x,z]=line[j-1],[X,Z]=line[j],dx=X-x,dz=Z-z,len=Math.hypot(dx,dz)
  const checks=[]
  for(const q of standing){
   const u=q.x-x,v=q.z-z
   if(Math.abs(u)>len+1||Math.abs(v)>len+1)continue
   const t=Math.min(1,Math.max(0,(u*dx+v*dz)/(len*len||1)))
   const gap=Math.hypot(u-t*dx,v-t*dz)
   if(gap<1)checks.push({t,q,gap})
  }
  let from=0
  checks.sort((a,b)=>a.t-b.t)
  checks.push({t:1})
  for(const {t,q,gap} of checks){
   const steps=Math.max(1,Math.ceil((t-from)*len/.19))
   for(let k=1;k<=steps;k++){
    const s=from+(t-from)*k/steps
    world.nav.move(feet,x+s*dx-feet.x,z+s*dz-feet.z)
   }
   from=t
   assert(distance(feet.x,feet.z,x+t*dx,z+t*dz)<.025,`${id} blocked on leg ${j}`)
   if(feet.cut?.street==='University Avenue'&&world.nav.floor(feet)<-5)underStation=true
   if(!q)continue
   const vertical=Math.abs(q.y-world.nav.floor(feet))
   if(vertical>2.1)continue
   near=Math.min(near,gap,distance(q.x,q.z,feet.x,feet.z))
  }
 }
 if(id==='village')assert(underStation,'Expected to walk beneath the station')
 assert(Number.isFinite(near)&&near>.666,id+' '+near)
}
