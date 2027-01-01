// @ts-check
/** @import {Pose,Passenger,Aboard,RailRide,OnFoot,Approach,Side,Position} from '../types/caltrain.js' */
// Both ways of boarding use the same service clock, car transforms, doors
// and station stop. The window shortcut remains available from the platform.
import {abs,min,max,clamp,cos,sin,pi,mix,smooth,hypot} from './palette.js'
import {delta} from './walk.js'
import {railYaw,railPitch,trainCamera} from './caltrainCamera.js'
import {servicePeriod} from './track.js'
import {calStop} from './caltrainPlan.js'
import {paloStop,service,calTrip,coachPose,saloonPose,trainRange} from './train.js'
import {doorAt,windowPlace,windowSide,windowLean,lowerTable,coachFloor,upperFloor,carOffset,carIndex,
 cabStation,carModel,halfCar,carBay,platformFloor,boardingOffset} from './caltrainLayout.js'
import {stepAlong,walkingFloor,atFoot,windowAt,deckName,transfer,innerLimit,doorClear} from './caltrainWalk.js'

/** @type {Record<number,string>} */
const stations={3:'Palo Alto',4:'California Avenue'}
/** @param {number} k */
const centre=k=>k===3?paloStop:calStop
/** @param {number} k */
const way=k=>k===3?1:-1
/** @param {number} k */
const due=k=>k===3?6:81-calTrip
/** @param {number} t */
const period=t=>t-servicePeriod*Math.floor(t/servicePeriod)
/** @param {Passenger} w @param {number} k */
const local=(w,k)=>{
 const {x,z}=w.p,d=way(k)
 const j=carIndex((z-centre(k))*d,d),c=saloonPose(centre(k),d,j)
 const t=(x-c.x)*cos(c.angle)+(z-c.z)*sin(c.angle)
 const l=(z-c.z)*cos(c.angle)-(x-c.x)*sin(c.angle)
 return {c,t,l,j,s:t<0?-1:1,door:carBay(carModel(j,d)).doorAt}
}
/** @param {Passenger} w */
const railNow=w=>w.world.life.time+(w.world.life.railOffset||0)
/** @param {Passenger} w */
export function caltrainPlatform(w){
 if(!w.world?.data?.oldPaloAlto||w.seat||w.p.cut||w.p.deck)return 0
 const k=w.p.z<1000?3:4
 if(abs(w.p.z-centre(k))>88||w.p.x< -228||w.p.x> -185)return 0
 const {t,l}=local(w,k)
 return abs(t)<9.21&&l>1.979&&l<3.576?k:0
}
// A passenger has to reach the opening before the closing warning.
// Show the wait cue instead of trying to pass through a moving door.
/** @param {Passenger} w @param {number} k */
export function caltrainDoors(w,k){
 if(k!==3&&k!==4||!w.world.data?.oldPaloAlto)return false
 const age=period(railNow(w)-due(k)+10)-10
 if(age< -5.47||age>4.36)return false
 const {t,s,door}=local(w,k)
 return age+abs(t-s*door)/2.887<=4.36
}
/** @param {Passenger} w @param {number} time */
export function caltrainWait(w,time){
 const life=w.world.life,k=caltrainPlatform(w)
 const previous=life.railOffset||0
 if(!k||caltrainDoors(w,k))return previous
 const now=time+previous,age=period(now-due(k))
 const wait=servicePeriod-age
 // The nearest cab starts beyond the train's view distance. If that train
 // is already coming, let the player watch the whole approach.
 const approach=max(42.827,44.5-age)
 if(wait<=44.5)return previous
 // Let an outgoing train continue along the line until it has cleared
 // the station. It cannot meet its replacement even on a late request.
 life.railTailZ=w.p.z
 life.railTail=[]
 for(const d of [-1,1]){
  const run=service(now,d,centre(k))
  if(abs(run.z-centre(k))<trainRange)life.railTail.push({d,previous,z:centre(k),until:time+76})
 }
 life.railOffset=period(previous+wait-approach)
 return life.railOffset
}
// A point expressed in a rigid car frame is first pitched about its
// wheelbase and then yawed to the track chord, as in the vehicle shader.
/** @param {Pose} c @param {number} t @param {number} h @param {number} l */
export function trainPoint(c,t,h,l){
 const u=t-h*c.pitch,U=cos(c.angle),V=sin(c.angle)
 return {x:c.x+u*U-l*V,y:c.y+h+t*c.pitch,z:c.z+u*V+l*U}
}
/** @param {Side} q @param {Passenger} w @returns {Approach[]} */
function entryPath(q,w){
 const {c,t,l,s}=q
 const door=s*doorAt,seat=s*(windowPlace+windowLean),inward=-pi/2
 const approach=.426+abs(t-door)/2.887
 const aisle=s>0?-pi:0,window=s>0?1.267:1.267-pi
 // Positions are measured relative to the moving coach. The head rises
 // over the threshold, passes between the two vestibule partitions, then
 // turns along the free space in front of the pair of cantilevered seats.
 return [
  [0,t,w.p.y-c.y,l,delta(w.p.a-c.angle),w.p.b],
  [approach,door,1.802,2.181,inward,-.126],
  [approach+.506,door,coachFloor+1.505,1.357,inward,-.122],
  [approach+1.031,door,coachFloor+1.591,.143,aisle,-.138],
  [approach+2.024,lowerTable*s,coachFloor+1.605,.044*s,aisle,-.116],
  [approach+2.494,(lowerTable-.112)*s,coachFloor+1.497,.842*s,pi*.5*s,-.247],
  [approach+3.053,seat,coachFloor+1.266,windowSide*s,window,-.036]
 ]
}
/** @param {Passenger} w @param {number} k */
export function boardCaltrain(w,k){
 if(caltrainPlatform(w)!==k||!caltrainDoors(w,k))return false
 const q=local(w,k),{c,s}=q,d=way(k)
 if(q.j!==3){
  const p=startOnFoot(w,k,q)
  p.auto={t:q.t,l:q.l,s:q.s}
  walkTrain(w,0,0,0,false,false)
  return true
 }
 const at=railNow(w),phase=period(at-due(k)+10)-10
 const boarding=entryPath(q,w)
 const center=delta(c.angle+(s<0?pi:0))
 /** @type {RailRide['shuttle']} */
 const bus={caltrain:true,d,door:1,stop:{platform:k},at,until:at+calTrip-phase,z:c.z}
 w.stop()
 w.bike=false;w.endLook=0;w.velocity=0;w.arrivedByBus=null
 w.seat={site:'caltrain',shuttle:bus,center,raise:.023,side:s,
  from:k,to:7-k,window:[1.267,-.036],street:[delta(railYaw(d)-(s<0?pi:0)),railPitch],
  a:delta(center+1.267),b:-.036,exterior:false,boarding,entered:at}
 w.follow.reset()
 caltrainFrame(w,0,false)
 return true
}
/** @param {Passenger} w @param {boolean} [jump] */
export function leaveCaltrain(w,jump=false){
 if(!w.seat)return
 const r=w.seat,bus=r.shuttle,life=w.world.life
 const k=bus.stop?.platform||r.to
 life.railView=null
 w.seat=null
 if(jump)return
 if(!bus.stop){
  life.railOffset=period(bus.until-life.time)
  life.railTail=null
 }
 const at=r.walk?atFoot(r.walk):{j:3,end:r.side}
 const c=saloonPose(centre(k),bus.d,at.j)
 const door=carBay(carModel(at.j,bus.d)).doorAt
 const {x,z}=trainPoint(c,at.end*door,platformFloor,boardingOffset)
 w.go({x,z,a:delta(c.angle+pi/2),b:-.05})
 w.arrivedByBus=stations[k]
}
/** @param {Approach[]} path @param {number} t @param {boolean} leaving */
function walkThrough(path,t,leaving){
 const end=path[path.length-1][0],at=clamp(t,0,end)
 let i=1
 while(i<path.length-1&&path[i][0]<at)i++
 const a=path[i-1],b=path[i],k=(at-a[0])/(b[0]-a[0])
 const pose=[]
 // Monotone cubic interpolation preserves a clear passage around corners.
 for(let j=1;j<=3;j++){
  const slope=(/** @type {Approach} */ a,/** @type {Approach} */ b)=>(b[j]-a[j])/(b[0]-a[0])
  const slopeAt=(/** @type {number} */ x,/** @type {number} */ y)=>x*y<=0?0:2*x*y/(x+y)
  const v=slope(a,b)
  const h=i>1?slopeAt(slope(path[i-2],a),v):0
  const H=i+1<path.length?slopeAt(v,slope(b,path[i+1])):0
  pose.push(mix(a[j],b[j],k*k*(3-2*k))+(b[0]-a[0])*k*(1-k)*((1-k)*h-k*H))
 }
 // Head turns anticipate the next corner. When standing up, look
 // along the aisle before turning out, without rotating by a half-turn
 // to follow each brief sidestep through the pair of seats.
 const threshold=path[1][0],inward=path[1][4],aisle=path[3][4],window=path[path.length-1][4]
 let yaw
 if(leaving){
  const forward=aisle+pi
  yaw=window+delta(forward-window)*smooth(0,1.239,end-at)
   +delta(pi/2-forward)*smooth(1.293,2.794,end-at)
 }else{
  yaw=inward+delta(path[0][4]-inward)*(1-smooth(0,threshold+.458,at))
   +delta(aisle-inward)*smooth(threshold+.388,threshold+1.46,at)
   +delta(window-aisle)*smooth(threshold+1.466,end,at)
 }
 pose.push(yaw,mix(a[5],b[5],smooth(0,1,k)))
 return pose
}
/** @param {Passenger} w @param {number} dt @param {boolean} photo */
export function caltrainFrame(w,dt,photo){
 if(!w.seat)return
 if(w.seat.walk)return walkTrain(w,dt,0,0,false,photo)
 if(!w.seat.boarding)return
 const f=w.follow,r=w.seat,bus=r.shuttle,life=w.world.life
 bus.at=max(bus.at,railNow(w))+dt
 const run=service(bus.at,bus.d,bus.z)
 bus.z=run.z;bus.door=run.door
 const atEnd=abs(run.z-centre(r.to))<.002
 bus.stop=run.door>.856?{platform:atEnd?r.to:r.from}:null
 // Do not leave a rider on a train that passed its destination while
 // switching camera modes or after an interrupted render frame.
 if(bus.at>=bus.until+1.175){leaveCaltrain(w);return}
 const c=coachPose(run.z,bus.d,false,true)
 life.railView={d:bus.d,run,at:bus.at}
 const center=delta(c.angle+(r.side<0?pi:0)),look=delta(r.a-r.center)
 r.a=delta(center+look);r.center=center
 const elapsed=bus.at-r.entered,end=w.seat.boarding[w.seat.boarding.length-1][0]
 const exiting=bus.at-bus.until+2.417
 let point
 if(elapsed<end)point=walkThrough(w.seat.boarding,elapsed,false)
 if(atEnd&&exiting>=0){
  if(!r.exitPath){
   r.exitPath=entryPath({s:r.side,c,t:r.side*doorAt,l:boardingOffset},w)
   r.exitPath[0]=[0,r.side*doorAt,1.789,boardingOffset,-pi/2,-.05]
  }
  point=walkThrough(r.exitPath,r.exitPath[r.exitPath.length-1][0]-exiting,true)
 }
 const seat=trainPoint(c,r.side*windowPlace,coachFloor,r.side*windowSide)
 const [t,h,l,yaw,tilt]=point||[r.side*(windowPlace+windowLean),coachFloor+1.266,r.side*windowSide,r.side>0?1.267:1.267-pi,-.036]
 // With the head turned toward the aisle, lean away from the
 // backrest and look over the adjacent seat. Keep the view anchored
 // at the window during the normal straight-ahead ride.
 const exterior=r.exterior
 const relative=center+look-c.angle
 const turn=max(-r.side*sin(relative),-r.side*cos(relative))
 const lean=exterior?0:smooth(0,.91,turn)*smooth(end,end+.736,elapsed)*(1-smooth(-.733,0,exiting))
 const eye=trainPoint(c,t+.156*r.side*lean,h+.058*lean,l-r.side*.067*lean)
 r.x=seat.x;r.z=seat.z;r.base=seat.y
 f.active=exterior;f.visibility=exterior&&!point?1:0;f.ground=r.base;f.speed=f.motion=0;f.yaw=center;f.key=64
 w.bike=false;w.velocity=0;w.height=c.y
 const manual=1-smooth(1.112,3.403,exiting)
 const a=delta(c.angle+yaw+delta(look-1.267)*manual)
 const b=clamp((r.b+.036)*manual+tilt+.63*c.pitch*cos(a-c.angle),-1.28,1.31)
 Object.assign(w.p,{...eye,a,b,cut:null,campusGround:null})
 if(exterior)Object.assign(f.camera,trainCamera(c,r,photo?w.p.fov:64))
 else Object.assign(f.camera,{...eye,a,b,fov:photo?w.p.fov:76})
}

