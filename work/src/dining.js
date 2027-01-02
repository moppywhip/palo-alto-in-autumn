import {cohoTables,cohoPoint,inCoho} from './cohoPlan.js'
import {odoriTables,odoriPoint,odoriRoom,seatWall,barWall,divider,doorZ,backWall} from './calOxfordOdoriPlan.js'
import {starTables,starPoint} from './calWestGrantStarPlan.js'
// Table coordinates belong to the room builders. A guest's standing
// position remains free in the aisle while the seated camera leans in.
import {awayAt,setDown as readyAt,handoff,bringOrder,aisle} from './tableService.js'
import {zolaTables,Z} from './zolaPlan.js'
import {unionTables,counterSeat} from './unionTables.js'
import {outsideSeats} from './unionOutside.js'
import {wildTables} from './wildTables.js'
import {villageLocal} from './villagePlan.js'
import {atan2,sin,cos,pi,smooth,mix,hypot,abs,min,clamp} from './palette.js'
// The street and indoor prompts name the actual table being offered.
// In particular there is room to walk between the two outdoor prompts.
function location(t){
 if(t.id==='coho-lounge')return 'by the leather chairs'
 if(t.id==='coho-counter')return 'across from the pastry case'
 if(t.id==='coho-stage')return 'near the piano'
 if(t.id==='odori-glass')return 'in the window booth'
 if(t.id==='odori-wave')return 'by the wave mural'
 if(t.id==='odori-counter')return 'at the sushi counter'
 if(t.id==='odori-corner')return 'at the far stool'
 if(t.id==='star-sherman')return 'at the Sherman windows'
 if(t.id==='star-corner')return 'by El Camino'
 if(t.id==='star-sun')return 'under a yellow umbrella'
 if(t.id==='585-bar')return 'across from the bar'
 if(t.id==='585-dining')return 'in the dining room'
 if(t.bar)return 'at the bar'
 if(t.id==='271-window')return 'by the doors'
 if(t.id==='271-curb')return 'in the parklet'
 if(t.id==='sun'||t.id==='oak')return 'on the patio'
 if(t.id==='shibori')return 'by the banquette'
 if(t.id==='teal')return 'in the lounge'
 if(t.id==='poppies')return 'by the windows'
 if(t.top>.68)return 'at a high-top'
 if(t.chair.z> -14.83)return 'by the windows'
 return t.chair.x>134.93?'by the planters':'by the chalkboards'
}
const seats=(list,venue,landmark)=>list.map(t=>{
 const {x,z,y:base,a}=t.chair,center=a+pi*.5,u=cos(center),v=sin(center)
 const raise=t.top-.465,y=base+1.236+raise
 const side=(t.approach[1]-z)*u-(t.approach[0]-x)*v<0?1:-1
 const seat={site:landmark,venue,table:t,location:location(t),x,y,z,u,v,base,center,side,raise}
 // Keep the backpack clear of the plinth and the other bar stools.
 if(t.packOffset)Object.assign(seat,{side:t.side,aisle:true,packOffset:t.packOffset})
 return seat
})
export const diningSeats=seats([...unionTables(null),counterSeat(null),...outsideSeats()],1,'local271')
 .concat(seats(wildTables(null),2,'wildseed'),seats(zolaTables(null),3,'zola'))
