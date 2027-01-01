// @ts-check
// 350 Cambridge Avenue. Three storeys behind the projecting two-storey
// corner. Birch and Cambridge meet at the curved third-floor window.
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Placement,Outline} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,sin,cos} from './palette.js'
import {bounds} from './mesh.js'
import {span,ring,perimeter} from './willowApproachCraft.js'
import {site,solids,apron,outline,ash} from './calAshPlan.js'
import {units} from './calAshMasonry.js'
import {sign} from './atlas.js'
import {datum,brick,strip,guard,frieze,row,soldier} from './calCambridgeMasonry.js'
import {court,lobby,lobbyZ,atrium,mid} from './calCambridgeAtrium.js'
import {doorZ,ramp,rampLevel,garageStop} from './calCambridgeRamp.js'
import {left,right,pit} from './calCambridgePit.js'

const rear=-137.379,east=152.887,birch=122.763,corner=-111.62
const rise=datum[2],top=datum[3],recess=-123.347
const bend=132.209,glassStart=135.182,lead=140.522
const path=apron(),p=ash(null)
const tan=0xc6b091,walk=0xb26f52
// Keep the tree wells and the flared driveway out of the paver field.
path.put(p,[120.812,-110.361,122.516,-108.342,144.199,-108.408,145.965,-109.353,
 146.501,-109.78,146.478,-111.989,140.301,-111.962,140.302,-112.638,120.824,-112.63],.161,walk,M.BRICKWALK)
path.slab(120.803,123.413,-112.527,-137.375,0xa3634a,M.BRICKWALK,.158)
path.slab(144.711,153.246,-108.894,-109.497,0xcab79a,M.CONCRETE,.169)
path.slab(152.081,153.266,-109.415,-112.032,0xb17457,M.BRICKWALK,.159)
const extent=bounds([...path.slabs.flatMap(t=>t.points),...pit])
const terrace=[birch,recess,birch,corner,bend,corner,bend,-113.557,125.743,-113.557,124.452,-114.222,124.202,recess]
const lower=[birch,rear,birch,corner,bend,corner,133.347,-111.956,135.182,lobbyZ,lead,lobbyZ,lead,doorZ,145.741,doorZ,
 145.741,-111.373,left,-111.38,left,rear]
const curve=[124.012,recess,124.012,-115.148]
for(let i=1;i<=9;i++){
 const a=pi-i*pi/18
 curve.push(126.316+2.304*cos(a),-115.148+2.304*sin(a))
}
curve.push(bend,-112.844,133.065,-112.491,134.479,-111.433,135.184,lobbyZ)
const plan=[birch,rear,birch,recess,...curve,lead,lobbyZ,lead,doorZ,east,doorZ,east,rear]

