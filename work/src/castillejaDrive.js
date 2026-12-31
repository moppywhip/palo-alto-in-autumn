// Bryant driveway, Kellogg drop-off and the older curved visitor lot.
// A separate brick fan at Gunn meets the bottom riser flush. It is
// higher than the asphalt to the north and lower than the first tread.
import {Frame,inside,segment} from './mesh.js'
import {M,pi,cos,sin,rng} from './palette.js'
import {specs} from './motors.js'
import {arc,striped,arrow,blue,paint,cream,concrete,asphalt,grate} from './macArthurPaving.js'
import {pavingEdges} from './castillejaPaving.js'
import {space,accessible} from './macArthurLot.js'
import {post,signPanel} from './macArthurStreet.js'
import {sign} from './atlas.js'
import {bush,tuft,greens} from './garden.js'
const A=pi/2,walk=.152,plaza=.163,clay=0xb67659
const fan=[[118.535,1137.809],[118.535,1131.449],[114.983,1131.449],
 [114.983,1126.547],[123.768,1126.547],...arc(124.884,1131.697,3.344,5.15,-A,0,11),
 [128.228,1133.764],[126.509,1134.491],[126.509,1137.809]]
const court=fan.flat()
const entrance=[...arc(135.561,1134.803,10.676,10.731,-2.539,-.383,23),
 [141.151,1130.297],[142.219,1136.951],[147.079,1136.402],
 [147.436,1141.209],[149.142,1143.134],[149.142,1159.328]]
const outside=[[127.007,1128.807],[124.306,1126.207],[124.306,1111.653],
 ...arc(138.823,1132.01,20.816,20.357,-A,-.122,24),[159.52,1143.751],
 [161.891,1143.751],[161.891,1150.091],[159.541,1150.091],[159.541,1159.328]]
const courtDrive=outside.concat(entrance.slice().reverse())
// The southern Bryant curb cut is just north of the two stalls at
// the end of the drive, in the gap between two mature street trees.
const turn=arc(159.822,1214.974,2.036,2.097,pi,1.5*pi,8)
const bryantInner=[[161.927,1160.198],...arc(160.851,1169.181,8.84,8.983,-A,-pi,11),
 [152.011,1211.157],[151.664,1212.965],[151.663,1219.016],[157.786,1219.016],
 ...turn,[161.923,1212.877]]
const bryantOuter=[[161.924,1165.211],...arc(161.418,1167.838,2.446,2.627,-A,-pi,7),
 [158.972,1205.492],...arc(160.975,1205.492,2.003,2.066,pi,A,7).slice(1),[161.923,1207.558]]
const driveway=[...bryantInner,...bryantOuter.slice().reverse()]
const north=[...arc(73.518,1256.563,7.876,7.813,pi,1.5*pi,14),
 ...arc(113.43,1256.36,7.475,7.61,-A,0,14)]
const south=[...arc(75.151,1256.78,3.314,3.441,pi,1.5*pi,10),
 ...arc(112.201,1256.857,3.122,3.518,-A,0,10)]
// Stop the bell mouths at the public sidewalk. Each flare is a
// different radius, even at the two ends of the same island.
for(const p of [north,south]){
 for(const i of [0,p.length-1]){
  if(i)while(p[p.length-2][1]>1255.18)p.splice(p.length-2,1)
  else while(p[1][1]>1255.18)p.splice(1,1)
  const a=i?p.at(-1):p[0],b=i?p.at(-2):p[1]
  a[0]+=(b[0]-a[0])*(1255.18-a[1])/(b[1]-a[1])
  a[1]=1255.18
 }
}
const kellogg=north.concat(south.slice().reverse())
const walks=[
 [127.091,1137.43,143.458,1144.007],[143.458,1137.434,147.174,1164.256],
 [147.174,1159.803,151.749,1164.268],[150.44,1164.269,152.039,1216.03],
 [145.247,1193.623,150.44,1199.843],[152.039,1194.877,161.878,1198.235],
 [76.483,1244.046,81.183,1248.871],[109.207,1239.879,114.09,1249.429],
 [108.627,1253.255,111.911,1255.805],[78.189,1253.28,80.386,1255.804]
]
const islands=[
 // Side of the Gunn fan below the redwood.
 [...arc(135.557,1135.774,7.443,7.208,-2.886,-.127,20),
  [142.923,1143.383],[128.168,1143.383]],
 [[125.538,1100.118],[140.827,1109.475],[138.579,1111.117],[125.568,1111.109]],
 [[146.287,1143.275],[148.367,1143.275],[148.367,1158.897],[146.287,1158.897]],
 [[150.798,1200.023],[150.798,1212.093],[147.301,1209.887],[147.301,1200.133]],
 [[158.943,1169.486],[161.214,1167.374],[161.214,1193.581],[158.943,1193.581]],
 [[158.943,1199.319],[161.214,1199.319],[161.214,1207.283],[159.928,1207.145],
  [159.461,1206.568],[158.943,1205.326]],
 [[158.133,1218.86],[158.133,1214.937],[158.641,1213.788],[159.824,1213.267],
  [161.183,1213.267],[161.214,1218.89]],
 [[81.634,1253.586],[107.437,1253.587],[107.437,1255.085],[81.634,1255.082]]
]

