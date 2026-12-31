// The narrow southbound drive at the old end of Ash Street. On the
// Mayfield side a short diagonal row turns west under the trees.
import {M,pi,rng} from './palette.js'
import {backApron} from './calCambridgeService.js'
import {fleet} from './calWestGrantParking.js'
import {yard} from './calGrantSouthPaving.js'
import {ring} from './willowApproachCraft.js'
import {sign} from './atlas.js'
import {curb} from './calBirchGardens.js'
import {paint} from './motors.js'
import {tuft,bush} from './garden.js'

const road=.134,pave=.149,soil=.158
const lines=0xd3c7ae,brick=0x876043
const floors=[
 [[-56.969,-92.329,-54.785,-92.17,-30.097,-92.175,-30.097,-64.238,
   -41.719,-64.24,-43.38,-60.477,-55.324,-59.871,-56.969,-59.538],pave,0xaf9e85,M.CONCRETE],
 [[-56.968,-60.168,-44.094,-60.546,-44.042,-63.454,-30.152,-63.927,-30.172,-92.166,
   .103,-92.167,.214,-58.267,-18.285,-58.698,-24.667,-58.383,-25.009,-56.284,
   -56.962,-56.091],road,0x777269,M.ROAD],
 [[-15.719,-91.197,-15.729,-92.177,.112,-92.168,.125,-90.587,-1.289,-90.593,-1.289,-91.086,
   -9.379,-91.051,-9.388,-90.58,-13.113,-90.561,-13.131,-91.191],pave,0xb3a590,M.CONCRETE],
 [[-45.428,-64.331,-39.479,-64.094,-39.447,-59.357,-42.473,-58.618,-45.425,-59.227],soil,0x6e5438,M.SOIL],
 [[-35.25,-64.062,-32.69,-64.107,-32.563,-61.354,-35.167,-61.083],soil,0x694f38,M.SOIL],
 [[-56.967,-86.371,-55.321,-86.373,-55.323,-84.339,-56.966,-84.348],soil,0x6f543c,M.SOIL],
 [[-19.386,-92.069,-18.137,-91.954,-15.63,-91.973,-15.654,-89.337,-17.324,-89.434,-19.181,-91.033],.187,0x82684a,M.SOIL],
 [[-30.064,-92.113,-28.716,-92.111,-28.121,-91.499,-29.931,-90.821],.181,0x84644b,M.SOIL],
 [[-33.041,-64.144,-30.262,-64.123,-30.284,-63.123,-32.976,-63.121],pave,0xab9f88,M.CONCRETE],
 [[-53.249,-60.428,-47.565,-60.431,-47.568,-59.444,-53.253,-59.447],.153,0xa69d88,M.CONCRETE],
 // The southern edge joins the 414 parking surface, the small inset by
 // its service stair, and the wall at 406. Peral carries on at the west.
 [[-63.264,-51.109,-56.92,-51.118,-56.92,-56.131,-24.969,-56.321,-24.561,-58.489,
   -18.292,-58.727,.391,-58.327,.391,-44.304,-15.066,-44.303,-15.066,-48.711,
   -37.454,-48.678,-37.455,-48.756,-59.415,-48.751,-59.412,-46.371,-63.294,-46.371],.133,0x76726a,M.ROAD],
 [[-54.648,-53.631,-51.521,-52.833,-51.366,-49.361,-54.724,-49.264],soil,0x654f39,M.SOIL],
 [[-43.633,-53.926,-41.369,-53.72,-41.421,-51.398,-43.788,-51.294],soil,0x71573f,M.SOIL],
 [[-25.123,-54.743,-20.281,-54.574,-20.187,-49.083,-25.719,-48.891],soil,0x745f41,M.SOIL]
]

const spaces=[
 [-27.245,-89.743,-.633,9,3.317,[[0,11,2],[1,2,6],[3,0,0],[5,3,10],[8,8,1]]],
 [-17.991,-87.036,.582,8,3.161,[[0,0,6],[3,4,5],[5,8,7],[6,1,1],[7,6,7]]]
]
const rear=[[-11.236,1,0],[-8.557,11,11],[-5.832,6,10],[-3.09,0,1]]
const parked=[[-11.978,-48.565,1.388,4,0xe8e3d9,.133]]
const r=rng(407437)
for(let [x,z,a,,step,list]of spaces)for(let [i,k,c]of list){
 const u=x+r.b(-.061,.061),v=z+i*step+r.b(-.056,.056)
 parked.push([u,v,(a<0?pi+a:a)+r.b(-.027,.027),k,paint[c],road])
}
for(let [x,k,c]of rear)parked.push([x,-61.964,-pi/2+r.b(-.018,.018),k,paint[c],road])
export const driveCars=fleet(parked)

