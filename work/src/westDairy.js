import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'

import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'

import {perimeter,cap,grating,strip} from './westJoinery.js'

// Dairy Store at 900 High. This is separate from the fountain and sign at
// Hamilton. Its counter, sign and canopy turn the corner onto Channing.
const vanilla=0xe6decc,red=0xa63328,redLight=0xf46643,offwhite=0xf2f0e7,walnut=0x85583c
const corner=b=>new Frame(b,-95.078,573.541)


const grill=b=>corner(b).sub(0,0,-pi*.5)
const frontChanning=b=>corner(b).sub(0,0,pi)
const tables=[[-1.473,-2.151,pi*.5,0],[-1.63,-4.939,pi*.5,1],[-4.159,-5.527,.13,2],[-5.362,-1.381,-.11,3],[-5.5,-3.581,.04,4],[-7.191,-1.467,pi*.5,5]]
const walkTables=[[-96.912,572.572,0,0],[-102.515,572.584,.109,1],[-106.882,572.571,.017,2],[-94.181,583.731,pi/2,3]]
function steelSeat(v,l,outdoor){
 const color=outdoor?0x9d9b90:walnut,back=outdoor?0xaba99d:0xa75642
 v.box(0,.439,0,.466,.067,.43,color,outdoor?M.METAL:M.PLANK)
 if(!l){
  v.box(0,.756,-.208,.447,.334,.056,back,M.METAL)
  return
 }
 for(let e of [-1,1]){
  v.beam([e*.206,.008,.228],[e*.185,.436,.171],.033,.034,steel,M.METAL)
  v.beam([e*.212,.006,-.228],[e*.189,.448,-.175],.037,.039,steel,M.METAL)
  v.pipe([e*.188,.423,-.174],[e*.219,.919,-.227],.018,steel,M.METAL,.017,6)
 }
 v.pipe([-.214,.919,-.227],[.217,.919,-.227],.019,steel,M.METAL,.019,6)
 if(outdoor)for(let j=0;j<3;j++)v.box(0,.653+j*.087,-.211-j*.009,.424,.062,.034,back,M.METAL)
 else v.box(0,.811,-.219,.425,.208,.052,back,M.STAINED)
}
const steel=0x969794
function shake(v,x,z,l,id){
 let p=v.sub(x,z,.038*id,.754)
 p.pole(0,0,.007,.168,.043,0xf1e6d0,M.MATTE,.062,11)
 p.pole(0,0,.166,.021,.063,offwhite,M.MATTE,.063,11)
 p.pole(0,0,.171,.041,.054,id%2?0xf0d0b2:0xc78966,M.MATTE,.034,9)
 p.disk(0,.1,.053,.039,.034,red,M.MATTE,9)
 if(l===2){
  p.ball(0,.211,0,.02,0xb83524,M.MATTE,.019,.02,6)
  p.pipe([-.034,.171,.017],[-.067,.312,.043],.008,redLight,M.MATTE,.007,5)
 }
}
function dairySet(p,l,j,outside){
 for(let d of [-1,1])steelSeat(p.sub(.617*d,0,pi*.5*d),l,outside)
 p.pole(0,0,.031,.692,.051,iron,M.METAL)
 p.pole(0,0,0,.052,.31,iron,M.METAL,.244,12)
 p.box(0,.701,0,.845,.056,.729,0x9d9c92,M.CHROME)
 p.box(0,.744,0,.823,.031,.703,outside?0xbaa489:vanilla,M.PLANK)
 if(!l||j===0||j===5)return
 shake(p,-.169,.182,l,j)
 if(j%2)shake(p,.188,-.154,l,j+1)
 if(l===2){
  p.box(.035,.766,.041,.194,.012,.264,offwhite,M.MATTE)
  p.box(-.256,.828,-.199,.135,.146,.073,silver,M.CHROME)
  p.box(-.256,.908,-.199,.106,.045,.058,offwhite,M.MATTE)
  for(let d of [-1,1]){
   const x=.24+d*.053
   p.pole(x,.265,.762,.114,.032,d<0?red:0xe1bf3d,M.MATTE,.032,8)
   p.pole(x,.265,.875,.064,.029,d<0?red:0xe1bf3d,M.MATTE,.008,8)
  }
 }
}
function dairyRoom(q,l){
 const d=8.483,w=9.854,h=3.671
 q.box(-w/2,.116,-d/2,w,.083,d,0xaea995,M.TERRAZZO)
 q.box(-w/2,h+.089,-d/2,w,.184,d,0xf0e3bf,M.STUCCO)
 q.front(-w/2,h/2,-d,w,h,0xe1cb9b,M.STUCCO)
 const farm=q.sub(-w,-d/2,-pi/2)
 farm.front(0,h/2,0,d,h,0xc5ae94,M.STUCCO)
 farm.front(0,.751,.018,d,1.491,0x826048,M.STAINED)
 let deli=q.sub(-6.142,-6.873)
 counter(deli,5.728,1.111,1.117,0x9e765a,0xd0c2ad,M.STAINED)
 deli.box(0,.31,.568,5.686,.171,.115,0x805235,M.METAL)
 if(!l)return
 // Prepared food shelf, order window and a three spindle milkshake mixer.
 deli.box(1.453,1.447,.099,2.487,.061,.882,steel,M.METAL)
 deli.box(1.453,1.813,.099,2.487,.061,.822,steel,M.METAL)
 for(let d of [-1,1])deli.box(1.456+d*1.172,1.422,.517,.058,.749,.048,silver,M.CHROME)
 glass(deli,1.453,2.405,1.126,1.771,.502,.29)
 for(let j=0;j<2;j++)for(let k=0;k<5;k++){
  const x=.523+.456*k,y=1.164+j*.351
  deli.box(x,y,.24,.348,.021,.293,offwhite,M.STONE)
  for(let e of [-1,1])deli.pole(x+e*.081,.25,y+.031,.062,.079,j?0xc1814c:0xb47d51,M.MATTE,.067,8)
 }
 for(let k=0;k<3;k++){
  const v=deli.sub(-.493-.348*k,.139)
  v.box(0,1.131,0,.246,.097,.356,0xe5e4d5,M.STONE)
  v.box(0,1.459,-.111,.091,.656,.092,silver,M.CHROME)
  v.ball(0,1.762,.043,.122,k===1?red:offwhite,M.METAL,.107,.173,8)
  v.pole(0,.093,1.17,.228,.067,silver,M.CHROME,.092,9)
  v.pole(0,.093,1.374,.292,.011,silver,M.METAL)
 }
 tablet(deli,-2.172,.273,1.136,l)
 q.box(-6.663,1.881,-8.313,5.243,1.509,.187,0x534739,M.METAL)
 for(let j=0;j<3;j++){
  let v=q.sub(-2.493-j*2.052,-8.198)
  v.box(0,2.874,0,1.933,1.084,.158,0xe2deca,M.MATTE)
  v.box(0,3.237,.092,1.914,.224,.079,red,M.METAL)
  sign(v,0,3.238,.141,1.485,.139,['MILKSHAKES','SANDWICHES','BREAKFAST'][j],offwhite,'Narrow',633,4)
  if(l===2)for(let k=0;k<6;k++){
   v.front(-.229,2.487+k*.108,.093,1.034+(k%3)*.079,.023,0x4a4031,M.MATTE)
   v.front(.719,2.487+k*.108,.094,.135,.027,0x64493b,M.MATTE)
  }
 }
 for(let j=0;j<5;j++){
  const v=farm.sub(-2.772+j*1.371,.052)
  v.box(0,2.293,0,.979,.756,.077,0x674835,M.PLANK)
  v.front(0,2.293,.041,.871,.667,0xe5dccb,M.MATTE)
  v.front(0,2.293,.048,.718,.51,0x766f60,M.MATTE)
  for(let i=-2;i<=2;i++)v.front(.142*i,2.239+.021*i,.052,.147,.137+.032*(i+j)%3,0xa09884,M.STONE)
 }
 for(let [x,z,a,k]of tables)dairySet(q.sub(x,z,a,.159),l,k,false)
 for(let j=-1;j<=1;j++){
  let v=q.sub(j*2.716-4.962,-3.264)
  v.box(0,3.592,0,.367,.146,2.811,steel,M.METAL)
  v.box(0,3.501,0,.323,.046,2.743,0xffebbb,M.GLOW)
 }
}


