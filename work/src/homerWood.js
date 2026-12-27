// Wood buildings opposite the Queen Anne at 201 Homer. A one-storey
// plumber's shop, the old loft and the two-storey shop with alley stairs.
import {Frame} from './mesh.js'
import {M,pi,tint,round,rng} from './palette.js'
import {sign} from './atlas.js'
import {wall,openings} from './eastMasonry.js'
import {glazing,entry,tracklights} from './display.js'
import {barnLamp,pane} from './millwork.js'
import {chair} from './props.js'
import {bush} from './garden.js'
import {emerson,stable,step,shop,back,grade as F,fromHomer} from './homerRowPlan.js'
import {cashZ,interiorW,cashX} from './homerCassisPlan.js'
import {cassis} from './homerCassis.js'

const snow=0xf5f2e9,cream=0xece9de,shadePaint=0xdad6ca,clap=0xe9e9e0,
 gray=0xb3bdc3,mint=0xdfdfd4,iron=0x37383b,steel=0x67625d,black=0x222725,
 tile=0xbeb3a1,gold=0xc59d56,green=0x3f5a4d,ink=0x263e37,navy=0x374359,
 maple=0xc28a54,walnut=0x724326,linen=0xd5c3a7
const start=431.749,loft=457.159,stairEnd=439.274,garage=452.613
const lower=4.864,upper=6.156,rise=7.169
const shopW=stable-emerson,shopD=loft-start,homeW=step-stable,homeD=garage-cashZ
const pair=[-1,1]

