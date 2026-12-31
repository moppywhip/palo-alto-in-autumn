// The gym and fine arts building share one city footprint. Their
// separate walls leave the covered paths beside Good Court accessible.
import {Frame,segment} from './mesh.js'
import {M,pi,cos,sin} from './palette.js'
import {inscription,both,pine,forest,sage,glass,stone,metalLight,sconce} from './castillejaTrim.js'
import {roofPlant,glazedDoors,coping,dark,chalk} from './castillejaModern.js'

const A=pi/2,cedar=0xaf7147,sand=0xc49e78,moss=0x4b574e,white=0xded8c9
const concrete=0xaa947b,block=0xb79d7f,olive=0x4b5751
const lobbyX=79.305,lobbyZ=1160.737
const east=92.015,west=41.106,gymEnd=71.907,gymFront=1165.758
const landing=3.578
const arc=(x,z,r,angle,n)=>Array.from({length:n+1},(_,i)=>[
 x+r*sin(i*angle/n),z+r*cos(i*angle/n)
])
const bow=arc(72.402,1156.806,10.101,.752,10)
const glazing=[[40.973,1136.544],[46.005,1136.529],[47.353,1136.573],
 [48.534,1136.663],[49.713,1136.823],[50.973,1137.014],
 [52.212,1137.324],[53.464,1137.843]]
const apron=[[43.057,1165.936],...arc(72.405,1150.598,18.149,.874,15)]
const inner=[[43.057,1164.824],...arc(72.405,1150.598,14.24,.874,15)]
const posts=[[53.654,1166.389],[62.739,1167.263],[71.952,1168.106],
 [77.103,1167.437],[81.549,1165.509],[85.404,1162.292]]
const piers=[1168.213,1171.285,1174.416,1177.715,1180.851,1184.088,1187.301]
const lockers=[15.429,19.068,22.727,26.361,30.022]
const halls=[
 [west,1140.595,gymEnd,gymFront],
 [68.001,1138.696,77.129,1140.595],
 [gymEnd,1139.262,91.645,1152.087],
 [gymEnd,1152.087,east,lobbyZ],
 [90.926,1152.087,92.483,1156.365],
 [gymEnd,lobbyZ,lobbyX,1164.098],
 [15.302,1167.968,43.891,1187.385],
 [43.891,1167.968,44.924,1174.589],
 [43.891,1177.616,44.924,1187.385]
]
export function lonerganWalls(g){
 const f=new Frame(null)
 for(const [x,z,X,Z]of halls)g.rect(f,(x+X)/2,(z+Z)/2,X-x,Z-z)
 g.poly([...bow.flat(),lobbyX,1163.891,gymEnd,1163.891,gymEnd,1166.884])
 g.poly([...glazing.flat(),53.464,1140.595,40.973,1140.595])
 for(const [x,z]of posts)g.disc(x,z,.139)
 for(const z of piers)g.rect(f,48.524,z,.376,.417)
 for(const x of lockers)g.rect(f,x,1189.844,.313,.321)
 g.rect(f,22.768,1187.753,14.361,.712)
 g.rect(f,45.181,1171.386,.523,5.758)
 g.rect(f,45.181,1182.518,.523,8.229)
}

function curbRoof(f,x,z,X,Z,y,t=.166,c=white){
 const w=X-x,d=Z-z,a=(x+X)/2,b=(z+Z)/2
 f.box(a,y-t/2,b,w,t,d,c,M.STUCCO)
 for(const s of both){
  f.box(a,y+.092,b+s*(d-.093)/2,w,.215,.093,0x9a9282,M.METAL)
  f.box(a+s*(w-.093)/2,y+.092,b,.093,.215,d-.186,0x9a9282,M.METAL)
 }
}