// Walking on and off. Only the platform side of a stopped train is
// permeable, and only at the two actual doorways of the nearest car.
/** @param {Passenger} w @param {number} k @param {Side & {j:number}} q @returns {OnFoot} */
function startOnFoot(w,k,q){
 const {c,j,t,l,s}=q,d=way(k),at=railNow(w),phase=period(at-due(k)+10)-10
 /** @type {RailRide['shuttle']} */
 const bus={caltrain:true,d,door:1,stop:{platform:k},at,until:at+calTrip-phase,z:centre(k)}
 const a=w.p.a,b=w.p.b,center=delta(c.angle)
 const from=w.follow.active?{...w.follow.camera}:null
 w.stop()
 w.bike=false;w.dismount=0;w.endLook=0;w.velocity=0;w.arrivedByBus=null
 /** @type {OnFoot} */
 const walk={d,u:carOffset(j,d)+t,l,upper:false,du:0,dl:0,settle:0,from}
 w.seat={site:'caltrain',shuttle:bus,center,raise:.023,side:s,from:k,to:7-k,
  window:[delta(a-center),b],street:[railYaw(d),railPitch],a,b,exterior:false,entered:at,walk}
 w.trainExit=null;w.trainFocus=0
 w.follow.reset()
 return walk
}

/** @param {Passenger} w @param {number} dt @param {boolean} photo */
export function stepAboard(w,dt,photo){
 const k=caltrainPlatform(w)
 if(!k||w.bike)return false
 const q=local(w,k),{t,l,s,c,door}=q
 const inward=w.dx*sin(c.angle)-w.dz*cos(c.angle)
 if(inward<.137||l-dt*inward>transfer||abs(t-s*door)>doorClear-.012||!caltrainDoors(w,k))return false
 const du=w.dx*cos(c.angle)+w.dz*sin(c.angle)
 const p=startOnFoot(w,k,q)
 p.dl=-min(1.793,inward);p.du=clamp(du,-1.351,1.351)
 walkTrain(w,dt,0,0,false,photo)
 return true
}

