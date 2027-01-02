// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Material} from '../types/geometry.js' */
import {M,tint} from './palette.js'

export const plaster=0xf2e3ce,trim=0xfff5df,iron=0x332f2a,zinc=0xaaa199
const recess=0x564435,glass=0x718581,bronze=0x504034

// Bryant, west side. The small segmental arches above the windows are
// individual hoods rising through the eave, not rounded window openings.
/** @param {Frame} f @param {Detail} l @param {number} w
 * @param {number} rise @param {number} depth @param {number} c
 * @param {Material} m */
function archCap(f,l,w,rise,depth,c,m){
 const n=l===2?16:8
 const y=(/** @type {number} */ v)=>rise*(1-v*v)
 for(let i=0;i<n;i++){
  const a=2*i/n-1,b=2*(i+1)/n-1,x=a*w/2,u=b*w/2
  const A=f.p(x,y(a),0),B=f.p(u,y(b),0)
  f.b.quad(f.p(x,-.032,0),f.p(u,-.032,0),B,A,c,m)
  if(!depth)continue
  f.b.quad(A,B,f.p(u,y(b),-depth),f.p(x,y(a),-depth),tint(c,.87),m)
 }
}

/** @param {Frame} q @param {Detail} l @param {number} w
 * @param {number} h @param {number} y @param {number} d */
export function hood(q,l,w,h,y,d){
 const head=q.sub(0,d,0,y)
 head.box(0,-.199,-(d+.183)/2,w-.144,.388,d+.183,plaster,M.STUCCO)
 archCap(head,l,w-.118,h,.903,trim,M.STUCCO)
 const profile=l===2?16:8
 for(let j=0;j<profile;j++){
  const a=j*2/profile-1,b=(j+1)*2/profile-1
  const a0=h*(1-a*a)+.072,a1=h*(1-b*b)+.072
  const A=head.p(a*w/2,a0,.058),B=head.p(b*w/2,a1,.058)
  head.b.quad(head.p(a*w/2,a0-.113,.058),head.p(b*w/2,a1-.113,.058),B,A,trim,M.STUCCO)
  head.b.quad(A,B,head.p(b*w/2,a1,-1.264),head.p(a*w/2,a0,-1.264),zinc,M.METAL)
 }
 if(l===2)for(const s of [-1,1])
  head.box(s*(w*.5-.116),-.369,-.064,.143,.188,.269,trim,M.STUCCO)
}

/** @param {Frame} q @param {Detail} l @param {number} w
 * @param {number} h @param {number} rise @param {number} [panes] */
export function light(q,l,w,h,rise,panes=1){
 const side=rise?.106:.076
 q.front(0,h/2,.018,w+side*2,h+side*2,trim,M.STUCCO)
 q.front(0,h/2,.036,w+.036,h+.044,recess,M.METAL)
 const p=(w-.076)/panes
 for(let i=0;i<panes;i++){
  const x=(i-(panes-1)/2)*p
  q.front(x,h/2,.062,p-.034,h-.069,glass,M.WINDOW)
  if(i&&l!==0)q.box(x-p/2,h/2,.071,.038,h,.038,iron,M.METAL)
 }
 if(rise){
  archCap(q.sub(0,.021,0,h),l,w+side*2,rise+.104,0,trim,M.STUCCO)
  archCap(q.sub(0,.039,0,h),l,w+.036,rise+.031,0,iron,M.METAL)
  archCap(q.sub(0,.064,0,h-.009),l,w-.102,rise-.011,0,glass,M.WINDOW)
  if(l===2)for(let i=1;i<panes;i++){
   const a=i*2/panes-1,t=(1-a*a)*rise
   q.box(a*(w-.076)/2,h+t/2,.081,.034,t+.025,.031,iron,M.METAL)
  }
 }
 if(!l)return
 for(const s of [-1,1]){
  q.box(s*(w/2-.019),h/2,.068,.051,h+.041,.097,iron,M.METAL)
  q.box(s*(w/2+.056),h/2,.063,.079,h+.057,.078,trim,M.STUCCO)
 }
 q.box(0,h,.075,w,.043,.064,bronze,M.METAL)
 q.box(0,-.048,.069,w+.237,.102,.206,tint(plaster,.897),M.LIMESTONE)
 if(l===2)q.box(0,-.014,.113,w+.251,.034,.198,trim,M.LIMESTONE)
}

/** @param {Frame} f @param {Detail} l @param {number} w @param {number} h */
export function grille(f,l,w,h){
 const n=Math.max(1,Math.round(w/.132)),k=Math.max(1,Math.round(w/1.35))
 f.box(0,h,0,w,.044,.061,iron,M.METAL)
 f.box(0,.084,0,w,.03,.038,iron,M.METAL)
 for(let i=0;i<=k;i++)f.box(w*(i/k-.5),h/2,0,.042,h,.039,iron,M.METAL)
 if(!l)return
 if(l===2)f.box(0,h-.105,0,w,.018,.025,bronze,M.METAL)
 for(let i=1;i<n;i++){
  const x=w*(i/n-.5)
  if(Math.abs(i*k/n-Math.round(i*k/n))*w/k<.033)continue
  f.box(x,(h+.08)/2,0,.018,h-.08,.021,iron,M.METAL,15)
  if(l===2&&i%2)f.box(x,h-.184,0,.035,.048,.037,bronze,M.METAL)
 }
}

/** @param {Frame} f @param {Detail} l @param {number} x @param {number} z */
export function oakDoor(f,l,x,z){
 const q=f.sub(x,z,0,.141)
 q.front(0,1.235,.027,2.917,2.49,recess,M.METAL)
 archCap(q.sub(0,.029,0,2.479),l,2.917,.258,0,recess,M.METAL)
 const count=l?18:1
 for(let i=0;i<count;i++){
  const a=i/count*2-1,b=(i+1)/count*2-1
  const x=a*1.416+.004,X=b*1.416-.004
  const c=tint(0x8e5d40,1+.046*Math.sin(i*21.57))
  q.b.quad(q.p(x,.013,.045),q.p(X,.013,.045),
   q.p(X,2.422+.26*(1-b*b),.045),q.p(x,2.422+.26*(1-a*a),.045),c,M.PLANK)
 }
 if(!l)return
 q.box(0,.041,.061,2.854,.056,.041,iron,M.METAL)
 for(const [w,y,h,z] of [[2.93,2.541,.259,.106],[3.273,2.67,.314,.245],[3.673,2.862,.358,.374]]){
  for(const s of [-1,1])q.box(s*(w/2+.036),y/2,z-.055,.094,y+.038,.174,trim,M.STUCCO)
  for(let i=0;i<16;i++){
   const a=i/8-1,b=(i+1)/8-1
   q.beam([a*w/2,y+h*(1-a*a),z],[b*w/2,y+h*(1-b*b),z],.086,.156,trim,M.STUCCO)
  }
 }
 if(l===2){
  q.box(-1.584,1.262,.215,.074,.115,.037,iron,M.METAL)
  q.pipe([-.092,.146,.063],[.092,.146,.063],.011,iron,M.METAL)
 }
}
