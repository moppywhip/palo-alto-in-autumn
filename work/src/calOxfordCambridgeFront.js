// Four doors beneath a common sloping roof, 454–460 Cambridge.
// The deep fascia has a break at the recessed tea and hair shops.
// Raking light comes through the framing above the two bistro tables.
import {M,pi,sin,rng} from './palette.js'
import {sign} from './atlas.js'
import {glass,entry} from './display.js'
import {bush} from './garden.js'
import {site,wall} from './calAshPlan.js'
import {neon} from './calOxfordShopsFront.js'
import {terraceRear} from './calOxfordCambridgeRoof.js'
import {sidewalk,cambridgeExtra,shopWalk} from './calOxfordCambridgeStreet.js'
import {teaFront,teaDoor,front} from './calOxfordCambridgePlan.js'
import {teaBar} from './calOxfordCambridgeTea.js'
import {teaCard} from './calOxfordCambridgePrint.js'
import {social,serenity,salon454} from './calOxfordCambridgeSalons.js'

const sage=0xb1ad7b,joint=0x786f51,cream=0xf6ecdf,dark=0x453330,bronze=0x644c40,
 metal=0x9b9a8e,shade=0x41312c,oak=0xba7940,cedar=0x955b35,pearl=0xe8e2c9,
 rose=0xbc4243,ink=0x312927