// The ordinary third-person camera needs to clear the train before it
// swings back behind the player. Ease through a head-height view at the
// jamb so a shoulder camera never has to pass through the coach wall.
/** @param {Passenger} w @param {number} dt */
export function platformLens(w,dt){
 const f=w.follow,eye=w.p
 if(!w.world.data?.oldPaloAlto)return
 if(!f.active||w.bike){w.trainFocus=0;w.trainExit=null;return}
 const k=eye.z<1000?3:4
 if(abs(eye.z-centre(k))>121||eye.x< -239||eye.x> -174){
  w.trainExit=null;w.trainFocus=0
  return
 }
 const q=local(w,k),{t,s,c,l,door}=q
 let weight=0
 if(l>1.902&&l<4.337&&abs(t-s*door)<1.32&&caltrainDoors(w,k)){
  const inward=w.dx*sin(c.angle)-w.dz*cos(c.angle)
  // Aiming at the car is independent of how the user is moving. A
  // sideways step toward a doorway should anticipate it too. Keep an
  // uninterrupted follow shot for someone simply passing on the platform.
  if(inward>.16||(w.trainFocus||0)>.055&&inward>-.17)
   weight=(1-smooth(transfer,4.117,l))*(1-smooth(doorClear,1.32,abs(t-s*door)))
 }
 const focus=w.trainFocus||0
 w.trainFocus=focus+clamp(weight-focus,-dt*2.23,dt*2.284)
 const exit=w.trainExit,cam=f.camera
 let v=1-w.trainFocus
 if(exit){
  exit.progress+=dt/.86
  // Once the lens is fully extended, let the collision forecast settle
  // back to walking speed over the same interval.
  v=min(v,smooth(0,1,exit.progress))
  if(exit.progress>=2)w.trainExit=null
 }
 // A train is a moving volume, separate from the static platform mesh.
 // Keep the camera on the pavement side before boarding, after stepping
 // off and while waiting on the opposite platform. Ease past the two
 // cab ends as the last cars arrive and clear the player's sight line.
 if(!eye.cut&&!eye.deck){
  const d=l>0?way(k):-way(k)
  const axis=coachPose(eye.z,d,false,true)
  const u=cos(axis.angle),v0=sin(axis.angle)
  const space=(eye.z-axis.z)*u-(eye.x-axis.x)*v0-1.884
  const back=(cam.x-eye.x)*v0-(cam.z-eye.z)*u
  if(space>-.17&&space<back&&back>.004){
   const near=centre(k)
   let gap=abs(eye.z-service(railNow(w),d,near).z)
   for(const t of w.world.life.railTail||[]){
    if(d===t.d&&w.world.life.time<t.until)
     gap=min(gap,abs(eye.z-service(w.world.life.time+t.previous,d,t.z).z))
   }
   const away=smooth(cabStation+17,cabStation+39,gap)
   v=min(v,mix(clamp(space/back),1,away))
  }
 }
 if(v>=.9999)return
 for(const key of /** @type {const} */ (['x','y','z','b']))cam[key]=mix(eye[key],cam[key],v)
 cam.a=delta(eye.a+delta(cam.a-eye.a)*v)
 cam.fov=mix(76,cam.fov,v)
 f.visibility*=smooth(.31,.621,v)
}