export const starSeats=seats(starTables(null),4,'starbird')
export const odoriSeats=seats(odoriTables(null),5,'odori')
export const cohoSeats=seats(cohoTables,6,'coho')
const atLocation=(x,z)=>x< -2200?cohoSeats:z>2500?starSeats:z>2080?odoriSeats:diningSeats
export function nearbyTable(p){
 if(p.cut||p.terrace||p.lift||p.below)return null
 let found=null,best=1.18**2
 for(const seat of atLocation(p.x,p.z)){
  const [x,z]=seat.table.approach
  const dx=p.x-x,dz=p.z-z
  // The middle of the University Avenue aisle runs parallel to
  // several tables. Leave time to read the prompt on a normal walk.
  const union=seat.venue===1
  if(seat.table.outside){
   // Leave the midpoint of the sidewalk, map arrival and entrance open.
   if(abs(dx)>.794||abs(dz)>.523)continue
  }else if(union&&p.z> -12.612)continue
  if(abs(dx)>(union?1.53:1.18)||abs(dz)>1.18)continue
  // Keep the prompt on the diner's side of the wood screens and glass.
  if(seat.venue===5){
   if(!odoriRoom.contains(p.x,p.z))continue
   const [u]=odoriPoint(p.x,p.z)
   if(seat.table.high!==(u>divider))continue
  }
  if(seat.venue===6){
   const ahead=dx*seat.u+dz*seat.v,across=dx*seat.v-dz*seat.u
   if(ahead>.44||Math.abs(across)>.862||!inCoho(p.x,p.z,p.y))continue
  }
  const d=dx*dx*(union?.589:1)+dz*dz
  if(d>=best||hypot(p.x-seat.x,p.z-seat.z)>(union?2.584:2.176))continue
  best=d;found=seat
 }
 return found
}
// The plate is an independent actor. Keeping the ticket on the table
// after standing also lets the player take a picture from the aisle.
// Actor IDs 160 through 163 belong to the Hoover Tower elevator.
const dishes=[150,151,152,153,154,155,164,165,166,167,170,171]
const settings=[156,157,158,159,168,172]
export const mealKeys=[...dishes,...settings,169]
const heights=[.032,.023,.029,.125,.065,.031,.078,.046,.042,.041,.06,.055]
function target(v,item){
 const {x,y,z}=v.table.plate
 const d=hypot(x-v.x,z-v.z)
 return atan2(y+heights[item]-v.y,d)
}
function focus(v,item,seconds){
 v.orbiting=false
 v.focus={from:v.a,down:v.b,fov:v.view,until:seconds,t:0,item}
}
// Blend through the open doors. The arcade and garden tables share
// some of the dining-room sound while retaining the outside ambience.
function terraceGain(x,z){
 const edge=smooth(5.923,3.064,abs(x-134.93))
 return edge*.443*smooth(-3.937,-6.191,z)*smooth(-11.61,-9.42,z)
}
export function diningGain(p){
 if(p.x< -2220&&p.x> -2245&&p.z>846&&p.z<873){
  const [x,d]=cohoPoint(p.x,p.z)
  return smooth(24.68,25.064,x)*smooth(37.96,37.21,x)*smooth(-.56,1.42,d)*smooth(16.45,14.37,d)
   *smooth(17.32,16.8,p.y)*smooth(12.91,13.256,p.y)
 }
 if(p.x< -724&&p.x> -751&&p.z>2633&&p.z<2662){
  const [u,d]=starPoint(p.x,p.z)
  const interior=smooth(-.621,.796,d)*smooth(8.981,7.16,d)*smooth(6.985,5.854,abs(u))
  const terrace=.422*smooth(-4.117,-2.876,d)*smooth(.064,-.982,d)*smooth(10.999,8.826,abs(u))
  return Math.max(interior,terrace)
 }
 const {x,z}=p
 if(abs(x-odoriRoom.x)<14&&abs(z-odoriRoom.z)<14){
  const [u,d]=odoriPoint(x,z)
  const front=u<divider?-doorZ:0
  return smooth(front-.57,front+1.013,d)*smooth(backWall,backWall-.71,d)
   *smooth(seatWall,seatWall+.76,u)*smooth(barWall,barWall-.87,u)
 }
 if(x>181.63&&x<198.77&&z>114.85&&z<131.64){
  const d=x-Z.x,u=z-Z.z
  const back=u< -2.864?12.947:u<2.864?15.611:16.608
  return smooth(-.36,1.616,d)*smooth(back,back-1.13,d)*smooth(8.379,7.39,abs(u))
 }
 if(x>128.94&&x<140.88&&z> -31.065&&z< -3.937){
  const doors=smooth(-8.1,-13.134,z)*smooth(-31.065,-29.653,z)
  return Math.max(doors*smooth(3.97,3.126,abs(x-134.93)),terraceGain(x,z))
 }
 if(x> -364&&x< -310&&z>703&&z<759){
  const [u,v]=villageLocal(x,z)
  if(u<167||u>190||v<64.32||v>91.01)return 0
  const indoor=smooth(167,174.4,u)*smooth(64.32,65.21,v)*smooth(190,189.23,u)*smooth(81.18,79.88,v)
  const garden=.47*smooth(168.51,172.66,u)*smooth(182.46,179.82,u)*smooth(78.831,82.762,v)*smooth(91,88.214,v)
  return Math.max(indoor,garden)
 }
 return 0
}
export class Service{
 constructor(){this.bill=null}
 sit(q,fov){
  const v={...q,a:q.center,b:-.132,view:clamp(fov,56,72),fov,orbiting:false}
  if(this.served(v))focus(v,this.bill.item,.62)
  return v
 }
 placed(v){return !!(v?.table&&v.table===this.bill?.table)}
 served(v){return this.placed(v)&&this.bill.t>=readyAt}
 framed(v,camera){
  if(!this.served(v)||v.orbiting)return false
  const half=camera.fov*pi/360
  const pitch=target(v,this.bill.item),yaw=v.center-camera.a
  // Project the centre of the plate onto the camera's right and up axes.
  const y=sin(pitch),z=cos(pitch)*cos(yaw)
  const h=(sin(camera.b)*y+cos(camera.b)*z)*Math.tan(half)
  return abs(cos(pitch)*sin(yaw))<h*1.41&&abs(cos(camera.b)*y-sin(camera.b)*z)<h*.96
 }
 order(v,choice){
  if(!v?.table||choice!==1&&choice!==2)return false
  if(this.placed(v)&&this.bill.t<readyAt)return false
  const item=(v.venue-1)*2+choice-1
  this.bill={table:v.table,choice,item,t:0}
  v.orbit=null
  focus(v,-1,.74)
  return true
 }
 frameDish(v){
  if(this.served(v))focus(v,this.bill.item,.52)
 }
 advance(dt,p,v){
  const b=this.bill
  if(!b)return
  const t=b.table.plate
  if(abs(p.x-t.x)>18||abs(p.z-t.z)>18){this.bill=null;return}
  const before=b.t
  b.t=min(awayAt,b.t+dt)
  if(this.placed(v)&&before<.784&&b.t>=.784&&!v.orbiting)focus(v,b.item,1.133)
 }
 camera(v,dt,photo,fov){
  const s=v.focus
  if(s){
   const t=smooth(0,s.until,s.t+=dt)
   const greeting=s.item<0
   v.a=mix(s.from,v.center+(greeting?aisle(v)*(v.table.bar?.221:.738):0),t)
   v.b=mix(s.down,greeting?.019:target(v,s.item),t)
   v.view=mix(s.fov,greeting?63:s.item===2?34:v.venue===5?32:v.venue===6?32:38,greeting?t:smooth(.381,1,t))
   if(t===1)v.focus=null
  }
  if(v.orbiting){
   // Zoom the photograph after solving the arm. Zooming should not
   // drag the lens through the opposite chair, lamps or glassware.
   if(!photo||!v.portraitFov)v.portraitFov=photo?42:clamp(fov*.701,39,48)
   v.fov=v.portraitFov
  }else v.fov=photo?fov:v.view
 }
}
export function serve(scene,px,pz,service){
 const b=service?.bill
 scene.attendant=-1
 for(const q of atLocation(px,pz)){
  const f=q.table.plate
  if(abs(px-f.x)>33||abs(pz-f.z)>33||scene.count>=2046)continue
  const push=(n,p,angle)=>scene.push(n,p[0],p[1],p[2],angle,0xffffff,1,8)
  // Keep the teacup clear of the hand serving from the window end.
  push(q.table.id==='odori-counter'?169:settings[q.venue-1],[f.x,f.y,f.z],f.a)
  if(q.table!==b?.table)continue
  const d=handoff(q,b),[x,y,z,a]=d.position,pos=[x,y,z]
  bringOrder(scene,q,b,d)
  const prev=b.last??[...pos,a]
  scene.push(dishes[b.item],...pos,a,0xffffff,1,8,1,0,0,0,...prev)
  b.last=[...pos,a]
 }
}
