// City parking on Sherman. Peral follows the back of the motel.
// Two drives continue to Jacaranda Lane, then three more meet the
// cross aisle along the south side of 421 Jacaranda.
import {M,rng,pi} from './palette.js'
import {bush,tuft} from './garden.js'
import {curb} from './calBirchGardens.js'
import {guard} from './calBirchJoinery.js'
import {ring,span} from './willowApproachCraft.js'
import {sign} from './atlas.js'
import {inside,bounds} from './mesh.js'
import {parked,asphalt,markLot} from './calWestGrantNorthStalls.js'

export const lotEight=[
 [[-148.477,49.642,-143.332,49.69,-143.296,54.603,-67.836,55.161,
   -67.702,70.623,-60.924,70.682,-60.932,99.319,-147.991,99.144],asphalt,0x736f67,M.ROAD]
]

// Leave the full width of the pedestrian path in front of the ivy.
const islands=[
 [-143.067,93.412,-138.471,93.484,-136.759,94.761,-136.219,96.473,-136.187,98.848,-136.558,99.147,-143.151,99.132],
 [-130.883,94.641,-130.117,93.788,-120.739,93.824,-119.769,95.527,-119.978,98.704,-120.377,99.141,-130.382,99.132,-130.992,98.625],
 [-113.655,95.129,-112.437,94.022,-104.637,94.062,-102.861,95.16,-102.506,96.717,-102.477,98.943,-102.845,99.177,-113.113,99.151,-113.812,98.761],
 [-96.927,94.847,-95.831,93.471,-88.213,93.653,-86.647,95.553,-86.626,98.641,-87.157,99.213,-96.779,99.196,-97.013,98.926],
 [-81.352,94.709,-80.362,93.673,-73.637,93.703,-71.32,95.072,-71.167,99.077,-71.672,99.248,-80.858,99.223,-81.521,98.773],
 [-66.135,96.53,-65.324,95.256,-61.382,95.518,-60.964,96.592,-60.969,98.982,-61.251,99.271,-65.895,99.267,-66.139,98.953],
 [-106.891,73.749,-105.906,73.466,-104.669,73.874,-103.161,74.752,-102.651,75.443,-105.926,77.652,-106.862,77.752],
 [-95.624,75.491,-94.611,74.339,-93.117,73.697,-90.361,73.829,-89.477,74.374,-91.833,76.817,-93.561,78.549,-95.403,77.072],
 [-143.212,54.933,-136.469,54.973,-136.728,58.688,-137.568,59.443,-142.428,59.386,-143.168,58.759],
 [-130.954,55.019,-119.267,55.073,-119.397,58.991,-120.179,59.76,-130.219,59.521,-131.081,58.667],
 [-113.462,55.175,-107.623,55.204,-107.753,60.774,-108.719,61.655,-112.572,61.581,-113.471,60.644],
 [-71.291,55.322,-68.672,55.374,-68.64,67.297,-70.541,66.412,-71.436,64.244]
]
const walls=[
 [-143.202,59.001,-143.147,93.345,.188],
 [-125.137,59.621,-125.061,93.579,.313],
 [-107.288,61.928,-107.204,93.928,.176],
 [-107.061,64.423,-71.611,64.629,.529],
 [-91.723,77.059,-91.731,93.141,.176],
 [-76.071,75.344,-76.054,93.618,.19],
 [-60.918,74.886,-60.958,95.718,.191]
]

const concrete=0xb6a995,light=0xeee8d8,umber=0x713f2b,steel=0x948e81
function planting(f,l,g){
 const r=rng(45008)
 for(const [i,p]of islands.entries()){
  curb(f,g,p,asphalt,i!==6&&i!==7)
  if(g)continue
  const [x,z,X,Z]=bounds(p),h=i===6||i===7?.253:.16
  // A spreading apron of ivy on Sherman gives way to dry mulch and
  // tufts along Jacaranda. Keep both clear of the seven vehicle cuts.
  if(i<6){
   for(let u=x+.39;u<X;u+=.736)for(let v=Z-.429;v>z;v-=.743){
    const a=u+r.b(-.098,.098),b=v+r.b(-.087,.087)
    if(!inside(a,b,p))continue
    bush(f,a,h,b,r.b(.438,.583),r.b(.173,.412),r.pick([0x465b25,0x536526,0x536c32,0x375528,0x445f31]),r,l===2&&v>Z-.8?2:1)
   }
  }else for(let j=0;j<17;j++){
   const a=r.b(x+.19,X-.18),b=r.b(z+.194,Z-.174)
   if(inside(a,b,p))tuft(f,a,h,b,r.b(.091,.221),r.b(.081,.263),r.pick([0x938039,0x7e6c34,0x62652a]),r)
  }
 }
 for(let [i,[x,z,X,Z,w]] of walls.entries()){
  if(g){guard(g,f,x,z,X,Z,w*.486);continue}
  const t=span(f,x,z,X,Z)
  const top=.247+i*.0017
  t.box(0,(top+.119)/2,0,t.len,top-.119,w,concrete,M.CONCRETE,31)
  if(l)for(let j=1;j<t.len/3.373;j++){
   t.flat(-t.len/2+j*3.373,top+.003,0,.017,w-.006,0x786955,M.MATTE)
  }
 }
 const cap=[-80.742,77.046,-80.519,76.343,-79.491,75.569,-78.173,74.988,
  -76.262,74.541,-74.503,74.666,-73.083,75.194,-71.349,76.179,-71.131,76.819,-75.996,75.316]
 if(g)g.poly(ring(f,cap))
 else{
  f.b.poly([ring(f,cap)],.242,0xc6baa4,M.CONCRETE)
  for(let j=0,i=cap.length-2;j<cap.length;i=j,j+=2){
   const q=span(f,cap[j],cap[j+1],cap[i],cap[i+1])
   q.front(0,.183,0,q.len,.118,0xada18f,M.CONCRETE)
  }
 }
}

