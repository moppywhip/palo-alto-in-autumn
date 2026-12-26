// Rig space is in metres. +x points forward, y up, z to the wearer's right.
// Each bone is three affine rows, shared by the color and depth passes.
import {pi,TAU,sin,cos,hypot,abs,floor,atan2,clamp,mix,smooth,min,max} from './palette.js'
export const Bones=20,Stride=Bones*12,Capacity=512
export const walk=0,talk=1,phone=2,seated=3,riding=4,coffee=5,looking=6,browsing=7
const leg=[0,.916,0],head=[.016,1.496,0]
const fract=x=>x-floor(x)
function put(a,k,p,x,y,z,r,w=0,b=0){
 // Pitch, roll and yaw. Rotate the mesh about its rest joint and
 // translate so that joint reaches the solved position.
 const c=cos(r),s=sin(r),C=cos(w),S=sin(w),u=cos(b),v=sin(b)
 const l=C*c-S*v*s,h=-C*s-S*v*c,g=-S*u
 const d=u*s,e=u*c,f=-v
 const i=S*c+C*v*s,j=-S*s+C*v*c,m=C*u
 a[k]=l;a[k+1]=h;a[k+2]=g;a[k+3]=x-(p[0]*l+p[1]*h+p[2]*g)
 a[k+4]=d;a[k+5]=e;a[k+6]=f;a[k+7]=y-(p[0]*d+p[1]*e+p[2]*f)
 a[k+8]=i;a[k+9]=j;a[k+10]=m;a[k+11]=z-(p[0]*i+p[1]*j+p[2]*m)
}
function point(a,k,x,y,z){
 return [a[k]*x+a[k+1]*y+a[k+2]*z+a[k+3],a[k+4]*x+a[k+5]*y+a[k+6]*z+a[k+7],a[k+8]*x+a[k+9]*y+a[k+10]*z+a[k+11]]
}
export function transform(a,row,p){return point(a,row*12,...p)}
// Single support covers just over half a cycle per foot. During that time
// the ankle travels backwards by exactly the distance advanced by the root.
function stepAt(phase,length){
 const p=fract(phase)
 let x=length*(.254-p),y=.085,r=0
 if(p<.09)r=.155*(1-smooth(0,.09,p))
 if(p>.416)r=-.441*smooth(.416,.622,p)+.596*smooth(.626,.998,p)
 if(p>.552){
  const u=(p-.552)/.448
  x+=length*u*u*(3-2*u)
  y+=sin(u*pi)**2*(.079+.046*cos(u*pi))
 }
 y+=max(-.188*sin(r),.067*sin(r))-.078*(1-cos(r))
 return [x,y,r]
}
// Solve a two-link leg from the hip to the planted ankle, including during
// the crank rotation on a bicycle. The knee bends toward the direction of travel.
const thigh=.432,calf=.401
function limb(out,k,H,A,d,rot){
 let [x,y,z]=H,[u,v,w]=A
 let dx=u-x,dy=v-y,dz=w-z
 let l=clamp(hypot(dx,dy),abs(thigh-calf)+.003,thigh+calf-.0002)
 let a=atan2(dx,-dy)+Math.acos(clamp((thigh*thigh+l*l-calf*calf)/(2*l*thigh),-1,1))
 let px=x+thigh*sin(a),py=y-thigh*cos(a)
 let low=atan2(u-px,py-v)
 let tz=.089*d
 put(out,k,[0,.916,tz],x,y,z,a,0,-dz*.99)
 put(out,k+12,[0,.484,tz],px,py,(z+w)*.5,low,0,-dz*1.28)
 put(out,k+24,[0,.083,tz],u,v,w,rot,d*.037)
}
export function pose(out,start,action,time,cycle,amplitude,within,id,phase,pace,length,wide=1){
 let t=cycle*TAU,run=action===walk?amplitude:0,bike=action===riding,sit=action===seated
 let s=sin(time*1.936+phase),q=cos(t),b=sin(t)
 let tilt=bike?-.491:sit?-.156-.083*s:action===phone?-.095:run*(-.077+.014*cos(t*2))-.015+.013*s
 let yaw=bike?.042*q:run*.119*q+.039*sin(phase+time*.707)*(1-run)
 let side=bike?.027*cos(t):.019*run*b+.01*s
 let hx=bike?-.169:sit?0:.009*run*sin(2*t)+.016*(1-run)*s
 let hy=bike?.992+.004*sin(t*2):sit?.553:.906-.051*run*q*q-.005*run+.0034*s
 let hz=bike?.019*q:run*.027*b+.022*(1-run)*sin(phase*.69+time*.921)
 let lean=bike?.019*q:-.037*run*b
 let turn=bike?.278:run?.195:.318
 let hturn=turn*sin(.778*time+phase)*cos(.357*time+phase)+(action===looking?.41*sin(.26*time+phase):0)
 let nod=action===phone?-.348:talk===action?.082*sin(time*3.364+phase):action===looking?.184:bike?-.112:-.021+.025*s+.015*sin(t*2)
 const tap=.5+.5*sin(time*1.146+phase)
 if(action===browsing){
  tilt=-.174-.103*tap;nod=-.368-.083*tap
  hturn*=.474
 }
 put(out,start,leg,hx,hy,hz,tilt,yaw,side)
 let neck=point(out,start,...head)
 put(out,start+12,head,...neck,nod,hturn+yaw*.57,side*.413)
 put(out,start+24,leg,hx,hy,hz,tilt*.548,-yaw*.47,lean)
 for(let j=0;j<2;j++){
  let d=j*2-1,k=start+(3+6*j)*12
  let az=.089*d,H=point(out,start+24,0,.916,az)
  let [x,y,r]=stepAt(cycle+.5*j,length)
  let idle=d*.113*sin(phase)
  x=mix(idle,x,run);y=mix(.083,y,run);r*=run
  let z=az+d*(.041-.061*run)
  if(sit){x=.427+d*.072*cos(phase);y=.085;z=az*1.477}
  if(bike){
   let a=t+j*pi
   const u=-.039+.165*cos(a),v=.308-.165*sin(a)
   r=-.103+.134*sin(a+.63)
   x=u-.081*cos(r)-.094*sin(r)
   y=v+.094*cos(r)-.081*sin(r)
   z=.139*d
   put(out,start+(18+j)*12,[0,0,0],u,v,z,0)
  }
  limb(out,k,H,[x,y,z],d,r)
  let arm=k+36
  let [X,Y,Z]=point(out,start,0,1.383,d*.194*wide)
  let sw=d*(.318*q+.077*b)*run
  let lift=action===talk?.5+.5*sin(2.264*time+1.193*d+phase):0
  let reach=d>0&&(action===phone||action===coffee)
  let upper=sw-.15+.064*s*d,lower=.227+sw*.877+.031*run+.102*sin(time*1.06+phase)*d
  if(action===browsing&&d>0){
   upper=.127+.365*tap
   lower=1.715-.642*tap+.073*sin(time*5.7)
  }
  if(sit){upper=.202+.095*d;lower=1.476+.281*sin(time*.92+phase+d)}
  if(reach){upper=action===phone?.17:-.192;lower=action===phone?2.122:1.541}
  if(action===talk){
   upper+=.412*lift*lift
   lower+=1.073*lift+.239*lift*lift
  }
  let spread=(.074+lift*.216)*-d
  let elbowX=X+.289*sin(upper),elbowY=Y-.289*cos(upper),elbowZ=Z-.289*sin(spread)
  let roll=d*(sit?.264:reach?.362:.039)
  if(action===browsing&&d>0)roll=.671-.186*tap
  let wristX=elbowX+.27*sin(lower),wristY=elbowY-.27*cos(lower),wristZ=elbowZ-.27*sin(roll)
  if(bike){
   wristX=.168;wristY=1.057;wristZ=d*.193
   let dx=wristX-X,dy=wristY-Y,L=clamp(hypot(dx,dy),.1,.557)
   upper=atan2(dx,-dy)-Math.acos(clamp((.289**2+L*L-.27**2)/(.578*L),-1,1))
   elbowX=X+.289*sin(upper);elbowY=Y-.289*cos(upper)
   lower=atan2(wristX-elbowX,elbowY-wristY)
  }
  put(out,arm,[0,1.402,d*.194*wide],X,Y,Z,upper,0,spread)
  put(out,arm+12,[0,1.113,d*.194*wide],elbowX,elbowY,elbowZ,lower,0,roll)
  put(out,arm+24,[0,.843,d*.194*wide],wristX,wristY,wristZ,bike?.84:reach?1.541:lower*.903,d*.073,roll)
 }
 if(bike){
  put(out,start+15*12,[0,0,0],0,0,0,0)
  for(let j=0;j<2;j++){
   let x=j?.552:-.552
   put(out,start+(16+j)*12,[x,.337,0],x,.337,0,-within/.337)
  }
 }
}
