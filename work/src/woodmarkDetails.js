// Joinery at 325 Channing. Double-hung dark sash surrounded by wide
// cream casings. Most of the dividing bars are on the top light only.
import {M,pi,ceil} from './palette.js'

export const casing=0xeee2c9,linen=0xf4efde,shakes=0xb16440,roof=0x78675e
export const brick=0x924f42,iron=0x393938,sash=0x3d3839,brass=0xca9658
const pane=[0x6e6761,0x74685d,0x635950,0x5e625a,0x7d7565,0x666b66]
const tone=(f,i)=>Math.floor(Math.abs(f.x*13+f.z*9+f.y*2+i*7.12))
export function windowSet(q,u,y,w,h,n,l){
 const f=q.sub(u,0,0,y),d=w/n
 for(let j=0;j<n;j++){
  const x=(j+.5)*d-w/2,k=tone(f,j)
  const glass=k%5===2||k%11===1
  f.front(x,h/2,.035,d-.033,h,pane[k%6],glass?M.BLINDS:M.WINDOW)
  if(!l)continue
  f.front(x,h*.512,.052,d-.017,.062,sash,M.METAL)
  if(l===2){
   const count=d<.638?2:3
   for(let i=1;i<count;i++)f.front(x+d*(i/count-.5),h*.755,.057,.022,h*.48,sash,M.METAL)
   f.front(x,h*.763,.062,d-.032,.026,sash,M.METAL)
   for(const s of [-1,1])f.front(x,.5*h+s*(h*.5-.031),.056,d,.064,sash,M.METAL)
  }
 }
 if(!l){
  f.front(0,h/2,.015,w+.21,h+.219,casing,M.STUCCO)
  return
 }
 for(let j=0;j<=n;j++){
  const x=j*d-w/2
  f.box(x,h/2,.061,.072,h+.039,.063,sash,M.METAL,15)
 }
 for(const s of [-1,1])f.box(s*(w/2+.092),h/2,.074,.124,h+.032,.132,casing,M.STUCCO,13)
 f.box(0,-.053,.095,w+.362,.121,.236,linen,M.STUCCO)
 f.box(0,h+.054,.069,w+.346,.129,.157,casing,M.STUCCO)
 if(l===2)f.box(0,h+.132,.082,w+.395,.041,.201,linen,M.STUCCO)
}

