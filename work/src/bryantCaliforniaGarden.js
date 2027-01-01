// Front court of 2257 Bryant. The gap in the slatted wall is just
// north of the driveway gate. Flagstones turn around a low return
// to the raised, sheltered entry under the white gable.
import {Frame,inside} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {bush,tuft} from './garden.js'
import {clearBed} from './emersonWalkGates.js'
import {bryantHouse} from './bryantCalifornia2257.js'
import {bryantGarage,garageWalls,motorCourtEnd} from './bryantCaliforniaGarage.js'
import {bryantFountain,fountainWalls} from './bryantCaliforniaWater.js'
import {bunch} from './bryantNeighborsGrass.js'

const plank=0xcdbba8,coping=0xc1af9e,slate=0x5d5549,steel=0x3e3d39
const stone=0xd1c8bc,grout=0x705f48,loam=0x624d3a,cedar=0x8c6149
const green=0x455d35,short=0x758535
const apron=2484.325,slab=.145,wallX=179.643
const drive=[178.852,2482.824,180.245,2482.824,180.245,2482.972,
 203.546,2482.972,203.546,2480.63,204.512,2480.63,204.512,2477.886,
 205.674,2477.886,205.674,2482.301,motorCourtEnd,2482.301,motorCourtEnd,2485.786,178.852,2485.786]
const path=[178.853,2480.472,180.434,2480.472,180.434,2479.047,181.961,2479.047,
 184.164,2478.481,184.164,2479.958,182.103,2480.403,181.683,2480.403,181.683,2481.784,
 178.853,2481.784]
// The landing continues under the whole lower window. Two flights
// serve it, one off the angled front walk and one from the drive.
// Keep all joints on the walking axes so the character and the
// visible lip of each tread change height at the same point.
const stairs=[
 [184.164,2478.437,184.575,2480.283,.255],
 [184.575,2478.437,184.994,2480.283,.366],
 [184.994,2474.421,186.283,2482.212,.477],
 [186.283,2479.852,187.986,2482.212,.477],
 [187.986,2481.93,190.782,2482.212,.477],
 [184.994,2482.212,190.782,2482.572,.366],
 [184.994,2482.572,190.782,2482.974,.255]
]
function terrace(f,l){
 for(const [i,[x,z,X,Z,y]] of stairs.entries()){
  const width=X-x,depth=Z-z,u=(x+X)/2,v=(z+Z)/2
  // Side faces shared with the next slab are buried. The coping
  // stops at the joint, without overlapping the adjacent tread.
  const sides=[11,11,11,3,7,13,13][i]
  f.box(u,(y+.033)/2,v,width,y-.137,depth,coping,M.CONCRETE,sides)
  f.box(u,y-.026,v,width,.052,depth,stone,M.CONCRETE,sides|16)
 }
 if(!l)return
 const cut=(x,z,w,d)=>f.flat(x,.479,z,w,d,0x857766,M.CONCRETE)
 for(let i=1;i<=6;i++)cut(185.635,2474.421+i*1.057,1.276,.01)
 cut(185.677,2481.383,1.343,.01)
 for(let i=0;i<3;i++){
  const x=186.287+1.497*i
  cut(x,i===0?2481.073:2482.082,.009,i===0?2.265:.247)
  f.flat(x,.368,2482.393,.009,.357,slate,M.CONCRETE)
  f.flat(x,.257,2482.775,.009,.394,slate,M.CONCRETE)
 }
}
function grade(x,z){
 for(let [a,b,c,d,h] of stairs)if(x>=a&&x<=c&&z>=b&&z<=d)return h
 if(inside(x,z,path)||inside(x,z,drive))return slab
 if(x>=204.43&&z>=2471.92&&x<=210.153&&z<=2477.894)return slab
 return null
}

function slats(f,l,w,gate=false){
 const y=.201,h=1.079
 if(!l){f.box(0,y+h/2,0,w,h,.092,plank,M.PLANK);return}
 const R=rng(w*13+f.z)
 for(let j=0;j<8;j++){
  const v=y+(j+.5)*h/8
  f.box(0,v,.003,w-.009,h/8-.011,.044,tint(plank,R.b(.963,1.041)),M.PLANK)
  if(l===2&&gate)for(let s of [-1,1])f.disk(s*(w/2-.046),v,.026,.007,.007,slate,M.IRON,5)
 }
 const n=gate?1:Math.max(1,Math.round(w/1.62))
 for(let i=0;i<=n;i++)f.box((w-.094)*(i/n-.5),.686,-.069,.077,1.151,.081,gate?steel:coping,M.PLANK)
 if(!gate)return
 for(let v of [.226,1.247]){
  f.box(0,v,-.067,w-.119,.045,.052,steel,M.IRON)
  f.box(w/2-.065,v,.033,.142,.073,.025,steel,M.IRON)
  f.pole(w/2-.013,.063,v-.061,.131,.018,steel,M.IRON,.018,6)
 }
 f.box(-w/2+.051,.897,.038,.049,.106,.031,steel,M.IRON)
 f.box(-w/2+.083,.912,.074,.129,.031,.049,steel,M.IRON)
}

