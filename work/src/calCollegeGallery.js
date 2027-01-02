// @ts-check
// The outdoor stairs beside 285 start between two low white piers.
// The gallery stops short of the crown that separates it from the shed.
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,rng} from './palette.js'
import {wall} from './calAshPlan.js'
import {square} from './willowApproachCraft.js'
import {service} from './calAshMasonry.js'
import {inside,white} from './calCollegeMansard.js'
import {pots} from './garden.js'

const base=.164,landing=3.221,risers=18,tread=.278,rise=(landing-base)/risers
const first=.224,last=first-risers*tread,stop=-11.247,edge=-5.934,x=-5.36
const metal=0x504a43,step=0xa79b8c,shaded=0x8b806f
const piers=[-6.007,-4.362]
/** @param {ReturnType<import('./calAshPlan.js').apron>} p @param {Placement} q */
export function galleryFloor(p,q){
 p.put(q,[-6.204,4.026,-4.109,4.024,-4.169,3.496,-4.642,2.419,-4.591,-.546,-6.186,-.515],base,0xbdae94,M.AGGREGATE)
 for(let j=0;j<risers;j++){
  const y=base+(j+1)*rise
  p.put(q,square(x,first-tread*(j+.5),1.164,tread),y,step,M.CONCRETE,y-.091)
 }
 p.put(q,square(x,(stop+last)/2,1.238,last-stop),landing,0xb5a18c,M.AGGREGATE,landing-.162,0)
}
/** @param {Placement} q @param {Obstacles} g */
export function galleryBounds(q,g){
 for(const u of piers)g.rect(q,u,2.968,.479,.48,.028)
 wall(g,q,edge,first,edge,stop,.033)
 wall(g,q,edge,stop,inside,stop,.046)
 wall(g,q,inside,first-.136,inside,last,.065)
 g.rect(q,inside-.18,-6.406,.38,1.177,.026)
 g.post(q,x,-10.529,.274)
}
/** @param {Frame} q @param {Detail} l */
export function gallery(q,l){
 const start=base+1.054,y=landing+.938
 for(const u of piers){
  q.box(u,.519,2.968,.437,.799,.433,0xe0d9c8,M.BRICK,31)
  for(let j=0;j<4;j++)q.box(u,.934+j*.065,2.968,.493-j*.064,.072,.494-j*.064,white,M.BRICK,31)
  if(l===2)for(let i=1;i<11;i++)q.front(u,.171+i*.064,3.191,.435,.01,0xa89985,M.MATTE)
 }
 q.box(-4.234,.239,1.503,.123,.221,2.867,white,M.BRICK,31)
 for(const u of [edge,inside-.05]){
  q.beam([u,base+.019,first],[u,landing-.085,last],.163,.084,0x665e51,M.METAL)
  q.pipe([u,start,first],[u,y,last],.027,metal,M.METAL)
  for(let i=0;i<risers;i++){
   if(!l&&i%3!==0)continue
   const z=first-i*tread,h=start+i*(y-start)/risers
   q.box(u,h-.461,z,i%3?.014:.036,.932,i%3?.022:.032,metal,M.IRON)
   if(l===2)q.box(u,h-.465,z-.129,.013,.794,.017,metal,M.IRON)
  }
 }
 for(let j=0;j<risers;j++)q.box(x,base+(j+1)*rise-.093,first-tread*(j+.501),1.171,.022,tread-.01,shaded,M.CONCRETE,47)
 q.box(x,landing-.169,(stop+last)/2,1.221,.025,last-stop-.01,shaded,M.CONCRETE,32)
 q.box(edge,landing-.129,(stop+last)/2,.082,.157,last-stop+.027,white,M.PLANK)
 for(const z of [last,last-2.119,stop+.112])q.pole(edge,z,.114,2.978,.047,0x807263,M.METAL,.047,7)
 for(const h of [landing+.132,y]){
  q.pipe([edge,h,last],[edge,h,stop],.024,metal,M.IRON)
  q.pipe([edge,h,stop],[inside,h,stop],.023,metal,M.IRON)
 }
 for(let i=0;i<=42;i++){
  if(l||i%7===0)q.box(edge,y-.484,last+i*(stop-last)/42,i%7?.018:.031,.978,.022,metal,M.IRON)
 }
 if(l)for(let i=1;i<8;i++)q.box(edge+i*.145,y-.453,stop,.016,.869,.023,metal,M.IRON)
 const door=q.sub(inside,-6.406,pi/2,landing-.112)
 door.box(0,1.134,.13,1.133,2.231,.526,white,M.STUCCO,31)
 service(door,l,0,.412,0x504238,.985,2.077)
 if(l){
  door.box(.736,2.077,.219,.118,.269,.223,metal,M.IRON)
  door.front(.736,2.069,.339,.078,.204,0xe3c48b,M.GLASS)
  pots(q,x,-10.529,rng(285),l,.681,0x9b5542,landing-.004)
 }
}
