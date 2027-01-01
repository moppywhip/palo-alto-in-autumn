// Cambridge/Birch parking, behind the public footway beside 388. The two
// tapered islands at the front are separate, and the outermost rows
// start with accessible bays next to striped access aisles.
import {M,pi,rng} from './palette.js'
import {paint} from './motors.js'
import {sign} from './atlas.js'
import {accessBadge} from './calBirchGaragePark.js'
import {fleet} from './calWestGrantParking.js'
import {yard} from './calGrantSouthPaving.js'
import {bush,tuft} from './garden.js'
import {curb} from './calBirchGardens.js'
import {cal} from './calBirchPlan.js'
import {aggregateBin} from './calYaleEastDetail.js'
import {guard} from './calBirchJoinery.js'

const asphalt=.135,walk=.152,rule=0xd4cdb9,iron=0x8e8d81
const angle=-.661,across=.626
const rows=[
 [54.384,-114.874,angle,7,3.236,true,[[2,11,1],[3,8,13],[4,1,15],[5,2,6],[6,4,19]]],
 [63.282,-113.962,across,7,3.302,false,[[0,1,2],[2,6,11],[4,11,7],[5,10,0]]],
 [69.831,-114.195,across,7,3.264,true,[[0,3,1],[1,8,17],[2,0,5],[5,4,13],[6,2,6]]],
 [78.291,-114.722,angle,7,3.25,false,[[2,8,7],[3,9,2],[4,2,10],[6,11,15]]]
]
const cars=[]
const seed=rng(38802)
for(let [x,z,a,,pitch,reverse,list]of rows)for(let [i,k,shade]of list){
 cars.push([x+seed.b(-.067,.059),z-i*pitch+seed.b(-.052,.047),
  a+(reverse?pi:0)+seed.b(-.014,.014),k,paint[shade],asphalt])
}
const spaces=fleet(cars)
export function parkCambridge(w){
 spaces.park(w)
 if(!w.light)return
 const f=cal(null)
 for(let [u,v,h]of [[69.305,-105.234,7.034],[63.986,-126.048,7.639],[69.173,-126.048,7.639]]){
  const q=f.sub(u,v)
  w.light.add(q.x,q.z,h,.55)
 }
}

const slab=[
 [[51.53,-140.315,81.515,-140.325,81.553,-109.403,51.527,-109.383],asphalt,0x766f65,M.ROAD],
 [[51.532,-109.393,51.539,-110.621,55.985,-110.619,56.274,-109.404],walk,0xb7ab94,M.CONCRETE],
 [[61.084,-109.401,61.48,-111.051,72.327,-111.082,72.906,-109.413],walk,0xc2b399,M.CONCRETE],
 [[79.182,-109.384,79.91,-110.564,81.554,-110.569,81.563,-109.386],walk,0xb7ab94,M.CONCRETE]]
const shrubs=[
 [61.365,-110.61,61.812,-111.961,62.725,-112.256,64.357,-111.552,64.458,-110.608],
 [66.876,-110.595,66.809,-111.988,68.009,-112.213,69.996,-111.212,70.191,-110.601],
 [74.48,-140.304,78.568,-140.297,76.142,-138.481,74.576,-138.769]]
const center=[66.196,-112.124,66.216,-135.57,66.583,-135.969,66.97,-135.602,66.986,-112.143]

