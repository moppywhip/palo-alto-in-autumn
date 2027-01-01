// @ts-check
// The building across from Cambridge Station. Three occupied floors
// wrap the open court, with a separate enclosure above the west stair.
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi} from './palette.js'
import {service,units} from './calAshMasonry.js'
import {site,solids} from './calAshPlan.js'
import {glazing} from './display.js'
import {west,front,width,depth,piers,forecourt,stoneCourt,courtWalls} from './calWheatleyForecourt.js'
import {height,head,threshold,wheatleyFront} from './calWheatleyOffice.js'

const render=0xd0c5b4,trim=0x9f9b90,casement=0x817b72,plinth=0xab9d88
/** @param {Frame} p @param {Detail} l */
function back(p,l){
 const q=p.sub(width,-depth,pi)
 q.flat(width/2,.158,-.494,width,1.004,0x686258,M.STONE)
 const ribbons=[1.231,4.61,8.058],tops=[2.747,6.087,9.215]
 let edge=.03
 for(let j=0;j<3;j++){
  const b=ribbons[j],t=tops[j]
  q.front(width/2,(edge+b)/2,0,width,b-edge,render,M.STUCCO)
  q.front(width/2,(b+t)/2,-.31,width,t-b+.048,0x464844,M.MATTE)
  for(const [a,A,n] of [[.451,8.754,6],[9.052,16.418,6],[16.749,24.03,6],
   [24.351,31.638,6],[31.996,39.293,6],[39.627,45.291,4]]){
   glazing(q,(a+A)/2,A-a,b,t,n,casement,l,-.124,0,.049,.481)
   if(l)for(let i=0;i<n;i++){
    const w=(A-a)/n,h=.133+(Math.floor(A*8+i*61+j*87)%27)*.037
    q.front(a+w*(i+.5),t-h*.5,-.236,w-.04,h,0xafa999,M.FABRIC)
   }
  }
  for(const [a,A]of [[0,.451],[8.754,9.052],[16.418,16.749],[24.03,24.351],
   [31.638,31.996],[39.293,39.627],[45.291,width]]){
   q.box((a+A)/2,(b+t)/2,-.131,A-a,t-b,.262,render,M.STUCCO,13)
  }
  edge=t
 }
 q.front(width/2,(height+edge)/2,0,width,height-edge,render,M.STUCCO)
 for(const x of [1.08,9.619,17.286,29.551,39.503]){
  q.box(x,1.404,.027,1.123,2.758,.172,plinth,M.STUCCO,29)
  service(q,l,x,.148,0x8f8b7a,.886,2.076)
 }
}
/** @param {Frame} p @param {Detail} l */
function returns(p,l){
 const left=p.sub(0,-depth,pi/2),right=p.sub(width,0,-pi/2)
 // Three lower panels facing the public car park. The deep cut at
 // the Cambridge end leaves the new bench visible from the side.
 left.front((depth-3.53)/2,5.427,-.004,depth-3.53,10.802,render,M.STUCCO)
 for(let [a,b]of [[0,6.344],[6.931,13.523],[14.073,20.103]]){
  left.box((a+b)/2,2.796,-.024,b-a,5.559,.139,0xc4bba9,M.STUCCO,29)
 }
 for(let x of [20.161,22.362,24.447])left.front(x,8.256,.012,.016,5.095,trim,M.METAL)
 left.box(23.138,8.261,-.156,6.964,5.101,.309,0xbdaea1,M.MATTE,1)
 left.front(24.391,8.381,.082,2.264,2.717,0x524e4a,M.MATTE)
 glazing(left,24.391,2.145,7.087,9.666,1,casement,l,.114,0,.059,.35)
 for(let y of [5.562,7.008,9.719])left.front(10.017,y,.063,20.032,.021,trim,M.METAL)
 right.front(depth/2,5.418,-.017,depth,10.806,render,M.STUCCO)
 for(let [a,b] of [[.16,9.841],[9.887,18.9],[18.938,depth]]){
  right.front((a+b)/2,5.603,.007,b-a,.057,trim,M.METAL)
  right.front((a+b)/2,9.977,.009,b-a,.051,trim,M.METAL)
 }
 for(let x of [2.341,7.659,12.973,18.291,23.613]){
  right.front(x,5.447,.012,.021,10.686,0xbab09f,M.STUCCO)
 }
}
/** @param {Frame} p @param {Detail} l */
function courtyard(p,l){
 const a=6.587,b=17.453,z=-9.705,Z=-16.438,roof=10.316
 // The white runs on the orthophoto stop at a dark open square.
 // Keep the roof split here and let the sky light the inner stairs.
 for(const [x,X,t,T]of [[0,width,-.131,z],[0,a,z,Z],[b,width,z,Z],[0,width,Z,-depth+.103]])
  p.flat((x+X)/2,roof,(t+T)/2,X-x,t-T,0xcfc9bd,M.ROOF)
 p.flat((a+b)/2,.174,(z+Z)/2,b-a,z-Z,0x928677,M.TRAVERTINE)
 for(const [x,d,r,w]of [[a,Z,0,b-a],[b,Z,pi/2,z-Z],[b,z,pi,b-a],[a,z,-pi/2,z-Z]]){
  const s=p.sub(x,d,r)
  s.front(w/2,5.388,-.167,w,10.444,0x535456,M.MATTE)
  for(let j=0;j<3;j++){
   const y=.194+j*3.338
   s.front(w/2,y+.41,0,w,.816,0xab9d89,M.CONCRETE)
   glazing(s,w/2,w-.12,y+.825,y+3.214,w>10?6:4,casement,l,-.068)
   s.front(w/2,y+3.276,0,w,.122,trim,M.METAL)
  }
  s.box(w/2,10.351,-.079,w,.37,.16,render,M.CONCRETE,17)
 }
 for(let x of [8.29,11.618,15.606]){
  p.box(x,.397,-15.559,2.374,.47,.788,trim,M.LIMESTONE,31)
  p.box(x,.66,-15.557,2.402,.096,.806,0x855537,M.PLANK,31)
 }
 p.box(12.014,6.838,-15.561,10.967,.401,1.736,0x91897c,M.METAL,49)
 for(let i=0;i<8;i++){
  const x=7.324+i*1.336
  p.box(x,8.534,-15.616,.071,.096,1.879,casement,M.METAL,51)
  p.box(x,7.786,-14.743,.046,1.496,.053,casement,M.METAL,13)
 }
 p.box(12.01,8.577,-14.802,10.863,.078,.072,trim,M.METAL,49)
 for(let z of [-.097,-depth+.098])p.box(width/2,10.561,z,width,.543,.193,render,M.CONCRETE,19)
 for(let x of [.096,width-.092])p.box(x,10.563,-depth/2,.178,.537,depth-.39,render,M.CONCRETE,28)
 for(let z of [-.094,-depth+.099])
  p.box(width/2,height+.042,z,width+.062,.071,.259,trim,M.METAL,31)
 for(let x of [.089,width-.097])
  p.box(x,height+.04,-depth/2,.247,.073,depth-.47,trim,M.METAL,31)
 // The stair projects above the roof. Most of the plant sits in
 // the long enclosure running north from the stair along the lot.
 p.box(3.287,11.672,-8.431,6.406,2.804,9.543,0xc0b6a8,M.CONCRETE,31)
 p.box(3.282,13.109,-8.419,6.494,.075,9.652,trim,M.METAL,31)
 const stair=p.sub(3.28,-3.65)
 for(let x of [-1.854,.019,1.963])stair.front(x,11.924,0,.019,2.217,trim,M.METAL)
 if(!l)return
 for(let x of [1.409,22.393,44.311]){
  const run=x===1.409?5.647:x===22.393?21.667:10.581
  p.box(x,10.431,-22.235+run/2,.288,.281,run,0xc1bdb6,M.METAL,31)
 }
 p.box(24.172,10.467,-22.243,40.109,.278,.312,0xd5cfc7,M.METAL,31)
 units(p,l,roof,[[2.953,-16.54,2.971,2.092,1.533],[2.904,-19.138,2.825,2.238,1.191],
  [2.749,-21.891,2.016,1.769,1.033],[5.638,-18.15,1.093,1.916,.771],
  [43.308,-19.919,2.051,1.187,.871],[44.029,-17.562,1.225,1.367,.754]])
 p.box(.387,11.169,-18.149,.117,1.784,9.631,0x9b9891,M.FLUTED_METAL,31)
}
/** @param {Frame} f @param {Detail} l */
function draw(f,l){
 const q=f.sub(west,front)
 wheatleyFront(q,l)
 returns(q,l)
 back(q,l)
 courtyard(q,l)
 forecourt(q,l)
}
/** @param {Placement} f @param {Obstacles} g */
function walls(f,g){
 const q=f.sub(west,front)
 solids(g,q,[[0,width,-depth,threshold],[0,6.642,threshold,-3.607],
  [11.649,36.932,threshold,-1.246],[36.932,width,threshold,-1.418]])
 for(const [x,w,d]of piers)g.rect(q,x,-d/2-.047,w,d,.041)
 g.rect(q,42.996,-.72,.594,1.401,.034)
 courtWalls(q,g)
}
export const wheatley=site(67747,draw,walls,stoneCourt)
