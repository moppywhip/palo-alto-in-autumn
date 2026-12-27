// Grocery sales floor and checkouts. Shared with the obstacle layout
// and the routing tests, in the town and country coordinate system.
import {M,pi,rng,cos,sin,tint} from './palette.js'
import {goodsPlan,storeView,baskets} from './groceryPlan.js'
import {cart} from './marketPorch.js'
import {groceryShelf,freezer} from './pantry.js'
import {produceStand,produceFlags} from './produce.js'
import {chalkboard,wrapper,scheme} from './marketLabels.js'
import {sign} from './atlas.js'
const red=0xbc2c1f,iron=0x282623,oak=0xab5c27,birch=0xe3b571,brass=0x957041,blue=0x185679,
      cream=0xfff1d3,paper=0xbc8f56,screen=0x2e4449,metal=0x78746e
function terminal(q,x,z,a,l){
 let f=q.sub(x,z,a)
 f.box(0,1.147,0,.077,.469,.066,iron,M.METAL)
 f.box(0,1.319,0,.406,.317,.061,iron,M.METAL)
 f.front(0,1.32,.032,.378,.286,screen,M.MATTE)
 if(l){
  f.front(.09,1.318,.033,.162,.272,0x88b2af,M.GLOW)
  for(let i=0;i<6;i++){
   f.front(.091,1.413-i*.032,.034,.104,.012,screen,M.MATTE)
   f.front(-.088,1.414-i*.034,.034,.135,.02,i%2?0xe4d6b6:0xb99961,M.MATTE)
  }
  f.box(-.035,.996,.193,.316,.06,.155,iron,M.METAL)
  for(let i=0;i<4;i++)f.flat(-.039,1.028,.138+i*.03,.295,.014,metal,M.METAL)
 }
}
function bag(q,x,z,y,l){
 const w=.282,d=.18
 q.box(x,y+.191,z,w,.391,d,paper,M.MATTE,15)
 q.flat(x,y+.332,z,w-.005,d-.004,0x664726,M.MATTE)
 if(l){
  sign(q,x,y+.258,z+.092,.241,.184,'TRADER JOE’S',0x872021,'Fraunces',850,1)
  for(let s of [-1,1]){
   let a=z+s*.069
   for(let k of [-1,1])q.box(x+k*.068,y+.421,a,.012,.087,.008,paper,M.MATTE,15)
   q.box(x,y+.459,a,.147,.015,.007,paper,M.MATTE)
  }
 }
}
function register(q,{w,d,variant:j,kind},l){
 let desk=kind==='desk'
 q.box(0,.462,0,w-.09,.859,d-.076,oak,M.PLANK)
 q.box(0,.087,0,w-.124,.163,d-.129,iron,M.METAL)
 q.box(0,.903,0,w,.091,d,birch,M.PLANK)
 for(let s of [1,-1]){
  if(l)for(let i=0;i<8;i++)q.box(0,.197+.085*i,s*d*.472,w-.046,.078,.027,tint(oak,.946+.092*sin(i*23)),M.PLANK,31)
  q.box(0,.793,s*(d*.5-.017),w-.019,.083,.048,brass,M.METAL)
 }
 if(desk){
  terminal(q,-.145,0,pi,l)
  terminal(q,-1.937,.112,pi,l)
  q.box(.633,1.134,.234,.422,.414,.291,birch,M.PLANK)
  q.box(.633,1.346,.234,.419,.011,.274,iron,M.METAL)
  for(let i=0;i<8;i++)q.box(.534+i*.031,1.398,.226,.013,.163,.226,cream,M.MATTE)
  q.pole(1.918,0,.947,.243,.113,red,M.METAL,.057,9)
  q.ball(1.918,1.352,0,.174,0x436534,M.SHRUB,.192,.161,9)
  chalkboard(q.sub(0,-.536,pi),0,.49,0,1.269,.641,'WELCOME','to Palo Alto',3)
  return
 }
 q.box(.812,.956,0,1.561,.032,.762,iron,M.VINYL)
 q.box(-.558,.953,.144,.785,.04,.542,metal,M.METAL)
 q.box(-.329,.99,.231,.229,.045,.184,0xac2427,M.METAL)
 q.box(-.617,1.047,.26,.083,.197,.13,iron,M.METAL)
 terminal(q,-.277,-.244,0,l)
 let v=q.sub(.189,-.338,pi)
 v.box(0,1.018,0,.102,.148,.073,iron,M.METAL)
 v.box(0,1.137,0,.116,.182,.062,iron,M.METAL)
 v.front(0,1.169,.034,.103,.073,0x9bcecd,M.GLOW)
 if(l){
  for(let a of [-.025,0,.025])v.front(a,1.099,.033,.015,.036,cream,M.MATTE)
  if(j!==2)bag(q,-1.272,.196,.949,l)
  if(j===1||j===4)bag(q,-1.109,-.171,.949,l)
  // Brass bell behind the light pole.
  q.pole(-.899,-.374,.923,.738,.028,brass,M.METAL,.03,9)
  q.pole(-.899,-.374,1.476,.146,.136,0xdfb358,M.CHROME,.058,13)
  q.pole(-.899,-.374,1.463,.033,.147,0xbf8f48,M.CHROME,.145,13)
  q.ball(-.899,1.643,-.374,.044,brass,M.CHROME)
 }
 q.pole(.372,.398,.937,1.476,.023,metal,M.METAL,.02,7)
 for(let a of [-pi/2,pi/2]){
  const f=q.sub(.372,.398,a)
  f.disk(0,2.436,0,.249,.249,red,M.METAL,22)
  sign(f,0,2.437,.006,.257,.344,String(j+1),cream,'Fraunces',850,0)
 }
 if(j===2||j===4)return
 for(let i=0;i<=j;i++){
  let x=.21+i*.207,k=(j*7+i)%28
  q.box(x,1.107,(i%2-.5)*.291,.147,.281,.134,scheme(k)[0],M.MATTE,31)
  if(l)q.front(x,1.108,(i%2-.5)*.291+.069,.136,.253,0xffffff,M.SIGN,wrapper(k))
 }
}
const shoppers=[
 [268.025,80.199,pi*.5,24],[263.121,84.116,.074,22],
 [267.282,87.913,.543,27],[270.726,84.316,3.193,35],[271.264,89.865,.072,29],
 [266.74,71.486,3.081,32],[267.317,74.251,.027,26],[274.361,69.395,1.388,33],
 [273.835,75.874,-.216,25],[273.83,91.672,1.636,31],[273.41,80.721,.184,34],
 [281.832,74.128,.212,26],[276.182,78.86,1.48,32],[281.181,84.627,-.138,27],
 [284.788,71.384,3.173,21],[287.859,69.917,-1.369,33],[289.104,83.477,-.17,32],
 [288.556,86.102,3.327,31],[267.001,68.247,-1.462,22],[280.339,91.908,1.413,20],
 [256.504,70.133,.034,26],[257.544,82.986,1.695,24],[258.561,75.885,.216,28],
 [263.207,77.514,2.966,21],[262.524,87.501,.776,30],[259.669,82.694,1.271,25]
]
const sales=[0,1,3,5]
// Local orientations are measured in radians clockwise from the long aisle.
export function marketGuests(at){
 let f=storeView(null)
 for(let [i,[x,z,a,k]]of shoppers.entries())at(f,x,z,a,i%4===1?1:0,k,.936+.081*cos(i))
 for(let j of sales){
  let z=67.17+j*2.212
  at(f,260.369,z+.768,-1.521,1,22+j)
  if(j)at(f,261.146,z-.856,1.887,2,29+j)
 }
}
function render(b,o,l){
 const {x,z,a,kind:k}=o,f=storeView(b).sub(x,z,a)
 if(k==='dry'||k==='bottles'||k==='end'||k==='cold')groceryShelf(f,o,l)
 else if(k==='freezer')freezer(f,o,l)
 else if(k==='till'||k==='desk')register(f,o,l)
 else produceStand(f,o,l)
}
function finish(b,key,l){
 const q=storeView(b)
 produceFlags(q,l)
 for(let [x,z,a,full]of baskets){
  cart(q.sub(x,z,a),l,false,full)
 }
}
export function marketStock(world,insert){
 const q=storeView(null)
 for(let o of goodsPlan){
  const v=q.sub(o.x,o.z,o.a)
  insert(v.x,v.z,render,o,o.w*.55)
 }
 let p=q.sub(272.113,80.216)
 insert(p.x,p.z,finish,0,21)
}

