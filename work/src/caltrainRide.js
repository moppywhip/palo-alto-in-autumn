// A one-stop ride on the physical middle car. This shares the coach view
// controls but the passenger, the cabs and both crossing gates all follow
// the same service clock. Waiting changes that clock alone.
import {abs,min,max,clamp,cos,sin,pi,mix,smooth} from './palette.js'
import {delta} from './walk.js'
import {servicePeriod} from './track.js'
import {calStop} from './caltrainPlan.js'
import {paloStop,service,calTrip,coachPose,trainRange} from './train.js'
import {doorAt,windowPlace,windowSide,coachFloor} from './caltrainCoach.js'

const stations={3:'Palo Alto',4:'California Avenue'}
const centre=k=>k===3?paloStop:calStop
const way=k=>k===3?1:-1
const due=k=>k===3?6:81-calTrip
const period=t=>t-servicePeriod*Math.floor(t/servicePeriod)
const local=(w,k)=>{
 const c=coachPose(centre(k),way(k),false,true),{x,z}=w.p
 const t=(x-c.x)*cos(c.angle)+(z-c.z)*sin(c.angle)
 const l=(z-c.z)*cos(c.angle)-(x-c.x)*sin(c.angle)
 return {c,t,l,s:t<0?-1:1}
}
const railNow=w=>w.world.life.time+(w.world.life.railOffset||0)
export function caltrainPlatform(w){
 if(!w.world?.data?.oldPaloAlto||w.seat||w.p.cut||w.p.deck)return 0
 const k=w.p.z<0?3:4
 if(abs(w.p.z-centre(k))>9.25||w.p.x< -227||w.p.x> -186)return 0
 const {t,l}=local(w,k)
 return abs(t)<9.21&&l>1.99&&l<3.576?k:0
}
// A passenger has to reach the opening before the closing warning.
// Show the wait cue instead of trying to pass through a moving door.
export function caltrainDoors(w,k){
 if(k!==3&&k!==4||!w.world.data?.oldPaloAlto)return false
 const age=period(railNow(w)-due(k)+10)-10
 if(age< -5.47||age>4.36)return false
 const {t,s}=local(w,k)
 return age+abs(t-s*doorAt)/2.887<=4.36
}
export function caltrainWait(w,time){
 const life=w.world.life,k=caltrainPlatform(w)
 const previous=life.railOffset||0
 if(!k||caltrainDoors(w,k))return previous
 const now=time+previous,age=period(now-due(k))
 const wait=servicePeriod-age
 // The nearest cab starts beyond the train's view distance. If that train
 // is already coming, let the player watch the whole approach.
 const approach=max(38.06,44.5-age)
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
export function trainPoint(c,t,h,l){
 const u=t-h*c.pitch,U=cos(c.angle),V=sin(c.angle)
 return {x:c.x+u*U-l*V,y:c.y+h+t*c.pitch,z:c.z+u*V+l*U}
}
function doorway(c,s){
 return trainPoint(c,s*doorAt,.153,3.054)
}
function entryPath(q,w){
 const {c,t,l,s}=q
 const door=s*doorAt,seat=s*(windowPlace+.083),inward=-pi/2
 const approach=.426+abs(t-door)/2.887
 const aisle=s>0?-pi:0,window=s>0?1.267:pi-1.267
 // Positions are measured relative to the moving coach. The head rises
 // over the threshold, passes between the two vestibule partitions, then
 // turns along the free space in front of the pair of cantilevered seats.
 return [
  [0,t,w.p.y-c.y,l,delta(w.p.a-c.angle),w.p.b],
  [approach,door,1.802,2.181,inward,-.126],
  [approach+.506,door,2.209,1.357,inward,-.122],
  [approach+1.031,door,2.295,.143,aisle,-.138],
  [approach+1.832,4.483*s,2.309,.084,aisle,-.116],
  [approach+2.344,4.141*s,2.201,.842,pi*.5,-.247],
  [approach+2.993,seat,coachFloor+1.266,windowSide,window,-.036]
 ]
}
export function boardCaltrain(w,k){
 if(caltrainPlatform(w)!==k||!caltrainDoors(w,k))return false
 const q=local(w,k),{c,s}=q,d=way(k)
 const at=railNow(w),phase=period(at-due(k)+10)-10
 const boarding=entryPath(q,w)
 const center=delta(c.angle+(s<0?pi:0))
 const bus={caltrain:true,d,door:1,stop:{platform:k},at,until:at+calTrip-phase,z:c.z}
 w.stop()
 w.bike=false;w.endLook=0;w.velocity=0;w.arrivedByBus=null
 w.seat={site:'caltrain',shuttle:bus,center,raise:.023,side:s,
  from:k,to:7-k,window:[s*1.267,-.036],street:[delta(-.459-(s<0?pi:0)),-.237],
  a:delta(center+s*1.267),b:-.036,exterior:false,boarding,entered:at}
 w.follow.reset()
 caltrainFrame(w,0,false)
 return true
}
export function leaveCaltrain(w,jump=false){
 const r=w.seat,bus=r.shuttle,life=w.world.life
 const k=bus.stop?.platform||r.to
 life.railView=null
 w.seat=null
 if(jump)return
 if(!bus.stop){
  life.railOffset=period(bus.until-life.time)
  life.railTail=null
 }
 const c=coachPose(centre(k),bus.d,false,true)
 const {x,z}=doorway(c,r.side)
 w.go({x,z,a:delta(c.angle+pi/2),b:-.05})
 w.arrivedByBus=stations[k]
}
function walkThrough(path,t,leaving){
 const end=path.at(-1)[0],at=clamp(t,0,end)
 let i=1
 while(i<path.length-1&&path[i][0]<at)i++
 const a=path[i-1],b=path[i],k=(at-a[0])/(b[0]-a[0])
 const pose=[]
 // Monotone cubic interpolation preserves a clear passage around corners.
 for(let j=1;j<=3;j++){
  const slope=(a,b)=>(b[j]-a[j])/(b[0]-a[0])
  const slopeAt=(x,y)=>x*y<=0?0:2*x*y/(x+y)
  const v=slope(a,b)
  const h=i>1?slopeAt(slope(path[i-2],a),v):0
  const H=i+1<path.length?slopeAt(v,slope(b,path[i+1])):0
  pose.push(mix(a[j],b[j],k*k*(3-2*k))+(b[0]-a[0])*k*(1-k)*((1-k)*h-k*H))
 }
 // Head turns anticipate the next corner. When standing up, look
 // along the aisle before turning out, without rotating by a half-turn
 // to follow each brief sidestep through the pair of seats.
 const threshold=path[1][0],inward=path[1][4],aisle=path[3][4],window=path.at(-1)[4]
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
function outsideView(r,f,c,dt,fov){
 const yaw=delta(r.a-c.angle)
 // Clear the whole train, including the adjacent coupled cars. A nearly
 // longitudinal view needs more elevation than a broadside view.
 const b=clamp(r.b,-1.195,-.092-.157*(1-smooth(.046,.321,abs(sin(yaw)))))
 const u=-cos(r.a)*cos(b),v=-sin(r.a)*cos(b),h=-sin(b)
 const near=min(2.038/max(.001,abs(sin(yaw))*cos(b)),3.11/h)+.119
 const d=23.19-near,y=c.y+2.118
 const hit=globalThis.cameraLimit?.(c.x+near*u,y+near*h,c.z+near*v,d*u,d*h,d*v)??1
 const safe=hit<0?1:clamp(hit)
 r.view=min(safe,mix(r.view??safe,safe,1-Math.exp(-dt*3.08)))
 const dist=near+max(.804,d*r.view)
 Object.assign(f.camera,{x:c.x+dist*u,y:y+dist*h,z:c.z+dist*v,a:r.a,b,fov})
}
export function caltrainFrame(w,dt,photo){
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
 const elapsed=bus.at-r.entered,end=r.boarding.at(-1)[0]
 const exiting=bus.at-bus.until+2.417
 let point
 if(elapsed<end)point=walkThrough(r.boarding,elapsed,false)
 if(atEnd&&exiting>=0){
  if(!r.exitPath){
   r.exitPath=entryPath({s:r.side,c,t:r.side*doorAt,l:3.054},w)
   r.exitPath[0]=[0,r.side*doorAt,1.789,3.054,-pi/2,-.05]
  }
  point=walkThrough(r.exitPath,r.exitPath.at(-1)[0]-exiting,true)
 }
 const seat=trainPoint(c,r.side*windowPlace,coachFloor,windowSide)
 const [t,h,l,yaw,tilt]=point||[r.side*(windowPlace+.083),coachFloor+1.266,windowSide,r.side>0?1.267:pi-1.267,-.036]
 // With the head turned toward the aisle, lean away from the
 // backrest and look over the adjacent seat. Keep the view anchored
 // at the window during the normal straight-ahead ride.
 const exterior=r.exterior
 const relative=center+look-c.angle
 const turn=max(-sin(relative),-r.side*cos(relative))
 const lean=exterior?0:smooth(0,.91,turn)*smooth(end,end+.736,elapsed)*(1-smooth(-.733,0,exiting))
 const eye=trainPoint(c,t+.156*r.side*lean,h+.058*lean,l-.067*lean)
 r.x=seat.x;r.z=seat.z;r.base=seat.y
 f.active=exterior;f.visibility=exterior&&!point?1:0;f.ground=r.base;f.speed=f.motion=0;f.yaw=center;f.key=64
 w.bike=false;w.velocity=0;w.height=c.y
 const manual=1-smooth(1.112,3.403,exiting)
 const a=delta(c.angle+yaw+delta(look-r.side*1.267)*manual)
 const b=clamp((r.b+.036)*manual+tilt+.63*c.pitch*cos(a-c.angle),-1.28,1.31)
 Object.assign(w.p,{...eye,a,b,cut:null,campusGround:null})
 if(exterior)outsideView(r,f,c,dt,photo?w.p.fov:64)
 else Object.assign(f.camera,{...eye,a,b,fov:photo?w.p.fov:76})
}
