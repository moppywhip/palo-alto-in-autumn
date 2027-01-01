// @ts-check
// Angled stalls on the four aisles, including the hatch pairs on
// Cambridge and the interrupted rows at the transfer. All stall and
// car coordinates are horizontal projections in the Ash frame.
/** @import {Frame} from './mesh.js' */
/** @import {Placement,Detail,Point} from '../types/geometry.js' */
/** @import {BodySlot,ParkedCar,LotRegistry} from '../types/parking.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,cos,sin,rng,abs} from './palette.js'
import {specs,paint} from './motors.js'
import {ash} from './calAshPlan.js'
import {accessBadge} from './calBirchGaragePark.js'
import {road,mid,slab} from './calThompsonPlan.js'
import {deckMark,charging} from './calThompsonPaint.js'

/** @typedef {{k:number,x:number,z:number,a:number,dx:number,dz:number,n:number,
 *  fill:number[],access:boolean,electric:boolean}} Row */
const left=pi-.528,right=-.532,north=-pi/2,south=pi/2
/** @type {Row[]} */
const rows=[]
/** @param {number} k @param {number} x @param {number} z @param {number} a
 *  @param {number} gap @param {number} n @param {number[]} fill */
function row(k,x,z,a,gap,n,fill,access=false,electric=false){
 const across=abs(sin(a))>.7
 rows.push({k,x,z,a,n,fill,dx:across?gap:0,dz:across?0:gap,access,electric})
}
// GB. Each pair is separated by a blue striped access aisle.
const pairs=[160.734,168.905,177.076]
for(let x of pairs){
 row(0,x,-88.595,north-.429,3.172,1,[],true)
 row(0,x+4.999,-88.595,north-.429,3.172,1,[],true)
}
row(0,185.341,-88.619,north-.481,3.023,10,[0,2,3,5,6,7,9])
row(0,159.654,-78.502,south+.239,2.417,10,[0,1,2,4,6,8])
row(0,191.151,-78.512,south+.239,2.429,10,[1,2,3,5,7,8])
// GA. Keep the throat of the crossover open between the inner rows.
row(0,159.364,-71.842,north+.253,2.425,10,[1,2,3,5,7])
row(0,190.915,-71.843,north+.253,2.433,10,[1,2,3,5,7])
row(0,160.127,-61.562,south-.491,3.026,18,[0,1,2,3,5,6,9,12,13,15,16])
row(0,151.067,-85.763,left,3.012,8,[0,1,3,4])
row(0,220.71,-85.524,right,3.011,8,[0,2,3,5],false,true)
// Upper circuit. The panels conceal most of these lines today.
// The county image taken before installation shows the double stripes.
row(1,153.798,-88.518,north-.514,2.841,23,[0,3,6,8,10,11,15,17,21])
row(1,159.48,-78.694,south+.262,2.644,9,[0,1,4,5,7])
row(1,192.623,-78.617,south+.262,2.675,9,[0,2,3,7])
row(1,160.573,-71.933,north+.276,2.549,21,[1,3,4,5,10,13,14,16,18])
row(1,155.539,-61.48,south-.49,2.949,23,[0,2,3,6,8,11,13,15,17,20])
row(1,151.009,-84.389,left,3.044,7,[0,3,4,5])
row(1,220.75,-84.577,right,3.034,7,[1,2,4,5])

