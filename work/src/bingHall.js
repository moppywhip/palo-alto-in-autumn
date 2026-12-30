// Use the same chair centres for the baked frames, the guests and Q.
// Positive z points to the right on the way into the lobby. Both the
// concert chamber and the island bar are twelve degrees off that line.
import tables from '../geo/stanford/bing-tables.json' with {type:'json'}
import {connected} from './campusBoundary.js'
import {sin,cos,pi,rng} from './palette.js'
import {seated,talk,coffee,looking,phone} from './pose.js'

export const hall={x:-1281.64338,z:640.88152,yaw:.951573}
export const plaza={x:-1281.7,z:640.75,yaw:1.161635}
export function position(frame,x,z){
 const u=cos(frame.yaw),v=sin(frame.yaw)
 return {x:frame.x+x*u-z*v,z:frame.z+x*v+z*u}
}
export function concertGuests(crowd){
 if(!connected)return
 const seats=crowd.nav.seatRows??=[]
 const center=hall.yaw+pi/2
 // The bench is fixed, with an aisle along its back at stage level.
 seats.push({...position(hall,3.016,-1.715),site:'Bing Concert Hall',instrument:true,
  center,u:cos(center),v:sin(center),base:-2.12,raise:.021,layer:0,side:1,survey:true})
 const original=crowd.r
 crowd.r=rng(91997)
 for(const [set,seat] of [[tables.veranda,.443],[tables.lounge,.524]])for(const group of set){
  for(const [x,z,angle,style] of group.chairs){
   const center=angle+plaza.yaw
   const u=cos(center),v=sin(center),base=group.y
   const at=position(plaza,x,z)
   if(style){
    const guest=crowd.design(seated,style)
    const raise=seat/guest.s-.465
    crowd.static.push({...guest,...at,y:base,a:center,support:{raise,foot:0,bench:true}})
   }else{
    seats.push({...at,site:'Bing Concert Hall',center,u,v,base,raise:seat-.465,
     layer:0,side:x>group.at[0]?-1:1,aisle:true,corner:true,survey:true})
   }
  }
 }
 const guest=(x,z,a,act,k,where=plaza)=>{
  crowd.static.push({...crowd.design(act,k),...position(where,x,z),a:where.yaw+a,y:1.89})
 }
 // West counter, guest services, and refreshments between the two gardens.
 guest(-34.727,-19.819,-3.043,talk,26)
 guest(-31.143,-23.225,pi*.5,looking,21)
 guest(-29.36,-23.009,1.729,talk,32)
 guest(2.846,21.623,1.619,talk,27,hall)
 guest(4.482,21.545,1.328,looking,29,hall)
 // Small groups waiting for the doors, well to the side of the walks.
 guest(-35.805,23.592,-.451,talk,25)
 guest(-34.812,23.111,2.724,coffee)
 guest(-15.186,30.318,-1.21,phone)
 guest(-21.329,18.195,-1.075,looking,32)
 guest(-20.051,-15.609,.092,looking,26)
 guest(-18.184,26.628,-.325,talk,30)
 guest(-17.083,26.678,-2.82,talk,21)
 guest(-17.52,25.729,1.659,talk,29)
 crowd.r=original
}
