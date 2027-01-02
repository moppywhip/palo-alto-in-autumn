// @ts-check
// 285 College. Carry the dark upper roof around both courtyards,
// breaking through for shallow, individually capped dormers.
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {M,pi,tint} from './palette.js'
import {facet,ring,square} from './willowApproachCraft.js'
import {shutters} from './calCollegeShutters.js'
import {spout} from './calCollegeTimber.js'

export const inside=-4.754,street=4.765,short=1.311,back=5.809
export const a=-8.366,b=-22.069,end=-30.883
export const white=0xeee5d0
const shake=0x594443,flashing=0x79625a,dark=0x393232
const top=6.037,low=3.098,apron=2.979
// Clockwise from the stair. Normal signs give the offset of the
// inside and outside corners, including the two returns by the cars.
const corners=[[inside,0,-1,1],[street,0,1,1],[street,a,1,-1],[short,a,1,-1],
 [short,b,1,1],[back,b,1,1],[back,end,1,-1],[inside,end,-1,-1]]
/** @param {Frame} f @param {Detail} l */
function skin(f,l){
 /** @param {number[]} r @param {number} s */
 const offset=([x,z,u,v],s)=>[x+u*(x===inside?Math.min(s,.136):s),z+v*s]
 const m=corners.map(c=>offset(c,-.084))
 f.b.poly([ring(f,m.flat())],top,0x908777,M.ROOF)
 for(let k=0;k<corners.length;k++){
  const i=(k+1)%corners.length
  const [x,z]=offset(corners[k],.401),[X,Z]=offset(corners[i],.401)
  const [u,v]=m[k],[U,V]=m[i]
  const p=f.p(x,low,z),t=f.p(X,low,Z)
  f.b.quad(p,t,f.p(U,top,V),f.p(u,top,v),shake,M.SHAKE)
  f.b.quad(f.p(x,apron,z),f.p(X,apron,Z),t,p,white,M.PLANK)
  const [r,s]=offset(corners[k],-.021),[R,S]=offset(corners[i],-.021)
  f.b.quad(f.p(x,apron,z),f.p(r,apron,s),f.p(R,apron,S),f.p(X,apron,Z),0xd7c7b2,M.PLANK)
  if(!l)continue
  f.pipe([x,low+.01,z],[X,low+.01,Z],.028,flashing,M.METAL,.024,6)
  f.pipe([u,top+.017,v],[U,top+.017,V],.054,flashing,M.METAL,.054,k%2?6:7,false)
  f.pipe([x,low,z],[u,top,v],.049,tint(shake,1.14),M.SHAKE,.049,7)
 }
 // The roof is mostly clear. Short plumbing vents sit along the
 // narrower central span and behind the west pair of dormers.
 if(l)for(const [x,z,h]of [[-.865,-5.756,.344],[2.147,-7.025,.308],[-1.937,-11.79,.536],
   [-2.484,-14.019,.41],[-.239,-17.88,.357],[-.791,-24.682,.787],[.064,-25.106,.352]]){
  f.pole(x,z,top-.019,h,.087,flashing,M.METAL,.082,7)
  f.pole(x,z,top+h-.034,.069,.119,0xb9aa95,M.METAL,.105,8)
 }
}
/** @param {Frame} q @param {Detail} l @param {number} x @param {number} y
 * @param {number} w @param {number} h */
export function doubleHung(q,l,x,y,w,h,divided=false){
 const f=q.sub(x,.034,0,y)
 f.box(0,0,0,w+.131,h+.145,.122,white,M.PLANK,31)
 f.front(0,0,.069,w,h,dark,M.PLANK)
 for(const s of [-1,1])f.front(0,h/4*s,.086+s*.008,w-.043,h*.5-.053,s>0?0x77847e:0x69685f,M.WINDOW)
 if(!l)return
 f.box(0,-.012,.097,w,.058,.068,white,M.PLANK,29)
 f.box(0,-h/2-.071,.064,w+.184,.049,.159,0xd6cebc,M.PLANK,31)
 if(divided){
  for(let j=1;j<=3;j++)f.front(w*(j/4-.5),h*.25,.111,.022,h*.5-.041,0xe1ddc8,M.PLANK)
  for(let j=1;j<3;j++)f.front(0,h*j/6,.116,w-.054,.021,0xe1ddc8,M.PLANK)
 }
 if(l===2)for(const s of [-1,1]){
  f.box(s*(w/2-.018),.021,.101,.027,h-.017,.026,0xdbd6cc,M.PLANK,29)
  f.box(s*(w/2+.056),0,.081,.027,h+.149,.062,tint(white,.976),M.PLANK,29)
 }
}
/** @param {Frame} q @param {Detail} l @param {number} x @param {number} [y]
 * @param {number} [w] @param {number} [h] */
export function dormer(q,l,x,y=4.522,w=1.031,h=1.449,depth=.381){
 const base=y-h/2-.128,rise=y+h/2+.147,half=w/2+.107
 const f=q.sub(x,depth)
 f.box(0,(base+rise)/2,-.223,half*2,rise-base,.456,0xbfaf95,M.PLANK,61)
 doubleHung(f,l,0,y,w,h)
 f.b.tri(f.p(-half,rise,0),f.p(half,rise,0),f.p(0,rise+.235,0),white,M.CLAP)
 for(const s of [-1,1]){
  facet(f,square(s*(half+.087)/2,-.179,half+.087,.657),t=>rise+.287-t*s*.351,shake,M.SHAKE,.077,0xe3d4ba)
  // Cut both bargeboards plumb at the ridge.
  const t=s*(half+.083),p=f.p(t,rise-.038,.171),r=f.p(t,rise+.044,.171)
  const u=f.p(0,rise+.197,.171),v=f.p(0,rise+.279,.171)
  if(s<0)f.b.quad(p,u,v,r,white,M.PLANK)
  else f.b.quad(u,p,r,v,white,M.PLANK)
  const c=f.p(t,rise-.038,.046),d=f.p(0,rise+.197,.046)
  if(s<0)f.b.quad(u,p,c,d,white,M.PLANK)
  else f.b.quad(p,u,d,c,white,M.PLANK)
 }
 if(l)f.box(0,base+.019,.029,2*half+.086,.057,.14,white,M.PLANK)
}
/** @param {Frame} q @param {Detail} l */
export function mansard(q,l){
 skin(q,l)
 for(const x of [-3.365,-1.318,2.167]){
  doubleHung(q,l,x,1.883,1.036,1.532,x!==2.167)
  shutters(q,l,x,1.886,1.066,1.706,0x29252c,.391)
  dormer(q,l,x)
 }
 const west=q.sub(street,0,-pi/2),court=q.sub(short,0,-pi/2)
 dormer(west,l,2.051,4.746,.746,.945)
 for(const t of [10.486,14.244,19.218])dormer(court,l,t,4.576,1.063,1.233)
 const south=q.sub(0,end,pi)
 for(const x of [-4.344,-1.829,.808,3.121])dormer(south,l,x,4.564,1.099,1.313)
 const rear=q.sub(back,0,-pi/2)
 for(const x of [23.832,28.641])dormer(rear,l,x)
 const east=q.sub(inside,0,pi/2)
 for(const x of [-2.266,-9.104,-14.087,-18.931,-24.773,-28.631])dormer(east,l,x,4.535,.93,1.158,.123)
 spout(west,l,.278,.049,2.998,0xbda88c,.327)
 spout(rear,l,30.562,.036,2.95,0xa4866b,.287)
}
