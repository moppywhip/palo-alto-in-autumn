// 450 Sheridan Avenue. A low white wraparound fascia makes a canopy
// over the glazed south-west entrance. The grill over the rear equipment
// and the dark opening in the roof follow the aerial and laser sections.
import {M,pi,cos,sin,tint,rng} from './palette.js'
import {sign} from './atlas.js'
import {cal} from './calBirchPlan.js'
import {site,sash,serviceDoor,conduit,ventilator} from './calBirchJoinery.js'
import {glass} from './display.js'
import {yard} from './calGrantSouthPaving.js'
import {bush,tuft} from './garden.js'
import {flax} from './calBirchGardens.js'

const eggshell=0xe8e7dd,concrete=0xb5aea4,wall=0xc9c1ae,iron=0x3c423b
const steel=0xa9aaa2,teal=0x336255,paper=0xf8f4ed
const office=q=>q.sub(-134.969,278.919,.009608)
const top=4.011,h=3.127,walk=.154,road=.134
const surfaces=[
 [[-145.267,257.789,-123.156,257.888,-123.429,298.304,-128.691,298.399,-128.677,265.902,
 -140.398,265.805,-140.702,290.637,-141.416,294.012,-140.867,295.017,-140.431,299.851,
 -144.516,299.852,-144.668,294.943,-145.492,285.622],road,0x736d67,M.ROAD],
 [[-141.23,288.519,-128.74,288.533,-128.768,298.457,-141.225,298.436],.142,0x7e653f,M.SOIL],
 [[-140.866,288.983,-136.713,288.832,-136.739,298.522,-139.107,298.469,-139.122,294.815,
 -140.477,294.439],walk,0xbdb2a0,M.CONCRETE],
 [[-140.796,265.844,-129.092,265.866,-128.871,268.143,-140.882,268.791],.148,concrete,M.CONCRETE]
]
function crown(p,l){
 const white=tint(eggshell,.908),band=0xdedfd8
 p.box(0,(h+top)*.5,0,11.789,top-h,24.244,eggshell,M.STUCCO,47)
 p.flat(0,top,0,11.789,24.244,white,M.ROOF)
 p.flat(-.119,top+.006,-8.138,8.698,6.11,0x676460,M.ROOF)
 p.box(0,4.022,0,11.892,.119,24.331,0x999a92,M.METAL,15)
 p.box(0,3.816,0,11.866,.042,24.294,band,M.METAL,15)
 p.box(0,3.165,0,11.813,.071,24.263,concrete,M.STUCCO,15)
 sign(p,-2.922,3.503,12.137,.679,.224,'450',iron,'Sans',700,2)
 sign(p,-1.936,3.47,12.137,1.024,.106,'Sheridan',iron,'Sans',565,1)
 if(!l)return
 for(let z of [10.629,11.702])for(let x of [-4.472,-2.531,-.598]){
  p.pole(x,z,3.12,.015,.119,iron,M.METAL,.12,10)
  p.pole(x,z,3.111,.014,.102,0xfbeac5,M.GLOW,.103,9)
 }
 for(let j=0;j<8;j++)p.flat(0,4.013,.286+j*1.531,11.768,.026,concrete,M.MATTE)
 ventilator(p,l,1.69,4.022,-8.407,2.061,2.11,.852,eggshell)
 ventilator(p,l,-1.541,4.024,-8.565,1.477,1.519,.721,band)
 p.pipe([-1.592,4.609,-7.82],[-1.568,4.622,-6.442],.224,steel,M.METAL,.226,8)
 p.pipe([-1.522,4.62,-6.464],[2.299,4.621,-6.52],.214,band,M.METAL,.218,8)
}
function windows(p,l,x,X,code){
 const w=X-x,u=(x+X)*.5
 p.box(u,1.621,-.157,w,3.087,.317,code?wall:eggshell,M.STUCCO,3)
 if(code===0)return
 p.front(u,1.807,.009,w-.111,2.263,0x354340,M.WINDOW)
 glass(p,u,w-.124,.674,2.927,.037,.381)
 for(let y of [.674,2.32,2.927])p.box(u,y,.052,w-.086,.056,.087,iron,M.METAL,51)
 for(let a of [x+.059,u,X-.059])p.box(a,1.781,.051,.051,2.251,.091,steel,M.METAL,15)
 if(l){
  p.box(u,.665,.099,w-.059,.046,.252,eggshell,M.STONE,51)
  const h=code===1?1.078:.364
  p.front(u,2.903-h/2,.019,w-.158,h,code===1?0xc8c2af:0xc4ac8a,M.FABRIC)
  if(l===2&&code===1)for(let j=0;j<7;j++)p.front(u,2.841-.151*j,.023,w-.16,.021,wall,M.MATTE)
 }
}
function entrance(p,l){
 const q=p.sub(-2.68,10.121)
 q.front(0,1.625,-2.036,4.661,3.161,0x57605a,M.WINDOW)
 q.box(0,1.657,.387,4.492,3.04,.343,eggshell,M.STUCCO,15)
 q.front(0,1.592,.563,4.426,2.769,0x30362f,M.WINDOW)
 const shop=q.sub(0,.858)
 sash(shop,l,[-2.138,-1.014,0,1.013,2.121],{base:walk,head:3.009,sill:.195,transom:2.343,
  frame:steel,width:.061,doors:[1,2],kick:.097,coating:.311,clear:true})
 q.box(0,3.043,.814,4.466,.165,.262,eggshell,M.STUCCO,47)
 if(l){
  q.flat(-.003,.158,1.488,1.946,.774,0x6c6152,M.FABRIC)
  shop.front(-1.639,1.439,.055,.243,.311,paper,M.MATTE)
  shop.front(-1.644,1.543,.058,.191,.05,iron,M.MATTE)
  for(let j=0;j<5;j++)shop.front(-1.641,1.477-.027*j,.058,.124+.042*(j%3),.013,0x797b6a,M.MATTE)
 }
 for(let x of [-5.196,-.129])p.box(x,1.607,11.082,.317,3.091,.367,eggshell,M.STUCCO,15)
}
function hall(f,l,g){
 const p=office(f)
 if(g){
  g.rect(p,0,-.356,11.47,23.011)
  g.rect(p,2.634,11.361,5.967,.909)
  return
 }
 crown(p,l)
 entrance(p,l)
 const left=p.sub(-5.534,0,pi/2),right=p.sub(5.558,0,-pi/2)
 // The west alley wall is broken by dark frames and by a downpipe.
 for(let i=0;i<8;i++){
  const a=-11.847+2.858*i
  windows(left,l,a,a+2.858,[0,2,1,0,0,0,1,2][i])
  windows(right,l,a-.111,a+2.747,[0,1,2,1,1,2,0,0][i])
  left.box(a,1.571,.039,.107,3.164,.176,0x696962,M.METAL,15)
 }
 right.box(11.383,1.589,-.208,.968,3.076,.32,eggshell,M.STUCCO,3)
 p.box(2.86,1.595,11.418,5.873,3.07,.902,eggshell,M.STUCCO,15)
 p.box(5.694,1.598,0,.271,3.11,23.653,wall,M.STUCCO,15)
 const back=p.sub(0,-11.74,pi)
 back.box(0,1.614,-.028,11.684,3.107,.274,wall,M.STUCCO,15)
 serviceDoor(back.sub(0,.121),l,1.833,.147,1.163,2.388,steel)
 conduit(back.sub(0,.121),l,-3.428,.728,3.101)
 if(!l)return
 const r=rng(43213)
 // Vines hang down from horizontal wires beside the doorway.
 for(let j=0;j<6;j++)p.pipe([.258,.619+j*.339,11.921],[4.898,.618+j*.339,11.921],.013,steel,M.METAL,.012,5,false)
 for(let x of [.273,4.892]){
  p.pole(x,11.981,.282,2.524,.023,steel,M.METAL,.023,5)
  for(let j=0;j<3;j++){
   const a=.589+.391*j
   if(!j)p.pipe([x,.316,11.977],[x-.064,2.561,11.984],.019,0x6f4932,M.MATTE,.009,5)
   for(let k=0;k<7;k++){
    const u=x+r.b(-.249,.287),v=a+.17*k
    p.ball(u,v,11.992,r.b(.102,.227),r.pick([0x725d21,0xb68421,0xabb03a,0x748038]),M.LEAF,r.b(.14,.281),.107,6)
   }
  }
 }
}
function leasing(f,l,g){
 const p=f.sub(-146.251,296.324)
 if(g){g.rect(p,0,0,1.937,.683);return}
 for(let s of [-1,1])p.box(.962*s,1.025,.227,.077,1.943,.075,paper,M.PLANK,31)
 p.box(0,1.647,.239,1.961,1.123,.041,paper,M.METAL,63)
 for(let s of [0,1]){
  const q=p.sub(0,.24,s*pi)
  q.front(0,2.082,.026,1.943,.238,teal,M.MATTE)
  sign(q,0,1.758,.031,1.654,.222,'FOR LEASE',iron,'Sans',700,4)
  if(l){
   sign(q,0,2.076,.031,1.082,.094,'SHERIDAN AVE',paper,'Sans',570,4)
   for(let i=0;i<5;i++)q.front(-.276,1.537-.052*i,.028,1.172-(i%2)*.376,.023,steel,M.MATTE)
   q.front(.625,1.351,.031,.382,.269,teal,M.MATTE)
  }
 }
}
function yardwork(f,l,g){
 const r=rng(43215)
 hall(f,l,g)
 leasing(f,l,g)
 eastDrive(f,l,g)
 if(g){
  g.rect(f,-132.33,295.22,6.353,4.226)
  g.post(f,-144.288,297.328,.091)
  g.post(f,-141.196,297.203,.091)
  return
 }
 f.sub(-142.706,297.322,.033).flat(0,.141,0,.083,1.402,paper,M.MATTE)
 f.b.tri(f.p(-143.102,.142,298.003),f.p(-142.71,.142,298.411),f.p(-142.313,.142,298.003),paper,M.MATTE)
 for(let x of [-144.288,-141.196]){
  f.pole(x,297.248,.118,1.029,.077,0xa94c29,M.METAL,.076,8)
  f.pole(x,297.248,.929,.072,.078,eggshell,M.METAL,.078,8)
 }
 for(let j=0;j<13;j++){
  const x=-135.726+j*.528,z=292.57+j%3*.99
  if(j%2===0)flax(f.sub(0,0,0,.143),l,r,x,z,r.b(.723,1.264),j%6===0)
  else bush(f,x,.154,z,r.b(.352,.636),r.b(.358,.649),r.pick([0x576528,0x616e2c,0x546333]),r,l?1:0)
  if(l)for(let i=0;i<3;i++)tuft(f,x+r.b(-.377,.366),.151,z+r.b(1.142,2.341),.173,.321,0x7b8d34,r)
 }
}
const drive=yard(surfaces,yardwork)
export const suite450=site(43213,(b,r,l)=>drive.draw(cal(b),l),drive.block,drive.grade,drive.extent)

