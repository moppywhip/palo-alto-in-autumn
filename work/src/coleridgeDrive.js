// @ts-check
/** @import {Detail,Outline} from '../types/geometry.js' */
/** @import {Frame as Pose,Batch} from './mesh.js' */
/** @import {Obstacles} from './obstacles.js' */
/** @import {ParkedCar} from '../types/parking.js' */
import {Frame,inside,bounds} from './mesh.js'
import {M,pi,tint,rng} from './palette.js'
import {paint,specs} from './motors.js'
import {sash} from './carpentry.js'
import {facing} from './porchFrame.js'
import {garage} from './bryantNeighborsTrim.js'
import {clipped} from './lincolnDetails.js'
import {gable} from './house.js'
import {bush} from './garden.js'
import {sconce} from './woodwork.js'
import {registerYard} from './stoops.js'

const brick=0x985840,iron=0x353837,cream=0xeee9d7,white=0xfdf8e8,slate=0x685947
const driveY=.136,gateX=179.956,gateZ=1477.31,half=2.574,pillar=.486
const width=2*half-pillar
// Edges traced on the county orthophoto. The western return wraps around
// the garden. A footpath reaches the low building. Vehicles continue east.
const paving=[
 179.349,1475.004, 183.935,1474.997, 186.729,1475.318, 188.484,1476.094,
 189.621,1477.042, 190.524,1478.624, 191.739,1482.874, 192.737,1484.662,
 194.227,1485.697, 196.221,1486.246, 200.41,1486.343, 203.688,1486.184,
 203.266,1484.285, 204.395,1484.251, 204.619,1485.786, 205.134,1486.408,
 // Leave a planted cutout at the inventoried trunk beside the footpath.
 206.192,1486.938, 207.17,1487.062, 207.776,1486.829, 208.699,1485.365, 209.644,1483.654,
 210.375,1478.957, 213.538,1478.226, 217.188,1475.525, 220.343,1475.54,
 220.072,1483.86, 217.719,1484.596, 216.114,1486.471, 214.185,1488.179,
 211.911,1489.033, 206.544,1489.258, 206.063,1492.689, 204.776,1492.676,
 205.061,1489.281, 198.784,1489.915, 194.79,1489.85, 192.412,1489.361,
 190.483,1488.388, 189.21,1487.168, 188.088,1485.551, 187.115,1483.202,
 186.283,1480.963, 185.359,1480.118, 183.451,1479.683, 179.349,1479.623,
]
const borders=[
 [182.643,1474.503,187.205,1474.648,2.14,.94],
 [187.205,1474.648,190.938,1474.753,2.071,.922],
 [182.649,1480.136,184.339,1480.235,2.288,.904],
 [184.35,1480.235,185.488,1481.121,2.294,.949],
 [185.488,1481.121,185.989,1484.654,2.263,1.021],
 [186.012,1484.654,186.127,1491.034,2.283,1.183],
 [180.511,1480.128,180.16,1485.879,2.394,1.271],
 [191.924,1475.551,199.234,1475.547,2.097,1.201],
 [194.732,1483.172,199.411,1483.013,1.341,.976],
 [219.416,1485.014,216.73,1488.61,1.131,.949],
 [228.628,1484.909,228.467,1495.342,2.374,1.153]
]

const parking=new Frame(null,211.882,1481.494,pi/2+.201)
/** @param {{surveyHomeCars?:ParkedCar[]}} data */
export function parkDrive(data){
 data.surveyHomeCars?.push([parking.x,parking.z,parking.a,2,paint[5],driveY])
}

/** @template {Batch|null} B @param {Pose<B>} q @param {number} s */
function swing(q,s){
 return q.sub(s*(half-pillar*.5),-.14,s*1.477).sub(-s*(width/4-.046),0)
}

/** @param {Obstacles} nav */
export function driveWalls(nav){
 const f=new Frame(null),g=f.sub(gateX,gateZ,pi/2)
 for(const s of [-1,1]){
  nav.rect(g,s*half,0,pillar,pillar,.053)
  nav.rect(swing(g,s),0,0,width/2-.072,.061,.035)
 }
 clipped(f,0,nav,borders)
 nav.rect(parking,0,0,specs[2][0]-.117,specs[2][1]-.062,.065)
 if('drives' in nav&&Array.isArray(nav.drives)){
  /** @type {import('../types/approaches.js').DriveSite} */
  const drive={id:50933,f:g,drive:[0,0,width],ds:gateX-176.025}
  nav.drives.push(drive)
 }
 registerYard(nav,f,bounds(paving),(x,z)=>inside(x,z,paving)?driveY:null)
}