function crown(q,w,y,c,l,pitch=.193){
 for(let [off,h,d,t]of [[-.398,.132,.149,.94],[-.322,.065,.131,.803],[-.237,.138,.227,.982],[-.122,.064,.291,.962],[-.065,.079,.367,1],[.014,.062,.433,.878]]){
  q.box(w/2,y+off,d*.5-.069,w+.006,h,d,tint(c,t),M.PLANK)
 }
 if(!l||!pitch)return
 const n=round((w-.125)/pitch)
 for(let i=0;i<n;i++){
  let x=.082+(i+.5)*(w-.164)/n
  q.box(x,y-.224,.172,.091,.162,.109,c,M.PLANK)
  if(l===2)q.box(x,y-.279,.183,.07,.063,.114,shadePaint,M.PLANK)
 }
}
function sash(q,l,t=cream,blind=false){
 const {s,h,w}=q,u=(s+h)/2
 pane(q,0,w,s,h,1,t,blind?M.BLINDS:M.WINDOW,l,0,u,.047,blind?0xa09782:0x829099)
 for(let side of pair){
  q.box(side*(w*.5+.036),u,.162,.108,h-s+.239,.08,t,M.PLANK)
  q.box(0,side<0?s-.043:h+.037,.158,w+.208,.105,.119,t,M.PLANK)
 }
 q.box(0,s-.109,.164,w+.337,.079,.231,tint(t,.864),M.PLANK)
 if(!l)return
 q.box(0,h+.123,.167,w+.291,.067,.172,snow,M.PLANK)
 q.box(0,u,.056,w,.094,.105,t,M.PLANK)
 for(let x of [-1,1])q.box(x*(w/2-.022),u,.064,.061,h-s,.116,t,M.PLANK)
}
function caps(f,w,h,upper=false){
 for(let x of [.112,w-.123]){
  f.box(x,h*.499,.023,.201,h,.102,cream,M.PLANK)
  f.box(x,.258,.053,.227,.368,.139,shadePaint,M.PLANK)
  f.box(x,h-.326,.045,.266,.17,.177,snow,M.PLANK)
  if(upper)f.box(x,3.455,.057,.269,.165,.168,snow,M.PLANK)
 }
 f.box(w/2,.159,.023,w,.284,.112,shadePaint,M.PLANK)
}
function cashel(b,l){
 const f=fromHomer(b,stable,start),W=shopW
 const lintel=3.659,head=5.091,center=W/2
 const jamb=.228,bay=2.399,doorW=1.459,threshold=.892
 wall(f,0,jamb,0,head,clap,M.CLAP)
 wall(f,W-jamb,W,0,head,clap,M.CLAP)
 wall(f,jamb,W-jamb,lintel,head,clap,M.CLAP)
 function lowerPane(q,w,angled=false){
  glazing(q,0,w,.771,2.761,1,iron,l,0,0,.051,.396)
  glazing(q,0,w,2.78,lintel,angled?1:2,cream,l,0,0,.051,.356)
  q.box(0,.438,0,w,.686,.143,cream,M.PLANK)
  q.box(0,.474,.057,w-.122,.216,.056,iron,M.PLANK)
  q.box(0,.727,.027,w,.083,.14,cream,M.PLANK)
  q.box(0,2.756,.027,w,.094,.157,snow,M.PLANK)
  q.box(0,1.873,-.149,w-.074,1.646,.032,0x92816c,M.FABRIC)
  q.box(0,1.045,-.14,w-.072,.041,.056,shadePaint,M.PLANK)
  if(l){
   for(let j=0;j<31;j++)q.box(0,1.097+j*.052,-.121,w-.084,.014,.027,steel,M.PLANK)
   if(!angled)for(let j=0;j<6;j++)q.box((j-2.5)*.37,.233,.082,.258,.086,.021,0x969a98,M.METAL)
  }
  for(let s of pair)q.box(s*(w/2-.031),1.921,.015,.11,3.606,.166,snow,M.PLANK)
 }
 const spare=center-jamb-bay-doorW*.5
 for(let s of pair){
  const v=f.sub(center+s*(center-jamb-bay*.5),-.064)
  lowerPane(v,bay)
  const dx=spare,dz=threshold-.064
  const wing=f.sub(center+s*(doorW/2+dx/2),-.064-dz/2,s*Math.atan2(dz,dx))
  lowerPane(wing,Math.hypot(dx,dz),true)
 }
 const door=f.sub(center,-threshold)
 entry(door,0,0,doorW,2.775,iron,l,null,false,2.746,F)
 glazing(door,0,doorW,2.783,lintel,1,cream,l)
 door.box(0,.414,.026,doorW-.121,.535,.064,black,M.PLANK)
 if(l){
  door.box(0,1.775,.043,1.003,.353,.031,linen,M.PLANK)
  sign(door,0,1.832,.069,.954,.099,'CORNERSTONE',0x594850,'Fraunces',486,6)
  sign(door,0,1.707,.069,.759,.054,'C A P I T A L',0x594850,'Sans',557,5)
  door.box(0,.908,.047,.999,.177,.047,cream,M.PLANK)
  sign(door,0,.911,.076,.926,.077,'200  HOMER  AVENUE',navy,'Sans',631,2)
  f.box(.138,1.14,.113,.127,.158,.056,iron,M.METAL)
  f.disk(.138,1.151,.145,.037,.037,gold,M.CHROME)
 }
 f.box(center,.12,-threshold*.5,2.818,.091,threshold+.028,0xa7a194,M.TERRAZZO)
 f.box(center,3.69,-.532,W-.3,.104,1.061,cream,M.PLANK)
 for(let x of [.144,W-.141]){
  f.box(x,2.299,.049,.202,4.501,.155,snow,M.PLANK)
  f.box(x,.511,.053,.258,.942,.171,cream,M.PLANK)
  for(let y of [3.697,4.516]){
   f.box(x,y,.038,.253,.117,.213,shadePaint,M.PLANK)
   f.box(x,y+.056,.059,.293,.051,.231,snow,M.PLANK)
  }
 }
 crown(f,W,head,snow,l,.205)
 f.box(W/2,3.713,.038,W,.116,.162,snow,M.PLANK)
 // Long Emerson elevation. Return the parapet, then drop to a plain
 // cap and set the office lights in the narrow clapboards.
 const side=new Frame(b,emerson,start,pi/2)
 const cuts=[]
 for(let i=0;i<3;i++)cuts.push([1.257+1.712*i,2.692+1.712*i,1.07,3.342,.151])
 for(let x of [9.127,10.874,16.205,17.933,22.36])cuts.push([x,x+1.346,1.405,3.282,.149])
 const lights=openings(side,shopD,0,lower,clap,M.CLAP,cuts)
 for(let [i,v]of lights.entries()){
  if(i<3){
   glazing(v,0,v.w,v.s,v.h,1,iron,l,0,2.732,.048,.39)
   for(let s of pair)v.box(s*v.w/2,2.206,.155,.118,2.444,.129,cream,M.PLANK)
   v.box(0,1.019,.173,v.w+.31,.112,.226,cream,M.PLANK)
  }else sash(v,l,snow,i%3!==1)
 }
 caps(side,shopD,lower-.049)
 side.box(shopD/2,lower-.09,.056,shopD,.227,.183,cream,M.PLANK)
 side.box(shopD/2,lower+.012,.045,shopD,.059,.289,shadePaint,M.METAL)
 side.box(.14,4.997,.003,.28,.251,.142,cream,M.PLANK)
 side.pole(7.713,.113,.277,4.568,.058,shadePaint,M.METAL)
 if(l){
  for(let i=0;i<6;i++)side.pole(7.713,.111,.493+i*.811,.059,.073,0x9c9c8d,M.METAL)
  side.box(21.219,1.297,.121,.399,.68,.218,0x8a8c84,M.METAL)
  side.pole(21.219,.117,.116,1.045,.052,steel,M.METAL)
  side.pipe([21.219,1.352,.168],[21.219,1.352,.306],.12,iron,M.METAL)
  side.disk(21.219,1.352,.309,.1,.1,cream,M.MATTE)
  side.pipe([21.223,1.575,.149],[21.223,4.89,.15],.046,shadePaint,M.METAL)
 }
 cashelOffice(f,l,W)
}

