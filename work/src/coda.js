// @ts-check
/** @import {SeatRegistry} from '../types/seating.js' */
/** @typedef {[number,number,[number,number,number][]]} Table */
import layout from '../geo/stanford/coda-seats.json' with {type:'json'}
import {connected} from './campusBoundary.js'
import {atan2,cos,sin,pi,rng} from './palette.js'
import {browsing,seated,talk} from './pose.js'

const {frame:[x0,z0,c,s],base,height,offset,tabletop}=layout
const angle=atan2(s,c),scale2=c*c+s*s
const cafe='Voyager Craft Coffee',court='CoDa'

// The campus survey includes a small horizontal scale factor. Keep it in
// the point transform and remove it from the direction of the chair.
/** @param {number} x @param {number} z @param {number} y */
export function codaArea(x,z,y){
 if(Math.abs(x-x0)>46||Math.abs(z-z0)>34)return
 const a=(c*(x-x0)+s*(z-z0))/scale2,b=(c*(z-z0)-s*(x-x0))/scale2
 if(b> -14.713&&b< -1.902){
  if(a> -10.66&&a<3.352)return 'The Hive'
  if(a> -22.1&&a<=-10.66)return y<7.68?cafe:court
 }
 if(b> -33.1&&b<=-14.713&&a> -11.8&&a<5.3||
    b>=-1.902&&b<15.1&&a> -13.2&&a<5.3||
    b>=15.1&&b<29&&a> -10.73&&a< -6.62)return court
}

/** @param {import('./crowd.js').Crowd} crowd */
export function codaVisitors(crowd){
 if(!connected)return
 /** @type {SeatRegistry} */
 const nav=crowd.nav
 const seats=nav.seatRows??=[],previous=crowd.r
 crowd.r=rng(389025)
 const tables=/** @type {Table[]} */ (layout.tables)
 for(const [t,[a,b,chairs]] of tables.entries()){
  for(const [i,[direction,side,style]] of chairs.entries()){
   const p=a+offset*cos(direction),q=b+offset*sin(direction)
   const x=x0+c*p-s*q,z=z0+s*p+c*q,center=angle+direction+pi
   if(!style){
    if(side!==1&&side!==-1)continue
    seats.push({site:t<2?cafe:court,x,z,base,center,u:cos(center),v:sin(center),
     layer:0,side,raise:height-.465,aisle:true,corner:true,survey:true,tilt:-.408})
    continue
   }
   const student=crowd.design(seated,style),scale=student.s
   const keyboard=i===0&&layout.laptops.includes(t)
   const y=(tabletop+(keyboard?.016:0))/scale
   const support={raise:height/scale-.465,foot:0,bench:true,side,leadHand:1,
    lap:keyboard?0:-1,table:{plate:{y:base+tabletop}},
    rests:keyboard?[[.51/scale,y,-.082/scale],[.51/scale,y,.082/scale]]:
                   [null,[.411/scale,y,.114/scale]]}
   crowd.static.push({...student,x,z,y:base,a:center,support})
  }
 }
 // Reuse the seven-tap register pose. The local fingertip reaches
 // .473 m forward at the mean key height of 1.08 m before scaling.
 const till=layout.register,scale=till.y/1.08
 const u=till.x-.4755*scale,v=till.z+.13*scale
 crowd.static.push({...crowd.design(browsing,50),x:x0+c*u-s*v,z:z0+s*u+c*v,y:base,
  a:angle,c:0xf0e9d7,s:scale,support:{raise:0,foot:0,station:50}})
 const a=-18.133,b=till.z+.173
 crowd.static.push({...crowd.design(talk,22),x:x0+c*a-s*b,z:z0+s*a+c*b,y:base,
  a:angle+pi+.04,c:0x7a352a})
 crowd.r=previous
}
