// Stone joints, folded steel balconies and the lantern over 200 Hamilton.
// Work in metres from the outside face of each pier.
import {M,pi,TAU,cos,sin,tint,rng} from './palette.js'
import {glass} from './display.js'
import {reveal} from './millwork.js'

export const gray=0xafaaa3,buff=0xdec4aa,pale=0xe5d4bd,plinth=0xa39583
export const zinc=0x8a8f8c,satin=0xa9aba5,dark=0x434647,join=0x716a60
export const h=pi*.5,pair=[-1,1]
const mid=(a,b)=>(a+b)*.5
// The street wall is veneered in large stone panels. Its continuous
// joints run through the intermediate piers and stop at the corner.
export function blocks(q,l,a,b,y,t,c,rows=[],n=1,z=0){
 if(b-a<=.007||t-y<=.007)return
 const w=b-a,x=mid(a,b),H=t-y
 q.front(x,y+H/2,z,w,H,c,M.LIMESTONE,null,[.864,.864,1,1])
 if(!l)return
 const seam=tint(c,.527)
 for(let Y of rows)if(Y>y&&Y<t)q.front(x,Y,z+.007,w,.018,seam)
 for(let i=1;i<n;i++)q.front(a+w*i/n,mid(y,t),z+.006,.0146,H,seam)
}
export function wallLight(q,l,x=0,y=2.892,z=0){
 q.box(x,y,z+.103,.211,.321,.224,0x574838,M.METAL,61)
 if(!l)return
 for(let s of pair){
  q.box(x,y+s*.171,z+.124,.244,.033,.264,0x746049,M.METAL)
  q.box(x,y+s*.188,z+.131,.179,.006,.159,0xffdea3,M.GLOW,49)
 }
 if(l>1)q.front(x-.059,y,z+.217,.013,.279,0x877763,M.METAL)
}
// The glass awnings float above two dark steel straps. The projecting
// edges are blue-green. Four clamp tabs are visible on each side.
export function greenGlass(q,l,w,y=3.849,D=1.207){
 const p=q.sub(0,0,0,y),W=w+.283
 if(!l)return p.box(0,-.077,.434,W,.096,D+.313,0x7f958e,M.METAL,61)
 const corner=(x,z,v=0)=>p.p(x,v-.111*(z+.278),z)
 const a=-.276,z=D-.283
 p.b.quad(corner(-W/2,z),corner(W/2,z),corner(W/2,a),corner(-W/2,a),0x84a6a2,M.GLASS)
 p.box(0,-.138,z,W,.052,.041,0x496864,M.METAL)
 p.box(0,-.012,a,W-.163,.069,.081,0x495451,M.METAL)
 for(let s of pair){
  const u=s*(w*.5-.184)
  p.box(u,-.358,.032,.119,.756,.136,dark,M.METAL)
  p.beam([u,-.702,.047],[u,-.156,z-.188],.072,.072,dark,M.METAL)
  p.beam([u,-.034,a-.162],[u,-.161,z],.074,.06,dark,M.METAL)
  p.beam([s*W*.5,.011,a],[s*W*.5,-.122,z],.033,.029,0x567978,M.METAL)
  if(l===2)for(let Z of [-.154,.224,.549,z-.093]){
   p.box(u,-.111*(Z+.261)+.022,Z,.108,.034,.061,satin,M.METAL)
  }
 }
}
// The upper balconies are shallow in the center. Two rail panels
// meet on the peak of the outward-pointing V.
export function vee(q,l,w,y,d=.469,H=1.047,start=-.206,col=satin){
 const f=q.sub(0,start,0,y)
 if(!l){
  for(let s of pair){
   const p=x=>f.p(x*w*s/2,0,d*(1-x))
   f.b.quad(p(0),p(1),f.p(w*s/2,H,0),f.p(0,H,d),col,M.FENCE)
  }
  f.box(0,H,d*.56,w,.066,d*.899,col,M.METAL,49)
  return
 }
 const edge=0.029
 for(let s of pair){
  const A=[s*w/2,0,edge],B=[0,0,d]
  f.beam(A,B,.126,.118,col,M.METAL)
  f.beam([A[0],H,edge],[0,H,d],.059,.071,col,M.METAL)
  f.box(s*(w/2-.021),H*.5,edge,.055,H,.064,col,M.METAL)
  if(l){
   f.beam([A[0],.146,edge],[0,.146,d],.046,.044,tint(col,.892),M.METAL)
   f.beam([A[0],H-.147,edge],[0,H-.147,d],.042,.043,col,M.METAL)
   const n=Math.round(w*(l===1?1.74:3.681))
   for(let i=1;i<n;i++){
    const u=i/n,x=A[0]*u,Z=edge*u+d*(1-u)
    f.box(x,H*.496,Z,.024,H-.163,.028,col,M.METAL,15)
   }
  }
 }
 f.box(0,H*.507,d,.066,H+.028,.094,col,M.METAL)
 f.b.tri(f.p(-w/2,.015,edge),f.p(0,.015,d),f.p(w/2,.015,edge),tint(col,.778),M.METAL)
 f.b.tri(f.p(-w/2,-.045,edge),f.p(w/2,-.045,edge),f.p(0,-.045,d),tint(col,.651),M.METAL)
 f.box(0,-.017,edge-.139,w,.074,.307,tint(col,.744),M.METAL)
}
function lantern(q,l,j){
 const w=3.907,H=2.325
 // The faces hang between steel uprights in open air, underneath
 // gridded skylights. The numeral-free dials have dark hands.
 const v=q.sub(0,-.112,0,14.116)
 if(l)for(let s of pair){
  v.box(s*.779,0,-.274,.053,H,.058,dark,M.METAL)
  v.box(0,s*.424,-.277,w,.039,.078,0x69706f,M.METAL)
 }
 v.disk(0,0,-.115,.856,.856,0xe3e5d8,M.MATTE,l?28:14)
 v.ring(0,0,-.099,.851,.851,.035,dark,M.METAL,l?30:14,0,TAU)
 if(l){
  v.ring(0,0,-.091,.811,.811,.012,satin,M.METAL,32,0,TAU)
  v.box(0,0,-.081,.008,1.651,.011,0xaeada3,M.METAL)
  if(l===2)for(let n=0;n<12;n++){
   const a=TAU*n/12
   v.beam([.759*cos(a),.759*sin(a),-.087],[.806*cos(a),.806*sin(a),-.087],.012,.019,dark,M.METAL)
  }
 }
 for(let [x,y,k]of [[-.644,.136,.043],[.381,-.157,.048]])v.beam([-x*.104,-y*.104,-.049],[x,y,-.049],k,.033,0x242729,M.METAL)
 v.disk(0,0,-.022,.048,.048,dark,M.METAL,9)
 // A second dial surface and the steel case read through the
 // return openings when seen obliquely from the other street.
 if(l){
  v.pipe([0,0,-.119],[0,0,-.199],.866,0x94948c,M.METAL,.858,22,true)
  v.sub(0,-.213,pi).disk(0,0,0,.793,.793,0x9c9e92,M.METAL,18)
 }
}
function grid(q,l,w){
 const top=12.031,bottom=4.361
 const recess=reveal(q,0,w,bottom,top,.201,gray,M.LIMESTONE)
 for(let [b,t,c]of [[bottom,7.739,0x71858d],[7.739,8.854,0x556774],[8.854,top,0x748996]]){
  recess.front(0,(b+t)/2,0,w,t-b,c,M.GLASS)
 }
 const W=w*.5
 for(let x of [-W,-1.297,0,1.297,W])recess.box(x,8.161,.129,.083,7.752,.248,zinc,M.METAL,29)
 for(let y of [4.439,6.723,7.705,8.871,11.379,11.979])recess.box(0,y,.141,w,.109,.246,zinc,M.METAL)
 if(l)for(let s of pair){
  for(let [x,b,t]of [[.959,4.361,7.721],[1.592,4.361,7.739],[1.617,8.854,top]]){
   recess.box(s*x,(b+t)/2,.099,.046,t-b,.131,satin,M.METAL,29)
  }
  for(let [y,w]of [[6.86,1.799],[11.214,1.84]])recess.box(s*1.002,y,.094,w,.039,.079,zinc,M.METAL,29)
 }
 vee(q,l,w-.125,4.457,.527,1.064,-.041)
}
// x = 9.21 to 15.312 and z = 152.188 to 158.289. The street
// soffits under the tower are part of the corner passage below.
export function tower(f,l){
 const X=12.261,Z=155.2385,S=6.102
 const core=f.sub(X,Z)
 for(let j=0;j<4;j++){
  const q=core.sub(0,0,pi+j*h).sub(0,S*.5),front=j===0||j===3
  if(front)grid(q,l,3.82)
  else blocks(q,l,-1.941,1.941,4.219,12.037,gray,[6.04,7.737,9.431,11.118],2)
  for(let s of pair){
   blocks(q,l,s<0?-S/2:1.91,s<0?-1.91:S/2,4.226,15.291,gray,[4.477,6.111,7.729,9.379,11.048,12.924,14.484])
   q.sub(1.91*s,-.569,s*h).front(0,14.093,0,1.137,2.366,gray,M.LIMESTONE)
  }
  blocks(q,l,-1.91,1.91,12.031,12.94,gray,[])
  q.box(0,12.061,-.489,3.817,.173,1.144,0x878883,M.METAL)
  q.box(0,12.965,-.527,3.809,.098,1.078,tint(gray,.829),M.METAL)
  if(front)lantern(q,l,j)
  if(!front){
   for(let x of [-1.857,1.857])q.box(x,14.103,-.141,.082,2.337,.141,zinc,M.METAL)
  }
 }
 core.box(0,12.946,0,S-.098,.087,S-.098,0x978e82,M.METAL)
 core.box(0,15.452,0,S+.041,.327,S+.041,gray,M.LIMESTONE)
 core.box(0,15.649,0,S+.153,.096,S+.153,0x777671,M.METAL)
 core.box(0,15.726,0,S+.218,.071,S+.218,zinc,M.METAL)
 core.box(0,15.736,0,S-.037,.183,S-.037,0x958e86,M.METAL)
 // Square pyramidal cap identified in the diagonal 3DEP sections.
 for(let s of [0,1,2,3]){
  let q=core.sub(0,0,s*h)
  q.b.tri(q.p(-3.039,15.815,3.039),q.p(3.039,15.815,3.039),q.p(0,16.918,0),0x99836f,M.METAL)
  if(l)q.beam([3.04,15.832,3.04],[0,16.946,0],.059,.071,zinc,M.METAL)
 }
 if(l){
  for(let s of [0,1]){
   const q=core.sub(0,0,s*h)
   for(let i=-10;i<=10;i++)q.box(i*.276,15.222+s*.041,0,.036,.049,S*.916,dark,M.METAL,45)
  }
 }
}
