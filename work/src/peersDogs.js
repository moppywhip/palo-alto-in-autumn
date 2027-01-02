// Off-leash dogs share the walking rigs. Distance is measured along
// the ground so changing speed doesn't slide the paws. Lead geometry
// and the handler's shoulder motion don't belong inside the dog run.
import {pi,TAU,abs,cos,sin,hypot,smooth,clamp} from './palette.js'
import {Stride} from './pose.js'
import {reservePoses} from './actorBuffers.js'
import {dogPose} from './caninePose.js'
import {passingSpace} from './passing.js'

export function werryDogs(){
 return dogs([
  [0,.974,-1694.76,2290.16,4.06,6.42,-.154,2.23],
  [2,1.038,-1706.89,2289.52,3.54,4.65,.613,1.519]
 ])
}
export function parkDogs(){
 return dogs([
  // Breed, scale, centre, turn radius, straight length / 2, angle, pace.
  [0,1.046,-222.47,1921.65,5.48,3.03,-.17,1.872],
  [1,.987,-212.378,2011.846,3.29,6.872,.012,2.065],
  [2,.968,-210.802,1943.75,2.648,3.416,.133,1.452],
  [3,.948,-226.87,1962.02,2.07,1.494,1.098,.887]
 ])
}
function dogs(runs){
 return runs.map(([index,s,x,z,r,d,a,pace])=>({
  k:114+index,c:0xffffff,index,s,x,z,r,d,pace,u:cos(a),v:sin(a),
  span:4*d+TAU*r,phase:index*.381+.184,travel:0,velocity:0,last:null
 }))
}
export function path(dog,distance){
 const {x,z,r,d,u,v,span}=dog
 let k=distance%span
 if(k<0)k+=span
 const side=k<span/2?1:-1
 if(side<0)k-=span/2
 const a=Math.max(0,(k-2*d)/r)
 const i=side*r*cos(a),j=side*(Math.min(k,2*d)-d+r*sin(a))
 const dx=-side*(u*sin(a)+v*cos(a)),dz=side*(u*cos(a)-v*sin(a))
 return {x:x+u*i-v*j,z:z+v*i+u*j,dx,dz,a:Math.atan2(dz,dx)}
}
function advance(p,time,px,pz){
 const dt=p.last==null?Infinity:time-p.last
 p.last=time
 const phase=time*(.433+.061*p.index)+p.phase*TAU
 const speed=p.pace*(.814+.186*sin(.941*phase))*smooth(-.91,-.137,cos(phase))
 if(dt<0||dt>1.34){
  p.travel=((1+p.phase)*p.span*.721+time*p.pace*.47)%(19*p.span)
  p.velocity=speed
 }else if(dt>0){
  const {x,z,dx,dz}=path(p,p.travel)
  const u=px-x,v=pz-z,along=u*dx+v*dz,across=abs(v*dx-u*dz)
  // Slow before meeting someone on the run. Only yield to someone
  // ahead. A visitor walking away behind the dog should release it.
  const target=across<.874&&along>0?speed*smooth(1.027,2.438,along):speed
  const next=clamp(target,p.velocity-dt*3.25,p.velocity+dt*2.27)
  p.travel+=(next+p.velocity)*.5*dt
  p.velocity=next
 }
 return path(p,p.travel)
}
export function inRuns(c,scene,time,px,pz,dogs=c.freeDogs){
 for(const p of dogs){
  if(hypot(px-p.x,pz-p.z)>103+p.r+p.d)continue
  const {x,z,a}=advance(p,time,px,pz),dist=hypot(px-x,pz-z)
  if(dist>100)continue
  const base=c.nav.height(x,z)
  if(dist<7.3)passingSpace(scene,x,base,z,a,.232*p.s,.27*p.s,0,p.velocity)
  const run=smooth(.012,.617*p.s,p.velocity)
  const sniff=(1-run)*smooth(-.41,.447,sin(time*1.858+p.phase))
  reservePoses(c)
  const joints=c.joints.subarray(c.used,c.used+Stride)
  dogPose(joints,p.index,time,p.travel/p.s,run,p.phase,undefined,sniff)
  c.emitPose(scene,p,x,base,z,a,p.velocity,time,dist<43,smooth(100,83,dist))
 }
}