function lane(q){
 q.flat(0,.006,-.175,.302,1.953,rule,M.WHITELINE)
 q.b.poly([[...q.p(-.702,0,.649).filter((_,i)=>i!==1),
  ...q.p(.694,0,.649).filter((_,i)=>i!==1),...q.p(0,0,1.817).filter((_,i)=>i!==1)]],q.y+.008,rule,M.WHITELINE)
}
function striping(f,l){
 const q=f.sub(0,0,0,asphalt)
 for(let [x,z,a,n,h]of rows){
  const outer=x<60||x>73
  for(let i=outer?0:-1;i<n;i++){
   const p=q.sub(x,z-h*(i+.5),a)
   p.flat(0,.005,0,5.187,.067,i===0&&outer?0x557fa2:rule,M.WHITELINE)
  }
  if(!outer)continue
  const west=x<60,u=west?1:-1
  const p=q.sub(x,z,a)
  accessBadge(p.sub(0,0,west?pi:0),0)
  p.flat(0,.004,h*.5*Math.cos(a),5.294,.074,0x4e72a0,M.WHITELINE)
  const v=q.sub(x,z+2.317,a)
  if(l)for(let i=-1;i<=1;i++)v.sub(i*1.079,0,-u*.412).flat(0,.007,0,.069,1.064,rule,M.WHITELINE)
 }
 lane(q.sub(58.929,-112.34))
 lane(q.sub(74.911,-113.05,pi))
 if(l===2){
  for(let x of [51.831,81.016]){
   q.flat(x,.008,-119.226,.193,.582,0x433c32,M.METAL)
   for(let d=-3;d<=3;d++)q.flat(x,.011,-119.226+d*.067,.187,.022,iron,M.METAL)
  }
 }
}
function yLight(q,l){
 q.pole(0,0,-.04,.527,.193,0xbdb3a5,M.CONCRETE,.154,9)
 q.pole(0,0,.451,6.452,.086,iron,M.METAL,.051,8)
 for(let s of [-1,1]){
  const p=q.sub(0,0,s===-1?pi:0)
  p.pipe([0,6.841,0],[1.83,7.627,0],.063,iron,M.METAL,.047,7)
  p.pipe([1.828,7.626,0],[2.316,7.702,0],.049,iron,M.METAL,.046,7)
  p.box(2.558,7.686,0,.648,.101,.246,iron,M.METAL,31)
  p.box(2.593,7.608,0,.544,.055,.211,0xffe4ac,M.GLOW,47)
 }
 if(l)for(let z of [0,pi]){
  const p=q.sub(0,0,z)
  p.box(0,2.268,.086,.261,.441,.036,0xece6d4,M.METAL,31)
  sign(p,0,2.313,.108,.22,.175,'2 HR',0x3b694d,'Sans',700)
 }
}
function parkingSign(q,l){
 q.box(0,.921,0,1.787,.733,.066,0x866043,M.METAL,63)
 for(let s of [-1,1])q.pole(s*.63,-.054,-.019,1.287,.037,iron,M.METAL,.038,6)
 q.front(0,.92,.036,1.77,.713,0xe4d6b4,M.METAL)
 q.front(0,.92,.04,1.71,.667,0x855a37,M.METAL)
 sign(q,0,1.081,.047,1.132,.132,'PUBLIC PARKING',0xfff2d6,'Sans',654)
 if(l){
  sign(q,0,.854,.047,1.371,.117,'CAMBRIDGE  /  BIRCH',0xfbebd3,'Sans',656)
  sign(q,0,.692,.047,1.146,.086,'2 HOUR PARKING',0xffefd7,'Sans',600,4)
  q.disk(-.731,1.093,.047,.079,.08,0xe8d5b0,M.METAL,13)
  q.disk(-.731,1.093,.05,.067,.067,0x88654c,M.METAL,13)
  sign(q,-.731,1.098,.053,.061,.084,'P',0xffeed4,'Sans',690)
 }
}


// Curved arm at the entrance. The two-hour plate faces drivers entering
// from Birch. The street light is lower than the paired light in the lot.
function curbLight(q,l){
 const zinc=0x9b9b95,silver=0xb3b3ad
 q.pole(0,0,0,.37,.154,zinc,M.METAL,.116,9)
 q.pole(0,0,.364,5.973,.104,silver,M.METAL,.059,8)
 const p=[[0,6.305,0],[0,6.557,.047],[0,6.776,.23],[0,6.933,.543],[0,7.051,.964],[0,7.097,1.658]]
 for(let i=1;i<p.length;i++)q.pipe(p[i-1],p[i],.057,silver,M.METAL,.055,7,false)
 q.box(0,7.091,1.985,.326,.134,.791,iron,M.METAL)
 q.box(0,7.014,2.065,.297,.055,.52,0xffdeb2,M.GLOW)
 if(!l)return
 const s=q.sub(.103,.012,-pi/2-.271)
 for(let y of [2.227,2.561])q.pole(0,0,y,.043,.117,iron,M.METAL,.116,8)
 s.box(0,2.396,.035,.391,.565,.033,0xaaa9a2,M.METAL)
 s.front(0,2.396,.055,.371,.549,0xf3eddf,M.METAL)
 s.front(-.109,2.546,.06,.146,.204,0x16675a,M.METAL)
 sign(s,-.109,2.549,.063,.109,.168,'2',0xf8f4e3,'Sans',650)
 sign(s,.071,2.539,.063,.168,.065,'HOUR',0x256f5f,'Narrow',650)
 sign(s,.006,2.369,.063,.326,.065,'PARKING',0x186153,'Narrow',700)
 s.front(0,2.228,.059,.264,.018,0x386248,M.METAL)
}

function islands(f,l,g){
 const r=rng(36604)
 for(let p of shrubs)curb(f,g,p,asphalt,true)
 curb(f,g,center,asphalt,true)
 aggregateBin(f,l,g,65.647,-110.576)
 if(g){
  g.post(f,69.305,-107.474,.139)
  guard(g,f,67.347,-110.019,69.148,-110.019,.061)
  return
 }
 curbLight(f.sub(69.305,-107.474,0,.139),l)
 yLight(f.sub(66.579,-126.048),l)
 parkingSign(f.sub(68.226,-109.994,0,.132),l)
 for(let [x,z,n]of [[61.918,-111.141,5],[67.339,-111.113,6],[74.997,-139.574,6]]){
  for(let j=0;j<n;j++){
   const u=x+j*.468
   bush(f,u,.151,z+r.b(-.065,.103),.437,r.b(.628,.838),r.pick([0x486031,0x6d7e38,0x496526]),r,1)
   if(l===2)tuft(f,u-.091,.154,z+.281,.238,.268,0x677633,r)
  }
 }
 if(l)for(let j=0;j<41;j++)tuft(f,66.597+r.b(-.184,.177),.165,-113.021-.54*j,.301,r.b(.163,.296),0x979054,r)
}
function features(f,l,g){
 islands(f,l,g)
 if(g){spaces.occupy(g);return}
 striping(f,l)
}
export const municipal=yard(slab,features)
