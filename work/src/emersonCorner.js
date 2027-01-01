// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
/** @import {HomePlan,PorchDetail} from '../types/homes.js' */
// 1200 Emerson. The deep roof runs over the open north end of the
// porch. The raised section at the other end is part of the main house.
import {conductor} from './caltrainMasts.js'
import {pi,M,tint} from './palette.js'
import {sign} from './atlas.js'
import {wood,dividedLight as light,squarePost,doorLight,gardenWalk} from './porchFrame.js'
import {sconce,downspout} from './woodwork.js'
import {bush,tuft,pots} from './garden.js'

const bark=0x513c31,plum=0x44312d,oak=0x99623d,rope=0x82715c,bronze=0x514633
const ivory=0xe8e3d1,iron=0x313333,glass=0x728484,shake=0x5a4033,top=2.937
const right=8.27,post=-.555,door=.668,depth=2.119,sw=4.31
const seats=[[-1.074,.186,.447,.211],[-.639,.972,.363,.184],[.654,.777,.441,.22],
 [1.013,-.033,.331,.17],[.21,-.857,.392,.196],[0,0,.56,.367]]
const signX=-8.838,mastX=-10.368,mastZ=10.319
const secondX=-36.671,secondZ=10.903

/** @satisfies {HomePlan} */
export const cornerPlan={
 frontage:{edge:2,curb:11.061,depth:7.886,left:-11.521,right:8.343},
 base:.544,ceiling:top,trim:plum,color:shake,shingles:0x6a4e3b,side:M.SHAKE,
 deck:0x886248,foundation:0x624b3d,plinth:M.BRICK,treads:0x917155,
 step:[door,1.815,3,.313],walk:0x988975,curved:true,inset:[-.666,right,depth],
 sideLights:{0:false,3:false},detail:corner
}

// Early photographs show a pair of tall, diamond-divided top lights.
// Leave the lower sash clear and set the lead between the meeting rails.
/** @param {Frame} q @param {Detail} l @param {number} u @param {number} y */
function diamonds(q,l,u,y){
 light(q,u,y,1.564,1.367,2,1,ivory,l,.043,glass)
 if(!l)return
 const h=.277,w=.317
 for(const s of [-1,1]){
  const t=q.sub(u+s*.391,.106,0,y+.361)
  for(const j of [-1,1]){
   t.beam([j*w,0,0],[0,h,0],.032,.028,ivory,M.PLANK)
   t.beam([j*w,0,0],[0,-h,0],.032,.028,ivory,M.PLANK)
  }
 }
}

/** @param {Frame} q @param {Detail} l @param {number} B */
function swing(q,l,B){
 const width=1.532,edge=width*.5
 const y=B+.437
 // Two short branches join at each arm. The chain continues into a
 // transverse joist overhead, clear of the back as the seat moves.
 wood(q,0,top-.117,0,1.766,.125,.124,bark)
 for(const s of [-1,1]){
  const x=s*edge
  q.pipe([x,y+.85,0],[x,top-.138,0],.012,bronze,M.IRON,.012,l===2?7:4)
  for(const d of [-1,1]){
   const z=d*.228
   q.pipe([x,y,z],[x,y+.853,0],.011,bronze,M.IRON,.011,5)
   wood(q,x-s*.053,y+.113,z,.062,.287,.061,oak)
   if(l===2)q.pole(x,z,y-.044,.094,.023,bronze,M.METAL)
  }
  wood(q,x-s*.049,y+.245,0,.116,.045,.644,oak)
  wood(q,x-s*.123,y-.045,0,.079,.078,.562,bark)
  if(l===2){
   q.ball(x,top-.183,0,.034,bronze,M.METAL)
   for(let i=0;i<16;i++)q.pole(x,0,y+.866+i*.056,.036,.016,rope,M.METAL,.015,5)
  }
 }
 wood(q,0,y-.059,.251,width,.084,.052,oak)
 wood(q,0,y+.518,-.347,width,.084,.069,oak)
 if(l<2){
  wood(q,0,y,0,width,.044,.542,oak)
  wood(q,0,y+.237,-.263,width-.096,.489,.051,oak)
 }else{
  for(let j=-3;j<=3;j++)wood(q,0,y,.077*j,width-.156,.042,.069,tint(oak,1+.024*j))
  for(let j=-8;j<=8;j++){
   const x=.085*j
   q.beam([x,y-.067,-.203],[x,y+.529,-.348],.042,.054,tint(oak,1+.057*(j%3)),M.PLANK)
  }
 }
}

