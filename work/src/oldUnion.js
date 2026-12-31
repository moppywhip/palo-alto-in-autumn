// Use the Claw frame for the courts on either side of White Plaza.
// Angles in the plan are facings. The three seating types have different
// seat pitches and approach directions, shared with old_union_seating.py.
import plan from '../geo/stanford/old_union_seats.json' with {type:'json'}
import {connected} from './campusBoundary.js'
import {cos,sin,rng} from './palette.js'
import {seated} from './pose.js'

const frame=-.408504,c=cos(frame),s=sin(frame)
function position(x,z){
 return {x:-2079.081+c*x-s*z,z:901.078+s*x+c*z}
}
export function oldUnionVisitors(crowd){
 if(!connected)return
 const rows=crowd.nav.seatRows??=[],original=crowd.r
 crowd.r=rng(19231962)
 function offer(x,z,base,a,h,style,side,tableY=null){
  const at=position(x,z),center=frame+a,table=tableY!==null
  if(style){
   const guest=crowd.design(seated,style)
   const support={raise:h/guest.s-.465,foot:0,bench:true,lap:'both'}
   if(table){
    support.lap=-1
    support.rests=[null,[.419/guest.s,(tableY-base+.793)/guest.s,.149/guest.s]]
   }
   crowd.static.push({...guest,...at,y:base,a:center,support})
   return
  }
  rows.push({...at,site:table?'Tresidder Memorial Union':'Old Union',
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
 crowd.r=original
}
