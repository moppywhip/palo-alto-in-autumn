// @ts-check
/** @import {Batch,Frame} from './mesh.js' */
/** @import {Obstacles} from './obstacles.js' */
/** @import {Detail,Material} from '../types/geometry.js' */
import {M,pi,rng} from './palette.js'
import {mountedBasket} from './calOxfordNorthHoop.js'
import {span} from './willowApproachCraft.js'
import {fence,cart} from './calYaleEastBlockDetail.js'
import {hedge} from './calYaleLots.js'
import {bush} from './garden.js'
import {home,lane,iron,middlefield,driveHalf,court,wall,bead,pale,metal,oak,stone} from './lowellIvoryPlan.js'
import {gable} from './lowellIvoryRoof.js'
import {casements} from './lowellIvoryJoinery.js'

const base=home(null),west=2.903,east=9.152,back=-15.755,fore=-10.199
const gateX=17.446,a=court-driveHalf,b=court+driveHalf
/** @param {number} x @param {number} X @param {number} z @param {number} Z
 * @param {number} y @param {number} c @param {Material} m */
function slab(x,X,z,Z,y,c,m){
 lane.put(base,[x,z,X,z,X,Z,x,Z],y,c,m)
}
// The garage lines up with the opening in the roadside fence. Taper
// the driveway into a shallow court instead of extending through the lot.
lane.put(base,[east-.072,back-.45,13.782,back-.311,17.398,-15.74,
 20.587,-15.788,23.681,a,
 middlefield(a)+.004,a,middlefield(b)+.004,b,22.415,b,20.082,-11.406,19.941,-9.558,
 17.554,-9.51,gateX,-11.27,12.781,-9.894,
 9.077,-9.884],.15,0xbcae96,M.CONCRETE)
slab(1.475,24.442,-29.896,-15.483,.112,0x748346,M.GRASS)
slab(2.066,23.791,-29.709,-27.246,.126,0x704d36,M.SOIL)
slab(19.698,24.897,-29.948,-15.539,.121,0x644833,M.SOIL)
slab(16.716,23.022,-25.285,-20.429,.143,0xb6a084,M.AGGREGATE)
slab(15.689,23.419,-20.431,-15.927,.154,0xb09173,M.TRAVERTINE)
slab(20.431,24.944,-11.554,3.321,.129,0x735239,M.SOIL)
const boundary=[
 // The two large crowns at the back straddle the lot line. Run
 // the fence behind the nearer stem and in front of the far one.
 [1.463,-29.976,23.831,-29.481,1.834,0x735c43],
 [1.469,3.034,2.95,3.045,1.789,0x76533b],
 [19.021,-2.511,23.688,-2.536,1.848,0x6b513c]
]
const hedges=[
 [2.038,-17.193,2.082,-28.611,1.061,2.437],
 [2.818,-28.832,21.369,-28.87,1.224,1.697],
 [22.419,-27.595,22.483,-21.031,1.482,2.694],
 [24.423,-28.84,24.444,-15.911,.764,.928],
 [24.386,-10.796,24.364,3.031,.838,1.338],
 [21.035,-9.987,23.971,-10.774,1.188,1.44],
 [1.998,-14.672,1.908,-3.646,.683,1.971]
]
/** @param {Frame} f @param {Detail} l */
function building(f,l){
 const q=f.sub(0,0,-pi/2)
 gable(q,l,[[-fore-.181,3.188],[12.991,5.492],[-back+.181,3.278]],east,west,.181)
 const t=q.sub(12.982,east)
 t.box(0,1.454,.035,4.821,2.658,.116,oak,M.PLANK,15)
 t.front(0,1.436,.097,4.608,2.558,pale,M.PLANK)
 for(const s of [-1,1])t.box(s*2.339,1.43,.098,.118,2.622,.178,bead,M.PLANK,13)
 t.box(0,2.786,.104,4.922,.151,.221,bead,M.PLANK,61)
 if(l)for(let row=0;row<4;row++){
  const y=.496+row*.619
  t.front(0,y,.104,4.546,.602,wall,M.PLANK)
  for(let j=0;j<6;j++){
   const x=(j-2.5)*.747
   t.front(x,y,.111,.679,.484,pale,M.PLANK)
   t.front(x,y,.119,.599,.407,row===3?0x455253:0xe2dfcd,row===3?M.WINDOW:M.PLANK)
   if(row===3)t.front(x,y,.124,.036,.421,bead,M.PLANK)
  }
 }
 t.box(0,1.433,.147,.059,2.522,.045,bead,M.PLANK,13)
 t.box(0,2.982,.298,.061,.917,.066,iron,M.METAL,31)
 t.beam([0,2.801,.218],[0,3.388,.347],.074,.042,metal,M.METAL)
 t.box(0,3.589,.166,.172,.094,.357,iron,M.METAL,61)
 mountedBasket(t.sub(0,.39,0,.01),l)
 for(const x of [4.329,7.439]){
  casements(f.sub(x,fore,0,1.896),l,1.264,.954,2,false,.463)
  if(l)casements(f.sub(x,back,pi,1.934),l,1.093,.878,2,false,.54)
 }
}
/** @param {Frame} f @param {Detail} l */
function driveGate(f,l){
 const q=f.sub(gateX,court,-pi*.5),dark=0x222725
 for(const s of [-1,1]){
  const p=q.sub(2.148*s,0)
  p.box(0,1.186,0,.593,2.181,.61,0xad6542,M.BRICK,15)
  p.box(0,2.297,0,.711,.089,.72,0xa26546,M.BRICK,31)
  p.box(0,2.364,0,.641,.071,.674,0xc39168,M.CUT_STONE,31)
  p.pole(0,0,2.396,.091,.076,iron,M.METAL,.041,8)
  p.pole(0,0,2.48,.062,.078,dark,M.METAL,.127,6)
  p.pole(0,0,2.535,.22,.111,0xf7d698,M.GLOW,.16,6)
  p.pole(0,0,2.743,.123,.191,dark,M.METAL,.029,6)
  p.pole(0,0,2.864,.068,.023,iron,M.METAL,.021,7)
  const t=q.sub(.944*s,0)
  t.box(0,1.069,0,1.856,1.314,.077,dark,M.METAL,63)
  t.box(0,.266,.013,1.854,.047,.106,iron,M.METAL,63)
  t.box(0,1.725,.006,1.862,.042,.105,iron,M.METAL,63)
  t.box(-s*.908,1.168,.004,.055,2.103,.131,dark,M.METAL,63)
  for(let j=0;j<4;j++){
   const x=s*j*.46,X=s*(j+1)*.46
   q.pipe([x,2.217-.091*x*x,.008],[X,2.217-.091*X*X,.008],.021,iron,M.METAL,.021,7,false)
  }
  if(l){
   for(let j=-7;j<=7;j++)t.box(j*.121,1.044,.044,.016,1.459,.031,0x2b302d,M.METAL,13)
   for(const y of [.446,1.597])t.box(s*.743,y,.052,.392,.081,.062,iron,M.METAL,13)
   for(const x of [-.097,.097])p.pipe([x*.761,2.526,.071],[x,2.751,.102],.011,iron,M.METAL,.01,5,false)
  }
 }
}
const screens=[
 [23.774,-29.47,23.775,-16.162],
 [23.757,-16.127,17.434,-16.017],
 [17.443,-16.061,17.462,-15.488],
 [17.533,-11.18,17.562,-8.988],
 [17.561,-8.982,23.718,-9.007],
 [23.746,-9.003,23.734,-2.602]
]
// Low privet runs along a taller panelled garden wall which turns
// back about six metres for the double gate. The two carts are set
// into the south corner against the near wing.
const bins=[[18.067,-10.57,0x357384],[18.131,-9.785,0x295b56]]
/** @param {Frame} f @param {Detail} l @param {number} x
 * @param {number} z @param {number} X @param {number} Z */
