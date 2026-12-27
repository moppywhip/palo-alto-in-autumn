import {Frame} from './mesh.js'
import {pi,TAU,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {iron,bronze,paper,silver,barnLamp,blade} from './millwork.js'
import {glass,tracklights,counter,tablet,displayCase} from './display.js'
import {pots} from './garden.js'
import {gild,walls,emblem,menu,pendants,bottle} from './laneDetails.js'

import {display} from './laneGlass.js'

// 439 to 443 Waverley and 440 to 444 Kipling share one long roof.
// The tea shop is a deep 938-square-foot slot beside the spa.
const plaster=0xe9e5da,cement=0xbcb6ad,stone=0x9c9a91,trim=0x413e3e
const aluminium=0xbab9b5,cream=0xf1ebdd,tea=0x4d6432,porcelain=0xe1e1d9
const greens=[0x928849,0xb3b062,0x87913a,0x5d751e,0x8e9a38,0xa1ac55,0x677426]

function teaRoom(q,l){
 let name=emblem('bonbon',297,81,[
  ['Bonbon',149,25,259,45,'Fraunces',721,-1],['M A T C H A',148,62,176,18,'Sans',532,5]
 ])
 sign(q,.407,1.562,.013,.84,.321,name,cream)
 let top=q.sub(0,-6.38)
 top.box(0,.654,0,2.816,1.014,1.148,0xc7b288,M.PLANK)
 top.box(0,1.196,0,2.814,.072,1.173,porcelain,M.STONE)
 top.front(0,1.59,-.502,2.81,.652,0xdfd2bb,M.LIMESTONE)
 top.box(0,2.006,-.386,2.799,.048,.216,0xcfb395,M.PLANK)
 if(!l)return
 let v=q.sub(-.145,-3.38)
 counter(v,2.118,.803,.762,0xbc855e,0xd5d1c8)
 displayCase(v,.334,0,1.251,.675,.609,.818,l,aluminium)
 tablet(v,-.668,.244,.817,l)
 if(l===2){
  for(let i=0;i<4;i++){
   let x=-.12+i*.288,z=.097,y=1.156
   // Stacked pastry cartons, then basque cheesecake and the four menu cards.
   v.box(x,.956,z,.252,.211,.278,cream,M.MATTE)
   v.front(x,.983,z+.142,.043,.039,tea)
   v.pole(x,z,y,.019,.116,porcelain,M.MATTE,.116,10)
   v.pole(x,z,y+.021,.089,.089,i%2?0x729040:0xcdb18d,M.MATTE,.093,11)
   v.pole(x,z,y+.111,.018,.094,i%2?0xa5b555:0xf0ebe0,M.MATTE,.088,9)
   if(i===1)v.ball(x,y+.159,z,.041,0x973439,M.MATTE,.058,.043,6)
   v.box(x,1.651,.261,.244,.292,.014,0xf1ecd3)
   v.disk(x,1.66,.272,.069,.073,greens[2+i],M.MATTE,8)
   v.front(x,1.542,.272,.135,.012,tea)
  }
  for(let i=0;i<3;i++)v.pole(-.97,.141-i*.137,.823,.114,.039,tea,M.MATTE,.054,9)
  glass(v,.331,1.179,.823,1.495,.319,.249)
 }
 // Three ceiling-mounted menus, shaded ceramics and the narrow window rail.
 for(let i=0;i<3;i++){
  let x=.145+(i-1)*.778
  v.box(x,2.323,.01,.761,.434,.055,iron,M.METAL)
  v.front(x,2.323,.039,.733,.405,0xdce1d1,M.GLOW)
  v.pole(x,.002,2.52,.331,.014,iron,M.METAL)
  if(l===2)for(let j=0;j<4;j++){
   const X=x-.261+j*.174
   v.front(X,2.369,.043,.086,.136,greens[j+i])
   v.front(X,2.41,.046,.092,.044,(j+i)%3?0xc9ca84:0xc6726a)
   for(let h of [2.264,2.236])v.front(X,h,.043,h===2.264?.124:.087,.012,0x52543e)
  }
 }
 tracklights(q,0,-1.362,2.842,2.489,3,l)
 for(let j=0;j<8;j++)top.pole(-1.077+j*.315,-.418,2.037,.194,.081,greens[j%7],M.METAL,.082,8)
 q.box(1.207,.983,-1.522,.421,.107,2.177,0xc89869,M.PLANK)
 for(let z of [-.634,-1.517,-2.392]){
  q.pole(.778,z,.165,.529,.044,iron,M.METAL)
  q.pole(.778,z,.642,.081,.183,0xcb9b6a,M.PLANK,.183,10)
  q.pole(.778,z,.165,.026,.163,iron,M.METAL,.118,9)
 }
 sign(q,-.562,1.721,.014,.53,.111,'MATCHA',paper)
 for(let t of [-.286,.286]){
  q.disk(t,1.256,.007,.073,.066,0xcbba53,M.MATTE,14)
  q.disk(t,1.256,.012,.053,.048,tea,M.MATTE,12)
 }
 q.box(.884,.647,.028,.192,.193,.018,0x3572a3,M.METAL)
}
function well(q,l){
 for(let d of [-1,1])q.front(1.204*d,1.291,-.041,1.289,1.754,0x968a7a,M.BLINDS)
 if(!l)return
 let f=q.sub(0,-.027)
 for(let [x,y,w,h]of [[-1.263,1.488,.76,.811],[1.341,1.437,.664,.611]]){
  f.box(x,y,0,w,h,.028,0xdbceb2,M.MATTE)
  f.disk(x,y+.081,.018,w*.28,h*.249,0x958a76,M.MATTE,12)
  f.front(x,y-h*.273,.019,w*.662,.021,0x5e5449)
 }
 sign(q,-1.114,2.068,.018,.903,.238,'W SPA',paper,'Fraunces',612,6)
 tracklights(q,0,-.789,2.843,3.128,3,l,bronze)
 pots(q,1.22,-1.456,rng(441),l,1.213,0)
 counter(q.sub(-.816,-2.209),1.927,1.186,.624,0x6f5446,0xb8a280)
 sign(q,0,1.719,-5.113,1.613,.61,'W SPA',gild,'Fraunces',607)
}
function lash(q,l){
 for(let [x,w]of [[-2.656,.881],[.926,3.985]])q.front(x,1.014,-.034,w,1.318,0xdfd9cc,M.FABRIC)
 q.front(.749,1.287,-.066,3.557,1.881,0xe8e1d6,M.FABRIC)
 if(!l)return
 let name=emblem('olivia-lash',477,116,[['OLIVIA & LASH',239,41,433,53,'Fraunces',430,4],['L A S H   S T U D I O',238,88,211,19,'Sans',376,3]])
 sign(q,.643,1.32,.021,2.005,.529,name,0x534239)
 q.box(.472,1.592,-3.448,5.303,2.901,.143,0xf0e3d5,M.STUCCO)
 sign(q,.713,1.866,-3.366,1.862,.423,name,0xa68b71)
 counter(q.sub(.781,-2.214),2.601,1.193,.683,0xe4c6b2,0xece4d9)
 pots(q,2.512,-2.434,rng(443),l,1.202,0xedb4ad)
 pendants(q,l,.88,-2.031,2.019,2.923,1.715,3,0xf8ebda,0x967857)
 if(l===2)for(let i=0;i<5;i++){
  let y=.584+i*.347
  q.box(-1.401,y,-3.224,1.203,.037,.377,cream,M.PLANK)
  for(let j=0;j<6;j++)q.box(-1.779+j*.164,y+.127,-3.082,.124,.216,.098,j%3?0xb29583:0xebc8b8)
 }
}
function street(b,l){
 let q=new Frame(b,353.147,-57.965,pi/2)
 const bays=[[-5.192,2.897,0,1.922,439,teaRoom],[-1.669,3.786,.011,1.017,441,well],[3.514,6.234,-1.708,1.049,443,lash]]
 let height=2.889
 walls(q,-6.852,6.863,0,3.524,bays.map(([x,w])=>[x,w,.154,height]),plaster)
 for(let [x,w,d,v,n,inside] of bays){
  let f=display(q,l,x,w,height,d,v,n,{trim:n===443?0x555154:aluminium,frame:trim,sill:.211,
   cross:2.441,depth:.139,spacing:1.632,wall:n===441?0xb3997b:plaster,coating:n===441?.504:.363,d:n===439?6.942:5.211,beam:.056})
  inside(f,l)
  for(let [a,c]of (n===441?[[-1.202,1.313],[1.201,1.317]]:n===439?[[0,2.892]]:[]))f.box(a,1.039,.034,c,.053,.071,aluminium,M.METAL)
 }
 for(let x of [-6.733,-3.659,.31,6.732])q.box(x,1.597,.026,.181,3.052,.258,trim,M.METAL)
 q.box(0,2.991,1.267,13.761,.166,2.754,porcelain,M.STUCCO)
 q.box(0,4.128,2.49,13.758,2.249,.391,plaster,M.STUCCO)
 q.box(0,5.256,2.556,13.831,.103,.354,0x888780,M.METAL)
 q.box(0,3.059,2.637,13.813,.248,.141,0x595853,M.METAL)
 for(let x of [-6.679,.301,6.684])q.box(x,1.521,2.423,.157,2.909,.177,trim,M.METAL)
 if(l){
  for(let i=0;i<6;i++)q.box((i-2.5)*2.209,2.898,1.665,.247,.038,.243,0xffedc7,M.GLOW)
  for(let i=1;i<6;i++)q.front((i/6-.5)*13.743,4.166,2.692,.013,2.005,0xbab4a9)
  for(let [x,w,y,text,c] of [[-5.19,2.449,4.106,'Bonbon Matcha',tea],[-1.684,2.33,4.114,'W SPA',0x60503b],[3.235,4.337,4.112,'OLIVIA & LASH',trim]]){
   sign(q,x,y-.036,2.697,w,.367,text,0xbaa89b,'Fraunces',587,4)
   sign(q,x,y,2.713,w,.367,text,c,'Fraunces',587,4)
  }
 }
 blade(q,-3.664,2.561,.083,1.793,1.576,.34,tea,'Bonbon Matcha',paper,l,'Fraunces')
 blade(q,.313,2.525,.094,1.298,1.014,.334,0x554232,'W SPA',paper,l,'Fraunces')
 blade(q,6.624,2.581,.105,1.716,1.479,.31,plaster,'OLIVIA & LASH',trim,l,'Fraunces')
}

function studio(b,l){
 const f=new Frame(b,417.689,-61.053,-pi/2)
 const w=6.342
 walls(f,-3.417,3.438,0,3.691,[[0,w,.153,2.712]],plaster)
 let t=display(f,l,0,w,2.712,-1.798,1.762,440,{sill:.264,cross:2.346,d:8.414,wall:0xe9e5df,paving:0xd7bb99,ceiling:cream,coating:.42,trim:trim})
 let ink=0x363342
 const marque=emblem('studio650',467,111,[['STUDIO',152,57,276,75,'Sans',486,7],['650',374,57,171,82,'Sans',774,-2]])
 sign(f,0,3.174,.042,3.244,.618,marque,ink)
 if(l){
  sign(t,1.127,1.564,.023,1.723,.442,marque,paper)
  t.front(1.121,.669,-.047,3.974,.764,0xcccbc4,M.FABRIC)
  t.box(.707,.57,-2.113,3.966,.808,.618,0x987354,M.PLANK)
  for(let j=0;j<7;j++){
   let x=(j-3)*.539+.711
   t.front(x,.578,-1.799,.48,.729,0x5b4536)
   t.box(x,.576,-1.834,.496,.038,.202,0xceaa89,M.PLANK)
   if(j%4)t.box(x,.393,-1.812,.379,.268,.109,0xb7a899,M.FABRIC)
  }
  let q=t.sub(0,-8.331)
  q.box(0,1.651,.024,6.264,2.039,.118,0x9eaaa9,M.GLASS)
  for(let j=1;j<6;j++)q.box((j-3)*1.028,1.647,.092,.016,1.997,.018,aluminium,M.METAL)
  for(let k of [q,t.sub(-3.112,-5.134,-pi/2)]){
   for(let y of [1.038,1.336])k.box(0,y,.38,6.035,.056,.049,0xb6804d,M.MAPLE)
   if(l===2)for(let x of [-2.677,-.891,.891,2.677]){
    k.box(x,.872,.34,.047,1.423,.056,iron,M.METAL)
    k.box(x,.239,.361,.231,.147,.213,iron,M.METAL)
   }
  }
  for(let z of [-1.325,-4.266,-7.281])t.box(0,2.645,z,4.867,.072,.188,0xffeed9,M.GLOW)
 }
 f.box(0,3.75,-.016,6.918,.133,.253,aluminium,M.METAL)
 f.box(0,2.81,.047,6.883,.103,.112,cement,M.STONE)
}
function salon(q,l){
 const ink=0x2b282d
 let name=emblem('like-salon',416,157,[
  ['LIKE!',91,75,157,67,'Sans',520,-3],['HAIR',307,75,175,67,'Sans',520,-1],['S A L O N',306,128,162,26,'Sans',411,5]
 ])
 // The scissor pivot is flanked by the two blocks of lettering.
 let p=q.sub(0,.068)
 p.box(0,3.351,0,3.451,1.054,.159,ink,M.METAL)
 p.front(0,3.352,.087,3.379,.977,0xfaf0e1,M.METAL)
 p.front(0,3.352,.092,3.342,.943,0x1d1920,M.METAL)
 sign(p,0,3.289,.102,2.568,.826,name,paper)
 for(let s of [-1,1]){
  p.ring(s*.082,3.623,.109,.054,.057,.014,paper,M.METAL,11,0,TAU)
  p.beam([s*.059,3.587,.112],[-s*.106,2.993,.112],.029,.022,paper,M.METAL)
 }
 if(!l)return
 q.pole(0,.179,3.457,.017,.018,paper,M.METAL)
 let f=q.sub(0,-.132)
 for(let j=0;j<2;j++){
  let x=1.612+j*.847
  f.box(x,.589,-.551,.663,.852,.658,0x443733,M.PLANK)
  pots(f,x,-.543,rng(417+j),l,.636,0,1.023)
 }
 f.front(0,1.657,-8.444,6.038,2.076,0x312b2a,M.PLANK)
 for(let h of [-1,1]){
  let u=f.sub(2.901*h,-4.951,h*pi/2)
  for(let j=0;j<3;j++){
   let x=(j-1)*1.811
   u.box(x,1.602,0,1.685,2.291,.235,0x46342b,M.PLANK)
   u.box(x,1.703,.133,1.221,1.846,.146,0x99a29d,M.GLASS)
   u.box(x,1.054,.216,1.408,.065,.319,0x493b34,M.PLANK)
   u.box(x,.672,.145,1.391,.727,.216,ink,M.PLANK)
   for(let s of [-1,1])u.box(x+s*.616,1.851,.217,.043,1.431,.027,0xffecd3,M.GLOW)
   // Black vinyl tub chairs on chrome hydraulic feet.
   let c=u.sub(x,1.09,pi+(j%2?.242:-.214))
   c.pole(0,0,.16,.057,.313,iron,M.METAL,.274,13)
   c.pole(0,0,.212,.422,.049,silver,M.CHROME)
   c.ball(0,.621,0,.37,ink,M.MATTE,.109,.318,9)
   c.box(0,.853,-.241,.649,.442,.157,ink,M.MATTE)
   for(let s of [-1,1])c.beam([.308*s,.856,-.234],[.337*s,.755,.269],.088,.103,ink,M.MATTE)
   if(l===2){
    c.beam([0,.554,.216],[0,.371,.423],.027,.028,silver,M.CHROME)
    c.box(0,.356,.467,.324,.043,.121,silver,M.CHROME)
    for(let k=0;k<3;k++)bottle(u,l,x-.511+.099*k,1.09,.221,[0x8c7d61,0x393531,0x669184][k],.033,.161,k%2?0x282922:paper)
   }
  }
 }
 for(let z of [-1.748,-4.551,-7.347])tracklights(f,0,z,2.59,4.682,5,l,cream)
 f.box(0,.171,-4.561,4.019,.014,6.842,0xad9881,M.MAPLE)
}
function kipling(b,l){
 studio(b,l)
 let f=new Frame(b,418.836,-54.387,-pi/2),w=5.981
 walls(f,-3.238,3.257,0,4.159,[[0,w,.162,2.695]],plaster)
 let a=display(f,l,0,w,2.695,-1.027,1.144,444,{sill:.297,trim:aluminium,depth:.132,cross:2.35,d:8.584,paving:0xcfc6b2,coating:.432})
 salon(f,l)
 f.box(0,4.223,0,6.591,.156,.24,cement,M.STONE)
 f.box(0,2.733,.047,6.505,.077,.154,aluminium,M.METAL)
 f.sub(3.244,-.578,pi/2).front(0,2.062,0,1.173,4.132,plaster,M.STUCCO)
 if(l){
  f.box(3.058,1.103,.051,.239,.382,.186,0xc0bdb5,M.METAL)
  f.box(3.06,1.129,.155,.183,.312,.043,0x7c7a77,M.METAL)
  for(let s of [-1,1])barnLamp(f,s*1.542,3.878,.045,l,iron)
  sign(a,1.214,1.718,.021,1.567,.321,'LIKE!  HAIR',paper,'Sans',461,1)
 }
}
function shed(b,r,l){
 // A shallow mono-pitch over the west half runs down to the flat roof,
 // with a contemporary vent in the back wall of each of the five suites.
 let roof=new Frame(b,0,0)
 const west=350.51,east=368.187,z=-51.108,Z=-64.791
 b.quad([west,5.294,z],[east,3.45,z],[east,3.45,Z],[west,5.294,Z],0xcac4b9,M.GRAVEL)
 b.quad([west,3.016,z],[east,3.105,z],[east,3.451,z],[west,5.293,z],plaster,M.STUCCO)
 b.quad([west,3.015,Z],[west,5.288,Z],[east,3.449,Z],[east,3.105,Z],cement,M.STUCCO)
 let p=[368.146,Z,368.146,z,402.572,z,402.576,-56.674,408.746,-56.674,408.746,-51.159,418.823,-51.159,418.823,-57.629,417.694,-57.63,417.694,-64.487]
 b.poly([p],3.446,0xb7b2a6,M.GRAVEL)
 let side=new Frame(b,377.862,-51.112)
 side.front(0,1.593,0,49.43,3.18,0xd9d2c8,M.STUCCO)
 side.box(12.229,3.35,-.062,25.013,.192,.181,0xd6cec0,M.STUCCO)
 side.box(0,.236,.028,49.459,.281,.091,0x99958e,M.CONCRETE)
 side.beam([west-377.862,5.292,.026],[east-377.862,3.439,.026],.086,.117,0x938d83,M.METAL)
 let n=new Frame(b,385.418,-64.653,pi+.00467)
 n.front(0,1.699,0,64.58,3.389,0xada99f,M.STUCCO)
 n.box(0,3.401,0,64.61,.108,.154,stone,M.METAL)
 let wall=[[-3.081,-2.737,-pi/2,5.572],[.014,-5.517,0,6.191],[3.074,-2.716,pi/2,5.547],[8.132,-.006,0,10.066]]
 let lane=new Frame(b,405.661,-51.156)
 for(let [i,[x,z,a,w]] of wall.entries()){
  let q=lane.sub(x,z,a)
  q.front(0,1.744,0,w,3.47,cement,M.STUCCO)
  q.box(0,3.466,-.061,w+.092,.107,.19,stone,M.METAL)
  if(i===3){
   q.front(0,3.858,0,w,.757,plaster,M.STUCCO)
   q.box(0,4.227,-.014,w,.115,.138,stone,M.METAL)
  }
 }
 // Stepped parapets screened by the setback at the studio entrance.
 roof.box(417.618,3.521,-61.073,.14,.34,6.783,plaster,M.STUCCO)
 roof.box(418.762,3.812,-54.393,.136,.747,6.442,plaster,M.STUCCO)
 if(!l)return
 for(let [x,w,t] of [[-21.911,2.948,2.356],[-10.88,1.146,2.405],[2.058,1.217,2.391],[18.817,1.383,2.436]]){
  let q=side.sub(x,.013)
  q.box(0,t*.5+.098,0,w+.166,t+.079,.138,0x756e66,M.METAL)
  q.box(0,t*.5+.116,.083,w,t,.048,0x9d978d,M.METAL)
  if(l===2){
   q.box(w*.5-.16,1.163,.118,.049,.223,.066,iron,M.METAL)
   if(w>2)for(let i=0;i<25;i++)q.front(0,.196+.091*i,.114,w-.093,.009,0x797267)
   else for(let i=0;i<7;i++)q.front(0,.369+.055*i,.114,w-.222,.032,0x5b564e)
  }
  q.box(0,t+.318,.169,w+.482,.076,.465,0x706b62,M.METAL)
 }
 for(let x of [-24.467,-17.402,-11.992,-6.36,3.839,12.159,23.113]){
  let u=side.sub(x,.041)
  u.pole(0,.055,.156,3.121,.051,0x8e877e,M.METAL)
  u.box(.386,1.464,.054,.452,.574,.15,0xaba79d,M.METAL)
  u.disk(.386,1.452,.141,.126,.116,0x625d55,M.METAL,10)
  if(l===2)u.disk(.389,1.455,.146,.081,.081,0xbbc4bd,M.GLASS,9)
 }
 for(let [x,z] of [[373,-60.51],[388.5,-59.03],[396,-53.405],[411.827,-53.751]]){
  roof.box(x,3.884,z,1.19,.89,1.734,0x85817b,M.METAL)
  roof.box(x,4.367,z,1.31,.096,1.856,cement,M.METAL)
 }
}
function block(b,r,l){shed(b,r,l);street(b,l);kipling(b,l)}
export const matchaRow={59410:block}
export function matchaBarriers(g,r){
 if(r[0]!==59410)return false
 g.poly(r[4])
 for(let z of [-64.644,-57.664,-51.281])g.disc(350.724,z,.158)
 return true
}