function windowBadge(p,w,l){
 if(!l)return
 const color=0xaa2523
 const lines=[['Peninsula Creamery',.145,.501,'Script',.991],['DAIRY STORE',-.248,.266,'Sans',.938]]
 for(let [label,y,h,font,scale]of lines){
  for(let d of [-1,1])sign(p,.014*d,y+.016*d,0,w*scale,h,label,vanilla,font,701,1)
  sign(p,0,y,.007,w*scale,h,label,color,font,694,1,false,true)
 }
}
function frame(p,w,h,l,base=.732,upper=0){
 glazing(p,0,w,base,h,max(1,round(w/1.478)),offwhite,l,-.091,upper,.058,.379)
 p.box(0,base/2,-.071,w+.015,base,.213,vanilla,M.STUCCO)
 p.box(0,.201,.054,w+.021,.154,.064,red,M.TILE)
 p.box(0,base-.026,.062,w+.074,.101,.209,steel,M.CHROME)
}
function entryPanel(q,l,w=1.143){
 entry(q,0,-.087,w,3.571,silver,l,'',false,2.492,.157)
 q.box(0,1.391,.018,w+.007,.089,.042,steel,M.METAL)
 q.box(0,3.019,-.188,w-.06,1.016,.043,0x3e4443,M.METAL)
 if(l){
  q.ring(0,2.973,.041,.358,.166,.019,0x506fd8,M.GLOW,17,0,pi*2)
  sign(q,0,2.974,.067,.559,.172,'OPEN',redLight,'Sans',715,1,true)
  sign(q,0,2.312,.061,.402,.143,'900',offwhite,'Sans',568,2)
 }
}
function dairyHood(v,w,l){
 v.box(0,3.742,.783,w,.17,1.793,0xe2dece,M.STUCCO)
 v.box(0,3.847,1.652,w+.053,.299,.097,red,M.METAL)
 v.box(0,4.061,1.649,w+.064,.138,.129,0xbbb9b1,M.METAL)
 if(l)for(let i=1;i<round(w/2.884);i++){
  let x=w*(i/round(w/2.884)-.5)
  v.box(x,3.641,.934,.133,.039,.374,0xffedcb,M.GLOW)
 }
}
function frieze(q,w,l){
 const title='Peninsula Creamery'
 if(!l)return
 sign(q,.017,.123,.013,w,.621,title,0x704738,'Script',640,2)
 sign(q,0,.147,.034,w,.621,title,red,'Script',633,2,false,true)
 sign(q,0,-.379,.036,w*.867,.287,'DAIRY STORE',0x883a2d,'Sans',666,8)
}


