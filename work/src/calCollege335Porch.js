// @ts-check
// The porch shares a wall with the projecting bay. Only the short
// flight at its right end reaches the tiled path and opening in the fence.
/** @import {Frame} from './mesh.js' */
/** @import {Placement, Detail} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,sin,cos,tint} from './palette.js'
import {ash,apron,wall} from './calAshPlan.js'
import {square} from './willowApproachCraft.js'
import {window} from './calCollegeTimber.js'
import {sash} from './carpentry.js'
import {sign} from './atlas.js'

export const corn=0xf0ca77,gold=0xbb7930,ivory=0xf7f1e4,sun=0xe7ae47,bronze=0x533822
export const path=.154,floor=.969,porch=-.686,street=-3.113,end=-17.699,left=-5.072,right=4.891
export const riser=(floor-path)/5,run=.339,stairs=-.708,width=1.796
export const frame=/** @template {import('./mesh.js').Batch|null} B @param {Frame<B>} f */ f=>f.sub(131.188,-173.344,pi+.0108)
export const approach=apron()
const p=approach,q=frame(ash(null))
const stone=0xa49b8e
p.put(q,[-1.445,.54,.077,.533,.496,7.773,-1.178,7.787],path,0xb3a38c,M.AGGREGATE)
p.put(q,[left,porch,.197,porch,.197,street-.036,left,street-.036],floor,0xa7723e,M.PLANK,.033,3)
for(let i=0;i<4;i++){
 const z=porch+(3.5-i)*run
 p.put(q,square(stairs,z,width,run),path+riser*(i+1),stone,M.CONCRETE,.042,2)
}
/** @param {Placement} q @param {Obstacles} g */
export function porchWalls(q,g){
 wall(g,q,-4.994,-.817,-1.741,-.817,.109)
 wall(g,q,-4.951,-.811,-4.951,-3.095,.091)
 wall(g,q,-4.336,-1.248,-4.331,-2.789,.319)
 wall(g,q,-1.646,porch,-1.649,porch+run*4,.027)
 wall(g,q,.215,porch,.219,porch+run*4,.031)
}
/** @param {Frame} f @param {Detail} l */
function swing(f,l){
 const q=f.sub(-4.423,-2.031,-pi/2)
 const seat=1.423,teak=0x96633e,rope=0x6e593e
 if(!l)q.box(0,seat,0,1.412,.116,.486,teak,M.PLANK)
 else for(let i=0;i<5;i++){
  q.box(0,seat,-.231+i*.113,1.394,.055,.099,tint(teak,1-.04*i),M.PLANK)
 }
 q.box(0,seat+.427,-.263,1.414,.086,.065,teak,M.PLANK)
 for(let i=-5;i<=5;i++)q.box(i*.118,seat+.206,-.223,.083,.399,.052,teak,M.PLANK)
 for(let t of [-.631,.631]){
  q.box(t,seat-.059,.009,.054,.082,.569,bronze,M.PLANK)
  q.box(t,seat+.208,-.014,.077,.055,.532,teak,M.PLANK)
  q.box(t,seat+.114,.177,.052,.21,.053,bronze,M.PLANK)
  for(let r of [-1,1])q.pipe([t,seat-.052,r*.264],[t,2.316,.004],.009,rope,M.METAL,.009,4)
  q.pipe([t,2.316,.004],[t,3.636,-.088],.009,rope,M.METAL,.009,4)
  if(l===2)q.ring(t,2.32,.018,.025,.045,.009,rope,M.METAL,11,0,2*pi)
 }
}
/** @param {Frame} p @param {Detail} l */
function door(p,l){
 const q=p.sub(-.586,.017)
 const black=0x2c2622,brass=0xbe9751
 q.box(0,2.053,.035,1.174,2.221,.136,ivory,M.PLANK,29)
 q.box(0,2.034,.117,.996,2.123,.067,black,M.PLANK,29)
 q.box(0,1.008,.189,1.038,.08,.246,bronze,M.PLANK,31)
 q.disk(0,2.343,.161,.205,.481,0x827b6e,M.WINDOW,28)
 q.ring(0,2.343,.168,.207,.483,.039,0x554639,M.PLANK,26,0,2*pi)
 if(!l)return
 for(let s of [-1,1]){
  q.front(s*.215,1.391,.157,.347,.512,0x171817,M.PLANK)
  q.front(s*.215,1.395,.163,.301,.462,black,M.PLANK)
  q.front(s*.275,2.09,.164,.037,.641,0x473832,M.PLANK)
 }
 q.box(.377,1.938,.171,.068,.283,.032,brass,M.CHROME)
 q.pipe([.377,1.937,.193],[.377,1.937,.248],.042,brass,M.CHROME,.049,8)
 q.disk(.377,2.104,.197,.032,.034,brass,M.CHROME,9)
 // Small leaded petals within the oval, with a single central jewel.
 if(l===2){
  for(let i=0;i<8;i++){
   const a=pi*i/4,b=pi*(i+.5)/4,c=pi*(i+1)/4
   const x=.117*cos(a),y=2.343+.22*sin(a)
   q.pipe([x,y,.174],[.174*cos(b),2.343+.407*sin(b),.174],.005,brass,M.METAL,.005,4)
   q.pipe([.174*cos(b),2.343+.407*sin(b),.174],[.117*cos(c),2.343+.22*sin(c),.174],.005,brass,M.METAL,.005,4)
   if(!(i%2))q.pipe([0,2.343,.177],[x,y,.174],.004,brass,M.METAL,.004,4)
  }
  q.ring(0,2.343,.176,.112,.215,.011,brass,M.METAL,18,0,2*pi)
  q.disk(0,2.343,.185,.034,.067,0xb5935b,M.GLASS,11)
 }
 q.box(-.993,2.111,.092,.301,.339,.179,black,M.METAL,29)
 q.box(-.993,2.289,.112,.342,.066,.232,0x41332a,M.METAL,29)
 q.front(-.994,2.241,.186,.229,.027,brass,M.CHROME)
 for(let s of [-1,1])q.pipe([-.993+s*.084,1.974,.12],[-.993+s*.084,1.884,.176],.014,black,M.METAL)
 for(const [i,c]of Array.from('335').entries())sign(q,-.587,2.811-.121*i,.114,.084,.121,c,bronze,'Serif',670,1)
 q.flat(0,floor+.009,.614,.985,.503,0x6a4b31,M.MATTE)
}
/** @param {Frame} q @param {Detail} l */
function colonnade(q,l){
 for(const x of [-4.942,-1.729]){
  const p=q.sub(x,-.812)
  p.box(0,1.699,0,.235,.096,.251,sun,M.PLANK,31)
  p.pole(0,0,1.734,1.789,.094,ivory,M.PLANK,.072,l?12:7)
  for(const [y,r,h,c]of [[1.745,.137,.055,gold],[1.793,.121,.042,ivory],[3.43,.107,.07,ivory],
   [3.493,.127,.048,gold],[3.538,.146,.062,sun]])p.pole(0,0,y,h,r,c,M.PLANK,r,10)
  if(l){
   p.pole(0,0,1.828,.032,.103,ivory,M.PLANK,.092,9)
   p.box(0,3.6,0,.294,.054,.301,gold,M.PLANK)
  }
 }
 const rail=q.sub(-3.355,-.818)
 rail.box(0,1.231,0,3.457,.619,.178,corn,M.CLAP,14)
 yellow(rail,0,3.457,.924,1.543,.089)
 rail.box(0,1.567,0,3.503,.089,.217,gold,M.PLANK,31)
 rail.box(0,1.63,0,3.538,.064,.262,0xe1a543,M.PLANK,31)
 rail.box(0,1.132,.097,3.437,.084,.048,sun,M.PLANK,29)
 q.box(-4.97,1.29,-1.988,.163,.676,2.209,corn,M.CLAP,31)
 q.box(-4.967,1.65,-2.021,.249,.069,2.213,sun,M.PLANK,31)
 q.box(-2.592,3.632,-.783,5.117,.221,.298,0xd69836,M.PLANK)
 q.box(-2.422,3.758,-1.967,5.714,.133,2.352,0xe5ca90,M.PLANK)
 q.box(-5.008,3.618,-1.959,.219,.209,2.421,sun,M.PLANK)
 if(l)q.box(-3.355,1.491,-.717,3.417,.033,.075,ivory,M.PLANK,29)
}
/** @param {Frame} q @param {Detail} l */
export function entry335(q,l){
 q.box(-3.41,.507,-.701,3.323,.799,.102,0xbf8e4c,M.CLAP,29)
 q.box(-3.387,.865,-.688,3.416,.137,.17,sun,M.PLANK,29)
 q.box(-5.045,.548,-1.934,.114,.839,2.331,0xc49656,M.CLAP,31)
 const back=q.sub(0,street)
 window(back,l,-3.011,2.325,1.214,1.542,1,ivory)
 door(back,l)
 colonnade(q,l)
 swing(q,l)
 // Short stone walk with a central run of wide flags, narrow borders.
 if(!l)return
 for(let i=0;i<4;i++){
  const z=porch+run*(4-i),h=path+riser*(i+1)
  q.box(stairs,h-.017,z+.011,width+.026,.041,.048,0xb7ada2,M.STONE,29)
 }
 for(let i=0;i<10;i++)q.flat(-.657+i*.036,path+.004,1.019+i*.702,1.453,.021,0x857962,M.MATTE)
 const strip=q.sub(-.47,4.215,-.052)
 for(let s of [-1,1])strip.flat(s*.398,path+.008,0,.021,6.971,0x847766,M.MATTE)
}
// Courses line up across both mitres and behind the recessed door.
/** @param {Frame} q @param {number} x @param {number} w
 * @param {number} lower @param {number} upper @param {number} [z] */
