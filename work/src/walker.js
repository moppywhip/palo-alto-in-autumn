import {stepAboard,walkTrain,trainSeat,platformLens,freeToWalk} from './caltrainRide.js'
import {platformAt,openDoors,takeShuttle,rideFrame,alight} from './shuttleRide.js'
import {crossingPace} from './guideCars.js'
import {tunnelBend,tunnelTurns} from './calUnderCamera.js'
import {circlePace} from './circleTraffic.js'
import {planPass,walkingPace,bicycleGap} from './guidePassing.js'
import {board,carry,inCar,resetLift} from './graduateLift.js'
import {churchFloor} from './memorialChurch.js'
import {towerRoom,towerCar,boardTower,carryTower} from './hooverLift.js'
import {targetsFor} from './directory.js'
import {auditorium,filmSeat} from './aquariusPlan.js'
import {playKeys} from './keyboardPose.js'
import {nearBench} from './benches.js'
import {Service,nearbyTable} from './dining.js'
import {Follow} from './follow.js'
import {Paths,approach,delta,distance} from './walk.js'
import {placesFor,paly,closest} from './places.js'
import {district,withinMap} from './grounding.js'
import {passageAt,isOver} from './under.js'
import {clamp,cos,sin,min,hypot,abs,pi} from './palette.js'
export class Walker{
 constructor(world){
  this.world=world;this.g=world.nav
  this.places=placesFor(world.data)
  this.targets=targetsFor(world.data)
  this.planner=new Paths(this.g);this.service=new Service()
  this.p={x:0,z:0,a:0,b:0,y:0,cut:null,fov:62}
  this.trail=null;this.guiding=false;this.bike=false;this.steady=false;this.dismount=0
  this.t=0;this.dist=0;this.traveled=0;this.step=0;this.lookWait=0;this.speed=0
  this.go(0)
  this.follow=new Follow(this)
 }
 resetSpeed(){
  this.dx=0;this.dz=0;this.speed=0
 }
 stop(){
  this.stand();this.trail=null;this.guiding=false;this.goal=null;this.resetSpeed()
 }
 go(idx){
  const goal=typeof idx==='number'?this.targets[idx]:idx
  let {x,z,a,b}=goal
  const p=this.p;const psg=passageAt(x,z)
  if(this.seat?.shuttle)alight(this,true)
  this.arrivedByBus=null;this.trainExit=null;this.trainFocus=0
  this.stop();this.lookWait=0;this.endLook=0;this.dismount=0
  resetLift(this,goal.terrace)
  Object.assign(p,{x,z,a,b,campusGround:null,deck:goal.deck??null,cut:psg&&(!isOver(x,z)||goal.under||goal.lower)?psg:null})
  this.g.stream?.spawn(p,goal.lower)
  this.g.shift(p,0,0)
  this.height=this.g.floor(p);p.y=this.height+1.636
  this.follow?.reset()
 }
 guide(idx=this.places.indexOf(paly)){
  this.stand()
  const goal=this.targets[idx]
  if(this.trail&&this.goal===goal&&this.trail.active){
   this.trail.active=false;this.guiding=false
   this.resetSpeed()
   return 2
  }
  const a=this.p
  let tr=this.goal===goal&&this.trail&&!this.trail.active&&distance([a.x,a.z],this.trail.point(this.trail.at))<.46?this.trail:null
  if(!tr)tr=this.planner.build(a,goal,goal.id==='paly')
  if(!tr)return 0
  if(this.g.city?.oldPaloAlto){
   const turns=tunnelTurns(tr,a)
   if(turns.length)tr.tunnels=turns
  }
  tr.active=true;this.trail=tr;this.guiding=true;this.goal=goal
  this.lookWait=0;this.endLook=0
  this.resetSpeed()
  return 1
 }
 get auditorium(){return auditorium(this.p.x,this.p.z)}
 get table(){return this.seat?(this.seat.table?this.seat:null):nearbyTable(this.p)}
 get platform(){return platformAt(this)}
 get boarding(){return !!openDoors(this,this.platform)}
 get riding(){return this.seat?.shuttle?this.seat.to:0}
 get bench(){return this.seat?.shuttle?null:this.seat?.site&&!this.seat.table?this.seat:nearBench(this.world,this.p)}
 stand(){
  if(!this.seat)return
  if(this.seat.shuttle){alight(this);return}
  this.seat=null
  this.follow.reset()
 }
 sit(){
  if(this.seat?.walk&&trainSeat(this))return true
  if(this.seat){this.stand();return false}
  const platform=this.platform
  if(platform)return takeShuttle(this,platform)
  let seat=filmSeat(this.p.x,this.p.z)
  if(!seat){
   const q=this.table||this.bench
   if(!q)return false
   seat=q.table?this.service.sit(q,this.p.fov):{...q,a:q.center,b:q.tilt??-.055,y:q.base+1.236+q.raise,fov:this.p.fov}
   if(seat.instrument)seat.b=-.62
   this.bike=false
  }
  // Stay in the aisle or on the pavement. Don't route through a solid
  // backrest when the player opens the map or joins a walk directly.
  this.stop();this.seat=seat;this.endLook=0;this.velocity=0
  this.follow.reset()
  return true
 }
 aim(da,db){
  if(this.seat){
   let v=this.seat
   if(v.table&&(da||db))v.focus=null
   if(v.shuttle){
    v.a=delta(v.a+da)
    v.b=clamp(v.b+db,-1.195,v.exterior?-.067:1.214)
    return
   }
   const limit=v.site?((v.table?v.orbiting:this.follow.enabled)?pi:1.493):1.12
   v.a=v.center+clamp(delta(v.a-v.center+da),-limit,limit)
   v.b=clamp(v.b+db,v.table?-1.49:-1.08,1.34)
   return
  }
  const p=this.p
  if(da||db){
   p.a=delta(p.a+da);p.b=clamp(p.b+db,-1.472,1.472)
   this.lookWait=2.83;this.endLook=0
  }
 }
 stepFrame(dt,x,z,jog,pace=1,photo=false){
  let p=this.p,nav=this.g
  this.t+=dt
  const oldX=p.x,oldZ=p.z
  this.arrival=null;this.footfall=false;this.notice=''
  if(this.seat?.shuttle?.caltrain){
   if((x||z)&&!this.seat.walk)freeToWalk(this)
   if(this.seat.walk)return walkTrain(this,dt,x,z,jog,photo)
  }
  if(this.seat?.shuttle){
   if((x||z)&&!this.seat.shuttle.caltrain&&this.seat.shuttle.door>.856)this.stand()
   else{
    rideFrame(this,dt,photo)
    if(this.seat)return
    x=z=0
   }
  }
  if(this.arrivedByBus){
   this.notice='Arrived at '+this.arrivedByBus
   this.arrivedByBus=null
  }
  if(x||z)this.stand()
  this.service.advance(dt,p,this.seat)
  if(this.seat){
   const v=this.seat
   if(v.table)this.service.camera(v,dt,photo,p.fov)
   else if(v.instrument){playKeys(v,dt);v.fov=photo?p.fov:65}
   else if(v.site)v.fov=p.fov
   const portrait=v.table&&v.orbiting
   this.follow.solve(dt,!!v.site&&(v.instrument||v.table?v.orbiting:this.follow.enabled&&!photo),photo)
   if(photo&&portrait){
    const cam=this.follow.camera
    const crop=Math.tan(p.fov*pi/360)/Math.tan(pi/6)
    cam.fov=Math.atan(Math.tan(cam.fov*pi/360)*crop)*360/pi
   }
   if(!v.site){
    Object.assign(this.follow.camera,v)
    if(photo)this.follow.camera.fov=p.fov
   }
   return
  }
  if((x||z)&&this.trail)this.stop()
  if(p.lift){
   if(p.lift.tower)carryTower(this,dt,photo)
   else carry(this,dt,photo)
   return
  }
  this.lookWait-=dt
  const lerp=(host,target,speed)=>approach(host,target,speed,dt)
  if(this.guiding&&!photo){
   const t=this.trail
   let target=this.bike?(jog?12.2:8.4):(jog?6.3:[1.8,3.22,5.12][pace])
   // Roll slowly past the staggered rails and platform switchbacks.
   if(t.tunnels)target+=tunnelBend(t)*(min(target,2.586)-target)
   const previous=this.speed
   const permitted=circlePace(t,p,this.world.life?.shuttles,target,this.world.life?.traffic)
   const crossing=crossingPace(t,this.world.life?.traffic,target,this.bike)
   this.speed=min(permitted,crossing,lerp(this.speed,Math.min(target,1.2+t.left*1.45),5.34))
   const passers=this.world.life?.passers
   planPass(t,nav,p,passers,this.speed,this.bike,dt)
   this.speed=walkingPace(t,nav,p,passers,this.speed,dt,previous,this.bike,this.follow.yaw)
   if(this.bike&&passers?.length)this.speed=bicycleGap(t,nav,p,passers,this.speed,dt,this.follow.yaw)
   t.advance(nav,p,this.speed*dt)
   if(this.lookWait<=0){
    let [a,b]=t.gaze(this.speed),rate=Math.min(4.4,1.27-this.lookWait*2)
    p.a=delta(p.a+lerp(0,delta(a-p.a),rate));p.b=lerp(p.b,b,rate*.77)
   }
   if(t.finished){
    let end=this.goal;this.arrival=end;this.endLook=1.48;this.final=end;this.stop()
   }else if(t.stalled>.535){
    const goal=this.goal
    this.stop()
    if(!this.guide(this.targets.indexOf(goal)))this.notice='Move onto the sidewalk to join the route'
   }
  }else{
   let target=this.bike?(jog?12.2:8.4):(jog?6.11:this.follow.enabled?2.156:2.72)
   if(photo)target*=.563
   let X=(z*cos(p.a)-x*sin(p.a))*target,Z=(z*sin(p.a)+x*cos(p.a))*target
   const rate=(x||z)?this.bike?4.8:13.8:this.bike?9.516:19.6
   this.dx=lerp(this.dx,X,rate);this.dz=lerp(this.dz,Z,rate)
   if(abs(this.dx)+abs(this.dz)<.0008)this.dx=this.dz=0
   if(this.dx||this.dz){
    const life=this.world.life,speed=hypot(this.dx,this.dz)
    if((x||z)&&!this.bike&&stepAboard(this,dt,photo))return
    const turn=(x||z)&&!photo?nav.deflection(p,this.dx/speed,this.dz/speed,speed):0
    const c=cos(turn)*dt,s=sin(turn)*dt
    const u=this.dx*c-this.dz*s,v=this.dx*s+this.dz*c
    if(!p.terrace&&!p.below&&(life?.nearby?.length||life?.passers?.length))
     life.pedestrianStep(nav,p,u,v,this.bike)
    else nav.move(p,u,v)
   }
   this.speed=hypot(this.dx,this.dz)
   if(this.endLook>0&&!(x||z)&&this.lookWait<=0){
    this.endLook-=dt;p.a=delta(p.a+lerp(0,delta(this.final.a-p.a),4.1));p.b=lerp(p.b,this.final.b,4.1)
   }
  }
  let length=hypot(p.x-oldX,p.z-oldZ)
  this.velocity=lerp(this.velocity||0,length/dt,11)
  this.traveled+=length
  this.dist+=length/(jog?1.538:1.12)
  if(this.dist>=this.step+1){
   this.step=Math.floor(this.dist)
   this.footfall=!this.bike
  }
  if(this.bike&&(towerRoom(p)||churchFloor(p))){
   this.bike=false;this.resetSpeed();this.dismount=.123
   this.notice=churchFloor(p)?'On foot  ·  Memorial Church':'On foot  ·  Hoover Tower'
  }
  const cabin=towerCar(p)
  if(cabin||this.liftLock==='tower')boardTower(this)
  else if(inCar(p)||this.liftLock)board(this)
  let y=nav.floor(p)
  this.height=lerp(this.height,y,14.33)
  let amplitude=(this.steady||photo?0:1)*clamp(this.velocity/2)
  let walk=this.bike?.004*sin(this.dist*1.91):.019*sin(this.dist*pi*2)+.006*cos(this.dist*pi)
  if(this.dismount)this.dismount=this.dismount<.0001||this.bike?0:lerp(this.dismount,0,13.8)
  p.y=this.height+(this.bike?1.759:1.636+this.dismount)+walk*amplitude
  this.follow.solve(dt,this.follow.enabled&&!photo&&!inCar(p)&&!cabin)
  platformLens(this,dt)
  const data=this.g.city
  if(!withinMap(p.x-.34,p.z,data)||!withinMap(p.x+.34,p.z,data)||
     !withinMap(p.x,p.z-.34,data)||!withinMap(p.x,p.z+.34,data)){
   if(length<.026&&(x||z)&&this.t>(this.lastBoundary||0)){
    this.notice='Edge of the model · M opens the map'
    this.lastBoundary=this.t+4.5
   }
  }
 }
 get place(){return this.g.here(this.p)}
 get district(){return district(this.p.x,this.p.z,this.world.data)}
 get shot(){return this.seat?.table?this.places.find(p=>p.id===this.seat.site):closest(this.p,true,this.places)}
}
