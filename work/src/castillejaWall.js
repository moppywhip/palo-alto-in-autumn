// @ts-check
// Castilleja Avenue, west corner of Miramonte. The walk bends into
// the verge at the corner. The low brick wall stays on the garden side.
/** @import {Frame} from './mesh.js' */
/** @import {Detail,PlanPoint,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
/** @import {HomeTree} from '../types/homes.js' */
import {M,pi,tint,rng} from './palette.js'
import {masonry} from './boundaryWall.js'
import {ring,span} from './willowApproachCraft.js'
import {bush,tuft,gardenTree} from './garden.js'
import {clippedBed} from './understory.js'
import {registerYard} from './stoops.js'

const brick=0xb47557,cap=0xb96b46,sand=0xc8ae91,base=.445,
 soil=0x775a40,wood=0x835536,walnut=0x5a402e,olive=0x515b34
/** @type {PlanPoint[]} */
const west=[[-3.945,-10.15],[-10.388,-10.091],[-10.844,-5.83],
 [-11.387,-.687],[-11.549,1.614],[-11.493,2.921],[-11.168,4.046],
 [-10.51,5.114],[-9.78,5.761],[-8.864,6.093],[-7.143,6.065],[-1.182,5.483]]
/** @type {PlanPoint[]} */
const east=[[1.184,5.284],[10.402,4.381],[10.873,-5.526]]
const lawnL=[...west.flat(),-.923,5.412,-.944,1.518,-1.342,1.518,
 -1.342,-.236,-5.384,-.233,-5.404,-1.296,-5.697,-1.296,-5.697,-4.986,
 -4.528,-5.473,-4.528,-7.371,-5.079,-7.371,-5.079,-9.62]
const lawnR=[...east.flat(),9.84,-5.503,9.821,-3.255,5.471,-2.975,5.47,-.902,
 1.852,-.902,1.852,-.089,1.347,-.089,1.347,1.512,.94,1.512,.94,5.267]
const screens=[
 [-9.388,-15.687,-3.954,-15.643],
 [-8.849,-20.146,-9.388,-15.687],
 [10.402,4.381,11.656,-9.099],
 [11.656,-9.099,12.03,-18.666],
 [9.843,-4.713,11.265,-4.604]
]
const hedges=[
 [-9.037,-15.289,-4.216,-15.338,1.676,1.001],
 [10.02,3.916,10.613,-3.976,1.711,.868]
]
// Each row carries its back and front edges, walking height and half width.
// The first three steps are between the brick pillars. The second flight
// is full width at the portico.
const steps=[
 [5.304,6.126,.145,.937],
 [4.953,5.304,.254,.937],
 [4.602,4.953,.364,.937],
 [1.516,4.602,.479,.937],
 [1.163,1.516,.644,1.343],
 [.81,1.163,.809,1.343],
 [-2.013,.81,.974,1.343]
]
const pillars=[[-1.182,5.483],[1.184,5.284]]
const box=[-13.967,-15.646]
const beds=[
 // silvery hedge following the curve and a few clipped evergreen domes
 [-9.714,1.814,1.479,.955,0x737f56],[-9.764,3.397,1.293,1.194,0x5c6a48],
 [-9.268,4.55,1.276,1.135,0x5a704a],[-7.954,4.853,1.336,1.164,0x737b4e],
 [-6.69,4.96,1.162,1.172,0x777f56],[-5.483,4.834,1.185,1.011,0x656e48],
 [-4.661,4.927,1.068,.866,0x53674a],[-6.469,3.342,1.063,1.39,0x606636],
 [-7.327,-1.928,1.191,1.646,olive],[-6.786,-5.39,1.075,1.524,0x435728],
 [-6.647,-8.793,1.161,1.941,0x4b5534],[-8.011,-8.619,.757,1.344,olive],
 [5.996,2.395,.93,1.522,0x546037],[5.761,3.547,1.177,1.899,0x525d31],
 [4.373,3.39,1.106,1.701,0x697545],[3.014,3.685,.831,1.176,0x747531],
 [7.451,3.02,1.227,1.241,0x618045],[5.532,4.23,.774,.68,0x79886b]
]

/** @param {Placement} f @param {HomeTree[]} trees */
export function verge(f,trees){
 // The corner tree and second street tree are present in the survey.
 // The slim first one at the red curb is almost bare in the January view.
 const {x,z}=f.sub(-2.051,8.028)
 if(!trees.some(t=>Math.hypot(x-t[0],z-t[1])<1.746))
  trees.push([x,z,0,5.192,1.218,.138,3,0,[10,-7,89,-79,11,-21,15]])
}

