// @ts-check
// The deep porch and the irregular bench at 250 Cambridge are both
// accessible from the public sidewalk. Distances run from the west pier.
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {SeatRegistry} from '../types/seating.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,rng,cos,sin,tint} from './palette.js'
import {apron,ash,sidewalk} from './calAshPlan.js'
import {ring} from './willowApproachCraft.js'
import {tuft} from './garden.js'
import {seatRow} from './benches.js'
import {hydrant} from './hydrant.js'
import {sign} from './atlas.js'

export const west=214.299,front=-109.752,width=45.754,depth=26.641
export const porch=.153
export const piers=[
 [.446,.89,1.279],[6.415,.452,.66],[14.035,.67,1.279],[21.655,.638,1.279],
 [29.275,.638,1.279],[36.895,.638,1.279],[45.353,.798,1.279]
]
const f=ash(null).sub(west,front)
export const stoneCourt=apron()
stoneCourt.put(f,[0,1.729,width,1.729,width,-2.17,12.288,-2.17,12.288,-6.05,0,-6.05],
 porch,0x958982,M.STONE)
const gray=0x958980,red=0xbc7056,zinc=0xa7aaaa,chalk=0xd0c8b9
// Top edge of the timber. Two bends either side of the usable lengths
// allow the front of the bench to come round the planting at the wall.
const curves=[[.762,-.928],[.993,-1.204],[1.183,-1.548],[1.292,-1.793],[1.526,-1.916],
 [3.037,-1.916],[3.392,-1.827],[3.676,-1.739],[4.005,-1.693],[4.331,-1.718],
 [4.747,-1.807],[5.064,-1.868],[6.287,-1.868]]
