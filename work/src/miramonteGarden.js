// @ts-check
// Raised white wall with two breaks. One walk cuts through the urns
// on Escobita, the other steps up to the wicket on Miramonte.
/** @import {Frame} from './mesh.js' */
/** @import {Detail,PlanPoint} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
/** @import {Random} from './palette.js' */
import {M,pi,rng,tint} from './palette.js'
import {span,ring} from './willowApproachCraft.js'
import {bush,tuft} from './garden.js'
import {cypress} from './eastHomePorches.js'
import {clippedBed} from './understory.js'
import {masonry} from './boundaryWall.js'
import {registerYard} from './stoops.js'

const edge=0xd9cda8,rim=0xe5d9b7,loam=0x624c39,paver=0x9d6148,leaf=0x575830,
 shaft=0x534136,walnut=0x8d5632,black=0x433729
const x=67.547,left=x-.956,right=x+.956,sill=.469,bed=.411,wallZ=-15.595
const gate=-35.533,pier=.833,side=78.273,eave=74.327
/** @type {PlanPoint[]} */
const bend=[]
for(let i=0;i<=12;i++){
 const a=i*pi/24
 bend.push([75.556+2.034*Math.sin(a),wallZ-2.034*(1-Math.cos(a))])
}
/** @type {PlanPoint[][]} */
const walls=[
 [[57.776,-18.091],[57.776,wallZ],[left,wallZ],[left,-16.435]],
 [[right,-16.435],[right,wallZ],...bend,[side-.045,gate+pier],[side-1.013,gate+pier]],
 [[side-1.013,gate-pier],[side+.039,gate-pier],[78.736,-39.151],[57.79,-39.219]]
]
const standards=[
 // Height and half width of the clipped shapes stepping round the bend.
 [69.138,-16.209,1.773,.487],[72.896,-16.366,1.593,.541],
 [74.097,-16.463,1.785,.567],[75.006,-16.432,1.051,.496],
 [76.041,-16.597,.872,.515],[76.879,-17.242,1.026,.367],
 [76.939,-18.103,.692,.422],[75.581,-17.274,1.071,.507],
 [61.14,-16.66,1.392,.653],[64.122,-17.66,1.482,.677],
 [65.481,-16.722,1.678,.657],[58.501,-18.923,1.742,.525]
]
const rows=[
 [58.294,-16.253,65.436,-16.251,.912,.711],
 [69.702,-16.282,72.513,-16.287,1.098,.817],
 [72.611,-18.914,77.169,-18.914,1.742,.941],
 [77.126,-18.944,77.947,-34.214,1.854,.971],
 [78.085,-36.734,78.191,-38.466,1.557,.856],
 [77.754,-38.653,58.159,-38.661,1.741,.923],
 [58.289,-38.123,58.348,-25.713,1.854,.97]
]
const columns=[[75.709,-27.922,6.887,.823],[75.942,-28.976,7.869,.962],
 [75.89,-31.423,6.392,.775],[75.691,-32.257,7.552,.838]]

// On the long straight parts the wall and hedge turn with the pavement.
/** @param {Frame} q @param {Detail} l @param {Random} r */
function urn(q,l,r){
 q.box(0,.592,0,.461,.255,.472,rim,M.STONE,31)
 const segments=l===2?14:8
 let R=.181,y=.717
 for(const [h,top]of [[.063,.149],[.111,.104],[.053,.162],[.132,.276],
  [.169,.301],[.107,.254],[.067,.314]]){
  q.pole(0,0,y,h,R,edge,M.STONE,top,segments)
  R=top
  y+=h
 }
 q.pole(0,0,y,.009,.242,loam,M.SOIL)
 if(l)bush(q,0,y-.087,0,.274,.441,0x465228,r,l,0xdba388)
}

/** @param {Frame} f @param {Detail} l */
function wicket(f,l){
 const q=f.sub(side,gate,-pi/2)
 for(const sign of [-1,1]){
  q.box(.832*sign,1.361,0,.184,1.891,.187,walnut,M.PLANK)
  q.box(.832*sign,2.436,-.061,.119,.184,1.198,shaft,M.PLANK)
  q.beam([0,2.241,0],[.74*sign,2.095,0],.101,.124,0x694329,M.PLANK)
 }
 const n=l?12:6
 for(let i=0;i<n;i++){
  const a=(i+.5)*1.497/n-.7485,h=1.774-.183*Math.abs(a)
  q.box(a,sill+h/2,-.044,1.489/n,h,.108,tint(walnut,[1,.901,1.067][i%3]),M.VERTICAL_SIDING)
 }
 q.box(0,2.313,.05,2.224,.149,.18,walnut,M.PLANK)
 if(l){
  for(let i=0;i<11;i++)q.box((i-5)*.195,2.477,.069,.062,.116,1.01,walnut,M.PLANK)
  for(const h of [.722,1.749]){
   q.box(0,h,.023,1.447,.079,.037,shaft,M.PLANK)
   q.box(-.446,h,.065,.488,.05,.026,black,M.IRON)
   q.pole(-.694,.066,h-.071,.137,.031,black,M.IRON)
  }
  q.box(.503,1.487,.041,.119,.13,.031,black,M.IRON)
  q.box(.503,1.377,.086,.037,.206,.055,black,M.IRON)
 }
}

/** @param {number} distance */
function level(distance){
 return distance<.168?.144:distance<.492?.252:distance<.816?.361:sill
}

/** @param {Frame} q @param {Detail} l @param {number} width
 * @param {number} length @param {number} outside */
