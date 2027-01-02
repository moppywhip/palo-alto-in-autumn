import {pi,abs,sin,cos,atan2,min,max,hypot,clamp,smooth} from './palette.js'
import {rigs,handlers,leadKey} from './canineRig.js'
import {dogPose,leadPose} from './caninePose.js'
import {shoulders} from './person.js'
import {Stride,transform} from './pose.js'
import {reservePoses} from './actorBuffers.js'
import {upperPavement} from './creekLife.js'
import {passingSpace} from './passing.js'
import {location} from './sidewalk.js'

// Midpoints on existing pedestrian routes. Match by location instead
// of actor ID so a new storefront group cannot shift all the dogs.
// Keep the platform, shopping interiors and athletic fields free.
const outings=[
 ['avenue',43,-10,0],['avenue',384,-10,3],['avenue',555,10,2],
 ['hamilton',641,151,1],['downtown',-8,-71,3],
 ['park',257,477,0],['park',-232,-453,2],
 ['neighborhood',42,836,0],['neighborhood',179,774,1],
 ['neighborhood',504,914,2],['neighborhood',334,774,3],
 ['neighborhood',-8,633,2],['neighborhood',350,914,0],
 ['north',163,-515,2],['north',380,-617,1],['north',640,-431,0],
 ['north',-42,-415,1],['north',-135,-584,3],['north',691,-478,3],
 ['bridge',-171,-699,0],['bridge',325,-726,3],['creek',-177,-644,1],
 ['gallery',-380,632,1],['gallery',-304,658,3]
]
// A short or quiet block can have a zero random headcount. Reserve
// a walker for a scheduled outing before applying the crowd density.
export function plannedOuting(path,tag){
 if(path.len<19)return
 const [X,,Z]=location(path,path.len*.5)
 return outings.find(([kind,x,z])=>kind===tag&&hypot(X-x,Z-z)<3.91)
}
export function onLeads(ways){
 const pairs=[],assigned=new Map()
 for(const q of ways){
  const trip=plannedOuting(q.path,q.tag)
  if(trip&&q.walkers.length&&!assigned.has(trip))assigned.set(trip,q)
 }
 for(let trip of outings){
  const [,x,z,index]=trip
  const way=assigned.get(trip)
  if(!way)continue
  const a=way.walkers[Math.floor(way.walkers.length*.453)]
  if(a.dog)continue
  const shift=Math.abs(Math.floor(z+x*.185))
  a.k=handlers[(shift+index)%handlers.length]
  a.support={foot:0,raise:0,lead:true}
  a.lane=-.315
  a.start=Math.max(1.484,a.start)
  a.length=Math.min(way.path.len-1.48-a.start,a.length)
  a.dog={k:114+index,index,c:0xffffff,s:.927+.093*(shift%7)/6}
  a.leash={k:leadKey,s:1,c:0xffffff}
  pairs.push({a,way})
 }
 return pairs
}
// The visitor and a dog can be moving towards each other. Check the
// guide's next steps against the length of the dog's body. Aim for
// a wider gap on a bike. The lead solver still has to walk there.
function foresight(line,x,z,u,v,speed,size){
 let gap=4
 for(let i=0;i<line.points.length;i++){
  const [X,Z]=line.points[i]
  const a=X-x,b=Z-z
  const along=a*u+b*v-speed*i*.1
  const side=b*u-a*v
  const end=max(0,abs(along)-.32*size)
  gap=min(gap,side*side+end*end)
 }
 return Math.sqrt(gap)
}