// Scripted seats and walk-up seats share the same window. Moving from
// the shortcut once aboard also hands control back to the player.
/** @param {Aboard} w */
export function freeToWalk(w){
 const r=w.seat,bus=r.shuttle
 if(r.walk||r.exterior||!r.boarding||bus.at<r.entered+r.boarding[r.boarding.length-1][0]||bus.at>bus.until-2.417)return
 const side=r.side
 r.walk={d:bus.d,u:side*lowerTable,l:.046*side,upper:false,du:0,dl:0,settle:1,
  chair:{u:side*windowPlace,l:side*windowSide,facing:side,upper:false,lean:windowLean},standing:true}
 if(side<0)r.center=delta(r.center-pi)
 r.street=[railYaw(bus.d),railPitch]
}

// Q is optional. When looking out a window it returns to the aisle.
// At all other times, walking to the open door is always sufficient.
/** @param {Passenger} w */
export function trainSeat(w){
 const r=w.seat,p=r?.walk
 if(!p||r.exterior||p.auto)return false
 if(p.chair){p.standing=true;return true}
 const chair=windowAt(p)
 if(!chair)return false
 p.chair=chair;p.standing=false;p.du=p.dl=0
 p.face=delta(r.a-r.center)
 p.tilt=r.b
 return true
}

