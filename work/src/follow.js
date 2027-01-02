import {guidedPoint} from './guidePassing.js'
import {tunnelBend} from './calUnderCamera.js'
// The walker is the sole gameplay position. The camera orbits its own
// target, retracts before clipping a barrier and eases back into free air.
// Actors, directions, Street View and the map stay tied to the walker.
import {cos,sin,atan2,hypot,min,max,smooth,mix,clamp,abs,pi} from './palette.js'
import {clearPortrait,clearWalker} from './cameraSight.js'
import {Glance} from './glance.js'
import {delta,approach} from './walk.js'
import {pose,walk,riding,seated,Stride} from './pose.js'
import {reservePoses} from './actorBuffers.js'
import {awayAt,deliveryAngle,portraitAngle} from './tableService.js'
import {ramonaGrade,nearStair520} from './ramona520Plan.js'
import {upperFloor,byTurn} from './stanfordMall/index.js'
import {roomAt} from './rooms.js'
import {underFlats} from './hamiltonCourt.js'
import {acrossPatio} from './unionOutside.js'
import {churchFloor} from './memorialChurch.js'
import {towerRoom,towerApproach} from './hooverLift.js'
import {underEaves} from './villageRoofs.js'
const color=0x255352
export class Follow{
 constructor(w){
  this.w=w;this.camera={};this.cache=new Float32Array(Stride)
  this.enabled=false;this.reset()
 }
 reset(){
  const p=this.w.p
  this.lastX=p.x;this.lastZ=p.z;this.yaw=p.a;this.bank=0;this.motion=this.speed=this.distance=this.tread=this.cadence=0
  this.trackEye=false
  this.lift=1
  this.glance=new Glance()
  this.blockers=new WeakMap()
  this.previous=null;this.active=false;this.fresh=true;this.visibility=0
  this.tuck=this.tuckRate=this.interior=0
  this.turnRate=this.ux=this.uz=this.omega=this.reel=this.lowTime=this.held=0;this.azimuth=p.a;this.seatYaw=this.seatPitch=null
  this.ground=this.w.g.floor(p)
  Object.assign(this.camera,p)
 }
 motionStep(dt){
  const w=this.w,p=w.p
  const x=p.x-this.lastX,z=p.z-this.lastZ,ds=hypot(x,z)
  this.lastX=p.x;this.lastZ=p.z
  // While following a route the motor supplies positions directly.
  // Estimate the velocity for short visibility predictions.
  const h=max(dt,.001)
  this.ux=approach(this.ux,x/h,31,dt);this.uz=approach(this.uz,z/h,31,dt)
  this.omega=approach(this.omega,clamp(delta(p.a-this.azimuth)/h,-1.8,1.8),31,dt)
  this.azimuth=p.a
  const oldYaw=this.yaw
  if(ds>.00001){
   // Project a sidestep against the direction requested by the player.
   // Don't turn an inch of sliding against an obstacle into a full pivot.
   // On a guided route, the path itself supplies the travel direction.
   const heading=atan2(z,x),intent=hypot(w.dx,w.dz)
   let facing=heading
   if(!w.guiding&&intent>.086){
    const axis=atan2(w.dz,w.dx),slip=delta(heading-axis)
    const weight=smooth(.124,.832,ds/(intent*h))
    facing=axis+clamp(slip,-.899,.899)*weight*(w.bike?.842:.694)
   }
   // The hips turn through a short arc. Limit its acceleration at the
   // start of a turn and brake before arriving at the desired angle.
   const angle=delta(facing-this.yaw)
   const cap=w.bike?5.822:8.375,rate=w.bike?8.342:11.312
   const want=clamp(angle*rate,-cap,cap)
   this.turnRate=approach(this.turnRate,want,23.867,dt)
   const step=this.turnRate*h
   this.yaw=delta(this.yaw+(abs(angle)<abs(step)&&step*angle>=0?angle:step))
  }else this.turnRate=0
  const turnRate=delta(this.yaw-oldYaw)/max(.001,dt)
  this.bank=approach(this.bank,w.bike?clamp(atan2(turnRate*this.speed,9.81),-.284,.284):0,7.37,dt)
  this.speed=approach(this.speed,ds/max(dt,.0001),16,dt)
  this.motion=approach(this.motion,smooth(.031,.825,this.speed),18,dt)
  this.jog=smooth(2.08,4.71,this.speed)
  this.stride=mix(clamp(1.106+this.speed*.201,1.02,1.656),clamp(1.465+this.speed*.249,1.897,3.14),this.jog)
  this.tread+=ds/(w.bike?4.93:this.stride)
  this.distance+=ds
  this.ground=w.g.floor(p)
 }
 adjustArm(dt,limit,desired,rail){
  // The belt can skim furniture for a few frames while the walker is
  // turning around it. Wait for a steady forecast before reacting.
  this.lowTime=rail<desired?min(.17,this.lowTime+dt):0
  if(this.lowTime>.052)desired=min(desired,rail)
  // Briefly retain the nearest predicted obstruction between probes.
  // A glancing contact can move a few centimetres away from the eye
  // between samples. Retain the prediction until the post has passed.
  const tolerance=this.w.bike||this.w.seat?0:.077
  if(desired<limit-.072&&(this.held<=0||desired<=this.lastHit+tolerance)){
   this.lastHit=desired;this.held=.087
  }
  if(this.held>0){
   desired=min(desired,this.lastHit)
   this.held-=dt
  }
  // Use the same damped spring in both directions, carrying its speed
  // across each change in target. A post leaving the sight line used
  // to start the return at full speed in a single frame. Keep the
  // settled table framing separate and always obey the current sweep.
  const {seat,bike}=this.w
  const u=this.arm-desired
  if(seat&&u<=0){
   this.reel=0
   this.arm=approach(this.arm,desired,seat.table?3.037:4.638,dt)
  }else{
   const walkRate=seat?21:mix(18.7,12.5,smooth(.39,2.1,u))
   // Ease the avatar back into view promptly when a tight corner opens
   // by a short distance. Use the slower return as the arm clears the
   // shoulders and for long sweeps, which already cover more ground.
   const reveal=bike||u>0?0:(1-smooth(.08,1.38,-u))*(1-smooth(.86,1.62,this.arm))
   const rate=u<=0?mix(8,17,reveal):bike?mix(28.5,20,smooth(.6,6.53,this.speed)):walkRate
   const v=this.reel+rate*u,e=Math.exp(-rate*dt)
   this.arm=desired+(u+v*dt)*e
   this.reel=(this.reel-v*dt*rate)*e
  }
  if(this.arm>=limit||this.arm<=0)this.reel=0
  this.arm=clamp(this.arm,0,limit)
 }
 solve(dt,enabled,photo=false){
  this.motionStep(dt)
  const w=this.w,rest=w.seat?.site?w.seat:null,p=rest||w.p,nav=p.terrace?w.g.terrace:w.g,cam=this.camera
  const baseY=rest?rest.base:w.height
  if(rest){
   this.ground=rest.base;this.yaw=rest.center
   this.speed=this.motion=0
  }
  if(!enabled){
   this.trackEye=false
   this.active=false;this.fresh=true;this.previous=null;this.visibility=0
   const {x,y,z,a,b,fov}=p
   Object.assign(cam,{x,y,z,a,b,fov});return cam
  }
  this.active=true
  const tower=towerRoom(p)
  const closeUp=tower&&!rest?towerApproach(p):0
  const indoors=p.terrace||roomAt(p.x,p.z)>=0||!!tower||!!churchFloor(p)
  if(!rest)this.glance.step(dt,this,indoors)
  // Clear the tulips on the bar and the wood-and-glass booth divider.
  const table=!!rest?.table
  const booth=table&&(rest.table.id==='teal'||rest.venue===5&&!rest.table.high)
  const elevated=booth||table&&(rest.table.bar||rest.table.high)
  const angle=clamp(p.b-(elevated?.364:.241),-1.135,.99)
  const ride=w.bike,packed=indoors||!!p.cut
  const tunnel=w.guiding&&w.trail?.tunnels?tunnelBend(w.trail):0
  // Keep the line to the walker beneath the tiled arcade as the camera
  // passes its outer posts. A ray can clear the eave but crop the screen.
  const patio=rest||p.below?0:acrossPatio(p.x,p.z,p.a)
  const cover=patio||underEaves(p.x,p.z)||underFlats(p.x,p.z)
  // Carry the lens across a threshold before settling into the tighter
  // framing indoors. Door posts and ceilings still limit the actual arm.
  // The cut begins in the open, long before the first bridge deck.
  // Ease the arm over a few metres at a riding pace. Compressing the
  // whole change at the first step looks like a shove from behind.
  if(this.fresh||rest)this.interior=+packed
  else if(ride&&!indoors)this.interior+=clamp(+packed-this.interior,-dt*1.863,dt*1.863)
  else this.interior=approach(this.interior,+packed,11.6,dt)
  const inset=smooth(0,1,this.interior)
  const narrow=mix(cover,1,inset)
  // At a table, keep the guest and the place setting together. Read
  // the approach side from the chair so opposing seats get the same shot.
  const base=table?1.464:rest?3.136:mix(mix(ride?4.485:3.791,ride?3.175:2.802,cover),2.802,inset)+min(.325,this.speed*.051)
  // The banquette is hard against a high screen. A shorter lens
  // keeps the screen clear of a guest’s shoulders.
  const fov=p.fov+(booth?13:elevated?4:0)
  const reachGoal=clamp(base*.57735/Math.tan(fov*pi/360),booth?1.576:table?1.743:rest?2.51:mix(3.317,2.56,narrow),5.036)
  const normal=mix(reachGoal,min(reachGoal,ride?2.873:2.334),patio)
  const full=indoors&&!rest?byTurn(p.x,p.z,normal):normal
  // A narrow landing needs the lens directly behind the walker.
  // Ease off the shoulder before either outside railing reaches it.
  const shoulder=indoors&&!rest?smooth(1.13,1.581,full):1
  const slide=rest?.instrument?-1.015:table?-.187*p.side:mix(ride?.289:.364,.184,narrow)*shoulder*(1-tunnel)
  const pivot=rest?.instrument?.874:table?(elevated?1.213:1.014)+rest.raise:rest?1.162+rest.raise:ride?1.453:1.372,anchor=baseY+pivot
  const floorLimit=baseY+.287,high=baseY+mix(packed?(p.cut?2.477:elevated?2.936:2.359):5.316,1.946,cover)
  const dir=-cos(angle)*full
  const dy=clamp(anchor-sin(angle)*full,floorLimit,high)-anchor
  // Some backrests sit against masonry. Pick the first open shoulder
  // on arrival, then keep that orbit relative to the player's input.
  // Rechecking every frame would yank the lens as traffic goes by.
  if(rest&&rest.orbit==null&&typeof globalThis.cameraLimit==='function'){
   const room=a=>globalThis.cameraLimit(p.x,anchor,p.z,
     cos(a)*dir-sin(a)*slide,dy,sin(a)*dir+cos(a)*slide)
   let best=room(p.center)
   // A negative sweep means the block has not loaded. Do not save
   // a shoulder choice until the seat's walls and furniture are ready.
   if(table&&best>=0){
    const serving=w.service?.placed(rest)&&w.service.bill.t<awayAt
    const portrait=serving?deliveryAngle(rest):portraitAngle(rest)
    const side=Math.sign(portrait)
    rest.orbit=portrait
    // An adjacent column or lamp can block a particular place setting.
    // Prefer the near side and keep this initial direction when dragging.
    if(room(p.center+portrait)<(serving?.697:.88)){
     let maxReach=-1
     const angles=serving?[2.78,3.09,2.461,2.164,1.831,1.565,1.25,0]:[1.997,1.64,1.317,2.39,1.052,-1.93,-1.312,2.75,0]
     for(let t of angles){
      const reach=room(p.center+side*t)
      if(reach>maxReach){maxReach=reach;rest.orbit=side*t}
      if(reach>.951)break
     }
    }
   }else if(best>=0){
    rest.orbit=0
    if(best<.622)for(let t of [.588,-.588,1.044,-1.044,1.367,-1.367,1.731,-1.731,2.13,-2.13,2.471,-2.471]){
     const reach=room(p.center+t)
     const score=reach-.092*abs(t)
     if(score>best){best=score;rest.orbit=t}
     if(reach>.961)break
    }
   }
  }
  const heading=p.a+(rest?.orbit??(table?portraitAngle(rest):0))
  const ca=cos(heading),sa=sin(heading)
  // A thin post just outside the walker's path can catch the
  // shoulder-offset camera from the side. Test a wider shoulder first.
  // Ease towards the spine only when that line is actually clear.
  let tuck=0
  if(!rest&&!packed&&cover<.3&&typeof globalThis.cameraLimit==='function'&&(this.speed>.174||this.tuck>.001)){
   const cast=side=>globalThis.cameraLimit(p.x,anchor,p.z,ca*dir-sa*side,dy,sa*dir+ca*side)
   const outside=cast(slide+.33)
   // A post can have left the outer ray but still cross the normal
   // shoulder. Finish passing it before letting the camera drift back.
   const hold=this.tuck>.02&&outside>=0&&cast(slide)<.998
   if(outside>=0&&(hold||outside<.995)&&cast(0)>.997)tuck=hold?1:smooth(.002,.232,1-outside)
  }
  if(this.fresh||rest)this.tuck=this.tuckRate=0
  const gain=tuck>this.tuck?9.5:5.9
  const error=this.tuck-tuck,v=this.tuckRate+gain*error,e=Math.exp(-gain*dt)
  this.tuck=clamp(tuck+(error+v*dt)*e)
  this.tuckRate=(this.tuckRate-v*dt*gain)*e
  const live=slide*(1-this.tuck)
  const dx=ca*dir-sa*live,dz=sa*dir+ca*live
  const reach=hypot(dx,dy,dz)
  const lower=!!p.cut||!!p.below
  // Sweep a small ball rather than testing only where the eye would end
  // up. This also catches thin storefront glass and fence segments.
  // Reserve room at the bottom of the frame when descending a flight.
  // Sweep and fallback must use the same margin on the upper treads.
  const plane=w.p.deck?.layer?nav.above(w.p.deck.layer):nav
  const clearance=grade=>grade+.246+.457*smooth(.27,1.063,grade-baseY)
  const safe=(u,vx=dx,vy=dy,vz=dz)=>{
   const x=p.x+vx*u,y=anchor+vy*u,z=p.z+vz*u
   if((!rest||reach*u>.91)&&plane.occupied(x,z,.192,lower))return false
   if(!p.cut){
    const height=p.deck?upperFloor(x,z,p.deck.layer,p.deck):null
    if(y<clearance(height??nav.height(x,z)))return false
   }
   if(p.below&&nav.stream?.hitsSlab(x,z,y,.235))return false
   for(let car of w.world.life?.nearby||[]){
    if(car.lower!==lower||y>car.y+1.897)continue
    const X=x-car.x,Z=z-car.z
    if(abs(X*car.U+Z*car.V)<car.L&&abs(Z*car.U-X*car.V)<car.W)return false
   }
   return true
  }
  const solid=typeof globalThis.cameraLimit==='function'?globalThis.cameraLimit(p.x,anchor,p.z,dx,dy,dz):-1
  let limit=solid>=0?solid*reach:reach,n=Math.ceil(reach/.116)
  // A ray through the shoulders can clear a picket fence while the
  // lower half of the player disappears. Track the line from the belt
  // to the lens. Ease forward over low furniture while the shoulder
  // sweep continues to protect the near plane.
  let soft=limit
  if(solid>=0&&limit>1.72&&!packed&&!rest){
   const drop=ride?.47:.681
   const low=globalThis.cameraLimit(p.x,anchor-drop,p.z,dx,dy+drop,dz)
   if(low>=0&&low<solid)soft=min(limit,max(1.67,low*reach))
  }
  // The mesh sweep in the native renderer already protects the lens
  // against the risers. Reserve additional framing space above the
  // outer turn even when the sweep returned a clear line of sight.
  if(solid<0||!rest&&nearStair520(p.x,p.z,reach)){
   const clear=solid<0?safe:u=>{
    const y=ramonaGrade(p.x+dx*u,p.z+dz*u)
    return y===null||anchor+dy*u>=clearance(y)
   }
   for(let i=1;i<=n&&reach*(i-1)/n<limit;i++){
    if(clear(i/n))continue
    let lo=(i-1)/n,hi=i/n
    for(let j=0;j<5;j++){
     let t=(lo+hi)*.5
     if(clear(t))lo=t;else hi=t
    }
    limit=min(limit,reach*lo);break
   }
  }
  if(this.fresh||this.preparing&&solid>=0){
   this.arm=limit;this.held=this.lowTime=this.reel=0
  }
  this.preparing=solid<0
  this.fresh=false
  // While moving, try the likely future line of sight. Start bringing
  // the lens forward before a post passes through the camera arm.
  let desired=min(limit,soft),rail=limit
  // A seated body is stationary even as the lens moves past doors,
  // lamps and planters. Forecast the same orbit at the next few angles.
  let composed=false
  if(table&&solid>=0){
   const turn=this.seatYaw==null?0:delta(heading-this.seatYaw)
   const tilt=this.seatPitch==null?0:angle-this.seatPitch
   composed=photo&&this.seatYaw!=null&&abs(turn)+abs(tilt)<1e-7
   this.seatYaw=heading;this.seatPitch=angle
   if((abs(turn)+abs(tilt))>.0001){
    const h=min(.55/max(dt,.001),.52/max(.0001,hypot(turn,tilt)))
    for(let i=1;i<=7;i++){
     const s=i/7,a=heading+turn*h*s,b=angle+tilt*h*s
     const u=cos(a),v=sin(a),r=-cos(b)*full
     const y=clamp(anchor-sin(b)*full,floorLimit,high)-anchor
     const hit=globalThis.cameraLimit(p.x,anchor,p.z,u*r-v*slide,y,v*r+u*slide)
     if(hit>=0&&hit<.999)desired=min(desired,reach*mix(hit,1,smooth(.295,1.077,s)))
    }
   }
  }
  // Pushing against a wall can still move the shoulder sideways by a
  // few millimetres per tick. Include the input when the measured speed
  // approaches zero. A tiny drift can change which side of a post we see.
  const moving=this.speed>.004||abs(this.omega)>.008||abs(w.dx)+abs(w.dz)>.004
  const forecast=globalThis.cameraAhead??globalThis.cameraLimit
  const vehicles=w.world?.life?.nearby
  const traffic=!!vehicles?.length
  if(solid>=0&&!rest&&!p.terrace&&(moving||traffic)&&limit>.205){
   // Near a post, shorten the interval and follow the shoulder as it
   // tucks in. Jumping straight to the final offset can miss the last
   // instant of contact while the camera is still moving out of the way.
   const close=!ride&&(this.tuck>0||tuck>0||this.arm<reach-.08||this.held>0)
   // A guided walk or ride can see the path beyond a junction.
   // Start easing in before a column reaches the sightline. Keep
   // the shorter free-motion forecast during a manual camera drag.
   const fast=ride?smooth(5.8,8.07,this.speed):0
   const trail=w.guiding&&!p.deck&&!p.below&&w.lookWait<=0?w.trail:null
   // While the platform lens extends, it can move faster than the
   // walker. Look past the end of that motion so a post beside the
   // door never lies between the player and the newly extended eye.
   const exit=w.trainExit&&!ride&&!trail?
    (1-smooth(1,2,w.trainExit.progress))*(1-smooth(.22,1.06,abs(this.omega))):0
   const steps=trail?(ride?13:11):ride?(fast>0?6:5):exit>0?12:close?8:5
   const h=(ride||trail) ? .065 : mix(clamp(1.97/max(.1,this.speed),.257,.391),.826,exit)/steps
   // Step a copy through the same walls as the walker. Projecting a
   // straight line through a wall pulls the camera into closed rooms.
   const eye={x:p.x,z:p.z,below:p.below,cut:p.cut,deck:p.deck}
   const tucked=slide*(1-max(this.tuck,tuck))
   const u=w.guiding?this.ux:w.dx,v=w.guiding?this.uz:w.dz
   // The walker steers around posts and tree wells before contact.
   // Forecast that steering as well as sliding along a solid wall.
   // Otherwise a turn can place a post between the lens and shoulder
   // one frame after the straight-line forecast saw an empty sidewalk.
   const intent=hypot(u,v),steer=intent>.32&&!w.guiding&&nav.deflection
   // The smoothed yaw rate lags a drag that is gaining speed. Allow a
   // bounded lead on the forecast rays only. The actual view remains
   // locked to the mouse, even on release and across the ±pi seam.
   const raw=this.trackEye?delta(heading-this.eyeHeading)/max(dt,.001):this.omega
   const lead=clamp(3.1*(raw-this.omega),-.63,.63)
   const spin=trail||ride||exit>0||abs(raw)<.001?this.omega:this.omega+lead
   let predicted=p.a
   for(let i=1;i<=steps;i++){
    const turn=this.omega*h*(i-.5),C=cos(turn),S=sin(turn)
    const vx=C*u-S*v,vz=S*u+C*v
    const correction=steer?nav.deflection(eye,vx/intent,vz/intent,intent):0
    const cu=cos(correction)*h,su=sin(correction)*h
    if(trail){
     const at=min(trail.total,trail.at+i*h*w.speed)
     const [X,Z]=guidedPoint(trail,at)
     nav.move(eye,X-eye.x,Z-eye.z)
     const [yaw]=trail.gaze(w.speed,at)
     predicted+=approach(0,delta(yaw-predicted),min(4.4,1.27-2*(w.lookWait-i*h)),h)
    }else nav.move(eye,cu*vx-su*vz,su*vx+cu*vz)
    const {x,z}=eye
    const a=trail?predicted:p.a+spin*i*h,c=cos(a),s=sin(a)
    const side=close?mix(live,tucked,smooth(0,.384,i*h)):tucked
    const X=c*dir-s*side,Z=s*dir+c*side
    const y=anchor+clamp(nav.floor(eye)-baseY,-.26,.26)*(1-Math.exp(-14.33*h*i))
    // The motor stops at the side of a passing car. Extrapolating a
    // free ride through it would drop the predicted pivot inside its
    // roof and pull the lens into the rider even before they reach it.
    if(traffic&&vehicles.some(car=>{
     const vx=x-car.x,vz=z-car.z
     return abs(car.y-baseY)<.91&&abs(vz*car.U-vx*car.V)<car.W+.04&&
      abs(vx*car.U+vz*car.V-(car.speed||0)*i*h)<car.L+.09
    }))break
    const hit=forecast(x,y,z,X,dy,Z,i*h)
    if(hit>=0&&hit<.982){
     const gap=ride?max(.008,hit*reach-this.speed*mix(.112,.026,tunnel)):max(0,hit*reach-(trail||exit>0?.072:.151))
     const blend=trail?smooth(.112,ride?.848:.713,i*h):ride?
      smooth(.216+.029*fast,.369+.067*fast,i*h):smooth(.218+.07*exit,.445+.395*exit,i*h)
     const contact=mix(gap,reach,blend)
     desired=min(desired,contact)
    }
    if(hit>=0&&!packed&&desired>1.72){
     const drop=ride?.47:.681
     const low=forecast(x,y-drop,z,X,dy+drop,Z,i*h)
     if(low>=0){
      const gap=max(1.67,low*reach)
      rail=min(rail,trail?mix(gap,reach,smooth(.11,ride?.781:.684,i*h)):gap)
     }
    }
   }
  }
  // In the viewfinder a stationary portrait is already framed. Hold
  // the actual arm between drags so residual spring motion cannot
  // recompose a zoomed photo. Still check the near plane every frame.
  if(composed){
   this.arm=min(this.arm,limit)
   this.held=this.lowTime=this.reel=0
  }else this.adjustArm(dt,limit,desired,rail)
  // Leave the normal collision solver running as the player nears
  // the car. Sweep the shortened segment at the new eye height too.
  const extended=this.arm*(1-closeUp)
  const f=extended/reach
  const free=smooth(.424,2.112,extended)
  // At a table a raised lens can just clear the booth screen.
  // Retract on that same swept segment to keep clear of its top.
  let y=table?anchor+dy*f:mix(rest?rest.y:baseY+(ride?1.76:1.633),anchor+dy*f,free)
  // Near an obstruction the lens rises to eye height. This describes a
  // second segment. Its swept volume can differ from the original arm.
  // When the forecast passes through an obstacle, the raised eye can
  // lose all clearance at once. Reel it in with the shoulder segment.
  if(ride&&!rest)y=mix(anchor,y,smooth(.073,.87,this.arm))
  if(closeUp)y=mix(y,p.y,closeUp)
  // Find the headroom on the line between the two eyes. Fixed quarter
  // steps used to jump several centimetres as the player slid past
  // an eave. Follow a closing gap immediately and ease up on release.
  const segment=anchor+dy*f
  if(!this.trackEye||rest||solid<0||free>=1)this.lift=1
  else this.lift=approach(this.lift,1,11,dt)
  let safeFraction=1
  if(!table&&solid>=0&&free<1){
   // Use the actual separation of the two native float positions.
   // Rounding a short displacement instead can put the reconstructed
   // lens just across the tangent of a railing at the edge of town.
   const x=Math.fround(p.x+dx*f)-Math.fround(p.x)
   const z=Math.fround(p.z+dz*f)-Math.fround(p.z)
   const room=t=>globalThis.cameraLimit(p.x,anchor,p.z,x,Math.fround(mix(segment,y,t))-Math.fround(anchor),z)
   safeFraction=room(this.lift)
   if(!rest&&safeFraction>=0&&safeFraction<.9999&&room(0)>.9999){
    let lo=0,hi=this.lift
    for(let i=0;i<5;i++){
     const t=(lo+hi)*.5
     if(room(t)>.9999)lo=t
     else hi=t
    }
    this.lift=lo;safeFraction=1
   }
   y=mix(segment,y,this.lift)
  }
  const u=safeFraction<0?1:safeFraction
  cam.x=p.x+dx*f*u;cam.z=p.z+dz*f*u
  cam.y=mix(anchor,y,u)
  // At open train doors the platform solver may still be using the
  // navigation grid while the native collision mesh is streaming in.
  // Keep the same swept correction across that handoff.
  const entering=w.trainFocus>0||!!w.trainExit
  const track=!rest&&!p.terrace&&(solid>=0||entering)
  if(track&&this.trackEye){
   // A sight line can meet a new obstacle in a single frame. Reproject
   // the previous lens from the new pivot. Only keep an intermediate eye
   // if the entire near-plane sweep remains open. This also protects the
   // return from a raised eye to the usual over-shoulder position.
   const vx=this.eyeX-cam.x,vy=this.eyeY-cam.y,vz=this.eyeZ-cam.z
   const l=hypot(vx,vy,vz)
   // Limit corrections from an obstructed line of sight. The eye also
   // travels an arc under a deliberate drag. Budget that arc at the
   // current radius, including pitch and turns through ±π. Using the
   // predicted angular speed here used to pull the lens through the
   // player on a fast orbit, then keep panning after mouse-up.
   const turn=hypot(delta(heading-this.eyeHeading),angle-this.eyeAngle)
   const arc=2*hypot(full,live)*f*u*sin(.5*min(pi,turn))
   // A post crossing within arm's reach needs a faster retreat than
   // a long approach to a wall. Clear the post before the pivot passes it.
   const retreat=entering?7.26:ride?(w.guiding?10.06:16.61+.248*this.speed):
     w.guiding&&w.lookWait<=0&&w.trail?7.184:mix(16.61,12.77,smooth(.38,1.66,desired))
   // Slow the last few centimetres of a correction. A constant retreat
   // speed can otherwise leave us snapping between two sides of a post.
   const pull=entering||ride||w.guiding?retreat:min(retreat,4.7+16.4*l)
   const travel=dt*(pull+.55*this.speed+1.42*abs(this.omega))
   const budget=max(.058,travel,arc+dt*(this.speed+1.54))
   if(l>budget){
    const sx=this.eyeX-p.x,sy=this.eyeY-anchor,sz=this.eyeZ-p.z
    const sweep=(x,y,z)=>{
     if(y+anchor<floorLimit||y+anchor>high+.08)return false
     if(solid>=0){
      if(globalThis.cameraLimit(p.x,anchor,p.z,x,y,z)<.9999)return false
     }else{
      const steps=Math.ceil(hypot(x,y,z)/.097)
      for(let i=1;i<=steps;i++)if(!safe(i/steps,x,y,z))return false
     }
     cam.x=p.x+x;cam.y=anchor+y;cam.z=p.z+z
     return true
    }
    // Short lateral or vertical slides let the lens stay on the same
    // side of a post as the player changes direction. Keep the previous
    // view vector as a final option while drawing in around the corner.
    const t=budget/l,x=sx-vx*t,y=sy-vy*t,z=sz-vz*t
    if(!sweep(x,y,z)){
     const previous=hypot(sx,sy,sz),k=1-budget/max(.0001,previous)
     // At a grazing angle the direct line back to the intended
     // position can hit the post again. Retreat along the last
     // clear ray first. A succession of sideways steps can otherwise
     // leave the eye stranded on the far side of the corner.
     const retreatFirst=previous>this.arm+budget
     if(!retreatFirst||!sweep(sx*k,sy*k,sz*k)){
      let clear=false
      for(let off of [.04,-.04,.094,-.094,.158,-.158]){
       if(sweep(x-sa*off,y,z+ca*off)||sweep(x,y+off,z)){
        clear=true
        break
       }
      }
      // During a turn around a thin obstruction the intended arm can
      // already be extending on its far side. If the slides all fail,
      // draw in on this side before crossing to the new sight line.
      if(!clear&&!retreatFirst&&k>0)sweep(sx*k,sy*k,sz*k)
     }
    }
   }
  }
  this.trackEye=track
  this.eyeX=cam.x;this.eyeY=cam.y;this.eyeZ=cam.z
  this.eyeHeading=heading;this.eyeAngle=angle
  // At the ground and ceiling stops keep following pitch instead of
  // clipping through the pavement or a low roof.
  const actual=atan2(-dy,max(.018,-dir))
  // Fade the avatar according to where the eye actually ended up.
  const distance=!rest?hypot(cam.x-p.x,cam.y-anchor,cam.z-p.z):this.arm*u
  this.visibility=smooth(ride?.837:.66,ride?1.413:1.127,distance)
  cam.a=heading
  const lensArm=rest?this.arm:distance
  const tilt=actual+(elevated?-.046:.065)+(angle-actual)*.313-.038*(1-smooth(1.6,3.22,lensArm))
  cam.b=clamp(mix(p.b,tilt,table?smooth(.485,1.282,this.arm):rest?free:smooth(.424,2.112,lensArm)),-1.43,1.43)
  cam.fov=fov+(3.5*narrow+3.83*(1-smooth(1.862,3.712,lensArm)))*(1-closeUp)
  this.key=ride?65:64
  return cam
 }
 emit(scene,time){
  const c=scene.crowd,start=c.used
  if(!this.active||this.visibility<.001){
   this.previous=null;return
  }
  reservePoses(c)
  const w=this.w,aboard=w.seat?.walk
  const rest=w.seat?.site&&(!aboard||aboard.chair)?w.seat:null,p=rest||w.p
  const cA=cos(this.yaw),sA=sin(this.yaw)
  const floor=(x,z)=>aboard?0:clamp(w.g.floor({x:p.x+x*cA-z*sA,z:p.z+x*sA+z*cA,cut:p.cut,terrace:p.terrace,deck:w.p.deck})-this.ground,-.107,.18)
  const head=delta(p.a-this.yaw)
  pose(c.joints,start,rest?seated:w.bike?riding:walk,time,this.tread,this.motion,this.distance,5302,.617,
       this.speed,this.stride,1,{jog:this.jog,floor,bank:this.bank,
        head:rest?.57*sin(head):this.glance.yaw,pitch:p.b,
        gaze:rest?null:this.glance},
       rest?{foot:rest.table?.foot||rest.foot||0,rail:rest.table?.rail||0,raise:rest.raise,piano:rest.hands,side:rest.side,aisle:rest.aisle,packOffset:rest.packOffset,table:rest.table,base:rest.base,
        distance:rest.table?hypot(rest.table.plate.x-p.x,rest.table.plate.z-p.z):0}:null)
  if(rest?.table)clearPortrait(scene,this.camera,rest,w.service,start)
  else clearWalker(scene,this,p,start,time)
  const old=this.previous?.key===this.key?this.previous:null
  const now=c.joints.subarray(start,start+Stride)
  c.joints.set(old?this.cache:now,start+Stride)
  const yaw=this.yaw,y=this.ground+.001
  scene.push(this.key,p.x,y,p.z,yaw,color,1,5,1,this.visibility,this.speed,start/4,
             old?old.x:p.x,old?old.y:y,old?old.z:p.z,old?old.yaw:yaw)
  c.used+=Stride*2
  this.cache.set(now)
  this.previous={x:p.x,y,z:p.z,yaw,key:this.key}
 }
}
