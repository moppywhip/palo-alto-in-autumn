import {pi,round,max,min,abs,tint,rng,blend,M} from './palette.js'

// Taper the courses on hip ends. A small shaded underside along the eave,
// irregular rolled covers and darker ridges keep the roofs legible from
// beneath. slope always starts at the low edge and recedes into local -Z.
export function missionSlope(a,l,w,y,d,h,left=0,right=0,salmon=0xc67c58,oxblood=0x783a2e){
 const half=w/2,n=round(w/.204),R=rng(a.x-a.z+w)
 let count=l?max(2,round(d/.422)):1
 const point=(t,s)=>a.p(s<0?-half+left*t:half-right*t,y+h*t,-d*t)
 for(let j=0;j<count;j++){
  let t=j/count,u=(j+1)/count,c=blend(salmon,oxblood,(u+t)*.5)
  a.b.quad(point(t,-1),point(t,1),point(u,1),point(u,-1),tint(c,R.b(.91,1.04)),M.TILE)
 }
 a.box(0,y-.068,-.094,w,.123,.242,0x54382b,M.PLANK)
 if(l)for(let j=0;j<n;j++){
  let x=w*((j+.5)/n-.5)
  let t=min(1,left?(half+x)/left:2,right?(half-x)/right:2)
  // Trapezoidal cap profile. The lower rolled end is modeled individually
  // at eye level. A single shaded edge continues up to the hip.
  let c=tint(salmon,R.b(.86,1.14)),r=.062
  let p=(s,u)=>a.p(x+s*r,y+.076*(1-abs(s))+h*u,-d*u)
  for(let s of [-1,1]){
   let i=min(s,0),k=max(s,0)
   a.b.quad(p(i,0),p(k,0),p(k,t),p(i,t),blend(c,oxblood,.343*t),M.TILE)
  }
  if(l===2&&d<5){
   let u=min(t,.351/d)
   a.pipe([x,y,.062],[x,y+h*u,-d*u],.063,c,M.STUCCO,.068,6,false)
   a.disk(x,y,.047,.053,.054,0x573023,M.STUCCO,7)
  }
 }
 for(let [s,i] of [[-1,left],[1,right]])if(i>0){
  a.pipe([s*half,y+.039,0],[s*(half-i),y+h+.049,-d],.106,0x9e4c31,M.STUCCO,.111,8)
 }
}
export function missionHip(f,l,w,d,y,h,a=min(w,d)*.483,b=a){
 for(let s of [-1,1]){
  missionSlope(f.sub(0,s*d/2,s<0?pi:0),l,w,y,b,h,a,a)
  missionSlope(f.sub(s*w/2,0,-s*pi/2),l,d,y,a,h,b,b)
 }
 f.box(0,y-.138,0,w-.084,.174,d-.084,0x825037,M.PLANK,47)
 f.flat(0,y+h-.008,0,w-2*a+.115,d-2*b+.115,0x80513f,M.ROOF)
 f.box(0,y+h-.314,0,w-2*a+.06,.529,d-2*b+.06,0xa45f46,M.PLANK)
}
