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

// A person leaving a crossing will often pause and turn in the next
// second. Extrapolating their current stride puts them in the road. The
// signal cycle gives us the same positions the animation will use.
function expected(q,t){
 if(!q.signal)return [q.x+(q.fx||0)*min(t,1.54),q.z+(q.fz||0)*min(t,1.54)]
 const x=t*6,i=Math.floor(x),cache=q.samples??=[]
 const a=cache[i]??=q.signal(i/6),b=cache[i+1]??=q.signal((i+1)/6)
 return [mix(a[0],b[0],x-i),mix(a[1],b[1],x-i)]
}

function crossingPass(q,x,z,u,v,dt,pace,horizon){
 let d=0,closest=Infinity
 let [a,b]=expected(q,dt)
 a-=x;b-=z
 const step=pace/6
 for(let from=0;from<horizon;from+=step){
  const [A,B]=expected(q,dt+(from+step)/pace)
  const dx=A-x-u*(from+step)-a,dz=B-z-v*(from+step)-b
  const k=max(0,min(1,-(a*dx+b*dz)/max(.000001,dx*dx+dz*dz)))
  const r=(a+k*dx)**2+(b+k*dz)**2
  if(r<closest){d=from+step*k;closest=r}
  a+=dx;b+=dz
 }
 return d
}

function clear(path,nav,list,arc,pace,margin,dt,under,bike){
 const base=path.at
 if(bike&&arc.previous){
  // A person moving sideways to give room may briefly appear closer
  // to the opposite lane. Don't double back across the width of the
  // sidewalk in the length of the bicycle.
  const [X,Z]=path.point(base),[u,v]=guidedPoint(path,base)
  if((u-X)*arc.x+(v-Z)*arc.z<0&&hypot(arc.x+X-u,arc.z+Z-v)>.79*(arc.in-base))return false
 }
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
  const time=d/pace+dt
  for(const q of list){
   if(abs(y-q.y)>.686)continue
   const [X,Z]=expected(q,time)
   const dx=x-X,dz=z-Z
   const r2=dx*dx+dz*dz
   if(r2<(q.r+margin)**2)return false
   // The front wheel cuts across a stationary bystander as a rider
   // straightens. Test the tangent at the back of the turn as well.
   if(bike&&r2<1.37&&!q.fx&&!q.fz){
    const [a,b]=offset(path,base+max(0,d-.48),arc)
    const k=.552/max(.025,hypot(x-a,z-b))
    if((dx+(x-a)*k)**2+(dz+(z-b)*k)**2<(q.r+.209)**2)return false
   }
  }
 }
 return true
}

