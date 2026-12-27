import {Frame} from './mesh.js'
import {pi,cos,sin,abs,ceil,floor,rng,M} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {iron,bronze,silver} from './millwork.js'
import {glazing,entry,tracklights,counter,tablet,displayCase} from './display.js'
import {chair} from './props.js'
import {pots,bush} from './garden.js'
import {emblem,menu,cups,pendants,bottle,bottleRack} from './laneDetails.js'

import {display} from './laneGlass.js'

// Five neighboring shopfronts share a very shallow flat roof, pressed
// against the two hips of the former Students Guild Hospital on Cowper.
// Shop coordinates begin at the cleaners' west corner on Lytton.
const whiting=0xebe8df,putty=0xc3b4a0,coffee=0x45372d,chestnut=0x63382d,
 cyan=0x31566d,rose=0x8e2e39,coal=0x25252a,sun=0xe3a12c,straw=0xc8a37e,
 feather=0xf2ede3,chairWood=0xd4a671,walnut=0x7e5135,lip=0x626367,paint=0x313136,
 pewter=0xc5c5c5,corn=0xe7dfca,sherry=0x793935,powder=0x6f8896,bronzeGold=0xc9aa65
const row=b=>new Frame(b,476.175,-152.743,.00763)
function cleaners(f,l){
 f.box(0,3.184,.091,4.682,.596,.184,0xd8d3be,M.METAL)
 sign(f,0,3.202,.207,4.368,.372,'LYTTON CLEANERS',0x25516e,'Narrow',731,4)
 let q=display(f,l,0,4.351,2.886,-1.316,.977,489,{depth:.316,wall:0xdedacf,trim:0x5a646b,frame:0xc2b597,cross:2.327,sill:.562,spacing:1.388,lower:0xb79873,coating:.332,d:6.441})
 q.box(.742,1.672,.017,2.906,.049,.074,0x9c9c92,M.METAL)
 q.box(.748,.917,.034,2.764,.176,.026,0xe1d7be,M.METAL)
 sign(q,.746,.918,.062,2.496,.133,'ALTERATIONS  •  SHIRTS',cyan,'Sans',659,6)
 counter(q.sub(.69,-1.824),2.543,1.192,.681,0x968475,0xdfded6)
 const R=rng(489)
 let wall=q.sub(-2.12,-3.36,-pi/2)
 for(let v of [wall,q.sub(.131,-4.916)]){
  let w=v===wall?5.557:3.427
  v.box(0,2.29,.344,w,.117,.293,0x606065,M.METAL)
  for(let j=0;j<ceil(w/.17)-1;j++){
   let x=-w*.5+.187+j*.17
   let c=R.pick([0xf4efd9,0xede9e5,0x9baab7,0x677d83,0x444554,0x969b9d,0xac646c])
   let h=R.b(.899,1.575)
   if(l===2){
    v.pole(x,.345,2.088,.172,.013,silver,M.METAL,.012,5)
    v.beam([x,2.14,.346],[x,1.956,.638],.049,.08,silver,M.METAL)
    v.box(x,1.859,.658,.083,.089,.02,feather,M.PLANK)
   }
   v.box(x,2.031-h/2,.364,.127,h,.526,c,M.FABRIC)
  }
 }
 if(l){
  tablet(q,.227,-1.748,1.207,l,1)
  for(let i=0;i<5;i++)q.box(1.565,1.244+.069*i,-1.774,.497,.064,.394,i===3?0xb9c9da:0xe8e6e2,M.FABRIC)
  sign(q,-1.314,1.485,.089,.547,.151,'OPEN',0xe64b2f,'Sans',745,1,true)
  for(let x of [-.856,.634])q.box(x,2.767,-2.736,.156,.057,3.861,0xffedc6,M.GLOW)
 }
}
function sanchoLogo(){
 return pic('lanes-lytton-sanchos',512,79,(g,w,h)=>{
  g.fillStyle='#fbf3d9';g.fillRect(0,0,w,h)
  g.fillStyle='#2d633e';g.fillRect(0,0,w,4);g.fillRect(0,h-5,w,5)
  textFit(g,'SANCHO’S',151,41,256,48,'Fraunces',740,'#a2291e',2)
  textFit(g,'TAQUERIA',391,41,194,37,'Narrow',696,'#316441',3)
 })
}
function sancho(f,l){
 f.box(0,3.171,.132,4.873,.772,.117,0x86573f,M.PLANK)
 sign(f,0,3.195,.204,4.779,.691,sanchoLogo())
 let q=display(f,l,0,4.641,2.809,1.324,1.173,491,{depth:.267,trim:0x473e34,frame:0xd0ae75,lower:0xaa643f,wall:0xd6b482,cross:2.361,sill:.478,spacing:1.294,coating:.332,d:6.848})
 q.box(-.756,1.323,.036,2.974,.043,.067,0x554539,M.METAL)
 let bar=q.sub(-.622,-4.372)
 counter(bar,3.018,1.222,.883,0x9d5037,0xd3c29f,M.TILE)
 counter(q.sub(-1.687,-1.985,pi/2),2.927,.917,.644,0x77563a,0xb98856)
 let fridge=q.sub(1.615,-5.364)
 fridge.box(0,1.204,0,1.095,2.169,.616,0x9c2c21,M.METAL)
 fridge.front(0,1.206,.32,.891,1.686,0x242828,M.METAL)
 bottleRack(fridge,l,0,.559,.879,.412,4,0xb8b2a1,[0x4f4332,0xc56825,0x3d5431,0x806735])
 if(!l)return
 for(let s of [-1,1])menu(q,-.364+s*.786,2.111,-6.647,1.498,.863,s<0?'TACOS':'BURRITOS',l,coffee,feather,0x39342f)
 q.box(-.593,1.551,-4.077,2.421,.037,.591,silver,M.METAL)
 for(let x of [-1.774,.579])q.pole(x,-3.93,1.198,.36,.023,silver,M.METAL)
 for(let j=0;j<3;j++){
  let v=q.sub(-.978,-.883-j*.962,pi/2)
  chair(v,l,chestnut,coal)
  bottle(v,l,-.113,1.041,.454,j===0?0x87362d:0x497133,.044,.212,corn)
  v.box(.065,1.141,.492,.131,.174,.084,silver,M.METAL)
 }
 tablet(bar,1.155,.289,1.247,l,1)
 pendants(q,l,-.278,-2.924,2.213,2.801,2.932,3,0xffd28d,iron)
 q.box(-1.431,1.897,.069,.783,.381,.043,0x232023,M.METAL)
 sign(q,-1.427,1.904,.109,.662,.201,'OPEN',0xff5d31,'Sans',715,4,true)
 if(l===2){
  for(let i=0;i<9;i++)q.box(1.743,1.204+.045*i,-3.187,.313,.044,.218,i%3?0xf1e4cd:0x8a502d,M.PLANK)
  for(let j=0;j<7;j++)q.box(-.699+j*.347,1.208,-4.129,.251,.063,.248,0x777a70,M.METAL)
 }
}
function chairSalon(q,l,w,barber=false){
 let dark=barber?0x352929:0x514449
 let frame=barber?0x936242:0xb7ab97
 for(let j=0;j<(barber?3:2);j++){
  let s=q.sub(-w/2+.164,-1.237-j*(barber?1.712:2.18),-pi/2)
  s.box(0,1.677,.035,1.271,1.539,.11,frame,M.PLANK)
  s.box(0,1.708,.101,1.105,1.378,.021,0x979c99,M.GLASS)
  counter(s.sub(0,.215),1.289,1.052,.428,frame,0xd5cec2)
  let a=s.sub(0,1.246,pi+(j%2?.208:-.171))
  a.pole(0,0,.167,.079,.354,silver,M.METAL,.276,9)
  a.pole(0,0,.245,.344,.086,silver,M.METAL,.096,8)
  a.box(0,.624,0,.591,.163,.547,dark,M.FABRIC)
  a.box(0,.953,-.285,.583,.603,.137,dark,M.FABRIC)
  if(l){
   for(let d of [-1,1]){
    a.box(.317*d,.78,.032,.072,.211,.239,silver,M.METAL)
    a.box(.316*d,.899,.005,.094,.073,.527,dark,M.FABRIC)
    a.beam([.205*d,.561,.144],[.205*d,.317,.428],.024,.037,silver,M.METAL)
   }
   a.box(0,.29,.475,.387,.051,.268,0x313031,M.METAL)
   if(barber)a.box(0,1.341,-.304,.292,.159,.106,dark,M.FABRIC)
   s.box(0,2.472,.173,.991,.061,.059,0xffe6b3,M.GLOW)
   for(let i=0;i<6;i++)s.pole(-.513+.086*i,.272,1.076,.241-.042*(i%3),.035,i===2?0x617b6b:feather,M.MATTE,.027,6)
  }
 }
 if(l){
  counter(q.sub(.819,-4.758),1.485,1.197,.723,barber?walnut:0xd4bba9,feather)
  pots(q,.78,-2.584,rng(barber?495:493),l,1.477,barber?0:0xdb8a9f)
  tracklights(q,0,-3.656,2.723,2.624,4,l)
 }
}
function pole(f,l){
 let q=f.sub(1.734,.269)
 q.pole(0,0,1.707,.774,.112,feather,M.METAL,.112,14)
 for(let s of [-1,1]){
  q.pole(0,0,2.066+s*.427,.085,.131,silver,M.CHROME,.146,12)
  q.pole(0,0,2.069+s*.494,.077,.137,iron,M.METAL,.123,11)
  q.box(0,2.072+s*.473,-.13,.089,.087,.321,iron,M.METAL)
 }
 q.ball(0,2.703,0,.154,0xffefc9,M.GLOW,.172,.154,9)
 if(!l)return
 let b=q.b
 for(let [a,c] of [[0,0xa52627],[pi,0x284274]]){
  let n=l===2?32:18
  const p=(j,dy)=>q.p(.114*cos(a+j*5*pi/n),1.714+.682*j/n+dy,.114*sin(a+j*5*pi/n))
  for(let j=0;j<n;j++)b.quad(p(j,0),p(j,.062),p(j+1,.062),p(j+1,0),c,M.METAL)
 }
}
function monique(f,l){
 let q=display(f,l,0,3.478,2.934,.981,.957,493,{depth:.249,sill:.493,trim:0x615b54,frame:putty,lower:0x383836,cross:2.378,d:5.432,wall:0xe3d9c7,coating:.326})
 f.box(0,3.183,.098,3.534,.473,.103,0x373434,M.PLANK)
 sign(f,.174,3.192,.17,2.732,.206,'HAIR BY MONIQUE',0xf1e6d8,'Sans',482,6)
 sign(f,-1.473,3.196,.178,.416,.36,'M',0xddbb9f,'Script',553,0)
 chairSalon(q,l,3.398)
 if(l)sign(q,-.611,1.269,.091,1.71,.151,'HAIR BY MONIQUE',0xf6eada,'Sans',479,4)
}
function sam(f,l){
 let q=display(f,l,0,3.702,2.833,-1.198,1.007,495,{depth:.268,sill:.504,trim:0x5a584e,frame:putty,lower:0x89674e,cross:2.374,d:6.363,wall:0xddd0b8,coating:.326})
 f.box(0,3.129,.126,3.714,.589,.151,0xeaddba,M.PLANK)
 let svg=emblem('ly-barber',419,65,[
  ['SAM’S',94,33,157,48,'Fraunces',678,2,'#8d3030'],
  ['BARBER STYLING SHOP',289,33,229,28,'Narrow',617,1,'#284363']
 ])
 sign(f,0,3.133,.221,3.557,.514,svg)
 pole(f,l)
 chairSalon(q,l,3.641,true)
 if(l){
  q.box(.557,.963,.043,2.457,.108,.044,0xccb88c,M.PLANK)
  sign(q,.551,1.588,.097,1.987,.447,'Sam’s',feather,'Script',680,7)
  sign(q,.548,1.274,.097,1.932,.166,'BARBER SHOP',feather,'Narrow',591,5)
  q.box(.519,.733,-.411,1.875,.113,.365,0x8b6e51,M.PLANK)
  for(let s of [-1,1])q.box(.522+s*.767,.434,-.393,.067,.523,.235,iron,M.METAL)
 }
}

