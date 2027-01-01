// @ts-check
// Two walks meet at the raised flower bed. The slope to the lower door
// is also the landing at the foot of the wooden steps.
/** @import {Batch,Frame} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,rng} from './palette.js'
import {inside} from './mesh.js'
import {ash,wall,outline,apron} from './calAshPlan.js'
import {ring,facet,skirt} from './willowApproachCraft.js'
import {gardenTree,bush,tuft,fieldstone} from './garden.js'
import {sign} from './atlas.js'

/** @template {Batch|null} B @param {Frame<B>} f */
export const clinicFrame=f=>f.sub(310.122,-137.827,-pi/2)
const f=clinicFrame(ash(null)),stone=0xaaa092,cream=0xece7dc,iron=0x343436
const path=[.749,-.039,5.767,-.039,5.767,1.788,9.738,1.788,9.736,2.913,7.022,2.919,
 6.471,3.158,6.037,3.557,5.643,4.141,5.366,4.811,5.177,5.712,5.176,7.939,
 3.041,7.933,2.878,6.351,2.488,4.851,1.664,3.752,1.036,2.001]
const paving=ring(f,path)
const garden=[5.809,6.172,6.061,4.418,6.56,3.636,7.334,3.233,10.081,3.101,10.056,-1.702,
 13.296,-1.751,13.393,2.975,12.696,4.16,11.532,4.996,10.058,5.147,8.668,5.216,7.369,5.817]
const stepX=6.844,right=9.604,start=1.808,depth=.35,count=5
export const drive=apron(),upper=1.103,lower=.437
const {put}=drive
/** @param {number} x @param {number} z */
const slope=(x,z)=>lower-.0362*z
const rise=(upper-slope(0,start))/count
put(f,[-.763,-.273,13.682,-.227,13.8,8.107,8.809,7.676,.493,7.467,-.802,7.209],
 .177,0x836547,M.SOIL)
put(f,[5.351,-1.697,10.403,-1.717,10.469,1.861,5.351,1.773],.326,0x795339,M.SOIL)
put(f,[stepX,-1.741,right,-1.747,right,start-depth*count,stepX,start-depth*count],
 upper,0x866043,M.PLANK)
put(f,garden,.808,0x765637,M.SOIL)
put(f,[10.097,5.224,12.391,4.857,13.443,3.303,13.419,6.617,13.049,7.489,10.174,7.469],
 .214,0x917254,M.SOIL)
