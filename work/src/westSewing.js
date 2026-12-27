import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'

import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'

import {perimeter,cap,grating,strip} from './westJoinery.js'


const parchment=0xdacfb8,ash=0xc5c8c2,steel=0x596168,peach=0xc98978,green=0x7d897e,linen=0xe4dbbf
const dark=0x343836,ink=0x383332,umber=0x624539,bisque=0xdcccb0,ice=0xaebdbb,powder=0xd8dfd5
const raised=(q,x,y,z,w,h,s,c,l,face='Sans',weight=560,spacing=2)=>{
 if(!l)return
 sign(q,x+.017,y-.019,z,w,h,s,0x614d41,face,weight,spacing)
 sign(q,x,y,z+.037,w,h,s,c,face,weight,spacing)
}
function tailor(q,w,l){
 const ivory=0xffeed9,deep=0x364745
 room(q,w-.236,3.38,6.267,0xc5af9d,0xaa9880,0xf0e3cf)
 q.box(0,1.826,-6.108,w-.212,3.373,.194,0xc29376,M.PLANK)
 for(let k=0;k<2;k++)q.box(0,3.209,-1.679-k*2.561,2.843,.078,.201,0xffedc4,M.GLOW)
 // A rail of clothes and the bright work table are visible through the front.
 const r=q.sub(-.983,-3.907,-.172)
 r.box(0,.231,0,2.846,.173,.596,umber,M.PLANK)
 for(let d of [-1,1])r.pole(1.382*d,0,.301,1.993,.035,steel,M.METAL)
 r.pipe([-1.38,2.204,0],[1.38,2.204,0],.037,silver,M.METAL)
 for(let j=0;j<13;j++){
  const c=[0x435672,0x795351,0xd2c8aa,0xc28553,0x3a3740,0x8b9291,0x8d4743,0x21354c][j%8]
  let s=r.sub(j*.202-1.241,0,-.73+.237*sin(j)),h=.856+sin(j*7.52)*.288
  s.box(0,1.998-h/2,0,.32,h,.109,c,M.FABRIC)
  if(!l)continue
  for(let d of [-1,1]){
   s.beam([0,2.104,0],[d*.229,1.919,0],.064,.096,c,M.FABRIC)
   s.beam([d*.169,1.972,0],[d*.227,1.441,.041],.121,.097,c,M.FABRIC)
  }
  if(l>1)s.pole(0,.02,2.035,.141,.011,bronze,M.METAL)
 }
 let t=q.sub(-.701,-.999)
 t.box(0,.965,0,2.233,.071,.718,umber,M.PLANK)
 for(let d of [-1,1])t.box(.916*d,.551,0,.079,.804,.586,umber,M.PLANK)
 t.box(.592,1.031,.013,.799,.044,.595,0x336b79,M.FABRIC)
 if(l){
  // A vintage sewing machine, spools, ruler and articulated task light.
  let m=t.sub(-.327,0,.182,1.018)
  m.box(0,0,0,.593,.074,.288,iron,M.METAL)
  m.box(.199,.146,0,.116,.287,.151,deep,M.METAL)
  m.box(.016,.259,0,.48,.084,.146,deep,M.METAL)
  m.box(-.191,.195,0,.066,.157,.098,deep,M.METAL)
  m.pole(-.191,0,.036,.097,.011,silver,M.METAL)
  m.pole(.148,0,.289,.078,.028,0xa63926,M.FABRIC)
  for(let j=0;j<6;j++)t.pole(.197+.109*j,-.066,1.065,.088,.044,[0xc5b486,0xde6d3d,0xe3d9c2,0xb04148,0x2d4750,0xf1be81][j],M.FABRIC)
  t.box(.517,1.063,.235,.812,.012,.065,0xdec795,M.PLANK)
  t.beam([-.901,1.012,-.291],[-1.058,1.61,-.271],.023,.032,iron,M.METAL)
  t.beam([-1.058,1.61,-.271],[-.614,1.781,-.247],.031,.023,iron,M.METAL)
  t.pipe([-.614,1.797,-.247],[-.514,1.617,-.191],.047,deep,M.METAL,.15,8)
  t.pipe([-.519,1.623,-.192],[-.51,1.597,-.19],.141,0xffd89e,M.GLOW,.147,8)
 }
 let left=-w/2+.431
 q.box(-.667,.554,-.136,w-1.321,1.093,.276,peach,M.STUCCO)
 q.box(0,3.527,-.104,w,1.252,.233,peach,M.STUCCO)
 for(let [x,W]of [[left-.223,.452],[1.267,.263],[w/2-.128,.301]])q.box(x,2.016,-.112,W,2.13,.249,peach,M.STUCCO)
 // Clear the low door opening by starting the sill at the display only.
 let f=q.sub(-.591,-.008)
 glazing(f,0,3.53,1.101,2.993,3,deep,l,-.013,0,.059,.351)
 f.box(0,1.098,.022,3.614,.113,.23,parchment,M.STONE)
 f.box(0,2.99,.036,3.71,.104,.262,tint(peach,.711),M.STUCCO)
 const a=q.sub(1.941,-.127)
 a.box(0,1.493,0,1.094,2.69,.168,0x745845,M.PLANK)
 a.front(0,2.031,.128,.837,1.296,0x959583,23)
 a.box(0,.811,.094,.841,.798,.058,0x8c6550,M.PLANK)
 a.pole(.45,.176,.964,.348,.016,gold,M.METAL)
 q.box(1.942,1.528,-.286,1.288,2.912,.123,umber,M.PLANK)
 q.box(1.946,2.828,.029,1.271,.149,.168,tint(peach,.653),M.STUCCO)
 if(l){
  let card=f.sub(.019,.057)
  card.box(0,2.633,0,1.344,.467,.032,ivory,M.MATTE)
  sign(card,0,2.728,.022,1.127,.176,'JACQUIE’S',0x494538,'Serif',540,4)
  sign(card,0,2.534,.023,1.204,.132,'S E W   &   S E W',0x634945,'Serif',570,0)
  for(let s of [-1,1])card.box(.518*s,2.933,0,.009,.192,.008,ink)
  const v=f.sub(1.083,.077,-.031)
  for(let j of [-1,1]){
   v.ring(j*.087,1.518,0,.084,.102,.015,ivory,M.METAL,12,0,pi*2)
   v.beam([j*.053,1.614,0],[-j*.139,2.008,.005],.022,.014,ivory,M.METAL)
  }
  v.disk(0,1.724,.019,.019,.019,ivory,M.METAL,8)
  q.box(1.952,3.311,.091,.344,.169,.166,bronze,M.METAL)
  q.box(1.952,3.303,.178,.218,.082,.047,0xffdea4,M.GLOW)
 }
 raised(q,.035,3.692,.037,2.14,.469,'8 4 7',dark,l,'Sans',670,14)
}
function alterations(b,r,l){
 const h=4.101
 b.poly([r[4]],h-.16,0x977b69,M.GRAVEL)
 perimeter(b,r,(q,w,i)=>{
  if(i===1){
   tailor(q,w,l)
   let p=[[-w/2,h],[-1.616,h+.087],[-1.264,h+.069],[-.85,h+.147],[-.463,h+.15],[0,h+.286],[.463,h+.15],[.85,h+.147],[1.264,h+.069],[1.616,h+.087],[w/2,h]]
   for(let j=1;j<p.length;j++){
    let [a,t]=p[j-1],[x,y]=p[j]
    q.b.quad(q.p(a,h-.041,.024),q.p(x,h-.041,.024),q.p(x,y,.024),q.p(a,t,.024),peach,M.STUCCO)
   }
   q.flat(0,.144,1.493,w+.012,3.064,0xb4a99a,M.CONCRETE)
   return
  }
  q.box(0,h/2,-.167,w+.012,h,.314,tint(peach,i===0?.913:.89),M.STUCCO)
  if(i===0){
   for(let [x,W] of [[3.892,1.079],[.514,.649],[-.878,.708]]){
    pane(q,x,W,.903,2.962,1,0x394f47,23,l,.021,2.427)
    q.box(x,.841,.018,W+.126,.101,.247,tint(peach,.825),M.STONE)
   }
   if(l){
    q.pole(5.488,.026,.175,h,.039,0x87695d,M.METAL)
    q.box(5.107,.582,.088,.143,.971,.135,0x957768,M.METAL)
    q.flat(-1.323,.117,3.892,16.492,9.219,0x7e8080,M.GRAVEL)
   }
  }else if(i===3)door(q,0,.051,1.146,2.52,umber,l)
 })
}


