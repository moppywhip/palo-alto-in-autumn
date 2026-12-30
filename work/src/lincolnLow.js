// The steep, shallow hipped roofs stop at the corner of Cowper. Across
// the next drive the low composition at 528 has just one small gable.
import {M,pi,cos,sin,tint} from './palette.js'
import {dividedLight as light,doorLight,wood,fascia} from './porchFrame.js'
import {sash} from './carpentry.js'
import {vault} from './mission.js'
import {sconce,downspout,hipped} from './woodwork.js'
import {clipped} from './lincolnDetails.js'
import {ivy} from './emersonWest.js'
import {bush,tuft,pots,gardenTree} from './garden.js'
import {sign} from './atlas.js'

const cream=0xe3ddcb,ivory=0xece5d2,slate=0x817363,paving=0xaa7860,tea=0x5a573f
const shadow=0x383128,olive=0x878c66,myrtle=0x41592f,plum=0x642827,lime=0x778239
const birch=0xd4cab7,ash=0x999278,white=0xe9e0cf,buff=0xc0b39a,cedar=0x755237
export const lowLincoln={
 51059:{side:M.STUCCO,color:cream,trim:ivory,shingles:slate,finish:M.SLATE,skirt:0xc8c0ac,
  base:.493,ceiling:3.519,inset:[2.108,3.579,.321],deck:paving,panes:-2,
  step:[2.838,1.947,2,.353],stepMaterial:M.BRICK,treads:paving,walkMaterial:M.BRICKWALK,
  walk:0xa47863,sideLights:{12:false,15:false,13:false,0:false},streetDrive:false,
  fenceGaps:[3],court:[-17.285,19.754,10.937,-14.127],detail:norman},
 51024:{side:M.STUCCO,color:birch,trim:white,shingles:0x716656,skirt:0xb8a587,panes:1,
  base:.436,ceiling:2.967,inset:[-1.235,.423,1.107],deck:ash,walk:buff,step:[-.406,1.694,2,.353],
  sideLights:{4:false,6:false,1:false},treads:0xa79177,detail:low}
}

// Barrel-roofed dormers in the long slope. Their hoods are closed
// under the tiles with a narrow, curved fascia, including the returns.
function hood(f,x,l){
 const q=f.sub(x,-.053,0,4.913)
 q.box(0,.541,-.773,1.246,1.476,1.536,cream,M.STUCCO)
 sash(q,0,.526,.046,.951,1.268,2,ivory,l,-2,0x778581,false)
 const n=l===2?14:8
 for(let i=0;i<n;i++){
  const a=i*pi/n,b=(i+1)*pi/n
  const p=(t,z,H=0)=>q.p(.721*cos(t),1.231+.258*sin(t)+H,z)
  q.b.quad(p(a,.14),p(a,-1.821),p(b,-1.821),p(b,.14),slate,M.SLATE)
  q.b.quad(p(b,.141,-.103),p(a,.141,-.103),p(a,.141),p(b,.141),ivory,M.PLANK)
  q.b.tri(q.p(0,1.169,.068),p(a,.068),p(b,.068),cream,M.STUCCO)
 }
 for(let s of [-1,1])wood(q,s*.561,.522,.143,.112,1.471,.139,ivory)
 q.box(0,-.112,.121,1.325,.156,.309,tint(cream,.824),M.STONE)
}

function shutter(f,x,y,w,h,l){
 const q=f.sub(x,.09,0,y)
 wood(q,0,0,0,w,h,.107,olive)
 if(!l)return
 for(let s of [-1,1]){
  wood(q,s*(w/2-.044),0,.077,.066,h,.038,olive)
  wood(q,0,s*(h/2-.066),.083,w,.11,.039,olive)
 }
 if(l===2)for(let j=0;j<17;j++)wood(q,0,(j-8)*(h-.303)/16,.077,w-.145,.045,.053,tint(olive,.886))
}
function french(f,x,w,l,shutters=true){
 light(f,x,1.882,w,1.768,2,-2,ivory,l,.043)
 if(shutters)for(let s of [-1,1])shutter(f,x+s*(w*.676+.108),1.882,w*.328,1.843,l)
}