/**
 * @param {Passenger} w @param {Pose} c @param {Position} eye @param {number} yaw @param {number} pitch
 * @param {number} dt @param {boolean} photo
 */
function onPlatform(w,c,eye,yaw,pitch,dt,photo){
 const r=w.seat
 if(!r?.shuttle.stop)return
 const k=r.shuttle.stop.platform,bus=r.shuttle,life=w.world.life
 life.railView=null
 w.seat=null;w.bike=false;w.resetSpeed()
 w.height=c.y+platformFloor
 Object.assign(w.p,{...eye,a:yaw,b:pitch,cut:null,campusGround:null})
 w.g.shift(w.p,0,0)
 w.height=w.g.floor(w.p);w.p.y=w.height+1.636
 w.follow.reset()
 w.trainExit={progress:0}
 if(k===r.to)w.notice='Arrived at '+stations[k]
 w.follow.solve(dt,w.follow.enabled&&!photo)
 platformLens(w,dt)
}

/** @param {Passenger} w @param {RailRide} r @param {OnFoot} p @param {number} dt */
function walkClock(w,r,p,dt){
 const bus=r.shuttle,life=w.world.life
 const clock=railNow(w)
 const now=max(bus.at,clock-servicePeriod*Math.round((clock-bus.at)/servicePeriod))+dt
 // Hold a train while someone is physically in a doorway and at the
 // end of the playable line. The station clock resumes on release.
 const limit=p.l>innerLimit&&!p.auto&&bus.at<bus.until-10
  ?bus.until-calTrip+4.598:bus.until+1.097
 bus.at=min(now,limit)
 if(now>bus.at)life.railOffset=period(bus.at-life.time-dt)
 const run=service(bus.at,bus.d,bus.z)
 const atEnd=abs(run.z-centre(r.to))<.002
 bus.z=run.z;bus.door=run.door
 bus.stop=run.door>.856&&run.v===0?{platform:atEnd?r.to:r.from}:null
 life.railView={d:bus.d,run,at:bus.at}
 if(atEnd&&bus.stop&&!p.arrived){
  p.arrived=true
  w.notice=stations[r.to]+'  ·  Walk out through any open door'
 }
 return !!bus.stop&&(atEnd||bus.at<bus.until-calTrip+4.493||p.l>innerLimit)
}

