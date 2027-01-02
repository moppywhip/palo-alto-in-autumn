// Registered to the same survey as the visitor. The bake stores equidistant
// samples of a closed lane. Each person keeps their place on that lane while
// outside the draw radius, so approaching an avenue never spawns a new group.
import {abs,atan2,cos,sin,smooth,mix,min,max,hypot,floor,sqrt,clamp,rng} from './palette.js'
import {riding,walk} from './pose.js'

function ring({name,speed,length,xyz}){
 const count=xyz.length/3,pitch=length/count,bike=speed>3
 const pos=Float32Array.from(xyz,x=>x*.001)
 const pace=new Float32Array(count),time=new Float64Array(count+1)
 let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity
 const index=j=>3*((j+count)%count)
 // Slow before bends. Both brake and acceleration envelopes wrap past
 // sample zero, including the change of direction beside Arboretum Road.
 for(let i=0;i<count;i++){
  const k=i*3,x=pos[k],z=pos[k+2]
  left=min(left,x);right=max(right,x);top=min(top,z);bottom=max(bottom,z)
  const h=bike?3:2,b=index(i-h),a=index(i+h)
  const du=x-pos[b],dv=z-pos[b+2],u=pos[a]-x,v=pos[a+2]-z
  const curve=abs(atan2(du*v-dv*u,du*u+dv*v))/(pitch*h)
  const grade=abs(pos[a+1]-pos[b+1])/(pitch*h*2)
  const corner=sqrt((bike?2.18:1.64)/max(.001,curve))
  pace[i]=min(corner,speed/(1+grade*(bike?1.53:1.05)))
 }
 const ease=(i,j,g)=>{pace[i]=min(pace[i],sqrt(pace[j]**2+2*g*pitch))}
 for(let j=0;j<2;j++){
  for(let i=count-1;i>=0;i--)ease(i,(i+1)%count,bike?2.04:1.57)
  for(let i=0;i<count;i++)ease(i,(i+count-1)%count,bike?1.002:.926)
 }
 for(let i=0;i<count;i++)time[i+1]=time[i]+2*pitch/(pace[i]+pace[(i+1)%count])
 return {name,bike,pos,pace,time,pitch,count,length,period:time[count],
         left:left-118,right:right+118,top:top-118,bottom:bottom+118,people:[]}
}

export function campusGroup(crowd,rows,seed=128747){
 const original=crowd.r,r=crowd.r=rng(seed)
 const lanes=[]
 for(const row of rows){
  const lane=ring(row)
  const weights=Array.from({length:row.n},()=>.26+1.89*r()**1.82)
  const unit=lane.period/weights.reduce((a,b)=>a+b)
  let phase=r()*lane.period
  for(let w of weights){
   // More bags and casual layers between classes. Everyone still uses
   // the regular skinning and motion history, including hair and sleeves.
   const k=row.models?.[lane.people.length]??(lane.bike?r.pick([40,41,42,43,40,41]):r()<.417?r.pick([20,23,28,34]):0)
   const a=crowd.design(lane.bike?riding:walk,k)
   a.campus=true;a.off=phase
   a.step=r.b(1.29,1.574)*a.s
   if(lane.bike)a.form={bank:0,jog:0,head:r.b(-.096,.132),pitch:0,floor:(x,z)=>x*a.slope}
   lane.people.push(a)
   phase+=w*unit
  }
  lanes.push(lane)
 }
 crowd.r=original
 return lanes
}

function sample(lane,a,t,px,pz,add){
 const {time,pace,pitch,count,bike,period,length}=lane
 const {pos,meter}=a.walkline||lane
 const lap=floor(t/period),clock=t-period*lap
 let i=0,j=count
 while(i+1<j){
  const m=(i+j)>>1
  if(time[m]<=clock)i=m
  else j=m
 }
 const k=i*3
 if(abs(px-pos[k])>118||abs(pz-pos[k+2])>118)return
 const h=clock-time[i],s=h/(time[j]-time[i]),next=j===count?0:j
 const v=mix(pace[i],pace[next],s),f=h*(pace[i]+v)*.5/pitch
 const x=mix(pos[k],pos[next*3],f),z=mix(pos[k+2],pos[next*3+2],f)
 if((x-px)**2+(z-pz)**2>117*117)return
 const y=mix(pos[k+1],pos[next*3+1],f)
 const gap=bike?2:1
 const b=(i+count-gap)%count*3,B=(b+3)%(count*3)
 const d=(i+gap)%count*3,D=(d+3)%(count*3)
 const u=x-mix(pos[b],pos[B],f),w=z-mix(pos[b+2],pos[B+2],f)
 const U=mix(pos[d],pos[D],f)-x,W=mix(pos[d+2],pos[D+2],f)-z
 const yaw=atan2(w+W,u+U)
 let floorY=y
 if(bike){
  const turn=atan2(u*W-w*U,u*U+w*W)
  a.form.bank=clamp(atan2(turn*v*v,gap*pitch*9.81),-.244,.244)
  const g=(i+count-1)%count*3,G=(d+count*3-3)%(count*3)
  const back=mix(pos[g+1],pos[k+1],f),front=mix(pos[G+1],pos[d+1],f)
  a.slope=clamp((front-back)/(2*pitch),-.182,.182)
  floorY=(front+back)*.5+.005
 }
 // Partners keep the same clock but the outside of a bend takes
 // more steps. Recover the distance along each individual line.
 if(meter){
  const step=meter[i+1]-meter[i]
  add(a,x,floorY,z,yaw,v*step/pitch,1,lap*meter[count]+meter[i]+f*step,a.step)
 }else add(a,x,floorY,z,yaw,v,1,lap*length+(i+f)*pitch,a.step)
}