function marks(f,l){
 for(let [x,z,a,n,step]of spaces)for(let j=0;j<=n;j++){
  const q=f.sub(x,z+(j-.5)*step,a),w=j===0||j===n?4.919:5.061
  q.flat(0,road+.004,0,w,.079,lines,M.WHITELINE)
 }
 for(let x of [-12.57,-9.899,-7.184,-4.478,-1.744])
  f.flat(x,road+.005,-61.851,.078,5.091,lines,M.WHITELINE)
 const q=f.sub(-22.424,-89.313)
 q.flat(0,road+.004,.118,.174,2.458,lines,M.WHITELINE)
 q.b.poly([ring(q,[-.494,.756,.016,1.943,.487,.756])],road+.008,lines,M.WHITELINE)
 if(!l)return
 for(let [u,v]of [[-11.273,-64.089],[-8.538,-64.103],[-5.861,-64.112],[-3.101,-64.129]]){
  f.box(u,.191,v,1.745,.129,.145,0xbbb09a,M.CONCRETE,31)
  for(let s of [-1,1])f.pole(u+s*.621,v,.25,.017,.034,0x70685d,M.METAL,.033,5)
 }
}
function patch(f,l,g){
 frontage(f,l,g)
 lane(f,l,g)
 backApron(f,l,g)
 if(g)return driveCars.occupy(g)
 marks(f,l)
 const R=rng(25409)
 for(let i=0;i<5;i++)bush(f,-44.407+i*1.003,.158,-59.957,.636,R.b(.523,1.216),R.pick([0x576339,0x48542d]),R,l)
 if(!l)return
 for(let [u,v]of [[-43.709,-59.268],[-33.954,-62.292],[-56.664,-85.242]]){
  for(let t=0;t<8;t++)tuft(f,u+.379*Math.cos(t*.798),.158,v+.458*Math.sin(t*.798),.291,R.b(.152,.39),R.pick([0x6d6d36,0x556233]),R)
 }
 for(let j=0;j<16;j++)f.flat(-56.194,.152,-91.897+j*1.973,1.472,.017,0x8d7d63,M.CONCRETE)
}
const lights=[[-50.498,-60.018],[-19.47,-59.126]]
function lane(f,l,g){
 for(let [x,z]of lights){
  if(g){g.post(f,x,z,.212);continue}
  const q=f.sub(x,z),metal=0x8e8a7b
  q.pole(0,0,.128,.921,.207,0xbab6a5,M.CONCRETE,.193,9,false)
  q.pole(0,0,1.041,5.369,.077,metal,M.METAL,.052,8,false)
  q.box(0,6.397,0,1.356,.134,.141,metal,M.METAL)
  for(let s of [-1,1]){
   q.box(s*.65,6.431,0,.537,.185,.342,0x807f74,M.METAL)
   if(l)q.box(s*.65,6.326,0,.434,.042,.263,0xe7d3af,M.GLOW,47)
  }
 }
 for(let [x,z,a,c]of [[-52.64,-60.091,-.026,0x75776a],[-18.755,-59.552,-.102,0x42523d]]){
  const q=f.sub(x,z,a)
  if(g){g.rect(q,0,0,1.063,.523);continue}
  q.box(0,.209,0,1.098,.167,.609,0x9d9988,M.CONCRETE,31)
  q.box(0,.922,0,.982,1.308,.454,c,M.METAL,31)
  q.box(0,1.582,0,1.012,.076,.544,c,M.METAL)
  if(l)for(let s of [-1,1]){
   q.box(.238*s,.956,.23,.433,1.154,.049,0x65695d,M.METAL,29)
   q.box(.104*s,.901,.272,.06,.217,.04,0x929489,M.METAL)
   q.front(.243*s,1.354,.259,.196,.088,0xc0bb9f,M.MATTE)
   if(l===2)for(let j=0;j<6;j++)q.front(.239*s,.451+.034*j,.267,.243,.012,0x45473e,M.METAL)
  }
 }
 for(let [u,v]of [[-53.528,-59.894],[-51.785,-59.974],[-17.81,-59.412]]){
  if(g){g.post(f,u,v,.065);continue}
  f.pole(u,v,.126,.866,.068,0x827d6f,M.METAL,.067,8)
  if(l)f.pole(u,v,.748,.087,.073,0xafa392,M.METAL,.072,8)
 }
 for(let [x,z,a,c]of [[-49.739,-59.945,-.08,0x456677],[-48.885,-59.897,.137,0x344d62],[-48.073,-59.911,.124,0x355e4d]]){
  const q=f.sub(x,z,a,.154)
  if(g){g.rect(q,0,0,.648,.761);continue}
  q.box(0,.573,0,.619,.967,.718,c,M.MATTE)
  q.box(0,1.071,.014,.657,.088,.771,0x394c45,M.MATTE)
  if(l){
   q.front(0,.743,.365,.237,.157,0xb5b59f,M.MATTE)
   q.box(0,1.077,.401,.201,.052,.039,c,M.MATTE)
  }
  for(let s of [-1,1])q.pipe([s*.258,.104,-.292],[s*.345,.104,-.292],.105,0x383638,M.MATTE,.105,7)
 }
}

function frontage(f,l,g){
 for(let i of [6,7])curb(f,g,floors[i][0],.136)
 const p=f.sub(-29.263,-91.732,pi-.207)
 if(g){g.rect(p,0,0,1.353,.144);return}
 p.box(0,.723,0,1.42,.527,.113,brick,M.PLANK)
 for(let s of [-1,1])p.box(.498*s,.478,-.054,.071,.629,.079,0x745039,M.PLANK,31)
 if(l){
  sign(p,0,.843,.063,1.144,.083,'415 CAMBRIDGE',0xe5d4ac,'Sans',700,2)
  sign(p,0,.713,.064,1.097,.061,'TENANT PARKING',0xe7d2ac,'Sans',600,1)
  p.front(0,.598,.061,.946,.014,0xcdaf86,M.MATTE)
 }
 const R=rng(415)
 for(let i=0;i<5;i++)tuft(p,.261*(i-2),.253,.117,.184,R.b(.155,.348),0x7c803e,R)
 for(let j=0;j<9;j++)tuft(f,-16.842+.637*Math.cos(j*.674),.258,-91.281+.641*Math.sin(j*.674),.277,R.b(.111,.327),R.pick([0x6c793d,0x5e672c]),R)
}
export const drive=yard(floors,patch)