// A shallow vault over a rectangular curb. The centre highlights on
// the two rows come from the skylight geometry, even in the far mesh.
function skylight(f,l,x,z){
 const q=f.sub(x,z,0,9.01),n=l===2?8:4
 q.box(0,.085,0,1.422,.239,2.811,0xc5bcb2,M.METAL,31)
 const p=(j,end)=>q.p(.655*Math.cos(pi*j/n),.196+.253*sin(pi*j/n),end*1.341)
 for(let i=0;i<n;i++){
  q.b.quad(p(i,1),p(i,-1),p(i+1,-1),p(i+1,1),0xd3dbd7,M.GLASS)
  for(const s of both)q.b.tri(q.p(0,.187,s*1.341),p(i,s),p(i+1,s),
    0xd6d8cf,M.GLASS,[0,0,s])
 }
 if(l)q.box(0,.461,0,.045,.033,2.776,white,M.METAL)
}
function upperGym(f,l){
 const w=gymEnd-west,d=gymFront-1140.595
 const q=f.sub(.5*(gymEnd+west),.5*(gymFront+1140.595))
 q.box(0,1.826,0,w,3.529,d,sand,M.STUCCO,15)
 q.box(0,6.255,0,w+.043,5.437,d+.043,cedar,M.SHAKE,15)
 q.box(0,3.554,0,w+.161,.215,d+.164,moss,M.PLANK,31)
 curbRoof(f,40.681,1140.27,72.526,1165.594,8.986,.169)
 q.box(0,8.925,d/2+.071,w+.492,.192,.731,0x95745b,M.METAL,61)
 for(const x of [45.822,53.315,60.918,68.183])for(const z of [1148.407,1154.381])skylight(f,l,x,z)
 // Butt joints and narrow rainwater heads around the long high wall.
 for(const [a,k,edge]of [[0,w,d],[pi,w,d],[A,d,w],[-A,d,w]]){
  const side=q.sub(0,0,a).sub(0,edge*.5)
  for(let j=0;j<=6;j++){
   const u=(j/6-.5)*(k-.284)
   if(l)side.box(u,6.244,.053,.046,5.388,.082,0x905e40,M.PLANK,13)
   if(l&&(j===0||j===6)){
    side.box(u,8.708,.086,.271,.314,.26,moss,M.METAL)
    side.pole(u,.164,.153,8.421,.056,moss,M.METAL,.056,6)
   }
  }
 }
 const wside=f.sub(west,1153.192,A)
 for(const x of [-10.157,8.524])glazedDoors(wside,l,x,.17,1.965,2.683)
 if(l)for(const x of [-8.827,7.124])sconce(wside,l,x,2.41)
 const north=f.sub(60.229,1140.595,pi)
 metalLight(north,l,0,.517,.033,12.757,2.667,10,1.97,sage,glass)
 const c=f.sub(57.874,gymFront)
 for(const x of [-8.837,6.764])glazedDoors(c,l,x,.167,1.853,2.539)
 if(l)for(const x of [-12.834,-2.901,2.387,11.407])sconce(c,l,x,2.293)
}

