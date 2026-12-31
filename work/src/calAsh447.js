// The Japanese red storefront beside the bone-coloured Namaste facade.
// Paper shades and folded umbrellas are visible across from Country Sun.
import {M,pi,sin,cos,tint,rng} from './palette.js'
import {sign} from './atlas.js'
import {room,counter,tablet} from './display.js'
import {tuft,bush} from './garden.js'
import {apron,site,deck,solids,frontage} from './calAshPlan.js'
import {shell,cap,service,units,downpipe,shutter,ink,sash,enamel,aluminum,cedar} from './calAshMasonry.js'
import {patio,chair} from './calAshPatios.js'
import {bay,slope,edgeLights,pendant,shelves,chalk} from './calAshShop.js'
const a=-96.836,b=-82.534,join=-89.594,z=13.448,back=31.945
const scarlet=0xa64d38,red=0xae382f,linen=0xeaddbf,cream=0xf0e5c8,brass=0xc29753,black=0x201f23
const iron=0x4c4b48,tan=0xc2ab88,plum=0x67493e,slate=0x4c4644,navy=0x222934
const slab=apron()
slab.slab(a,b,13.064,14.386,0xb5a08b,M.CONCRETE,.157)
slab.slab(-96.708,-89.615,5.624,9.96,0x998977,M.AGGREGATE,deck)
slab.slab(-89.437,-82.447,5.947,9.977,0x978c7e,M.AGGREGATE,deck)
slab.slab(-97.983,-96.812,13.455,34.095,0xa99b87,M.CONCRETE,.143)
slab.slab(a,b,back-.072,34.96,0x928778,M.CONCRETE,.149)
const treePlots=[[-89.771,7.509],[-81.721,7.649]]
for(let [x,v]of treePlots)slab.slab(x-.539,x+.539,v-1.481,v+1.481,0x705f46,M.SOIL,.184)
const mats=0x765038,gray=0x987f67
export const noodles=[{
 name:'Namaste Indian Cuisine',
 style:{table:mats,chairs:[0x654638,0x533b2b],legs:0x3b322d,meal:0xcc7140},
 rows:[[-95.539,7.781,-.043,5,0],[-93.165,7.672,.021,15,10],[-90.911,7.702,.049,5,0]],
 heaters:[[-95.788,9.371],[-92.314,9.458],[-90.813,6.406,1]],
 parasols:[[-94.554,6.244,0xd7c6ad,-1.43],[-91.825,6.143,0xc5b59e,-1.393]],
 flowers:[[-96.127,6.237,.773,0x604837,0,0,0xd59042],[-90.167,9.554,.581,0x786655,0,0,0xe1b44f,true]]
},{
 name:'Ramen Kowa',
 style:{table:0x61422f,chairs:[0x594131,0x643625,0x5f422b],legs:slate,seat:'weave',meal:0xe0b55f},
 rows:[[-88.069,7.948,.081,5,5],[-86.097,7.825,-.091,5,0],[-84.269,7.894,.031,5,0]],
 heaters:[[-88.826,6.419,1],[-83.111,6.463,1],[-86.166,9.664]],
 flowers:[[-87.775,6.341,.609,black,0,0,0xf2bcb8,true],[-87.067,6.308,.651,0xbeb6a4,0,1,0xf0cdc7,true],
  [-86.275,6.324,.687,0x765842,0,0,0xf7dfd6,true],[-85.267,6.334,.691,0x342d26,0,1,0xd27856,true],
  [-84.294,6.315,.668,0xbab7a5,0,1,0xc87358,true],[-89.17,8.826,1.749,0x8a7559,pi/2,0],
  [-82.772,8.282,1.717,0x494641,pi/2,1,0xe89466]],
 parasols:[[-88.852,9.431,0xc76052,-1.168],[-83.268,9.328,0x994339,-1.16]]
}]
function awningLetter(q,l){
 // Understated type painted into the underside of a slim dark apron.
 slope(q,l,q.len-.017,3.354,1.711,.428,linen,'',enamel,'Sans',.237,.127)
 q.box(0,2.766,1.692,q.len-.129,.343,.126,black,M.METAL,29)
 q.box(0,2.926,1.731,q.len-.151,.028,.064,cream,M.METAL,31)
 if(!l)return
 sign(q,-1.191,2.784,1.762,1.631,.231,'namaste',enamel,'Sans',460,2,false,true)
 sign(q,.887,2.773,1.762,2.399,.224,'Indian Cuisine',cream,'Serif',620,1,false,true)
 for(let s of [-1,1]){
  const x=s*.823
  q.pipe([x,3.527,0],[x,3.546,.406],.024,black,M.METAL,.024,5,false)
  q.pipe([x,3.543,.391],[x,3.717,.304],.047,sash,M.METAL,.084,7)
 }
}
function light(q,l,y,r){
 q.pole(0,0,y+.149,3.648-y,.013,brass,M.METAL,.013,5,false)
 q.pole(0,0,y-.023,.121,.077,brass,M.METAL,.091,7)
 const n=l===2?7:4
 for(let j=0;j<n;j++){
  const p=q.sub(0,0,j*2*pi/n,y)
  p.pipe([0,.015,0],[r,.196,0],.018,brass,M.METAL,.019,4,false)
  p.pole(r,0,.187,.046,.059,brass,M.METAL,.048,5,'end')
  p.ball(r,.291,0,.043,0xffddaa,M.GLOW,.071,.044,5)
  if(l===2){
   p.pole(r*.814,0,-.047,.22,.011,brass,M.CHROME,.009,4,false)
   p.pole(r*.814,0,-.136,.114,.009,0xe5d2b8,M.GLASS,.036,5,'end')
  }
 }
}
function namaste(q,l){
 const p=bay(q,l,q.len-.24,3.114,.246,linen,scarlet,.977,1.279,0,2,2.469,'447')
 awningLetter(q,l)
 q.disk(0,4.166,.053,.814,.817,black,M.METAL,l?30:14)
 if(!l)return
 q.ring(0,4.192,.057,.785,.785,.038,black,M.MATTE,23,0,2*pi)
 sign(q,0,4.031,.064,1.169,.278,'namaste',cream,'Sans',520,1,false,true)
 sign(q,0,3.798,.064,.876,.111,'INDIAN CUISINE',0xceb77e,'Sans',480,1)
 for(let i=0;i<5;i++){
  const v=q.sub(0,.069)
  const u=(i-2)*.119
  v.ring(u,4.323,.003,.052,.091+.046*(2-Math.abs(i-2)),.021,brass,M.METAL,7,0,pi)
 }
 room(p,q.len-.34,3.706,9.212,0xc69664,0x916744,0xc4b08d)
 for(let side of [-1,1]){
  const wall=p.sub(side*(q.len/2-.216),-4.721,side*pi/2)
  wall.box(0,.916,.068,7.436,1.247,.253,0x352821,M.MATTE,31)
  wall.box(0,.513,.356,7.353,.341,.637,0x282523,M.MATTE,31)
  // Geometric panels in warm red, lapis and ochre above the benches.
  for(let i=0;i<9;i++){
   const x=(i-4)*.792
   wall.front(x,2.377,.041,.713,1.469,[0x8f392f,0x405577,0xb97734,0x7d4d39][(i+(side>0?1:0))%4],M.MATTE)
   if(l===2)wall.ring(x,2.251,.049,.228,.461,.032,brass,M.METAL,14,0,2*pi)
  }
  for(let i=0;i<3;i++){
   const x=(i-1)*2.321
   const v=wall.sub(x,1.347)
   v.box(0,.918,0,1.63,.08,.831,0x996548,M.PLANK,31)
   v.pole(0,0,.167,.742,.074,black,M.METAL,.074,6,false)
   for(let s of [-1,1])chair(v.sub(s*.429,.763,pi,.159),1,0x42342a,'weave')
   if(l===2){
    v.pole(0,0,.962,.119,.067,0xffdaa1,M.GLOW,.052,6,'end')
    for(let s of [-1,1]){
     v.pole(s*.367,0,.963,.033,.124,cream,M.GLAZE,.137,9,'end')
     v.box(s*.553,.967,.011,.087,.013,.21,0xe0c8a9,M.FABRIC,31)
    }
   }
  }
 }
 for(let i=0;i<2;i++)light(p.sub(0,-2.74-i*3.78),l,2.372,.357)
 counter(p.sub(0,-7.74),2.379,1.311,.872,cedar,0xc7aa88)
 shelves(p.sub(.287,-8.922,0,1.291),l,2.436,1.652,3,'wine',447)
 // Black painted door glass and orange-red woodwork.
 for(let s of [-1,1]){
  const x=s*2.054
  p.box(x,.949,.117,2.775,.077,.217,scarlet,M.PLANK,31)
  p.box(x,2.913,.107,2.738,.123,.171,scarlet,M.PLANK,31)
 }
}
function bowl(p,l){
 p.pole(0,0,0,.094,.063,0x55473d,M.GLAZE,.123,9,'end')
 p.pole(0,0,.096,.014,.109,0xd19041,M.MATTE,.107,8,'end')
 if(l===2){
  for(let i=0;i<3;i++)p.pole(.033*i-.029,.021,.11,.018,.024,[enamel,0x54713c,0xc8995f][i],M.MATTE,.023,5,'end')
  for(let x of [.056,.077])p.pipe([x,.013,-.071],[x,.018,.128],.006,cedar,M.PLANK,.005,4,false)
 }
}
function ramen(q,l){
 const p=bay(q,l,q.len-.211,3.092,.189,red,red,.531,1.688,0,3,2.409,'445',M.PLANK)
 slope(q,l,q.len-.073,3.306,1.296,.417,0xd6b899,'',enamel,'Sans',.163,.171)
 q.box(0,2.705,1.247,q.len-.077,.147,.147,0x382e27,M.PLANK,31)
 // A thick shadow surround follows the two staggered lines of type.
 for(let [x,y,w]of [[-.041,4.381,2.268],[.018,3.921,1.933]]){
  q.box(x,y,.083,w,.508,.114,black,M.METAL,29)
  for(let s of [-1,1])q.disk(x+s*w/2,y,.142,.194,.252,black,M.MATTE,14)
 }
 if(!l)return
 sign(q,-.031,4.389,.152,2.268,.426,'Ramen',0xf7eadf,'Script',720,0,false,true)
 sign(q,-.027,3.927,.152,1.977,.424,'KOWA',0xf9ecdf,'Sans',800,4,false,true)
 for(let x of [-3.439,-.917,.917,3.439])q.box(x,1.626,-.117,.144,3.127,.267,red,M.PLANK,13)
 room(p,q.len-.311,3.608,9.393,0xd2a578,0x996644,0xc8a77e)
 const bar=p.sub(-1.946,-4.668,-pi/2)
 counter(bar,5.613,1.227,.736,0x80402e,0xc8814b)
 for(let i=0;i<5;i++){
  const t=bar.sub((i-2)*1.065,.036)
  t.pole(0,.782,.163,.655,.07,ink,M.METAL,.061,6,false)
  t.pole(0,.782,.815,.107,.214,red,M.MATTE,.218,7,'end')
  if(i%2===1)bowl(t.sub(0,0,0,1.249),l)
  pendant(t,0,-.062,3.521,2.203,0xb24232,.164)
 }
 const wall=p.sub(q.len*.5-.237,-4.867,pi/2)
 wall.box(0,.691,.192,7.442,.934,.379,0x6c2c23,M.PLANK,31)
 for(let i=0;i<3;i++){
  const t=wall.sub((i-1)*2.129,1.221)
  t.box(0,.897,0,1.473,.058,.756,0x914932,M.PLANK,31)
  t.pole(0,0,.16,.729,.057,iron,M.METAL,.063,6,false)
  for(let x of [-.36,.376])for(let s of [-1,1])chair(t.sub(x,s*.719,s>0?pi:0,.16),1,red,'rail')
  if(i===1)bowl(t.sub(-.269,0,0,.943),l)
 }
 counter(p.sub(.246,-8.083),4.725,1.211,1.124,0x603329,0xd1a475)
 tablet(p,.964,-7.898,1.242,l)
 for(let i=0;i<6;i++){
  const x=(i-2.5)*.806
  p.front(x,2.522,-9.323,.631,.972,red,M.MATTE)
  if(i%2===0)p.front(x,2.413,-9.293,.251,.254,0xffdeae)
 }
}
function lamp(v,l,c){
 const r=.121
 v.pole(0,0,-.151,.299,r,c,M.GLOW,r,l===2?10:6)
 for(let s of [-1,1])v.pole(0,0,s*.151-.023,.046,.067,black,M.METAL,.071,7,'end')
 if(l===2){
  for(let i=0;i<4;i++)v.pole(0,0,-.109+i*.071,.006,r+.003,tint(c,.839),M.MATTE,r+.003,8,false)
  for(let i=0;i<4;i++)v.sub(0,0,pi*i*.5).front(0,0,.125,.067,.099,0x6c302a,M.MATTE)
 }
}
function strings(f,l,g){
 for(let x of [-89.123,-82.753]){
  if(g)g.post(f,x,6.99,.051)
  else f.pole(x,6.99,deck,2.76,.039,iron,M.METAL,.037,7,false)
 }
 if(g||!l)return
 const t=f.sub(-85.938,6.99,pi,2.916)
 const colors=[0xffead8,0xffddd4,0xffebda,0xdf7769,0xffedd1]
 for(let i=0;i<12;i++){
  const x=(i-6)*.531,y=i=>-.261+.261*(i/6-1)**2
  t.pipe([x,y(i),0],[x+.531,y(i+1),0],.016,sash,M.METAL,.014,4,false)
  if(i>0){
   const h=y(i)-.204-.069*cos(i*4.121)
   t.pole(x,0,h+.085,y(i)-h,.008,black,M.METAL,.009,4,false)
   lamp(t.sub(x,0,0,h),l,colors[i%5])
  }
 }
 for(let u of [-1,1]){
  for(let i=0;i<4;i++){
   const x=3.18*u,z=-i*1.289,y=.052*cos(i*pi*.5)-.091
   t.pipe([x,y,z],[x,.052*cos((i+1)*pi*.5)-.091,z-1.289],.013,iron,M.METAL,.013,4,false)
   if(l===2&&i>0)lamp(t.sub(x,z,0,y-.221),l,colors[(i+2)%5])
  }
 }
}
function building(f,l){
 const q=shell(f,a,b,z,back,4.528,0xe2c9ac),w=q.len
 const n=frontage(f,a,join,z),r=frontage(f,join,b,z)
 for(let [p,c]of [[n,linen],[r,0xdac6aa]]){
  p.box(0,4.038,-.211,p.len,1.983,.467,c,M.STUCCO,61)
  for(let s of [-1,1])p.box(s*(p.len/2-.071),1.601,-.013,.158,3.211,.141,c,M.STUCCO,13)
  cap(p,p.len+.006,5.067,.517,tint(c,.913),.067,-.217)
 }
 namaste(n,l)
 ramen(r,l)
 if(l){
  const side=f.sub(a,0,pi/2),rear=f.sub((a+b)/2,back)
  downpipe(side,l,17.886,4.479)
  for(let i=0;i<2;i++){
   const s=2*i-1
   downpipe(rear,l,s*6.841,4.457)
   service(rear,l,3.571*s,.07,0x8a604e)
   shutter(rear,l,s*1.41,2.619,.103,1.317,.77,0x655348)
  }
  units(f,l,4.513,[[-94.744,16.544,1.187,2.144,.513],[-87.218,17.293,2.36,1.886,1.464],
   [-85.381,22.376,1.731,2.314,1.33],[-92.201,25.002,2.373,1.611,.876],
   [-94.872,29.98,1.866,2.941,1.07],[-88.654,30.414,1.344,1.241,.684]])
  chalk(f.sub(-89.274,12.692,pi+.084,.139),l,'Kowa',['Ramen','Tonkotsu','Karaage'],scarlet)
 }
 for(let p of noodles)patio(p,f,l)
 strings(f,l)
 for(let [x,v]of treePlots){
  const p=f.sub(x,v),R=rng(x*1756)
  for(let s of [-1,1]){
   p.box(.563*s,.207,0,.113,.161,3.071,0xad9d89,M.CONCRETE,31)
   p.box(0,.207,1.487*s,1.119,.161,.112,0xad9d89,M.CONCRETE,31)
  }
  if(l)for(let i=0;i<6;i++){
   const z=(i-2.5)*.431
   tuft(p,.163,.183,z,.539,R.b(.279,.442),0x879139,R)
   bush(p,-.118,.17,z,.353,.36,0x5b6f38,R,1)
  }
 }
}
function walls(f,g){
 solids(g,f,[[a,b,z,back]])
 for(let p of noodles)patio(p,f,0,g)
 strings(f,0,g)
 g.post(f,-89.274,12.692,.318)
 for(let [x,v]of treePlots)g.rect(f,x,v,1.152,2.998,.021)
}
export const ramenRow=site(59728,building,walls,slab)
