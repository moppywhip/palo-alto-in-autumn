// A pair of riders change places at the inner door of car 3. Reserve
// the two doors on car 4 for boarding and the accessible station route.
import {abs,min,pi,atan2,sin,cos,clamp,smooth,mix,hypot,round} from './palette.js'
import {walk} from './pose.js'
import {servicePeriod} from './track.js'
import {saloonPose,service,calTrip} from './train.js'
import {calStop} from './caltrainPlan.js'
import {carBay,carModel,coachFloor,slidingStep,platformFloor} from './caltrainLayout.js'
import {trainPoint} from './caltrainRide.js'

// Heights relative to rail head. Both the shoe and the hips follow the
// two risers through the real door sill, with a short plant on the tread.
const riser=l=>l<1.571?coachFloor:l<1.799?slidingStep:platformFloor
const hips=l=>coachFloor-(coachFloor-slidingStep)*smooth(.932,1.344,l)
 -(slidingStep-platformFloor)*smooth(1.506,1.941,l)
const walkLength=l=>l+.584*smooth(2.21,4.106,l)
const step=.978
function rider(i,k,s,c){
 const form={head:0,pitch:0,jog:0,
  floor(x,z){
   if(this.lateral<.637||this.lateral>2.682)return 0
   // Match stepAt in pose.js. Each sole stays planted at its own
   // height from contact through toe-off while the hips cross the gap.
   const cycle=this.cycle+(z>0?.5:0),p=cycle-Math.floor(cycle)
   const len=this.forward*step,u=this.lateral+len*(.254-p)+.063*s*this.forward
   const h=riser(u),H=riser(u+len)
   const blend=H>h?smooth(.527,.68,p):smooth(h===coachFloor?.91:.81,1,p)
   const ankle=h===coachFloor&&H<h?.053*sin(pi*clamp((p-.852)/.148))**2:0
   return (mix(h,H,blend)+ankle-this.base)/s
  }}
 return {act:walk,k,s,c,index:55530+i,phase:3.013+i*.793,delta:0,form}
}
function travellers(d){
 const cab=saloonPose(calStop,d,2)
 const pair=d<0?[rider(0,20,1.012,0x754241),rider(1,25,.971,0x4b6773)]:
  [rider(2,29,.955,0x896649),rider(3,23,1.034,0x2f4b65)]
 return {cab,pair,out:0,doorAt:carBay(carModel(2,d)).doorAt}
}
// Quadratic ends bring each passenger to rest before the body turns.
// Use almost the whole open time, leaving the vestibule clear first.
function stride(t,duration){
 const r=.626,u=clamp(t,0,duration),v=min(u,duration-u)
 const s=(v<r?v*v/(2*r):v-r*.5)/(duration-r)
 return u<duration*.5?s:1-s
}
const phase=(at,d)=>{
 const t=at-(d<0?81-calTrip:6+calTrip)
 return t-servicePeriod*round(t/servicePeriod)
}
// When the player is already waiting in the landing space, use the
// next service for this exchange. Someone taking the subway underneath
// doesn't occupy the platform. Moving walkers see the normal passers.
function occupied(c,p,doorAt){
 if(!p||p.cut||p.deck||abs(p.z-c.z)>11||abs(p.x-c.x)>5.3)return false
 const u=cos(c.angle),v=sin(c.angle),x=p.x-c.x,z=p.z-c.z
 const across=z*u-x*v,along=x*u+z*v+doorAt
 return across>1.457&&across<4.893&&abs(along)<.789+1.548*smooth(1.82,3.473,across)
}
function change(set,scene,d,time,place,p){
 let clock=scene.railView?.d===d?scene.railView.at:time+(scene.railOffset||0)
 let t=phase(clock,d)
 // Calling the next service preserves the departing consist on its
 // old clock. Let both passengers finish stepping out or in with it.
 if(scene.railTail)for(const tail of scene.railTail){
  if(tail.d!==d||tail.until<=time)continue
  const age=phase(time+tail.previous,d)
  if(abs(age)<abs(t)){t=age;clock=time+tail.previous}
 }
 if(t<set.last-18&&!set.hold)set.out^=1
 if(set.last==null||t< -5.78)set.hold=occupied(set.cab,p,set.doorAt)
 set.last=t
 const action=set.hold?-7:t
 let car=null
 for(let j=0;j<2;j++){
  const a=set.pair[j],side=j?-1:1,out=j===set.out
  const start=out?-5.78:-.12,duration=out?4.944:5.192
  const f=stride(action-start,duration)
  const l=mix(-.783,4.106,out?f:1-f),inside=l<.01
  if(inside&&abs(t)>22.06)continue
  if(inside&&!car){
   const run=service(clock,d,calStop)
   car=saloonPose(run.z,d,2)
  }
  const basis=inside?car:set.cab
  const arm=clamp((l-2.21)/1.896)
  const offset=1.548*side*smooth(2.21,4.106,l)
  const slope=1.548*side*6*arm*(1-arm)/1.896
  // Face the next doorway while waiting. After alighting turn back
  // along the walk. Inside the train stand clear of the sliding pair.
  const wait=side*.275
  let yaw=atan2(1,slope)
  if(out)yaw-=(pi-wait)*smooth(4.41,5.997,action-start)
  else yaw+=-pi+wait*(1-smooth(-.433,.714,action-start))+pi*smooth(4.602,6.12,action-start)
  const base=hips(l),p=trainPoint(basis,-set.doorAt+offset,base,l)
  const ease=clamp(min(action-start,start+duration-action)/.626)
  const travel=(out?1:-1)*walkLength(l)
  a.delta=.254+(.063*a.s-(out?1:-1)*walkLength(1.748))/step
  a.form.cycle=travel/step+a.delta;a.form.base=base;a.form.lateral=l;a.form.forward=sin(yaw)
  a.form.head=wait*(1-ease)*sin(time*.61+a.phase)
  a.form.pitch=-.514*smooth(.377,1.26,l)*(1-smooth(2.036,2.812,l))
  a.fade=inside?1-smooth(62,96,abs(basis.z-set.cab.z)):1
  if(!a.fade)continue
  const pace=4.889*ease*hypot(1,slope)/(duration-.626)
  place(a,p.x,p.y,p.z,basis.angle+yaw,pace,ease,travel,step)
 }
}

export function platformExchange(scene,time,place,walker){
 const p=walker?.seat?null:walker?.p
 const pairs=scene.railTravellers??=[travellers(-1),travellers(1)]
 change(pairs[0],scene,-1,time,place,p)
 change(pairs[1],scene,1,time,place,p)
}
