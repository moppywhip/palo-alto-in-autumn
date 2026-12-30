// Run without the large campus download. Measure the occupied space of
// each moving coach and its orientation at every step, even across zero.
import assert from 'node:assert/strict'

globalThis.stanfordDistrict=true
const {signalPhase}=await import('../src/traffic.js')
const {palmLine,platformSouth,campusOval,driveShuttles,shuttleFleet,coachPose,ovalRun}=await import('../src/marguerite.js')
const {places,closest}=await import('../src/places.js')
const {openDoors,platformAt}=await import('../src/shuttleRide.js')
const {abs,max,hypot,min}=Math

assert(palmLine.length>3410&&palmLine.length<3460)
for(const [s,k] of [[platformSouth,1],[campusOval,2]]){
 const stop=places.find(p=>p.id===(k===1?'circle-p':'oval-p'))
 const {x,z,U,V}=palmLine.pose(s)
 const p={...stop,y:k===1?1.742:6.14,fov:55}
 const w={world:{life:{shuttles:shuttleFleet()}},p}
 assert.equal(closest(p,true).id,stop.id)
 assert.equal(platformAt(w),k)
 assert.equal(openDoors(w,k).s,s)
 const pad=(stop.fz-z)*U-(stop.fx-x)*V
 assert(pad>1.41&&pad<6)
 p.x=x;p.z=z
 assert.equal(platformAt(w),0)
}
const tail=palmLine.pose(palmLine.length-.01),nose=palmLine.pose(.01)
assert(hypot(nose.x-tail.x,nose.z-tail.z)<.026)
assert(nose.U*tail.U+nose.V*tail.V>.9999)
function gap(a,b){
 const dx=b.x-a.x,dz=b.z-a.z,C=abs(a.U*b.U+a.V*b.V),S=abs(a.U*b.V-a.V*b.U)
 return max(max(abs(a.U*dx+a.V*dz),abs(b.U*dx+b.V*dz))-5.96*(1+C)-1.35*S,
  max(abs(a.U*dz-a.V*dx),abs(b.U*dz-b.V*dx))-1.35*(1+C)-5.96*S)
}
for(let dt of [.051,.18]){
 const buses=shuttleFleet(),last=new Map(),arrivals=[0,0]
 let nearest=Infinity
 for(let time=0;time<2400;time+=dt){
  driveShuttles(buses,signalPhase,dt,time,0,0,0,0)
  const active=[]
  for(const b of buses){
   if(b.hold>0)continue
   const pose=coachPose(b)
   if(b.run===ovalRun){
    if(b.atStop&&b.standing===0){
     const k=b.stop.platform
     arrivals[k-1]++
     assert.notEqual(last.get(b),k)
     last.set(b,k)
    }
    if(b.door){
     assert.equal(b.v,0)
     assert([campusOval,platformSouth].includes(b.s))
    }
   }
   for(const p of active){
    if(abs(p.x-pose.x)<18&&abs(p.z-pose.z)<18)nearest=min(nearest,gap(p,pose))
   }
   active.push(pose)
  }
 }
 assert(nearest>.34,`Coaches came too close (${nearest})`)
 assert(min(...arrivals)>23)
 console.log('Line P',dt,'s',arrivals,'arrivals, min clearance',nearest.toFixed(2),'m')
}
