// Shared with the baked seats. Bench rows start with their centre and
// the angle along the seat in the Cantor frame. Their left normal faces
// the view. Reading chairs give the facing sign across the table instead.
import seats from '../geo/stanford/anderson-seats.json' with {type:'json'}
import {connected} from './campusBoundary.js'
import {cos,sin,pi,rng} from './palette.js'
import {looking,seated} from './pose.js'

const frame=-.408504,c=cos(frame),s=sin(frame),lobby=3.033,gallery=7.29
function position(x,z){
 return {x:-1443.273+c*x-s*z,z:273.151+s*x+c*z}
}
export function andersonVisitors(crowd){
 if(!connected)return
 const rows=crowd.nav.seatRows??=[],original=crowd.r
 crowd.r=rng(3142026)
 function offer(at,base,height,center,side,style,desk=false){
  if(style){
   const guest=crowd.design(seated,style)
   const support={raise:height/guest.s-.465,foot:0,bench:true,lap:'both'}
   if(desk){
    // One hand on the open catalogue and the other in the lap.
    support.lap=-1
    support.rests=[null,[.437/guest.s,.844/guest.s,.149/guest.s]]
   }
   crowd.static.push({...guest,...at,y:base,a:center,support})
  }else{
   rows.push({...at,site:'Anderson Collection',base,center,u:cos(center),v:sin(center),
    layer:0,side,raise:height-.465,survey:true,aisle:desk,corner:desk,tilt:desk?-.433:.049})
  }
 }
 function row(x,z,a,length,n,base,height,front,guest){
  for(let i=0;i<n;i++){
   const along=(i-(n-1)/2)*length/n
   const at=position(x+along*cos(a)-front*sin(a),z+along*sin(a)+front*cos(a))
   offer(at,base,height,frame+a+pi/2,along<0?1:-1,guest?.[i])
  }
 }
 for(const [x,z,a,length,n,base] of seats.stone){
  row(x,z,a,length,2*n,base,3.376-base,.124,n===6?{7:29}:null)
 }
 for(const [i,[x,z,a,length]] of seats.oak.entries()){
  row(x,z,a,length,Math.floor(length),gallery,.485,.047,i===1?{3:32}:null)
 }
 // Tucked chairs are part of the furniture. Approach the six empty
 // pulled-out chairs diagonally, from behind the curved back rail.
 for(const [x,z,sign,style] of seats.chairs){
  if(style===null)continue
  offer(position(x,z),lobby,.487,frame+(sign>0?0:pi),z< -48?-sign:sign,style,true)
 }
 function visitor(x,z,y,a,k,colour){
  crowd.static.push({...crowd.design(looking,k),...position(x,z),y,a:a+frame,c:colour})
 }
 visitor(70.676,-29.858,lobby,1.622,26,0x344456)
 visitor(73.273,-37.31,lobby,-2.04,29,0x67744f)
 visitor(90.479,-33.678,lobby,1.866,31,0x8d4f32)
 visitor(71.953,-30.347,gallery,-1.308,27,0x475762)
 visitor(87.579,-39.237,gallery,-1.529,22,0xa57039)
 visitor(79.271,-75.63,gallery,-1.964,25,0x6f4131)
 visitor(74.163,-60.882,gallery,1.802,35,0x365a57)
 crowd.r=original
}
