// Bench geometry and the walking character share the same aisle ends.
// The frame is that of the nave, a little off the face of the portal.
import plan from '../geo/stanford/memorial-plan.json' with {type:'json'}
import {connected} from './campusBoundary.js'
import {abs,cos,sin,pi,rng} from './palette.js'
import {seated,looking} from './pose.js'

export const church=plan.frame
const {x:cx,z:cz,y:base,yaw}=church
const c=cos(yaw),s=sin(yaw)
const {nave,crossing,pew}=plan
export function atChurch(x,z){
 return {x:cx+c*x-s*z,z:cz+s*x+c*z}
}
// 0 outside, 1 red runner, 2 floorboards, 3 stone. From each transept
// end through the crossing there is one uninterrupted interior.
export function churchFloor(p){
 const a=p.x-cx,b=p.z-cz
 if(!connected||abs(a)>31||abs(b)>26)return 0
 const x=c*a+s*b,z=c*b-s*a,u=abs(x)
 if(z>28.36||z< -27.95)return 0
 if(z>22.736)return u<10.59?3:0
 if(z< -15.88){
  if(u*u+Math.min(0,z+20.15)**2>7.88**2)return 0
  return u<.907&&z< -19.18&&z> -20.16?1:3
 }
 if(z< -.21){
  const end=Math.max(0,u-(x<0?14.52:15.46))
  if((z+8.05)**2+end*end>7.84**2)return 0
  if(u<.904&&z> -14.36)return 1
  if(u*u+(z-crossing.centre)**2<10.27**2)return 3
  return 2
 }
 if(u>(z>5.37?10.585:7.82))return 0
 return u<.904?1:2
}

export function churchVisitors(crowd){
 if(!connected)return
 const seats=crowd.nav.seatRows??=[]
 const original=crowd.r
 crowd.r=rng(70403)
 function place(sign,row,curved,along=pew.place,style=0){
  let x=nave.inner+along,z=nave.front+row*nave.pitch,a=0
  if(curved){
   const radius=crossing.radius+crossing.pitch*row
   a=Math.asin(crossing.inner/radius)+along/radius
   x=radius*sin(a)
   z=crossing.centre+radius*cos(a)
  }
  const center=yaw+1.5*pi-sign*a
  const at=atChurch(sign*x,z)
  if(style){
   const guest=crowd.design(seated,style)
   crowd.static.push({...guest,...at,y:base,a:center,
    support:{raise:pew.height/guest.s-.465,foot:0,bench:true,lap:'both'}})
  }else{
   seats.push({...at,site:'Memorial Church',center,u:cos(center),v:sin(center),
    base,layer:0,raise:pew.height-.465,side:-sign,aisle:true,survey:true,
    approach:.894,packOffset:.643,tilt:Math.atan2(5.78,z+25.79)})
  }
 }
 for(const sign of [-1,1]){
  for(let i=0;i<nave.rows;i++)place(sign,i,false)
  for(let i=0;i<crossing.rows;i++)place(sign,i,true)
 }
 place(-1,7,false,2.971,22)
 place(-1,7,false,3.797,27)
 place(1,2,false,1.957,29)
 place(-1,4,true,2.64,26)
 place(1,1,true,2.117,32)
 for(const [x,z,a,k] of [[8.988,14.182,.179,25],[-9.337,8.707,2.978,30]]){
  crowd.static.push({...crowd.design(looking,k),...atChurch(x,z),a:yaw+a,y:base})
 }
 crowd.r=original
}
