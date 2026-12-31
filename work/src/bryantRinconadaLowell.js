// Bryant from Tennyson up to Lowell. The west curb moves 27 cm east
// over this block, and the east curb moves 15 cm west. Use the same
// alignment for the aprons, narrow planting strips and concrete links.
import {M,atan2,hypot,tint} from './palette.js'
import {W,E,both} from './bryantNeighborsRoof.js'
import {strip,slab} from './bryantNeighborsYard.js'

export function curb(east,z){
 return east?176.35-.00122*(z-1694.131):164.866+.002251*(z-1693.621)
}
export const footway=(east,z)=>curb(east,z)+(east?2.696:-2.696)
export function drive(east,x,z,w,c=0xbfb39f,m=M.AGGREGATE){
 const X=footway(east,z)+(east?-.046:.046)
 return {...strip(east?X:x,z-w/2,east?x:X,z+w/2,c,m),crossing:[curb(east,z),z,east?W:E,w]}
}
export function verge(east,z,Z,c=0x674a36,m=M.SOIL,y=.122){
 const s=east?1:-1,x=curb(east,z),X=curb(east,Z)
 return slab([x+s*.093,z,X+s*.093,Z,X+s*1.209,Z,x+s*1.209,z],c,m,y)
}
export function postRail(f,l,x,z,X,Z,c=0x926341){
 const d=hypot(X-x,Z-z),angle=atan2(Z-z,X-x)
 const q=f.sub((x+X)/2,(z+Z)/2,angle)
 const count=Math.ceil(d/2.427)
 for(let i=0;i<=count;i++){
  const u=(i/count-.5)*(d-.101)
  q.box(u,.624,0,.101,1.076,.106,c,M.PLANK,31)
  if(l)q.box(u,1.17,0,.113,.018,.119,tint(c,1.141),M.PLANK,31)
 }
 q.box(0,1.091,.005,d,.079,.132,tint(c,1.104),M.PLANK)
 q.front(0,.611,.043,d,.872,0x747165,M.FENCE,[64,0,64+d/2.22,.872/2.28])
 q.sub(0,.041,Math.PI).front(0,.611,0,d,.872,0x747165,M.FENCE,[64,0,64+d/2.22,.872/2.28])
}
export function brickGate(q,l,width,h=1.622,red=0xa8664b,green=0x343c31){
 const d=width/2
 for(const s of both){
  const x=s*(d+.202)
  q.box(x,.209+h/2,0,.393,h+.198,.431,red,M.BRICK,15)
  q.box(x,.32+h,0,.417,.094,.46,tint(red,1.052),M.BRICK)
  q.box(x,.389+h,0,.492,.048,.517,0xb78262,M.STONE)
  q.box(s*(d-.047),h/2+.18,0,.05,h,.063,green,M.IRON)
 }
 if(!l){
  q.front(0,h/2+.175,0,width,h,green,M.FENCE)
  return
 }
 for(const y of [.246,h+.059,h+.149])q.box(0,y,0,width,.034,.038,green,M.IRON)
 const n=Math.ceil(width/.126)
 for(let i=0;i<n;i++){
  const u=width*((i+.5)/n-.5)
  q.box(u,.194+h/2,0,.019,h,.026,green,M.IRON)
  if(l===2)q.pole(u,0,h+.187,.069,.022,green,M.IRON,.002,4,false)
 }
 q.box(0,.169+h/2,.027,.038,h,.038,green,M.IRON)
 q.box(.062,1.027,.027,.107,.164,.046,green,M.IRON)
}
