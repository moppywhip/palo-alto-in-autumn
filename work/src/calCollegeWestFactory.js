// 577–599 College. The two office wings share a dark grey finish
// and a fine grid of silver-painted steel. A white canopy joins them.
import {M,pi} from './palette.js'
import {room,glazing,entry} from './display.js'
import {units,downpipe,pane,service} from './calAshMasonry.js'
import {solids} from './calAshPlan.js'
import {station} from './calYaleDesk.js'
import {sign} from './atlas.js'
const soot=0x45494a,slate=0x444747,clad=0x383e41,char=0x353a3a,
 sash=0xdfded6,light=0xddd5bf,rust=0x866d59,gray=0x817d75
function sashWall(q,w,l,y,t,n,rows,d){
 const k=q.sub(0,.024)
 room(k,w,t,d,0x8f8f87,0x605850,0xc4bfae,y)
 glazing(k,0,w,y,t,n,sash,l,.046,0,.048,.442)
 for(let j=1;j<rows;j++)k.box(0,y+(t-y)*j/rows,.067,w-.061,.037,.065,sash,M.METAL,15)
 if(!l)return
 for(let i=0;i<n;i++){
  const x=w*((i+.5)/n-.5)
  if(i%3===1){
   const h=(t-y)/rows-.108,a=k.sub(x,.106,0,t-(t-y)/rows*.53)
   for(let s of [-1,1]){
    a.box(0,s*h*.5,0,w/n-.103,.042,.046,sash,M.METAL)
    a.box((w/n-.148)*.5*s,0,0,.043,h,.045,sash,M.METAL)
   }
  }
  if(i%3===0)k.box(x,t-.041,-d*.722,.876,.031,.417,0xffe9bb,M.GLOW,47)
  if(l===2&&i%4===2)station(k.sub(x,-2.067,-.194,y-.149),1,1.527,clad,rust)
 }
}
function door(q,l,n,w,d,t){
 const a=q.sub(0,.015)
 room(a,w,t,d,0x6e706d,0x898279,0xb9afa2,.153)
 const b=(w-1.018)/2
 entry(a,b,.022,1.012,t,sash,l,n,false,t-.464,.151)
 glazing(a,-.514,w-1.022,.152,t-.008,2,sash,l,.071,t-.488)
 for(let y of [.764,1.407])a.box(-.524,y,.064,w-1.024,.038,.051,sash,M.METAL,15)
 if(!l)return
 a.box(-1.008,.764,-2.941,1.076,1.152,.627,rust,M.PLANK)
 a.box(-.952,1.348,-2.947,1.332,.078,.678,light,M.STONE)
 a.box(.058,1.268,-d+.113,1.055,2.317,.112,clad,M.METAL,29)
}
function high(q,l){
 // First floor offices and the stressed steel edge above the drive.
 const a=-9.938,b=9.924,w=b-a
 q.box(.004,3.071,-.192,w,.758,.392,char,M.STUCCO)
 q.box(.008,6.496,-.169,w-.048,1.066,.374,soot,M.STUCCO,15)
 for(let [x,d]of [[-9.39,1.116],[-5.392,.221],[-.976,.22],[3.435,.22],[7.588,.16],[8.805,2.255]])
  q.box(x,4.728,-.084,d,2.647,.338,soot,M.STUCCO,15)
 for(let [x,n,w]of [[-7.159,3,3.29],[-3.181,4,4.221],[1.237,4,4.226],[5.487,4,3.97]])
  sashWall(q.sub(x,0),w,l,3.431,5.995,n,3,4.335)
 q.box(-.598,6.037,.159,17.224,.099,.457,clad,M.METAL)
 q.box(-.811,3.318,.095,17.79,.367,.271,slate,M.STUCCO)
 const d=.286
 for(let [a,b]of [[-9.933,-7.85],[-4.607,-2.956],[2.21,9.928]])
  q.box((a+b)/2,1.396,-.236,b-a,2.859,.421,soot,M.STUCCO)
 door(q.sub(-6.214,.014),l,'599',3.261,4.056,2.691)
 q.box(-6.191,2.997,.153,.193,.204,.244,0x1f2425,M.METAL)
 q.box(.052,2.799,.126,17.918,.181,d,clad,M.METAL)
 if(!l)return
 q.front(-3.63,1.491,.035,.497,.318,light,M.METAL)
 sign(q,-3.63,1.491,.043,.409,.116,'PRIVATE',0x625344,'Narrow',678)
 q.box(-3.868,.959,.081,.157,.284,.185,sash,M.METAL)
 q.box(-3.857,1.037,.182,.078,.028,.022,0xb8e4bc,M.GLOW)
}
function longWall(q,l){
 // The western band turns into an unbroken ribbon of transoms.
 // The outer lip projects in front of the mullions above and below.
 const rim=0x575b5b
 q.box(0,4.832,-.281,36.627,4.535,.492,soot,M.STUCCO,15)
 q.box(0,3.073,.099,36.197,1.064,.347,rim,M.STUCCO,15)
 q.box(0,5.674,.074,36.284,.287,.414,rim,M.STUCCO)
 q.box(0,6.279,-.024,36.389,.954,.263,0x565b5c,M.STUCCO,15)
 for(let [i,x]of [-12.021,-4.007,4.007,12.021].entries()){
  pane(q,l,x,4.562,.047,7.915,2.016,sash,0x405664,3,8,false,.052)
  if(!l)continue
  for(let j of [-1,1])q.box(x+2.877*j,4.591,.129,.144,1.964,.053,sash,M.METAL,15)
 }
 for(let x of [-17.131,17.131])q.box(x,4.674,.057,2.213,2.196,.327,rim,M.STUCCO,15)
 q.box(0,2.525,.048,36.497,.128,.283,0x20262a,M.METAL)
 if(!l)return
 for(let [y,h]of [[6.902,.049],[6.251,.034],[5.768,.061]])
  q.front(0,y,y<6?.286:.113,36.291,h,0x343536,M.MATTE)
 for(let x of [-17.129,17.129])for(let y of [4.926,4.543,3.936])q.front(x,y,.224,2.174,.037,0x333b38,M.MATTE)
 for(let x of [-16.041,-8.018,0,8.018,16.041])q.box(x,4.452,.11,.138,2.097,.102,sash,M.METAL,15)
}
function canopy(f,l,g){
 // An independent canopy projects almost a building bay beyond the
 // court. The gap in the middle is the way through to the glass doors.
 const q=f.sub(-288.839,-182.48,pi)
 for(let x of [-1.361,1.294])for(let i=0;i<5;i++){
  if(g)g.rect(q,x,-3.159*i,.253,.239,.034)
  else{
   q.box(x,1.591,-3.159*i,.239,2.931,.227,sash,M.STUCCO,15)
   if(l)q.box(x,2.919,-3.159*i,.314,.157,.341,light,M.STUCCO)
  }
 }
 if(g)return
 q.box(0,3.151,-6.362,3.008,.316,13.838,sash,M.STUCCO,31)
 for(let i=0;i<8;i++){
  q.box(0,3.374,-1.589*i,2.958,.219,.182,0xbdbbb3,M.PLANK,31)
  if(i%2&&l)q.box(0,2.981,-1.589*i,1.326,.048,.182,0xffebc4,M.GLOW,47)
 }
 q.box(.018,3.247,.551,3.021,.579,.146,sash,M.STUCCO)
 sign(q,.015,3.218,.638,.65,.219,'577',0x403e35,'Sans',653,13)
 q.box(.033,4.689,-10.704,3.381,3.184,4.59,char,M.STUCCO,15)
 q.box(.035,6.276,-10.726,3.53,.137,4.835,sash,M.METAL)
 pane(q,l,.052,4.742,-8.342,2.943,2.57,sash,0x48525b,3,3,true,.052)
 door(q.sub(0,-12.674),l,null,2.944,3.849,2.715)
}
function court(f,l){
 const q=f.sub(-281.187,-173.319,pi+.005)
 q.box(0,3.142,-.216,11.569,.546,.463,clad,M.STUCCO)
 q.box(.018,6.086,-.213,11.598,.601,.454,clad,M.STUCCO)
 for(let i of [-1,1])q.box(5.679*i,4.516,-.11,.215,2.733,.358,slate,M.STUCCO)
 sashWall(q.sub(.005,0),11.171,l,3.364,5.812,9,4,4.151)
 q.box(.889,.291,-.323,9.885,.29,.714,char,M.STUCCO,31)
 sashWall(q.sub(1.61,-.724),8.284,l,.39,2.672,7,4,4.628)
 q.box(-2.845,1.543,-.776,.501,2.673,.387,soot,M.STUCCO,15)
 q.box(5.677,1.477,-.765,.22,2.771,.327,slate,M.STUCCO,15)
 q.box(0,2.797,-2.664,11.522,.181,5.618,gray,M.STUCCO,32)
 q.box(-4.127,1.569,-3.539,3.421,2.938,.422,clad,M.STUCCO,15)
 service(q,l,-4.276,-3.301,0x78736c)
 const side=f.sub(-290.328,-181.665,-pi/2+.005)
 side.box(0,1.421,.01,17.166,2.715,.29,0x414545,M.STUCCO)
 for(let x of [-5.598,-1.547,2.514,6.346])pane(side,l,x,1.499,.144,3.705,2.287,clad,0x465459,1,2,true)
 side.box(-1.117,3.233,.051,15.28,.69,.406,clad,M.STUCCO,15)
 for(let x of [-5.11,2.871])pane(side,l,x,4.594,.091,7.71,2.015,sash,0x384849,3,6,false,.045)
 side.box(-.966,5.731,.231,15.978,.271,.539,clad,M.METAL)
}
function roof(f,l){
 f.box(-300.302,7.027,-171.977,19.993,.132,36.927,0x888681,M.ROOF,31)
 f.box(-300.296,6.868,-172.062,19.919,.375,36.742,soot,M.STUCCO,15)
 f.box(-290.533,4.906,-171.98,.461,4.341,36.83,slate,M.STUCCO,15)
 f.box(-279.111,6.303,-154.924,14.987,.151,18.021,0x998d7d,M.ROOF,31)
 f.box(-281.17,6.257,-168.485,11.532,.121,9.879,0xa9a095,M.ROOF,31)
 f.box(-289.889,6.797,-155.248,5.634,.174,24.959,0x9a9992,M.ROOF,31)
 f.box(-286.567,6.53,-158.053,2.087,.449,19.514,0x89867e,M.STUCCO,15)
 units(f,l,7.113,[[-306.337,-182.537,2.464,2.071,1.134],[-296.694,-180.003,2.637,2.419,1.311],
  [-299.125,-158.978,1.94,1.63,1.25],[-302.155,-166.13,1.762,1.993,1.06]])
 units(f,l,6.39,[[-284.001,-165.291,3.126,2.292,1.935],[-277.152,-157.827,2.974,4.497,.805],
  [-277.301,-149.926,1.357,1.369,1.03]])
}
function wings(f,l){
 const p=f.sub(-281.447,-163.989,.004)
 p.box(.012,3.107,9.144,19.335,6.243,18.135,soot,M.STUCCO,13)
 p.box(4.477,3.152,-4.527,.403,6.177,9.706,char,M.STUCCO)
 p.box(1.627,3.216,-2.11,5.88,6.097,4.113,slate,M.STUCCO,12)
 p.box(7.483,3.21,.137,4.128,5.984,.279,char,M.STUCCO,15)
 const east=p.sub(9.769,9.203,-pi/2)
 for(let [i,x]of [-7.055,-2.345,2.357,7.105].entries()){
  pane(east,l,x,4.707,.018,3.96,1.898,sash,0x506167,3,4,i%2===1)
  pane(east,l,x,1.57,.023,3.89,1.921,clad,0x384951,2,2)
 }
 const back=p.sub(0,18.279)
 for(let x of [-3.417,1.441,6.437]){
  pane(back,l,x,4.582,.017,4.751,2.048,sash,0x506268,3,4,false)
  pane(back,l,x,1.622,.024,4.612,2.047,soot,0x496061,3,3,true)
 }
 f.box(-290.166,3.444,-154.264,5.311,6.702,23.008,soot,M.STUCCO,13)
 service(f.sub(-290.179,-142.725),l,-.288,0,0x645b53)
 const bay=f.sub(-292.857,-148.231,pi/2)
 pane(bay,l,0,4.161,.042,10.107,2.341,sash,0x43505a,4,10,false,.045)
 pane(bay,l,-2.079,1.484,.046,5.862,2.532,sash,0x7d8583,1,5,true,.076)
 pane(bay,l,3.007,1.547,.049,3.985,2.754,sash,0x33424c,4,4,false,.069)
 bay.box(-.019,2.945,.061,10.338,.238,.209,clad,M.STUCCO)
 if(l)bay.box(.041,5.423,.066,10.418,.248,.323,slate,M.METAL)
 const y=f.sub(-301.5,-153.64,.031)
 y.box(0,3.217,-.109,17.861,6.584,.201,soot,M.STUCCO,15)
 for(let i=-2;i<=2;i++)pane(y,l,3.339*i,4.687,.049,2.861,2.087,sash,0x545f61,3,2,true)
}
export function factory(f,l,g){
 canopy(f,l,g)
 if(g)return solids(g,f,[
  [-297.23,-290.28,-190.393,-170.851],[-290.405,-286.92,-169.849,-146.088],
  [-286.966,-278.58,-172.786,-164.133],[-278.62,-275.357,-170.162,-164.008],
  [-287.569,-271.725,-163.917,-146.026],[-292.964,-287.478,-153.783,-142.778],
  [-310.166,-302.648,-190.349,-184.513]])
 high(f.sub(-300.255,-190.401,pi+.004),l)
 longWall(f.sub(-310.19,-172.076,pi/2+.004),l)
 court(f,l)
 roof(f,l)
 wings(f,l)
}
