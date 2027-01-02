// @ts-check
// Lot 1 connects the short walk past 240 Cambridge with Park Boulevard.
// An open aisle runs between the two pairs of right-angle rows.
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
/** @import {SeatRegistry} from '../types/seating.js' */
import {M,pi,rng} from './palette.js'
import {ash,apron,wall} from './calAshPlan.js'
import {motorCourt,lotBoard} from './calCambridgePublic.js'
import {seatBoards} from './calParkSeats.js'
import {seatRow} from './benches.js'
import {warningDiamond} from './calParkCurb.js'
import {aggregateBin} from './calYaleEastDetail.js'
import {sign} from './atlas.js'
import {tuft,bush} from './garden.js'

const f=ash(null),road=.146,soil=.174,seat=.189,iron=0x464642
const kerb=0xb1aa99,white=0xe5dfd1,tan=0xa68b6a
const board=[280.286,-110.448],trash=[288.815,-107.603],post=[288.168,-107.365]
const chair=/** @type {const} */([304.547,-110.873,.015])
const shrubs=[[296.213,-113.994],[307.556,-114.571],[312.037,-115.159],[315.71,-117.766],
 [276.218,-127.913],[283.246,-138.38],[281.792,-138.639],[287.946,-138.168]]
export const lotPaving=apron()
const {put,slab}=lotPaving
// The diagonal landing at Park flares past the walk. The asphalt
// and the gravel both finish behind the long side of the fan.
put(f,[272.262,-109.442,314.904,-109.672,316.046,-110.882,316.381,-122.995,317.219,-125.722,
 317.67,-130.95,315.431,-132.64,314.729,-137.699,277.237,-138.053,
 274.524,-141.203,260.219,-141.434,260.215,-128.125,272.252,-128.108],
 road,0x6c6b66,M.ROAD)
// Sidewalk continues around the corner of the shop before the parking bays.
put(f,[272.239,-108.727,281.074,-108.763,281.097,-111.466,273.527,-111.493,
 273.521,-126.201,272.247,-127.226],.156,0xbeb29d,M.CONCRETE)
put(f,[277.737,-109.504,280.715,-109.493,281.074,-109.887,281.06,-110.626,
 280.612,-111.428,277.369,-111.447,277.372,-110.173],.169,0x907758,M.SOIL)
// The unpaved triangular corner and the short walk to the public bench.
put(f,[288.008,-109.456,314.619,-109.327,315.507,-110.273,315.268,-116.336,294.157,-116.548,
 294.064,-111.58,288.512,-111.499,287.787,-110.964],
 soil,tan,M.GRAVEL)
slab(302.941,306.153,-109.395,-111.386,0xb9afa0,M.CONCRETE,seat)
put(f,[294.08,-116.472,293.796,-116.75,293.763,-122.711,293.031,-125.052,
 290.318,-125.02,289.019,-124.472,289.017,-122.378,292.948,-122.346,
 292.957,-116.901,293.274,-116.555],.188,0x90704a,M.SOIL)
put(f,[313.196,-117.104,312.852,-117.675,312.862,-122.42,313.335,-123.116,
 315.739,-123.102,317.219,-123.828,316.161,-115.33,313.28,-115.519],.191,tan,M.GRAVEL)
put(f,[313.43,-131.119,315.449,-131.165,317.627,-132.368,317.437,-138.435,
 312.75,-138.463,312.776,-132.058],.193,0xa18a67,M.SOIL)
put(f,[277.011,-136.552,312.822,-136.405,312.648,-137.637,288.619,-137.795,
 288.172,-140.641,286.467,-141.736,281.213,-140.974,280.117,-138.74,277.099,-138.049],
 .202,0x715437,M.SOIL)
put(f,[293.658,-128.074,295.189,-129.612,294.941,-136.472,293.744,-136.456],
 .199,0x896847,M.SOIL)
put(f,[273.172,-126.148,277.5,-126.144,278.441,-127.084,278.414,-128.316,
 277.158,-129.128,273.287,-129.167],.18,0x886d51,M.SOIL)
const drive=motorCourt([
 {x:276.517,z:-112.993,dx:0,dz:-2.879,a:pi,length:5.702,stop:false,park:[[3,17],0,[6,6],0,[1,0]]},
 {x:290.384,z:-112.956,dx:0,dz:-2.715,a:0,length:5.228,stop:false,park:[0,[3,8],0,[0,14]]},
 {x:295.638,z:-119.546,dx:2.63,dz:.014,a:pi/2,length:5.375,stop:false,park:[0,[11,0],0,0,[6,9],0,[3,12]]},
 {x:296.169,z:-133.362,dx:2.524,dz:.011,a:-pi/2,length:5.473,stop:false,park:[0,0,[2,1],0,[1,5],0,[0,8]]},
 {x:285.711,z:-133.582,dx:2.697,dz:.01,a:-pi/2,length:5.461,stop:false,park:[[2,1],0,0]}
],road,[[264.921,-131.143,.036,0,0xb0b2b1,road+.002]])
export const parkingOne=drive.park