function shade(f,l){
 // A fan of unequal-width boards follows the curve of the lobby.
 const y=landing,b=f.b
 for(let i=0;i<apron.length-1;i++){
  const a=apron[i],c=apron[i+1],d=inner[i+1],e=inner[i]
  const p=([x,z],h)=>[x,h,z]
  b.quad(p(a,y),p(c,y),p(d,y),p(e,y),0xa17255,M.TIN)
  b.quad(p(e,y-.273),p(d,y-.273),p(c,y-.273),p(a,y-.273),moss,M.PLANK)
  for(const [start,end]of [[a,c],[d,e]]){
   const q=segment(b,...start,...end)
   q.box(0,y-.176,0,q.len+.012,.413,.142,dark,M.PLANK,63)
   if(l)q.box(0,y+.065,.035,q.len+.039,.084,.183,coping,M.METAL,63)
  }
  if(l)f.beam(p(a,y-.293),p(e,y-.293),.138,.109,sage,M.PLANK)
 }
 for(const [x,z]of posts){
  f.box(x,1.746,z,.2,3.241,.2,dark,M.PLANK,15)
  f.box(x,.493,z,.318,.793,.318,stone,M.CONCRETE,31)
  if(l){
   f.box(x,3.143,z,.437,.267,.427,sage,M.PLANK)
   for(const s of both)f.beam([x,2.79,z],[x+s*.623,3.242,z],.094,.096,moss,M.PLANK)
  }
 }
}
function arcade(b,l,pts,y,top,c,material){
 // The exterior is to the left of each segment in the local +z view.
 for(let j=1;j<pts.length;j++){
  const q=segment(b,...pts[j-1],...pts[j])
  q.front(0,(top+y)/2,0,q.len,top-y,c,material)
  if(l)q.box(-q.len/2,(top+y)/2,.032,.064,top-y,.097,dark,M.METAL,13)
 }
}
function lobby(f,l){
 const b=f.b,door=f.sub(85.602,lobbyZ)
 f.box(82.268,1.981,1150.004,18.748,3.861,21.482,sand,M.STUCCO,15)
 f.box(72.591,1.959,1145.39,9.174,3.805,13.435,sand,M.STUCCO,11)
 f.box(85.665,2.009,1158.453,12.718,3.933,4.571,forest,M.METAL,13)
 f.box(91.613,2.576,1154.226,1.738,5.024,4.252,sand,M.STUCCO,13)
 f.box(75.617,2.072,1161.441,7.411,4.046,5.311,sand,M.STUCCO,12)
 f.box(81.802,4.574,1145.829,18.612,1.423,13.213,cedar,M.SHAKE,15)
 f.box(85.597,4.728,1158.398,12.897,1.15,4.477,cedar,M.SHAKE,15)
 for(const [x,z,X,Z,h,c] of [
  [72.283,1138.719,91.29,1152.51,5.416,0xab755c],
  [78.935,1156.058,92.36,1160.798,5.379,0xab7358],
  [72.293,1152.511,92.467,1156.056,3.962,white]
 ])curbRoof(f,x,z,X,Z,h,.21,c)
 for(const x of [80.331,85.538,90.739])roofPlant(f,l,x,1154.372,3.951,2.464,1.749,1.528)
 // From the field, a low glazed bay projects in front of the gym.
 const pts=[...glazing].reverse()
 arcade(b,l,pts,.151,3.287,glass,M.GLASS)
 const shape=[...glazing.flat(),53.464,1140.595,40.973,1140.595]
 b.poly([shape],3.443,0xb69275,M.STUCCO)
 arcade(b,l,pts,3.233,3.451,moss,M.METAL)
 for(let i=1;i<glazing.length;i++){
  const q=segment(b,...glazing[i],...glazing[i-1])
  if(l)for(const y of [.335,2.529])q.box(0,y,.031,q.len,.082,.101,dark,M.METAL,49)
 }
 f.box(41.028,1.761,1138.531,.11,3.383,4.076,moss,M.METAL)
 f.box(53.42,1.755,1139.217,.113,3.337,2.794,sand,M.STUCCO)
 // The curved bay is solid above the walkway and glazed around the corner.
 arcade(b,l,bow,.115,3.346,sand,M.STUCCO)
 arcade(b,l,bow,3.346,5.431,cedar,M.SHAKE)
 arcade(b,l,bow,5.431,5.561,coping,M.METAL)
 const curve=[...bow.flat(),lobbyX,1156.334,72.402,1156.334]
 b.poly([curve],5.551,0x85867f,M.TIN)
 f.box(72.103,2.799,1164.428,.602,5.427,4.947,sand,M.STUCCO,13)
 f.box(75.71,4.75,1156.617,6.798,1.681,.541,cedar,M.SHAKE,15)
 f.box(76.15,4.469,1160.25,6.307,2.046,7.55,sand,M.STUCCO,12)
 metalLight(door,l,0,.166,.054,12.71,3.224,11,2.286,forest,0x3c5359)
 for(const u of [-2.628,.191])glazedDoors(door.sub(u,.069),l,0,.17,2.217,2.632)
 for(const s of both){
  door.box(s*6.298,1.85,.149,.247,3.426,.296,cedar,M.SHAKE,29)
  if(l)sconce(door.sub(5.649*s,.118),l,0,2.644)
 }
 door.box(0,3.654,.288,13.106,.595,1.064,dark,M.PLANK)
 if(l){
  inscription(door,3.468,3.788,.849,3.229,.196,'JOAN Z. LONERGAN',chalk)
  inscription(door,3.468,3.557,.851,4.693,.208,'FITNESS AND ATHLETIC CENTER',chalk)
 }
 const eastWall=f.sub(91.645,1152.546,-A)
 metalLight(eastWall,l,6.261,.866,.053,9.611,2.357,8,1.762)
 glazedDoors(eastWall.sub(-4.72,.41),l,0,.17,2.075,2.516)
 const range=f.sub(81.891,1139.263,pi)
 metalLight(range,l,0,.773,.021,16.522,2.373,12,1.853)
 shade(f,l)
}

function lockersRun(q,l,w,h,count){
 const door=w/count
 q.box(0,.229+h/2,.259,w,h,.523,0x7e796a,M.METAL,29)
 if(!l)return
 for(let i=0;i<count;i++){
  const x=(i+.5-count/2)*door
  q.front(x,.229+h/2,.527,door-.021,h-.017,i%4===2?0x9d9b89:0xb1a996,M.METAL)
  q.box(x+door*.282,1.048,.55,.038,.101,.049,0x564f47,M.METAL,29)
  if(l===2)for(const height of [.373,.438,h+.045,h+.106])
   q.front(x,height,.539,door*.664,.021,0x645d4c,M.MATTE)
 }
}

