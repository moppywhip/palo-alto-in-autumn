// @ts-check
// 2248 Park. Local x runs along Park toward College, z points out to
// the street. The low gable, hip and long skylit shed share a pitch.
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Outline} from '../types/geometry.js' */
/** @typedef {(x:number,z:number)=>number} Height */
import {M} from './palette.js'
import {facet,skirt} from './willowApproachCraft.js'
const covering=0x726e61,flashing=0x9e9a8f,fascia=0xe8e2d2,lining=0xb8ad97
const pitch=.439,ridge=8.12,centre=-7.21,peak=6.257,point=3.995
const tail=-18.125,eave=-.037,edge=-1.124,stop=13.612,end=5.633
/** @type {Height} */
const south=x=>peak-pitch*(ridge-x)
/** @type {Height} */
const north=x=>peak-pitch*(x-ridge)
/** @type {Height} */
const east=(_,z)=>peak-pitch*(z-centre)
/** @type {Height} */
const west=(_,z)=>peak+pitch*(z-centre)
/** @type {Height} */
const cross=x=>south(2*point-x,0)
const hipEnd=ridge+centre-point
const toe=edge-ridge-centre+2*point
const back=centre+end-ridge,top=centre+ridge-stop,front=centre+stop-ridge

/**
 * Daylight comes through low white pyramids on rectangular curbs.
 * Keep the edges parallel to the pitch of the supporting plane.
 * @param {Frame} f @param {Detail} l @param {number} x @param {number} z
 * @param {number} w @param {number} d @param {Height} h
 */
function skylight(f,l,x,z,w,d,h){
 const s=w*.5,t=d*.5
 const cap=f.p(x,h(x,z)+.344,z)
 const ring=[[-s,t],[s,t],[s,-t],[-s,-t]]
 const colour=0xe4ebea
 for(let i=0;i<4;i++){
  const a=x+ring[i][0],b=z+ring[i][1],A=x+ring[(i+1)%4][0],B=z+ring[(i+1)%4][1]
  const Y=h(a,b)+.143,y=h(A,B)+.143
  const c=f.p(a,Y,b),r=f.p(A,y,B)
  f.b.quad(f.p(a,Y-.177,b),f.p(A,y-.177,B),r,c,flashing,M.METAL)
  f.b.tri(c,r,cap,colour,M.COATED_GLASS)
  if(l){
   const i=(A-a)*.023,j=(B-b)*.023,k=(y-Y)*.023
   f.beam([a+i,Y+k,b+j],[A-i,y-k,B-j],.032,.045,0xe9e6df,M.METAL)
  }
 }
}
/** @param {Frame} q @param {Detail} l */
export function roof(q,l){
 // Intersect the two gable planes with the hipped roof rather than
 // stacking roofs under one another. The valleys are visible at eye level.
 /** @param {Outline} p @param {Height} h */
 const plane=(p,h)=>facet(q,p,h,covering,M.ROOF,.142,lining)
 const nose=.249
 plane([eave,nose,point,nose,point,hipEnd,ridge,centre,end,back,end,tail,eave,tail],south)
 plane([point,nose,toe,nose,toe,edge,point,hipEnd],cross)
 plane([toe,edge,stop,edge,stop,front,ridge,centre,point,hipEnd],east)
 plane([ridge,centre,stop,front,stop,top],north)
 plane([end,back,ridge,centre,stop,top,stop,-14.242,end,-14.242],west)
 /** @param {Height} h @param {number} x @param {number} z @param {number} X @param {number} Z @param {number} [c] */
 function rim(h,x,z,X,Z,c=fascia){
  q.b.quad(q.p(x,h(x,z)-.23,z),q.p(X,h(X,Z)-.23,Z),q.p(X,h(X,Z)+.015,Z),q.p(x,h(x,z)+.015,z),c,M.PLANK)
 }
 rim(south,eave,nose,point,nose)
 rim(cross,point,nose,toe,nose)
 rim(cross,toe,nose,toe,edge)
 rim(east,toe,edge,stop,edge)
 rim(east,stop,edge,stop,front)
 rim(north,stop,front,stop,top)
 rim(west,stop,top,stop,-14.242)
 rim(west,stop,-14.242,end,-14.242)
 rim(south,end,back,end,tail,flashing)
 rim(south,end,tail,eave,tail)
 rim(south,eave,tail,eave,nose)
 // The hipped roof falls back across the old side gallery.
 const annex=[7.152,-13.812,13.069,-13.812,13.069,-17.863,13.011,-22.361,
  8.872,-22.361,8.872,-20.243,7.152,-20.243]
 /** @type {Height} */
 const rear=x=>3.795-(x-7.152)*.071
 facet(q,annex,rear,0x8c887d,M.ROOF,.097)
 skirt(q,annex,rear,.133,flashing,M.METAL)
 // White curbs are visible from across Lot 1 and from the office at 250.
 for(const z of [-4.507,-6.976,-9.418,-11.847,-14.307]){
  skylight(q,l,1.752,z,1.213,1.357,south)
  if(z!==-11.847)skylight(q,l,3.452,z,1.195,1.33,south)
 }
 skylight(q,l,9.893,-14.991,1.013,1.687,rear)
 dormer(q,l)
 if(!l)return
 for(let [x,z,X,Z]of [[point,nose-.052,point,hipEnd],[point,hipEnd,ridge,centre],[end,back,ridge,centre],
   [stop,front,ridge,centre],[stop,top,ridge,centre],[toe,edge,point,hipEnd]]){
  const y=x<=point||x===end?south(x,z):east(x,z)
  q.beam([x,x===stop?north(x,z):y,z],[X,X===point?south(X,Z):peak,Z],.058,.114,0x787368,M.ROOF)
 }
 for(let [z,d]of [[-2.166,.053],[-3.436,.076],[-9.757,.041],[-10.134,.038],[-14.423,.063]]){
  const h=south(.374,z)
  q.pole(.374,z,h-.093,.39,d,0xb4aca0,M.METAL,d,6)
  q.pole(.374,z,h+.281,.046,d+.028,0xe5dccf,M.METAL,d+.019,8)
 }
}
/** @param {Frame} q @param {Detail} l */
function dormer(q,l){
 const p=q.sub(8.698,-3.128),y=east(0,-3.128)
 p.box(0,y+.191,-.537,1.689,.697,1.078,0xc9c4b7,M.SHAKE,15)
 p.b.tri(p.p(-.845,y+.527,.006),p.p(.845,y+.527,.006),p.p(0,y+.86,.006),0xd9d4c5,M.SHAKE)
 p.front(0,y+.294,.018,1.191,.441,fascia)
 p.front(0,y+.294,.027,1.07,.357,0x514e43)
 for(const s of [-1,1]){
  const a=s*1.004
  const plan=s>0?[0,.194,a,.194,a,-1.066,0,-1.986]:[a,.194,0,.194,0,-1.986,a,-1.066]
  facet(p,plan,x=>y+.922-s*x*.365,covering,M.ROOF,.084,lining)
  p.beam([s*.019,y+.87,.2],[a,y+.511,.2],.113,.112,fascia,M.PLANK)
 }
 if(l)for(let i=0;i<6;i++)p.box(0,y+.148+.057*i,.059,1.074,.031,.041,0xb7b5ab,M.PLANK)
}
