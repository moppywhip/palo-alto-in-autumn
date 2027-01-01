// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,rng,cos,sin} from './palette.js'
import {gardenTree,bush,tuft} from './garden.js'
import {hedge} from './calYaleLots.js'
import {home} from './lowellIvoryPlan.js'
import {span} from './willowApproachCraft.js'

// The privet is tall by the front gate. The clipped hedge turns into
// a lower, lighter row around the corner, with visible trunks below it.
const shrubs=[
 [1.991,5.273,2.015,11.792,.906,2.387],
 [2.583,14.918,5.715,15.168,1.426,1.936],
 [6.029,15.265,8.839,15.35,1.117,1.833],
 [8.817,14.835,8.613,13.577,.976,1.713],
 [11.331,15.451,13.632,15.353,1.104,1.627],
 [11.273,14.993,11.139,13.574,.852,1.679],
 [2.162,13.864,3.22,11.895,1.403,2.588],
 [3.233,4.663,6.489,4.769,1.104,.651],
 [11.396,4.956,14.329,4.934,.918,.846],
 [17.728,2.174,18.712,4.881,.966,1.399],
 [13.821,-7.446,17.381,-7.472,1.012,.742],
 [19.642,4.128,19.693,-1.693,1.235,1.723],
 [21.059,-4.235,20.54,3.535,1.187,1.799]
]
const edge=[
 [13.938,15.286,19.124,15.617,.939,1.057],
 [19.317,15.618,23.612,15.563,.882,.942],
 [23.563,15.501,24.255,14.665,.932,.846],
 [24.319,14.659,24.301,8.235,.966,1.066],
 [24.178,8.138,24.151,3.141,1.23,1.472]
]
const pineX=12.731,pineZ=11.724
/** @param {Obstacles} g */
export function plantingWalls(g){
 const f=home(null)
 for(const [x,z,X,Z,w,h]of [...shrubs,...edge])hedge(f,g,0,x,z,X,Z,w,h,.124)
 g.post(f,pineX,pineZ,.201)
 g.post(f,6.657,11.019,.198)
 g.post(f,3.529,8.345,.223)
 g.post(f,18.678,9.178,.721)
 g.post(f,22.778,12.764,.117)
}
/** @param {Frame} f @param {Detail} l */
function pine(f,l){
 const q=f.sub(pineX,pineZ)
 const c=0x856344,R=rng(9128)
 q.pipe([0,.077,0],[.161,6.584,-.176],.168,c,M.BARK,.112,l?9:6,false)
 q.pipe([.161,6.584,-.176],[.401,10.276,-.376],.113,c,M.BARK,.033,l?8:5)
 // Widely spaced whorls keep the upper casements visible through the tree.
 for(let i=0;i<20;i++){
  const a=i*2.39997,X=cos(a),Z=sin(a),t=i/20,y=4.57+4.976*t
  const d=(i<4?1.27:.915)*R.b(1.242,2.686)*(1.117-.63*t)
  const x=.109+t*.2,z=-.11-.231*t,H=y+R.b(.155,.876)
  q.pipe([x,y,z],[x+X*d*.55,y+.279,z+Z*d*.55],.044,c,M.BARK,.026,5,false)
  q.pipe([x+X*d*.55,y+.279,z+Z*d*.55],[x+X*d,H,z+Z*d],.029,c,M.BARK,.013,5,false)
  if(l===2){
   q.pipe([x+X*d*.55,y+.279,z+Z*d*.55],[x+X*d*.933-Z*.535,H-.018,z+Z*d*.933+X*.535],.021,c,M.BARK,.009,5,false)
  }
  const tone=R.pick([0x475831,0x55612e,0x586937,0x627543])
  bush(q,x+X*d,H-.285,z+Z*d,.866-t*.237,.701+t*.444,tone,R,l?1:0)
 }
 bush(q,.4,9.614,-.366,1.086,1.409,0x5c7035,R,l)
}
/** @param {Frame} f @param {Detail} l */
function corner(f,l){
 const R=rng(49074),q=f.sub(18.678,9.178)
 for(const [x,z,X,Z,w,h]of edge){
  if(!l){hedge(f,null,l,x,z,X,Z,w,h,.13);continue}
  const t=span(f,x,z,X,Z),n=Math.ceil(t.len/.539)
  for(let k=0;k<n;k++){
   const a=t.len*((k+.5)/n-.5),v=R.b(-.051,.07),b=R.b(.227,.326)
   for(const s of [-1,1]){
    t.pipe([a,.126,v],[a+s*.18,h*.742,v+s*.132],.026,0x66503a,M.BARK,.011,4,false)
   }
   bush(t,a,b,v,w*.498,h-b+.148,R.pick([0x927541,0x787538,0x716136,0x878346]),R,1)
  }
 }
 // Open, fan-shaped gold shrub visible beneath the taller canopy.
 for(let i=0;i<14;i++){
  const t=i*2.4,d=R.b(1.169,2.227),x=d*cos(t),z=d*sin(t),h=R.b(1.729,2.679)
  q.pipe([.144*cos(t),.141,.144*sin(t)],[x*.577,.967,z*.577],.063,0x654933,M.BARK,.041,6,false)
  q.pipe([x*.577,.967,z*.577],[x,h,z],.04,0x735036,M.BARK,.015,5,false)
  if(l)q.pipe([x*.81,.967+(h-.967)*.57,z*.81],[x-.376,h-.121,z+.329],.018,0x77624c,M.BARK,.009,4,false)
  bush(q,x,h-.455,z,.721,.98,R.pick([0xab8736,0xb39432,0x8c7b2b,0xb3a04a]),R,1)
 }
 gardenTree(f,22.778,12.764,4.728,1.456,0xab9b43,88922,l,0,true)
 if(!l)return
 for(let i=0;i<23;i++){
  const x=R.b(11.647,22.485)
  tuft(f,x,.128,16.055,.332,R.b(.119,.201),0x8c783f,R)
 }
}
/** @param {Frame} f @param {Detail} l */
export function planting(f,l){
 for(const [x,z,X,Z,w,h]of shrubs)hedge(f,null,l,x,z,X,Z,w,h,.124)
 corner(f,l)
 pine(f,l)
 gardenTree(f,6.657,11.019,9.512,2.173,0xa76636,49272,l,0,true)
 gardenTree(f,3.529,8.345,7.643,2.348,0x476536,49273,l)
 if(!l)return
 const R=rng(49121)
 for(let i=0;i<21;i++){
  const x=R.b(2.976,8.597),z=R.b(12.516,14.695)
  bush(f,x,.115,z,.326,R.b(.28,.617),R.pick([0x567131,0x707437,0x5a6130]),R,1)
 }
}