function cashelOffice(f,l,w){
 const d=6.935
 f.box(.096,1.98,-d/2,.168,4.016,d,cream,M.STUCCO)
 f.box(w/2,2.018,-d,w,4.011,.113,0xd7ceba,M.STUCCO)
 f.flat(w/2,F+.005,-d*.5,w,d-.086,0x98806c,M.PLANK)
 f.box(w/2,3.813,-d*.5,w,.087,d,clap,M.STUCCO)
 if(!l)return
 for(let j=0;j<3;j++)tracklights(f,w*.5,-1.018-j*2.404,3.557,w-.682,5,l,iron)
 // A quiet conference room behind the Emerson return.
 const v=f.sub(5.724,-3.527,pi/2,F)
 v.box(0,.742,0,3.667,.09,1.169,walnut,M.PLANK)
 for(let s of pair){
  v.box(s*1.326,.359,0,.202,.706,.844,iron,M.METAL)
  for(let j=0;j<3;j++){
   const x=(j-1)*1.056
   chair(v.sub(x+.066*s,.917*s,s<0?.06:pi),l,navy,steel)
   if(l===2)v.box(x,.798,s*.385,.191,.027,.246,cream,M.PLANK)
  }
 }
 f.box(1.88,.549,-2.35,2.402,.813,.776,0x975835,M.PLANK)
 f.box(1.881,.991,-2.349,2.456,.082,.854,tile,M.LIMESTONE)
 f.box(2.248,1.142,-2.253,.099,.271,.079,iron,M.METAL)
 f.box(2.242,1.417,-2.239,.712,.411,.064,black,M.METAL)
 chair(f.sub(2.003,-3.463,-.261,F),l,ink,iron)
 f.box(2.217,1.685,-6.703,3.395,2.979,.454,walnut,M.PLANK)
 let r=rng(1905)
 for(let j=0;j<6;j++){
  let y=.763+j*.433
  f.box(2.218,y,-6.418,3.301,.058,.377,maple,M.PLANK)
  if(l===2)for(let i=0;i<29;i++){
   if(r()<.124)continue
   const h=r.b(.212,.381)
   f.box(.683+i*.109,y+h/2+.032,-6.356,.097,h,.209,r.pick([linen,maple,navy,walnut,mint,steel,iron]),M.FABRIC)
  }
 }
 for(let [x,z]of [[.543,-.894],[6.802,-6.253]]){
  f.pole(x,z,F,.562,.184,0xc5b99f,M.STONE,.294,14)
  bush(f,x,.682,z,.399,1.387,0x496444,r,l)
 }
}