function retailCorner(b,l){
 const v=grill(b),s=frontChanning(b),h=5.677
 dairyRoom(v,l)
 // High Street has the thin aluminum door and a painted wordmark on
 // each side. The smaller knockout over the door holds a red OPEN tube.
 v.box(-4.935,4.641,-.081,9.893,2.104,.209,vanilla,M.STUCCO)
 let entryX=-5.557
 entryPanel(v.sub(entryX,0),l)
 const windows=[[-7.981,3.716],[-2.491,4.984]]
 for(let [x,w]of windows){
  const p=v.sub(x,0)
  frame(p,w,3.619,l,.701,2.912)
  windowBadge(p.sub(0,.056,0,1.974),min(w-.438,3.262),l)
 }
 v.box(-.074,1.839,-.065,.144,3.701,.159,silver,M.METAL)
 frieze(v.sub(-8.044,.048,0,4.727),5.797,l)
 if(l){
  // Small red door sticker and the white outdoor menu by the handle.
  v.disk(-6.376,1.635,.051,.226,.226,red,M.MATTE,8)
  v.ring(-6.376,1.635,.066,.193,.193,.011,vanilla,M.METAL,8,0,pi*2)
  sign(v,-6.372,1.628,.073,.314,.119,'STOP',offwhite,'Sans',720,1)
  v.box(-4.662,1.449,.069,.438,.576,.031,vanilla,M.MATTE)
  for(let j=0;j<6;j++)v.front(-4.666,1.63-j*.071,.087,.261+(j%2)*.096,.017,0x754739)
 }
 dairyHood(v.sub(-4.884,0),13.085,l)
 s.box(4.266,4.636,-.093,8.561,2.11,.232,vanilla,M.STUCCO)
 frame(s.sub(4.234,0),8.461,3.624,l,.776,2.878)
 windowBadge(s.sub(2.629,.028,0,1.977),3.028,l)
 if(l){
  const neon=s.sub(5.414,.073,0,2.639)
  sign(neon,0,0,.014,3.141,.246,'MILKSHAKES',0xed5239,'Narrow',723,4,true,true)
  qSupports(s,8.47)
 }
 dairyHood(s.sub(6.684,0),13.378,l)
 s.box(-.86,3.844,1.645,1.741,.289,.093,red,M.METAL)
 s.box(-.863,4.065,1.664,1.723,.138,.089,steel,M.METAL)
 s.box(-.866,3.722,.83,1.746,.134,1.742,vanilla,M.STUCCO)
 if(l)frieze(s.sub(13.933,.03,0,4.682),5.342,l)
}
function qSupports(s,w){
 for(let x of [0,w*.671,w-.065])s.box(x,1.869,-.078,.093,3.712,.157,silver,M.METAL)
}
function rearFacade(q,w,h,l,num){
 q.front(0,h/2,-.021,w+.044,h,0xe0d4bd,M.STUCCO)
 cap(q,w,h,0xafa79a,M.METAL)
 const n=max(1,round(w/4.689)),u=w/n
 for(let k=0;k<n;k++){
  let v=q.sub(u*(k+.5-n/2),0)
  if(k===0&&num){
   door(v,0,.037,1.496,2.829,0x776458,l)
   v.box(0,3.051,.464,2.183,.112,1.03,0x9f4b34,M.METAL)
   if(l)sign(v,0,2.507,.216,.547,.177,num,offwhite,'Sans',567,3)
  }else{
   grating(v,0,u-.783,1.983,min(3.503,h-.611),4,steel,23,l,.081,2)
   if(l)v.box(0,1.924,.071,u-.63,.123,.341,0xc2a78c,M.STONE)
  }
 }
}
function loading(q,w,h,l,num){
 q.box(0,h/2,-.069,w+.038,h,.142,0xd1c6ae,M.STUCCO)
 cap(q,w,h,0xa79a88,M.METAL)
 const n=max(1,round(w/5.21)),u=w/n
 for(let i=0;i<n;i++){
  let p=q.sub((i+.5-n/2)*u,0)
  if(i===n-2&&num){
   door(p,-.248,.047,1.261,2.488,0x7f766b,l)
   p.box(-.23,2.685,.631,2.393,.124,1.328,red,M.METAL)
   if(l)sign(p,-.242,2.222,.247,.548,.183,num,offwhite)
  }else if(i%3===0||i===1){
   p.box(0,1.642,.041,u-.526,2.976,.115,0x74695c,M.METAL)
   p.front(0,1.669,.113,u-.737,2.769,0x9a9690,M.METAL)
   if(l)for(let j=1;j<=21;j++)p.box(0,.303+j*.124,.121,u-.81,.024,.019,0x635e56,M.METAL)
   if(l)p.box(0,3.226,.486,u-.271,.088,1.176,0x887a70,M.METAL)
  }else{
   grating(p,0,u-.962,1.349,2.978,4,steel,23,l,.062,3)
   if(l)p.box(0,3.123,.133,u-.831,.097,.378,0x857260,M.METAL)
  }
 }
}
function terrace(b,l,g){
 const q=corner(b)
 if(b){
  const soil=0x573e2a,R=rng(905)
  q.flat(-.938,.117,9.687,7.989,23.189,0xb7b2aa,M.CONCRETE)
  q.flat(-12.982,.117,-1.105,25.361,2.706,0xc5bbb0,M.CONCRETE)
  let p=new Frame(b,-97.957,594.234)
  p.flat(0,.113,0,9.654,10.382,0x857f75,M.ROAD)
  // Two long slab planters frame the entry without blocking the sidewalk.
  for(let [x,z,w,d]of [[-95.864,573.04,1.487,.562],[-99.34,572.959,1.593,.584],[-94.71,580.289,.593,2.841],[-94.667,587.714,.651,2.86]]){
   const v=new Frame(b,x,z)
   v.box(0,.274,0,w,.337,d,0x9c8e77,M.STONE)
   v.box(0,.463,0,w-.073,.064,d-.082,soil,M.SOIL)
   const k=max(w,d),t=w>d?0:pi/2
   for(let j=-2;j<=2;j++)bush(v.sub(0,0,t),k*.187*j,.473,0,.271,R.b(.237,.442),0x4e6434,R,l,j===1?0xa14142:0)
  }
 }
 for(let [x,z,a,j]of walkTables){
  const p=new Frame(b,x,z,a,.119)
  if(g)g.rect(p,0,0,1.75,.624)
  else dairySet(p,l,j,true)
 }
}
export function dairyWalls(g){
 terrace(null,0,g)
 for(let [x,z,w,d]of [[-95.864,573.04,1.487,.562],[-99.34,572.959,1.593,.584],[-94.71,580.289,.593,2.841],[-94.667,587.714,.651,2.86]])g.rect(new Frame(null,x,z),0,0,w,d)
}
export function dairyPeople(dine,stand){
 for(let [x,z,a,j]of walkTables)if(j===2||j===3)for(let d of [-1,1]){
  const p=new Frame(null,x,z,a,.119).sub(d*.603,0,d*pi*.5)
  dine(p,21+j*3+d)
 }
 for(let [x,z,a,j]of tables){
  if(j===0||j===5)continue
  let p=grill(null).sub(x,z,a,.159)
  for(let d of [-1,1])if(d===1||j!==4)dine(p.sub(.608*d,0,d*pi/2),21+3*j+d)
 }
 stand(grill(null).sub(-6.982,-5.667,-1.721),29)
 stand(grill(null).sub(-5.681,-7.91,1.413),23)
}
export function dairy(b,r,l){
 if(r[0]===59334){
  const h=4.122
  b.poly([r[4]],h,0x8d887f,M.GRAVEL)
  perimeter(b,r,(q,w,i)=>i===2?loading(q,w,h,l,'904'):rearFacade(q,w,h,l))
  return
 }
 const h=5.675
 b.poly([r[4]],h-.103,0x878479,M.GRAVEL)
 retailCorner(b,l)
 terrace(b,l)
 perimeter(b,r,(q,w,i)=>{
  if(i===4||i===5){
   let excess=i===4?w-9.829:w-8.472,v=q.sub(i===4?-(w-excess)/2:(w-excess)/2,0)
   v.front(0,h/2,-.042,excess+.041,h,vanilla,M.STUCCO)
   v.box(0,3.731,.083,excess+.018,.184,.271,0x9b3b30,M.METAL)
   cap(q,w,h,0xb5a997,M.METAL)
   let n=i===4?1:3
   for(let k=0;k<n;k++){
    const t=excess/n,x=t*(k+.5-n/2)
    if(k===1&&i===5)door(v,x,.077,1.52,2.848,0x806753,l)
    else{
     grating(v,x,t-.952,1.149,3.095,5,steel,23,l,.083,3)
     if(l)v.front(x,1.869,.237,t-1.031,.952,0xb1b5aa,M.GLASS)
    }
   }
  }else if(i===0||i===1)rearFacade(q,w,h,l)
  else loading(q,w,h,l,i===2?'904':'')
 })
}

