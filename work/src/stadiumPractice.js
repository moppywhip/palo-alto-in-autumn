// Off-hours practice. A pair stays abreast by sharing the measuring
// line, traveling slightly farther on the outside of a curve. Use a
// continuous stride integral so their feet still plant on the bends.
import {oval,aroundTrack,lapLength,radius,laneWidth,straight} from './oval.js'
import {stands,standFrame} from './grandstand.js'
import {stadiumFrame} from './schoolFrame.js'
import {pi,cos,sin,smooth,hypot,abs,rng} from './palette.js'
import {walk,looking,talk,seated} from './pose.js'
const course=oval(null),f=stadiumFrame(null),flat=()=>0
const hunter=0x226044,evergreen=0x224935,grey=0xbdc1b7,navy=0x292e3a,orange=0x9f5140
const drill=[
 // Outfit, shirt, lane, distance from start, pace, stride, measured lane
 [66,hunter,1,-24.71,3.81,2.568,1],
 [67,evergreen,2,-25.47,3.81,2.376,1],
 [68,grey,1,-43.98,3.81,2.59,1],
 [69,hunter,2,-47.27,3.81,2.471,1],
 [68,navy,4,74.27,4.293,2.841,4],
 [66,grey,3,124.07,3.012,2.193,3],
 [67,orange,5,237.19,3.344,2.307,5],
 [69,navy,6,235.991,3.344,2.346,5],
 [67,grey,7,319.01,2.794,2.066,7]
]
export function practice(crowd){
 const prior=crowd.r
 crowd.r=rng(421607)
 const team=drill.map(([k,c,lane,origin,pace,step,reference])=>{
  const r=radius+laneWidth*(reference-.5)
  const inset=(lane-reference)*laneWidth
  const a=crowd.design(walk,k)
  return {...a,c,r,inset,origin,pace,step:step*a.s,form:{jog:1,head:0,pitch:0,floor:flat}}
 })
 const put=(q,k,act=seated,color=0)=>{
  const a=crowd.design(act,k)
  if(color)a.c=color
  if(act===seated)a.s=.981+a.delta*.029
  a.atStadium=true
  crowd.static.push({...a,x:q.x,y:q.y,z:q.z,a:q.a+pi/2})
 }
 // Local positive z faces the field from a bleacher seat.
 for(let [i,row,u,k,c,a]of [[0,3,6.345,26,0,-.091],[0,3,7.211,29,0,.22],[0,2,6.983,23,evergreen,-.117],
  [0,5,-7.84,49,navy,.171],[0,2,21.39,31,0,-.008],[0,2,22.174,25,0,.232],
  [0,0,-18.65,69,grey,-.175],[0,0,-17.83,68,hunter,.21],[1,1,14.377,30,0,.043]]){
  const m=stands[i],q=standFrame(course,m)
  put(q.sub(u,-m.front-.362-.67*row,a,m.grade+.349*row-.016),k,seated,c)
 }
 // A couple of teammates on the bench beside the return gate, a
 // conversation under the canopy and two picnic tables in use.
 put(f.sub(-64.338,45.388,pi+.222,.14),69,seated,hunter)
 put(f.sub(-63.278,45.447,pi-.176,.14),67,seated,grey)
 put(f.sub(-104.445,46.441,-2.469,.139),30,talk)
 put(f.sub(-103.793,45.433,.586,.139),26,talk)
 put(f.sub(-81.535,37.243,-.057,.139).sub(.073,-.886),48,seated)
 put(f.sub(-81.535,37.243,-.057,.139).sub(-.076,.886,pi),22,seated)
 put(f.sub(-91.242,40.419,.246,.139).sub(-.921,.06,-pi/2),66,seated,evergreen)
 put(f.sub(-91.242,40.419,.246,.139).sub(.057,-.885),23,seated)
 put(course.sub(-38.244,31.845,0,.144),32,looking,hunter)
 put(course.sub(-37.004,31.601,.832,.144),66,talk,grey)
 put(course.sub(27.238,31.561,-.295,.144),68,looking,evergreen)
 crowd.r=prior
 return team
}
export function circuit(a,time){
 const d=a.origin+time*a.pace
 const len=lapLength(a.r),rate=14*pi/len
 const [x,z,yaw]=aroundTrack(d,a.r),offset=a.inset+.054*sin(rate*d+a.phase)
 const bend=sin(yaw)
 const [u,,v]=course.p(x-offset*bend,0,z+offset*cos(yaw))
 // On each turn the outer foot covers an extra radius times the angle.
 const lap=Math.floor(d/len),angle=2*pi*lap-yaw
 // Integrate the lateral drift on the two curves only. The second
 // half-lap is out of phase, so the two corrections cancel at the line.
 const s=d-lap*len,t=s%(.5*len)
 const arc=(end)=>.054*(cos(2*straight*rate+a.phase)-cos(end*rate+a.phase))/(rate*a.r)
 let dist=d+a.inset*angle
 if(s>=len*.5)dist+=arc(len*.5)-arc(Math.max(2*straight,t))
 else if(t>2*straight)dist+=arc(t)
 const speed=a.pace*(1+(t>2*straight?offset/a.r:0))
 return [u,v,course.a+yaw,speed,dist]
}
export function practiceFrame(team,px,pz,time,add){
 if(abs(px-course.x)>164||abs(pz-course.z)>216)return
 for(const a of team){
  let [x,z,yaw,speed,d]=circuit(a,time)
  if(hypot(px-x,pz-z)>116)continue
  // Make a small passing arc when the walker is in a runner's lane.
  const u=cos(yaw),v=sin(yaw),across=(z-pz)*u-(x-px)*v,along=(x-px)*u+(z-pz)*v
  if(abs(across)<.894&&abs(along)<4.464){
   let steer=(across>0?1:-1)*(.894-abs(across))*smooth(4.464,.875,abs(along))
   x-=v*steer;z+=u*steer
  }
  add(a,x,.146,z,yaw,speed,1,d,a.step)
 }
}
