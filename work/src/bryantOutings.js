// Quiet residential walks between Bowden Park and the bicycle boulevard.
// Use the same sampled pavement, leads and pauses as the older dog walks,
// with a separate cast so these additions never change an existing actor.
import {handlers,leadKey} from './canineRig.js'
import {walk} from './pose.js'
import {paths} from './sidewalk.js'
import {abs,min,mix,atan2,smooth,clamp,rng} from './palette.js'

const avenue=(x,offset)=>[x,2444.4+(170-x)*.086526+offset]
const walks=[
 [avenue(-139,-7.228),avenue(-96,-7.228)],
 [avenue(-74,7.87),avenue(-11,7.87),2],
 [avenue(11,7.767),avenue(74,7.767)],
 [avenue(97,-7.51),avenue(159,-7.51),0],
 [[162.99,2258],[162.94,2374],3],
 [[178.067,2469],[178.053,2639]],
 [[163.144,1841],[163.154,1948]]
]
export function bryantOutings(crowd){
 const g=crowd.nav
 if(!g.city.r.some(r=>r[0]==='Bryant Street'&&r[6].some((v,i)=>i%2&&v>2400)))return
 const pavement={
  occupied:(x,z,r)=>g.skin(x,z)!==2||g.occupied(x,z,r+.063)||g.inside(x,z),
  floor:p=>g.floor(p)
 }
 const designer={design:crowd.design,r:rng(61810),sequence:54810}
 const riders=new Map(),ways=[]
 for(const [i,[from,to,dog]]of walks.entries()){
  const [path]=paths(pavement,from,to,.617,null,true).sort((a,b)=>b.len-a.len)
  if(!path||path.len<22)continue
  const a=designer.design(walk,dog!=null?handlers[i%handlers.length]:0)
  const speed=designer.r.b(1.147,1.409)
  Object.assign(a,{start:1.697,length:path.len-3.394,speed,hold:designer.r.b(3.27,6.81),
   step:clamp(a.s*1.325+.463*(speed-1.32),1.171,1.427),delay:designer.r()*1.89*path.len/speed,
   turn:i%2?1:-1,lane:dog!=null?-.277:.283})
  if(dog!=null){
   a.support={foot:0,raise:0,lead:true}
   a.dog={k:114+dog,index:dog,c:0xffffff,s:.96}
   a.leash={k:leadKey,s:1,c:0xffffff}
  }
  const way={path,walkers:[a],tag:'bryant'}
  ways.push(way);crowd.ways.push(way)
 }
 for(const a of crowd.bikes)riders.set(a,{...a,ride:true,campus:true,
  form:{bank:0,jog:0,head:0,pitch:0,floor:()=>0}})
 return {riders,ways}
}

const pace=(1684.8-1544.9)/36,brake=1.931
const lowellPause=1.246,calPause=1.691,oregonBar=2655.936
// Ease to rest at a painted bar and use the distance actually travelled
// to turn the cranks. The northbound schedule plays the curve in reverse.
function halt(r,line,hold){
 const t=(r.z-line)/pace+brake/2
 if(t<=0)return
 if(t>=brake*2+hold){r.z-=pace*(brake+hold);return}
 const u=min(1,t/brake,(2*brake+hold-t)/brake)
 const v=1-u
 r.z=line+(t<brake?-1:1)*pace*brake*v*v*.5
 r.speed*=v
 r.foot=smooth(.676,.974,u)
 // Check both directions before pushing off.
 const turn=t-brake-hold
 r.look=r.foot*smooth(-2.36,-1.56,turn)*(smooth(-1.014,-.108,turn)*.941-.476)
}
function oregon(r,a){
 // The signals on Bryant are green from second 18 to 31. Recover
 // seven seconds of stop time on this long open block. Southbound
 // riders due on amber stop instead and leave after the next green.
 const arrival=a.green+((oregonBar-1544.9+5.44)/pace+2*brake+lowellPause+calPause)%36
 if(a.d>0&&arrival+.31>=31){
  halt(r,oregonBar,36+18.534-arrival-brake/2)
  return
 }
 const length=157,u=clamp((r.z-2466)/length)
 r.z+=pace*7*smooth(0,1,u)
 r.speed*=1+pace*7*6*u*(1-u)/length
}
function lateral(a,z){
 const x=170.814-.123*smooth(1460,1654,z)-.254*smooth(1961,2238,z)
 const offset=mix(a.offset,clamp(a.offset,1.511,1.788),smooth(1452,1654,z))
 // Two 2 m gaps, centred either side of the Lowell bollard.
 const pinch=smooth(1686,1693.8,z)*smooth(1705.5,1697.5,z)
 return x-a.d*mix(offset,1.029,pinch)
}
// Continue from the final downtown block. Its fifteen-block cycle is
// longer than the visible route in either direction. Both sightings of
// the same person would be over two kilometres apart.
export function bryantWheel(lane,a,phase,pz,add){
 if(phase>=10&&phase<13)return false
 const t=(phase<10?phase+15:phase)-14
 const z=t<0?1544.9+t*(1544.9-1404.44):1544.9+t*36*pace
 if(z<pz-132||z>pz+248)return true
 const b=lane.riders.get(a)
 const r={z,speed:t<0?(1544.9-1404.44)/36:pace,foot:0,look:0}
 // Bryant has a north approach stop at Lowell and an all-way stop
 // at North California. Allow the front wheel to clear the stop bar.
 if(a.d>0)halt(r,1674.332,lowellPause)
 const u=clamp((r.z-1686)/24)
 r.z-=5.44*smooth(0,1,u)
 r.speed*=1-5.44*6*u*(1-u)/24
 halt(r,a.d>0?2435.042:2453.691,calPause)
 if(r.z>2466)oregon(r,a)
 if(abs(pz-r.z)>116||r.z>=2675)return true
 const x=lateral(a,r.z)
 const dx=(lateral(a,r.z+.5)-lateral(a,r.z-.5))*a.d
 b.lineX=x;b.lineZ=r.z
 b.form.foot=r.foot
 b.form.head=r.look*a.d
 b.fade=smooth(2675,2661,r.z)
 add(b,x,mix(.017,.005,smooth(1404.44,1452,r.z)),r.z,atan2(a.d,dx),r.speed,1,a.d*r.z,1.5)
 return true
}

// The narrow opening at Lowell is split by a bollard. A generic pass
// can put both wheels beyond it for one frame, then pull them back
// through the post as the rider carries on. Choose one side early.
export function lowellGap(t,px,pz,time,frame){
 const {a}=t,d=a.d
 const span=smooth(7.88,2.211,abs(a.lineZ-1695.72))
 if(!span)return
 const post=170.68,r=d*(post-px)
 const near=smooth(9.19,2.87,abs(a.lineZ-pz))*smooth(1.38,.854,abs(r-1.029))
 const elapsed=time-a.priorTime
 const same=frame===a.priorFrame+1&&elapsed>0&&elapsed<.18
 if(!same||near<.01||!a.gap)a.gap=r<1.17?1.846:.523
 const x=mix(a.lineX,post-d*a.gap,near)
 t.x=mix(t.x,x,span)
 t.z=mix(t.z,a.lineZ,span)
 t.yaw=mix(t.yaw,atan2(d,0),span)
}