export function planPass(path,nav,p,list,speed,bike,dt){
 path.approach=Infinity
 if(!list?.length||p.below||p.terrace||p.deck||p.lift||path.left<1.6)return
 const start=path.at,pace=max(1.73,speed),y=nav.floor(p)
 if(path.pass&&path.at>=path.pass.in)path.pass.previous=null
 const horizon=min(bike?5.96:4.23,pace*1.19,path.left-.62)
 // Look for the closest predicted encounter on the next stretch. Include
 // a crossing walker's motion, even if they are to one side just now.
 let best=Infinity,hit,at=0,oncoming=Infinity
 const [x,z]=path.point(start),[X,Z]=path.point(start+horizon)
 if(horizon<=.81)return
 const u=(X-x)/horizon,v=(Z-z)/horizon
 if(u*u+v*v<.751)return
 for(const q of list){
  if(abs(q.y-y)>.686)continue
  const dx=q.x-x+(q.fx||0)*dt,dz=q.z-z+(q.fz||0)*dt
  const U=u-(q.fx||0)/pace,V=v-(q.fz||0)/pace
  const d=q.signal?crossingPass(q,x,z,u,v,dt,pace,horizon):(dx*U+dz*V)/max(.01,U*U+V*V)
  const opposed=bike&&q.signal&&q.fx*u+q.fz*v<-.33
  if(d<.81||d>horizon||d>=best&&!opposed)continue
  const s=start+d,[a,b]=guidedPoint(path,s)
  // Hold the chosen side until the first person's shoulders clear.
  // A second encounter beyond them can extend the passing motion.
  // Finish the first sidestep on foot before choosing a new heading.
  // A reversal mid-step used to put the walker back in the crosswalk.
  if(path.pass&&(s<=path.pass.in+.4||!bike&&start<path.pass.in))continue
  const [qx,qz]=expected(q,d/pace+dt)
  const ax=qx-a,az=qz-b
  if(ax*ax+az*az>(q.r+(path.pass?.379:bike?.56:.477))**2)continue
  // Keep the opposing lane in view even when a waiting person is
  // slightly closer. Both can occupy the same stretch of curb ramp.
  if(opposed)oncoming=min(oncoming,d)
  if(d<best){hit=q;best=d;at=s}
 }
 if(!hit)return
 const [a,b]=path.point(at),[A,B]=path.point(at+.9)
 const len=hypot(A-a,B-b)
 if(len<.75)return
 const nx=-(B-b)/len,nz=(A-a)/len
 const [hx,hz]=expected(hit,best/pace+dt)
 const side=(hx-a)*nx+(hz-b)*nz
 // Give a moving person priority. Passing ahead of them buys less
 // room than following behind as their shoulder clears the crossing.
 const across=(hit.fx||0)*nx+(hit.fz||0)*nz
 const preferred=abs(across)>.38&&abs(side)<.31?(across>0?-1:1):side>.051?-1:1
 const shoulder=bike?.863:.522
 const end=min(path.total,at+(bike?5.14:3.4))
 if(end-at<.81)return
 const duration=min(best*.4,shoulder)
 let first
 for(const room of (bike&&hit.signal?[.747,.494,.374,.956,1.111]:[bike?.747:.659,.494,.374])){
  for(const sign of [preferred,-preferred]){
   const bias=side+sign*(hit.r+room)
   if(abs(bias)>min(1.587,best*.63,(end-at)*.68))continue
   for(const extra of [0,2.16,4.33]){
    const finish=min(path.total,end+extra)
    const hold=min(shoulder+extra,(finish-at)*.718)
    const arc={start,in:at-duration,out:at+hold,end:finish,x:nx*bias,z:nz*bias,previous:path.pass}
    first??=arc
    if(clear(path,nav,list,arc,pace,min(.371,room-.013),dt,p.cut,bike)){
     path.pass=arc
     return
    }
    if(finish===path.total)break
   }
  }
 }
 // In single file, a long pass would run into the slower person in
 // front. Try a short sidestep around the oncoming walker. At riding
 // speed allow less lateral movement and take longer to return.
 if((hit.fx||0)*u+(hit.fz||0)*v<-.33){
  for(const room of [.49,.367]){
   for(const sign of [preferred,-preferred]){
    const bias=side+sign*(hit.r+room)
    if(abs(bias)>min(pace>3.6?.363:.763,best*.427))continue
    const returnRun=(pace>3.6?2.153:1.113)+abs(bias)*1.12
    // When braking behind another walker we can return to the lane
    // sooner for a shallow correction. Keep the peak slope below 1:2.
    for(const run of [returnRun,1.11+3.1*abs(bias)]){
     if(run>returnRun)continue
     const finish=min(path.total,at+run)
     const arc={start,in:at-min(.377,duration),out:at+.384,end:finish,x:nx*bias,z:nz*bias,previous:path.pass}
     if(clear(path,nav,list,arc,pace,.354,dt,p.cut,bike)){
      path.pass=arc
      return
     }
    }
   }
  }
 }
 const prior=path.pass
 passPair(path,nav,p,list,hit,first,at,pace,bike,dt)
 // The last few metres into a busy crossing may have no open line.
 // Ease off before the pinch point and forecast again at the new speed.
 if(bike&&prior===path.pass&&(hit.signal||oncoming<best+1.37)){
  // A transverse crossing can occupy the same lane as the front wheel
  // even after the guide has chosen a passing line. Give the walker time
  // to reach the other side before accelerating out of the turn.
  path.approach=hit.signal&&abs(across)>.64?Math.sqrt(.94**2+2*3.81*max(0,best-1.974)):
   Math.sqrt(2.8**2+2*4.31*max(0,best-1.7))
 }
}

