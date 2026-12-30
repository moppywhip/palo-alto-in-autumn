// While guiding, steer around people on the same footway. The route on
// the map stays fixed. Return to that line once both shoulders are clear.
import {passageAt,pavementHeight} from './under.js'
import {abs,min,max,hypot,mix,smooth} from './palette.js'

function offset(path,s,arc){
 const p=path.point(s)
 if(!arc)return p
 const lead=smooth(arc.start,arc.in,s)
 if(lead<1&&arc.previous){
  const [x,z]=offset(path,s,arc.previous)
  p[0]=mix(x,p[0],lead);p[1]=mix(z,p[1],lead)
 }
 const w=lead*smooth(arc.end,arc.out,s)
 p[0]+=arc.x*w;p[1]+=arc.z*w
 return p
}
export function guidedPoint(path,s){
 return offset(path,s,path.pass)
}

function clear(path,nav,list,arc,pace,margin,dt,under){
 const base=path.at
 const steps=Math.ceil((arc.end-base)/.22)
 for(let i=1;i<=steps;i++){
  const d=(arc.end-base)*i/steps
  const [x,z]=offset(path,base+d,arc)
  // Under the tracks we need the two footways beside the lower
  // roadway. The same x,z can also be a platform several metres up.
  const cut=under&&passageAt(x,z)
  if(nav.occupied(x,z,.321,!!cut))return false
  const y=cut?pavementHeight(cut,x,z):nav.height(x,z)
  // Do not bypass a shop queue through the window, or a pedestrian on
  // a raised sidewalk by dropping a wheel off the curb.
  const [u,v]=path.point(base+d)
  const guide=under&&passageAt(u,v)
  if(abs(y-(guide?pavementHeight(guide,u,v):nav.height(u,v)))>.079)return false
  const time=min(d/pace+dt,1.54)
  for(const q of list){
   if(abs(y-q.y)>.686)continue
   const dx=x-q.x-(q.fx||0)*time,dz=z-q.z-(q.fz||0)*time
   if(dx*dx+dz*dz<(q.r+margin)**2)return false
  }
 }
 return true
}

export function planPass(path,nav,p,list,speed,bike,dt){
 if(!list?.length||p.below||p.terrace||p.deck||p.lift||path.left<1.6)return
 const start=path.at,pace=max(1.73,speed),y=nav.floor(p)
 if(path.pass&&path.at>=path.pass.in)path.pass.previous=null
 const horizon=min(bike?5.96:4.23,pace*1.19,path.left-.62)
 // Look for the closest predicted encounter on the next stretch. Include
 // a crossing walker's motion, even if they are to one side just now.
 let best=Infinity,hit,at=0
 const [x,z]=path.point(start),[X,Z]=path.point(start+horizon)
 if(horizon<=.81)return
 const u=(X-x)/horizon,v=(Z-z)/horizon
 if(u*u+v*v<.751)return
 for(const q of list){
  if(abs(q.y-y)>.686)continue
  const dx=q.x-x+(q.fx||0)*dt,dz=q.z-z+(q.fz||0)*dt
  const U=u-(q.fx||0)/pace,V=v-(q.fz||0)/pace
  const d=(dx*U+dz*V)/max(.01,U*U+V*V)
  if(d<.81||d>horizon||d>=best)continue
  const s=start+d,[a,b]=guidedPoint(path,s)
  // Hold the chosen side until the first person's shoulders clear.
  // A second encounter beyond them can extend the passing motion.
  if(path.pass&&s<=path.pass.in+.4)continue
  const ax=q.x+(q.fx||0)*(d/pace+dt)-a,az=q.z+(q.fz||0)*(d/pace+dt)-b
  if(ax*ax+az*az>(q.r+(path.pass?.379:bike?.56:.477))**2)continue
  hit=q;best=d;at=s
 }
 if(!hit)return
 const [a,b]=path.point(at),[A,B]=path.point(at+.9)
 const len=hypot(A-a,B-b)
 if(len<.75)return
 const nx=-(B-b)/len,nz=(A-a)/len
 const side=(hit.x+(hit.fx||0)*(best/pace+dt)-a)*nx+(hit.z+(hit.fz||0)*(best/pace+dt)-b)*nz
 // Give a moving person priority. Passing ahead of them buys less
 // room than following behind as their shoulder clears the crossing.
 const across=(hit.fx||0)*nx+(hit.fz||0)*nz
 const preferred=abs(across)>.38&&abs(side)<.31?(across>0?-1:1):side>.051?-1:1
 const shoulder=bike?.863:.522
 const end=min(path.total,at+(bike?5.14:3.4))
 if(end-at<.81)return
 const duration=min(best*.4,shoulder)
 for(const room of [bike?.747:.659,.494,.374]){
  for(const sign of [preferred,-preferred]){
   const bias=side+sign*(hit.r+room)
   if(abs(bias)>min(1.587,best*.63,(end-at)*.68))continue
   for(const extra of [0,2.16,4.33]){
    const finish=min(path.total,end+extra)
    const hold=min(shoulder+extra,(finish-at)*.718)
    const arc={start,in:at-duration,out:at+hold,end:finish,x:nx*bias,z:nz*bias,previous:path.pass}
    if(clear(path,nav,list,arc,pace,min(.371,room-.013),dt,p.cut)){
     path.pass=arc
     return
    }
    if(finish===path.total)break
   }
  }
 }
}

// Advance by distance *on the arc*. Using progress down the centreline as
// the rider's speed would give a small burst of acceleration while steering.
export function followPass(path,nav,p,meters){
 const arc=path.pass
 const end=min(arc.end,path.at+meters)
 const [x,z]=offset(path,end,arc)
 const d=hypot(x-p.x,z-p.z)
 const scale=d>meters?meters/d:1
 const at=path.at+(end-path.at)*scale
 const dx=(x-p.x)*scale,dz=(z-p.z)*scale
 const a=p.x,b=p.z
 nav.move(p,dx,dz)
 if(hypot(p.x-a-dx,p.z-b-dz)>.027){
  path.pass=null
  return 0
 }
 path.at=at
 while(path.index<path.line.length-1&&path.ends[path.index+1]<=at+.000001)path.index++
 if(at>=arc.end-.000001)path.pass=null
 if(path.index===path.line.length-1)path.finished=true
 return max(0,meters-d*scale)
}
