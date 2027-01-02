// @ts-check
import {verge} from './calCollegeVerge.js'
// 299, 301 and 303 College, from the alley to the street. Cars face
// the long open drive along the east side of the through building.
/** @import {Frame,Batch} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {pi,M,rng} from './palette.js'
import {ash,apron,site,solids,wall} from './calAshPlan.js'
import {motorCourt} from './calCambridgePublic.js'
import {paint} from './motors.js'
import {tracks} from './calCollegeShutters.js'
import {greenEntry,entryBounds,entryFloor,porchLamp,cream} from './calCollege303.js'
import {flatStair,flatWalk,flatBounds} from './calCollege301Stair.js'
import {threeHips} from './calCollegeHips.js'
import {number,spout} from './calCollegeTimber.js'
import {service} from './calAshMasonry.js'
import {cycle} from './props.js'
import {bush,pots} from './garden.js'
import {span} from './willowApproachCraft.js'

const wallColor=0xe2d9c7,inside=0xc0b198,iron=0x716f63,mahogany=0x88613f
const drive=.169,first=-8.58,last=-24.63,tail=-31.875,side=5.79,lip=-2.827,shed=2.92
const bays=[-13.995,-19.224]
/** @template {Batch|null} B @param {Frame<B>} f */
const frame=f=>f.sub(190.98,-177.902,pi)
const p=apron(),q=frame(ash(null))
entryFloor(p,q)
flatWalk(p,q)
p.put(q,[-8.683,4.906,-5.087,4.906,-5.864,3.993,-5.764,3.684,-5.764,-8.297,
 3.09,-8.297,3.09,-24.711,-5.652,-24.711,-5.652,-32.681,-8.694,-32.681],drive,0xb5ad9e,M.AGGREGATE)
p.put(q,[-5.801,-31.839,6.858,-31.839,6.844,-36.173,-5.703,-36.173],.158,0xbba88d,M.CONCRETE)
p.put(q,[6.844,-29.327,5.748,-29.327,5.748,-33.95,6.896,-33.95],.152,0xc3b292,M.GRAVEL)
p.put(q,[-3.94,-24.595,-2.864,-24.595,-2.864,-24.127,-3.94,-24.127],.343,0xb6a994,M.CONCRETE)
const cars=motorCourt([],drive,[
 [190.913,-165.38,-.007,3,paint[11],drive+.002],
 [190.823,-162.552,.006,6,paint[12],drive+.002],
 [190.917,-157.233,.011,0,paint[6],drive+.002]
])
// Three pairs of openings with the recessed cabinet doors behind them.
/** @param {Frame} q @param {Detail} l */
function carport(q,l){
 const back=q.sub(shed,0,pi/2)
 for(const z of bays){
  q.box(lip+.164,1.411,z,.132,2.582,.139,cream,M.PLANK,15)
  q.box(lip+.164,.259,z,.19,.217,.201,iron,M.METAL,31)
  q.box(.226,2.708,z,5.606,.212,.126,inside,M.PLANK,47)
 }
 q.box(lip+.204,2.616,(first+last)/2,.224,.311,first-last,0xd6c9b3,M.PLANK,44)
 q.box((lip+shed)/2,4.17,(first+last)/2,shed-lip,2.789,first-last,wallColor,M.STUCCO,40)
 q.box((shed+side)/2,2.786,(first+last)/2,side-shed,5.557,first-last,inside,M.STUCCO,8)
 const outside=q.sub(lip,0,pi/2)
 for(const [z,w,h,y]of [[-10.926,2.069,1.02,4.548],[-14.992,1.656,1.067,4.504],
  [-17.91,.893,.96,4.602],[-21.833,2.062,1.064,4.493]]){
  tracks(outside,l,z,y,w,h,2,cream,z< -18?.33:.147)
 }
 q.box(lip+.123,1.417,first-.202,.251,2.733,.381,wallColor,M.STUCCO,14)
 q.box(lip+.16,1.426,last+.158,.302,2.771,.316,wallColor,M.STUCCO,13)
 q.box(lip+.151,2.559,first-.933,.323,.432,1.117,wallColor,M.STUCCO,44)
 // Laundry jamb on the near end. The little service door in the return
 // belongs to the rear residence.
 service(q.sub(0,first,pi),l,1.507,.015,0x786c58,.909)
 const rear=q.sub(0,last)
 service(rear.sub(-3.444,0,0,.211),l,0,.022,cream,.932,2.079)
 number(rear,l,-4.193,2.112,.014,'299')
 porchLamp(rear,l,-4.159,2.466)
 if(!l)return
 for(let i=0;i<3;i++){
  const x=-11.351-i*5.237
  back.box(x,1.922,.192,5.119,1.11,.426,0xa1947b,M.PLANK,45)
  for(let j=0;j<6;j++){
   const u=x+(j-2.5)*.851
   back.box(u,1.938,.432,.838,1.056,.058,0xb8ab96,M.PLANK,29)
   back.box(u-.334,1.515,.478,.051,.063,.057,iron,M.METAL)
   if(j%2===1)back.box(u-.416,.731,.052,.061,1.291,.13,0x958773,M.PLANK,29)
  }
  q.box(.763,2.744,x,1.236,.077,.184,0x7f7768,M.METAL,47)
  q.box(.768,2.704,x,1.129,.039,.145,0xf3e9c8,M.GLASS,47)
 }
 for(let i=0;i<5;i++)q.flat(-2.421,drive+.005,-9.3-3.601*i,11.754,.017,0x897d68,M.MATTE)
 q.flat(-5.064,drive+.004,-16.794,.022,16.114,0x71685e,M.MATTE)
 cycle(q.sub(2.412,-9.961,-pi*.481,drive+.004),l,0x384440)
}
/** @param {Frame} q @param {Detail} l */
function outer(q,l){
 // The projecting front and rear blocks form the walls closing the bays.
 q.box(0,2.788,first/2,side*2,5.552,-first,wallColor,M.STUCCO,10)
 q.box(side-.017,2.788,tail/2,.034,5.551,-tail,wallColor,M.STUCCO,4)
 q.box(0,2.788,(last+tail)/2,side*2,5.552,last-tail,wallColor,M.STUCCO,11)
 const west=q.sub(side,0,-pi/2),east=q.sub(-side,0,pi/2),patio=q.sub(0,tail,pi)
 for(const x of [3.036,5.365])tracks(west,l,x,4.723,1.169,.81,2,cream,.203)
 for(const [x,w,h,y]of [[11.528,.618,.769,4.782],[16.382,2.726,1.212,4.45],[21.114,.917,.679,4.745],
  [23.13,1.616,1.186,4.395],[26.434,1.354,.911,1.819],[30.237,.927,.964,2.081],[27.899,1.216,1.239,4.399]]){
  tracks(west,l,x,y,w,h,2,cream,.347)
 }
 tracks(east,l,-6.295,1.927,1.199,1.045,2,cream,.673)
 tracks(east,l,-28.874,1.898,1.144,1.012,2,cream,.416)
 for(const [x,y,w,h]of [[-3.97,1.826,1.693,1.297],[-2.223,1.826,1.567,1.297],
  [-.309,2.133,.653,.596],[3.09,1.252,2.376,2.145],[-3.01,4.388,1.752,1.184],
  [.153,4.718,.768,.686],[3.321,4.422,1.97,1.203]])tracks(patio,l,x,y,w,h,2,cream,.274)
 if(!l)return
 for(const z of [-1.064,-3.981,-7.822,-25.608,-27.313,-31.211])east.front(z,.408,.013,.358,.121,0x514a3e,M.BLINDS)
 for(const z of [-.284,-8.252,-24.923,-31.643])spout(east,l,z,0,5.479,cream,.426)
 spout(west,l,2.182,.009,5.452,cream,.466)
 spout(west,l,30.983,.006,5.452,cream)
 for(const z of [2.722,-.069,-3.706,-7.267,-25.222,-28.527,-31.428])q.flat(-7.235,.174,z,2.823,.015,0x948a77,M.MATTE)
}
/** @type {Array<[number,number,number,number]>} */
const fences=[[-8.646,-3.446,-8.66,-32.643],[-8.62,-32.64,-5.758,-32.64],
 [-5.742,-31.792,-5.742,-36.318],[-5.675,-36.338,6.981,-36.331],[7.003,-36.313,7.003,-29.317],
 [6.995,-29.265,5.827,-29.265]]