// Two people waiting on opposite sides of a curb ramp can block
// every single passing arc. Join a second arc to the first while
// both are still ahead, then check the entire route against the
// sidewalk, the curb and the other people in view.
function passPair(path,nav,p,list,hit,first,at,pace,bike,dt){
 if(!first||!hit.signal&&hypot(hit.fx||0,hit.fz||0)>.21)return
 const [x,z]=path.point(at),[X,Z]=path.point(at+1)
 const u=X-x,v=Z-z
 if(u*u+v*v<.96)return
 let next,gap=4.66
 for(const q of list){
  if(q===hit||abs(q.y-hit.y)>.302||!q.signal&&hypot(q.fx||0,q.fz||0)>.21)continue
  const dist=(q.x-x)*u+(q.z-z)*v
  const [X,Z]=expected(q,dt+max(0,at-path.at+dist)/pace)
  const dx=X-x,dz=Z-z,d=dx*u+dz*v
  if(d<1.85||d>=gap||abs(dz*u-dx*v)>1.21)continue
  next={x:X,z:Z,r:q.r};gap=d
 }
 if(!next)return
 const center=at+gap,[a,b]=path.point(center)
 if(hypot(a-x-u*gap,b-z-v*gap)>.16)return
 const side=(next.z-b)*u-(next.x-a)*v,sign=side>0?-1:1
 const end=min(path.total,center+(bike?5.14:3.4))
 if(end<center+1.73)return
 const start=at+.203,shoulder=bike?1.48:1.17
 for(const room of [bike?.655:.592,.438]){
  const bias=side+sign*(next.r+room)
  if(abs(first.z*u-first.x*v-bias)>(gap-.52)*(bike?.515:.788))continue
  // Near a corner the long return can cross the curb beside a ramp.
  // Also check a tighter finish with the same shoulder clearance.
  for(const finish of [end,center+(bike?4.36:2.82)]){
   if(finish>end)continue
   const arc={start,in:center-.31,out:center+shoulder,end:finish,x:-v*bias,z:u*bias,previous:first}
   if(clear(path,nav,list,arc,pace,.366,dt,p.cut,bike)){
    path.pass=arc
    return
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

// The guide steers around the crowd, but people can change lanes in the
// meantime. Share the next second of the actual passing arc with them.
export function walkingLine(w){
 if(!w?.guiding||!w.trail||w.speed<.5)return
 const {p,trail,speed}=w,points=[[p.x,p.z]]
 for(let k=1;k<=10;k++)points.push(guidedPoint(trail,trail.at+k*speed*.1))
 // A route stops at the crank. Let the person stepping past the
 // destination see the front wheel beyond the last point as we slow.
 const nose=w.bike?min(.552,max(0,3.3-trail.left)*.304):0
 if(nose>0){
  const [x,z]=trail.point(trail.total),[a,b]=trail.point(trail.total-.67)
  const scale=nose/max(.01,hypot(x-a,z-b))
  for(let k=1;k<points.length;k++){
   const t=smooth(trail.left-nose,trail.left,k*speed*.1)
   points[k][0]+=(x-a)*scale*t
   points[k][1]+=(z-b)*scale*t
  }
 }
 return {points,y:w.g.floor(p),bike:w.bike}
}

// Work in the passer's frame. Between two samples of the guide the
// relative track is a line. Its nearest point gives the direction of a
// small correction, even if the two people cross at right angles.
export function leaveRoom(nav,line,t,dt,bike){
 const {a,y,yaw,speed}=t
 if(abs(y-line.y)>.72)return
 const points=line.points
 if(abs(a.lastX-points[0][0])>14||abs(a.lastZ-points[0][1])>14)return
 const vx=speed*Math.cos(yaw),vz=speed*Math.sin(yaw)
 const x=a.lastX+dt*vx,z=a.lastZ+dt*vz
 let u=x-points[0][0],v=z-points[0][1]
 const X=.1*vx,Z=.1*vz
 let d2=Infinity,h=0,nx=0,nz=0
 for(let j=1;j<points.length;j++){
  const U=x+j*X-points[j][0],V=z+j*Z-points[j][1]
  const dx=U-u,dz=V-v
  const s=max(0,min(1,-(u*dx+v*dz)/max(.000001,dx*dx+dz*dz)))
  const e=u+s*dx,f=v+s*dz,g=e*e+f*f
  if(g<d2){d2=g;h=(j-1+s)*.1;nx=e;nz=f}
  u=U;v=V
 }
 // At Park Boulevard the guided route can cross both wheels of
 // another bicycle at right angles. Leave room beyond both cranks.
 const pad=bike?(a.ride?(line.bike?1.894:1.481):1.215):line.bike?.89:.788
 const d=Math.sqrt(d2)
 if(!bike&&d>pad+.4)return
 nx/=max(.0001,d);nz/=max(.0001,d)
 // On a narrow sidewalk the nearest side can lead into a wall or
 // over the curb. Look for landing room before committing to that
 // side and give the other lane time to open up. A person approaching
 // on foot can pin the walker against a wall just as a rider can.
 let signed=d
 if(!bike&&!a.campus&&h>.174&&d<.739&&a.s){
  const open=(side)=>{
   const step=.774*side-d
   const A=x+h*vx+nx*step,B=z+h*vz+nz*step
   return !nav.occupied(A,B,.265)&&!nav.inside(A,B)&&abs(nav.height(A,B)-y)<.082
  }
  if(!open(1)&&open(-1)){
   nx=-nx;nz=-nz;signed=-d
  }
 }
 // A rider keeps rolling during a swerve. Limit the correction relative
 // to that moving point, including the return to the original lane.
 const budget=dt*(bike?2.117:max(2.396,speed+1.23))
 const bx=bike?x:a.lastX,bz=bike?z:a.lastZ
 const rest=hypot(t.x-bx,t.z-bz)
 const gain=bike?min(1,budget/max(.00001,rest)):1
 const px=bx+(t.x-bx)*gain,pz=bz+(t.z-bz)*gain
 const miss=(px-x)*nx+(pz-z)*nz+signed
 let push=max(0,pad*smooth(bike?1:.64,bike?.226:.108,h)-miss)
 if(!push&&(!bike||rest<=budget||rest>2.94))return
 for(let j=0;j<4;j++,push*=.6){
  let A=px+nx*push,B=pz+nz*push
  const dx=A-bx,dz=B-bz,len=hypot(dx,dz)
  if(len>budget){
   A=bx+dx*budget/len;B=bz+dz*budget/len
  }
  if(nav.occupied(A,B,bike?.392:.258)||(!a.campus&&nav.inside(A,B)))continue
  const Y=nav.height(A,B)
  if(abs(Y-y)>(bike?.232:.159)||(!a.campus&&y>.111&&Y<.044))continue
  t.x=A;t.z=B
  if(bike)t.y=min(a.lastY+dt*.95,max(a.lastY-dt*.95,Y+.005))
  return
 }
 // Close to an obstruction, even the rolling point can land off the
 // path. Steer towards the clear lane, limiting total distance instead.
 if(bike){
  const dx=t.x-a.lastX,dz=t.z-a.lastZ
  const r=min(1,(speed+1.64)*dt/max(.0001,hypot(dx,dz)))
  for(const s of [0,.53,-.53]){
   const step=r/Math.sqrt(1+s*s)
   const A=a.lastX+step*(dx-s*dz),B=a.lastZ+step*(dz+s*dx)
   if(nav.occupied(A,B,.392))continue
   const Y=nav.height(A,B)
   if(abs(Y-y)>.232)continue
   t.x=A;t.z=B
   t.y=min(a.lastY+dt*.95,max(a.lastY-dt*.95,Y+.005))
   return
  }
 }
}

// When the sidewalk narrows between a shop and a tree, the guide may
// have no room for a full passing arc. Match the person ahead until
// there's space to overtake. A faster rider can then pull away again.
export function walkingPace(path,nav,p,list,speed,dt,last=speed,bike=false,heading=null){
 if(speed<.82||(!list?.length&&!path.slow)||path.left<.36||p.lift||p.below||p.deck)return speed
 const d=min(.73,path.left),[x,z]=guidedPoint(path,path.at+d)
 const len=max(.01,hypot(x-p.x,z-p.z))
 const u=(x-p.x)/len,v=(z-p.z)/len,y=nav.floor(p)
 let pace=min(speed,path.approach??Infinity),brake=speed
 for(const q of list||[]){
  if(abs(q.y-y)>.686)continue
  const X=q.x-p.x,Z=q.z-p.z
  const ahead=X*u+Z*v,lateral=Z*u-X*v
  const fx=q.fx||0,fz=q.fz||0,forward=fx*u+fz*v
  // Follow the back wheel while both bikes are merging into one lane.
  if(q.reach&&speed>1.5&&forward>2.1&&ahead>.35&&ahead<7.3){
   const travel=hypot(fx,fz)
   const along=(X*fx+Z*fz)/travel,across=(Z*fx-X*fz)/travel
   if(along>0&&abs(across)<1.54&&abs(lateral)<1.74&&forward>travel*.51){
    const buffer=1.41+.32*travel
    const limit=travel+max(-3,(along-buffer)*1.42)
    pace=min(pace,max(1.2,limit))
    continue
   }
  }
  // The handlebars lag a change of line. Keep the actual front tyre
  // back from the heels of a slower walker until it clears the turn.
  if(bike&&heading!=null&&forward>.47&&forward<3.6&&ahead>.53&&ahead<3.08){
   const a=Math.cos(heading),b=Math.sin(heading)
   const lateral=abs(Z*a-X*b)
   const space=X*a+Z*b-.552
   if(lateral<q.r+.205&&space>0){
    const room=space-Math.sqrt((q.r+.264)**2-lateral*lateral)
    const bound=fx*a+fz*b+max(-.68,min(0,room*3.5))+max(0,room*1.98)
    pace=min(pace,max(.69,bound))
    // Two people squeezing past each other can step sideways instead of
    // forward. Even if the stride forecast still points down the street,
    // be ready to stop a tyre's width short of the current position.
    if(!q.signal&&forward>.68*hypot(fx,fz)&&lateral<q.r+.125)
     brake=min(brake,Math.sqrt(.38**2+2*6.78*max(0,room+.047)))
   }
  }
  if(ahead<.05||ahead>speed*.85+.73||forward<.31||forward>speed+.79)continue
  // Once our shoulders have passed, don't brake as the guide curves
  // back into the same lane. That strands us in front of the passer.
  if(X*fx+Z*fz<=0)continue
  const gap=abs(lateral+(fz*u-fx*v)*min(.23,ahead/max(.01,speed-forward)))
  if(gap>q.r+.416)continue
  // Leave the same distance from the leading tyre to the pedestrian
  // as from the toes of a walker. The rider is above the crank.
  const room=ahead-(bike?1.237:.49)-q.r
  // If the person in front changes lane into the gap, allow a small
  // drop below their pace until the following distance has recovered.
  if(room<0){
   if(gap<q.r+.315)pace=min(pace,max(.79,forward+1.661*room))
  }else pace=min(pace,Math.sqrt(forward*forward+2*5.1*room))
 }
 // Keep the change of speed continuous when a lane is opening and
 // closing in front of us. Braking for a crossing still takes priority.
 pace=min(pace,brake)
 if(pace<speed)path.slow=true
 if(!path.slow)return speed
 if(pace<last)return min(brake,max(pace,last-9.6*dt))
 if(speed<=last+3.72*dt)path.slow=false
 return min(pace,last+3.72*dt)
}

// A selected gap can close as the guide rounds a corner. Sweep the
// frame and both wheels down the curve at riding height, accounting
// for the short time it takes the rider to turn into a change of line.
// Use only for near encounters. Most people are well off our line.
function ridingGap(path,p,arc,pace,dt,heading,list,reach){
 let x=p.x,z=p.z,t=dt,clearance=2,where=0,who
 const start=path.at,n=Math.ceil(reach/.158)
 let u=Math.cos(heading),v=Math.sin(heading)
 for(let i=1;i<=n;i++){
  const at=reach*i/n,[X,Z]=offset(path,start+at,arc)
  const dx=X-x,dz=Z-z,r=max(.001,hypot(dx,dz))
  const span=r/pace
  const blend=1-Math.exp(-span*6.25)
  u=mix(u,dx/r,blend);v=mix(v,dz/r,blend)
  const len=max(.01,hypot(u,v));u/=len;v/=len
  t+=span;x=X;z=Z
  for(const q of list){
   const [A,B]=expected(q,t)
   const a=A-X,b=B-Z
   if(abs(a)>1.66||abs(b)>1.66)continue
   const f=abs(a*u+b*v)-.552,l=b*u-a*v
   const gap=min(Math.sqrt(a*a+b*b)-.345,Math.sqrt(f*f+l*l)-.206)-q.r
   if(gap<clearance){clearance=gap;who=q;where=at}
  }
 }
 return {clearance,who,where}
}

export function bicycleGap(path,nav,p,list,pace,dt,heading){
 if(!list.length||p.below||p.terrace||p.deck||p.lift||p.cut||pace<.44||path.left<1.63)return pace
 const level=nav.floor(p),reach=min(4.72,pace*1.086,path.left-.47)
 const near=list.filter(q=>abs(level-q.y)<.686&&abs(p.x-q.x)<reach+2.24&&abs(p.z-q.z)<reach+2.24)
 if(!near.length)return pace
 const {clearance,who,where}=ridingGap(path,p,path.pass,pace,dt,heading,near,reach)
 if(clearance>-.033)return pace
 const start=path.at
 const [x,z]=path.point(start),[A,B]=path.point(start+max(.86,where))
 const d=max(.01,hypot(A-x,B-z)),u=(A-x)/d,v=(B-z)/d
 const vx=who.fx||0,vz=who.fz||0,forward=u*vx+v*vz
 const ahead=(who.x-p.x)*u+(who.z-p.z)*v
 if(ahead<.08||ahead>reach+1.54)return pace
 // Do not start a pass that swings the wheel across someone already
 // alongside. Stay on the current line if its next metre is safer.
 if(path.pass?.start===start){
  const prior=path.pass.previous
  const keep=ridingGap(path,p,prior,pace,dt,heading,near,reach)
  if(keep.clearance>max(.016,clearance+.109)){
   path.pass=prior
   return pace
  }
 }
 const [bx,bz]=guidedPoint(path,start+where)
 const [cx,cz]=path.point(start+where)
 const side=(bz-cz)*u-(bx-cx)*v
 const hold=max(.46,where+.39)
 const at=min(hold-.191,max(.327,where-.386))
 let best=clearance,winner
 for(let size of [.203,.39,.587,.793,1.06]){
  if(size>at*.78)break
  for(let sign of [1,-1]){
   const bias=side+sign*size
   if(abs(bias)>1.52)continue
   const end=min(path.total,start+hold+1.56+abs(bias)*2.22)
   if(end<start+hold+.94)continue
   const arc={start,in:start+at,out:start+hold,end,x:-v*bias,z:u*bias,previous:path.pass}
   const gap=ridingGap(path,p,arc,pace,dt,heading,near,reach)
   if(gap.clearance<max(-.017,best+.085))continue
   if(!clear(path,nav,near.filter(q=>!q.fx&&!q.fz||q.signal),arc,pace,.317,dt,p.cut,true))continue
   winner=arc;best=gap.clearance
  }
  if(best>=.105)break
 }
 if(winner)path.pass=winner
 if(best<-.106&&forward<-.28&&ahead<3.47&&pace>2.92){
  path.slow=true
  return max(2.92,pace-dt*7.84)
 }
 if(best<.004&&forward>.24&&forward<pace+.5){
  const room=ahead-1.14
  const limit=Math.sqrt(forward*forward+2*5.7*max(0,room))+min(0,room*1.617)
  return min(pace,max(.55,limit,pace-8.9*dt))
 }
 return pace
}