// Blend two adjacent rigid frames only over the flexible bellows. The
// player otherwise follows exactly the same wheel-to-wheel chord as the
// carriage. Rear car art is reversed, the walkable coordinates are not.
/** @param {number} z @param {number} d @param {number} u */
export function walkingPose(z,d,u){
 const j=carIndex(u,d),t=u-carOffset(j,d),c=saloonPose(z,d,j)
 const sign=t<0?-1:1
 const h=halfCar(carModel(j,d))
 if(abs(t)>h-.71){
  const k=j-sign
  if(k>=0&&k<7){
   const b=saloonPose(z,d,k)
   const a=trainPoint(c,t,0,0),v=trainPoint(b,u-carOffset(k,d),0,0)
   const amt=.5*smooth(h-.71,h,abs(t))
   c.angle+=amt*delta(b.angle-c.angle)
   c.pitch=mix(c.pitch,b.pitch,amt)
   c.x=mix(a.x,v.x,amt)-cos(c.angle)*t
   c.y=mix(a.y,v.y,amt)-c.pitch*t
   c.z=mix(a.z,v.z,amt)-sin(c.angle)*t
  }
 }
 return {c,j,t}
}

/** @param {RailRide} r @param {OnFoot} p */
function acrossDoor(r,p){
 const {auto}=p
 if(!auto)return
 const since=r.shuttle.at-r.entered
 const x=auto.s*carBay(atFoot(p).key).doorAt,approach=.315+abs(auto.t-x)/3.044
 const along=smooth(0,approach,since),across=smooth(approach,approach+1.293,since)
 p.u=carOffset(carIndex(p.u,p.d),p.d)+mix(auto.t,x,along)
 p.l=mix(auto.l,.233,across)
 if(across===1)p.auto=null
}

/**
 * @param {Passenger} w @param {RailRide} r @param {OnFoot} p @param {number} dt @param {number} x
 * @param {number} z @param {boolean} jog @param {boolean} photo @param {boolean} open
 */
function legMotion(w,r,p,dt,x,z,jog,photo,open){
 const {t}=atFoot(p)
 const priorU=p.u,priorL=p.l
 if(p.auto)acrossDoor(r,p)
 else if(p.chair){
  if(x||z)p.standing=true
  p.settle=clamp(p.settle+(p.standing?-1:1)*dt/1.127)
  if(!p.settle&&p.standing){p.chair=null;p.standing=false}
 }else if(!r.exterior){
  const {stairStart,upperEnd}=carBay(atFoot(p).key)
  const steps=abs(t)>stairStart-.128&&abs(t)<upperEnd+.445
  const speed=(photo?.777:steps?1.245:jog?2.838:1.803)
  const a=r.a-r.center,rate=1-Math.exp(-(x||z?18:29)*dt)
  p.du=mix(p.du,speed*(z*cos(a)-x*sin(a)),rate)
  p.dl=mix(p.dl,speed*(z*sin(a)+x*cos(a)),rate)
  if(hypot(p.du,p.dl)<.001)p.du=p.dl=0
  stepAlong(p,p.du*dt,p.dl*dt,open)
 }else p.du=p.dl=0
 const dist=hypot(p.u-priorU,p.l-priorL)
 w.velocity=dt?dist/dt:0
 w.traveled+=dist
 w.dist+=dist/1.12
 if(w.dist>=w.step+1){w.step=Math.floor(w.dist);w.footfall=true}

}