function willow(b,r,l){
 const h=4.322
 b.poly([r[4]],h-.121,0x6a7068,M.GRAVEL)
 perimeter(b,r,(q,w,i)=>{
  q.box(0,h/2,-.11,w+.011,h,.207,green,M.SPLITFACE)
  cap(q,w,h,0x425044,M.METAL)
  if(i===3){
   q.flat(0,.142,.879,w+.081,1.947,0xb7aea2,M.CONCRETE)
   q.box(0,h-.582,.505,w+.072,.137,1.17,0x596458,M.METAL)
   q.box(0,h-.483,1.055,w+.079,.235,.109,0xa8b09c,M.METAL)
   pane(q,-.976,3.694,1.481,2.923,4,0x423934,23,l,.016,0,.058,0xaab1af)
   q.box(-.976,1.464,.065,3.813,.123,.211,0x5d6b5e,M.METAL)
   door(q,2.136,.035,1.784,2.795,0x52362a,l,'',true,56,true,.474)
   raised(q,2.129,3.104,.011,.763,.217,'839',ink,l)
   if(l){
    // Compact kinetic artwork on a rust-colored plinth beside the entrance.
    let v=q.sub(1.057,.362)
    v.box(0,.266,0,.686,.277,.388,umber,M.METAL)
    v.pole(0,0,.398,1.023,.033,bronze,M.METAL)
    for(let j=-2;j<=2;j++){
     let u=j*.135,a=sin(j*1.74)
     v.beam([-.268*a,1.595+u,.101],[.283*a,1.748+u,-.071],.041,.045,0xa46238,M.METAL)
     v.disk(.267*a,1.743+u,-.068,.072,.062,0xb57a4f,M.METAL,7)
    }
   }
  }else if(i===0||i===2){
   let n=i===0?6:5
   for(let j=0;j<n;j++){
    let x=((j+.5)/n-.5)*w
    grating(q,x,1.133,.726,3.464,1,iron,23,l,.017,3,.07,0xc2ceca)
    q.box(x,.655,.043,1.322,.147,.222,tint(green,.768),M.STONE)
   }
  }else door(q,.654,.022,1.184,2.674,iron,l)
 })
}
function wallGrid(q,w,h,l){
 const stone=0x606b6d
 q.box(0,h*.5,-.159,w+.061,h,.303,stone,M.STUCCO)
 if(l){
  const n=round(w/.408),step=w/n
  for(let i=1;i<n;i++)q.front(i*step-w/2,1.576,.006,.014,2.924,0x4b5659,M.STONE)
  for(let j=0;j<7;j++)q.front(0,.293+j*.41,.007,w,.015,0x556163,M.STONE)
 }
 q.box(0,3.141,.046,w+.07,.174,.171,0x394344,M.METAL)
 q.box(0,3.781,.006,w+.082,1.117,.057,0x526065,M.STUCCO)
 if(l)for(let i=1;i<w/1.169;i++)q.box(i*1.169-w/2,3.838,.037,.039,1.243,.049,0x415158,M.METAL)
 q.box(0,h-.106,.561,w+.973,.177,1.343,0x737c79,M.STUCCO)
 q.box(0,h+.035,1.158,w+1.849,.463,.147,0x9fa6a6,M.METAL)
 if(l)for(let i=0;i<round(w/3.83);i++){
  let x=((i+.5)/round(w/3.83)-.5)*w
  q.pole(x,.66,h-.218,.043,.122,0xbfb29e,M.METAL)
  q.pole(x,.66,h-.233,.021,.078,0xffe3bf,M.GLOW)
 }
}
function officeLine(r){
 // Upper overhang on the west side of 895 reaches over the planting and walk.
 let a=r[4].slice()
 a[2]=9.859
 a[4]=9.972
 return a
}
function brightOffice(b,r,l){
 const h=4.417
 r=r.slice()
 r[4]=officeLine(r)
 b.poly([r[4]],h,0xb1a590,M.GRAVEL)
 perimeter(b,r,(q,w,i)=>{
  if(i!==1&&i!==2){
   q.box(0,h*.5,-.061,w+.087,h,.087,0x6c7678,M.STUCCO)
   cap(q,w,h,ash,M.METAL)
   if(i===0)return
   if(w>6)grating(q,.883,w-3.179,1.024,3.345,round(w/1.279),steel,23,l,.039,2)
   if(i===5||i===3)door(q,-w/2+1.361,.085,1.201,2.868,steel,l)
   return
  }
  wallGrid(q,w,h,l)
  if(i===2){
   strip(q,3.389,.968,8.739,1.907,steel,l,1.143,.043)
   return
  }
  // Narrow planting strip and dark corner strap framing a mostly solid wall.
  q.flat(0,.143,.372,w,.806,0x684e35,M.SOIL)
  q.box(w/2-.148,3.791,.059,.142,1.281,.163,0x4f4940,M.METAL)
  q.beam([w/2-.143,3.239,.117],[w/2-1.286,4.297,.157],.132,.13,0x4f4940,M.METAL)
  raised(q,w/2-1.163,2.041,.026,1.349,.373,'895',silver,l,'Sans',464,8)
  for(let [x,width] of [[-9.486,4.971],[-4.913,3.328],[.667,2.311],[3.637,1.211],[8.35,1.289],[11.219,1.161]])grating(q,x,width,.357,3.433,round(width/1.217),0x384345,23,l,.071,2)
  door(q,-13.233,.109,1.151,3.593,iron,l)
  q.box(-13.233,2.637,.26,1.72,.072,.67,0x818882,M.METAL)
  door(q,-7.535,.158,1.634,3.526,0x343c40,l,'',true)
  q.box(3.011,2.685,.46,18.692,.161,.209,0x7f8987,M.METAL)
  for(let x=-6.313;x<12.5;x+=3.14)q.box(x,1.431,.481,.085,2.553,.089,0x3e4646,M.METAL)
  for(let x of [-5.841,5.243]){
   q.box(x,4.987,-5.926,5.717,1.213,3.461,0x879190,M.METAL)
   q.box(x,5.66,-5.926,5.79,.145,3.567,0xb9b9ac,M.METAL)
   if(l)for(let j=-2;j<3;j++)q.box(x+j*1.098,5.031,-4.184,.042,1.207,.048,steel,M.METAL)
  }
  let R=rng(9956)
  for(let j=0;j<43;j++){
   let x=w*((j+.5)/43-.5)
   if(abs(x+7.531)<1.373)continue
   bush(q,x,.172,.42,.45,.637,0x587135,R,min(1,l))
  }
  for(let a of [-2.047,7.215,8.216,9.144])bush(q,a,.146,.457,.591,2.867,0x3e612e,R,l)
  q.flat(-7.535,.154,1.121,2.262,2.179,0xc7bfae,M.CONCRETE)
 })
}
function parking(b,r,l){
 // 840 is the surface lot. Retain the service wing against the back edge.
 const h=3.246
 b.poly([r[4]],h-.043,0x82776a,M.GRAVEL)
 perimeter(b,r,(q,w,i)=>{
  q.front(0,h*.5,-.021,w+.071,h,0xaaa492,M.STUCCO)
  cap(q,w,h,0x6c6b5d,M.METAL)
  if(i===2){
   door(q,-1.249,.016,1.306,2.637,steel,l)
   pane(q,1.669,1.886,1.216,2.534,2,steel,23,l,.013)
  }else if(i===3){
   grating(q,.528,7.297,1.643,2.596,6,steel,23,l,.034,2)
   if(l)for(let side of [-1,1])q.pole(side*5.742,.089,.13,3.147,.042,0x736c62,M.METAL)
  }
 })
}


