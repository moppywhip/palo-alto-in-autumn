import {showroom219} from './showroom219.js'
import {buildSteam} from './steam.js'
import {araki201} from './university201.js'
// Individual elevations of the first block east of Emerson. The 2018
// historic evaluation of 233/235 also documents the film archive at 227.
import {Frame,segment} from './mesh.js'
import {pi,TAU,cos,sin,max,min,abs,round,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {glazing} from './display.js'
import {poster} from './theatre.js'
import {bush,pots,bed} from './garden.js'
import {upperWindow} from './shop.js'
const plaster=0xefe7dc,jamb=0x3c3936,oak=0x9e653d,copper=0xbe7545,brick=0xa45740,moss=0x878135
// 233 University, as seen from the other side of the avenue. The name is
// painted on the beam. Paper covers most of the divided lights behind it.
function tapRoom(v,l){
 const sash=0xf4f0e8,putty=0xd4ccc0,blue=0x23302d
 sign(v,0,3.161,.307,2.678,.264,'THE TAP ROOM',0x292828,'Sans',550,5,false,true)
 const a=reveal(v,0,1.543,.161,2.743,.516,putty,M.PLANK)
 a.box(0,1.461,-.326,1.638,2.746,.223,blue,M.PLANK)
 a.front(0,1.472,-.185,1.52,2.6,0x2d261e,M.GLASS)
 for(let s of [-1,1]){
  a.box(.666*s,1.439,.032,.259,2.62,.164,sash,M.PLANK)
  a.box(.481*s,1.246,.034,.124,2.097,.076,plaster,M.PLANK)
 }
 a.box(0,2.482,.032,1.282,.411,.124,sash,M.PLANK)
 a.box(0,.673,.024,1.052,1.025,.106,sash,M.PLANK)
 a.box(0,1.664,.03,1.043,.087,.104,sash,M.PLANK)
 glazing(a,0,.878,1.149,2.262,1,plaster,l,.036,1.685,.043,.35)
 sign(a,0,2.474,.097,.6,.208,'233',jamb,'Serif',610,19)
 if(l){
  a.front(0,.654,.08,.807,.714,putty,M.PLANK)
  a.front(0,.655,.084,.757,.666,sash,M.PLANK)
  a.box(.472,1.098,.138,.069,.239,.14,bronze,M.METAL)
  a.ball(.469,1.158,.219,.045,0xae9968,M.CHROME)
  a.box(-.134,1.913,.003,.173,.207,.004,0xd6cdbb,M.FABRIC)
  for(let x of [-.902,0,.902]){
   v.pipe([x,3.672,.017],[x,3.703,.448],.019,jamb,M.METAL)
   v.pole(x,.441,3.544,.153,.153,jamb,M.METAL,.047,12)
   v.pole(x,.441,3.536,.011,.139,0xe3d4b2,M.METAL)
  }
 }
 for(const d of [-1,1]){
  const q=v.sub(d*1.952,0)
  q.box(0,.626,-.145,2.359,1.251,.299,brick,M.BRICK)
  q.box(0,1.227,.022,2.442,.107,.234,0xbca999,M.STONE)
  q.front(0,2.001,-.455,2.452,1.603,0x342b24)
  q.box(0,2.011,-.319,2.374,1.469,.036,0x393227,M.GLASS)
  q.box(0,1.271,-.207,2.359,.063,.47,putty,M.PLANK)
  glazing(q,0,2.36,1.286,2.756,5,sash,l,-.086,2,.063,.577)
  if(!l)continue
  for(let j=-2;j<=2;j++)for(let high of [0,1]){
   const x=j*.472,y=high?2.37:1.649
   if(!high&&j===(d>0?-1:1))continue
   // Paper is slightly bowed between the pieces of tape at its corners.
   const shade=tint(0xe6e1d8,.885+.064*Math.cos(13*j+d+high))
   const u=q.sub(x,-.119,.018*Math.sin(j*3+d))
   for(const s of [-1,1])u.sub(s*.103,0,.079*s).front(0,y,0,.208,.674,shade,M.FABRIC)
   if(l===2)for(const s of [-1,1])u.front(s*.152,y+.276,.006,.072,.029,0xd5c5a7,M.FABRIC)
  }
 }
}
function archive(b,rec,l){
 shell(b,rec,l,plaster,M.STUCCO,'N')
 const w=7.62,q=new Frame(b,58.69,-11.49)
 const grey=0x383634,glaze=0x3e4243
 q.box(0,5.337,0,w,1.738,.19,plaster,M.STUCCO)
 for(let s of [-1,1]){
  q.box(s*3.483,3.114,.016,.643,6.113,.243,plaster,M.STUCCO)
  q.box(s*3.477,6.17,.034,.667,.177,.305,paper,M.STONE)
  q.box(s*3.482,.323,.089,.696,.421,.233,0xb1aaa0,M.STONE)
  q.box(s*2.799,5.392,.165,.195,.104,.195,0x494641,M.METAL)
  q.box(s*2.799,5.405,.271,.178,.096,.047,0xf4e4c4,M.GLOW)
 }
 course(q,0,4.637,.013,w,paper,[[-.12,.211,.175],[.023,.091,.301,.89],[.154,.197,.382],[.286,.081,.457,.88],[.347,.077,.566],[1.432,.1,.185]])
 if(l)for(let j=-27;j<=27;j++)q.box(j*.133,4.542,.207,.061,.115,.161,0xfff8ea,M.STUCCO,61)
 for(let j=-6;j<=6;j++)q.box(j*.512,4.786,.397,.207,.061,.105,plaster,M.STUCCO)
 // Deeply recessed oak display doors flanked by film posters under the transom.
 let back=reveal(q,0,2.783,.158,3.215,1.106,grey,M.PLANK)
 back.front(0,1.67,0,2.79,3.121,0x252424,M.PLANK)
 door(back,0,.032,1.826,2.659,oak,l,'',true,23,true,.596)
 if(l)for(let s of [-1,1]){
  for(let y of [1.403,1.928])back.box(.442*s,y,.148,.826,.041,.059,oak,M.PLANK)
  back.box(.442*s,1.543,.134,.042,1.624,.06,oak,M.PLANK)
 }
 q.box(0,3.191,-.366,6.399,.218,1.714,grey,M.PLANK)
 for(let [x,width]of [[-2.289,1.698],[0,2.817],[2.289,1.698]])pane(q,x,width,3.368,4.319,1,grey,16,l,.021,0,.082,0x444541)
 for(let s of [-1,1]){
  let a=q.sub(s*2.278,-.007)
  a.box(0,.437,-.082,1.747,.657,.396,0x5e5a51,M.STONE)
  a.front(0,1.904,.018,1.782,2.347,0x1f1f1d,M.GLASS)
  a.front(0,1.939,.036,1.432,2.14,0xeadaae,M.POSTER,poster(s>0?1:0))
  for(let h of [-1,1]){
   a.box(h*.884,1.781,.071,.107,3.368,.207,grey,M.METAL)
   a.box(h*.737,1.938,.071,.035,2.18,.065,0x967a4a,M.METAL)
   a.box(0,1.94+h*1.084,.062,1.472,.035,.065,0xaf9357,M.METAL)
  }
  if(l===2){
   for(let j=0;j<5;j++)a.front(0,.222+j*.111,.119,1.617,.013,0x272728)
   a.box(0,2.999,.148,1.25,.021,.038,0xffdeaa,M.GLOW)
  }
 }
}
function mills(b,rec,l){
 shell(b,rec,l,brick,M.BRICK,'NE')
 let q=new Frame(b,70.12,-11.46)
 // Rough brickwork with a double stepped cornice, recessed wood beam
 // supported on individual corbels and segmental brick arches.
 q.front(0,4.677,0,15.24,2.906,brick,M.BRICK)
 for(let [x,w]of [[-7.367,.506],[0,1.132],[7.312,.616]])q.box(x,1.692,-.091,w,3.371,.212,brick,M.BRICK)
 course(q,0,5.029,0,15.25,brick,[[.031,.222,.099,.793],[.667,.823,.205],[1.087,.116,.233,.848],[1.145,.069,.263,1.19]],M.BRICK)
 q.box(0,5.575,.204,14.742,.284,.18,0x675040,M.PLANK)
 for(let j=-3;j<=3;j++)q.box(j*2.174,5.576,.251,.138,.394,.292,0x452f23,M.PLANK)
 for(let s of [-1,1]){
  let v=q.sub(s*3.843,0)
  archBand(v,0,3.226,.044,6.611,.74,.371,0xd39a78,M.BRICK,l,59,brick)
  v.box(0,3.16,.123,6.599,.499,.353,0xefe9db,M.PLANK)
  for(let y of [2.884,3.419])v.box(0,y,.185,6.664,.064,.348,paper,M.PLANK)
  v.box(0,2.797,.145,6.313,.128,.265,tint(paper,.864),M.PLANK)
  if(s<0)tapRoom(v,l)
  else{
   sign(v,0,3.169,.307,3.11,.346,'MILLS FLORIST',iron,'Sans',680,1,false,true)
   let a=reveal(v,0,5.955,.15,2.793,.269,paper,M.PLANK,.026)
   const yellow=0x938632
   a.box(0,1.447,-.041,5.987,2.642,.093,yellow,M.PLANK)
   for(let j=-2;j<=2;j++){
    let x=j*1.174
    a.box(x,1.427,.049,.085,2.526,.066,moss,M.PLANK)
    if(abs(j)>1)continue
    for(let y of [1.274,1.786]){
     pane(a,x,1.07,y-.146,y+.146,3,moss,16,l,.038,y,.03,0x5e5940)
     a.front(x,y,.12,1.148,.027,yellow,M.PLANK)
    }
   }
   for(let i=0;i<=5;i++)a.box(0,.185+i*.501,.042,5.887,.052,.124,0x807326,M.PLANK,29)
   tiles(v,0,2.556,.004,6.016,.428,.241,0xae4f32,l)
   if(l)for(let s of [-1,1]){
    v.pole(s*2.819,.163,.143,.77,.049,iron,M.METAL,.049,7)
    v.pole(s*2.819,.163,.821,.085,.051,0xe3b544)
   }
  }
 }
 let a=new Frame(b,77.74,-26.66,-pi/2)
 a.front(0,3.066,0,30.406,6.132,0x975d40,M.BRICK,null,[.74,.79,1,1])
 a.box(0,6.08,0,30.423,.16,.271,0x986b53,M.BRICK)
 let v=a.sub(-12.895,.013)
 v.front(0,2.872,.012,4.623,5.732,brick,M.BRICK)
 v.front(0,1.583,.038,1.824,2.928,plaster,M.STONE)
 v.front(0,1.489,.062,1.553,2.673,0x664532,M.PLANK)
 v.front(0,2.077,.078,1.24,1.014,0x2c3639,M.GLASS)
 archBand(v,0,3.159,.091,2.578,.412,.351,0xb98461,M.BRICK,l,24,brick)
 tiles(v,0,2.913,.065,2.015,.499,.219,0x9d4e32,l)
 v.box(0,3.37,.146,1.807,.244,.141,0x795336,M.PLANK)
 sign(v,0,3.383,.221,1.53,.186,'MILLS FLORIST',paper,'Fraunces',560,3)
 for(let i=0;i<3;i++){
  const x=-7.026+i*4.36
  archBand(a,x,3.953,.046,1.846,.266,.244,0xad7758,M.BRICK,l,19,0x934a30)
  a.arch(x,2.42,.023,1.835,1.807,cream,M.STONE)
  a.box(x,3.19,.046,1.505,1.297,.08,0x25201c,M.PLANK)
  if(l){
   for(let j=-4;j<=4;j++)a.box(x+.163*j,3.225,.116,.024,1.334,.031,iron,M.METAL)
   for(let y of [2.614,3.658])a.box(x,y,.14,1.544,.042,.041,iron,M.METAL)
   a.pole(x,.252,3.388,.748,.014,iron)
   a.pole(x,.252,3.073,.344,.093,0xf2d694,M.GLOW,.127,5)
   a.pole(x,.252,3.413,.154,.163,iron,M.METAL,.021,5)
  }
  a.box(x,2.427,.056,1.866,.136,.287,plaster,M.STONE)
 }
 const r=a.sub(10.965,0)
 r.box(0,2.472,.021,8.087,4.746,.049,paper,M.STUCCO)
 pane(r,0,7.875,3.196,4.761,5,paper,16,l,.073,0,.138,0x5e5955)
 for(let d of [-1,1]){
  pane(r,2.453*d,1.926,.586,2.958,2,plaster,23,l,.075,0,.106)
  r.box(2.453*d,1.743,.152,1.755,2.188,.058,0x784031,M.PLANK)
 }
 r.front(0,1.512,.047,1.994,2.731,0x302b25,M.PLANK)
 door(r,0,.061,1.309,2.817,paper,l,'',false,23,true,.648)
}
export const theatreRow={1001:araki201,1002:storefront219,1004:archive,1005:mills}
// The long frameless window at 219 and the much narrower restaurant at
// 209 share a single 75-foot parcel. 219 is between tenancies in this scene.
function storefront219(b,rec,l){
 shell(b,rec,l,0xdfd6c7,M.STUCCO,'N')
 showroom219(b,l)
 buildSteam(b,l)
}