function steps(q,l,width,length,outside){
 for(const [from,to]of [[-outside,.168],[.168,.492],[.492,.816],[.816,length]]){
  const h=level(from),d=to-from
  if(h===.144)q.flat(0,h,-(to+from)/2,width,d,0xbba98f,M.STONE)
  else{
   q.box(0,h/2,-(to+from)/2,width,h,d,paver,M.BRICKWALK,29)
   if(l){
    q.box(0,h-.032,.018-from,width+.025,.073,.109,tint(paver,1.139),M.BRICKWALK,31)
    for(let i=1;i<9;i++)q.flat((i/9-.5)*width,h+.004,.017-from,.008,.111,0xb69076,M.STONE)
   }
  }
 }
}

const riseZ=-14.869,riseX=79.268,entry=riseZ+22.797
const wicketWidth=1.402,pathWidth=1.64
/** @param {Frame} f @param {Detail} l */
export function court(f,l){
 for(const wall of walls){
  masonry(f,wall,.095,.541,.091,edge)
  masonry(f,wall,.538,.606,.128,rim)
 }
 const west=[57.818,wallZ,left,wallZ,left,-20.816,58.741,-20.816,57.818,-18.091]
 const east=[right,wallZ,...bend.flat(),side-.045,gate+pier,
  eave,gate+pier,eave,-23.65,right,-23.65]
 for(const area of [west,east])f.b.poly([ring(f,area)],bed,loam,M.SOIL)
 const q=f.sub(x,riseZ)
 steps(q,l,pathWidth,entry,.739)
 steps(f.sub(riseX,gate,-pi/2),l,wicketWidth,1.673,.104)
 wicket(f,l)
 const r=rng(65456)
 for(const sign of [-1,1]){
  urn(f.sub(x+sign*1.104,wallZ),l,r)
  if(l){
   const p=f.sub(x+sign*1.186,-18.369)
   clippedBed(p.sub(0,0,pi/2),0,0,3.936,.651,0x4b552e,l,.535,316,bed)
   for(let j=0;j<4;j++)bush(p,sign*.389,bed,(j-2)*.701,.392,.684,0x685f31,r,l)
  }
 }
 for(const [u,v,X,Z,h,w] of rows){
  const p=span(f,u,v,X,Z)
  clippedBed(p,0,0,p.len,h,0x4b542e,l,w,475,bed-.158)
 }
 for(const [s,z,h,w]of standards){
  // Preserve the sheared silhouettes even where there are few leaves.
  f.pole(s,z,bed,h*.68,.048,shaft,M.BARK,.026,6)
  f.ball(s,bed+h*.513,z,w*.894,leaf,M.MOSS,h*.468,w*.893,l===2?12:8)
  if(l){
   for(let j=0;j<(l===2?17:9);j++){
    const a=2.39996*j,t=r.b(.12,.904),y=t*h+bed
    const u=Math.sin(a),v=Math.cos(a),d=w*Math.sqrt(1-((t-.51)*2)**2)
    const p=f.p(s+u*d*.875,y,z+v*d*.879)
    f.b.spray(p,pi/2-a+f.a,.054,w*.628,h*.294,r.b(-.33,.33),
     tint(leaf,r.b(.721,1.126)),M.SHRUB,[u*f.u-v*f.v,.242,u*f.v+v*f.u],.907)
   }
  }
 }
 for(const [s,z,h,w]of columns)cypress(f.sub(s,z),l,h,w,s*1073)
 if(!l)return
 for(let i=0;i<10;i++){
  const s=58.747+.711*i
  bush(f,s,bed,-19.239+r.b(-.21,.111),.441,r.b(.741,1.09),r.pick([0x4b562d,0x4d6024,0x7b703f]),r,l)
  if(l===2)tuft(f,s,bed,-17.766+r.b(-.31,.411),.54,.564,0x786736,r)
 }
 // The hedge conceals all but the upper part of the gallery.
 for(const [s,z] of [[75.12,-26.59],[75.44,-33.61]]){
  for(let j=0;j<6;j++)
   bush(f,s+r.b(-.196,.276),.191+j*.511,z+r.b(-.551,.547),.739,1.168,0x3f5026,r,l)
 }
}

/** @param {Frame<null>} f @param {Obstacles} nav */
export function perimeter(f,nav){
 for(const chain of walls)for(let i=1;i<chain.length;i++){
  const [a,b]=chain[i-1],[c,d]=chain[i]
  const [x,,z]=f.p(a,0,b),[X,,Z]=f.p(c,0,d)
  nav.wall(x,z,X,Z,.122)
 }
 for(const [s,z,,w] of columns)nav.post(f,s,z,w*.184)
 // The walk stays above the yard once it passes between the urns.
 // Keep its exposed edges and the clipped borders solid up to the arch.
 for(const sign of [-1,1]){
  nav.post(f,x+sign*1.104,wallZ,.245)
  nav.rect(f,x+sign*1.186,-18.369,.535,4.551,.027)
 }
 const [a,,b]=f.p(side,0,gate-.923),[A,,B]=f.p(side,0,gate+.923)
 nav.wall(a,b,A,B,.123)
 registerYard(nav,f,[x-pathWidth/2,-22.797,x+pathWidth/2,riseZ+.739],(_,d)=>level(riseZ-d))
 registerYard(nav,f,[riseX-1.673,gate-wicketWidth/2,riseX+.104,gate+wicketWidth/2],s=>level(riseX-s))
}