/** @param {Batch} b @param {Detail} l */
function drive(b,l){
 const f=new Frame(b),g=f.sub(gateX,gateZ,pi/2)
 b.poly([paving],driveY,0xbfa990,M.AGGREGATE)
 clipped(f,l,null,borders,0x485e32)
 const roll=rng(50933)
 for(const [x,z] of [[206.112,1485.132],[206.469,1486.148],[207.887,1485.35],[208.903,1482.128]]){
  bush(f,x,.117,z,.575,roll.b(.618,.872),roll.pick([0x516023,0x556f2e,0x6a7328]),roll,l,0xfaf0d1)
 }
 for(const s of [-1,1]){
  const x=s*half
  g.box(x,1.237,0,pillar,2.321,pillar,brick,M.BRICK)
  g.box(x,2.358,0,.554,.139,.554,tint(brick,1.18),M.BRICK)
  g.box(x,2.493,0,.449,.15,.449,brick,M.BRICK)
  if(l){
   g.box(x,2.309,0,.566,.038,.573,0x875842,M.STONE)
   g.box(x,2.581,0,.486,.057,.493,0x91533a,M.BRICK)
   for(const y of [.367,1.717])g.box(x-s*.226,y,-.154,.106,.086,.115,iron,M.METAL)
  }
  const q=swing(g,s),w=width/2-.072,n=l===2?17:11
  const start=s<0?1:0
  for(let j=0;j<=n;j++){
   const t=j/n,u=w*(t-.5),h=1.826+.268*Math.abs(t-start)
   const r=j===0||j===n?.053:.022
   q.box(u,.126+h/2,0,r,h-.206,r,iron,M.METAL)
   if(l===2)q.ball(u,h+.073,0,.031,iron,M.METAL,.056)
   if(l===2&&j<n)q.ring(u+w/(2*n),h-.223,.008,w/(2*n)-.004,.083,.016,iron,M.METAL,10,0,pi*2)
  }
  for(const h of [.326,.467])q.box(0,h,0,w,.046,.054,iron,M.METAL)
  for(const y of [1.733,1.531])q.beam([-w/2,y+.268*start,0],[w/2,y+.268*(1-start),0],.043,.046,iron,M.METAL)
 }
}

// Both outbuildings have a distinct low roof along the garden side.
// Keep this band separate from the steeper gables set behind it.
/** @param {Pose} f @param {Detail} l @param {boolean} east */
function wing(f,l,east){
 const w=east?8.296:8.537,front=east?2.179:2.332,d=east?6.681:4.292
 const y=east?4.733:2.69,top=east?6.864:3.816
 const main=f.sub(0,-front)
 main.box(0,(y+.067)/2,-d/2,w,y-.067,d,cream,M.CLAP)
 gable(main.sub(0,-d/2,pi/2),d,w,y,top-y,slate,cream,white,l,M.ROOF,0,M.CLAP,.24)
 for(const s of [-1,1]){
  main.box(s*(w/2-.051),y/2,.033,.129,y,.137,white,M.PLANK)
  const side=main.sub(-s*w/2,-d/2,s*pi/2)
  if(east&&s>0){
   for(const x of [-1.541,1.571])garage(side.sub(x,.019),l,2.718,2.293,0xebe7dc,white,5)
   if(l)sconce(side,0,2.176,.158,l)
  }else{
   sash(side,0,1.612,.024,1.117,1.231,1,white,l,3)
  }
  if(east)sash(side,.117,3.796,.041,1.183,1.182,1,white,l,3)
 }
 if(east){
  for(const x of [-2.983,-1,.973,2.962]){
   sash(main,x,3.767,.024,1.148,1.266,1,white,l,3)
   sash(main,x,1.591,.022,1.256,1.38,1,white,l,3)
  }
  for(const x of [-3.915,-1.301,1.299,3.915])f.box(x,1.444,-.169,.135,2.731,.139,white,M.PLANK)
  f.box(0,2.671,-.149,w,.185,.163,white,M.PLANK)
  f.flat(0,.152,-front/2,w,front,0xb69c86,M.STONE)
  const n=l===2?25:15
  for(let i=0;i<=n;i++)f.box((i/n-.5)*(w-.18),2.839,-front*.498,.073,.138,front+.164,white,M.PLANK)
  if(l)for(let j=0;j<5;j++)f.box(0,2.912,-.121-j*.47,w,.043,.062,white,M.PLANK)
 }else{
  f.box(0,1.38,-front/2,w-.162,2.64,front+.02,cream,M.CLAP)
  f.box(0,2.746,-front/2,w+.024,.147,front+.184,white,M.PLANK)
  f.box(0,2.838,-front/2,w-.143,.055,front+.055,0x837c6c,M.ROOF)
  for(const x of [-3.171,-1.824,1.698,3.133])sash(f,x,1.583,.039,1.049,1.316,1,white,l,3)
  f.box(-.303,1.26,.042,1.339,2.267,.113,white,M.PLANK)
  sash(f,-.303,1.531,.104,1.083,1.414,2,white,l,2,0x53665f,false)
  f.ball(.249,1.081,.224,.039,0xa78d59,M.METAL)
  if(l)sconce(f,.641,2.224,.123,l)
 }
}

/** @param {number} id @param {number} edge */
function outbuilding(id,edge){
 const east=id===50938
 return {
  id,radius:east?12:34,
  /** @param {Batch} b @param {{4:Outline}} row @param {Detail} l */
  draw(b,row,l){
   const f=facing(b,row,edge)
   wing(f,l,east)
   if(!east)drive(b,l)
  },
  /** @param {Obstacles} nav @param {{4:Outline}} row */
  walls(nav,row){
   if(!east){
    nav.poly(row[4],.083)
    driveWalls(nav)
    return
   }
   const f=facing(null,row,edge)
   nav.rect(f,0,-5.52,8.296,6.681,.086)
   for(const x of [-3.915,-1.301,1.299,3.915])nav.rect(f,x,-.169,.135,.139,.046)
   registerYard(nav,f,[-4.148,-2.179,4.148,0],()=>.152)
  },
 }
}
export const outbuildings=[outbuilding(50933,0),outbuilding(50938,3)]
