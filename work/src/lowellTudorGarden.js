// @ts-check
/** @import {Obstacles} from './obstacles.js' */
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {M,rng,cos,sin,tint} from './palette.js'
import {bush,gardenTree,tuft} from './garden.js'
import {hedge} from './calYaleLots.js'
import {fence} from './calYaleEastBlockDetail.js'
import {lot,axis,edgeStone} from './lowellTudorPlan.js'

// The dense western hedge and the gate beneath it enclose the older
// side path. Its line is independent of the angle of the drive.
const slats=[
 [-1.349,14.773,-1.351,-29.839,1.812,0x776042],
 [-1.34,-29.859,21.223,-29.856,1.859,0x675039],
 [21.246,-29.826,21.287,10.384,1.723,0x70553b],
 [-1.328,.081,3.384,.097,1.699,0x70543a]
]
const shrubs=[
 [-.772,14.033,-.735,7.021,.86,1.171],
 [-.649,6.828,-.607,-3.626,1.105,2.434],
 [3.614,2.654,7.023,2.632,.907,1.055],
 [7.548,2.734,10.291,2.783,.892,1.155],
 [10.378,2.996,10.525,4.186,.964,1.709],
 [13.634,3.009,17.715,3.088,.966,.942],
 [17.941,3.181,17.991,3.683,1.034,1.354],
 [20.214,4.089,20.226,1.064,1.449,3.042],
 [20.415,-2.469,20.378,-14.671,.919,2.427],
 [20.358,-19.86,20.297,-28.842,1.02,2.311],
 [19.794,-29.134,.249,-29.151,1.129,1.381],
 [-.63,-28.987,-.601,-21.445,.989,1.947],
 [.438,-21.513,.514,-11.188,1.731,2.283],
 [1.404,-10.409,3.144,-10.38,.956,.783]
]
const accentX=4.923,accentZ=13.176
const squares=[-20.049,-15.445]
/** @param {Obstacles} g */
export function gardenWalls(g){
 const f=lot(null)
 for(const [x,z,X,Z,h,c]of slats)fence(f,0,g,x,z,X,Z,h,c,.114,.008)
 for(const [x,z,X,Z,w,h]of shrubs)hedge(f,g,0,x,z,X,Z,w,h,.113)
 g.post(f,accentX,accentZ,.253)
 g.post(f,8.993,-11.759,.109)
 g.post(f,1.901,-24.364,.155)
 for(const x of [axis-1.305,axis+1.322])g.post(f,x,3.448,.436)
 for(const z of squares)g.rect(f,12.614,z,2.853,2.815,.05)
}
/** @param {Frame} f @param {Detail} l */
function myrtle(f,l){
 const q=f.sub(accentX,accentZ)
 const R=rng(42741),c=0xa37e5c
 gardenTree(q,0,0,6.853,2.286,0xac6338,172334,l,0,true)
 if(!l)return
 // Pale stems fork near the ground and are well separated above the
 // top of the fence, particularly when seen from the west.
 for(let j=0;j<6;j++){
  const a=j*2.398,dx=cos(a),dz=sin(a)
  const b=.133+R.b(0,.081),d=R.b(.433,.717),h=R.b(1.313,2.225)
  const tone=tint(c,R.b(.757,1.139))
  q.pipe([dx*b,.117,dz*b],[dx*d,h,dz*d],.07,tone,M.BARK,.049,6)
  q.pipe([dx*d,h,dz*d],[dx*d*1.419,3.637,dz*d*1.263],.049,tone,M.BARK,.023,6)
  if(l===2)q.pipe([dx*d,h,dz*d],[dx*d-.288,3.852,dz*d+.171],.036,c,M.BARK,.014,5)
 }
}
/** @param {Frame} f @param {Detail} l */
function courtyard(f,l){
 const R=rng(11238)
 for(const z of squares){
  const q=f.sub(12.614,z)
  q.box(0,.176,0,2.719,.141,2.687,0x615139,M.SOIL,31)
  for(let k=0;k<4;k++){
   const t=q.sub(0,0,k*Math.PI/2)
   t.box(0,.195,1.373,k%2?2.666:2.825,.169,.079,edgeStone,M.CUT_STONE,49)
   hedge(t,null,l,-1.047,1.136,1.027,1.146,.427,.506,.222)
  }
  if(l)for(let j=0;j<6;j++){
   const x=.578*cos(j*2.4),v=.61*sin(j*2.4)
   bush(q,x,.202,v,.433,R.b(.418,.781),R.pick([0x6e843d,0x928539,0x546a38]),R,1)
  }
 }
 // Behind the terrace the paving ends under the western canopy.
 gardenTree(f,8.993,-11.759,3.956,1.368,0x8f873d,16666,l,0,true)
 gardenTree(f,1.901,-24.364,6.672,2.306,0x5f713d,26608,l,0,true)
}
/** @param {Frame} f @param {Detail} l */
function yardGate(f,l){
 // A wicket within the older fence spans the end of the service walk.
 const q=f.sub(1.993,.092,-.0034),oak=0x816547,strap=0x3f3930
 for(const s of [-1,1]){
  q.box(.944*s,.973,.032,.093,1.695,.082,oak,M.PLANK,31)
  q.box(.944*s,1.833,.029,.122,.043,.124,0x897154,M.PLANK,31)
  q.box(.848*s,.98,.033,.073,1.59,.057,0x906e4e,M.PLANK,15)
 }
 for(const y of [.358,1.557]){
  q.box(0,y,.047,1.642,.076,.041,oak,M.PLANK,51)
  if(!l)continue
  q.box(-.746,y,.079,.474,.048,.024,strap,M.METAL,61)
  q.pole(-.89,.081,y-.056,.114,.018,strap,M.METAL,.018,6)
  if(l===2)for(const x of [-.949,-.786,-.577])
   q.box(x,y,.093,.013,.015,.008,0x6b594a,M.METAL,61)
 }
 if(l){
  q.box(.834,.997,.078,.081,.2,.041,strap,M.METAL,61)
  q.box(.887,1.011,.106,.187,.03,.028,0x635343,M.METAL)
 }
}
/** @param {Frame} f @param {Detail} l */
export function garden(f,l){
 for(const [x,z,X,Z,h,c]of slats)fence(f,l,null,x,z,X,Z,h,c,.114+(x+2)*.0001+(z+30)*.0002,.011)
 for(const [x,z,X,Z,w,h]of shrubs)hedge(f,null,l,x,z,X,Z,w,h,.113)
 yardGate(f,l)
 myrtle(f,l)
 courtyard(f,l)
 for(const x of [axis-1.305,axis+1.322]){
  f.pole(x,3.448,.112,1.514,.447,0x38532b,M.MOSS,.066,l?9:6)
 }
 if(!l)return
 const R=rng(92126)
 for(const x of [axis-1.305,axis+1.322]){
  bush(f,x,.146,3.45,.41,.946,0x46592c,R,l)
  bush(f,x,.721,3.44,.273,.572,0x43512b,R,l)
 }
 for(const [a,b]of [[3.369,10.824],[14.18,21.139]]){
  f.flat((a+b)*.5,.116,15.669,b-a,.791,0x594934,M.SOIL)
  for(let x=a+.145;x<b-.099;x+=R.b(.287,.532)){
   const z=R.b(15.459,15.875)
   bush(f,x,.104,z,.244,R.b(.154,.368),R.pick([0x546735,0x666b36,0x414f26]),R,1,
     R()>.681?0xe1da93:0)
   if(l===2)tuft(f,x+.085,.126,z+.231,.327,.283,0x577441,R)
  }
 }
}