function norman({f,rear},o,l,nav,r){
 const west=f.sub(8.589,-6.301,-pi/2)
 const east=f.sub(-12.836,-3.81)
 const x=2.838
 clipped(f,l,nav,[[-8.263,1.287,-2.724,1.108,1.072,1.366],[-2.821,1.108,.615,1.328,1.217,1.431],
  [5.121,1.279,8.136,1.121,.925,1.037],[10.271,-2.713,10.442,-11.189,1.173,1.029],
  [-16.972,2.713,-17.034,10.163,1.978,1.275]],myrtle)
 if(nav){
  nav.post(f,-1.108,4.151,.138)
  return
 }
 doorLight(rear,x,o.base,0xb69c67,cream,l,0)
 // A curved inset above the door and two recessed panels below it.
 rear.ring(x,2.4,.19,.478,.201,.046,0x826946,M.PLANK,17)
 wood(rear,x,1.498,.167,.923,1.639,.065,0xa68c59)
 for(let [y,h]of [[.914,.506],[1.82,.947]]){
  wood(rear,x,y,.211,.722,h,.046,0xbb9f6c)
  if(l)wood(rear,x,y,.241,.616,h-.103,.021,0xb19461)
 }
 vault(f,x,2.492,.087,1.461,.412,.921,ivory,l?18:8,.371)
 f.ring(x,2.492,.161,.737,.371,.133,ivory,M.STONE,18)
 f.ring(x,2.492,.187,.722,.357,.033,0xbfae91,M.STONE,18)
 for(let s of [-1,1]){
  f.box(x+s*.807,1.503,.101,.157,2.023,.195,ivory,M.STONE)
  f.box(x+s*.813,2.462,.111,.207,.089,.243,cream,M.STONE)
 }
 f.box(x,2.902,.172,.187,.298,.167,cream,M.STONE)
 for(let a of [-4.982,-.731,6.31])french(f,a,1.369,l)
 for(let a of [-3.185,.081,3.632,6.185])hood(f,a,l)
 // The narrow Cowper return has a weatherboard gable that interrupts
 // the field of warm gray tiles. A low wing stands behind the drive.
 for(let a of [-4.081,.132,4.309])french(west,a,1.476,l)
 const gable=west.sub(-3.134,.034)
 const p=gable.p(-2.658,4.958,.039),q=gable.p(2.658,4.958,.039),tip=gable.p(0,7.917,.039)
 gable.b.tri(p,q,tip,0x9a7f69,M.CLAP)
 for(let s of [-1,1]){
  gable.beam([0,7.928,.095],[2.699*s,4.919,.095],.139,.128,0x624a39,M.PLANK)
  gable.b.quad(gable.p(2.709*s,4.931,.116),gable.p(0,7.939,.116),
   gable.p(0,7.939,-3.53),gable.p(s*2.709,4.931,-3.53),slate,M.SLATE)
 }
 for(let a of [-1.884,1.832])french(east,a,1.523,l,false)
 const brick=0xac8c78
 f.box(-6.278,6.803,-3.191,1.014,3.657,.919,cream,M.STUCCO)
 f.box(-6.278,8.587,-3.191,1.182,.187,1.068,brick,M.STONE)
 for(let i=0;i<3;i++)f.pole(-6.623+i*.345,-3.159,8.656,.391,.124,brick,M.TILE,.139,8)
 if(!l)return
 fascia(f,0,17.523,4.794,ivory,l)
 for(let s of [-1,1]){
  downspout(f,s*8.438,.071,4.859,0x9d8f79,l)
  ivy(f,x+s*1.369,.274,4.222,l,r)
  pots(f,x+s*.823,.984,r,l,.737,0x9b4650)
 }
 for(let j=0;j<12;j++){
  const h=5.117+j*.208
  wood(gable,0,h,.083,(7.928-h)*1.784,.022,.041,0x68513d)
 }
 sconce(f,x+1.136,2.18,.031,l)
 sign(f,x+1.251,1.61,.024,.399,.147,'510',shadow,'Serif',500,1)
 // A small wreath and red bow on the painted leaf.
 for(let j=0;j<21;j++){
  const t=j*2*pi/21
  rear.ball(x+.201*cos(t),1.921+.214*sin(t),.282,.077,tint(myrtle,r.b(.729,1.218)),M.SHRUB,.094,.061,6)
 }
 for(let s of [-1,1])rear.ball(x+.055*s,1.707,.329,.057,plum,M.FABRIC,.036,.024,6)
 gardenTree(f,-1.108,4.151,6.741,3.786,myrtle,51071,l)
 for(let j=0;j<18;j++){
  const X=r.b(-8.76,8.348)
  if(Math.abs(X-x)<1.656)continue
  bush(f,X,.147,r.b(1.611,3.329),r.b(.471,.903),r.b(.467,1.366),j%2?myrtle:lime,r,l)
 }
}

