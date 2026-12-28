// The tall shop lights fit the arches on both faces of Plaza Ramona.
// Carry the curved soffit right to the glass and cap each opening from
// the room as well, so the upstairs offices aren't visible from inside.
import {M,pi,sin,cos,tint} from './palette.js'
import {glass} from './display.js'
import {swingPair} from './doors.js'
import {sign} from './atlas.js'
import {iron,silver,paper} from './millwork.js'

export const porcelain=0xf2efe4
export function head(q,l,w,spring,rise,c,thick=.061,inside=porcelain,top=4.322){
 const n=l===2?21:l?13:7
 const p=(i,z,r=0)=>q.p((r-w/2)*cos(pi*i/n),spring+(rise-r)*sin(pi*i/n),z)
 for(let i=0;i<n;i++){
  const x=(u,z)=>q.p(-w*.5*cos(pi*u/n),top,z)
  const a=(u,z)=>q.p(-w*.5*cos(pi*u/n),spring,z)
  q.b.quad(p(i,-.015),p(i+1,-.015),x(i+1,-.015),x(i,-.015),inside,M.STUCCO,null,null,.759)
  const uv=[i/n,0,(i+1)/n,1]
  q.b.quad(a(i,0),a(i+1,0),p(i+1,0),p(i,0),0x530000,78,[-q.v,0,q.u],uv)
  if(l)for(let d of [-.054,.055]){
   q.b.quad(p(i,d,thick),p(i+1,d,thick),p(i+1,d,-.018),p(i,d,-.018),c,M.METAL)
  }
  if(l)q.b.quad(p(i,.055,thick),p(i,-.054,thick),p(i+1,-.054,thick),p(i+1,.055,thick),tint(c,.79),M.METAL)
 }
}
export function stile(f,l,x,y,t,w,c=porcelain,m=M.METAL){
 f.box(x,(y+t)/2,0,w,t-y,.112,c,m)
 if(l>1){
  f.front(x,(t+y)/2,.058,w*.619,t-y,tint(c,1.082),m)
  f.box(x-w*.387,(t+y)/2,-.057,.013,t-y,.029,tint(c,.871),m)
 }
}
export function sashDoor(q,l,s,w,h,y,m=porcelain,bar=2.36,address=true){
 const r=s.opening/2
 swingPair(q,l,null,s.opening,bar,m,silver)
 glass(q,0,2*r,bar+.038,h,0,.268)
 for(let k of [-1,1]){
  const x=k*(r+w/2)*.5
  glass(q,x,w/2-r,y,h,0,.342)
  q.box(x,bar,.001,w/2-r+.049,.079,.116,m,M.METAL)
  stile(q,l,k*r,bar,h+(w>4?.823:.79),.078,m)
  stile(q,l,k*(w/2-.019),y,h,.078,m)
 }
 if(address&&l){
  sign(q,0,bar+.26,.015,.447,.132,'250',paper,'Sans',650,8)
  sign(q,0,bar+.134,.015,.497,.068,'SUITE '+s.suite,paper,'Narrow',550,5)
 }
 q.flat(0,.005,-.674,r*2+.044,1.104,0x554b3f,M.FABRIC)
}
export function wall(f,h,w,c,m=M.STUCCO){
 f.front(0,h/2,0,w,h,c,m,null,[.731,.664,.94,.89])
 f.box(0,.059,.009,w-.009,.118,.034,tint(c,.691),M.PLANK)
}
export function ceiling(f,l,w,d,h,floor,c,m=M.MAPLE){
 f.flat(0,0,0,w,d,floor,m,[0,100,w,d+100])
 f.box(0,h+.059,0,w,.118,d,c,M.MATTE,32)
}
export function can(f,x,d,h,l,r=.069){
 if(l>1)f.pole(x,-d,h-.013,.021,r+.024,iron,M.METAL,r+.023,11)
 f.pole(x,-d,h-.023,.018,r,0xffe5b5,M.GLOW,r,l===2?10:7)
}
export function body(f,x,d,y,w,D,h,c,l,top=porcelain){
 const q=f.sub(x,-d,0,y)
 q.box(0,h/2,0,w,h-.137,D,c,M.PLANK,15)
 q.box(0,.036,0,w-.147,.081,D-.093,tint(c,.527),M.METAL,15)
 q.box(0,h-.038,0,w+.057,.082,D+.049,top,M.TRAVERTINE)
 if(l){
  q.box(0,h-.081,0,w+.009,.018,D+.012,tint(c,.719),M.PLANK,15)
  q.front(0,.12,D/2+.002,w-.037,.004,tint(c,.831),M.METAL)
 }
}
export function awningTile(f,w,h,l,c=0x37766e){
 f.box(0,h*.494,0,w,h,.203,c,M.METAL)
 f.box(0,h+.003,.027,w+.009,.036,.237,porcelain,M.STONE)
 if(l>1){
  let n=Math.round(w/.129)
  for(let i=0;i<n;i++)f.front((i/n-.5)*w,h/2,.103,.006,h,0xdad8ba)
  for(let j=.131;j<h;j+=.131)f.front(0,j,.104,w,.006,0xdad8ba)
 }
}