const edging=pavingEdges([
 [outside.slice(1,-5),concrete,.169,.212,.096],
 [entrance.slice(1,24),concrete,.158,.187,.103],
 [[...bryantOuter.slice(1,9),[158.972,1194.841]],concrete,.177,.216,.088],
 [[[158.972,1198.27],...bryantOuter.slice(9,-1),[161.693,1207.558]],concrete,.167,.207,.088],
 [[[157.786,1218.936],...turn,[161.691,1212.877]],concrete,.167,.207,.088],
 [north,concrete,.156,.182,.087],
 [south,concrete,.156,.182,.087],
 [fan.slice(3,-3),0xd7c9b1,.241,.174,.097]
],islands.map(p=>[p,.149]))
export function driveFloor(x,z){
 if(x<48||z<1099)return null
 const e=edging.grade(x,z)
 if(e>plaza)return e
 if(x>=114.983&&x<128.229&&z>1126.52&&z<1137.811&&inside(x,z,court))return plaza
 for(const [u,v,U,V]of walks)if(x>=u&&x<=U&&z>=v&&z<=V)return walk
 return e
}
export const paintColors=[0x484e58,0xe6e5dc,0x8c2933,0x8397ac,0x344966,0xc0b8aa,0x264947,0x999ca1,0x212830,0xe6ded2]
export function lotCar([x,z,a],k,color,offset=0){
 const shift=offset*.5
 return [x+shift*cos(a),z+shift*sin(a),a+offset*.096,k,paintColors[color],asphalt]
}
export function parkedWalls(g,cars){
 for(const [x,z,a,k]of cars){
  const [L,W]=specs[k]
  g.rect(new Frame(null,x,z,a),0,0,L-.144,W-.052,.067)
 }
}
const visitor=[],numbers=[]
function bay(x,z,a,w,d,start=false,access=false){
 const b=[x,z,a,w,d,access,start]
 visitor.push(b)
 return b
}
for(let j=0;j<5;j++)bay(126.132+j*2.474,1114.563,-A,2.474,5.239,j===4)
for(let j=0;j<10;j++){
 const a=-1.527+.1486*j
 bay(138.821+17.825*cos(a),1132.042+17.523*sin(a),a,2.519,5.26,j===9)
}
for(let i=0;i<4;i++){
 bay(156.709,1133.069+i*2.632,0,2.632,5.203,i===3)
 bay(150.261+i*2.553,1156.367,A,2.553,5.22,i===0)
}
bay(143.645,1133.401,pi-.188,3.346,5.137,true,true)
for(const n of [1173.492,1179.521,1185.55,1191.579,1203.878])numbers.push([153.437,n])
for(let i=0;i<2;i++)bay(153.283+2.667*i,1216.237,A,2.657,5.334,i===0)
export const visiting=[
 ...[[0,1,1],[2,0,3],[3,4,8],[6,6,0],[8,5,4],[9,1,5],[13,0,1],
   [15,8,2],[18,2,8],[20,3,7],[22,11,6],[24,4,3]].map(([i,k,c])=>lotCar(visitor[i],k,c,sin(i*34)*.267)),
 lotCar([153.4,1173.289,A],3,4,-.037),
 lotCar([153.473,1186.316,A],2,1,.085),
 lotCar([153.338,1203.67,A],1,7,.121)
]
export function oldLot(d,x,z,p){
 const i=d.s.findIndex(([k,q])=>k===6&&q[0]===x&&q[1]===z)
 if(i===-1)d.s.push([6,p.flat()])
 else d.s[i]=[6,p.flat()]
}
export function driveSurvey(d){
 oldLot(d,140.8,1130.59,courtDrive)
 d.s.push([6,driveway.flat()],[6,kellogg.flat()])
 d.lots=d.lots.filter(([,[x,z]])=>!(x===146.59&&z===1112.56))
}
function visitors(f,l,g){
 const b=f.b
 for(const [x,z,a]of [[140.683,1134.013,-A-.19]]){
  if(g){g.disc(x,z,.047);continue}
  accessible(f.sub(x,z,a,.142),l)
 }
 for(const [i,[x,z]]of numbers.entries()){
  const q=f.sub(x-1.664,z-1.88,-A,.147)
  if(g){g.post(q,0,0,.045);continue}
  post(q,.968,.027,l)
  signPanel(q,.878,.391,.315,null,0xf2ebdd)
  if(l){
   sign(q,0,.938,.087,.344,.108,'VISITOR',0x33534d,'Narrow',700,1)
   sign(q,0,.821,.087,.319,.114,'PARKING',0x33534d,'Narrow',700,1)
  }
  f.flat(x,.132,z-3.0145,2.566,.079,cream,M.WHITELINE)
  f.flat(x+1.288,.133,z-2.786,.078,.499,cream,M.WHITELINE)
  if(i>=3)f.flat(x,.132,z+3.0145,2.566,.085,cream,M.WHITELINE)
 }
 if(g){g.wall(141.367,1133.145,141.654,1134.62,.098);return}
 b.poly([court],plaza,clay,M.BRICKWALK)
 for(const [x,z,X,Z]of walks)f.flat((x+X)/2,walk,(z+Z)/2,X-x,Z-z,concrete,M.CONCRETE)
 for(const a of visitor)space(b,a,l)
 striped(f.sub(143.243,1130.97,A-.188),1.543,5.042,7,blue)
 for(const [x,z,a]of [[156.362,1178.406,pi],[156.362,1206.638,pi],[91.662,1250.856,A],
   [152.861,1148.476,-A],[150.109,1123.733,2.563],[128.549,1121.293,A]])arrow(f.sub(x,z,a))
 edging.draw(b)
 for(const v of [1195.014,1198.091])f.flat(155.456,.158,v,6.279,.087,cream,M.WHITELINE)
 if(l){
  for(let i=0;i<16;i++)f.flat(151.216,walk+.003,1165.201+i*3.257,1.49,.016,0x746b56,M.MATTE)
  for(const [x,z]of [[154.411,1145.514],[158.62,1199.951],[72.785,1249.073]])grate(f.sub(x,z),l)
  paint(b,[[156.179,1162.754],[159.673,1162.754]],cream,.082,.131)
 }
}