// Choose the outside of the handler's right leg. At a tree or railing,
// bring the dog in and let it lead in single file before changing sides.
export function position(g,X,Y,Z,yaw,time,a,px=Infinity,pz=Infinity,neighbors=null,line=null,speed=0){
 const c=cos(yaw),s=sin(yaw),q=a.dog,seed=a.phase
 const ahead=.369+.117*cos(time*.914+seed),side=.693+.093*sin(time*.667+seed)
 const yawDog=yaw+.046*cos(time*.667+seed)
 const size=rigs[q.index].size*q.s,dx=cos(yawDog),dz=sin(yawDog)
 let candidate=null,best=-1
 for(let j=0;j<12;j++){
  const [u,v]=j===0?[ahead,side]:j===1?[ahead+.207,side*.797]:j===2?[.689,.401]:j===3?[.792,.22]:
   j===4?[.889,.051]:j===5?[.729,-.256]:j===6?[.352,-.543]:j===7?[.108,-.683]:
   j===8?[-.413,.617]:j===9?[-.592,.416]:j===10?[-.722,.169]:[-.795,-.082]
  const x=X+c*u-s*v,z=Z+s*u+c*v
  const y=upperPavement(g,{x,z})
  if(abs(y-Y)>.152||g.inside(x,z)||g.occupied(x,z,.182*size))continue
  let clearance=1
  for(const h of [-.31*size,.372*size]){
   const t=x+dx*h,w=z+dz*h
   if(g.inside(t,w)||g.occupied(t,w,.157*size)||abs(upperPavement(g,{x:t,z:w})-y)>.146){clearance=-1;break}
   if((px-t)**2+(pz-w)**2<.308)clearance=0
   if(neighbors)for(let k of neighbors){
    if(k.a!==a&&abs(t-k.x)<1.4&&abs(w-k.z)<1.4){
     const travel=.139*k.speed
     if((k.x-t+cos(k.yaw)*travel)**2+(k.z-w+sin(k.yaw)*travel)**2<.23)clearance=0
    }
   }
  }
  if(line){
   const gap=foresight(line,x,z,dx,dz,speed,size)
   clearance=min(clearance,gap/(line.bike?.93:.815))
  }
  if(clearance>best){candidate={x,y,z,yaw:yawDog};best=clearance}
  if(clearance===1)break
 }
 return candidate
}
// A clean target can be on the other side of the player. Keep a
// short approach corridor clear while the dog follows its lead.
function stepCost(line,x,z,c,s,size,dx,dz){
 let penalty=0
 for(let i=0;i<=2;i++){
  const [X,Z]=line.points[i]
  const a=X-x-dx*i,b=Z-z-dz*i,side=b*c-a*s
  const along=max(0,abs(a*c+b*s)-.286*size)
  const clearance=hypot(side,along)
  penalty+=max(0,(line.bike?.91:.746)-clearance)*(i===0?74:i===1?29:11)
 }
 return penalty
}

