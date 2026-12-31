// Board through an actual stopped bus. Both views and the visible coach
// use one body transform for the frame, even when the sim advances after
// the character, so a rough join in the road can't shake the window.
import {abs,clamp,cos,max,min,mix,sin} from './palette.js'
import {coachPose,palmLine,platformSouth,campusOval} from './marguerite.js'
import {palmPoint} from './palmLine.js'
import {delta} from './walk.js'
import {windowSeat} from './shuttleSeats.js'
import {connected} from './campusBoundary.js'
import {caltrainPlatform,caltrainDoors,boardCaltrain,leaveCaltrain,caltrainFrame} from './caltrainRide.js'

const stops=[
 null,
 {...palmLine.pose(platformSouth),exit:[-280.754,45.337,2.817],name:'University Circle'},
 {...palmLine.pose(campusOval),exit:[...palmPoint(293.36,62.32),3.003],name:'Campus Oval'}
]

export function platformAt(w){
 if(w.world.data?.oldPaloAlto){
  const k=caltrainPlatform(w)
  if(k)return k
 }
 if(!connected||w.seat||w.p.cut||w.p.deck||!w.world.life?.shuttles?.length)return 0
 const {x,z}=w.p
 for(let k=1;k<stops.length;k++){
  const s=stops[k],dx=x-s.x,dz=z-s.z
  if(abs(dx)>14||abs(dz)>14)continue
  const d=dx*s.U+dz*s.V,r=dz*s.U-dx*s.V
  if(d> -7.6&&d<9.78&&r>1.44&&r<(k===2?7.08:8.77))return k
 }
 return 0
}
export function openDoors(w,k){
 if(k>=3)return caltrainDoors(w,k)
 return k&&w.world.life.shuttles.find(b=>b.stop?.platform===k&&b.door>.856)
}
export function takeShuttle(w,k){
 if(k>=3)return boardCaltrain(w,k)
 const bus=openDoors(w,k)||w.world.life.waitForCoach(k)
 if(!bus)return false
 w.stop()
 w.bike=false;w.endLook=0;w.velocity=0
 // Give a passenger a moment to settle before the doors slide closed.
 bus.standing=bus.stop.delay-4.296
 w.seat={site:'marguerite',shuttle:bus,center:0,raise:.026,side:1,
  from:k,to:k===1?2:1,a:1.073,b:-.037,exterior:false,window:[1.073,-.037],street:[-.067,-.22]}
 w.follow.reset()
 rideFrame(w,0,false)
 return true
}
export function switchCoachView(w){
 const r=w.seat
 if(!r?.shuttle)return
 r[r.exterior?'street':'window']=[delta(r.a-r.center),r.b]
 r.exterior=!r.exterior
 const [a,b]=r.exterior?r.street:r.window
 r.a=delta(r.center+a);r.b=b
 w.follow.reset()
}
export function alight(w,jump=false){
 const r=w.seat,bus=r.shuttle
 if(bus.caltrain)return leaveCaltrain(w,jump)
 let k=bus.stop?.platform
 if(!jump&&!k){
  w.world.life.waitForCoach(r.to,bus)
  k=r.to
 }
 bus.passenger=null
 w.seat=null
 if(!jump){
  const [x,z,a]=stops[k].exit
  w.go({x,z,a,b:-.075})
  w.arrivedByBus=stops[k].name
 }
}
export function rideFrame(w,dt,photo){
 const f=w.follow,r=w.seat,bus=r.shuttle
 if(bus.caltrain)return caltrainFrame(w,dt,photo)
 if(bus.stop?.platform===r.to&&bus.standing>=4.28&&!photo){
  alight(w)
  return
 }
 const pose=coachPose(bus),{x,z,y,U,V,a,pitch,bank}=pose
 bus.passenger=pose
 const yaw=delta(r.a-r.center),extra=bus.tilt+pitch
 r.a=delta(a+yaw);r.center=a
 // Second pair of the low floor window seats, ahead of the middle door.
 const {t,l,base}=windowSeat
 r.x=x+t*U-l*V;r.z=z+t*V+l*U
 r.base=y+base+extra*t+bank*l
 w.height=y
 const p=w.p
 Object.assign(p,{x:r.x,z:r.z,y:r.base+1.248,a:r.a,b:r.b,cut:null,campusGround:null})
 const exterior=r.exterior
 f.active=exterior;f.visibility=exterior?1:0;f.ground=r.base;f.speed=f.motion=0;f.yaw=a;f.key=64
 w.bike=false;w.velocity=0
 const cam=f.camera
 if(!exterior){
  // The seat pitches with the floor. A small head stabilization component
  // leaves the horizon legible when the suspension leans in a turn.
  const g=1.491,u=t+.084-extra*g,v=l-bank*g
  Object.assign(cam,{x:x+U*u-V*v,z:z+V*u+U*v,y:r.base+1.271,
   a:r.a,
   b:clamp(r.b+.65*(extra*cos(yaw)+bank*sin(yaw)),-1.28,1.35),
   fov:photo?p.fov:74})
 }else{
  // Orbit above the roof. Check the part beyond the body against the
  // nearby trees, lights and bridge parapets before placing the lens.
  const b=clamp(r.b,-1.195,-.067),u=-cos(r.a)*cos(b),v=-sin(r.a)*cos(b),h=-sin(b)
  const start=1/max(abs(cos(yaw))/6.176,abs(sin(yaw))/1.93)
  const near=min(start/cos(b),2.3/h)+.13
  const d=12.62-near
  const clear=globalThis.cameraLimit?.(x+near*u,y+2.019+near*h,z+near*v,d*u,d*h,d*v)??1
  const safe=clear<0?1:clear
  r.view=min(safe,mix(r.view??safe,safe,1-Math.exp(-dt*3.08)))
  const dist=near+max(1.1,d*r.view)
  Object.assign(cam,{x:x+dist*u,y:y+2.019+dist*h,z:z+dist*v,a:r.a,b,fov:photo?p.fov:61})
 }
}