/** @param {RailRide} r @param {OnFoot} p @param {number} t @param {number} h @param {number} l */
function windowPose(r,p,t,h,l){
 const chair=p.chair
 if(!chair)return {t,h,l}
 const s=chair.facing,v=chair.l<0?-1:1
 const u=chair.u-carOffset(carIndex(chair.u,p.d),p.d)
 const progress=p.settle
 // Turn past the armrest in the clear space in front of the pair. Keep
 // eye height until the passenger has reached the window cushion.
 const along=smooth(0,.34,progress),across=smooth(.265,.821,progress),down=smooth(.773,1,progress)
 const x=mix(t,u+(chair.upper?.34:.574)*s,along)
 if(!p.standing&&!r.exterior&&progress<1&&p.face!==undefined&&p.tilt!==undefined){
  const target=s>0?v*1.233:v*(pi-1.233)
  r.a=delta(r.center+p.face+delta(target-p.face)*across)
  r.b=mix(p.tilt,-.056,across)
 }
 const a=r.a-r.center,lean=smooth(.04,.914,max(-v*sin(a),-s*cos(a)))*down
 return {t:mix(x,u+(chair.lean??.083)*s,down)+.156*s*lean,
  h:mix(h,(chair.upper?upperFloor:coachFloor)+1.266,down)+.058*lean,
  l:mix(l,chair.l,across)-.067*v*lean}
}

/**
 * @param {Passenger} w @param {number} dt @param {number} x @param {number} z @param {boolean} jog
 * @param {boolean} photo
 */
export function walkTrain(w,dt,x,z,jog,photo){
 const r=w.seat
 if(!r?.walk)return
 const f=w.follow,bus=r.shuttle,p=r.walk
 const open=walkClock(w,r,p,dt)
 legMotion(w,r,p,dt,x,z,jog,photo,open)
 const {c,t,j}=walkingPose(bus.z,bus.d,p.u)
 const a=delta(c.angle)
 r.a=delta(a+delta(r.a-r.center));r.center=a;r.side=t<0?-1:1
 const height=walkingFloor(p)
 const bob=photo||w.steady?0:clamp(w.velocity/1.961)*.009*sin(2*pi*w.dist)
 const loc=windowPose(r,p,t,height+1.636+bob,p.l)
 const eye=trainPoint(c,loc.t,loc.h,loc.l)
 const yaw=r.a,tilt=clamp(r.b+.63*c.pitch*cos(yaw-a),-1.27,1.26)
 if(p.l>=transfer&&p.dl>0&&open&&!p.auto){
  onPlatform(w,c,eye,yaw,tilt,dt,photo)
  return
 }
 const seat=p.settle===1?p.chair:null
 const feet=trainPoint(c,seat?seat.u-carOffset(j,bus.d):t,height,seat?seat.l:p.l)
 r.x=feet.x;r.z=feet.z;r.base=feet.y
 p.label=deckName(p)
 p.canSit=!!windowAt(p)
 p.car=bus.d===1?7-j:j+1
 p.door=open&&!p.upper&&abs(abs(t)-carBay(carModel(j,bus.d)).doorAt)<1.361
 w.bike=false;w.height=feet.y
 Object.assign(w.p,{...eye,a:yaw,b:tilt,cut:null,campusGround:null})
 f.active=r.exterior
 f.visibility=r.exterior&&!p.auto&&(!p.chair||seat)?1:0
 f.speed=f.motion=0;f.ground=feet.y;f.key=64
 f.yaw=seat?a+(seat.facing<0?pi:0):a+r.window[0]
 if(r.exterior){
  const pivot=trainPoint(c,t,0,0)
  Object.assign(f.camera,trainCamera({...pivot,angle:c.angle},r,photo?w.p.fov:64))
 }else{
  const q=f.camera
  Object.assign(q,{...eye,a:yaw,b:tilt,fov:photo?w.p.fov:76})
  if(p.from){
   const elapsed=bus.at-r.entered
   const blend=max(smooth(0,.376,elapsed),1-smooth(1.833,2.354,p.l))
   for(const k of /** @type {const} */ (['x','y','z','b','fov']))q[k]=mix(p.from[k],q[k],blend)
   q.a=delta(p.from.a+delta(yaw-p.from.a)*blend)
   if(blend>=1)p.from=null
  }
 }
}