const city=ash(null),rand=rng(275003)
const bodies=/** @type {const} */([0,0,1,2,3,4,5,6,8,9,10,11])
/** @typedef {{k:number,x:number,z:number,a:number,t:BodySlot,park:ParkedCar}} Space */
/** @type {Space[]} */
export const deckCars=[]
export const stallCount=[0,0]
for(const {k,x,z,a,dx,dz,n,fill,electric} of rows){
 stallCount[k]+=n
 for(let j of fill){
  const X=x+dx*j+rand.b(-.044,.044),Z=z+dz*j+rand.b(-.05,.051)
  const yaw=a+rand.b(-.025,.027)+(rand()<.112?pi:0)
  const q=city.sub(X,Z,yaw)
  const t=electric&&j===0?10:rand.pick(bodies)
  const [,w,,axle]=specs[t]
  let y=0,bank=0,pitch=0
  for(const r of [-1,1])for(const s of [-1,1]){
   const u=r*axle*.5,v=s*w*.42
   const contact=road(k,X+u*cos(yaw)-v*sin(yaw),Z+u*sin(yaw)+v*cos(yaw))
   y+=contact*.25
   bank+=contact*s/(1.68*w)
   pitch+=contact*r/(2*axle)
  }
  deckCars.push({k,x:X,z:Z,a:yaw,t,park:[q.x,q.z,q.a,t,rand.pick(paint),y+.004,pitch,bank]})
 }
}
/** @param {LotRegistry} world */
export function addCars(world){
 for(const {park} of deckCars)world.lotCars.push(park)
}
/** @param {Placement} f @param {Obstacles} g @param {number} layer */
export function carWalls(f,g,layer){
 for(const {x,z,a,t,k} of deckCars)if(k===layer){
  const [l,w]=specs[t]
  g.rect(f.sub(x,z,a),0,0,l-.128,w-.069,.079)
 }
 if(!layer)for(const z of [-85.489,-79.447])g.rect(f,223.379,z,.458,.414,.05)
}
/** @param {Frame} f @param {Detail} l */
export function striping(f,l){
 if(!l)return
 for(const {k,x,z,a,n,access,dx,dz} of rows){
  const c=access?0x486f9f:0xdedccd
  for(let i=0;i<=n;i++){
   const u=x+dx*(i-.5),v=z+dz*(i-.5)
   const d=(i===0||i===n)?0:k?.116:0
   if(!access||i||!pairs.slice(1).includes(x))for(let shift of d?[-d,d]:[0]){
    deckMark(f,k,u-shift*sin(a),v+shift*cos(a),a,4.917,d?.056:.082,c,access?.012:dz?.015:.009)
   }
   if(i===n)continue
   const X=x+dx*i,Z=z+dz*i
   if(access){
    accessBadge(f.sub(X,Z,a+pi*.5,slab),0)
    if(pairs.includes(X)){
     for(let j=0;j<7;j++)deckMark(f,k,X+3.362-j*.288,Z+1.913-j*.653,a+1.984,1.46,.103,c,.017)
    }
   }
   if(l<2)continue
   const stopU=X+cos(a)*2.164,stopV=Z+sin(a)*2.164
   const side=.759
   const A=stopU+sin(a)*side,B=stopV-cos(a)*side
   const C=stopU-sin(a)*side,D=stopV+cos(a)*side
   f.beam([A,road(k,A,B)+.058,B],[C,road(k,C,D)+.058,D],.123,.167,0xb0a999)
  }
 }
 for(let k of [0,1]){
  for(let [u,v,d]of [[171.647,-83.564,pi],[203.408,-83.561,pi],[171.074,-66.651,0],
                     [204.725,-66.73,0],[156.091,-74.952,south],[215.682,-74.913,north]]){
   arrow(f,k,u,v,d)
  }
 }
 arrow(f,0,mid,-67.158,north)
 charging(f,l)
}
/** @param {Frame} f @param {number} k @param {number} x @param {number} z @param {number} a */
function arrow(f,k,x,z,a){
 deckMark(f,k,x,z,a,1.726,.28,0xe9e5d8,.019)
 /** @param {number} u @param {number} v @returns {Point} */
 const p=(u,v)=>{
  const X=x+cos(a)*u-sin(a)*v,Z=z+sin(a)*u+cos(a)*v
  return f.p(X,road(k,X,Z)+.02,Z)
 }
 f.b.tri(p(.881,-.568),p(.881,.568),p(1.981,0),0xf2eee5,M.WHITELINE)
}
