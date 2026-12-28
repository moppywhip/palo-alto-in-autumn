import {M,pi,TAU,sin,cos,tint,blend,mix,sqrt,abs} from './palette.js'
import {surface,herb,gloss,toast} from './tableware.js'
// A folded blade, measured along the stem from the pick point. Several
// pairs of lobes make the cut of rocket distinct from a cilantro leaflet.
export function rocket(f,L,W,rise,sag,c,l,cut=3){
 const [Y,X]=l===2?[13+2*cut,4]:[7+cut,2]
 const bend=6*cos(f.x+f.a)
 const pos=(u,v)=>{
  const w=2*u-1,t=.016+.976*v
  const lobes=cut?.824+.255*cos((v-.087)*TAU*cut)+.114*sin(v*TAU*cut*2):1
  const left=W*lobes*(cut===1?t+.18:1)*Math.pow(sin(t*pi),cut<2?.637:.464)
  let z=left*w
  return [L*t+z*.23*sin(t*6.4),rise*t+sag*sin(t*pi)+z*(.37*cos(f.z+t*6.1)+.39*w)-abs(z)*.19,
     z+bend*sin(v*pi),tint(c,1-.068*w+.068*sin(v*19)),.83+.19*t]
 }
 surface(f,X,Y,pos,herb,false,true)
 if(l===2)for(let k=0;k<7;k++){
  const [x,y,z]=pos(.5,k/7),[a,b,d]=pos(.5,(k+1)/7)
  f.pipe([x,y+.31,z],[a,b+.27,d],.713-k*.065,blend(c,0xd7e679,.43),herb,.659-k*.062,4,false)
 }
}
export function drape(f,L,w,depth,fall,c,l,m=gloss){
 surface(f,l?5:2,l?15:7,(u,v)=>{
  const h=sin(v*pi),r=w*(u-.5),t=v*L
  return [t,depth*h+fall*v+1.53*sin(15*v)+.81*sin(8*u),r+3*sin(v*9)+5*h,tint(c,.885+.115*v)]
 },m,false,true)
}
export function crag(f,x,y,z,rx,ry,rz,c,l,m=toast,fracture=.16){
 const k=sin(.079*x+.3*z)
 surface(f,[5,7,10][l],[4,5,7][l],(u,v)=>{
  const a=TAU*u,t=mix(.011,pi-.011,v),d=sin(t)
  const w=1+fracture*(cos(3*a+k)+.613*sin(7*a+t*5)+.535*sin(5*t-k))
  return [x+rx*cos(a)*d*w,y-ry*cos(t)*(1+fracture*.834*cos(5*a+k)*d),z+rz*sin(a)*d*w,
   tint(c,1+fracture*cos(5*a+2*t)),.723+.32*v]
 },m)
}
export function seed(f,x,y,z,a,c,m=toast,length=3.65,width=1.13){
 const g=f.sub(x,z,a,y)
 g.ball(0,0,0,.5*length,c,m,.659,width,6)
}
