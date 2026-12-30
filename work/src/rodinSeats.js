// The same six pieces of furniture are built into the native campus mesh.
// Rows give type, u, v, ground elevation, direction facing out from the seat.
import rows from '../geo/stanford/rodin-seats.json' with {type:'json'}
import {connected} from './campusBoundary.js'
import {cos,sin,pi} from './palette.js'

export function rodinSeats(nav){
 if(!connected)return
 const seats=nav.seatRows??=[]
 const a=-.408504
 for(const [type,U,V,base,b] of rows){
  const x=-1443.273+U*cos(a)-V*sin(a)
  const z=273.151+U*sin(a)+V*cos(a)
  const add=(center,front,right,height,aisle=false)=>{
   const u=cos(center),v=sin(center)
   seats.push({site:'Rodin Sculpture Garden',x:x+front*u-right*v,z:z+front*v+right*u,
    base,center,u,v,raise:height-.465,side:right<0?-1:1,layer:0,survey:true,aisle})
  }
  if(type==='round'){
   // Look back across the court toward the doors of the Gates.
   add(a+b,.402,0,.446)
  }else if(type==='teak'){
   for(const right of [-.489,.489])add(a+b,.021,right,.464)
  }else{
   // Both short ends of the picnic table have a clear approach.
   for(const dir of [a+b,a+b+pi])for(const right of [-.673,.673])
    add(dir,-.739,right,.461,true)
  }
 }
}
