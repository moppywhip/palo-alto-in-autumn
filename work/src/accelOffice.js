// View into the first-floor boardroom under the south arcade.
import {Frame} from './mesh.js'
import {M,pi,sin,cos,rng,tint} from './palette.js'
import {silver,pane} from './millwork.js'
import {glazing,entry,tracklights} from './display.js'
import {sign} from './atlas.js'
import {pots} from './garden.js'
import {overlook,shoulder,driveWest,driveEast} from './accelPlan.js'

const wood=0x926441,cream=0xe6d5bd,stone=0xd5bea0,dark=0x3c3935
const grey=0x5b615f,black=0x272b2b,glow=0xffe9bf
const sides=[-1,1]
function taskChair(p,l,i){
 const tone=i%4===0?0x5b6464:0x525458
 p.pole(0,0,.501,.114,.264,tone,M.FABRIC,.249,8)
 p.pole(0,0,.247,.264,.037,grey,M.CHROME,.024,6)
 p.box(0,.858,-.186,.465,.457,.081,black,M.FABRIC)
 if(l===2){
  p.front(0,.872,-.144,.433,.399,tone,M.FABRIC)
  p.sub(0,0,pi).front(0,.872,.231,.39,.376,tone,M.FABRIC)
  for(let a=0;a<5;a++){
   const v=p.sub(0,0,a*pi*.4)
   v.pipe([0,.253,0],[0,.197,.271],.014,silver,M.CHROME,.019,5)
   v.pole(0,.268,.164,.053,.032,black,M.METAL,.036,5)
  }
  for(let s of sides){
   p.box(s*.244,.654,.036,.032,.222,.037,grey,M.METAL)
   p.box(s*.246,.769,.045,.041,.036,.292,black,M.METAL)
  }
 }
}
function table(p,l){
 p.box(0,.881,0,8.174,.081,1.677,0xc49068,M.MAPLE)
 p.box(0,.783,0,7.921,.122,1.261,wood,M.PLANK)
 for(let x of [-3.265,0,3.265])p.box(x,.465,0,.391,.621,1.203,dark,M.METAL)
 p.box(0,3.143,0,8.077,.127,.227,dark,M.METAL)
 p.box(0,3.084,.016,7.915,.049,.178,glow,M.GLOW)
 if(!l)return
 for(let x of [-3.371,-1.271,1.271,3.371]){
  p.pole(x,0,3.186,.431,.009,black,M.METAL,.009,5)
  p.box(x,.929,0,.355,.014,.147,black,M.METAL)
 }
 for(let i=-3;i<=3;i++)for(let s of sides){
  const u=i*1.118,t=s*(1.167+.049*sin(i*2.54+s*.932))
  taskChair(p.sub(u,t,(s<0?0:pi)+.097*cos(i+s*1.023)),l,i)
 }
 for(let s of sides)taskChair(p.sub(s*4.53,0,s*pi/2),l,0)
}
function meeting(b,l){
 // 13.07 x 7.00 m gives the advertised approximate street-level area.
 const f=new Frame(b,534.672,overlook)
 f.box(0,1.953,-6.909,13.294,3.766,.146,0x995d36,M.MAPLE)
 f.box(0,3.683,-3.5,13.127,.17,7.014,cream,M.STUCCO)
 f.box(0,.116,-3.5,13.136,.098,6.974,0x887b70,M.FABRIC)
 f.box(0,.789,-6.732,5.792,1.248,.399,0x774d31,M.PLANK)
 f.box(0,2.417,-6.739,3.511,1.787,.148,black,M.METAL)
 f.front(0,2.417,-6.656,3.421,1.692,0x424347,M.GLAZE)
 const r=f.sub(6.468,-3.511,-pi/2)
 r.box(0,1.891,0,7.063,3.644,.216,stone,M.LIMESTONE)
 r.front(0,2.03,.113,5.422,1.757,grey,M.GLASS)
 f.box(-6.521,1.924,-.159,.211,3.686,.259,stone,M.LIMESTONE)
 const w=f.sub(-6.54,-1.194,pi/2)
 glazing(w,0,2.304,.184,3.681,2,grey,l,-.083,0,.059,.326)
 w.box(-3.461,1.926,-.093,4.637,3.778,.175,wood,M.MAPLE)
 entry(f,-3.513,.017,2.295,3.639,grey,l,'',true,2.448,.171,true)
 glazing(f,-5.581,1.798,.166,3.64,1,grey,l,.011,2.445,.057,.385)
 glazing(f,2.069,8.727,.166,3.659,5,grey,l,.005,2.449,.061,.433)
 for(let k=0;k<3;k++)f.box(2.119+k*1.722,3.496,.022,1.65,.208,.066,0xc8c1b2,M.BLINDS)
 table(f.sub(0,-3.434),l)
 if(l){
  const R=rng(198734)
  for(let s of sides){
   pots(f,5.717*s,-5.556,R,l,1.314)
   tracklights(f,0,-3.637+s*2.057,3.522,11.833,7,l,0xd1c9b6)
  }
  for(let i=0;i<27;i++)f.front((i-13)*.447,1.895,-6.831,.021,3.437,0x6b3f22,M.PLANK)
 }
}
function westFace(b,l){
 const q=new Frame(b,522.599,31.219,pi/2)
 q.box(0,2.008,-2.843,6.91,3.971,5.477,0xbda07e,M.LIMESTONE)
 pane(q,.044,6.042,.194,3.708,4,grey,23,l,-.069,2.817,.046,0xa2a09a)
 const back=new Frame(b,525.303,shoulder-.197)
 back.box(0,1.975,-.075,5.637,3.954,.162,stone,M.LIMESTONE)
 pane(back,0,4.921,.201,3.669,3,grey,23,l,.055,2.338,.077,0x9d9390)
 // Timber slatted soffit and recessed pin spots under the fin on Cowper.
 const s=new Frame(b,521.526,24.224,pi/2)
 s.box(0,3.794,0,20.833,.087,3.262,0x91765d,M.MAPLE)
 if(l){
  for(let i=0;i<30;i++)s.box(0,3.753,i*.103-1.518,20.667,.061,.053,0x604f40,M.METAL)
  for(let i=-3;i<=3;i++)s.pole(i*2.99,0,3.71,.023,.083,glow,M.GLOW,.084,10)
  const p=s.sub(-3.047,-.344)
  p.box(0,1.882,0,.212,3.485,1.338,stone,M.LIMESTONE)
  p.box(0,1.915,.678,.119,3.377,.066,0xdacbae,M.LIMESTONE)
  p.front(0,1.921,.714,.115,.342,dark,M.METAL)
  p.front(0,1.981,.72,.053,.02,0x98cb72,M.GLOW)
 }
}
function eastFace(b,l){
 const e=new Frame(b,562.057,29.384,-pi/2)
 e.box(-.028,1.973,-.254,15.011,3.932,.451,stone,M.LIMESTONE)
 // Service doors set into the east wall, with high gratings below the
 // screened plant above and a narrow strip light in the overhang.
 for(let i=-1;i<=1;i++){
  const v=e.sub(4.428*i,0)
  if(i===1)pane(v,.337,4.197,.201,3.672,3,grey,23,l,.018,2.458,.066,0x939790)
  else{
   v.box(0,1.485,.036,2.273,2.674,.089,black,M.METAL)
   for(let s of sides){
    v.front(s*.54,1.439,.087,1.034,2.53,grey,M.METAL)
    if(l)v.box(s*.112,1.362,.127,.034,.319,.057,silver,M.CHROME)
   }
   v.box(0,3.237,.026,2.451,.604,.108,dark,M.METAL)
   if(l)for(let k=0;k<6;k++)v.front(0,3.012+k*.083,.087,2.312,.061,metalTint(k),M.METAL)
  }
  if(l)v.box(0,3.598,.207,1.104,.051,.189,glow,M.GLOW)
 }
 const p=new Frame(b,(driveEast+562.107)*.5,overlook+.129)
 p.box(0,2.014,-.122,562.107-driveEast,4.045,.265,stone,M.LIMESTONE)
 pane(p,1.383,7.917,.225,3.684,4,grey,23,l,.038,2.571,.076,0xa5a198)
 p.box(-3.997,1.478,.069,2.264,2.645,.102,grey,M.METAL)
 if(l)for(let k=0;k<19;k++)p.front(-3.997,.381+k*.125,.128,2.123,.047,metalTint(k),M.METAL)
}
function metalTint(i){return tint(0x696b63,.918+.083*cos(i*.629))}
export function offices500(b,l){
 meeting(b,l)
 westFace(b,l)
 eastFace(b,l)
 const p=new Frame(b,(541.27+driveWest)*.5,37.241)
 p.box(0,1.969,-.196,driveWest-541.237,3.912,.379,stone,M.LIMESTONE)
 p.box(.017,1.401,.04,1.14,2.507,.167,grey,M.METAL)
 p.box(.41,1.267,.161,.066,.349,.068,silver,M.CHROME)
 if(l){
  p.box(0,2.868,.23,.372,.067,.128,cream,M.GLOW)
  p.box(-.806,1.772,.094,.254,.231,.084,dark,M.METAL)
  sign(p,-.806,1.771,.141,.214,.111,'500',cream,'Sans',566,1)
 }
}
