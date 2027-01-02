// @ts-check
// White plaster courtyard with an olive at the return, a line of trees
// pruned up above the wall, and the tall paired wooden leaves in a recess
// just short of the tree on the shared property line.
/** @import {Frame} from './mesh.js' */
/** @import {Detail,PlanPoint} from '../types/geometry.js' */
/** @import {Yard} from './castillejaLots.js' */
import {southgatePost} from './southgateParking.js'
import {strapLeaves} from './straps.js'
import {M,pi,rng,tint} from './palette.js'
import {closedGate} from './castillejaLots.js'
import {masonry} from './boundaryWall.js'
import {gardenTree,bush,tuft} from './garden.js'
import {screen} from './southgateScreens.js'
import {cypress} from './eastHomePorches.js'

const wall=0xede2c8,pale=0xf0e7d5,bronze=0x51433b,metal=0x35302b
const gateX=13.431,d=-6.227,half=1.753
/** @type {PlanPoint[][]} */
const lengths=[
 [[-2.711,-7.043],[-2.173,-7.043],[-.531,-3.899],[11.483,-3.899],[11.608,d]],
 [[15.252,d],[15.479,-5.765],[17.447,-5.765],[17.664,-6.648]]
]
/** @type {PlanPoint[]} */
const trees=[[1.195,-3.581],[3.332,-3.586],[5.638,-3.621],[7.774,-3.598],[9.974,-3.582],
 [15.643,-5.445],[16.258,-5.424],[16.878,-5.472]]

/** @param {Frame} q @param {Detail} l */
function archedLeaves(q,l){
 const clear=.176,sides=l===2?15:l?10:5
 /** @param {number} x */
 const top=x=>1.976+.347*(1-(x/half)**2)
 const r=rng(682)
 // The two crests line up over the centre seam. The gate boards follow
 // their curved cap rather than poking through it at the hinges.
 for(const s of [-1,1]){
  for(let i=0;i<sides;i++){
   const a=s*(.014+(half-.038)*i/sides),b=a+s*((half-.038)/sides-(l?.006:0))
   const x=Math.min(a,b),X=Math.max(a,b),y=top(x),Y=top(X)
   const c=tint(0x834731,r.b(.903,1.063))
   q.b.quad(q.p(x,clear,.033),q.p(X,clear,.033),q.p(X,Y,.033),q.p(x,y,.033),c,M.VERTICAL_SIDING)
   q.b.quad(q.p(X,clear,-.025),q.p(x,clear,-.025),q.p(x,y,-.025),q.p(X,Y,-.025),c,M.VERTICAL_SIDING)
   q.beam([x,y,.012],[X,Y,.012],.057,.099,0x74402d,M.PLANK)
  }
  for(const x of [.064,half-.088])q.box(x*s,1.064,.014,.098,1.837,.094,0x6d412f,M.PLANK)
  q.box((half+.05)*s,1.062,0,.119,1.928,.174,bronze,M.PLANK)
  if(!l)continue
  for(const h of [.411,1.718]){
   q.box(s*(half-.216),h,.073,.452,.074,.023,metal,M.IRON)
   q.box(s*half*.5,h,-.068,half-.067,.112,.093,bronze,M.PLANK)
   if(l===2){
    q.pole(s*half,.091,h-.082,.164,.031,metal,M.METAL)
    for(let j=0;j<3;j++)q.ball(s*(half-.09-j*.138),h,.094,.016,0x716253,M.METAL)
   }
  }
  q.beam([s*(half-.137),.478,-.071],[s*.112,1.683,-.071],.087,.078,bronze,M.PLANK)
  q.box(s*.118,1.071,.075,.067,.247,.064,metal,M.METAL)
  if(l===2)q.box(s*.118,1.057,.116,.038,.165,.034,0x6e5c47,M.METAL)
 }
}

/** @param {Frame} q @param {Detail} l */
function clipped(q,l){
 // The first metre of each cypress is bare trunk above a ring of
 // underplanting. The point cloud separates the two narrow crowns.
 for(const [x,z,h,r,key]of [[-9.915,-5.992,7.821,.575,4801],[-6.517,-6.058,8.517,.537,4812]]){
  q.pole(x,z,.087,1.894,.138,0x6d5845,M.BARK,.115,8)
  cypress(q.sub(x,z,0,1.136),l,h-1.136,r,key)
 }
}

