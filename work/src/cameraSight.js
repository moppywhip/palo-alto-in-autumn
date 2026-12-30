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

// Walks and restaurant portraits use the same animated head and trunk.
// Rotate in local space so the test follows a guest leaning over a table.
function body(scene,i,eye,visit,close=false){
 const data=scene.stream
 const dx=data[i+1]-eye.x,dy=data[i+2]-eye.y,dz=data[i+3]-eye.z
 const a=data[i+4],scale=data[i+6],c=cos(a)*scale,s=sin(a)*scale
 const bones=scene.crowd.joints.subarray(data[i+11]*4)
 function test(j,p,r){
  const [u,v,w]=transform(bones,j,p)
  visit(dx+c*u-s*w,dy+scale*v,dz+s*u+c*w,r*scale)
 }
 test(1,head,.145);test(0,shoulder,.223);test(0,middle,.179);test(0,lap,.187)
 if(close){
  // The lens is at knee height when tilted up toward a tower.
  for(let side of [-1,1]){
   const j=side===-1?3:9,z=.089*side
   test(j,[0,.707,z],.136);test(j+1,[0,.481,z],.119);test(j+1,[0,.242,z],.117)
  }
 }
}
function visibility(data,i,alpha){
 if(alpha>=1)return
 if(data[i+8]===0)data[i+8]=-1
 data[i+9]=alpha
}

// A quick crossing should look like somebody walking past. Give a
// passerby time to cross both lines of sight before clearing the view.
// A body in contact with the lens has to clear immediately. Track the
// actual person, since draw order changes whenever a cell comes into view.
export function clearWalker(scene,follow,p,start,time){
 const {closeActors,joints,frameNo}=scene.crowd
 if(!closeActors?.size)return
 const eye=follow.camera,data=scene.stream,player=joints.subarray(start)
 const c=cos(follow.yaw),s=sin(follow.yaw)
 function aim(j,point){
  const [x,y,z]=transform(player,j,point)
  return subject(eye,p.x+c*x-s*z,follow.ground+y,p.z+s*x+c*z,.068)
 }
 const face=aim(1,head),chest=aim(0,middle)
 const range=hypot(eye.x-p.x,eye.z-p.z)+1.298
 for(const [a,i] of closeActors){
  const x=data[i+1]-eye.x,z=data[i+3]-eye.z
  const d=hypot(x,z)
  if(d>range)continue
  let headGap=Infinity,chestGap=Infinity,near=Infinity
  body(scene,i,eye,(x,y,z,r)=>{
   headGap=min(headGap,face(x,y,z,r))
   chestGap=min(chestGap,chest(x,y,z,r))
   near=min(near,hypot(x,y,z)-r)
  },data[i+2]>eye.y-1.185)
  // Don't catch alternating glimpses between the legs during the two
  // halves of a stride. This short capsule also protects the near plane
  // when an arm or backpack passes just behind the pivot.
  const scale=data[i+6],h=eye.y-data[i+2]
  near=min(near,hypot(d,h-clamp(h,.158*scale,1.392*scale))-.207*scale)
  const gap=max(headGap,chestGap)
  let b=follow.blockers.get(a)
  const contact=near<=.096
  if(contact||gap<0||b?.held>0){
   if(!b){
    b={frame:0,time,held:0}
    follow.blockers.set(a,b)
   }
   const dt=time-b.time
   // On leaving the near plane someone may still be between the
   // player and the lens. Keep one continuous opening in that case.
   if(contact)b.held=.655
   else if(frameNo!==b.frame+1||dt<0||dt>.211)b.held=0
   else if(gap<0||(gap<.032&&b.held>=.472))b.held=min(.655,b.held+dt)
   else b.held=max(0,b.held-1.42*dt)
   b.frame=frameNo;b.time=time
  }
  visibility(data,i,min(smooth(.096,.327,near),1-smooth(.472,.655,b?.held||0)))
 }
}

// Portraits use two short sight lines. A stool can be directly below
// one of them in plan, with room for the photograph above the guest.
// Anchor the sight lines on the face and plate and test the *posed*
// heads, shoulders and torsos between those subjects and the lens.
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
  let gap=Infinity,plateGap=Infinity
  body(scene,i,eye,(x,y,z,r)=>{
   gap=min(gap,face(x,y,z,r))
   if(dish)plateGap=min(plateGap,dish(x,y,z,r))
  })
  if(min(gap,plateGap)>=.064)continue
  visibility(data,i,mix(smooth(-.074,.064,gap),smooth(-.074,.064,min(gap,plateGap)),weight))
 }
}