function screen(f,l,x,z,X,Z){
 const q=span(f,x,z,X,Z),w=q.len
 q.box(0,1.119,0,w,1.961,.104,pale,M.PLANK,15)
 q.box(0,Math.abs(X-x)>Math.abs(Z-z)?2.122:2.109,0,w+.031,.078,.165,stone,M.PLANK,31)
 const n=Math.ceil(w/2.23)
 for(let j=0;j<n;j++){
  const u=(j/n-.5)*(w-.09)
  q.box(u,1.117,-.021,.096,2.009,.15,wall,M.PLANK,13)
 }
 if(l===2){
  for(let i=.166-w*.5;i<w*.5-.052;i+=.148)
   q.sub(0,0,pi).front(i,1.071,.058,.136,1.898,wall,M.PLANK)
 }
}
/** @param {Frame} f @param {Detail} l */
function draw(f,l){
 building(f,l)
 driveGate(f,l)
 for(const [x,z,X,Z]of screens)screen(f,l,x,z,X,Z)
 for(const [x,z,c]of bins)cart(f,l,null,x,z,c,-pi*.5,.151)
 for(const [x,z,X,Z,h,c]of boundary)fence(f,l,null,x,z,X,Z,h,c,.108,.011)
 for(const [x,z,X,Z,w,h]of hedges)hedge(f,null,l,x,z,X,Z,w,h,.118)
 if(l){
  const R=rng(48831)
  for(const x of [11.936,14.819,17.673,20.464,23.022])
   f.flat(x,.153,court,.018,3.689,0x907965,M.MATTE)
  for(let k=0;k<12;k++){
   bush(f,R.b(16.012,21.446),.112,R.b(-27.441,-25.362),.674,
    R.b(.681,1.131),R.pick([0x556233,0x8a6f32,0x7b7a36]),R,1)
  }
 }
}

export const lowellIvoryGarage={
 id:48831,extent:[821.408,1629.974,845.082,1663.514],
 /** @param {unknown} _data @param {unknown[]} rec */
 prepare(_data,rec){if(rec[11])rec[11]=null},
 grade:lane.grade,
 /** @param {Batch} b @param {unknown} _rec @param {Detail} l */
 draw(b,_rec,l){lane.draw(b);draw(home(b),l)},
 /** @param {Obstacles} g */
 walls(g){
  g.rect(base,(west+east)*.5,(back+fore)*.5,east-west,fore-back,.044)
  g.rect(base,gateX,court,.182,3.89,.038)
  for(const s of [-1,1])g.rect(base,gateX,court+2.148*s,.606,.592,.033)
  for(const [x,z,X,Z]of screens){
   const q=span(base,x,z,X,Z)
   g.rect(q,0,0,q.len,.133,.041)
  }
  for(const [x,z,c]of bins)cart(base,0,g,x,z,c,-pi*.5,.151)
  for(const [x,z,X,Z,h,c]of boundary)fence(base,0,g,x,z,X,Z,h,c,.108,.011)
  for(const [x,z,X,Z,w,h]of hedges)hedge(base,g,0,x,z,X,Z,w,h,.118)
 }
}