/** @param {Frame} f @param {Detail} l */
function path(f,l){
 for(const [back,front,y,r]of steps){
  const inner=front<1.54
  f.box(0,(y+.061)/2,(front+back)/2,r*2,y-.061,front-back,inner?sand:brick,
   inner?M.STONE:M.HERRINGBONE,29)
  if(l&&front<6){
   const c=inner?0xd5c2a8:0x9a5e42
   f.box(0,y-.026,front+.009,r*2+.024,.058,.061,c,inner?M.STONE:M.BRICKWALK,31)
  }
 }
 for(const [x,z]of pillars){
  const q=f.sub(x,z,-.098)
  q.box(0,.694,0,.511,1.218,.52,brick,M.BRICK)
  q.box(0,1.321,0,.587,.096,.594,cap,M.BRICK)
  for(let i=0;i<4;i++){
   const s=q.sub(0,0,i*pi/2)
   f.b.tri(s.p(-.302,1.368,.302),s.p(.302,1.368,.302),s.p(0,1.537,0),cap,M.TILE)
  }
 }
 const p=f.sub(.025,8.018,-.094)
 p.flat(0,.128,0,1.791,1.514,0xa57b58,M.BRICKWALK)
 for(const s of [-1,1]){
  const q=f.sub(s*1.072,3.057)
  q.box(0,.312,0,.205,.411,3.081,brick,M.BRICK)
  q.box(s*.386,.485,-2.193,.242,.843,1.302,sand,M.STONE)
 }
}

/** @param {Frame} f @param {Detail} l */
function fences(f,l){
 for(const [x,z,X,Z]of screens){
  const q=span(f,x,z,X,Z),n=Math.ceil(q.len/1.908)
  q.box(0,.975,0,q.len,1.761,.107,wood,M.VERTICAL_SIDING)
  q.box(0,2.163,0,q.len+.061,.073,.199,walnut,M.PLANK)
  q.box(0,1.844,0,q.len+.03,.053,.135,walnut,M.PLANK)
  for(let i=0;i<=n;i++)q.box(q.len*(i/n-.5),1.135,0,.133,2.09,.158,walnut,M.PLANK)
  if(l){
   const nn=Math.ceil(q.len/.211)
   q.box(0,1.987,0,q.len,.038,.051,wood,M.PLANK)
   for(let j=0;j<nn;j++)q.box(q.len*((j+.5)/nn-.5),1.986,.048,.041,.279,.049,wood,M.PLANK)
  }
 }
 const u=f.sub(box[0],box[1],pi/2+.102)
 u.box(0,.437,0,.947,.682,.551,0x65765a,M.METAL)
 u.box(0,.777,0,.981,.074,.594,0x536044,M.METAL)
 if(l){
  u.box(0,.447,.284,.026,.608,.027,0x414932,M.METAL)
  u.box(.123,.511,.306,.072,.116,.044,0xb9b496,M.METAL)
  u.front(-.294,.591,.289,.103,.127,0xeaaf43)
 }
}

/** @param {Frame} f @param {Detail} l */
export function garden(f,l){
 for(const side of [west,east]){
  masonry(f,side,.077,.475,.102,brick,M.BRICK)
  masonry(f,side,.474,.523,.123,cap,M.BRICK)
 }
 for(const p of [lawnL,lawnR])f.b.poly([ring(f,p)],base,soil,M.SOIL)
 path(f,l)
 fences(f,l)
 const r=rng(247)
 for(const [x,z,X,Z,h,w]of hedges){
  const q=span(f,x,z,X,Z)
  clippedBed(q,0,0,q.len,h,olive,l,w,723)
 }
 for(const [x,z,w,h,c] of beds){
  bush(f,x,base-.139,z,w,h,c,r,l)
  if(!l||x<0&&z<0)continue
  f.ball(x,base+.428*h,z,w*.789,h>1.3?c:tint(c,.696),M.MOSS,h*.488,w*.76,9)
 }
 if(!l)return
 gardenTree(f,-2.997,2.764,3.866,1.269,0xab4527,14231,l,0,true)
 gardenTree(f,2.678,2.081,3.134,1.079,0xa99844,12362,l,0,true)
 gardenTree(f,8.212,3.417,4.751,1.519,0x536234,12920,l)
 for(let i=0;i<20;i++){
  const s=i<11?1:-1
  tuft(f,s*r.b(1.469,8.814),.119,s>0?5.169-i*.082:5.619+(i-11)*.061,
   r.b(.211,.539),r.b(.22,.499),0xb09e5b,r)
 }
 for(let i=0;i<14;i++){
  const x=r.b(-9.345,-6.855),z=r.b(-9.445,-1.567)
  bush(f,x,base-.115,z,r.b(.294,.588),r.b(.39,.846),r.pick([0x707a51,0x4c5e2d,0x8d6747]),r,l)
 }
}

/** @param {Placement} f @param {Obstacles} nav */
export function landings(f,nav){
 for(const p of [west,east])for(let i=1;i<p.length;i++){
  const [x,,z]=f.p(p[i-1][0],0,p[i-1][1]),[X,,Z]=f.p(p[i][0],0,p[i][1])
  nav.wall(x,z,X,Z,.112)
 }
 for(const [x,z,X,Z]of screens){
  const q=span(f,x,z,X,Z)
  nav.rect(q,0,0,q.len,.141,.044)
 }
 for(const [x,z]of pillars)nav.rect(f,x,z,.548,.573,.036)
 for(const s of [-1,1]){
  nav.rect(f,s*1.072,3.057,.205,3.081,.021)
  nav.rect(f,s*1.458,.864,.242,1.302,.027)
 }
 nav.rect(f,box[0],box[1],.612,1.011,.025)
 for(const [back,front,h,r] of steps)registerYard(nav,f,[-r,back,r,front],()=>h)
 registerYard(nav,f.sub(.025,8.018,-.094),[-.8955,-.757,.8955,.757],()=>.128)
}