put(f,[.18,.017,2.886,.024,2.84,1.345,2.32,1.726,.284,2.069],.473,0x725035,M.SOIL)
/** @param {number} x @param {number} z */
export function approach(x,z){
 const u=(x-f.x)*f.u+(z-f.z)*f.v,v=(z-f.z)*f.u-(x-f.x)*f.v
 if(u>=stepX&&u<right&&v<=start&&v>start-depth*count)
  return upper-rise*Math.max(0,count-1-Math.floor((start-v)/depth))
 if(inside(x,z,paving))return slope(u,v)
 return drive.grade(x,z)
}
/** @param {Frame} q @param {Detail} l */
function steps(q,l){
 facet(q,path,slope,stone,M.AGGREGATE)
 skirt(q,path,slope,.164,0x908376,M.CONCRETE)
 const mid=(stepX+right)/2
 for(let j=0;j<count;j++){
  const t=start-depth*j,h=upper-rise*(count-j-1)
  q.front(mid,h-rise/2-.027,t,right-stepX,rise+.054,0x74533e,M.PLANK)
  q.flat(mid,h,t-depth/2,right-stepX,depth,0x856348,M.PLANK)
  if(l){
   q.box(mid,h-.016,t+.018,right-stepX+.033,.038,.066,0x9b765b,M.PLANK,47)
   q.flat(mid,h+.003,t-.085,right-stepX-.019,.038,0x574c43,M.MATTE)
  }
 }
 if(l){
  for(let j=1;j<13;j++)q.flat(mid,upper+.004,-.142*j+.064,right-stepX-.006,.009,0x44372d)
  for(const z of [1.134,3.018,5.932]){
   const a=z<2?1.024:z<4?1.391:2.717,b=z<2?5.687:z<4?6.614:5.132
   q.flat((a+b)/2,slope(0,z)+.004,z,b-a,.016,0x7c7369,M.MATTE)
  }
 }
 for(const x of [stepX+.015,right-.014]){
  const p=q.sub(x,0),bend=upper+.856
  p.front(0,upper-.18,-.915,.262,.384,0xc7bfab,M.PLANK)
  if(x<mid){
   p.box(0,1.242,-.965,.208,1.439,1.274,0xb5b1a6,M.SHAKE)
   p.box(0,1.949,-.965,.268,.071,1.324,cream,M.PLANK)
  }else{
   p.box(0,1.291,-.53,.293,1.456,.342,0xb6b0a4,M.SHAKE)
   p.box(0,2.051,-.53,.364,.086,.428,cream,M.PLANK)
  }
  const hand=.029
  p.pipe([0,bend,-.408],[0,bend,.088],hand,iron,M.METAL)
  p.pipe([0,bend,.088],[0,bend-4*rise,1.563],hand,iron,M.METAL)
  p.pipe([0,bend-4*rise,1.563],[0,bend-4*rise-.081,1.653],hand,iron,M.METAL)
  for(let [v,t]of [[1.653,bend-4*rise-.078],[.068,bend]])p.pole(0,v,.296,t-.296,hand,iron,M.METAL,hand,8)
  // The end boards face away from the outside of each tread.
  p.beam([0,upper-.128,.068],[0,upper-5*rise-.134,1.847],.316,.071,0x705241,M.PLANK)
 }
}
/** @param {Frame} q @param {Detail} l */
function marker(q,l){
 const white=0xf4f3eb,edge=0x7b8785,teal=0x053858
 const board=q.sub(9.278,3.824,.03,1.889)
 for(const s of [-.57,.57])board.box(s,-.704,0,.118,1.152,.114,cream,M.PLANK,15)
 board.box(0,0,.079,1.793,.859,.103,edge,M.METAL)
 board.front(0,0,.136,1.749,.827,white)
 board.sub(0,.022,pi).front(0,0,0,1.718,.804,cream)
 /** @param {number} x */
 const cap=x=>.413+.133*(1-x*x/.797)
 for(let j=-6;j<6;j++){
  const x=j*.147,z=x+.147
  board.b.quad(board.p(x,.412,.137),board.p(z,.412,.137),board.p(z,cap(z),.137),board.p(x,cap(x),.137),white)
  board.beam([x,cap(x)+.013,.083],[z,cap(z)+.013,.083],.029,.104,edge,M.METAL)
 }
 if(!l)return
 // One branch of the folded V is blue, the other rose.
 board.b.tri(board.p(-.281,.397,.148),board.p(-.083,.044,.148),board.p(.012,.241,.148),0x1193be)
 board.b.tri(board.p(.116,.398,.149),board.p(-.07,.094,.149),board.p(.269,.398,.149),0xb32669)
 board.b.tri(board.p(-.195,.409,.15),board.p(.121,.062,.15),board.p(.062,.247,.15),0x214f91)
 sign(board,0,-.109,.151,1.602,.181,'VEIN TREATMENT',teal,'Sans',645)
 sign(board,0,-.292,.151,.597,.093,'CLINIC',teal,'Sans',520,4)
}
/** @param {Frame} q @param {Detail} l */
export function landscape(q,l){
 steps(q,l)
 marker(q,l)
 const r=rng(2248)
 gardenTree(q.sub(0,0,0,.236),6.111,-.533,3.592,1.366,0xb55328,22489,l)
 gardenTree(q.sub(0,0,0,.693),11.328,4.029,5.929,1.916,0x85804a,27230,l)
 // Fieldstones at the edge of the raised bed. Stagger the crowns
 // so that the two arcs of the garden do not become a straight hedge.
 for(let i=0;i<garden.length;i+=2){
  const j=(i+2)%garden.length,x=garden[i],z=garden[i+1],dx=garden[j]-x,dz=garden[j+1]-z
  if(z<0||garden[j+1]<0)continue
  const n=Math.ceil(Math.hypot(dx,dz)/.462)
  for(let k=0;k<n;k++){
   const a=x+k*dx/n,b=z+k*dz/n
   const shade=r.pick([0x947e6b,0x806d5a,0x7b7060,0x705e50,0x6d6755])
   fieldstone(q,a,r.b(.421,.493),b,r.b(.71,.995),r.b(.572,.867),r.b(.59,.816),shade,r)
   if(l&&k%2===0)bush(q,a,.626,b,.384,.398,r.pick([0x6f7732,0x77863a,0x797129]),r,l)
  }
 }
 for(let [x,z,y,k,h]of [[1.731,1.102,.428,.465,.601],[2.459,.734,.443,.356,.492],[6.201,.666,.313,.573,.747],
   [6.223,1.497,.321,.551,.738],[6.317,4.545,.788,.535,.457],[8.339,4.296,.797,.666,.44],
   [9.556,3.366,.799,.556,.418],[10.673,3.655,.746,.617,.694],[11.824,.868,.807,.852,.68],
   [10.465,-.173,.785,.388,.607],[12.762,2.327,.763,.691,.619],[1.69,4.946,.147,.548,.483],
   [.696,5.091,.165,.525,.578],[.22,6.585,.169,.633,.546],[11.62,6.325,.207,.738,.589],
   [6.905,4.972,.723,.437,.563],[9.736,4.532,.715,.728,.514],[8.024,5.471,.689,.546,.45],
   [7.331,3.836,.799,.566,.439],[8.986,4.867,.805,.512,.416],[6.618,5.112,.731,.514,.546]]){
  bush(q,x,y,z,k,h,r.pick([0x4e632a,0x526831,0x737b31,0x79732b]),r,l)
 }
 if(!l)return
 const edge=rng(60273)
 // Low, mounded foliage spreading down onto the decomposed granite.
 for(let i=0;i<26;i++){
  const x=edge.b(6.53,13.211),z=5.689+.466*Math.cos(x-6.789)+edge.b(-.064,.802)
  bush(q,x,.161,z,edge.b(.244,.431),edge.b(.157,.284),edge.pick([0x676439,0x8e8641,0x618433,0x736944]),edge,l)
 }
 for(let i=0;i<57;i++){
  const a=r.b(.16,6.278),k=r.b(.346,1)
  tuft(q,9.68+2.757*k*Math.cos(a),.774,4.117+.912*k*Math.sin(a),r.b(.087,.254),r.b(.167,.379),
   r.pick([0x628032,0x657438,0x8f803d,0x8b8347]),r)
 }
}
/** @param {Placement} q @param {Obstacles} g */
export function gardenWalls(q,g){
 outline(g,q,garden)
 wall(g,q,stepX,1.73,stepX,-1.568,.071)
 wall(g,q,right,1.73,right,-1.568,.104)
 wall(g,q,5.641,.09,5.641,1.674,.089)
 wall(g,q,.298,1.281,2.574,1.209,.361)
 wall(g,q,.239,6.525,1.61,4.87,.269)
 g.post(q,9.278,3.824,.74)
 g.post(q,11.62,6.327,.372)
}