// Approach a gap over several footsteps. Sweeping the body and nose makes
// it possible to tuck behind the same railing the handler is following.
// Keep travel independent of the handler's gait, especially through a turn.
export function followLead(g,a,X,Y,Z,goal,time,motion,distance,neighbors=null,line=null){
 const q=a.dog,p=q.follow,dt=time-p?.time
 if(!p||dt<0||dt>.21||hypot(p.x-X,p.z-Z)>1.96){
  return q.follow={...goal,time,motion,distance}
 }
 if(dt<.00001)return p
 const gain=1-Math.exp(-dt*14),size=rigs[q.index].size*q.s
 // A clear destination doesn't guarantee a clear step. A pedestrian
 // finishing a turn can cross the lead while the dog changes sides.
 let passing=null
 if(neighbors)for(const t of neighbors){
  if(t.a===a||abs(t.x-p.x)>.926||abs(t.z-p.z)>.926||abs(t.y-p.y)>.46)continue
  if(!passing)passing=[]
  passing.push(t)
 }
 const dx=goal.x-p.x,dz=goal.z-p.z,range=hypot(dx,dz)
 const step=min(2.56*dt,gain*range)
 const a0=atan2(dz,dx),dyaw=atan2(sin(goal.yaw-p.yaw),cos(goal.yaw-p.yaw))
 const yaw=p.yaw+clamp(dyaw*(1-Math.exp(-dt*23)),-dt*6,dt*6),c=cos(yaw),s=sin(yaw)
 let choice
 // A full step can be too long at an arcade post. Score a shortened
 // step and standing still too, so a resting dog needn't oscillate
 // between two points when a path around the post is too narrow.
 search:for(const fraction of [1,.49,0]){
  searchStep:for(const d of fraction?[0,.52,-.52,.97,-.97,1.38,-1.38,1.87,-1.87,2.39,-2.39,pi]:[0]){
   const x=p.x+cos(a0+d)*step*fraction,z=p.z+sin(a0+d)*step*fraction
   const gap=hypot(X-x,Z-z)
   let score=abs(d)+(1-fraction)*1.753+max(0,.49-gap)*16+max(0,.425-gap)*84+max(0,gap-1.08)*27
   if(passing)for(const t of passing){
    const clearance=hypot(x-t.x,z-t.z)
    score+=max(0,.516-clearance)*24+max(0,.402-clearance)*68
   }
   if(line)score+=stepCost(line,x,z,c,s,size,(x-p.x)*.1/dt,(z-p.z)*.1/dt)
   if(choice&&choice.score<=score)continue
   if(g.inside(x,z)||g.occupied(x,z,.174*size))continue
   const y=upperPavement(g,{x,z})
   if(abs(y-Y)>.151)continue
   for(const h of [-.31*size,.372*size]){
    const w=x+c*h,t=z+s*h
    if(g.inside(w,t)||g.occupied(w,t,.157*size)||abs(upperPavement(g,{x:w,z:t})-y)>.143)continue searchStep
   }
   choice={x,y,z,yaw,score}
   if(score===0)break search
  }
 }
 const b=choice||p
 const walk=hypot(b.x-p.x,b.z-p.z)
 const pace=p.motion+(clamp((walk/dt-.114)/.811)-p.motion)*gain
 return q.follow={x:b.x,y:b.y,z:b.z,yaw:b.yaw,time,distance:p.distance+walk,motion:pace}
}
function boneWorld(b,k,x,y,z,a,s,p){
 const [X,Y,Z]=transform(b,k,p),c=cos(a),v=sin(a)
 return [x+s*(c*X-v*Z),y+s*Y,z+s*(v*X+c*Z)]
}
export function withDog(c,scene,row,a,x,y,z,yaw,speed,time,motion,distance,near,px,pz,others,course=null){
 const line=course&&abs(y-course.y)<.65&&hypot(x-px,z-pz)<(course.bike?12:7.5)?course:null
 const q=a.dog,P=position(c.nav,x,y,z,yaw,time,a,px,pz,others,line,speed)
 if(!P)return
 const {x:X,y:Y,z:Z,yaw:A,distance:travel,motion:pace}=followLead(c.nav,a,x,y,z,P,time,motion,distance,others,line)
 if(hypot(X-px,Z-pz)<7.3)passingSpace(scene,X,Y,Z,A,.236*q.s,.256*q.s,0,speed)
 const u=cos(A),v=sin(A)
 const foot=(i,j)=>{
  const t=X+(u*i-v*j)*q.s,w=Z+(u*j+v*i)*q.s
  return clamp((upperPavement(c.nav,{x:t,z:w})-Y)/q.s,-.07,.07)
 }
 reservePoses(c,2)
 const dog=c.joints.subarray(c.used,c.used+Stride)
 const sniff=smooth(.48,0,pace)*smooth(.169,.84,.5+.5*sin(time*1.771+a.phase))
 dogPose(dog,q.index,time,travel/q.s,pace,a.delta,foot,sniff)
 c.emitPose(scene,q,X,Y,Z,A,speed,time,near)
 const hand=boneWorld(c.joints,row/12+14,0,0,0,yaw,a.s,[.021,.752,.194*shoulders(a.k)-.026])
 const clip=boneWorld(dog,2,X-x,Y-y,Z-z,A,q.s,rigs[q.index].clip)
 const lead=c.joints.subarray(c.used,c.used+Stride)
 leadPose(lead,hand,clip,Math.max(0,Y-y))
 c.emitPose(scene,a.leash,x,y,z,0,speed,time,near)
}