function trellis(f,l){
 // Deep beams on rectangular concrete piers. The smaller roof turns
 // along the locker wall south of the main gallery entrance.
 for(const z of piers){
  f.box(48.524,1.905,z,.376,3.564,.417,concrete,M.GROUND_FACE,15)
  f.box(46.845,3.663,z,4.702,.333,.255,dark,M.PLANK)
  if(l){
   f.box(48.524,3.381,z,.541,.185,.553,0x7b725d,M.CONCRETE,61)
   f.beam([48.515,3.275,z],[47.771,3.613,z],.133,.115,pine,M.PLANK)
  }
 }
 for(const x of [45.547,48.518])f.box(x,3.538,1178.607,.216,.421,22.919,olive,M.PLANK)
 f.box(46.857,3.906,1178.607,4.398,.108,22.897,moss,M.PLANK)
 if(l)for(let i=0;i<33;i++)f.box(46.898,3.944,1167.249+i*.703,4.577,.147,.12,coping,M.PLANK,29)
 for(const x of lockers){
  f.box(x,1.901,1189.844,.313,3.563,.321,concrete,M.GROUND_FACE,15)
  f.box(x,3.693,1188.739,.168,.313,3.173,dark,M.PLANK)
 }
 f.box(22.737,3.701,1189.859,15.016,.306,.135,olive,M.PLANK)
 if(l)for(let i=0;i<24;i++)f.box(15.321+i*.646,3.903,1188.72,.135,.144,3.136,moss,M.PLANK,29)
}
function arts(f,l){
 const z=1177.676
 f.box(29.593,2.829,z,28.584,5.512,19.426,block,M.GROUND_FACE,15)
 for(const [v,d]of [[1171.279,6.625],[1182.5,9.769]]){
  f.box(44.394,2.833,v,1.063,5.517,d,block,M.GROUND_FACE,7)
 }
 for(const Z of piers)for(const x of [15.303,44.871])
  f.box(x,2.811,Z,.414,5.486,.471,concrete,M.GROUND_FACE,15)
 for(let i=0;i<9;i++)for(const Z of [1167.953,1187.384])
  f.box(15.419+3.665*i,2.811,Z,.412,5.486,.384,concrete,M.GROUND_FACE,15)
 curbRoof(f,14.619,1166.807,45.451,1188.012,5.519)
 f.box(28.441,6.241,1172.905,12.587,1.727,11.059,block,M.GROUND_FACE,15)
 curbRoof(f,21.951,1166.91,34.876,1178.529,7.104)
 const gallery=f.sub(43.889,1176.098,-A)
 glazedDoors(gallery,l,0,.173,2.469,2.635)
 metalLight(gallery,l,0,2.847,.032,2.716,.557,4)
 const q=f.sub(44.928,z,-A)
 lockersRun(q.sub(6.292,0),l,5.699,1.609,13)
 lockersRun(q.sub(-4.824,0),l,8.214,1.609,19)
 lockersRun(f.sub(22.747,1187.387),l,14.298,1.609,33)
 for(let i=0;i<5;i++){
  const x=21.892+3.223*i
  metalLight(f.sub(x,1187.4),l,0,3.819,.027,2.802,1.167,3,.729)
 }
 const side=f.sub(15.306,z,A)
 glazedDoors(side,l,-6.175,.147,1.929,2.719)
 if(l){
  for(const u of [-7.533,-4.729,7.291])sconce(side,l,u,2.461)
  for(const s of both)metalLight(f.sub(28.466,s===1?1178.444:1167.369,s===1?0:pi),l,0,5.883,.025,9.719,1.003,7)
  gallery.box(0,3.707,.037,2.946,.427,.097,dark,M.METAL)
  inscription(gallery,0,3.713,.103,2.834,.203,'ANITA SEIPP GALLERY',chalk)
  const plate=f.sub(48.633,1175.996,-A)
  plate.box(0,3.586,.051,6.353,.432,.121,dark,M.PLANK)
  inscription(plate,0,3.58,.129,6.154,.207,'LEONARD ELY FINE ARTS CENTER',chalk)
 }
 trellis(f,l)
}
export function lonergan(b,_,l){
 const f=new Frame(b)
 upperGym(f,l)
 lobby(f,l)
 arts(f,l)
}
