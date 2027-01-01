// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {M,pi,sin,cos} from './palette.js'
import {facet} from './willowApproachCraft.js'
import {axis,spring,archR,threshold,oak,slate,cream,chalk,iron,edgeStone,trim,render,reveal} from './lowellTudorPlan.js'

const glazing=0x495554,glassEdge=0x66635b,blind=0xc0bdb0
// Three hinged sashes, each with small divided lights. q is at
// the centre of the opening on the face of the exterior plaster.
/** @param {Frame} q @param {Detail} l @param {number} w @param {number} h */
function lights(q,l,w,h,n=3,rows=4,shade=.046){
 const W=(w-.077)/n,H=h-.134
 q.front(0,0,.012,w,h,reveal,M.MATTE)
 for(let j=0;j<n;j++){
  const x=(j-(n-1)*.5)*W,s=(j%2?.95:1)*shade
  const pane=W-.085
  q.front(x,0,.026,W-.022,H+.061,glassEdge,M.MATTE)
  q.front(x,-s*.5*H,.032,pane,H*(1-s),glazing,M.WINDOW)
  if(s>.001)q.front(x,H*.5*(1-s),.034,pane,H*s,blind,M.BLINDS)
  if(l){
   for(let k=1;k<rows;k++)q.front(x,H*(k/rows-.5),.041,pane,.022,trim,M.PLANK)
   if(pane>.386)q.front(x,0,.047,.019,H,cream,M.PLANK)
  }
 }
 for(let j=0;j<=n;j++){
  const x=W*(j-n/2)
  q.box(x,0,.041,.069,h,.091,cream,M.PLANK,13)
  if(l===2)q.box(x,0,.089,.035,h-.064,.027,trim,M.PLANK,13)
 }
 for(const s of [-1,1])q.box(0,s*(h*.5-.018),.056,w+.018,.086,.128,trim,M.PLANK,61)
 if(!l)return
 q.box(0,-h*.5-.059,.067,w+.174,.076,.188,chalk,M.CUT_STONE,61)
 q.box(0,h*.5+.043,.047,w+.111,.051,.123,cream,M.PLANK,29)
 if(l===2){
  for(const s of [-1,1]){
   for(let k of [-1,1])q.pole(s*(w*.5-.106),.071,k*(H*.5-.112),.076,.014,edgeStone,M.METAL,.014,6)
  }
 }
}

/** @param {Frame} q @param {Detail} l @param {number} y @param {number} r @param {number} depth @param {number} z @param {number} color */
export function archFrame(q,l,y,r,depth,z,color){
 const n=l===2?20:12
 for(let i=0;i<n;i++){
  const a=pi*i/n,b=pi*(i+1)/n
  /** @param {number} t @param {number} d @param {number} e */
  const p=(t,d,e)=>q.p((r+d*depth/2)*cos(t),y+(r+d*depth/2)*sin(t),z+e*depth*.367)
  q.b.quad(p(a,-1,1),p(a,1,1),p(b,1,1),p(b,-1,1),color,M.PLANK)
  q.b.quad(p(a,-1,-1),p(b,-1,-1),p(b,1,-1),p(a,1,-1),color,M.PLANK)
  q.b.quad(p(a,-1,-1),p(a,-1,1),p(b,-1,1),p(b,-1,-1),color,M.PLANK)
  q.b.quad(p(a,1,1),p(a,1,-1),p(b,1,-1),p(b,1,1),color,M.PLANK)
 }
}
/** @param {Frame} f @param {Detail} l */
function entry(f,l){
 const q=f.sub(axis,1.915)
 q.arch(0,.107,0,archR*2+.056,spring+archR-.063,reveal,M.MATTE,20)
 q.arch(0,threshold,.093,1.129,spring+archR-threshold-.086,oak,M.PLANK,18)
 for(const s of [-1,1])q.box(s*.609,1.299,.117,.081,1.67,.136,iron,M.PLANK,13)
 archFrame(q,l,spring,.61,.104,.125,iron)
 if(l){
  for(let j=-3;j<=3;j++){
   const x=j*.139,h=spring-threshold+Math.sqrt(.558**2-x**2)
   q.front(x,threshold+h*.5,.099,.016,h,0x392d28,M.MATTE)
  }
  q.box(0,.739,.118,1.102,.123,.052,0x462e24,M.PLANK,61)
  q.box(.418,1.464,.127,.065,.205,.045,0x42372d,M.METAL,61)
  q.pipe([.418,1.465,.139],[.418,1.465,.212],.022,edgeStone,M.METAL,.046,9)
 }
 for(const s of [-1,1])q.box(s*.694,1.327,.594,.06,1.614,.07,cream,M.STUCCO,13)
 archFrame(q,l,spring,.692,.073,.604,cream)
 q.box(0,3.322,.596,.114,.287,.076,iron,M.METAL,61)
 q.box(0,3.338,.743,.144,.224,.125,0xf8dd9e,M.GLOW,15)
 q.pipe([0,3.413,.601],[0,3.49,.733],.022,iron,M.METAL,.023,7)
 for(const s of [-1,1]){
  q.box(0,3.336+s*.124,.743,.181,.044,.171,iron,M.METAL,63)
  if(l)q.box(.068*s,3.339,.806,.014,.216,.016,iron,M.METAL,15)
 }
}
/** @param {Frame} f @param {Detail} l */
function lowBay(f,l){
 const q=f.sub(7.42,1.428)
 q.box(0,1.615,.322,2.347,3.18,.724,render,M.STUCCO,13)
 q.box(0,3.181,.38,2.519,.163,.816,trim,M.PLANK,61)
 // The hip ridge dies into the steep long plane just beyond the eave.
 facet(q,[-1.279,.829,1.279,.829,0,-.291],
   /** @param {number} _ @param {number} z */ (_,z)=>3.266+(.829-z)*.866,slate,M.ROOF,.056)
 for(const s of [-1,1]){
  facet(q,[s*1.279,.829,s*1.279,-1.219,0,-1.219,0,-.291],
   /** @param {number} x */ x=>4.236-(x*s)*.7584,slate,M.ROOF,.053)
  q.beam([0,4.244,-.291],[s*1.286,3.26,.832],.057,.074,slate,M.ROOF)
  lights(q.sub(s*1.174,.367,-s*pi*.5,1.968),l,.438,1.842,1,4)
 }
 lights(q.sub(0,.684,0,1.921),l,2.078,2.078,3,4,.168)
}

