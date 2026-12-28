// Portraits use two short sight lines. A stool can be directly below
// one of them in plan, with room for the photograph above the guest.
// Anchor the sight lines on the face and plate and test the *posed*
// heads, shoulders and torsos between those subjects and the lens.
import {companions} from './canineRig.js'
import {setDown} from './tableService.js'
import {transform} from './pose.js'
import {cos,sin,clamp,hypot,max,min,mix,smooth} from './palette.js'

const head=[.02,1.616,0],shoulder=[0,1.398,0],middle=[0,1.169,0],lap=[0,.957,0]
function subject(eye,x,y,z,r){
 const dx=x-eye.x,dy=y-eye.y,dz=z-eye.z
 const inv=1/max(.01,dx*dx+dy*dy+dz*dz)
 return (x,y,z,radius)=>{
  const u=clamp((dx*x+dy*y+dz*z)*inv,0,1)
  // Widen the ray with distance from the lens. The short, rounded
  // cap at u = 0 also clears a body that the orbit passes through.
  return hypot(x-u*dx,y-u*dy,z-u*dz)-radius-r*u
 }
}
export function clearPortrait(scene,eye,seat,service,start){
 const {joints}=scene.crowd,data=scene.stream
 const [x,y,z]=transform(joints.subarray(start),1,head)
 const face=subject(eye,seat.x+x*seat.u-z*seat.v,seat.base+y,seat.z+x*seat.v+z*seat.u,.125)
 const food=seat.table.plate
 // Gradually include the plate as it arrives, even if the player
 // holds the lens still through the last frames of the handoff.
 const weight=service?.placed(seat)?smooth(setDown-.5,setDown,service.bill.t):0
 const dish=weight?subject(eye,food.x,food.y+.062,food.z,.135):null
 const range=hypot(eye.x-seat.x,eye.z-seat.z)+1.04
 for(let i=0;i<scene.count*16;i+=16){
  if(data[i+7]!==5||i===scene.attendant*16)continue
  const ax=data[i+1],az=data[i+3]
  if(hypot(ax-seat.x,az-seat.z)>range||companions.includes(data[i]))continue
  const dx=ax-eye.x,dy=data[i+2]-eye.y,dz=az-eye.z
  const a=data[i+4],scale=data[i+6],c=cos(a)*scale,s=sin(a)*scale
  const bones=joints.subarray(data[i+11]*4)
  let gap=Infinity,plateGap=Infinity
  function test(j,p,r){
   const [u,v,w]=transform(bones,j,p)
   const x=dx+c*u-s*w,y=dy+scale*v,z=dz+s*u+c*w
   gap=min(gap,face(x,y,z,r*scale))
   if(dish)plateGap=min(plateGap,dish(x,y,z,r*scale))
  }
  test(1,head,.145);test(0,shoulder,.223);test(0,middle,.179);test(0,lap,.187)
  if(min(gap,plateGap)>=.064)continue
  if(data[i+8]===0)data[i+8]=-1
  data[i+9]=mix(smooth(-.074,.064,gap),smooth(-.074,.064,min(gap,plateGap)),weight)
 }
}