/** @param {Frame} q @param {Detail} l */
function school(q,l){
 const back=0x7f807a,c=0x231f1f
 q.pole(0,0,.086,3.662,.037,0x7d827e,M.METAL,.032,8)
 q.box(0,2.956,.058,.771,1.502,.044,back,M.METAL)
 q.front(0,2.956,.084,.756,1.488,c)
 q.front(0,2.831,.087,.713,1.191,0xedece4)
 q.front(0,3.567,.088,.713,.233,0xc6de30)
 if(!l)return
 sign(q,0,3.558,.094,.643,.18,'SCHOOL',c,'Sans',680,1)
 sign(q,0,3.275,.094,.602,.182,'SPEED',c,'Sans',700,1)
 sign(q,0,3.099,.094,.573,.183,'LIMIT',c,'Sans',700,1)
 sign(q,0,2.803,.094,.684,.393,'20',c,'Sans',720,0)
 if(l===2){
  for(const [i,t] of ['WHEN','CHILDREN','ARE PRESENT'].entries())
   sign(q,0,2.512-i*.099,.094,[.261,.448,.622][i],.107,t,c,'Sans',680,1)
  for(const y of [2.258,3.431,3.686])q.ball(0,y,.101,.014,back,M.METAL)
  for(const y of [2.37,3.339])q.box(0,y,-.023,.124,.045,.066,back,M.METAL)
 }
}

/** @param {Frame} f @param {Detail} l @param {number} x @param {number} z */
function bandedMast(f,l,x,z){
 f.pole(x,z,.023,10.107,.163,0x694b36,M.BARK,.128,12)
 for(let i=0;i<3;i++)f.pole(x,z,.735+i*.363,.073,.168,0xf9bf38,M.METAL,.167,12)
 if(!l)return
 for(const y of [2.012,5.546,5.783,8.971,9.881])f.pole(x,z,y,.068,.167-y*.003,bronze,M.METAL,.167-y*.003,12)
 f.pole(x+.098,z-.102,2.035,3.646,.028,0x7d7672,M.METAL)
 for(let i=0;i<7;i++)f.box(x+(.08*(i%2)-.04),3.183+i*.484,z+.163,.135,.031,.134,bronze,M.IRON)
}

// Emit both supports and their span together. The same ribbon convention
// as the rail wires gives the narrow conductors sub-pixel coverage.
/** @param {Frame} f @param {Detail} l */
function service(f,l){
 for(const [x,z] of [[mastX,mastZ],[secondX,secondZ]]){
  bandedMast(f,l,x,z)
  wood(f,x,9.876,z,.178,.153,1.884,0x815f3e)
  for(const s of [-1,1]){
   f.pipe([x,9.257,z],[x,9.894,z+s*.628],.023,iron,M.METAL)
   f.pole(x,z+s*.767,9.922,.203,.054,0x706059,M.GLAZE,.068)
  }
 }
 for(const [y,offset,sag,radius] of [[10.107,-.767,.351,.014],[10.107,.767,.367,.014],[5.782,0,.411,.025]]){
  const pt=(/** @type {number} */ t)=>f.p(mastX+(secondX-mastX)*t,y-sag*4*t*(1-t),mastZ+(secondZ-mastZ)*t+offset)
  for(let i=0;i<8;i++)conductor(f.b,pt(i/8),pt((i+1)/8),radius,0x3c3631)
 }
}

/** @param {Frame} q @param {Detail} l */
function gardenStools(q,l){
 for(const [x,z,h,r] of seats){
  q.pole(x,z,.132,h,r,0x74513c,M.BARK,r*.962,12)
  q.pole(x,z,.131+h,.025,r*.956,0xb19878,M.PLANK,r*.962,12)
  if(l===2){
   // Exposed split and a darker centre in the end grain.
   q.pole(x,z,.155+h,.005,.277*r,0x9e805e,M.PLANK,.273*r,9)
   q.flat(x+r*.521,.161+h,z-.031,.896*r,.009,0x73513a,M.PLANK)
  }
 }
}

