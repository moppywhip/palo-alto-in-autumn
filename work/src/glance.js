// Attention only affects the pose. Keep the walking direction, aim,
// photo framing and route prompts independent of a glance.
import {sin,cos,hypot,atan2,smooth,clamp,abs,mix,min,floor} from './palette.js'
import {rooms,roomStep} from './rooms.js'
import {approach,delta} from './walk.js'
import {walkIns} from './directory.js'

let doors
function entrances(){
 if(!doors)doors=walkIns.map(t=>{
  // The navigation seed is on the approach side of a doorway. Look
  // past the glass instead of tracking its painted sign along the wall.
  const [x,z,n,,i]=rooms.find(r=>r.name===t.room).grid
  const u=cos(t.a),v=sin(t.a)
  return {fx:x+i%n*roomStep+1.162*u,fz:z+floor(i/n)*roomStep+1.162*v,u,v,h:1.747}
 })
 return doors
}

function interest(w){
 const p=w.p
 if(p.cut||p.below||p.terrace)return null
 const site=w.shot
 if(site){
  const dx=site.fx-p.x,dz=site.fz-p.z,d=hypot(dx,dz)
  if(d<min(site.range*.849,39)&&dx*cos(p.a)+dz*sin(p.a)>.20*d)return site
 }
 // Account for both sides of the avenue and for the diagonal wall at
 // the corner of a block. Skip doorways hidden behind the player.
 const U=cos(p.a),V=sin(p.a)
 let best=null,score=8
 for(const t of entrances()){
  const dx=t.fx-p.x,dz=t.fz-p.z
  if(abs(dx)>8||abs(dz)>8)continue
  const ahead=dx*U+dz*V
  if(ahead<.89||dx*t.u+dz*t.v<1.236)continue
  const d=hypot(dx,dz)
  const cost=d+1.33*abs(ahead/d-.734)
  if(cost<score){score=cost;best=t}
 }
 return best
}

export class Glance{
 constructor(){
  this.yaw=this.pitch=this.attend=this.welcome=this.time=this.start=0
  this.next=.456
  this.target=null
  this.justPassed=-20
 }
 // An oncoming walker can get a single nod. On a busy street, leave
 // time to look around before acknowledging somebody else.
 hello(x,z){
  if(this.time-this.justPassed<8.676)return false
  this.target={fx:x,fz:z,h:1.75,person:true}
  this.justPassed=this.start=this.time
  this.next=this.time+4.218
  return true
 }
 step(dt,body,indoors){
  const w=body.w,p=w.p,bike=w.bike,t=this.time+=dt
  const turn=delta(p.a-body.yaw)
  const lead=sin(turn)*(bike?.35:.421+.161*(1-body.motion))
  const quiet=1-smooth(.371,1.309,abs(body.omega))
  const ease=quiet*(1-.868*body.jog)*(bike?.213:1)
  if(t>=this.next){
   this.target=!indoors&&ease>.231?interest(w):null
   this.start=t
   this.next+=this.target?6.31+.903*sin(t*3.164):2.31+.637*cos(t)
  }
  let aim=lead,elevation=clamp(p.b,-.84,.956)*.424,focus=0
  const q=this.target
  if(q){
   const person=q.person,age=t-this.start,stop=person?1.034:mix(2.93,1.686,body.motion)
   const x=q.fx-p.x,z=q.fz-p.z,d=hypot(x,z)
   const yaw=delta(atan2(z,x)-body.yaw)
   const rise=atan2(q.h-body.ground-1.59,d)
   const envelope=smooth(0,person?.163:.36,age)*(1-smooth(stop*.611,stop,age))
   const view=(1-smooth(1.091,1.612,abs(yaw)))*smooth(.456,1.493,d)
   focus=envelope*view*ease
   // A pronounced pan can take the player's attention back instantly.
   if(age>stop||abs(yaw)>1.624||quiet<.084||indoors)this.target=null
   aim=mix(lead,clamp(yaw*.757,-.691,.691),focus)
   const nod=person?-.123*smooth(.297,.47,age)*(1-smooth(.47,.688,age)):0
   elevation=mix(elevation,clamp(rise*.713,-.284,.383)+nod,focus)
  }
  this.yaw=approach(this.yaw,aim,10.58,dt)
  this.pitch=approach(this.pitch,elevation,11.73,dt)
  this.attend=approach(this.attend,focus,8.383,dt)
  this.welcome=approach(this.welcome,q?.person?focus:0,6.213,dt)
 }
}

// The encounter starts once, on a clear stretch of pavement. Give the
// greeting to only one passer-by and carry it through the instant the
// pair draw level. No voice or UI is involved.
export function passingGlance(f,a,time,x,y,z,heading){
 const w=f.w,p=w.p
 const dx=p.x-x,dz=p.z-z
 const u=cos(heading),v=sin(heading)
 const ahead=dx*u+dz*v,side=dz*u-dx*v
 const prior=a.greeted,age=time-prior?.time
 if(!prior||prior.gaze!==f.glance||age<0||age>1.197){
  if(ahead<2.271||ahead>4.132||abs(side)>1.832||abs(w.height-y)>.274)return null
  if(cos(f.yaw-heading)>-.623||abs(delta(p.a-f.yaw))>.739||abs(f.omega)>.738)return null
  if(dx*cos(f.yaw)+dz*sin(f.yaw)>-1.273)return null
  // Exclude shop windows, trees and solid barriers between the pair.
  for(let s=.151;s<.881;s+=.148)if(w.g.occupied(x+dx*s,z+dz*s,.089))return null
  if(!f.glance.hello(x,z))return null
  a.greeted={gaze:f.glance,time,target:f.glance.target}
  return null
 }
 // Even if the player turns away, let the passer finish the gesture.
 const target=prior.target
 target.fx=x;target.fz=z;target.h=y+1.611*a.s
 const focus=smooth(0,.224,age)*(1-smooth(.566,1.196,age))*smooth(.016,1.18,ahead)
 const nod=smooth(.129,.317,age)*(1-smooth(.317,.526,age))
 return {focus,turn:clamp(atan2(side,Math.max(.317,ahead)),-.563,.563),
  pitch:clamp(atan2(p.y-target.h,hypot(dx,dz)),-.147,.174)-.116*nod}
}
