// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {M,pi} from './palette.js'
import {front,pass,ra,spring,entry,sill,iron,oak,bead,stone,pale,metal,wall,shadow} from './lowellIvoryPlan.js'
import {gable} from './lowellIvoryRoof.js'
import {archFrame} from './lowellTudorWindows.js'

const glass=0x405252,blind=0xc6bda6
/**
 * Each upper sash has a narrower inner bevel. On the first storey a
 * broad cross rail separates the little transoms from the larger panes.
 * @param {Frame} q @param {Detail} l @param {number} width
 * @param {number} height @param {number} n
 */
export function casements(q,l,width,height,n,transom=false,lowering=.12){
 const H=height-.122,w=(width-.078)/n,pane=w-.076
 const cut=H*(transom?.648:1)
 q.front(0,0,.012,width,height,shadow,M.MATTE)
 for(let j=0;j<n;j++){
  const x=(j-(n-1)*.5)*w,h=H*(1-lowering*(1-(j%3)*.055))
  q.front(x,(h-H)*.5,.033,pane,h,glass,M.WINDOW)
  if(lowering>.01)q.front(x,h*.5,.037,pane,H-h,blind,M.BLINDS)
  if(l){
   q.front(x,0,.052,.019,H,bead,M.PLANK)
   const rows=height>=1.303&&!transom?4:3
   for(let i=1;i<rows;i++)q.front(x,-H*.5+cut*i/rows,.051,pane,.021,pale,M.PLANK)
   if(transom){
    q.box(x,cut-H/2,.046,w,.075,.072,bead,M.PLANK,49)
    q.front(x,cut*.5,.054,pane,.024,bead,M.PLANK)
   }
  }
 }
 for(let j=0;j<=n;j++){
  const x=(j-.5*n)*w
  q.box(x,0,.036,.071,height,.106,bead,M.PLANK,13)
  if(l===2)q.box(x,0,.089,.034,H,.041,pale,M.PLANK,13)
 }
 for(const s of [-1,1]){
  q.box(0,s*(height*.5-.018),.059,width+.022,.087,.145,bead,M.PLANK,61)
  if(l===2&&n>1)q.box(.5*w*s*n,-.094,.112,.071,.021,.035,metal,M.METAL)
 }
 q.box(0,-height*.5-.052,.063,width+.133,.077,.188,pale,M.CUT_STONE,61)
 if(l)q.box(0,height*.5+.033,.052,width+.104,.055,.124,wall,M.PLANK,61)
}
/** @param {Frame} f @param {Detail} l */
function portico(f,l){
 const q=f.sub(entry,front)
 // Tall triangular pediment on two open groups of narrow sticks.
 // The dark recess between these groups frames the front door.
 gable(q,l,[[-1.614,3.209],[0,5.036],[1.614,3.209]],1.632,-.074,.133,false,3.071)
 q.box(0,3.059,.727,3.024,.178,1.869,pale,M.PLANK,63)
 q.box(0,2.933,1.547,2.849,.124,.169,bead,M.PLANK,61)
 q.box(0,1.809,.021,1.578,2.462,.105,shadow,M.PLANK,13)
 q.box(0,1.737,.084,1.088,2.283,.063,oak,M.PLANK,61)
 q.front(0,2.347,.129,.812,.721,glass,M.WINDOW)
 q.box(0,2.837,.094,1.483,.132,.163,pale,M.PLANK,61)
 for(const s of [-1,1]){
  const t=q.sub(s*1.011,1.467)
  t.box(0,.729,0,.723,.318,.332,pale,M.STUCCO,15)
  t.box(0,.883,0,.772,.093,.39,bead,M.PLANK,31)
  t.box(0,2.844,.006,.721,.097,.285,bead,M.PLANK,47)
  for(const x of [-.294,-.098,.098,.294]){
   t.box(x,1.878,0,.092,1.923,.143,wall,M.PLANK,15)
   if(l===2)t.box(x,1.893,.066,.054,1.818,.022,bead,M.PLANK,13)
  }
  q.box(s*.642,1.719,.106,.142,2.282,.141,wall,M.PLANK,13)
  if(l){
   for(const y of [1.058,1.663]){
    q.front(.219*s,y,.123,.381,.532,0x76513c,M.PLANK)
    q.front(.223*s,y,.13,.319,.46,oak,M.PLANK)
   }
   q.front(s*.14,2.346,.139,.032,.72,pale,M.PLANK)
   q.front(0,2.342+.135*s,.142,.823,.028,bead,M.PLANK)
  }
 }
 if(l){
  q.pipe([.407,1.592,.111],[.407,1.592,.22],.021,0x957652,M.METAL,.054,9)
  // Warm light below the projecting roof. It remains recessed even
  // from the low diagonal view along the front hedge.
  q.pole(.023,.819,2.713,.331,.017,iron,M.METAL,.018,6)
  q.pole(.023,.819,2.54,.201,.104,0xe7d69c,M.GLOW,.089,7)
  for(const y of [2.511,2.739])q.pole(.023,.819,y,.035,.118,iron,M.METAL,.106,7)
 }
}
/** @param {Frame} f @param {Detail} l */
function arch(f,l){
 const q=f.sub(pass,front-.577)
 q.arch(0,.081,0,ra*2+.057,spring+ra-.045,shadow,M.STUCCO,19)
 q.arch(0,.189,.024,ra*2-.067,spring+ra-.227,0x514b40,M.PLANK,17)
 archFrame(q,l,spring,ra,.074,.582,pale)
 for(const s of [-1,1]){
  q.box(s*ra,1.148,.581,.075,1.856,.074,pale,M.PLANK,13)
  q.box(s*ra,2.06,.587,.127,.079,.107,stone,M.CUT_STONE,61)
 }
 if(!l)return
 for(let j=-4;j<=4;j++){
  const x=.132*j,h=spring+Math.sqrt((ra-.069)**2-x*x)
  q.front(x,(h+.192)*.5,.03,.013,h-.192,iron,M.MATTE)
 }
 for(const y of [.585,1.824])q.box(-.434,y,.067,.489,.065,.051,iron,M.METAL,61)
 q.box(.494,1.206,.067,.185,.079,.061,iron,M.METAL,61)
}
// The rear wall is partly hidden in the view down the garage drive.
// Repeat the small panes above the border and the steps to the court.
/** @param {Frame} f @param {Detail} l */
function courtEntry(f,l){
 const q=f.sub(12.223,-6.682,pi)
 for(const x of [13.047,16.702]){
  casements(f.sub(x,-6.682,pi,4.489),l,1.635,1.391,3,false,x>15?.196:.409)
 }
 q.box(0,1.533,.02,1.162,2.312,.088,shadow,M.MATTE,13)
 q.front(0,1.582,.07,1.002,2.125,pale,M.PLANK)
 q.front(0,1.957,.084,.803,1.138,glass,M.WINDOW)
 for(const s of [-1,1]){
  q.box(.561*s,1.556,.08,.111,2.313,.128,wall,M.PLANK,13)
  q.front(.21*s,.974,.082,.344,.596,bead,M.PLANK)
  if(l)q.front(.135*s,1.959,.096,.029,1.127,bead,M.PLANK)
 }
 q.box(0,2.691,.098,1.314,.132,.241,bead,M.PLANK,61)
 if(l){
  for(const y of [1.663,1.947,2.231])q.front(0,y,.093,.798,.031,bead,M.PLANK)
  q.pipe([.414,1.342,.056],[.414,1.342,.169],.036,iron,M.METAL,.045,9)
  q.box(.82,2.251,.06,.157,.223,.128,iron,M.METAL,63)
  q.pole(.82,.171,2.172,.201,.076,0xe1d6a2,M.GLOW,.091,7)
  q.pole(.82,.171,2.371,.078,.112,iron,M.METAL,.024,7)
  for(const x of [11.291,18.693]){
   f.pole(x,-6.813,.204,5.464,.051,metal,M.METAL,.048,8,false)
   f.pipe([x,.244,-6.813],[x,.198,-7.181],.054,metal,M.METAL,.054,8)
  }
 }
}
/** @param {Frame} f @param {Detail} l */
export function openings(f,l){
 portico(f,l)
 arch(f,l)
 courtEntry(f,l)
 const g=f.sub(0,front)
 for(const x of [7.131,10.947]){
  casements(g.sub(x,0,0,5.614),l,1.227,1.324,2,false,.031)
  if(l)for(const s of [-1,1]){
   g.box(x+.421*s,4.829,.079,.083,.141,.129,pale,M.CUT_STONE,61)
  }
 }
 casements(g.sub(5.012,0,0,2.037),l,2.693,1.698,4,true,.116)
 casements(g.sub(12.445,0,0,2.027),l,2.664,1.728,4,true,.038)
 for(const s of [-1,1]){
  f.box(entry+s*1.184,sill-.05,front+.752,.107,.128,1.628,stone,M.CUT_STONE,31)
 }
 casements(f.sub(18.848,-3.461,-pi/2,4.97),l,1.663,1.327,2,false,.48)
 casements(f.sub(3.104,.344,pi/2,5.166),l,1.371,1.335,2,false,.328)
 casements(f.sub(15.199,.486,-pi/2,5.20),l,1.458,1.307,3,false,.175)
 if(!l)return
 for(const z of [-5.33,-2.736]){
  casements(f.sub(18.848,z,-pi/2,1.949),l,1.617,1.389,2,false,.521)
 }
 for(const z of [-3.113,-.796,1.816])casements(f.sub(2.923,z,pi/2,1.93),l,1.275,1.391,2,false,.317)
 casements(f.sub(4.991,-7.952,pi,2.04),l,1.284,1.188,2,false,.643)
 for(const y of [2.112,5.408]){
  casements(f.sub(9.261,-4.733,pi,y),l,1.526,1.106,2,false,.328)
 }
 for(const x of [14.04,17.045])casements(f.sub(x,-6.682,pi,1.924),l,1.374,1.315,2,false,.41)
}
