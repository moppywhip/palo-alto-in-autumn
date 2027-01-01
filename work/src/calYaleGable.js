// Shared timber rake detail for the cottages on the west side of Yale.
import {M} from './palette.js'
import {facet} from './willowApproachCraft.js'

const chalk=0xe5dfd0,cream=0xf5eee1,dove=0xcccbbe,lichen=0x67604f

export function verge(q,w,h,d,l,c=chalk,edge=cream,bead=dove){
 const y=h-w*d
 q.b.tri(q.p(-w,y,.016),q.p(w,y,.016),q.p(0,h,.016),c,M.CLAP,[-q.v,0,q.u])
 // Both halves of the bargeboard meet on a true vertical mitre.
 const rake=(X,z,a,b,color)=>{
  for(const [L,R] of [[-X,0],[0,X]]){
   const p=(x,t,k=0)=>q.p(x,h-d*Math.abs(x)-t,z+k)
   q.b.quad(p(L,b),p(R,b),p(R,a),p(L,a),color,M.PLANK)
   q.b.quad(p(L,b,-.106),p(R,b,-.106),p(R,b),p(L,b),color,M.PLANK)
  }
 }
 rake(w+.356,.343,0,.167,edge)
 if(l){
  rake(w,.22,.167,.262,bead)
  for(let s of [-1,1])q.box(s*w*.659,y+(h-y)*.327-.322,.168,.095,.105,.421,edge,M.PLANK,29)
 }
}
// Ridge runs in local z. Extend the plane to the rake at either end.
export function pitched(q,w,h,d,start,end,color=lichen,edge=cream){
 for(const s of [-1,1]){
  const x=s*(w+.391)
  facet(q,[0,start,x,start,x,end,0,end],u=>h-s*u*d,color,M.ROOF,.104,dove)
  q.box(x,h-(w+.391)*d-.071,(start+end)/2,.098,.164,end-start+.018,edge,M.PLANK,31)
 }
}