const pairs=[[2.281,-2.145],[5.652,-2.098]]
const strips=[[14.459,21.197],[22.09,28.886],[29.707,32.418]]
const rings=[12.852,33.633]
/** @param {Frame} q @param {Detail} l */
function cobbles(q,l){
 // On the sidewalk the red pavers stop at the three iron tree wells.
 for(const [a,b] of [[0,6.643],[11.707,37.211],[42.707,width]]){
  q.flat((a+b)/2,porch+.003,-.086,b-a,3.631,red,M.BRICKWALK)
  let x=a
  for(const tree of [216.46,232.636,247.067]){
   const t=tree-west
   if(t<a||t>b)continue
   q.flat((x+t-.701)/2,.143,2.24,t-.701-x,1.012,red,M.BRICKWALK)
   x=t+.701
  }
  q.flat((x+b)/2,.143,2.24,b-x,1.012,red,M.BRICKWALK)
 }
 for(const [a,b,c] of [[6.643,11.707,gray],[37.211,42.707,0xb4aa9a]]){
  q.flat((a+b)/2,.148,2.238,b-a,1.013,c,M.STONE)
  q.flat((a+b)/2,porch+.004,-.123,b-a,3.693,c,M.STONE)
 }
 q.flat(9.109,porch+.002,-3.806,4.992,3.639,gray,M.STONE)
 if(!l)return
 for(let i=0;i<12;i++){
  const z=2.313-i*.704
  q.flat(9.175,.159,z,5.017,.009,0x726b64,M.MATTE)
  if(l===2)for(let j=0;j<3;j++)q.flat(6.923+j*1.524+(i%2)*.721,.16,z-.35,.008,.685,0x766e68,M.MATTE)
 }
 const access=q.sub(4.22,2.036)
 for(let i=0;i<2;i++)access.flat(i*.715,.146,0,.678,.459,0x885943,M.IRON)
}
/** @param {Frame} q @param {Detail} l */
function seat(q,l){
 const top=.62,r=rng(250)
 const edge=curves.flat()
 q.b.poly([ring(q,[...edge,6.287,-3.733,.762,-3.733])],.524,0x524033,M.SOIL)
 // Form the curb as one continuous wall, including the exposed end
 // under the last timber. Tangent boxes leave pinholes at the turns.
 const border=[[.762,-3.685],...curves.map(([x,z])=>[x,z-.069]),[6.287,-3.685]]
 for(let i=1;i<border.length;i++){
  const [x,z]=border[i-1],[X,Z]=border[i]
  for(const [b,t,c,m]of /** @type {const} */ ([[.105,.519,0xad9e8b,M.STUCCO],[.519,.554,0x50382a,M.METAL]]))
   q.b.quad(q.p(x,b,z),q.p(X,b,Z),q.p(X,t,Z),q.p(x,t,z),c,m)
 }
 // Join the timber across each turn with a single mitre per board.
 for(let j=0;j<(l?4:1);j++){
  const front=j*.122,back=front+(l?.116:.482),z=top-.066
  const c=tint(0x965931,1.095-.042*j)
  for(let i=1;i<curves.length;i++){
   const [a,b]=curves[i-1],[A,B]=curves[i]
   const fl=q.p(a,top,b-front),fr=q.p(A,top,B-front)
   q.b.quad(fl,fr,q.p(A,top,B-back),q.p(a,top,b-back),c,M.PLANK)
   q.b.quad(q.p(a,z,b-front),q.p(A,z,B-front),fr,fl,tint(c,.87),M.PLANK)
   if(i===1||i===curves.length-1){
    const x=i===1?a:A,u=i===1?b:B
    q.b.quad(q.p(x,z,u-front),q.p(x,z,u-back),q.p(x,top,u-back),q.p(x,top,u-front),c,M.PLANK)
   }
  }
 }
 for(let i=0;i<14;i++){
  const x=1.113+i*.368,z=-2.766+r.b(-.238,.237),c=r.pick([0x87863f,0x6c783e,0x647744,0x987940])
  if(l)tuft(q,x,.513,z,.473,r.b(.308,.537),c,r)
  else q.ball(x,.661,z,.203,c,M.MATTE,.168,.194,5)
 }
}
/** @param {Frame} q @param {Detail} l */
function planters(q,l){
 const r=rng(19234)
 for(const [a,b]of strips){
  const x=(a+b)/2,w=b-a
  q.box(x,.301,-.713,w,.323,1.128,chalk,M.CONCRETE,31)
  q.flat(x,.468,-.718,w-.14,.979,0x573e31,M.SOIL)
  for(let j=a+.287;j<b-.177;j+=.384){
   const z=r.b(-.823,-.587),c=r.pick([0x697642,0x737d58,0x5d6d43,0x967948,0x918955])
   if(l)tuft(q,j,.466,z,.483,r.b(.323,.597),c,r)
   else q.ball(j,.654,z,.214,c,M.MATTE,.189,.238,5)
   if(l===2&&r()<.72){
    for(let i=0;i<4;i++){
     const u=j+r.b(-.13,.13),h=r.b(.302,.647)
     q.pipe([j+.021*i,.515,z],[u,.496+h,z+.18],.007,0x7d7838,M.MATTE,.006,3,false)
     q.pole(u,z+.18,.471+h,.096,.017,0xe6ca93,M.MATTE,.011,5)
    }
   }
  }
 }
 for(let x of rings){
  const y=.531,z=-.614
  for(let j=0,n=l===2?22:12;j<n;j++){
   const a=(j/n-.25)*2*pi,b=((j+1)/n-.25)*2*pi
   q.pipe([x+cos(a)*.369,y+sin(a)*.369,z],[x+cos(b)*.369,y+sin(b)*.369,z],.024,zinc,M.METAL,.024,6,false)
  }
  for(let s of [-1,1])q.box(x+s*.107,.173,z,.136,.029,.12,zinc,M.METAL,31)
 }
}
/** @param {Frame} q @param {Detail} l */
export function forecourt(q,l){
 cobbles(q,l)
 seat(q,l)
 planters(q,l)
 hydrant(q.sub(-.759,2.273,.214,sidewalk),l,0)
 q.box(-.389,.121,2.833,3.745,.059,.139,0xa13b2c,M.CONCRETE,31)
 const pole=q.sub(12.914,2.354)
 pole.pole(0,0,.136,.154,.137,zinc,M.METAL,.108,8)
 pole.pole(0,0,.275,6.395,.086,0x686d6a,M.METAL,.069,10)
 pole.box(-.024,6.534,.418,.082,.127,.903,0x686d6a,M.METAL)
 pole.box(-.024,6.542,1.116,.352,.162,.731,0x6c7270,M.METAL)
 pole.box(-.024,6.456,1.118,.271,.02,.612,0xede5c4,M.GLOW)
 if(!l)return
 for(const x of [1.186,13.183,20.862,28.49,36.046,42.982]){
  const r=q.sub(x,-.287,0,porch)
  r.flat(0,.013,0,.422,.233,zinc,M.IRON)
  for(let k=-3;k<=3;k++)r.flat(k*.051,.016,0,.023,.168,0x3c413e,M.MATTE)
 }
 const fp=q.sub(4.614,-3.528)
 fp.front(0,1.143,0,.652,.225,chalk,M.METAL)
 for(const s of [-1,1])fp.pipe([s*.133,1.136,.004],[s*.133,1.136,.097],.075,0xb44a37,M.METAL,.068,7)
 sign(fp,0,1.317,.009,.442,.086,'F D C',0xb44236)
}
/** @param {Placement} q @param {Obstacles & SeatRegistry} g */
export function courtWalls(q,g){
 g.poly(ring(q,[...curves.flat(),6.287,-3.709,.759,-3.709]),.04)
 for(const [x,z]of pairs)seatRow(g,q.sub(x,z,0,porch),'250 Cambridge',1,.81,.467)
 for(const [a,b]of strips)g.rect(q,(a+b)/2,-.713,b-a,1.128,.034)
 for(let x of rings)g.rect(q,x,-.614,.781,.077,.049)
 g.post(q,-.759,2.273,.198)
 g.post(q,12.914,2.354,.119)
}