/** @param {Frame} f @param {Detail} l */
function gableEnd(f,l){
 // The street-side end of the porch is open as far as the rear
 // return. Position the ground-floor windows under the rising eave.
 const q=f.sub(right,-5.406,pi*-.5)
 light(q,.231,1.891,1.391,1.457,2,3,ivory,l,.061,glass)
 light(q,2.693,1.93,.891,1.387,1,1,ivory,l,.062,glass)
 light(q,-2.023,1.756,1.522,1.211,2,2,ivory,l,.059,glass)
 light(q,1.633,4.218,1.333,1.274,2,2,ivory,l,.064,glass)
 for(let j=0;j<5;j++)wood(q,1.815,5.394-.09*j,.061,.367+j*.151,.057,.098,plum)
 wood(q,-3.261,1.682,.061,.13,2.454,.096,bark)
 if(l)downspout(q,5.251,.095,5.446,bark,l)
}

/** @type {PorchDetail} */
function corner(frame,o,l,nav,r){
 const postZ=-.144,signZ=10.814
 if(nav){
  nav.post(frame.f,signX,signZ,.041)
  nav.post(frame.f,mastX,mastZ,.167)
  nav.post(frame.f,secondX,secondZ,.167)
  const stools=frame.f.sub(-5.63,4.087)
  for(const [u,v,,a] of seats)nav.post(stools,u,v,a)
  return
 }
 if(!('rear' in frame))return
 const {f,rear}=frame,B=o.base
 gableEnd(f,l)
 light(f.sub(-9.86,1.111),0,1.832,1.731,1.462,2,1,ivory,l,.073,glass)
 for(const x of [-6.535,-2.214]){
  light(f,x,1.812,1.929,1.39,2,1,ivory,l,.062,glass)
  wood(f,x,2.631,.134,2.316,.105,.212,plum)
  wood(f,x,.98,.11,2.24,.191,.202,bark)
 }
 doorLight(rear,door,B,0x61442e,ivory,l,3,.03)
 light(rear,2.714,1.971,.72,1.191,1,1,ivory,l,.042,glass)
 diamonds(rear,l,6.821,1.841)
 for(let i=0;i<5;i++){
  const x=post+2.164*i
  squarePost(f,x,postZ,B,top-.038,.187,plum,l)
  if(l)wood(f,x,top-.245,postZ,.244,.047,.258,bark)
 }
 wood(f,3.771,top-.27,postZ,8.989,.062,.227,ivory)
 squarePost(f,right-.172,-depth+.085,B,top-.145,.172,plum,l)
 swing(f.sub(sw,-.962),l,B)
 school(f.sub(signX,signZ,-pi/2),l)
 service(f,l)
 if(!l)return
 sconce(rear,1.503,2.222,.187,l)
 gardenStools(f.sub(-5.63,4.087),l)
 pots(f,door-1.467,.441,r,l,.807,0x845c43)
 pots(f,2.19,-.56,r,l,.637,0x6f472d)
 // A level clipped hedge in front of the swing, then open lawn under
 // the existing trees and irregular clumps of lavender by the pavement.
 for(let j=0;j<5;j++){
  const x=2.116+j*.48
  bush(f,x,.148,1.121+r.b(-.09,.082),.483,r.b(.892,1.026),0x536428,r,l)
 }
 for(let j=0;j<15;j++){
  const x=-4.873+j*.319
  bush(f,x,.142,6.792+r.b(-.462,.45),.431,r.b(.43,.856),0x7d855e,r,l,j%3?0x9077a5:0x866d98)
  if(l===2)tuft(f,x,.154,7.241+r.b(-.286,.269),.502,.484,0x8d9767,r)
 }
 for(let j=0;j<7;j++){
  bush(f,-10.859+j*.836,.144,1.915+r.b(-.213,.141),.746,r.b(.48,1.078),0x505622,r,l)
  // The sidewalk crosses the yard diagonally toward Embarcadero.
  // Keep even the furthest overhanging branches behind its inner edge.
  const z=2.031+j*.792
  bush(f,4.511-.371*z,.143,z,.442,r.b(.599,1.104),0x4d632d,r,l)
 }
 gardenWalk(f,l,[[door,.974],[door,3.67],[1.245,6.981],[1.245,8.287]],1.377,o.walk,true)
}