function gardenWall(f,l,g){
 const face=f.sub(wallX,0,pi/2)
 for(const [a,b,gate] of [[2471.323,2472.638,true],[2472.658,2480.469,false],
                          [2481.785,2482.791,false],[2482.812,2485.865,true],[2485.884,2486.311,false]]){
  const q=face.sub((a+b)/2,0)
  if(g)g.rect(q,0,-.035,b-a,.159,.022)
  else slats(q,l,b-a,gate)
 }
 for(const [x,z,w,d] of [[181.917,2481.526,.161,2.059],[183.494,2482.487,2.936,.141],
                         [180.313,2471.379,1.315,.151],[184.933,2476.396,.116,4.034]]){
  if(g){g.rect(f,x,z,w,d,.029);continue}
  const lip=x===184.933,y=lip?.531:1.346
  f.box(x,(y+.104)/2,z,w,y-.104,d,0xc9bcaa,M.STUCCO,31)
  if(l)f.box(x,y+.022,z,w+.027,.052,d+.027,stone,M.CONCRETE,31)
 }
 // The low L-shaped return at the end of the lawn meets the
 // fountain on the west side of the court.
 for(const [x,z,w,d,y]of [[182.144,2472.925,2.535,.871,.733],[181.227,2474.217,.697,1.706,.762]]){
  if(g)g.rect(f,x,z,w,d,.024)
  else{
   f.box(x,(y+.047)/2,z,w,y-.151,d,0xc4b9a8,M.STUCCO,15)
   f.box(x,y-.029,z,w+.012,.058,d+.012,stone,M.LIMESTONE,31)
  }
 }
 // Low side gates of the front court, with wood boards along the drive.
 for(const [x,z,w,h,angle] of [[185.964,2472.581,2.49,1.757,pi/2],
     [195.51,2486.283,31.618,1.528,0],[211.498,2478.822,14.93,1.722,pi/2]]){
  const q=f.sub(x,z,angle)
  if(g){g.rect(q,0,0,w,.12,.034);continue}
  q.box(0,.126+h/2,0,w,h,.07,cedar,M.PLANK)
  if(!l)continue
  for(let v of [.325,h-.105])q.box(0,v,0,w-.052,.109,.134,tint(cedar,.855),M.PLANK)
  const n=Math.round(w/1.95)
  for(let i=0;i<=n;i++)q.box((w-.087)*(i/n-.5),.134+h/2,0,.09,h+.042,.155,cedar,M.PLANK)
  if(l===2&&w<3)for(let u=-w/2+.162;u<w/2;u+=.164)q.front(u,.126+h/2,.039,.012,h,tint(cedar,.63))
 }
}

function court(f,l){
 const b=f.b
 b.poly([drive],slab-.009,0x706b5d,M.GRAVEL)
 f.flat(179.55,slab-.002,apron,1.396,2.832,stone,M.CONCRETE)
 const rand=rng(3470)
 const paver=(x,z,w,d)=>f.flat(x,slab,z,w,d,tint(stone,rand.b(.947,1.035)),M.CONCRETE)
 // The broad approach is split into offset light paving strips.
 // Joints stop short on alternate sides.
 for(let i=0;i<15;i++){
  const x=181.013+i*1.547,s=i%2?1:-1
  paver(x,2484.379+s*.697,1.424,1.398)
  paver(x+s*.032,2484.379-s*.697,1.524,1.371)
 }
 // Final pair at the garage seal and the cut-in around the return.
 paver(204.296,2484.376,1.464,2.781)
 paver(204.293,2482.642,1.448,.589)
 paver(204.61,2481.458,2.104,1.642)
 paver(205.069,2479.217,1.082,2.581)
 if(l){
  f.flat(204.826,slab+.003,2484.092,.087,2.902,0x423e38,M.METAL)
  if(l===2)for(let i=0;i<26;i++)
   f.flat(204.826,slab+.005,2482.669+i*.112,.091,.019,0x887e6d,M.METAL)
 }
 f.flat(207.292,slab,2474.907,5.721,5.974,stone,M.CONCRETE)
 if(l)for(let j=1;j<5;j++){
  f.flat(204.431+j*1.144,slab+.001,2474.907,.012,5.968,grout,M.CONCRETE)
  f.flat(207.292,slab+.001,2471.922+j*1.194,5.719,.012,grout,M.CONCRETE)
 }
 f.flat(183.37,.116,2475.924,3.119,6.352,0x798e54,M.GRASS)
 b.poly([path],slab-.009,0x52613f,M.GRASS)
 const p=f.sub(181.153,2479.698,-.213)
 // Four slabs from the public walk, a short turn and then the flight.
 for(let i=0;i<4;i++)paver(179.219+.713*i,2481.136,.648,1.284)
 for(let i=0;i<2;i++)paver(181.041,2480.112-.59*i,1.17,.539)
 for(let i=0;i<4;i++)p.flat(.818+i*.625,slab,.039,.538,1.314,tint(stone,rand.b(.94,1.024)),M.CONCRETE)
 terrace(f,l)
}