function hayloft(b,l){
 const side=new Frame(b,emerson,loft,pi/2),d=back-loft,x=d*.511
 const [gate,door]=[
  openings(side,d,0,3.033,clap,M.CLAP,[[x-1.397,x+1.397,.168,2.798,.139]])[0],
  openings(side,d,3.033,upper,clap,M.CLAP,[[x-.963,x+.963,3.316,5.531,.139]])[0]
 ]
 caps(side,d,upper-.031)
 crown(side,d,upper,cream,l,0)
 for(let q of [gate,door]){
  const w=q.w,h=q.h-q.s,y=(q.s+q.h)/2
  const col=q===gate?shadePaint:mint
  for(let s of pair){
   const u=s*w*.25
   q.box(u,y,-.047,w*.5-.011,h,.12,col,M.CLAP)
   q.box(s*(w/2+.018),y,.144,.141,h+.252,.147,cream,M.PLANK)
   q.box(s*.042,y,.037,.074,h,.067,snow,M.PLANK)
   q.box(u,q.s+.112,.047,w*.5-.045,.132,.076,cream,M.PLANK)
   q.beam([u+s*w*.215,q.s+.164,.051],[u-s*w*.203,q.h-.144,.051],.117,.046,cream,M.PLANK)
   if(!l)continue
   for(let y of [q.s+.339,q.h-.392]){
    q.box(s*(w/2-.244),y,.105,.431,.051,.034,steel,M.METAL)
    q.pole(s*(w/2-.048),.153,y-.064,.132,.032,iron,M.METAL)
   }
   q.box(.136*s,y,.073,.069,.176,.036,steel,M.METAL)
   q.pole(.134*s,.128,y-.058,.116,.017,black,M.METAL)
  }
  q.box(0,q.h+.064,.157,w+.369,.133,.164,cream,M.PLANK)
  q.box(0,q.s-.013,.134,w+.177,.081,.311,shadePaint,M.PLANK)
 }
 // Timber hoist projecting from the upper doors. Its wall eyes, pin,
 // wheel and diagonal stays are visible from below the opening.
 side.box(x,5.764,.659,.159,.175,1.751,steel,M.METAL)
 if(l){
  for(let s of pair){
   side.beam([x+s*1.343,4.683,.071],[x+s*.059,5.713,1.043],.056,.054,iron,M.METAL)
   side.box(x+s*1.343,4.676,.066,.151,.347,.088,iron,M.METAL)
   side.box(x+s*.085,5.551,1.374,.021,.317,.124,black,M.METAL)
   barnLamp(side,x+s*1.771,2.841,.165,l,iron)
  }
  side.pipe([x-.111,5.419,1.374],[x+.111,5.419,1.374],.099,iron,M.METAL,.101,12)
  const wheel=side.sub(x,1.374,pi/2)
  for(let s of pair)wheel.disk(0,5.419,.113*s,.032,.032,gold,M.CHROME)
 }
 const rear=new Frame(b,emerson,back)
 caps(rear,shopW,upper)
 for(let i=0;i<2;i++){
  const lights=openings(rear,shopW,i*3.05,i?upper:3.05,clap,M.CLAP,
    [1.284,3.839,6.399].map((x,j)=>[x-.589,x+.589,i?3.75:j?.96:F,i?5.469:2.583,.141]))
  for(let [j,v]of lights.entries()){
   if(!i&&!j){
    v.box(0,1.354,-.02,v.w,2.644,.118,green,M.PLANK)
    v.box(.42,1.074,.112,.058,.184,.111,gold,M.CHROME)
    for(let y of [.652,1.579])v.box(0,y,.051,.924,.841,.053,tint(green,1.153),M.PLANK)
    if(l)sign(v,0,2.217,.051,.41,.121,'200',cream,'Fraunces',608,6)
   }else sash(v,l,cream,j%2)
  }
 }
 crown(rear,shopW,upper,snow,l,0)
 wall(new Frame(b,stable,back,-pi/2),0,d,2.757,upper,clap,M.CLAP)
 wall(fromHomer(b,stable,loft),0,shopW,4.403,upper,clap,M.CLAP)
}


