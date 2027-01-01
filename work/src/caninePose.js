// @ts-check
/** @import {Point,Vector} from '../types/geometry.js' */
/** @import {Footing,LimbPoint,DogIndex} from '../types/pose.js' */
// Distance drives footfall phase. The planted paw travels backwards
// through rig space at the speed of the root, including on a slow approach.
import {rigs} from './canineRig.js'
import {pi,TAU,cos,sin,floor,hypot,atan2,min,max,clamp,mix,smooth} from './palette.js'
import {put,transform} from './pose.js'

/** @param {number} cycle @param {number} length @param {number} run @param {number} size @returns {LimbPoint} */
export function padOffset(cycle,length,run,size){
 const p=cycle-floor(cycle),contact=.562
 const t=clamp((p-contact)/(1-contact))
 const x=length*(contact*.5-p+t*t*(3-2*t))
 return [x*run,.061*size*max(0,sin(t*pi))**1.56*run]
}
/** @param {Vector} A @param {Vector} B @param {number} a @param {number} b @param {number} side @returns {Point} */
function elbow(A,B,a,b,side){
 const x=B[0]-A[0],y=B[1]-A[1],d=hypot(x,y)
 const reach=clamp(d,.0001,a+b)
 const u=(a*a-b*b+reach*reach)/(2*reach)
 const v=side*Math.sqrt(max(0,a*a-u*u))
 return [A[0]+(u*x-v*y)/reach,A[1]+(u*y+v*x)/reach,A[2]]
}
/** @param {LimbPoint|Vector} a @param {LimbPoint|Vector} b */
const length=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])
// At the limits of reach the upper and lower leg align. A tiny amount
// of axial stretch keeps the paw on the surface without snapping the knee.
/**
 * @param {Float32Array} a @param {number} j @param {LimbPoint} A @param {LimbPoint} B @param {Vector} P
 * @param {Vector} Q
 */
function segment(a,j,A,B,P,Q){
 const r=atan2(Q[1]-P[1],Q[0]-P[0])-atan2(B[1]-A[1],B[0]-A[0])
 const d=length(P,Q)/length(A,B)
 const c=cos(r)*d,s=sin(r)*d,k=j*12
 a[k]=c;a[k+1]=-s;a[k+2]=0;a[k+3]=P[0]-A[0]*c+A[1]*s
 a[k+4]=s;a[k+5]=c;a[k+6]=0;a[k+7]=P[1]-A[0]*s-A[1]*c
 a[k+8]=0;a[k+9]=0;a[k+10]=1;a[k+11]=0
}
/**
 * @param {Float32Array} a @param {DogIndex} index @param {number} time @param {number} dist @param {number} run
 * @param {number} phase @param {Footing} [ground] @param {number} [sniff] @returns {Point}
 */
export function dogPose(a,index,time,dist,run,phase,ground=()=>0,sniff=0){
 const g=rigs[index],{H,h,S,y,z,rest,crown,tail,mid,size:s}=g
 const stride=[.741,.723,.66,.416][index],u=dist/stride+phase,t=u*TAU
 const rhythm=(.5+.5*cos(2*t))*.012*run*s
 const bob=sin(2.633*time+phase)*.0032*s
 const tilt=.011*run*sin(t*2)-.119*sniff
 const lift=-(rhythm+.01*run+.045*sniff)*s+bob
 put(a,0,[S,y,0],S,y+lift,0,tilt,.025*run*sin(t),.032*run*cos(t))
 put(a,12,[H,h,0],H,h+bob-.008*run-rhythm*.739,0,-tilt*.54,-.046*run*sin(t),-.057*run*cos(t))
 const neck=transform(a,0,rest)
 const turn=(.168*sin(time*.817+phase)+.084*sin(time*1.714+phase))*(1-.68*run)
 const nod=.048*run*sin(2*t+.543)+.047*cos(time*1.521+phase)
 const bow=sniff*[1.748,1.824,1.831,1.017][index]
 put(a,24,rest,...neck,nod*.582-bow,turn*.231)
 const skull=transform(a,2,crown)
 put(a,36,crown,...skull,nod-sniff*(g.low?.836:1.313),turn,.037*sin(time*2.281+phase))
 let k=4
 for(let rear=0;rear<2;rear++)for(let j=0;j<2;j++){
  const p=rear?g.back:g.front,d=j?1:-1
  const [x0,y0]=p[0],P=transform(a,rear,[x0,y0,d*z])
  const [dx,dy]=padOffset(u+.5*j+(rear?.267:0),stride,run,s)
  const [X,Y]=rear?g.back[3]:g.front[2],x=X+dx+(1-run)*d*(rear?-.028:.033)*s
  const b=ground(x+.022*s,d*z)
  /** @type {Point} */
  const paw=[x,Y+dy+b,d*z]
  let B=paw
  if(rear){
   // The hock folds forward just as the rear foot leaves the ground.
   const reach=length(g.back[2],g.back[3])
   const angle=atan2(p[2][0]-X,p[2][1]-Y)-2.549*dx-6.617*dy
   B=[x+reach*sin(angle),paw[1]+reach*cos(angle),d*z]
  }
  const A=elbow(P,B,length(p[0],p[1]),length(p[1],p[2]),rear?1:-1)
  segment(a,k,p[0],p[1],P,A)
  segment(a,k+1,p[1],p[2],A,B)
  if(rear)segment(a,k+2,g.back[2],g.back[3],B,paw)
  const bend=dy>.001?.287*sin((u+.5*j+(rear?.267:0))*TAU)*dy/(.061*s):0
  put(a,(k+2+rear)*12,[X,Y,d*z],...paw,bend)
  k+=3+rear
 }
 const wag=sin(time*6.321+phase)*(.321+.205*sniff)+.14*sin(3.659*time+phase)
 const Q=transform(a,1,tail)
 put(a,216,tail,...Q,.228+.247*sniff+.073*sin(3*time+phase),wag)
 const J=transform(a,18,mid)
 put(a,228,mid,...J,.093+.153*cos(time*4.221+phase),wag+.354*sin(time*6.321+phase-.642))
 return transform(a,2,g.clip)
}
// A flexible lead joins the curled fingers to the collar. Blend out
// the slack as the dog moves ahead and cap the sag above the pavement.
/** @param {Float32Array} a @param {Vector} hand @param {Vector} clip @param {number} height */
export function leadPose(a,hand,clip,height){
 const x=clip[0]-hand[0],y=clip[1]-hand[1],z=clip[2]-hand[2],r=hypot(x,z)
 const span=hypot(r,y)
 const slack=min(.324,.5*min(hand[1],clip[1])-height*.5-.018,.421*Math.sqrt(max(0,1.752-span*span)))
 const yaw=atan2(z,x)
 for(let i=0;i<20;i++){
  const t=i/19,k=4*t*(1-t)
  const u=y-4*slack*(1-t*2)
  put(a,12*i,[0,0,0],hand[0]+x*t,hand[1]+y*t-slack*k,hand[2]+z*t,atan2(u,r),yaw)
 }
}