function lattice(q,l,w,h,x,y){
 let g=q.sub(x,.081,0,y),c=0x454446
 for(let s of [-1,1]){
  g.box(0,s*h/2,0,w,.033,.023,c,M.PLANK)
  g.box(s*w/2,0,0,.028,h,.023,c,M.PLANK)
 }
}
function cornerSash(q,l,x,w,n,cross=true){
 let f=q.sub(x,.02)
 f.box(0,.362,0,w,.461,.112,paint,M.PLANK)
 glazing(f,0,w,.564,2.911,n,paint,l,0,0,.062,.377)
 if(!l)return
 for(let j=0;j<n;j++)lattice(f,l,w/n-.117,.201,((j+.5)/n-.5)*w,.349)
 if(!cross)return
 f.beam([-w*.492,.962,-.127],[w*.494,2.077,-.127],.142,.049,0x282830,M.PLANK)
 f.beam([-.866,2.893,-.208],[w*.469,2.192,-.208],.143,.053,0x24242a,M.PLANK)
}
function signature(q,l,x,w){
 q.box(x,3.216,.039,w,.581,.134,paint,M.PLANK)
 q.box(x,3.233,.103,w,.42,.021,0x202025,M.PLANK)
 for(let j=0;j<8;j++)q.box(x,2.917+(j<4?j*.039:.427+(j-4)*.049),.105,w+.048,.033,.104,0x464548,M.PLANK)
 const board=w*.478
 for(let s of [-1,1])for(let j=0;j<2;j++){
  let k=board*.5+(w-board)*(j+.5)*.25
  if(l)lattice(q.sub(0,.051),l,(w-board)/4-.083,.259,x+s*k,3.206)
 }
 q.box(x,3.201,.137,board,.417,.101,0x151418,M.PLANK)
 sign(q,x,3.203,.208,board-.285,.273,'· PÂTISSERIE ·',bronzeGold,'Fraunces',511,7)
}
function pastryCase(q,l){
 counter(q,4.221,.717,.879,feather,0xe1d1bd)
 displayCase(q,0,-.023,4.204,.636,.792,.727,l,pewter)
 if(l<2)return
 const R=rng(499)
 for(let j=0;j<5;j++){
  let x=(j-2)*.807
  for(let i=0;i<2;i++){
   let y=.777+i*.281
   q.box(x,y,-.025,.711,.025,.525,0xf1e7d1,M.MATTE)
   for(let v=0;v<6;v++){
    let a=q.sub(x+(v%3-1)*.198,-.162+.237*floor(v/3),R.b(-.13,.11))
    if(j<2){
     for(let n=-1;n<=1;n++)a.ball(n*.053,y+.061,.015*n*n,.045,j?0xc88230:0xd89f5e,M.MATTE,.036,.071-.021*abs(n),5)
    }else{
     let c=[0xbf5452,0xdfcaac,0x935134,0x90a04f,0xeebc69][(i+j)%5]
     for(let k=0;k<3;k++)a.pole(0,0,y+.013+k*.022,.026,.072,k===1?0xffeeda:c,M.MATTE,k===1?.064:.072,7)
     a.ball(.021,y+.096,0,.022,0x9f2733,M.MATTE,.024,.019,5)
    }
   }
   q.box(x,y+.033,.267,.125,.068,.024,0x363534,M.PLANK)
  }
 }
}
function colette(q,l){
 // Gold-lettered fascia, timber aprons and the black diagonal braces
 // behind both windows. The service counter is visible on both streets.
 const w=8.193,d=7.411
 let f=q.sub(w/2,0),side=q.sub(w,-d/2,-pi/2)
 f.box(0,.136,-d/2,w,.086,d,0xd7cfc3,M.TILE)
 f.box(0,2.998,-d/2,w,.117,d,0xeee9df,M.STUCCO)
 f.box(-w/2,1.61,-d/2,.144,2.903,d,feather,M.STUCCO)
 f.box(0,1.637,-d,w,2.951,.113,feather,M.STUCCO)
 for(let x of [-4.028,-1.024,.376,4.021])f.box(x,1.516,.011,.162,2.92,.171,paint,M.PLANK)
 cornerSash(f,l,-2.547,2.771,2)
 cornerSash(f,l,2.172,3.472,3)
 entry(f,-.32,-.054,1.207,2.937,paint,l,499,false,2.201,.178)
 f.box(-.321,.417,.019,1.174,.464,.121,paint,M.PLANK)
 if(l)for(let j=0;j<3;j++)lattice(f,l,.227,.237,-.321+(j-1)*.342,.439)
 signature(f,l,-.522,w+.028-1.06)
 side.box(1.411,1.812,.022,4.738,3.608,.146,paint,M.PLANK)
 side.box(-3.631,1.857,.017,.15,3.655,.143,paint,M.PLANK)
 cornerSash(side,l,-2.284,2.722,2,false)
 side.box(-.868,1.603,.041,.157,2.82,.174,paint,M.PLANK)
 if(l){
  for(let j=0;j<3;j++)lattice(side.sub(0,.033),l,1.283,2.089,-.071+j*1.46,1.672)
  side.box(-1.891,.995,-.241,3.458,.057,.417,0xe7ded1,M.STONE)
  for(let j=0;j<3;j++){
   let x=-2.984+j*1.062
   side.pole(x,-.668,.175,.628,.043,walnut,M.PLANK,.053,7)
   side.pole(x,-.668,.769,.076,.217,walnut,M.PLANK,.216,9)
   cups(side,l,x,1.032,-.287)
  }
 }
 side.box(0,3.183,.061,d,.553,.161,paint,M.PLANK)
 for(let j=0;j<5;j++)lattice(side.sub(0,.083),l,1.321,.258,(j-2)*1.454,3.212)
 for(let i of [3.437,3.478,3.529])side.box(0,i,.142,d+.283,.035,.146,0x45454a,M.PLANK)
 f.box(3.536,3.206,.053,1.176,.599,.124,paint,M.PLANK)
 f.box(.629,3.544,-3.203,w+1.583,.167,8.654,paint,M.PLANK)
 f.box(.588,3.696,-3.209,w+1.683,.142,8.661,coal,M.METAL)
 pastryCase(f.sub(-1.432,-3.888),l)
 counter(f.sub(1.578,-4.11),1.871,1.133,.944,0xe9e1ce,0xf7f0e2)
 counter(f.sub(-.661,-6.598),6.526,1.233,1.066,0xf0eadc,0xcfc9b8)
 if(!l)return
 sign(f,-.441,2.287,-7.204,3.012,.281,'Mademoiselle Colette',0x34323b,'Fraunces',557,4)
 for(let j=0;j<6;j++)f.box(2.986+(j%2)*.389,1.371+floor(j/2)*.404,-7.233,.316,.237,.056,0x261f22,M.METAL)
 tablet(f,1.473,-3.811,1.17,l)
 pendants(f,l,-.413,-1.149,2.354,2.907,6.117,5,0xffe7b2,bronze)
 pendants(f,l,-1.329,-4.199,2.512,2.937,3.667,4,0xdbb978,bronze)
 f.box(1.483,1.516,-6.248,1.574,.568,.561,silver,M.METAL)
 for(let j=0;j<8;j++)cups(f,l,.808+j*.183,1.815,-6.126)
 bottleRack(f,l,-3.174,-6.801,1.274,1.273,3,feather)
}
const settings=[
 [498.197,-151.652,.112,2],[501.702,-151.616,.292,2],
 [503.42,-154.058,-1.423,2],[503.49,-156.675,-1.573,3],[503.467,-159.184,-1.613,2],
 [481.153,-151.501,.089,2],[484.478,-151.349,-.073,2]
]
const planters=[[502.994,-152.251],[503.156,-155.391],[503.212,-157.951]]
function visit(b,cb){
 for(let [i,[x,z,a,n]] of settings.entries()){
  let q=new Frame(b,x,z,a,.149)
  let pair=[q.sub(-.568,0,-pi/2+.079),q.sub(.585,-.012,pi/2-.167)]
  if(n===3)pair.push(q.sub(.017,.602,pi-.041))
  cb(q,pair,i)
 }
}
function wicker(q,l){
 q.box(0,.428,0,.404,.056,.409,0xe3dfd3,M.FABRIC)
 for(let i of [-1,1]){
  for(let x of [-.176,.176])q.beam([x*1.231,0,.177*i],[x,.426,.172*i],.038,.038,chairWood,M.PLANK)
  q.beam([.203*i,.133,.146],[.178*i,.117,-.171],.031,.031,chairWood,M.PLANK)
  q.beam([.19*i,.435,-.183],[.214*i,.683,-.219],.033,.037,chairWood,M.PLANK)
 }
 let v=q.sub(0,-.217)
 v.ring(0,.663,0,.223,.222,.036,chairWood,M.PLANK,12)
 v.box(0,.654,0,.342,.243,.036,feather,M.FABRIC)
 if(l===2)for(let j=-5;j<=5;j++){
  let x=.036*j
  let h=.223*Math.sqrt(1-(x/.223)**2)+.18
  v.box(x,.511+h/2,.012,.029,h,.029,j%3?0xe9e6e0:0xc5c7c8,M.FABRIC)
 }
}
function dehors(b,l){
 visit(b,(q,pair,j)=>{
  q.pole(0,0,.006,.051,.219,coal,M.METAL,.183,9)
  q.pole(0,0,.052,.663,.038,coal,M.METAL,.048,8)
  q.pole(0,0,.692,.047,.376,j<5?feather:0x4c4945,j<5?M.STONE:M.METAL,.377,16)
  if(!l)return
  for(let a of pair)j<5?wicker(a,l):chair(a,l,coal,iron)
  if(j===3||j===0||j===2){
   cups(q,l,.189,.746,-.084)
   cups(q,l,-.161,.746,.096)
   q.pole(0,0,.743,.011,.138,feather,M.STONE,.126,9)
   q.ball(0,.788,0,.107,0xd8a352,M.MATTE,.035,.063,6)
  }else if(j===5){
   bottle(q,l,.133,.744,-.084,0x774137,.044,.274,0xe2b682)
   q.box(-.054,.763,.149,.206,.037,.152,0xeadecb,M.PLANK)
  }
 })
 if(l){
  let R=rng(499)
  for(let [x,z] of planters){
   let q=new Frame(b,x,z)
   q.box(0,.482,0,.574,.673,.582,straw,M.PLANK)
   for(let y of [.238,.714])q.box(0,y,0,.613,.072,.612,coal,M.METAL)
   bush(q,0,.801,0,.374,.617,0x55652c,R,l)
  }
 }
}
function shops(b,r,l){
 let q=row(b)
 b.poly([r[4]],3.86,0x857c73,M.GRAVEL)
 // The east face of the patisserie wraps the end of the row.
 q.box(13.089,1.947,-7.651,26.116,3.808,.177,0xbcb2a0,M.STUCCO)
 q.box(10.45,1.868,-8.812,1.252,3.73,2.429,0xb4a999,M.STUCCO)
 q.box(4.863,1.923,-10.301,9.757,3.802,5.213,0xbbb4a6,M.STUCCO)
 q.box(4.824,1.718,-3.684,.126,3.433,7.196,putty,M.STUCCO)
 q.box(.046,1.933,-3.801,.144,3.817,7.863,0xc1b89e,M.STUCCO)
 for(let [x,w,g,fn] of [[2.443,4.754,4.351,cleaners],[7.397,5.149,4.641,sancho],[11.879,3.812,3.478,monique],[15.853,4.141,3.702,sam]]){
  let v=q.sub(x,-.193)
  v.box(0,3.641,-3.661,w+.015,.387,7.441,whiting,M.STUCCO)
  for(let s of [-1,1])v.box((w+g)*.25*s,1.819,-.05,(w-g)*.49,3.402,.137,putty,M.STUCCO)
  v.box(0,3.154,-.022,w,.607,.097,putty,M.STUCCO)
  fn(v,l)
 }
 q.box(8.991,3.729,.289,18.019,.209,1.632,0xb0aa9c,M.STUCCO)
 q.box(8.976,3.839,1.057,18.096,.168,.144,0x625b4e,M.METAL)
 colette(q.sub(17.921,-.187),l)
 q.box(21.956,3.803,-3.751,8.133,.143,7.697,paint,M.STUCCO)
 q.box(26.061,3.776,-3.827,.137,.257,7.626,coal,M.METAL)
 let west=q.sub(-.026,-6.456,pi/2)
 west.box(0,3.786,0,12.971,.259,.134,0x938574,M.STONE)
 for(let x of [-4.076,-.565]){
  west.box(x,1.305,.089,1.014,2.258,.124,0x79746c,M.METAL)
  west.box(x,1.94,.163,.615,.593,.044,0x46545b,M.GLASS)
  west.box(x+.343,1.186,.211,.053,.227,.078,silver,M.METAL)
 }
 if(l){
  let f=q.sub(24.879,-7.891,pi)
  f.box(-.296,1.244,0,1.129,2.18,.132,0x6e706a,M.METAL)
  for(let [x,z,w] of [[2.624,-9.884,1.697],[7.751,-7.448,1.991],[5.358,-4.221,1.205],[23.082,-4.516,1.572]]){
   q.box(x,4.121,z,w,.513,1.063,0x9c9792,M.METAL)
   for(let s of [-1,1])q.pole(x+s*w*.239,z,4.364,.071,w*.139,0x56514c,M.METAL,w*.146,11)
  }
  for(let j=0;j<9;j++)q.box(1.286+j*1.972,3.589,.559,.134,.064,.126,0xffe8c8,M.GLOW)
 }
 dehors(b,l)
}
export function coletteDine(dine){
 visit(null,(q,pair,j)=>{
  if(j===1||j===2||j===6)return
  for(let [i,v] of pair.entries())if(!(j===3&&i===0))dine(v)
 })
}
export const coletteBlock={57881:shops}
export function coletteBarriers(g,r){
 if(r[0]!==57881)return false
 g.poly(r[4])
 visit(null,(q,pair)=>{
  g.post(q,0,0,.316)
  for(let v of pair)g.post(v,0,0,.221)
 })
 for(let [x,z] of planters)g.disc(x,z,.319)
 return true
}