/** @param {Frame} q @param {Detail} l */
function patio(q,l){
 const r=rng(2998)
 for(const row of fences){
  const f=span(q,...row)
  f.box(0,1.068,0,f.len,1.854,.068,mahogany,M.VERTICAL_SIDING,15)
  f.box(0,2.006+(Math.abs(row[0]-row[2])<.127?.005:0),.013,f.len+.027,.083,.174,0xb58251,M.PLANK,31)
  if(!l)continue
  const n=Math.ceil(f.len/2.174)
  for(let i=0;i<n;i++)f.box((i/n-.5)*f.len+.072,1.084,.047,.104,1.836,.117,0x735138,M.PLANK,31)
 }
 if(!l)return
 const row=q.sub(-6.94,-31.659,.049)
 row.box(0,.692,0,.683,.898,.68,0x4d574e,M.METAL,31)
 row.box(0,1.145,.016,.736,.115,.741,0x37453c,M.PLANK)
 for(const u of [-.286,.282])row.box(u,.252,.256,.125,.181,.148,0x39332a,M.MATTE)
 for(const t of [-4.1,-1.68,.33,3.701,4.812])bush(q,t,.158,-35.756,.66,r.b(.769,1.617),r.pick([0x4c622f,0x706935]),r,l)
 pots(q,.713,-32.744,r,l,.913,0xee965a,.164)
}
/** @param {Frame} f @param {Detail} l */
function draw(f,l){
 verge(f,l,301)
 const q=frame(f)
 outer(q,l)
 threeHips(q,l)
 greenEntry(q,l)
 flatStair(q,l)
 carport(q,l)
 patio(q,l)
}
/** @param {Placement} f @param {Obstacles} g */
function walls(f,g){
 const q=frame(f)
 solids(g,q,[[-side,-1.022,0,first],[1.022,side,0,first],[-1.046,1.046,-.693,first],
  [shed,side,first,last],[-side,side,last,tail],[lip,lip+.345,first,first-.391],
  [lip,lip+.31,last,last+.315],[2.056,2.735,-9.158,-10.811],[-7.312,-6.581,-31.892,-31.316]])
 for(const z of bays)g.rect(q,lip+.164,z,.153,.137,.032)
 for(const row of fences)wall(g,q,...row,.078)
 entryBounds(q,g)
 flatBounds(q,g)
 cars.occupy(g)
}
export const collegeTriplex={...site(44718,draw,walls,p),extra:cars.park}