export function hedge(f,l,g,x,z,X,Z,height,seed,style=0){
 const q=segment(f.b,x,z,X,Z)
 if(g){g.wall(x,z,X,Z,style===1?.312:.433);return}
 const R=rng(seed),n=Math.ceil(q.len/(style===2?1.284:.732))
 for(let i=0;i<n;i++){
  const x=q.len*((i+.5)/n-.5),z=R.b(-.19,.19)
  if(style===1||!style&&i%7===2)tuft(q,x,.128,z,R.b(.621,1.348),R.b(.724,1.165)*height,R.pick(greens),R)
  else bush(q,x,.137,z,R.b(.636,.974),R.b(.896,1.087)*height,
     style===2?0x4d692f:0x586c36,R,l,i%11?0:0xb9604d)
 }
}

function greensward(f,l,g){
 // Low planting below the long banks of classroom glass. A second
 // uneven row sits in the shade of the older privet against the windows.
 for(const [i,[x,z,X,Z,h,t]]of [
  [150.049,1164.49,150.049,1192.471,1.184,0],
  [149.834,1167.994,149.834,1189.882,2.124,2],
  [146.694,1200.923,146.694,1209.136,1.608,2],
  [148.347,1200.963,148.347,1209.195,.688,0],
  [150.121,1211.258,150.121,1220.31,1.595,2],
  [153.014,1220.808,153.014,1227.544,1.269,0],
  [158.561,1223.747,158.785,1248.841,1.223,2],
  [117.72,1247.448,134.397,1247.522,1.045,0],
  [139.041,1247.583,154.194,1247.574,1.257,0],
  [83.777,1246.605,107.269,1246.605,1.139,2],
  [49.37,1246.338,74.478,1246.338,1.229,0],
  [81.822,1254.147,106.512,1254.147,.792,1],
  [160.193,1168.41,160.193,1193.34,.507,1],
  [160.193,1199.45,160.193,1206.22,.659,1],
  [128.486,1141.801,128.931,1133.338,.811,0],
  [130.34,1142.397,142.979,1142.397,1.017,0],
  [129.182,1127.202,131.722,1125.615,.579,0],
  [133.608,1125.217,139.268,1126.018,.753,1],
  [125.892,1109.754,128.97,1109.984,.829,0],
  [159.683,1213.884,159.347,1219.053,.514,1]
 ].entries())hedge(f,l,g,x,z,X,Z,h,1581+i*122,t)
 if(g)return
 for(const p of islands){
  f.b.poly([p.flat()],.149,0x77563c,M.SOIL)
  for(let i=0,j=p.length-1;i<p.length;j=i++){
   const [x,z]=p[i],[u,v]=p[j]
   f.b.quad([x,.094,z],[u,.094,v],[u,.149,v],[x,.149,z],0x745436,M.SOIL)
  }
 }
 const R=rng(1581)
 // Pale flowers spill over the Gunn garden beside the taller redwood.
 for(let i=0;i<31;i++){
  const u=R.b(128.582,132.997),v=R.b(1129.838,1137.69)
  bush(f,u,.159,v,R.b(.447,.691),R.b(.299,.786),R.pick(greens),R,l,i%2?0xfcf7e0:0)
 }
}
function drive(b,l,g){
 const f=new Frame(b)
 visitors(f,l,g)
 greensward(f,l,g)
 if(!g)return
 parkedWalls(g,visiting)
 for(const [z,w]of [[1146.866,6.118],[1162.836,4.795],[1210.284,5.118]])
  g.drives.push({id:50895,f:f.sub(161.731,z,-A),drive:[0,0,w],ds:3.581})
 for(const [x,w]of [[68.747,5.137],[118.178,4.578]])
  g.drives.push({id:50896,f:f.sub(x,1255.268),drive:[0,0,w],ds:3.562})
}
export function bryantDrive(b,_,l){drive(b,l,null)}
export function driveWalls(g){drive(null,0,g)}