export function yellow(q,x,w,lower,upper,z=0){
 q.front(x,(lower+upper)/2,z,w,upper-lower,corn,M.CLAP,[0,lower/1.57,w/2.34,upper/1.57])
}
/** @param {Frame} f @param {number} w */
function fret(f,w){
 // Follow the ogee profile continuously across the return, including
 // the little pendant which turns down between the two scallops.
 const profile=[[0,.18],[.106,.18],[.126,.176],[.144,.16],[.176,.129],
  [.215,.11],[.273,.098],[.303,.105],[.336,.137],[.35,.102],
  [.367,.071],[.405,.052],[.447,.044],[.487,.047],[.5,.061]]
 for(let s of [-1,1])for(let i=1;i<profile.length;i++){
  const [x0,h0]=profile[i-1], [x1,h1]=profile[i]
  const a=s<0?x0:x1,b=s<0?x1:x0
  const x=s*(.5-a)*(w-.068),X=s*(.5-b)*(w-.068)
  const y=3.526-(s<0?h0:h1),Y=3.526-(s<0?h1:h0)
  const A=f.p(x,y,.212),B=f.p(X,Y,.212)
  f.b.quad(A,B,f.p(X,3.549,.212),f.p(x,3.549,.212),ivory,M.PLANK)
  f.b.quad(f.p(x,y,-.014),f.p(X,Y,-.014),B,A,0xe0d6c2,M.PLANK)
  if(i===1)f.b.quad(f.p(s<0?x:X,3.549,.212),s<0?A:B,f.p(s<0?x:X,Y,-.014),f.p(s<0?x:X,3.549,-.014),ivory,M.PLANK)
 }
}
/** @param {Frame} q @param {Detail} l @param {number} w @param {boolean} center */
export function bayLight(q,l,w,center){
 const glass=center?1.581:.749,shadow=0x55432a
 yellow(q,0,w,.916,3.733)
 q.box(0,.511,-.087,w,.827,.176,0xa07643,M.CLAP,1)
 q.box(0,.888+(center?.006:0),-.037,w+.029,.191,.17,sun,M.PLANK,29)
 q.box(0,3.627+(center?.009:0),-.041,w+.014,.249,.141,0xd49539,M.PLANK,29)
 sash(q,0,2.189,.015,glass,1.673,1,ivory,l,center?0:1,0x737876,false)
 if(!l)return
 q.box(0,3.115,.065,glass+.188,.061,.174,ivory,M.PLANK,29)
 q.box(0,1.268,.069,glass+.203,.069,.188,ivory,M.PLANK,31)
 for(let s of [-1,1]){
  q.box(s*(w/2-.041),2.24,.019,.08,2.516,.062,0xdca136,M.PLANK,29)
 }
 if(!center)fret(q,w)
 else q.front(0,1.313,.112,1.664,.041,shadow,M.PLANK)
}