// The eastern driveway has removable posts and a tall parking placard.
// Leave a clear route around each end for pedestrians.
function eastDrive(f,l,g){
 const q=f.sub(-126.266,297.667,.017)
 if(g){
  g.post(q,-2.479,-.042,.059)
  g.post(q,-.319,.007,.076)
  g.post(q,2.169,.036,.084)
  return
 }
 const orange=0xb45122,wood=0x79452e
 for(let [x,z,h,c]of [[-2.479,-.042,1.233,wood],[-.319,.007,.981,orange],[2.169,.036,1.187,wood]]){
  q.box(x,.103+h*.5,z,.103,h,.098,c,M.PLANK,31)
  if(x===-.319){
   q.box(x,.179,z,.211,.109,.189,iron,M.METAL,31)
   for(let y of [.937,1.034])q.box(x,y,z,.107,.043,.107,paper,M.METAL,15)
  }
 }
 const p=q.sub(2.169,.036)
 p.box(0,1.578,0,.632,.758,.059,0x2f695d,M.METAL)
 p.front(0,1.577,.033,.601,.731,paper,M.MATTE)
 p.front(0,1.816,.039,.577,.19,0x257775,M.MATTE)
 sign(p,0,1.81,.044,.514,.094,'PARKING',paper,'Sans',705,3)
 sign(p,0,1.614,.053,.385,.081,'450',iron,'Sans',765,1)
 if(l){
  for(let j=0;j<3;j++)p.front(0,1.502-.049*j,.044,.384-.057*(j%2),.012,iron,M.MATTE)
  p.front(0,1.281,.045,.562,.071,teal,M.MATTE)
 }
 const r=q.sub(-.176,0,-pi,road)
 r.flat(0,.008,.926,.127,1.317,paper,M.MATTE)
 r.b.tri(r.p(-.391,.009,1.454),r.p(.018,.009,1.909),r.p(.391,.009,1.454),paper,M.MATTE)
}