function dentistry(q,l){
 const blue=0x657b9b,ivory=0xe5e6dc
 q.box(0,3.423,.274,2.724,.811,.79,ivory,M.METAL)
 q.box(0,3.423,.698,2.612,.747,.069,0xe7eae7,M.METAL)
 if(!l)return
 sign(q,0,3.517,.746,1.922,.317,'Peninsula',0x4e678c,'Serif',640,0)
 sign(q,0,3.238,.75,2.17,.161,'PEDIATRIC DENTISTRY',0x4d6687,'Sans',660,0)
 for(let j=-7;j<7;j++){
  let x=j*.148,y=x=>3.398-.062*x*x+.029*x
  q.beam([x,y(x),.768],[x+.148,y(x+.148),.768],.023,.014,blue,M.METAL)
 }
}
function upperOffice(q,w,l,short=false){
 q.box(0,5.023,-.076,w+.013,3.247,.168,0xd8ceae,M.STUCCO)
 let width=(short?w*.563:w)-.124,x=short?-w*.21:0
 const n=short?4:9
 grating(q,x,width,4.359,5.683,n,silver,23,l,.021,2,.069,0xb0bbbb)
 for(let j=0;j<=n;j++)q.box(x+width*(j/n-.5),4.962,.073,.088,2.841,.178,ash,M.METAL)
 q.box(0,6.312,.289,w+.678,.124,.814,powder,M.METAL)
 q.box(0,6.246,.623,w+.893,.169,.104,ash,M.METAL)
 q.box(0,3.273,.261,w+.614,.819,.664,ash,M.METAL)
 q.box(0,2.832,.273,w+.759,.085,.682,steel,M.METAL)
 if(l)for(let j=1;j<n;j++)q.box(width*(j/n-.5),3.239,.609,.034,.786,.053,0x8b9494,M.METAL)
}
function clinicPane(q,x,u,l,num){
 grating(q,x,u,.223,2.941,4,powder,23,l,.026,2,.071,0xb0ced0)
 q.box(x,2.488,.092,u,.061,.088,powder,M.METAL)
 if(l)q.front(x,1.427,.116,u-.166,1.615,0xadb7b6,M.GLASS)
 if(num){
  let t=x+u/2-.679
  door(q,t,.124,1.348,2.863,ash,l,'',false,23,false,.124)
  if(l)sign(q,t,2.602,.269,.713,.173,num,paper)
 }
}
function peninsula(b,r,l){
 const h=4.142,high=6.36
 b.poly([r[4]],h-.073,0xa69a84,M.GRAVEL)
 b.poly([[-20.096,523.681,-20.141,534.736,-10.789,534.718,-10.763,523.728]],high-.093,0xaa9f8c,M.GRAVEL)
 perimeter(b,r,(q,w,i)=>{
  q.front(0,h/2,-.02,w+.097,h+.059,0xdccdad,M.STUCCO)
  if(i===4){
   upperOffice(q,w,l)
   clinicPane(q,0,w-.363,l)
   for(let x of [-3.744,3.742]){
    door(q,x,.167,1.549,2.864,ash,l,'',false,23,false,.133)
    if(l)sign(q,x,2.624,.281,.693,.174,'880',paper,'Sans',500,8)
   }
   q.flat(0,.142,.833,w+.143,2.111,0xb5ad9c,M.CONCRETE)
   q.box(0,.377,.51,1.707,.527,.524,0xaca38f,M.CONCRETE)
   if(l)for(let j=-1;j<=1;j++)bush(q,j*.539,.602,.538,.278,.376,0x697840,rng(882+j),l)
  }else if(i===3){
   upperOffice(q,w,l,true)
   clinicPane(q,-.707,w-2.618,l,'882 A')
   dentistry(q.sub(1.331,.032),l)
   q.flat(0,.125,1.294,w+.01,2.839,0xc0b8aa,M.CONCRETE)
  }else if(i===1){
   q.box(0,3.223,.017,w-.03,.566,.108,parchment,M.STUCCO)
   q.box(0,3.556,.46,w+.138,.171,1.189,powder,M.METAL)
   q.box(0,3.471,.973,w+.19,.093,.137,silver,M.METAL)
   cap(q,w,h,0xc2b89d,M.STONE)
   for(let j=0;j<3;j++){
    let x=w*(j-1)/3
    clinicPane(q,x,w/3-.476,l,j===1?'882 B':j===0?'882 C':null)
    if(l)for(let k=0;k<2;k++)q.box(x+(k-.5)*3.826,3.259,.257,.132,.421,.51,parchment,M.STUCCO)
   }
   q.flat(0,.129,2.213,w+.061,4.768,0xb4ad9e,M.CONCRETE)
  }else if(i===5){
   q.box(-11.682,5.129,-.044,9.465,2.563,.134,parchment,M.STUCCO)
   grating(q,-11.618,8.098,4.345,5.683,6,silver,23,l,.058,2)
   door(q,3.119,.043,1.219,2.649,silver,l)
   q.box(6.822,3.287,.057,11.19,.08,.18,ash,M.METAL)
  }
 })
 const s=new Frame(b,-20.134,529.196,pi/2)
 s.front(0,4.874,0,11.157,2.972,parchment,M.STUCCO)
 s.box(0,6.313,.02,11.118,.11,.161,powder,M.METAL)
}
export const clinicRow={59375:parking,51678:willow,59655:alterations,59373:peninsula,59654:brightOffice}
export function clinicLine(g,r){
 if(r[0]===59654){
  g.poly(officeLine(r),.153)
  let q=new Frame(null,9.918,539.023,pi/2-.004)
  g.rect(q,-11.79,.391,6.157,.531)
  g.rect(q,4.404,.391,20.818,.563)
  return true
 }
 if(r[0]===59373)g.rect(new Frame(null,-10.798,529.196,-pi/2),0,.516,1.651,.521)
 return false
}
export function clinicGuests(dine,stand){
 stand(new Frame(null,11.12,520.162,.127),26)
}

