// Survey roof lines, open light well and projecting Stanford wing.
// The northern block rises a storey above the rear wall on Oxford.
import {M,tint,pi,hypot} from './palette.js'
import {facet,span} from './willowApproachCraft.js'
import {units,pane} from './calAshMasonry.js'
import {gable} from './calOxfordWestPlan.js'

const clay=0xb59471,pale=0xd4bd96,iron=0x806754,roof=0xa5998c,
 gravel=0xada899,lead=0x9c9282
export const west=[-207.77,-319.47],east=[-177.8,-319.16]
const w=[-207.74,-361.95],e=[-177.171,-361.627],
 highWest=[-215.438,-362.06],highEast=[-176.635,-397.21]
export const hotelRing=[...west,...east,...e,...highEast,-198.17,-398.05,-198.11,-400.98,
 -203.1,-401.15,-203.22,-398.36,-215.23,-398.29,...highWest,...w]
const L=-196.449,R=-188.737,N=-351.368,S=-332.316
const top=(x,z)=>7.267+.0092*(z+320)+.003*(x+192)
const high=x=>9.614+.0143*(x+195)
function cap(f,points,c,h,parapet=.421,inner=false){
 for(let i=0;i<points.length-2;i+=2){
  const a=points.slice(i,i+2),b=points.slice(i+2,i+4)
  const Y=h(...a)+parapet,H=h(...b)+parapet
  gable(f,a,b,Y,H,c,M.STUCCO,inner?1.387:-.01)
  // Extend the flashing into the corner so its end plate never
  // coincides with the plane of the neighbouring wall.
  const k=.039/hypot(b[0]-a[0],b[1]-a[1]),dx=k*(b[0]-a[0]),dz=k*(b[1]-a[1])
  f.beam([a[0]-dx,Y,a[1]-dz],[b[0]+dx,H,b[1]+dz],.113,.267,lead,M.METAL)
 }
}
function court(f,l){
 const edge=[L,S,L,N,R,N,R,S,L,S]
 f.flat((L+R)/2,1.54,(S+N)/2,R-L,S-N,0xa28762,M.GRAVEL)
 cap(f,edge,pale,top,.163,true)
 if(!l)return
 // The paired galleries face each other across the recess. Keep their
 // intrados and the narrow rim beneath the parapet visible from above.
 for(let s of [-1,1]){
  const q=f.sub(s<0?L:R,(S+N)/2,s*pi/2)
  q.box(0,4.022,.691,S-N-.027,.147,1.384,0xb4926c,M.CONCRETE)
  q.box(0,5.089,1.349,S-N-.054,.122,.078,iron,M.PLANK)
  for(let i=-4;i<=4;i++){
   q.box(2.221*i,4.158,1.377,.139,5.611,.142,clay,M.PLANK,15)
   if(Math.abs(i)<4){
    const x=2.221*i+.838
    q.front(x,5.317,.017,1.059,2.287,0x70543e,M.PLANK)
    q.front(x,2.805,.016,1.041,1.936,0x775739,M.PLANK)
   }
  }
 }
}
function northern(f,l){
 const a=[...highWest,...e,...highEast,-198.17,-398.05,-198.11,-400.98,
  -203.1,-401.15,-203.22,-398.36,-215.23,-398.29,...highWest]
 const p=-201.613,P=-187.877,r=-387.59,R=-369.029
 const inner=[p,R,p,r,P,r,P,R,p,R]
 cap(f,a,pale,high,.36)
 cap(f,inner,clay,high,.147,true)
 const ring=a.slice(0,-2)
 facet(f,[...ring.slice(0,4),P,R,p,R],high,roof)
 facet(f,[...ring.slice(2,6),P,r,P,R],high,roof)
 facet(f,[...ring.slice(4),p,r,P,r],high,roof)
 facet(f,[...highWest,p,R,p,r,...ring.slice(-2)],high,roof)
 f.flat((p+P)/2,1.332,(r+R)/2,P-p,R-r,0x96856b,M.CONCRETE)
 if(l){
  const q=span(f,...highWest,...e)
  for(let i=-6;i<=6;i++)pane(q,l,i*2.583,8.336,.038,1.613,1.094,iron,0x605c53)
  for(const x of [-209.649,-203.173,-184.081]){
   units(f,l,high(x)-.051,[[x,-367.055,1.362,1.212,.591]])
  }
  const t=f.sub(-185.884,-377.342,0,high(-185.884))
  t.pole(0,0,-.171,3.079,.097,lead,M.METAL,.074,8)
  for(let i=0;i<3;i++){
   const u=t.sub(0,0,i*2.094)
   u.box(0,2.173,.238,.237,1.117,.092,0xb7b2a5,M.METAL)
   u.pipe([0,1.909,0],[0,1.909,.211],.043,lead,M.METAL)
  }
 }
}
export function innRoof(f,l){
 const southWest=[-207.77,-320.102],southEast=[-177.79,-319.796]
 facet(f,[...southWest,...southEast,R,S,L,S],top,gravel)
 facet(f,[...southEast,...e,R,N,R,S],top,gravel)
 facet(f,[...e,...w,L,N,R,N],top,gravel)
 facet(f,[...w,...southWest,L,S,L,N],top,gravel)
 cap(f,[...east,...e],pale,top)
 cap(f,[...w,...west],pale,top)
 const q=span(f,...west,...east)
 q.box(0,7.484,-.477,q.len-.346,1.734,.288,clay,M.STUCCO,15)
 q.box(0,6.992,-.642,q.len-.134,.112,.821,0x8c785b,M.ROOF,16)
 court(f,l)
 northern(f,l)
 if(!l)return
 const rows=[[-204.34,-325.155,1.338,1.218,.62],[-195.117,-324.544,1.38,1.461,.524],
  [-180.311,-329.328,1.197,.968,.488],[-197.693,-356.948,1.301,1.469,.568]]
 for(let a of rows)units(f,l,top(...a)-.035,[a])
 for(let i=0;i<11;i++){
  const x=-205.235+i*2.514
  f.box(x,top(x,-321.942)+.059,-321.942,1.677,.214,.618,tint(lead,i%2?.951:1.062),M.METAL,31)
 }
}