const salonZ=-111.235,doorWidth=1.139,doorHeight=2.338
function shiplap(q,l,x,z,w,b,t,c=sage){
 q.box(x,(b+t)/2,z-.068,w,t-b,.171,c,M.PLANK,15)
 if(!l)return
 const n=Math.round((t-b)/.34)
 for(let i=1;i<n;i++)q.front(x,b+(t-b)*i/n,z+.021,w-.021,.013,joint)
}
function display(q,l,a,b,n,blind=false){
 const x=(a+b)*.5,w=b-a
 shiplap(q,l,x,0,w,.031,.707)
 q.box(x,.699,.023,w+.025,.092,.217,cedar,M.PLANK)
 q.box(x,2.629,.013,w+.025,.097,.171,oak,M.PLANK)
 glass(q,x,w,.718,2.629,0,.292)
 for(let u of [a,b])q.box(u,1.633,.019,.091,1.94,.144,oak,M.PLANK,15)
 if(blind&&l)for(let s of [-1,1]){
  let edge=x+.358*s*w
  q.box(edge,1.697,-.13,w*.278,1.753,.034,0xf5ebdf,M.FABRIC)
  if(l===2)for(let j=-3;j<=3;j++)
   q.box(edge+.033*w*j,1.698,-.105,.04,1.709,.021,0xeae0d4,M.FABRIC,15)
 }
 if(!n){
  shiplap(q,l,x,.009,w,2.643,4.942)
  return
 }
 q.box(x,2.815,.106,w+.037,.287,.313,bronze,M.PLANK)
 shiplap(q,l,x,-.01,w,4.057,4.959)
 glass(q,x,w,2.937,4.056,-.019,.611)
 for(let i=0;i<=n;i++)
  q.box(a+w*i/n,3.493,-.023,.059,1.171,.126,dark,M.METAL,15)
 q.box(x,4.075,.009,w+.044,.066,.158,bronze,M.METAL)
 if(!l)return
 q.box(x,.759,.043,w+.083,.024,.216,oak,M.PLANK)
 q.box(x,2.97,.058,w+.038,.044,.241,shade,M.PLANK)
 q.box(x,2.928,.277,w+.071,.038,.078,metal,M.METAL)
}
function awning(q,l,label=''){
 const w=1.347,b=2.632,r=2.926,d=1.072,t=4.121
 // A short vertical valance, two triangular cheeks and the sloping
 // top over the high light of each door.
 const p=(s,y,z)=>q.p(s*w/2,y,z),a=p(-1,r,d),c=p(1,r,d),u=p(-1,t,.03),v=p(1,t,.03)
 q.b.quad(a,c,v,u,shade,M.FABRIC)
 for(let s of [-1,1]){
  const points=[p(s,b,.03),p(s,b,d),p(s,r,d),p(s,t,.03)]
  if(s>0)points.reverse()
  q.b.quad(...points,bronze,M.FABRIC)
 }
 q.box(0,(r+b)*.5,d,w+.006,r-b,.046,shade,M.FABRIC)
 q.box(0,b,.566,w,.045,1.041,shade,M.PLANK,33)
 if(!l)return
 q.box(0,b+.022,d+.013,w+.026,.032,.046,bronze,M.METAL)
 if(label){
  if(label==='tea'){
   const chars='POP TEA BAR'
   for(let j=0;j<chars.length;j++){
    const c=chars[j]
    if(c!==' ')sign(q,(j-5)*.105,2.773+.022*sin(j*2.167),d+.048,.11,j%3?.181:.209,c,cream,'Serif',826)
   }
  }else sign(q,0,2.795,d+.047,.694,.212,label,cream,'Serif',656,5)
 }
}
function door(q,l,num,open=false){
 const half=doorWidth/2
 shiplap(q,l,0,.011,1.302,doorHeight,4.98)
 const key=num==='456'?'tea':num==='454'?'454':''
 awning(q,l,key)
 q.box(0,2.485,.054,.832,.245,.067,joint,M.PLANK)
 sign(q,0,2.484,.096,.634,.198,num,cream,'Sans',764,6)
 if(!open){
  entry(q,0,0,doorWidth,doorHeight,metal,l,'',false,0,.157,true)
  q.box(0,1.069,.043,1.022,.047,.084,metal,M.METAL)
  return
 }
 for(let s of [-1,1])q.box(s*half,1.233,.019,.081,2.238,.157,metal,M.METAL,15)
 q.box(0,2.326,.01,1.19,.082,.141,pearl,M.METAL)
 q.box(0,.164,.016,1.145,.011,.294,metal,M.METAL,31)
 const t=q.sub(-half,.024,1.633).sub(.529,0)
 for(let s of [-1,1])t.box(s*.511,1.228,0,.072,2.112,.069,metal,M.METAL,15)
 for(let y of [.294,2.221])t.box(0,y,0,1.074,y<1?.238:.103,.074,metal,M.METAL)
 glass(t,0,.978,.394,2.181,0,.459)
 if(!l)return
 t.pole(.397,.141,.946,.487,.021,pearl,M.CHROME,.023,7)
 for(let y of [.974,1.401])t.pipe([.397,y,.025],[.397,y,.146],.022,metal,M.CHROME,.024,6)
 t.box(0,1.121,-.084,.966,.048,.044,metal,M.METAL)
 t.box(.061,1.528,.024,.336,.303,.023,cream,M.MATTE)
 sign(t,.061,1.597,.04,.308,.107,'POP',rose,'Serif',822,5)
 sign(t,.061,1.492,.04,.307,.056,'TEA BAR',ink,'Narrow',794,3)
 t.box(-.292,2.173,-.074,.292,.096,.098,bronze,M.METAL)
}
function blade(q,l){
 q.box(0,2.424,0,.066,.453,.86,cream,M.METAL)
 q.box(0,2.716,-.048,.044,.248,.033,dark,M.METAL)
 for(let s of [-1,1]){
  const t=q.sub(0,0,s*pi/2)
  sign(t,0,2.438,.043,.762,.341,'NAILS',rose,'Narrow',823,4)
 }
}
function leftShops(f,l){
 const q=f.sub(0,salonZ)
 social(q.sub(-89.383,0),l)
 serenity(q.sub(-83.817,0),l)
 display(q,l,-92.397,-90.682,0)
 door(q.sub(-90.043,0),l,'460')
 display(q,l,-89.416,-86.387,2)
 display(q,l,-86.283,-83.217,2,true)
 door(q.sub(-82.587,0),l,'458')
 shiplap(q,l,-81.531,.043,.855,.027,4.935)
 // The shorter common divider ends against a small corner planter.
 shiplap(q.sub(-81.111,-.639,-pi/2),l,0,.04,1.329,.033,4.919)
 shiplap(q,l,-81.022,-1.273,.243,.033,4.928)
 shiplap(q,l,-86.331,-.037,.14,.021,4.962)
 q.box(-86.012,2.796,.064,10.803,.078,.421,bronze,M.PLANK)
 if(!l)return
 blade(q.sub(-81.94,.878),l)
 sign(q,-87.926,2.134,.018,2.774,.653,'Social Salon',cream,'Script',515,1)
 sign(q,-84.704,2.267,.021,1.923,.347,'Serenity Nails',cream,'Serif',612)
 sign(q,-84.768,1.824,.02,1.077,.105,'MANICURE',cream,'Sans',691,6)
 sign(q,-84.771,1.677,.02,1.069,.098,'PEDICURE',cream,'Sans',631,6)
 neon(q,l,-85.932,2.184,-.063,.535,.233,'OPEN',0xfa5974,'#7563df',true)
 q.front(-89.045,1.079,.026,.638,.462,0x363031,M.MATTE)
 sign(q,-89.043,1.178,.032,.518,.113,'Social Salon',pearl,'Script',631)
 for(let j=0;j<4;j++)q.front(-89.04,.986+j*.039,.032,.462,.009,pearl)
 q.front(-83.414,1.303,.044,.278,.413,0x66a89f)
 q.front(-83.414,1.421,.049,.212,.104,pearl)
 for(let j=0;j<3;j++)q.front(-83.408,1.165+j*.044,.048,.184,.009,pearl)
}
function recessed(f,l){
 const q=teaFront(f)
 const right=f.sub(0,front)
 salon454(right.sub(-74.703,0),l)
 door(q.sub(teaDoor,0),l,'456',true)
 display(q,l,-.631,1.829,2)
 q.box(.563,1.037,-.024,2.373,.08,.103,metal,M.METAL)
 q.box(1.928,2.483,-.041,.197,4.962,.231,bronze,M.PLANK,15)
 display(right,l,-77.01,-74.462,2)
 door(right.sub(-73.833,0),l,'454')
 shiplap(right,l,-72.758,.036,.963,.021,4.946)
 const turn=right.sub(-72.242,.782,pi/2)
 shiplap(turn,l,0,.054,1.659,.021,4.924)
 right.box(-72.162,2.487,.689,.193,4.904,1.501,bronze,M.PLANK,15)
 // The site ring wraps the soffit at both ends of the opening.
 const frame=f.sub(-77.291,-110.238)
 for(let i=0;i<2;i++){
  const a=i?-.886:.881
  frame.box(0,4.804,a,7.502,.294,.149,dark,M.PLANK)
 }
 for(let j=0;j<=7;j++){
  const edge=j===0||j===7
  frame.box(1.008*(j-3.5),4.849,.015,edge?.157:.074,.182,1.768,edge?bronze:shade,M.PLANK)
 }
 for(let [x,z] of [[-90.307,-110.249],[-88.154,-110.202],[-84.352,-110.226],
  [-81.659,-110.247],[-79.149,-111.777],[-75.581,-111.781],[-72.57,-110.569]]){
  const y=4.742+(z+111.142)*.042+(x+82)*.004
  f.pole(x,z,y,.101,.104,bronze,M.METAL,.11,8)
  if(l)f.pole(x,z,y-.012,.031,.071,0xffdfab,M.GLOW,.074,9)
 }
 if(!l)return
 neon(q,l,-.211,2.242,-.072,.581,.235,'OPEN',0xff4960,'#b676c9',true)
 sign(right,-75.727,2.227,.016,2.003,.317,'SALON 454',cream,'Serif',582,3)
 // A fresh drinks poster on the right and small notices at the hinge.
 q.box(1.304,1.601,.026,.892,1.386,.024,pearl,M.MATTE)
 q.front(1.304,1.601,.042,.887,1.374,0xffffff,M.SIGN,teaCard())
 q.sub(1.304,.012,pi).front(0,1.602,.016,.885,1.362,0xffffff,M.SIGN,teaCard(1))
 for(let j=0;j<3;j++){
  const y=1.292+.291*j
  q.box(-.381,y,.024,.297,.243,.026,j===1?cream:0xd2dfd4,M.MATTE)
  q.front(-.381,y+.053,.043,.259,.032,ink)
  if(l===2)for(let i=0;i<4;i++)q.front(-.381,y-.068+.025*i,.043,.184,.01,dark)
 }
}
function easel(q,l){
 const pink=0xf7ded7,rim=0xfaf2e6
 for(let s of [-1,1]){
  const p=q.sub(0,0,s<0?pi:0)
  // Inclined timber feet carry upright display sheets on both sides.
  for(let x of [-.34,.34])p.beam([x,0,.337],[x,1.214,.028],.059,.067,rim,M.PLANK)
  p.box(0,.658,.177,.681,.996,.042,pink,M.MATTE)
  if(l)p.front(0,.661,.201,.633,.939,0xffffff,M.SIGN,teaCard(s<0?0:1))
  for(let y of [.177,1.152])p.box(0,y,.178,.721,.049,.057,rim,M.PLANK)
 }
 q.box(0,1.213,0,.749,.041,.066,metal,M.METAL)
 for(let s of [-1,1])q.box(.339*s,.385,0,.052,.036,.489,metal,M.METAL,15)
}
function planter(f,l,g,x,z,w,d){
 if(g){g.rect(f,x,z,w,d,.041);return}
 const q=f.sub(x,z,0,.151),r=rng(Math.round(-56*x))
 q.box(0,.245,0,w,.493,d,sage,M.PLANK,15)
 q.box(0,.489,0,w+.033,.062,d+.037,joint,M.PLANK)
 q.flat(0,.522,0,w-.083,d-.083,0x54422e,M.SOIL)
 if(!l)return
 for(let j=0;j<3;j++)q.front(0,.11+.106*j,d/2+.004,w-.022,.011,joint)
 for(let j=0;j<8;j++){
  const u=(r()-.5)*(w-.255),v=(r()-.5)*(d-.212)
  bush(q,u,.507,v,.198,r.b(.142,.266),j%2?0x49603d:0x748138,r,l,[0xf9d6a4,0xe2a0b4,rose,cream][j%4])
 }
}
function terraceRow(f,l,g){
 terraceRear(f,l,g)
 sidewalk(f,l,g)
 const q=teaFront(f)
 teaBar(q,l,g)
 const board=f.sub(-81.572,-109.712,-.637,.149)
 planter(f,l,g,-81.488,-110.638,.785,.809)
 planter(f,l,g,-72.851,-111.379,.773,1.115)
 if(g){
  wall(g,f,-92.432,salonZ,-81.061,salonZ,.084)
  wall(g,f,-81.101,salonZ,-81.101,front,.081)
  wall(g,q,-2.127,0,teaDoor-.567,0,.082)
  wall(g,q,teaDoor-.567,0,teaDoor-.634,1.086,.051)
  wall(g,q,teaDoor+.573,0,6.921,0,.084)
  wall(g,f,-72.183,front,-72.131,-111.174,.137)
  g.rect(board,0,0,.732,.644,.029)
  return
 }
 leftShops(f,l)
 recessed(f,l)
 easel(board,l)
}
export const teaShops={...site(44607,terraceRow,(f,g)=>terraceRow(f,0,g),shopWalk()),extra:cambridgeExtra}