/** @param {Frame} f @param {Detail} l */
function roof(f,l){
 const [a,b,A,B]=court
 const hole=[a,b,a,B,A,B,A,b]
 f.b.poly([ring(f,plan),ring(f,hole)],top,0xcac8bb,M.AGGREGATE)
 perimeter(f,hole,(g,k)=>g.box(0,top+.064,0,g.len+(k%2?.086:-.086),.169,.086,0xb5ada0,M.METAL,19))
 units(f,l,top+.013,[
  [128.401,-121.728,1.361,1.286,1.09],[128.276,-119.606,1.269,1.283,1.164],
  [131.483,-121.809,1.708,1.482,1.52],[132.822,-130.054,1.105,1.182,.769],
  [140.741,-117.493,1.195,1.301,1.083],[149.702,-122.286,1.164,1.084,1.098],
  [150.034,-128.091,1.016,1.689,1.607],[150.929,-130.026,1.42,1.714,1.578]
 ])
 if(!l)return
 for(let i=0;i<4;i++){
  const z=-126.57-i*1.447
  f.box(148.523,top+.274,z,4.365,.358,.398,0xb3b1a4,M.METAL)
  f.box(149.086,top+.555,z,1.921,.263,.371,0x928f7e,M.METAL)
 }
 for(const [x,z,w,d] of [[130.53,-122.543,.89,3.576],[131.642,-120.627,1.016,3.452],
                          [132.697,-119.512,1.092,1.998],[137.839,-117.947,1.427,1.26]])
  f.box(x,top+.532,z,w,.646,d,0xc5c3b5,M.METAL)
 for(const x of [129.996,130.792,144.05,147.672])
  f.pole(x,-125.751,top-.022,.255,.083,0x70685c,M.IRON,.083,7,'end')
}
/** @param {Frame} f @param {Detail} l */
function roundedCorner(f,l){
 f.b.poly([ring(f,terrace)],rise,0x9b7762,M.TIN)
 for(let i=2;i<curve.length;i+=2){
  const q=span(f,curve[i-2],curve[i-1],curve[i],curve[i+1])
  const n=Math.max(1,Math.round(q.len/1.272))
  const h=3.785
  // The individual narrow facets meet on a vertical metal mullion.
  q.front(0,rise+h/2,-.101,q.len+.06,h,0x416764,M.MATTE)
  q.front(0,rise+h/2,-.032,q.len+.006,h,0xae0000,M.COATED_GLASS,[0,0,1,1])
  for(let j=0;j<n;j++)q.box(q.len*(j/n-.5),rise+h/2,.007,.059,h,.094,0x373835,M.METAL,31)
  q.box(0,rise+1.042,.012,q.len,.047,.089,0x373835,M.METAL,3)
  q.box(0,top-.272,-.018,q.len+.021,.534,.216,strip,M.METAL,3)
  q.front(0,top-.514,.099,q.len,.043,0x702d25,M.METAL)
 }
 const t=span(f,birch,recess,124.012,recess)
 row(t,l,2,[0])
 guard(f.sub(127.431,-111.772),l,9.28,rise,.946,3)
 guard(f.sub(122.942,-117.454,pi/2),l,11.495,rise,.939,3)
}
/** @param {Frame} f @param {Detail} l */
function facades(f,l){
 const front=span(f,lead,doorZ,east,doorZ)
 const base=span(f,lead,doorZ,145.741,doorZ)
 const leftWing=span(f,birch,corner,bend,corner)
 const west=span(f,birch,rear,birch,recess)
 const westLow=span(f,birch,recess,birch,corner)
 const back=span(f,east,rear,birch,rear)
 const party=span(f,east,doorZ,east,rear)
 row(base,l,0,[3],24,.777)
 row(front,l,1,[-2,2,-2],8)
 row(front,l,2,[2,-2,2],4)
 frieze(front,l,top)
 front.front(0,3.177,-.013,front.len,.605,brick,M.BRICK)
 f.front(152.493,1.473,doorZ,east-right,2.927,brick,M.BRICK)
 // Narrow joint against the lower stucco building. Its south edge is
 // almost flush with the white pier despite a gap in the roof data.
 f.box(153.107,2.454,-110.134,.476,4.941,.526,0xcdbaa0,M.STUCCO,19)
 f.box(152.934,2.392,-109.844,.065,4.81,.091,0x514842,M.METAL,31)
 soldier(f.sub(148.881,doorZ),l,0,2.955,6.41)
 const ret=span(f,lead,lobbyZ,lead,doorZ)
 for(let i=0;i<3;i++){
  row(ret,l,i,[0])
  row(back,l,i,i?[2,2,2,-2,2,2]:[3,3,3,0,3,3],11,.653)
  row(west,l,i,i===0?[3,3,3]:[-2,2,2],12,.743)
  row(party,l,i,i===2?[2,2,2,2,2,2]:[0],46,.643)
 }
 for(const q of [west,back,party])frieze(q,l,top)
 row(leftWing,l,0,[3,3],7)
 row(leftWing,l,1,[-2,-2],12)
 row(westLow,l,0,[3,3,3],14,.767)
 row(westLow,l,1,[-2,2,2],7,.732)
 for(const q of [westLow,leftWing])frieze(q,l,rise)
 for(const q of [span(f,bend,corner,133.347,-111.956),span(f,133.347,-111.956,glassStart,lobbyZ)]){
  for(let i=0;i<2;i++){
   const b=datum[i],t=datum[i+1]
   q.front(0,(t+b)/2,-.114,q.len+.036,t-b,0x456464,M.MATTE)
   q.front(0,(t+b)/2,-.045,q.len,t-b,0xa30000,M.COATED_GLASS,[0,0,1,1])
   q.box(0,t-.196,0,q.len,.417,.128,i?0x432f26:strip,M.METAL,3)
   q.box(-q.len/2,(b+t)/2,.029,.065,t-b,.084,0x3a3b39,M.METAL,15)
  }
 }
}
/** @param {Frame} f @param {Detail} l */
function forecourt(f,l){
 // Low brick planter and wraparound silver rail meet the garden gate.
 const front=span(f,122.459,-110.183,132.216,-110.183)
 const side=span(f,122.459,corner,122.459,-110.418)
 const gate=span(f,132.216,-110.459,132.216,corner+.022)
 for(const q of [front,side]){
  q.box(0,.424,-.088,q.len,.632,.179,brick,M.BRICK,17)
  q.box(0,.774,-.092,q.len+.02,.079,.228,0xaf6e54,M.BRICK,17)
  guard(q.sub(0,-.088),l,q.len,.813,.421,2)
 }
 sign(front,-1.257,.527,.014,3.986,.208,'CAMBRIDGE PLACE',0x443a2d,'Sans',615,6)
 f.flat(127.334,.194,-110.992,9.697,1.371,0x95684e,M.BRICKWALK)
 gate.box(0,.443,-.045,gate.len,.561,.136,brick,M.BRICK,31)
 if(l)for(let j=0;j<9;j++)gate.pole(-.611+j*.153,-.047,.717,1.159,.016,0x6a6860,M.IRON)
 gate.box(0,1.843,-.05,1.382,.062,.079,0x9c988c,M.METAL)
 if(!l)return
 for(let i=-136;i< -113;i+=2){
  f.flat(121.699,.161,i,1.684,.022,tan,M.CONCRETE)
 }
 for(let x of [122.682,127.459,131.525,136.629,140.791,144.77]){
  f.flat(x,.165,-109.228,.091,1.586,tan,M.CONCRETE)
 }
}
/** @param {Frame} f @param {Detail} l */
function draw(f,l){
 facades(f,l)
 roundedCorner(f,l)
 roof(f,l)
 ramp(f,l)
 forecourt(f,l)
 lobby(f,l)
 atrium(f,l)
}
/** @param {Placement} f @param {Obstacles} g */
function walls(f,g){
 outline(g,f,lower)
 solids(g,f,[[122.453,132.266,-110.083,-111.897],[right,east,doorZ,rear],[east,153.328,-109.831,-110.411],[left,right,garageStop,rear]])
 g.post(f,mid-2.317,lobbyZ+.52,.342)
 g.post(f,mid+2.194,lobbyZ+.672,.566)
}
export const cambridgePlace={...site(44719,draw,walls,path),extent,
 /** @param {number} x @param {number} z */
 grade(x,z){return rampLevel(x,z)??path.grade(x,z)}
}