/** @param {Frame} f @param {Detail} l */
export function windows(f,l){
 entry(f,l)
 lowBay(f,l)
 // Staggering visible from Lowell. The upstairs group sits on the axis
 // of the gable while the first floor lies further toward the oak.
 lights(f.sub(14.862,2.507,0,5.066),l,2.167,1.437,3,4,.108)
 lights(f.sub(15.86,2.507,0,1.986),l,2.206,1.493,3,4,.04)
 lights(f.sub(4.701,1.452,0,2.135),l,.854,.919,2,2,.081)
 lights(f.sub(9.614,1.452,0,2.12),l,.801,.923,2,2,.047)
 const vent=f.sub(14.892,2.511)
 vent.front(0,6.984,.009,.353,.479,chalk,M.WEATHERING_STEEL)
 if(l)for(let k=-3;k<=3;k++)vent.front(0,6.98+k*.061,.018,.302,.032,cream,M.PLANK)
 for(let s of [-1,1])if(l)vent.box(s*.211,6.981,.029,.062,.546,.062,trim,M.PLANK,13)
 const side=f.sub(3.391,-1.768,pi*.5)
 side.arch(0,3.861,.027,1.061,1.682,trim,M.STUCCO,12)
 side.arch(0,3.932,.042,.894,1.541,glazing,M.WINDOW,12)
 if(l){
  side.box(0,4.703,.07,.045,1.538,.047,trim,M.PLANK,13)
  side.box(0,3.865,.081,1.228,.102,.168,trim,M.CUT_STONE,61)
  for(const y of [4.29,4.66,5.031])side.box(0,y,.066,.901,.026,.019,chalk,M.PLANK,49)
 }
 if(!l)return
 // Estimate the side and rear openings from the front proportions.
 for(const z of [-.35,-2.381])lights(f.sub(18.245,z,-pi*.5,1.965),l,1.207,1.459,2,4,.3)
 lights(f.sub(19.471,-6.624,-pi*.5,5.178),l,1.382,1.52,2,4,.181)
 for(const z of [-10.897,-14.331,-17.69,-20.615]){
  lights(f.sub(15.668,z,pi*.5,1.648),l,1.378,1.566,2,4,.225)
 }
 for(const z of [-.091,-2.214])lights(f.sub(3.391,z,pi*.5,1.841),l,.836,1.225,2,3,.342)
 lights(f.sub(13.581,-24.191,pi*.5,4.223),l,.947,1.117,2,3,.23)
 for(const x of [5.372,7.985])lights(f.sub(x,-3.365,pi,1.977),l,1.62,1.377,2,3,.403)
 for(const x of [11.347,14.112])lights(f.sub(x,-9.18,pi,2.028),l,1.873,1.667,3,4,.16)
}