function notice(q,l){
 const edge=0xdfccb2
 for(let x of [-.549,.549]){
  q.pole(x,0,.143,1.39,.025,steel,M.METAL,.024,6)
  q.pole(x,0,.161,.131,.068,concrete,M.CONCRETE,.062,7)
 }
 q.box(0,1.021,.026,1.491,.917,.031,edge,M.METAL)
 q.front(0,1.021,.043,1.453,.883,umber,M.METAL)
 const ink=0xf5e6c9
 sign(q,0,1.324,.048,.701,.081,'CITY OF PALO ALTO',ink,'Sans',662,2)
 for(let x of [-.551,.551]){
  q.disk(x,1.327,.048,.123,.121,edge,M.METAL,17)
  q.disk(x,1.327,.051,.111,.108,umber,M.METAL,17)
 }
 sign(q,.551,1.364,.055,.099,.039,'LOT',ink,'Sans',693,1)
 sign(q,.551,1.281,.056,.083,.086,'8',ink,'Sans',695,1)
 q.front(-.551,1.281,.055,.023,.091,edge,M.METAL)
 for(let i=0;i<3;i++){
  const h=1.374-.037*i,w=.029+.017*i
  q.b.tri(q.p(-.551-w,h-.067,.058+i*.001),q.p(-.551+w,h-.067,.058+i*.001),q.p(-.551,h+.028,.058+i*.001),edge,M.METAL)
 }
 sign(q,0,1.134,.049,1.239,.074,'PUBLIC PARKING   MAX 2 HRS',ink,'Sans',703,1)
 sign(q,0,1.018,.051,.963,.069,'AND PERMIT PARKING',ink,'Sans',698,1)
 if(!l)return
 q.front(0,.943,.048,1.127,.008,edge,M.METAL)
 sign(q,-.008,.845,.052,1.078,.061,'2 HOUR LIMIT IN THIS LOT',ink,'Sans',566,1)
 sign(q,-.006,.725,.051,1.164,.053,'LONGER STAYS BY PERMIT ONLY',ink,'Sans',553,1)
 for(let x of [-.549,.549])for(let y of [.627,1.436])q.disk(x,y,.064,.011,.011,steel,M.METAL,6)
}

function lamp(q,l,tall){
 const y=tall?8.023:7.801
 q.pole(0,0,.105,.652,.234,concrete,M.CONCRETE,.217,10)
 q.pole(0,0,.738,.101,.15,0x716f65,M.METAL,.132,8)
 q.pole(0,0,.827,y-.989,.093,steel,M.METAL,.054,9)
 q.pole(0,0,y-.194,.168,.097,0x85847a,M.METAL,.082,8)
 for(let side of [0,pi]){
  const p=q.sub(0,0,side)
  p.pipe([0,y-.107,0],[2.272,y,.002],.061,steel,M.METAL,.04,7)
  p.ball(2.428,y,.003,.382,0x9b9586,M.METAL,.134,.203,l?11:8)
  p.ball(2.49,y-.082,.003,.274,0xffeac2,M.GLOW,.099,.159,8)
 }
 if(l)for(let x of [-.127,.127])for(let z of [-.127,.127])q.pole(x,z,.748,.048,.026,steel,M.METAL,.026,6)
}
function furnishings(f,l,g){
 for(let [x,z,a]of [[-140.911,98.484,.019],[-110.383,98.471,.011],[-75.732,98.561,.013]]){
  const q=f.sub(x,z,a)
  if(g)g.rect(q,0,0,1.493,.093)
  else notice(q,l)
 }
 for(let [x,z,a]of [[-125.183,64.024,.056],[-125.166,85.364,.017],[-91.739,84.738,-pi/2],[-83.222,64.571,-pi/2]]){
  if(g)g.post(f,x,z,.218)
  else lamp(f.sub(x,z,a),l,x< -100)
 }
 for(let [x,z,a] of [[-143.134,62.778,-pi/2],[-125.159,62.594,pi/2],[-103.393,64.493,pi]]){
  if(g){g.post(f,x,z,.045);continue}
  const q=f.sub(x,z,a)
  q.pole(0,0,.137,2.176,.036,steel,M.METAL,.032,7)
  q.box(0,2.06,.039,.348,.532,.033,light,M.METAL)
  q.front(0,2.06,.059,.321,.506,0x345883,M.METAL)
  sign(q,0,2.209,.063,.284,.058,'RESERVED',light,'Sans',654,1)
  sign(q,0,2.115,.064,.261,.058,'PARKING',light,'Sans',665,1)
  if(l)sign(q,0,1.951,.063,.179,.082,'ONLY',light,'Sans',732,1)
 }
}

export function lot(f,l,g){
 if(g)parked.occupy(g)
 else markLot(f,l)
 planting(f,l,g)
 furnishings(f,l,g)
}