function low({f,rear},o,l,nav,r){
 const side=f.sub(6.591,-2.371),back=f.sub(3.246,-1.288)
 clipped(f,l,nav,[[-2.513,.681,-2.443,2.317,.841,1.222],
  [1.645,1.245,4.356,1.176,1.148,1.653],[5.693,.759,7.098,.693,1.322,.852]],lime)
 if(nav){
  nav.post(f,-1.778,1.873,.064)
  nav.post(f,-2.491,5.378,.147)
  return
 }
 doorLight(rear,-.406,o.base,0x82745d,white,l,0)
 for(let x of [-.657,-.157])for(let [y,h]of [[.87,.549],[1.818,1.092]]){
  wood(rear,x,y,.18,.393,h,.029,0x695a45)
  wood(rear,x,y,.194,.314,h-.069,.021,0x8d7e65)
 }
 for(let s of [-1,1])wood(f,-.406+s*.847,1.564,.022,.115,2.409,.113,white)
 sash(side,0,1.641,.047,3.539,1.616,3,white,l,1)
 light(back,.057,1.729,1.261,1.461,1,1,white,l)
 light(f.sub(-2.07,-6.091,pi/2),.111,1.733,2.014,1.211,2,1,white,l)
 hipped(f.sub(-.413,.14),2.428,1.358,2.874,3.271,0x706557,white,l,.313)
 // Wide white chimney with a three-opening vent, visible over the trees.
 const q=f.sub(.918,-4.623)
 q.box(0,4.577,0,1.039,2.031,.816,birch,M.STUCCO)
 q.box(0,5.579,0,1.102,.093,.891,white,M.STONE)
 for(let i=0;i<4;i++)q.box((i-1.5)*.297,5.745,0,.085,.358,.773,birch,M.STUCCO)
 q.box(0,5.957,0,1.238,.093,.968,white,M.STONE)
 if(!l)return
 sconce(f,.792,2.091,.018,l)
 downspout(f,1.894,.011,3.09,ash,l)
 sign(rear,.21,1.766,.189,.208,.09,'528',cedar,'Serif',591,2)
 gardenTree(f,-1.778,1.873,2.808,1.104,0xbb4a24,5281,l)
 gardenTree(f,-2.491,5.378,6.915,1.149,plum,5282,l)
 for(let s of [-1,1]){
  for(let i=0;i<12;i++){
   let x=s*(1.752+i*.223)-.271
   if(s<0&&x<-3.579)break
   const z=r.b(2.799,4.072)
   bush(f,x,.149,z,r.b(.316,.622),r.b(.279,.677),i%3?myrtle:lime,r,l,i%2?0xda784d:0xc8ab66)
   tuft(f,x,.137,z+.375,.628,.499,olive,r)
  }
 }
 pots(f,.778,.512,r,l,.779,0xce7061)
}
