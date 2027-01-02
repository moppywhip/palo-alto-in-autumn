// Use the Claw frame for the courts on either side of White Plaza.
// Angles in the plan are facings. The three seating types have different
// seat pitches and approach directions, shared with old_union_seating.py.
import plan from '../geo/stanford/old_union_seats.json' with {type:'json'}
import shops from '../geo/stanford/tresidder.json' with {type:'json'}
import coffee from '../geo/stanford/coho_seats.json' with {type:'json'}
import {connected} from './campusBoundary.js'
import {cos,sin,rng} from './palette.js'
import {cafeFrame} from './cohoPlan.js'
import {seated,browsing,talk} from './pose.js'

const frame=-.408504,c=cos(frame),s=sin(frame)
function position(x,z){
 return {x:-2079.081+c*x-s*z,z:901.078+s*x+c*z}
}
export function oldUnionVisitors(crowd){
 if(!connected)return
 const rows=crowd.nav.seatRows??=[],original=crowd.r
 crowd.r=rng(19231962)
 function offer(x,z,base,a,h,style,side,tableY=null,cast=crowd,site=null){
  const at=position(x,z),center=frame+a,table=tableY!==null
  if(style){
   const guest=cast.design(seated,style)
   const support={raise:h/guest.s-.465,foot:0,bench:true,lap:'both'}
   if(table){
    support.lap=-1
    support.rests=[null,[.419/guest.s,(tableY-base+.793)/guest.s,.149/guest.s]]
   }
   crowd.static.push({...guest,...at,y:base,a:center,support})
   return
  }
  rows.push({...at,site:site??(table?'Tresidder Memorial Union':'Old Union'),
   base,center,u:cos(center),v:sin(center),layer:0,side,raise:h-.465,
   survey:true,aisle:table,corner:table,tilt:table?-.418:.042})
 }
 for(const [x,z,y,a,guest] of plan.benches){
  for(const side of [-1,1]){
   const u=x-.417*side*sin(a)+.038*cos(a),v=z+.417*side*cos(a)+.038*sin(a)
   offer(u,v,y,a,.455,side<0?guest:0,side)
  }
 }
 for(const [x,z,y,a,,guest] of plan.lounge){
  offer(x,z,y,a,.422,guest,x<0?-1:1)
 }
 for(const [x,z,y,,chairs] of plan.tables){
  for(const [a,base,guest] of chairs){
   // Stand diagonally behind the chair. Its arms and the table pedestal
   // would otherwise trap the player on returning from a seated view.
   offer(x-.848*cos(a),z-.848*sin(a),base,a,.467,guest,1,y)
  }
 }
 // Across the counter aisle +depth points to the east patio, or
 // clockwise from the west shopfront. Preserve the campus cast sequence
 // when changing the seats inside. Only occupied chairs need a model.
 const [[x0,z0],[x1,z1]]=coffee.front
 const yaw=Math.atan2(z1-z0,x1-x0)
 const roster={r:rng(196605),sequence:55200,design:crowd.design}
 for(const [i,[x,d,chairs]] of coffee.tables.entries()){
  const X=x0+x*cos(yaw)+d*sin(yaw),Z=z0+x*sin(yaw)-d*cos(yaw)
  for(const [j,[a,guest,side]] of chairs.entries()){
   // These three have a service aisle. Their Q prompts live in dining.js.
   if(coffee.orders.some(([t,c])=>i===t&&j===c))continue
   const angle=yaw-a,h=coffee.floor
   const u=X-coffee.reach*cos(angle),v=Z-coffee.reach*sin(angle)
   if(guest||side)offer(u,v,h,angle,.464,guest,side,h,roster,'CoHo')
  }
 }
 // Recessed between the marble counter and the syrup shelf.
 for(const [x,d,k,c,act,turn] of [[36.138,5.178,26,0x3d302e,talk,-.187],[37.194,9.657,32,0x26383a,browsing,.245]]){
  const q=cafeFrame(x,d,Math.PI+turn)
  crowd.static.push({...roster.design(act,k),x:q.x,z:q.z,a:q.a,y:13.481,c})
 }
 // Windows along both patios and the food court have several floor
 // levels. Locate visitors from the same jambs and sills as the baker.
 for(const shop of Object.values(shops)){
  const [[x0,z0],[x1,z1]]=shop.ends??coffee.front
  const yaw=Math.atan2(z1-z0,x1-x0),u=cos(yaw),v=sin(yaw)
  for(const [x,d,a,k,shirt] of shop.people){
   const at=position(x0+u*x+v*d,z0+v*x-u*d)
   const [,y]=shop.bays.find(([end])=>end===null||x<end)
   const style=roster.design(k%3===0?talk:browsing,k)
   crowd.static.push({...style,...at,a:frame+yaw-a,y,c:parseInt(shirt,16)})
  }
 }
 crowd.r=original
}