export function campusFrame(lanes,px,pz,time,add){
 for(const lane of lanes){
  if(px<lane.left||pz<lane.top||px>lane.right||pz>lane.bottom)continue
  for(const a of lane.people)sample(lane,a,time+a.off,px,pz,add)
 }
}

// Estimate the nearest approach over the next second, taking into
// account people crossing a rider's path. Keep a passing side until
// clear, and ease the return to the line after going around them.
export function campusPassing(nav,people,px,pz,time,frame,onFoot=false){
 for(const t of people){
  const {a,x,y,z,yaw}=t
  if(!a.campus)continue
  const bike=a.act===riding
  const u=cos(yaw),v=sin(yaw),now=time-a.priorTime
  const same=a.priorFrame===frame-1&&now>=0&&now<.18
  const dx=px-x,dz=pz-z
  const dist=dx*u+dz*v,gap=dz*u-dx*v
  const radius=bike?1.16:.846
  let move=t.sidestep??0
  if(t.sidestep==null&&abs(dist)<(bike?7.6:3.45)&&abs(gap)<radius+.09){
   const side=same&&a.passingAt===frame-1?a.passingSide:gap>0?-1:1
   a.passingSide=side;a.passingAt=frame
   move=side*clamp(radius+gap*side,0,radius+.27)*smooth(bike?7.6:3.45,bike?1.86:.86,abs(dist))
  }
  // The station has two pedestrian circuits crossing each other.
  // Let both walkers share the sidestep before reaching a crossing.
  if(bike||onFoot)for(const other of people){
   if(!bike&&!other.a.campus)continue
   if(t===other||abs(x-other.x)>11||abs(z-other.z)>11||abs(y-other.y)>.84)continue
   const A=other.x-x,B=other.z-z,du=cos(other.yaw)*other.speed-u*t.speed,dv=sin(other.yaw)*other.speed-v*t.speed
   const ahead=clamp(-(A*du+B*dv)/max(.01,du*du+dv*dv),0,1.06)
   const along=(A+du*ahead)*u+(B+dv*ahead)*v
   const across=(B+dv*ahead)*u-(A+du*ahead)*v
   const opposite=cos(other.yaw-yaw)<-.49
   const space=bike?(opposite?.715:1.024):.725
   if(abs(across)>space||abs(along)>1.87)continue
   const adjust=(opposite&&across<.269?1:across>0?-1:1)*
    (space-abs(across))*smooth(1.06,.19,ahead)*smooth(1.87,.633,abs(along))*(bike?1:.61)
   if(abs(adjust)>abs(move))move=adjust
  }
  const old=same?a.shift||0:0
  if(same){
   const budget=now*(bike?1.925:1.071)
   move=old+clamp(move-old,-budget,budget)
  }
  a.shift=0
  if(abs(move)<.001){a.deflect=0;continue}
  for(let n=0;n<4;n++,move*=.62){
   const X=x-v*move,Z=z+u*move
   const Y=nav.height(X,Z)
   if(abs(Y-y)>.222||nav.occupied(X,Z,bike?.392:.306))continue
   t.x=X;t.y=Y+(bike?.005:0);t.z=Z
   a.shift=move
   if(bike&&same&&now>.001){
    const lean=clamp(atan2(move-old,now*t.speed),-.28,.28)
    t.yaw+=mix(a.deflect||0,lean,min(1,now*9))
   }
   break
  }
  a.deflect=t.yaw-yaw
 }
}