/** @param {Frame} p @param {Detail} l */
function parkEnd(p,l){
 const green=0x436d57,steel=0x999997
 const pole=p.sub(315.779,-122.08,1.636)
 pole.pole(0,0,.107,3.195,.027,steel,M.METAL,.027,8)
 // A single name blade reads from both the aisle and the road.
 const blade=pole.sub(0,.054)
 blade.box(0,3.113,0,1.11,.242,.035,white,M.METAL)
 for(const side of [0,pi]){
  const q=blade.sub(0,0,side)
  q.front(0,3.113,.021,1.079,.213,0x334d70,M.MATTE)
  if(l){
   sign(q,-.146,3.118,.027,.594,.17,'Park',white,'Sans',610,1)
   sign(q,.337,3.145,.027,.231,.075,'BLVD',white)
   sign(q,.339,3.057,.029,.222,.061,'2200',white)
  }
 }
 const face=pole.sub(0,.006,pi)
 face.box(0,2.591,.091,.313,.58,.024,white,M.METAL)
 if(l){
  sign(face,0,2.746,.114,.254,.118,'2 HR',green)
  sign(face,0,2.608,.114,.263,.072,'PARKING',green)
  face.front(0,2.45,.111,.207,.018,green)
 }
 // The yellow diamond is just beyond the driveway on Park.
 warningDiamond(p.sub(318.898,-133.448,pi-.142),l,false)
 const notice=p.sub(313.873,-131.762,.494)
 notice.pole(0,0,.164,1.268,.031,steel,M.METAL,.031,7)
 notice.box(0,1.257,.04,.38,.509,.026,white,M.METAL)
 if(l){
  sign(notice,0,1.427,.062,.328,.074,'LOT 1',0x934334)
  sign(notice,0,1.317,.063,.26,.07,'2 HOUR',0x4f5253)
  sign(notice,0,1.253,.063,.31,.056,'PARKING',0x4f5253)
  notice.front(0,1.197,.061,.295,.017,0x934334)
 }
 // Red paint and drain either side of the corner ramps.
 p.box(311.59,.104,-106.854,3.524,.076,.13,0xb14433,M.CONCRETE,31)
 const g=p.sub(313.68,-106.662,-.121)
 g.flat(0,.032,0,.791,.311,0x403d39,M.METAL)
 for(let i=-5;i<=5;i++)g.flat(i*.069,.035,0,.029,.293,0x675f54,M.METAL)
}
/** @param {Frame} p @param {Detail} l */
function walk(p,l){
 // Two white strokes across Cambridge. Keep clear of the sloped toes.
 for(let x of [273.493,276.139])p.flat(x,.025,-100.803,.249,12.104,white,M.WHITELINE)
 for(let x of [261.433,268.728,280.447,301.891])p.flat(x,.144,-108.392,.018,1.812,0x837a6e,M.MATTE)
 // A wide soil rectangle under the fork next to the crossing.
 p.flat(277.988,.146,-107.687,2.292,1.158,0x937653,M.SOIL)
 for(let x of [276.842,279.13])p.flat(x,.149,-107.687,.049,1.225,kerb,M.CONCRETE)
 const q=p.sub(...chair,seat)
 seatBoards(q,2.281,l,0x936643,iron)
 // This seat has a continuous low timber rail behind its straight back.
 q.box(0,.658,-.323,2.137,.094,.052,0x714327,M.PLANK,15)
 aggregateBin(p,l,null,trash[0],trash[1])
 lotBoard(p.sub(board[0],board[1],-.082),l,'1')
 const a=p.sub(post[0],post[1],-1.378)
 a.pole(0,0,.136,3.77,.049,0x848785,M.METAL,.049,8)
 for(let s of [0,pi]){
  const u=a.sub(0,0,s)
  u.box(0,2.694,.06,.324,.51,.024,0xe7e6d8,M.METAL)
  if(l){
   sign(u,0,2.771,.079,.284,.108,'2 HR',0x326748)
   sign(u,0,2.646,.079,.29,.06,'PARKING',0x326748)
  }
 }
}
/** @param {Frame} p @param {Detail} l */
export function lotOne(p,l){
 drive.draw(p,l)
 parkEnd(p,l)
 walk(p,l)
 const r=rng(12847)
 for(let [x,z,a,d]of [[277.321,-111.493,0,7.295],[273.525,-118.815,pi/2,14.501],
  [290.931,-111.541,.008,5.901],[293.024,-117.049,pi/2,10.465],
  [303.362,-116.458,.007,19.766],[304.019,-136.443,.004,17.213],
  [288.944,-136.489,.004,8.971],[294.934,-133.176,pi/2,6.217],
  [312.798,-133.987,pi/2,4.817],[312.849,-119.753,pi/2,5.55]]){
  const k=p.sub(x,z,a)
  k.box(0,.175,0,d,.159,.131,kerb,M.CONCRETE,31)
 }
 for(let [x,z]of shrubs)bush(p,x,.178,z,r.b(.382,.579),r.b(.697,.935),r.pick([0x646739,0x768041,0x757744]),r,l)
 if(!l)return
 for(let [x,z]of [[294.544,-115.834],[313.651,-120.419],[279.75,-110.582],
  [304.952,-113.134],[294.967,-134.539],[277.036,-127.682]]){
  for(let j=0;j<13;j++){
   const a=r()*pi*2,b=r.b(.142,.448)
   tuft(p,x+b*Math.cos(a),.163,z+b*Math.sin(a),r.b(.151,.366),r.b(.092,.191),
    r.pick([0x82834d,0x8d8033,0x75723f,0xb09952]),r)
  }
 }
}
/** @param {Placement} p @param {Obstacles & SeatRegistry} g */
export function oneWalls(p,g){
 drive.occupy(g)
 const q=p.sub(chair[0],chair[1],chair[2],seat)
 g.rect(q,0,-.018,2.274,.559,.038)
 seatRow(g,q,'Cambridge at Park',2,.973,.464)
 for(let [x,z]of [board,post,[315.779,-122.08],[318.898,-133.448],[313.873,-131.762]])g.post(p,x,z,.076)
 g.post(p,trash[0],trash[1],.329)
 for(let [x,z]of shrubs)g.post(p,x,z,.321)
 wall(g,p,294.408,-135.938,294.469,-129.772,.427)
}
