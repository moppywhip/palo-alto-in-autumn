// The walker is the sole gameplay position. The camera orbits its own
// target, retracts before clipping a barrier and eases back into free air.
// Actors, directions, Street View and the map stay tied to the walker.
import {cos,sin,atan2,hypot,min,max,smooth,mix,clamp,abs,pi} from './palette.js'
import {delta,approach} from './walk.js'
import {pose,walk,riding,seated,Stride} from './pose.js'
import {roomAt} from './rooms.js'
import {underFlats} from './hamiltonCourt.js'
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
  this.previous=null;this.active=false;this.fresh=true;this.visibility=0
  this.ground=this.w.g.floor(p)
  Object.assign(this.camera,p)
 }
 motionStep(dt){
  const w=this.w,p=w.p
  const x=p.x-this.lastX,z=p.z-this.lastZ,ds=hypot(x,z)
  this.lastX=p.x;this.lastZ=p.z
  const oldYaw=this.yaw
  if(ds>.001){
   const a=atan2(z,x)
   // Turning to walk sideways also turns the upper body. A stationary
   // orbit leaves the body at rest, so it can be viewed from any angle.
   let turn=delta(a-this.yaw)
   let rate=w.bike?10:17.5
   this.yaw=delta(this.yaw+clamp(turn*(1-Math.exp(-rate*dt)),-11.46*dt,11.46*dt))
  }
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
 solve(dt,enabled){
  this.motionStep(dt)
  const w=this.w,rest=w.seat?.site?w.seat:null,p=rest||w.p,nav=p.terrace?w.g.terrace:w.g,cam=this.camera
  const baseY=rest?rest.base:w.height
  if(rest){
   this.ground=rest.base;this.yaw=rest.center
   this.speed=this.motion=0
  }
  if(!enabled){
   this.active=false;this.fresh=true;this.previous=null;this.visibility=0
   const {x,y,z,a,b,fov}=p
   Object.assign(cam,{x,y,z,a,b,fov});return cam
  }
  this.active=true
  const indoors=p.terrace||roomAt(p.x,p.z)>=0
  const angle=clamp(p.b-.241,-1.135,.99)
  const ride=w.bike,packed=indoors||!!p.cut
  // Keep the line to the walker beneath the tiled arcade as the camera
  // passes its outer posts. A ray can clear the eave but crop the screen.
  const cover=underEaves(p.x,p.z)||underFlats(p.x,p.z)
  const base=rest?3.136:(packed?2.802:mix(ride?4.485:3.791,ride?3.175:2.802,cover))+min(.325,this.speed*.051)
  const full=clamp(base*.57735/Math.tan(p.fov*pi/360),rest?2.51:packed?2.56:mix(3.317,2.56,cover),5.036)
  const slide=packed?.184:mix(ride?.289:.364,.184,cover)
  const pivot=rest?1.162+rest.raise:ride?1.453:1.372,anchor=baseY+pivot
  const floorLimit=baseY+.287,high=baseY+mix(packed?(p.cut?2.477:2.359):5.316,1.946,cover)
  const dir=-cos(angle)*full
  const dy=clamp(anchor-sin(angle)*full,floorLimit,high)-anchor
  // Some backrests sit against masonry. Pick the first open shoulder
  // on arrival, then keep that orbit relative to the player's input.
  // Rechecking every frame would yank the lens as traffic goes by.
  if(rest&&rest.orbit==null&&typeof globalThis.cameraLimit==='function'){
   const room=a=>globalThis.cameraLimit(p.x,anchor,p.z,
     cos(a)*dir-sin(a)*slide,dy,sin(a)*dir+cos(a)*slide)
   let best=room(p.center)
   if(best>=0){
    rest.orbit=0
    if(best<.622)for(let t of [.588,-.588,1.044,-1.044,1.367,-1.367,1.731,-1.731,2.13,-2.13,2.471,-2.471]){
     const reach=room(p.center+t)
     const score=reach-.092*abs(t)
     if(score>best){best=score;rest.orbit=t}
     if(reach>.961)break
    }
   }
  }
  const heading=p.a+(rest?.orbit||0)
  const ca=cos(heading),sa=sin(heading)
  const dx=ca*dir-sa*slide,dz=sa*dir+ca*slide
  const reach=hypot(dx,dy,dz)
  const lower=!!p.cut||!!p.below
  // Sweep a small ball rather than testing only where the eye would end
  // up. This also catches thin storefront glass and fence segments.
  const safe=u=>{
   const x=p.x+dx*u,y=anchor+dy*u,z=p.z+dz*u
   if((!rest||reach*u>.91)&&nav.occupied(x,z,.192,lower))return false
   if(!p.cut&&y<nav.height(x,z)+.246)return false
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
  // towards the same lens, and leave space to turn near short railings.
  if(solid>=0&&limit>1.72&&!packed&&!rest){
   const drop=ride?.47:.681
   const low=globalThis.cameraLimit(p.x,anchor-drop,p.z,dx,dy+drop,dz)
   if(low>=0&&low<solid)limit=min(limit,max(1.67,low*reach))
  }
  if(solid<0)for(let i=1;i<=n;i++){
   if(safe(i/n))continue
   let lo=(i-1)/n,hi=i/n
   for(let j=0;j<5;j++){
    let t=(lo+hi)*.5
    if(safe(t))lo=t;else hi=t
   }
   limit=reach*lo;break
  }
  if(this.fresh||this.preparing&&solid>=0)this.arm=limit
  this.preparing=solid<0
  this.fresh=false
  this.arm=min(limit,approach(this.arm,limit,4.638,dt))
  const f=this.arm/reach
  const free=smooth(.424,2.112,this.arm)
  const y=mix(rest?rest.y:baseY+(ride?1.76:1.633),anchor+dy*f,free)
  // Near an obstruction the lens rises to eye height. This describes a
  // second segment. Its swept volume can differ from the original arm.
  const safeFraction=solid>=0&&free<1?globalThis.cameraLimit(p.x,anchor,p.z,dx*f,y-anchor,dz*f):1
  const u=safeFraction<0?1:safeFraction
  this.visibility=smooth(ride?.837:.66,ride?1.413:1.127,this.arm*u)
  cam.x=p.x+dx*f*u;cam.z=p.z+dz*f*u
  cam.y=mix(anchor,y,u)
  // At the ground and ceiling stops keep following pitch instead of
  // clipping through the pavement or a low roof.
  const actual=atan2(-dy,max(.018,-dir))
  cam.a=heading
  cam.b=clamp(mix(p.b,actual+.065+(angle-actual)*.313-.038*(1-smooth(1.6,3.22,this.arm)),free),-1.43,1.43)
  cam.fov=p.fov+(packed?3.5:3.5*cover)+3.83*(1-smooth(1.862,3.712,this.arm))
  this.key=ride?65:64
  return cam
 }
 emit(scene,time){
  const c=scene.crowd,start=c.used
  if(!this.active||this.visibility<.001||start+Stride*2>c.joints.length||scene.count>=2048){
   this.previous=null;return
  }
  const w=this.w,rest=w.seat?.site?w.seat:null,p=rest||w.p
  // Passers-by between the lens and the player's shoulders should not
  // replace the whole view with the back of a jacket. Keep their shadow
  // and fade the skin only over the short obstructed part of the walk.
  const lens=this.camera,rx=lens.x-p.x,rz=lens.z-p.z,r2=rx*rx+rz*rz
  const data=scene.stream
  if(r2>.186)for(let i=0;i<16*scene.count;i+=16){
   if(data[i+7]!==5)continue
   const x=data[i+1]-p.x,z=data[i+3]-p.z
   if(x*x+z*z>r2+5)continue
   const u=clamp((x*rx+z*rz)/r2,.025,1)
   const y=mix(this.ground+1.214,lens.y,u)
   if(y>data[i+2]+data[i+6]*2.016||y<data[i+2]-.118)continue
   const d=hypot(x-u*rx,z-u*rz)
   if(d>.682)continue
   if(data[i+8]===0)data[i+8]=-1
   data[i+9]=smooth(.267,.682,d)
  }
  const cA=cos(this.yaw),sA=sin(this.yaw)
  const floor=(x,z)=>clamp(w.g.floor({x:p.x+x*cA-z*sA,z:p.z+x*sA+z*cA,cut:p.cut,terrace:p.terrace})-this.ground,-.107,.18)
  const head=delta(p.a-this.yaw)
  pose(c.joints,start,rest?seated:w.bike?riding:walk,time,this.tread,this.motion,this.distance,5302,.617,
       this.speed,this.stride,1,{jog:this.jog,floor,bank:this.bank,
        head:rest?.57*sin(head):clamp(head,-.83,.83)*.433*this.motion,pitch:p.b},
       rest?{foot:0,raise:rest.raise,side:rest.side}:null)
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
