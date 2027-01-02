// @ts-check
// Street entrance of the triplex on College. Keep the center bay
// recessed on the ground floor, under the little upstairs sash.
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,tint,rng} from './palette.js'
import {number} from './calCollegeTimber.js'
import {tracks,shutters} from './calCollegeShutters.js'
import {bush,pots} from './garden.js'
import {square} from './willowApproachCraft.js'
import {wall} from './calAshPlan.js'

export const sand=0xdccbac,cream=0xece4d4,rock=0xb29b73,lime=0x5e7761
const oak=0x695338,rail=0x483f33
/** @param {ReturnType<import('./calAshPlan.js').apron>} p @param {Placement} q */
export function entryFloor(p,q){
 p.put(q,square(0,2.65,2.087,2.914),.157,0xafa190,M.AGGREGATE)
 p.put(q,square(0,.84,2.036,.866),.158,0x968977,M.AGGREGATE)
 for(const s of [-1,1]){
  p.put(q,square(s*3.436,1.947,4.81,4.086),.154,0xcab79f,M.GRAVEL)
 }
 p.put(q,square(0,.342,2.061,.349),.294,0xb5a17c,M.CONCRETE)
 p.put(q,square(0,-.241,2.055,.812),.433,0xb5a17c,M.CONCRETE)
}
/** @param {Placement} q @param {Obstacles} g */
export function entryBounds(q,g){
 for(const s of [-1,1]){
  wall(g,q,s*1.451,.555,s*3.956,.597,.418)
  g.post(q,s*4.282,2.197,.383)
  g.post(q,s*1.332,s>0?2.41:2.692,.315)
  g.rect(q,s*.932,1.524,.551,.689,.019)
  wall(g,q,s*2.138,1.842,s*3.666,2.543,.244)
 }
}
/** @param {Frame} f @param {Detail} l @param {number} x @param {number} y */
export function porchLamp(f,l,x,y){
 const q=f.sub(x,.04,0,y)
 q.box(0,0,0,.127,.206,.084,rail,M.METAL,29)
 q.box(0,-.044,.182,.147,.197,.142,0xe6c596,M.GLASS)
 q.pole(0,.182,.053,.072,.175,rail,M.METAL,.066,4)
 q.pole(0,.182,-.146,.035,.092,rail,M.METAL,.128,4)
 if(!l)return
 q.pole(0,.182,.119,.058,.02,rail,M.METAL,.026,6)
 q.pipe([0,.046,0],[0,.127,.18],.018,rail,M.METAL)
 for(const t of [-1,1])for(const s of [-1,1])q.box(.072*s,-.047,.182+.071*t,.019,.191,.022,rail,M.METAL)
}
/** @param {Frame} q @param {Detail} l */
function doorway(q,l){
 q.box(0,1.514,.011,1.08,2.187,.079,cream,M.PLANK,29)
 q.box(0,1.493,.066,.928,2.096,.055,0x37563a,M.PLANK,29)
 q.front(0,1.491,.097,.897,2.049,lime,M.PLANK)
 if(!l)return
 for(const s of [-1,1]){
  q.box(s*.516,1.497,.057,.031,2.12,.037,0xc9b8a2,M.PLANK,29)
  for(let j=0;j<4;j++){
   const x=s*.195,y=.857+j*.471
   q.box(x,y,.107,.306,.351,.024,0x384f35,M.PLANK,29)
   q.box(x,y,.121,.263,.317,.033,0x657f5e,M.PLANK,29)
   q.front(x,y,.141,.224,.279,0x506b4b,M.PLANK)
  }
 }
 q.box(-.352,1.376,.137,.067,.277,.067,0x928065,M.CHROME,29)
 q.pipe([-.352,1.37,.158],[-.352,1.37,.234],.029,0xa18b6b,M.CHROME,.049)
 q.box(.016,.457,.093,.921,.039,.208,0x948169,M.METAL,29)
 porchLamp(q,l,-.793,2.451)
}
// Pair of mismatched seats beside the door. The ends of the path
// stay level with the gravel, leaving a clear run between the arms.
/** @param {Frame} q @param {Detail} l */
function seats(q,l){
 for(const s of [-1,1]){
  const f=q.sub(.937*s,1.539,pi/2*s+s*.105)
  const fabric=s<0?0xd5bbb0:0x638799
  f.box(0,.552,0,.623,.173,.541,fabric,M.FABRIC,31)
  f.box(0,.793,-.241,.599,.417,.128,fabric,M.FABRIC,31)
  for(const t of [-1,1]){
   f.beam([t*.263,.164,.298],[t*.226,.616,.167],.044,.043,rail,M.METAL)
   f.beam([t*.263,.165,-.246],[t*.258,.966,-.307],.046,.047,rail,M.METAL)
   f.box(t*.289,.753,.043,.051,.039,.581,s<0?oak:fabric,M.PLANK)
   f.box(t*.284,.676,.242,.034,.18,.042,rail,M.METAL)
  }
  if(!l)continue
  const t=q.sub(s*(s>0?2.485:3.523),1.367,.066*s)
  t.box(0,.929,0,.748,.054,.515,s>0?0x9d9c8e:ironPaint,M.METAL)
  for(const u of [-1,1])for(const v of [-1,1])t.pole(.32*u,.224*v,.151,.755,.016,rail,M.METAL,.015,6)
 }
}
const ironPaint=0x51493f
/** @param {Frame} q @param {Detail} l */
function planting(q,l){
 const r=rng(303175)
 seats(q,l)
 for(const s of [-1,1]){
  for(let i=0;i<5;i++)bush(q,(1.374+.387*i)*s,.154,.587,.417,1.35-.076*i,0x385134,r,l)
  const x=s*4.282,z=2.197+.179*s
  q.pole(x,z,.133,1.14,.086,oak,M.BARK,.057,7)
  for(const a of [-1,1,0]){
   const h=2.296+.228*s-.221*a
   q.pipe([x,1.072,z],[x+.344*a,h,z+a*.183],.066,oak,M.BARK,.027,7)
   bush(q,x+.566*a,h-.738,z+a*.291,.793,1.417,r.pick([0x50632e,0x3b5128,0x6c7633]),r,l)
  }
  if(!l)continue
  const t=q.sub(s*1.332,s>0?2.41:2.692,.212*s)
  t.pole(0,0,.169,.394,.18,cream,M.STONE,.29,11)
  t.pole(0,0,.562,.021,.265,0x5a4839,M.SOIL,.269,11)
  // Small feather palms in ceramic pots by the two steps.
  for(let i=0;i<10;i++){
   const f=t.sub(0,0,2.402*i),h=1.177+.166*s+.404*Math.sin(i*3.886+s*.735),w=.726+.061*s-.086*(i%4)
   f.pipe([0,.568,0],[w*.435,h,0],.013,0x889345,M.BARK,.011,5)
   f.pipe([w*.433,h,0],[w,h-.072,0],.011,0x96a048,M.BARK,.004,5)
   for(const dir of [-1,1])for(let j=0;j<6;j++){
    const u=w*(.395+j*.095),y=h-j*.013
    const p=f.p(u,y,0),a=f.p(u+.112,y-.039,.117*dir),b=f.p(u+.21,y-.139,.195*dir)
    const v=f.p(u+.063,y-.031,0)
    if(dir>0)q.b.quad(v,p,a,b,0x99a23a,M.MOSS)
    else q.b.quad(p,v,b,a,0x6c8433,M.MOSS)
   }
  }
  const potsByTree=s>0?[[1.982,3.352,.968],[2.639,1.988,.662],[3.844,1.217,.716],[5.067,2.031,.822],[4.728,2.741,.421]]:
   [[2.117,3.435,1.132],[2.671,2.227,.771],[5.286,2.645,.998],[4.771,.699,.679]]
  for(const [u,v,k]of potsByTree)pots(q,s*u,v,r,l,k,k<.6?0xcf8245:0,.164)
  if(s>0)bush(q,3.384,.176,1.404,.531,2.492,0x4c6e2f,r,l)
  else bush(q,-2.398,.69,3.081,.636,1.018,0x886b39,r,l)
  for(let i=0;i<12;i++)q.box((i+.5)*.396*s+s*1.047,.172,3.92,.389,.042,.115,0xaa8670,M.BRICK,31)
 }
}
/** @param {Frame} q @param {Detail} l */
export function greenEntry(q,l){
 // The ground floor wraps back into the alcove on both sides.
 for(const s of [-1,1]){
  q.box(s*3.4075,1.453,-.346,4.765,2.894,.692,sand,M.PLANK,1+(s>0?8:4))
  q.box(s*3.408,.562,.017,4.763,.858,.073,rock,M.BRICK,29)
  if(l){
   q.box(s*3.409,.997,.047,4.763,.041,.098,oak,M.BRICK,29)
   for(let i=0;i<14;i++)q.front((i*.336+1.224)*s,.566,.058,.012,.826,0x937d57,M.MATTE)
  }
 }
 q.front(0,1.607,-.69,2.054,2.586,sand,M.PLANK)
 q.box(0,4.227,-.353,11.58,2.654,.706,sand,M.PLANK,33)
 q.box(0,2.883,.007,11.586,.051,.067,0xbca783,M.PLANK,29)
 doorway(q.sub(0,-.687),l)
 number(q,l,1.264,1.712,.025,'303',rail)
 if(l){
  for(let i=-17;i<=17;i++){
   const x=.334*i
   q.box(x,4.207,.007,.026,2.573,.019,tint(sand,1.043),M.PLANK,13)
   if(Math.abs(x)>1.035)q.box(x,1.926,.008,.028,1.85,.022,tint(sand,1.024),M.PLANK,13)
  }
  q.flat(0,.165,.829,.861,.462,0x66544b,M.MATTE)
  for(const [z,y,depth]of [[.171,.369,.777],[.521,.224,.343]])for(let i=-5;i<=5;i++){
   q.front(i*.18,y,z,.007,.126,0x826c52,M.MATTE)
   q.flat(i*.18,y+.071,z-depth/2,.006,depth,0x87745d,M.MATTE)
  }
  for(const z of [-.359,-.111])q.flat(0,.44,z,2.012,.009,0x8a7356,M.MATTE)
 }
 for(const [x,y,w,h,n,shade]of [[-3.21,1.947,2.67,1.27,3,.127],[3.266,1.917,2.613,1.326,3,.201],
  [-3.188,4.716,1.934,1.22,2,.159],[3.178,4.721,1.916,1.201,2,.034],[.058,4.815,.921,.957,2,.693]]){
  tracks(q,l,x,y,w,h,n,cream,shade)
  shutters(q,l,x,y,w,h,0xe9e6de,.455)
 }
 planting(q,l)
}