function guard(q,w,l){
 const count=ceil(w/(l===2?.135:.259))
 for(let j=0;j<=count;j++){
  const x=(j/count-.5)*w
  if(!j||j===count){
   q.box(x,.523,0,.098,1.043,.104,linen,M.STUCCO)
   if(l===2){
    q.box(x,1.062,0,.141,.054,.144,linen,M.STUCCO)
    q.box(x,1.107,0,.091,.055,.097,casing,M.STUCCO)
   }
  }else if(l)q.box(x,.529,0,.039,.842,.048,casing,M.METAL,13)
 }
 q.box(0,.941,0,w,.072,.098,linen,M.STUCCO)
 if(l)q.box(0,.114,0,w,.051,.072,linen,M.STUCCO)
}
// Returns abut the corner posts. Avoid a second coincident layer of
// spindles on the ends of projecting decks.
export function balcony(q,x,y,w,d,l){
 const f=q.sub(x,0,0,y)
 f.box(0,-.102,d*.48,w,.221,d*1.06,casing,M.STUCCO)
 if(l){
  f.flat(0,.012,d*.48,w-.174,d*.87,0x877969,M.SLATE)
  f.box(0,-.208,d+.019,w+.103,.048,.123,linen,M.STUCCO)
 }
 guard(f.sub(0,d-.056),w-.148,l)
 for(const s of [-1,1]){
  const u=s*(w/2-.074)
  const a=f.sub(u,(d-.105)/2,pi/2)
  for(const h of [.114,.941])a.box(0,h,0,d-.105,.062,.081,linen,M.STUCCO)
  if(l)for(let j=.103;j<d-.162;j+=l===2?.138:.276)f.box(u,.529,j,.045,.842,.041,casing,M.METAL,13)
  if(l&&d>.68){
   f.beam([u,-.687,.038],[u,-.231,d-.25],.093,.138,casing,M.STUCCO)
   f.box(u,-.288,(d-.104)/2,.146,.141,d-.059,linen,M.STUCCO)
  }
 }
}
export function hood(q,x,y,w,d,h,l){
 const f=q.sub(x,0,0,y),a=w/2
 f.b.quad(f.p(-a,0,d),f.p(a,0,d),f.p(a,h,-.016),f.p(-a,h,-.016),roof,M.ROOF)
 f.box(0,-.063,d,w+.091,.148,.127,linen,M.STUCCO)
 f.box(0,-.068,.5*d,w,.064,d,casing,M.STUCCO,32)
 for(const s of [-1,1]){
  const x=s*a
  f.beam([x,h-.042,0],[x,-.052,d],.127,.084,linen,M.STUCCO)
  const side=f.sub(x,0,-s*pi/2)
  const p=[side.p(0,-.069,0),side.p(-s*d,-.069,0),side.p(0,h,0)]
  f.b.tri(p[0],p[s>0?2:1],p[s>0?1:2],casing,M.STUCCO)
  if(l&&d<1.2){
   const u=x-s*.221
   f.box(u,-.301,.142,.107,.519,.167,casing,M.STUCCO)
   f.beam([u,-.493,.161],[u,-.061,d-.089],.086,.116,linen,M.STUCCO)
  }
 }
}
export function stack(f,bottom,top,l){
 f.box(0,(bottom+top)*.5,0,1.045,top-bottom,.742,brick,M.BRICK,31)
 f.box(0,top-.09,0,1.261,.187,.957,brick,M.BRICK)
 f.box(0,top+.045,0,1.287,.096,1.029,casing,M.CONCRETE)
 f.box(0,top+.23,0,1.011,.294,.755,iron,M.IRON)
 f.box(0,top+.399,0,1.257,.082,.99,sash,M.METAL)
 if(l)for(let i=0;i<3;i++)f.box(0,top+.143+i*.078,0,1.082,.039,.81,0x60554c,M.METAL)
}
export function shed(q,u,w,l,n=3){
 const f=q.sub(u,.177),d=2.903
 f.box(0,11.082,-d/2,w,2.302,d,shakes,M.SHAKE,15)
 windowSet(f,0,10.201,w-.522,1.641,n,l)
 // Shed dormer roof pitches toward the street.
 const a=w*.5+.218
 f.b.quad(f.p(-a,12.247,.227),f.p(a,12.247,.227),f.p(a,12.993,-d),f.p(-a,12.993,-d),roof,M.ROOF)
 f.box(0,12.169,.221,2*a,.173,.134,linen,M.STUCCO)
 f.box(0,12.135,-.068,2*a,.074,.651,casing,M.STUCCO)
 for(const s of [-1,1]){
  f.beam([s*a,12.179,.229],[s*a,12.913,-d],.147,.111,casing,M.STUCCO)
  const A=f.p(s*w/2,12.205,.012),B=f.p(s*w/2,12.205,-d),C=f.p(s*w/2,12.97,-d)
  f.b.tri(A,s>0?B:C,s>0?C:B,casing,M.STUCCO)
 }
}
export function pergola(f,x,y,w,l){
 const q=f.sub(x,0,0,y)
 q.box(0,-.048,.336,w,.12,.12,casing,M.STUCCO)
 if(!l)return
 for(const s of [-1,1])q.beam([s*(w/2-.165),-.39,.035],[s*(w/2-.165),-.033,.359],.078,.094,linen,M.STUCCO)
 const n=ceil(w/.243)
 for(let j=0;j<n;j++)q.box(w*((j+.5)/n-.5),.062,.331,.084,.134,.664,linen,M.STUCCO)
}
export function canopy(q,x,w,d,l){
 hood(q,x,3.364,w,d,.776,l)
 const n=ceil((w-.39)/3.27)
 for(let j=0;j<=n;j++){
  const u=x+(w-.459)*(j/n-.5)
  q.box(u,1.985,d-.213,.147,2.654,.147,casing,M.STUCCO)
  q.box(u,.789,d-.213,.251,.654,.246,brick,M.BRICK,31)
  if(l){
   q.box(u,1.106,d-.213,.331,.124,.329,linen,M.STONE)
   q.box(u,3.165,d-.213,.232,.143,.241,linen,M.STUCCO)
  }
 }
}
export function leafDoor(q,x,l){
 const f=q.sub(x,0)
 f.box(0,1.933,.103,1.424,2.423,.245,casing,M.STUCCO)
 f.front(0,1.875,.238,1.157,2.282,0x49362a,M.PLANK)
 if(!l)return
 f.front(0,2.287,.249,.984,1.149,0x4f504a,M.BLINDS)
 for(let i=-1;i<=1;i++)f.front(.264*i,2.278,.256,.028,1.162,sash,M.METAL)
 f.front(0,2.35,.263,.984,.034,sash,M.METAL)
 f.box(-.427,1.617,.302,.06,.28,.062,brass,M.METAL)
 f.box(.927,2.329,.101,.166,.363,.194,iron,M.IRON)
 f.box(.927,2.392,.156,.16,.171,.241,0xffe8b4,M.GLOW)
 for(const x of [-.233,.233])f.box(x,1.218,.261,.356,.563,.043,0x523e31,M.PLANK)
}