function shiplap(b,l){
 const q=fromHomer(b,shop,cashZ)
 const a=shop-step,w=shop-stable
 const stair=openings(q,a,0,3.352,gray,M.CLAP,[[.091,a-.081,F,2.851,.128]])[0]
 stair.box(0,1.497,-.016,stair.w,2.668,.067,ink,M.PLANK)
 pane(stair,0,stair.w-.127,1.107,2.262,1,cream,M.GLASS,l,.019,1.947,.041,0x738686)
 stair.box(0,.648,.031,.73,.677,.067,green,M.PLANK)
 stair.box(-.398,1.046,.084,.066,.194,.084,gold,M.METAL)
 stair.disk(-.391,1.063,.157,.034,.034,gold,M.METAL)
 if(l)sign(stair,0,2.512,.036,.41,.156,'206',cream,'Fraunces',642,6)
 q.box(a*.5,2.965,.024,a,.238,.117,gray,M.CLAP)
 wall(q,a,shop-cashX-interiorW*.5,0,3.355,gray,M.CLAP)
 wall(q,shop-cashX+interiorW*.5,w,0,3.352,gray,M.CLAP)
 wall(q,a,w,3.248,3.361,gray,M.CLAP)
 q.box(a,5.316,.019,.127,3.712,.126,mint,M.PLANK)
 q.box(a,6.757,.056,.245,.116,.153,snow,M.PLANK)
 const t=7.548
 const windows=openings(q,w,3.352,t,gray,M.CLAP,[
  [1.333,2.516,4.193,6.009,.155],[3.329,4.678,4.352,5.943,.154],[5.44,6.633,4.192,6.01,.155]
 ])
 for(let [i,v]of windows.entries())sash(v,l,0x423f39,i!==1)
 for(let [y,h,d,c]of [[3.327,.155,.317,cream],[3.434,.077,.376,mint],[3.5,.071,.435,snow],[6.837,.062,.161,cream]]){
  q.box(w/2,y,.081,w+.009,h,d,c,M.PLANK)
 }
 for(let x of [.067,w-.073]){
  q.box(x,3.609,.042,.151,7.172,.107,cream,M.PLANK)
  q.box(x,3.713,.091,.197,.311,.126,snow,M.PLANK)
  q.box(x,6.854,.073,.199,.221,.144,snow,M.PLANK)
 }
 crown(q,w,t,cream,l)

 const turn=new Frame(b,shop,stairEnd,-pi/2)
 const sideLights=openings(turn,stairEnd-cashZ,0,rise,gray,M.CLAP,
  [[1.695,2.611,4.294,5.743,.15],[4.371,5.741,2.83,4.298,.15]])
 for(let v of sideLights)sash(v,l,mint,true)
 caps(turn,stairEnd-cashZ,rise)
 crown(turn,stairEnd-cashZ,rise,mint,l,0)
 const cap=new Frame(b,step,stairEnd)
 wall(cap,0,a,0,rise,gray,M.CLAP)
 cap.box(a/2,rise-.103,0,a,.193,.289,mint,M.PLANK)
 // Recess behind the boxed stairs. Windows above the string of lights.
 const lane=new Frame(b,step,garage,-pi/2),d=garage-stairEnd
 const lights=openings(lane,d,0,rise,gray,M.CLAP,[
  [1.682,2.852,4.277,5.859,.154],[5.742,6.873,4.285,5.852,.152],[8.134,9.343,4.266,5.852,.153]
 ])
 for(let v of lights)sash(v,l)
 caps(lane,d,rise)
 crown(lane,d,rise,mint,l,0)
 lane.pole(.337,.105,.294,6.829,.059,mint,M.METAL)
 if(l)for(let i=0;i<6;i++){
  let x=d-(2.618+i*1.457)
  lane.box(x,3.231,.06,.073,.163,.146,iron,M.METAL)
  if(i===0||i===5)barnLamp(lane,x+.209,2.577,.011,l)
 }
 const old=new Frame(b,stable,cashZ,pi/2)
 wall(old,0,homeD,4.475,rise,gray,M.CLAP)
 old.box(homeD/2,rise-.074,-.014,homeD,.151,.213,mint,M.METAL)
 const rear=new Frame(b,stable,garage)
 for(let v of openings(rear,homeW,2.319,rise,gray,M.CLAP,[[.783,1.861,4.45,6.19,.15],[4.169,5.445,4.434,6.179,.15]]))sash(v,l,snow)
 caps(rear,homeW,rise)
 rear.box(homeW/2,7.062,.019,homeW,.219,.245,mint,M.PLANK)
 const end=new Frame(b,stable,back),east=new Frame(b,step,back,-pi/2),h=3.068
 const [roll]=openings(end,homeW,0,h,gray,M.CLAP,[[.653,5.822,F,2.565,.086]])
 roll.box(0,1.319,-.051,roll.w,2.564,.144,0x788180,M.METAL)
 for(let i=0;i<5;i++){
  const y=.383+i*.48
  roll.box(0,y,.026,roll.w-.063,.461,.043,mint,M.PLANK)
  if(l)for(let j=0;j<6;j++)roll.box((j-2.5)*.832,y,.058,.758,.33,.032,i===4?0x707b79:gray,i===4?M.GLASS:M.METAL)
 }
 const [opening]=openings(east,back-garage,0,h,gray,M.CLAP,[[4.108,5.207,F,2.329,.127]])
 opening.box(0,1.239,.013,opening.w,2.156,.071,green,M.PLANK)
 opening.box(.406,1.087,.084,.089,.193,.084,steel,M.METAL)
 if(l){
  sign(opening,0,1.802,.074,.403,.123,'210',mint,'Sans',574,7)
  barnLamp(east,4.604,2.629,.038,l)
  for(let i=0;i<3;i++)east.pole(7.117+i*.24,.074,.292,2.417,.039,iron,M.METAL)
 }
 for(let [v,w]of [[end,homeW],[east,back-garage]])v.box(w*.5,h-.07,.021,w,.161,.225,shadePaint,M.PLANK)
}
function coping(b,l){
 const f=new Frame(b)
 const sheet=0xb6aea2
 for(let [u,x,v,z,y,t]of [
  [emerson,stable,start,loft,4.599,lower],
  [emerson,stable,loft,back,5.968,upper],
  [stable,step,cashZ,garage,6.766,rise],
  [step,shop,cashZ,stairEnd,6.764,rise],
  [stable,step,garage,back,2.892,3.068]
 ]){
  const w=x-u,d=z-v,X=(u+x)*.5,Z=(v+z)*.5
  f.flat(X,y,Z,w,d,sheet,M.ROOF)
  for(let a of [u+.067,x-.068])f.box(a,(y+t)*.5,Z,.107,t-y,d-.14,mint,M.METAL)
  for(let e of [v+.061,z-.068])f.box(X,(y+t)*.5,e,w,t-y,.116,clap,M.PLANK)
 }
 if(!l)return
 for(let [x,y,z]of [[13.86,4.602,440.606],[11.745,4.602,444.151],[13.367,5.965,459.672],[18.113,6.771,443.49]]){
  f.box(x,y+.355,z,1.259,.78,1.613,0xa9a69b,M.METAL)
  f.pole(x,z,y+.742,.052,.425,iron,M.METAL,.438,14)
  if(l===2)for(let k=0;k<6;k++)f.sub(x,z,k*pi/6).box(0,y+.796,0,.848,.021,.017,shadePaint,M.METAL)
 }
}
export function woodRow(b,l){
 cashel(b,l)
 hayloft(b,l)
 shiplap(b,l)
 coping(b,l)
 cassis(b,l)
}
