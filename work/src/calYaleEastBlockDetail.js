// Shared millwork, curbside carts and low slatted fencing between
// College and Cambridge. The drive risers themselves live in the survey.
import {M,rng,tint} from './palette.js'
import {span} from './willowApproachCraft.js'
import {ash} from './calAshPlan.js'
import {specs,paint} from './motors.js'
const steel=0x898b82,graphite=0x393a3a
export function vehicles(...list){
 const f=ash(null),cars=list.map(([x,z,a,k,c,h=.003])=>[f.sub(x,z,a),k,paint[c],h])
 return {
  add(w){for(const [q,k,c,h]of cars)w.lotCars.push([q.x,q.z,q.a,k,c,h])},
  block(g){for(const [q,k]of cars)g.rect(q,0,0,specs[k][0]-.14,specs[k][1]-.076,.092)}
 }
}
export function fence(f,l,g,x,z,X,Z,h=1.087,c=0x373b3e,b=.148,gap=.035){
 const a=span(f,x,z,X,Z),w=a.len
 if(g)return g.rect(a,0,0,w,.079,.034)
 if(!l)a.box(0,b+h/2,0,w,h,.069,c,M.PLANK)
 else{
  const rows=Math.max(4,Math.round(h/.146)),d=h/rows
  for(let j=0;j<rows;j++)
   a.box(0,b+d*(.5+j),0,w,d-gap,.044,tint(c,1.026-((j*29)%7)*.023),M.PLANK)
 }
 const n=Math.ceil(w/1.633)
 for(let j=0;j<=n;j++)a.box((w-.076)*(j/n-.5),b+h*.5-.013,-.038,.07,h+.028,.086,c,M.PLANK,31)
}
export function cart(f,l,g,x,z,c,a=0,y=.008,small=false){
 const q=f.sub(x,z,a,y),w=small?.434:.565,d=small?.534:.635,h=small?.878:1.034
 if(g)return g.rect(q,0,0,w,d,.055)
 q.box(0,h*.519,0,w-.083,h*.936,d-.079,c,M.MATTE,15)
 q.box(0,h*.816,0,w-.019,h*.269,d-.03,tint(c,1.082),M.MATTE,47)
 q.box(0,h,0,w+.041,.087,d+.056,tint(c,.818),M.MATTE,31)
 if(!l)return
 q.pipe([-w*.491,h-.069,-d*.55],[w*.49,h-.069,-d*.55],.028,c,M.MATTE,.028,6)
 for(let s of [-1,1]){
  const t=s*w*.427
  q.pipe([t-s*.025,.102,-d*.397],[t+s*.041,.102,-d*.397],.102,0x262626,M.MATTE,.102,9)
  q.pipe([t+s*.034,.102,-d*.397],[t+s*.054,.102,-d*.397],.022,steel,M.METAL,.022,6)
  q.box(s*w*.259,h+.047,0,.027,.022,d-.074,c,M.MATTE,31)
 }
 if(l===2){
  for(let j=-2;j<=2;j++)q.box(j*w*.151,.831*h,d*.48,.026,h*.192,.033,tint(c,1.192),M.MATTE,31)
  q.front(-.028,.637*h,d*.458,.119,.037,0xcdcbbd,M.MATTE)
  q.box(0,h-.012,d*.551,.214,.031,.023,c,M.MATTE)
 }
}
export function pavers(f,l,x,z,w,d,a=0,y=.143){
 const q=f.sub(x,z,a)
 if(!l)return q.flat(0,y,0,w,d,0xa26143,M.BRICK)
 const R=rng(2103),n=Math.ceil(d/.124)
 for(let i=0;i<n;i++)q.flat(0,y,(i+.5-n/2)*d/n,w,d/n-.005,tint(0xb56f53,R.b(.85,1.134)),M.BRICK)
}
export function meter(q,l,x,y,z){
 q.box(x,y,z,.418,.646,.171,0x939589,M.METAL)
 if(!l)return
 q.box(x,y+.09,z+.092,.367,.354,.053,0xacb1a5,M.METAL)
 q.disk(x,y+.106,z+.132,.106,.106,0x303439,M.MATTE,9)
 q.disk(x,y+.106,z+.137,.074,.074,0x899c9b,M.WINDOW,9)
 q.box(x-.079,y-.182,z+.101,.116,.042,.024,graphite,M.METAL)
}