function planting(f,l){
 const R=rng(2257)
 f.flat(179.234,.115,2476.572,.686,7.758,loam,M.SOIL)
 f.flat(180.774,.114,2475.739,2.013,6.264,loam,M.SOIL)
 f.flat(183.208,.114,2481.269,2.407,2.138,loam,M.SOIL)
 f.flat(197.157,.114,2482.462,12.668,.933,loam,M.SOIL)
 const plant=(x,z,r,h,c)=>bush(f,x,.114,z,r,h,c,R,l)
 // Pairs of dark upright shrubs frame the glass without obscuring
 // the clear opening. The younger plants on the outside stay low.
 for(let z of [2473.52,2474.613,2475.587,2476.732,2477.829,2478.944]){
  const x=180.319+R.b(-.033,.034)
  plant(x,z,R.b(.247,.303),R.b(1.658,1.965),R.pick([green,0x597334,0x3d5b39]))
 }
 plant(181.149,2478.319,.417,1.442,0x56743c)
 plant(183.194,2481.133,.537,1.372,0x50703c)
 plant(184.217,2481.713,.498,.619,0x729047)
 for(let i=0;i<5;i++)bunch(f,l,182.432+i*.441,2481.96-i*.125,.292,.413,0x888047)
 // The small square recess off the angled walk.
 f.flat(182.85,.119,2478.431,.587,.595,0xad9e86,M.AGGREGATE)
 f.flat(182.85,.121,2478.431,.442,.439,loam,M.SOIL)
 bunch(f,l,182.85,2478.431,.218,.232,0x7e8a43)
 for(let i=0;i<11;i++)
  plant(191.511+i*1.043,2482.451,R.b(.49,.638),R.b(.326,.759),R.pick([short,green,0x779261]))
 for(let i=0;i<5;i++)plant(210.923,2472.065+i*1.744,.687,R.b(1.783,2.637),R.pick([green,0x58784a]))
 for(let i=0;i<5;i++)plant(191.242+i*1.911,2485.983,.837,R.b(1.994,2.776),0x7e9142)
 if(!l)return
 for(let i=0;i<18;i++){
  const z=2472.954+i*.414
  tuft(f,179.251+R.b(-.105,.073),.117,z,R.b(.331,.619),R.b(.153,.344),R.pick([short,0x699248,0x828942]),R)
 }
 for(let z of [2481.965,2482.299,2482.67])tuft(f,179.223,.117,z,.726,.504,0xb8a659,R)
}

export const house2257={
 id:48106,extent:[178.833,2471.906,210.168,2485.802],grade,
 prepare(data){clearBed(data,178.761,2471.204,211.721,2486.431)},
 draw(b,row,l){
  const f=new Frame(b)
  bryantHouse(f,row,l)
  bryantGarage(f,l)
  bryantFountain(f,l)
  court(f,l)
  gardenWall(f,l,null)
  planting(f,l)
 },
 walls(g,row){
  const f=new Frame(null)
  g.poly(row[4])
  garageWalls(g)
  fountainWalls(f,g)
  g.rect(f,185.592,2474.392,1.289,.127,.023)
  g.rect(f,184.928,2481.234,.112,1.863,.023)
  g.drives.push({id:48106,f:f.sub(176.159,apron,pi/2),drive:[0,0,3.063],ds:0})
  for(let x of [186.047,190.683])g.post(f,x,2482.033,.087)
  gardenWall(f,0,g)
 }
}
