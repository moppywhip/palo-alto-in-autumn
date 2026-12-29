import {collection} from './proArchive.js'
import {pi,TAU,M,tint} from './palette.js'
import {arcade} from './ramona.js'
import {glass} from './display.js'
import {pro} from './proPlan.js'
import {furnishings} from './proTables.js'
import {island,screen,brass,walnut,butcher,ink,silver,fir,lightFir,maple} from './proBar.js'

const tavern=0x577c73,nut=0x584639,red=0x6a3024,honey=0xd6ac79,white=0xf5ede0
function sconce(q,l){
 q.box(0,2.619,.051,.111,.673,.083,0x85847d,M.METAL)
 q.pipe([0,2.879,.078],[0,2.87,.398],.022,brass,M.CHROME)
 q.pole(0,.399,2.197,.682,.018,silver,M.CHROME)
 q.pole(0,.399,2.268,.076,.096,brass,M.METAL,.052,10)
 q.ball(0,2.124,.402,.166,0xffe5bb,M.GLOW,.154,.164,l===2?12:6)
 if(!l)return
 q.pole(0,.402,2.12,.021,.175,brass,M.METAL,.172,10)
 q.pole(0,.402,1.951,.029,.04,brass,M.METAL,.063,8)
}
function perimeter(q,l,w,plus){
 q.box(0,2.832,-.107,w,5.744,.211,0x645e59,M.STUCCO)
 q.box(0,1.355,.031,w,2.708,.069,tavern,M.EGGSHELL)
 q.box(0,.121,.087,w,.212,.061,walnut,M.PLANK)
 q.box(0,2.977,.051,w,.583,.066,0xb4885c,M.PLANK)
 const n=plus?9:10
 for(let h of [1.102,2.721,3.206])q.box(0,h,.104,w,.044,.063,maple,M.PLANK)
 for(let j=0;j<=n;j++){
  const t=q.sub((w-.044)*(j/n-.5),.101)
  t.box(0,1.657,0,.051,3.125,.042,maple,M.PLANK)
  if(w>6&&(j%2===1||plus&&j===0))sconce(t,l)
 }
}
function ceilingFan(q,l,h){
 q.pole(0,0,h,5.62-h,.02,ink,M.METAL)
 q.pole(0,0,h-.067,.174,.11,ink,M.METAL,.143,10)
 if(!l)return
 for(let j=0;j<3;j++){
  let t=q.sub(0,0,j*TAU/3),k=t.b.vi
  t.box(.468,h,0,.819,.031,.131,honey,M.PLANK)
  t.box(.167,h+.011,0,.183,.024,.077,ink,M.METAL)
  for(let i=k;i<t.b.vi;i++){
   t.b.v[5*i+3]=8192+t.x;t.b.v[5*i+4]=8192+t.z
  }
 }
}
function loft(f,l){
 f.box(2.612,5.707,-7.749,15.814,.21,15.087,0x3b2a24,M.PLANK)
 // Track heads, HVAC trunk and fire pipes follow the high east-west bay.
 for(let u of [-4.471,4.997,9.696]){
  let t=f.sub(u,0)
  t.pipe([0,4.958,-1.256],[0,4.958,-15.081],.273,0x61625e,M.METAL,.273,15)
  if(l){
   for(let j=0;j<15;j++){
    let z=-1.354-.946*j
    t.pipe([0,4.958,z],[0,4.958,z+.044],.281,0x888780,M.METAL,.281,12)
    if(j%3===1)t.box(0,5.191,z,.407,.685,.047,ink,M.METAL)
    if(j%3===2)for(let s of [-1,1])t.box(s*.248,4.976,z,.063,.195,.417,0x292927,M.METAL)
   }
   t.pipe([.329,5.411,-.424],[.329,5.411,-15.108],.042,0x713426,M.METAL)
  }
 }
 for(let [i,d] of [3.951,8.673,13.141].entries()){
  ceilingFan(f.sub(-2.037,-d),l,4.706)
  ceilingFan(f.sub(7.847,-d),l,4.594)
 }
 if(l)for(let u of [-3.466,.194,3.653,6.208,8.743]){
  let q=f.sub(u,-.928)
  q.box(0,5.41,-7.408,.071,.079,13.181,ink,M.METAL)
  for(let j=0;j<8;j++){
   let z=-1.216-1.791*j,s=j%2===0?1:-1
   q.pole(0,z,5.271,.182,.02,ink,M.METAL)
   q.pipe([0,5.287,z],[s*.078,5.112,z],.073,ink,M.METAL,.092,8)
   q.pipe([s*.079,5.11,z],[s*.081,5.106,z],.071,0xffecb5,M.GLOW,.069,9)
  }
 }
}
function service(f,l){
 const rear=f.sub(0,-14.942)
 rear.box(2.583,2.813,0,15.426,5.733,.245,0x483f36,M.STUCCO)
 const left=f.sub(-2.953,-14.336)
 perimeter(left,l,4.138,false)
 screen(left.sub(.697,.76),l,4.347,3.408,1)
 const kt=f.sub(3.142,-14.525)
 // Open kitchen at the right of the service arch.
 kt.box(0,1.92,0,4.977,3.89,.231,0x695853,M.METAL)
 kt.box(0,3.108,.331,5.061,.96,.949,tavern,M.EGGSHELL)
 kt.box(0,2.619,.842,5.058,.09,.169,maple,M.PLANK)
 kt.box(0,.578,.563,5.107,1.167,.919,fir,M.EGGSHELL)
 kt.box(0,1.141,.751,5.127,.087,.716,0xa99a82,M.METAL)
 kt.box(0,2.496,.491,4.791,.031,.069,0xffefcc,M.GLOW)
 kt.box(0,1.854,.412,4.779,.074,.579,silver,M.CHROME)
 kt.box(.344,2.008,.155,3.949,1.001,.039,0x454748,M.METAL)
 if(l){
  for(let x of [-2.47,-1.12,.26,1.434,2.462])kt.box(x,1.824,.574,.037,1.489,.038,silver,M.CHROME)
  for(let j=0;j<10;j++){
   let x=(j-4.5)*.466
   kt.box(x,.687,1.045,.407,.752,.038,tint(fir,1.068),M.EGGSHELL)
   if(j<3){
    kt.box(x,1.919,.687,.433,.346,.056,ink,M.METAL)
    kt.box(x,1.923,.723,.386,.309,.03,0x51626c,M.METAL)
   }
   for(let i=0;i<(j%3)+3;i++)kt.pole(x,.466,1.894+i*.052,.059,.094,white,M.MATTE,.171,8)
   kt.pole(x,.823,1.189,.106,.119,silver,M.METAL,.119,9)
   kt.pole(x,.823,1.283,.018,.132,silver,M.CHROME,.115,9)
  }
 }
 const arch=f.sub(-.138,-13.816)
 arcade(arch,1.505,0,1.811,.622,3.346,.711,l,0x886644,true)
 for(let s of [-1,1])arch.box(s*.851,.904,-.25,.222,1.883,.613,nut,M.PLANK)
 arch.ring(0,1.811,.022,.786,.666,.073,maple,M.PLANK,19)
 arch.box(-1.728,1.621,-.244,1.934,3.306,.438,0x997253,M.PLANK)
 arch.box(-1.682,.749,.142,1.892,1.583,.415,tavern,M.EGGSHELL)
 arch.box(-1.681,1.409,.271,1.926,.095,.467,butcher,M.PLANK)
 f.box(.468,1.421,-15.044,1.876,2.831,.06,0x2f2c29,M.MATTE)
 const tv=f.sub(8.023,-13.729)
 tv.box(0,1.714,0,4.649,3.512,.372,fir,M.EGGSHELL)
 tv.box(0,.613,.307,4.379,1.207,.334,walnut,M.PLANK)
 screen(tv.sub(0,.256),l,2.254,3.087,0)
 tv.box(0,1.24,.381,4.591,.079,.489,maple,M.PLANK)
}
function entrance(f,l){
 // Half-height rippled glass encloses the reception stand at the end
 // of the central benches. Deep drawers face the entrance.
 const q=f.sub(-1.425,-4.146)
 q.box(0,.486,0,1.532,.939,.681,fir,M.EGGSHELL)
 q.box(0,.952,0,1.554,.054,.712,butcher,M.PLANK)
 q.box(0,1.158,-.318,1.59,.454,.076,fir,M.EGGSHELL)
 for(let [v,w] of [[q.sub(0,-.316),1.597],[q.sub(.737,-1.159,-pi/2),1.78]]){
  v.box(0,.779,0,w,1.171,.115,fir,M.EGGSHELL)
  v.box(0,1.332,0,w,.076,.152,red,M.PLANK)
  glass(v,0,w,1.357,1.754,.028,.623)
  v.box(0,1.761,0,w,.062,.158,red,M.PLANK)
  for(let x of [-.484,0,.484])v.box(w*x,1.535,0,.045,.422,.095,red,M.PLANK)
  if(l===2)for(let j=0;j<13;j++)v.box(0,1.354+.031*j,-.009,w,.005,.013,0xbaad92,M.METAL)
 }
 if(!l)return
 for(let j of [-1,1]){
  q.box(.373*j,.533,.357,.691,.701,.041,lightFir,M.EGGSHELL)
  q.box(.373*j,.736,.382,.681,.248,.038,tavern,M.EGGSHELL)
  q.box(.373*j,.75,.431,.319,.019,.032,brass,M.CHROME)
  q.ball(j*.068,.48,.422,.022,brass,M.CHROME)
 }
 q.box(-.606,1.015,.184,.141,.068,.151,ink,M.METAL)
 q.box(-.612,1.181,.19,.257,.203,.035,ink,M.METAL)
 q.front(-.612,1.181,.211,.233,.181,0x416369,M.METAL)
 q.box(.157,1.104,-.121,.951,.317,.063,walnut,M.PLANK)
}
export function diningRoom(f,l){
 f.flat(2.612,.004,-pro.depth*.5,15.793,pro.depth,0xc99862,M.STRIP_OAK)
 const a=f.sub(-5.074,-7.541,-pi/2),b=f.sub(10.326,-7.321,pi/2)
 perimeter(a,l,14.928,false)
 perimeter(b,l,14.481,true)
 f.box(3.684,3.103,-1.295,3.156,.139,.209,lightFir,M.EGGSHELL)
 f.box(-2.547,3.121,-1.347,4.781,.167,.185,lightFir,M.EGGSHELL)
 f.box(5.346,2.512,-.968,.313,5.026,1.858,fir,M.EGGSHELL)
 f.box(5.377,4.812,-6.381,.328,1.601,12.764,fir,M.EGGSHELL)
 f.box(9.571,.552,-1.351,1.327,1.108,1.211,walnut,M.PLANK)
 loft(f,l)
 service(f,l)
 if(l){
  screen(f.sub(-4.794,-1.653,-pi/2),l,2.531,1.431,2)
  screen(f.sub(4.97,-1.613,pi/2),l,2.534,1.433,2)
 }
 island(f,l)
 furnishings(f,l)
 entrance(f,l)
 collection(f,l)
}
