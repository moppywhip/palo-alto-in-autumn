// @ts-check
/** @import {SeatRegistry} from '../types/seating.js' */
import plan from '../geo/stanford/quad-seats.json' with {type:'json'}
import {connected} from './campusBoundary.js'
import {atan2,rng} from './palette.js'
import {seated} from './pose.js'

/** @param {import('./crowd.js').Crowd} crowd */
export function quadVisitors(crowd){
 if(!connected)return
 const [x0,z0,c,s]=plan.frame
 /** @type {SeatRegistry} */
 const nav=crowd.nav
 const seats=nav.seatRows??=[]
 const save=crowd.r
 crowd.r=rng(189104)
 // One pair in each half of each border. Each end of a slatted bench
 // has its own approach and room for a bag toward the opposite end.
 for(const [a,d,north,low,high,style] of plan.pairs){
  const u=-north*s,v=north*c,center=atan2(v,u)
  for(const bench of [-1,1]){
   const base=bench<0?low:high
   for(const end of [-1,1]){
    const along=a+bench*plan.spacing*.5+end*.427
    const x=x0+c*along+d*s+.025*u,z=z0+s*along-d*c+.025*v
    if(style&&bench===north&&end===-north){
     const guest=crowd.design(seated,style)
     const support={raise:.467/guest.s-.465,foot:0,bench:true,lap:'both'}
     crowd.static.push({...guest,x,z,y:base,a:center,support})
    }else{
     seats.push({site:'Main Quad',x,z,base,center,u,v,layer:0,
      side:end*north<0?1:-1,raise:.002,survey:true,tilt:.033})
    }
   }
  }
 }
 crowd.r=save
}