/** @param {Frame} f @param {Detail} l */
function planting(f,l){
 clipped(f,l)
 if(!l)return
 const r=rng(49884)
 f.flat(-8.442,.123,-4.969,6.671,3.296,0x6b4d3c,M.SOIL)
 f.flat(-2.115,.121,-5.029,2.962,3.411,0x6e4d37,M.SOIL)
 f.flat(5.497,.126,-3.582,11.928,.659,0x654632,M.SOIL)
 f.flat(9.618,.118,-.802,3.337,1.637,0x6a4e37,M.SOIL)
 f.flat(16.674,.12,-4.985,2.794,3.252,0x664733,M.SOIL)
 for(const [i,[x,z]]of trees.entries()){
  const broad=i<5
  gardenTree(f,x,z,broad?r.b(4.152,5.507):r.b(3.12,3.659),
   broad?1.621:.854,r.pick([0x547031,0x425b28,0x4f6d35]),1743+3*i,l)
 }
 gardenTree(f,-2.241,-4.893,5.197,1.728,0x7a864c,1639,l,0,true)
 for(const [x,z,h] of [[-11.236,-5.441,.939],[-10.227,-4.964,.551],[-8.587,-4.959,.852],
  [-7.722,-5.287,.864],[-7.277,-4.532,.457],[-6.265,-4.919,.895],[-5.605,-5.274,.76],
  [-2.935,-5.869,.872],[-1.58,-4.571,1.056],[.124,-8.674,1.22],[.859,-9.881,.79]]){
  bush(f,x,.144,z,r.b(.532,.931),h,r.pick([0x425a2a,0x4e7034,0x576932]),r,l)
 }
 const leaves=l===2?strapLeaves:tuft
 for(let x=8.46;x<11.12;x+=.531)for(let z of [-.436,-1.151])
  leaves(f,x+r.b(-.133,.14),.123,z,1.005,r.b(.687,.913),0x37572b,r)
 for(let x=1.368;x<10.91;x+=.868)
  bush(f,x,.138,-4.614,.641,r.b(.701,1.165),0x446627,r,l)
 // Low stone edging follows the inside of the walk and the two steps.
 for(let j=0;j<15;j++){
  const x=-11.573+.419*j
  f.ball(x,.165,-3.416,.217,0xa2977d,M.STONE,.112,.153,5)
  if(j%2===1)tuft(f,x,.137,-3.823,.473,.39,0x617237,r)
 }
 for(let z=-7.083;z> -14;z-=.916)
  bush(f,16.855,.132,z,.646,r.b(1.611,2.281),0x405b2f,r,l)
}

/** @param {Frame|Frame<null>} f @param {Detail} l @param {Yard|null} nav */
export function courtyard(f,l,nav){
 const r=rng(49899)
 screen(f,l,nav,r,-12.819,-23.739,17.561,-21.38,1.814,0x7b573f)
 screen(f,l,nav,r,-12.778,-6.424,-10.856,-6.849,1.895,0x74604b,[.483,1.153])
 if(nav){
  for(const chain of lengths)for(let j=1;j<chain.length;j++){
   const [a,b]=chain[j-1],[c,t]=chain[j]
   const [x,,z]=f.p(a,0,b),[X,,Z]=f.p(c,0,t)
   nav.wall(x,z,X,Z,.101)
  }
  closedGate(f,nav,gateX,d,half,.077)
  for(const [x,z]of trees)nav.post(f,x,z,.087)
  nav.post(f,-9.915,-5.992,.143)
  nav.post(f,-6.517,-6.058,.139)
  nav.post(f,-2.241,-4.893,.109)
  nav.post(f,-6.999,-.586,.044)
  return
 }
 const q=/** @type {Frame} */(f)
 for(const chain of lengths){
  masonry(q,chain,.082,1.723,.094,wall)
  masonry(q,chain,1.721,1.802,.121,pale)
 }
 southgatePost(q.sub(-6.999,-.586,pi/2),l)
 archedLeaves(q.sub(gateX,d),l)
 planting(q,l)
}
