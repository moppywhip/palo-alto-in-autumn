// @ts-check
// The rear building has an offset hip facing the garden, a gable to
// the alley and a much lower section over the head of the driveway.
/** @import {Frame,Batch} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {pi,M,rng,tint} from './palette.js'
import {ash,site,apron,solids,wall} from './calAshPlan.js'
import {square,skirt,facet} from './willowApproachCraft.js'
import {cover,infill,spout,window,vent} from './calCollegeTimber.js'
import {hip} from './calCollegeCourt.js'
import {service} from './calAshMasonry.js'
import {bush} from './garden.js'

const walls=0xa49874,trim=0xccbd9d,shingle=0x845f48,paint=0x696046
const east=-3.324,west=3.29,side=-5.69,front=-1.614,end=-13.234
const roof={x:.214,left:-3.611,right:3.608,y:3.225,pitch:.286,front:-3.973,rear:-13.545}
const pad=apron()
/** @template {Batch|null} B @param {Frame<B>} f */
const frame=f=>f.sub(156.72,-154.977,pi-.004)
pad.put(frame(ash(null)),square(-4.582,-8.368,3.051,1.903),.15,0xab9b88,M.CONCRETE)
pad.put(frame(ash(null)),square(-5.255,-.804,4.753,1.386),.162,0xb3a696,M.AGGREGATE)
/** @param {Frame} q @param {Detail} l */
function garage(q,l){
 q.box(-.199,1.194,.027,5.289,2.164,.118,trim,M.PLANK,29)
 q.front(-.199,1.147,.096,5.137,2.035,0x39372b,M.MATTE)
 q.front(-.199,1.161,.108,5.045,1.931,paint,M.PLANK)
 if(!l)return
 for(let i=0;i<4;i++){
  const y=.45+.473*i
  for(let j=0;j<8;j++){
   const u=(j-3.5)*.626-.199
   q.box(u,y,.123,.607,.448,.038,tint(paint,1.137),M.PLANK,29)
   q.front(u,y,.147,.513,.355,i===3?0x736f5a:paint,i===3?M.WINDOW:M.PLANK)
  }
 }
 q.box(-.195,1.191,.161,.133,.099,.069,0xaea891,M.CHROME)
 q.box(-.195,.338,.174,.216,.038,.087,0x837e76,M.METAL)
}
/** @param {Frame} f @param {Detail} l */
function draw(f,l){
 const q=frame(f)
 q.box((east+west)/2,1.116,end/2,west-east,2.294,-end,walls,M.CLAP,13)
 q.box((side+east)/2,1.128,(front-7.617)/2,east-side,2.271,7.617+front,walls,M.CLAP,11)
 hip(q.sub(-1.14,-3.755),l,9.779,8.136,2.242,3.262,shingle,trim,paint)
 cover(q,l,roof,shingle,trim)
 const tail=q.sub(0,end,pi)
 infill(tail,{...roof,x:-roof.x},-west,-east,.014,0,walls,M.CLAP)
 vent(tail,l,-.221,2.743)
 window(tail,l,-1.852,1.553,1.221,.713,2,trim,2)
 window(tail,l,1.71,1.557,1.203,.704,2,trim,2)
 garage(q,l)
 service(q.sub(0,front),l,-4.291,.024,0x574334,.941,1.953)
 window(q.sub(side,0,pi/2),l,-4.761,1.449,2.398,.784,3,trim,2)
 window(q.sub(east,0,pi/2),l,-10.61,1.476,2.039,.805,3,trim)
 spout(q,l,3.113,.012,2.219,0x7b6a55)
 // Low lean-to in front of the west half of the opening.
 const p=square(1.331,1.317,4.313,3.061)
 /** @param {number} x @param {number} z */
 const h=(x,z)=>2.278+.038*x-.025*z
 facet(q,p,h,0x7d7f68,M.METAL,.057,0x8b8969)
 skirt(q,p,h,.093,0x77664a,M.PLANK)
 for(const u of [-.713,3.179]){
  q.box(u,1.163,2.666,.096,2.042,.105,paint,M.PLANK,15)
  q.beam([u,1.784,2.657],[u,2.123,2.055],.082,.064,paint,M.PLANK)
  q.beam([u,h(u,2.776)-.093,2.776],[u,h(u,.016)-.094,.016],.1,.093,paint,M.PLANK)
 }
 if(!l)return
 for(let i=0;i<14;i++){
  const x=-.692+i*.303
  q.beam([x,h(x,2.87),2.87],[x,h(x,.024),.024],.017,.051,0xa6a689,M.METAL)
 }
 const r=rng(31581)
 for(let i=0;i<6;i++)bush(q,-6.204,.129,-3.268-i*.667,.51,r.b(.533,1.336),0x466143,r,l)
 for(let j=0;j<3;j++){
  const z=-8.761-.781*j
  q.box(-3.771,.75,z,.573,1.148,.714,0x755d44,M.PLANK,31)
  q.box(-3.767,1.344,z,.602,.061,.733,0x937351,M.PLANK,31)
 }
}
/** @param {Placement} f @param {Obstacles} g */
function bounds(f,g){
 const q=frame(f)
 solids(g,q,[[east,west,0,end],[side,east,front,-7.617]])
 for(const x of [-.713,3.179])g.post(q,x,2.666,.072)
 wall(g,q,-3.779,-8.542,-3.779,-10.533,.362)
 wall(g,q,-6.204,-3.268,-6.204,-6.717,.32)
}
export const shed315=site(44733,draw,bounds,pad)
