// A parked vehicle and its collision box use the same seed and offset.
// No buried vehicles or cars on non-accessible decks.
import {Frame} from './mesh.js'
import {pi,rng} from './palette.js'
import {specs,paint} from './motors.js'

export const bryantRows=[
 // x, z of the first bay, direction, pitch, count and accessible flag.
 // Columns 2–12 and the narrower neck leading towards Lytton, from
 // the 2025 level 1 plan. The lift, meter and stair exits stay open.
 [193.937,-111.95,pi,2.535,8],
 [206.847,-115.86,0,2.535,11],
 [205.645,-84.136,-pi/2,2.565,14],
 [201.919,-70.755,pi/2,2.551,11],
 [201.919,-63.085,-pi/2,2.551,11],
 [201.919,-50.074,pi/2,2.551,14],
 [245.096,-69.821,0,2.553,6],
 [187.268,-64.528,pi,3.313,1,true],
 [187.413,-56.559,pi,3.313,1,true],
 [194.342,-50.085,pi/2,3.258,1,true],
]
export const garageDeck=.157
// 520 Webster. A double row straddles the ramp and the accessible
// stalls flank the striped transfer aisles on the north wall.
export const websterRows=[
 [575.546,65.048,pi/2,2.347,14],
 [575.546,79.175,-pi/2,2.347,14],
 [566.463,92.174,pi/2,2.694,19],
 [563.128,65.935,pi,2.807,9],
 [618.107,65.935,0,2.807,9],
 [575.24,51.944,-pi/2,2.854,1,true],
 [580.322,51.944,-pi/2,2.628,2,true],
 [587.994,51.944,-pi/2,2.623,2,true],
 [596.141,51.944,-pi/2,2.732,2,true],
 [604.419,51.944,-pi/2,2.636,2,true],
]
function carsAt(rows,reserve=0){
 const parked=[]
 for(let [x,z,a,pitch,n,blue] of rows){
  let R=rng(x*147.119+z*517.233)
  for(let i=0;i<n;i++){
   if(R()<(blue?.65:.389))continue
   let type=R.pick([0,0,1,2,2,3,4,5,6,6,8,8,8,10,11])
   let q=new Frame(null,x+(a%pi?pitch*i:0),z+(a%pi?0:pitch*i),a)
   let v=q.sub(R.b(-.123,.125)-reserve,R.b(-.085,.085),(R()<.319?pi:0)+R.b(-.026,.026))
   parked.push([v.x,v.z,v.a,type,R.pick(paint),garageDeck+.004])
  }
 }
 return parked
}
// The perimeter braces at Webster project into the backs of the bays.
const atBryant=carsAt(bryantRows),atWebster=carsAt(websterRows,.247)
function garageCarWalls(g,bays){
 for(let [x,z,a,k] of bays){
  const [L,W]=specs[k]
  g.rect(new Frame(null,x,z,a),0,0,L-.126,W-.042,.092)
 }
}
export function bryantCars(g){garageCarWalls(g,atBryant)}
export function websterCars(g){garageCarWalls(g,atWebster)}
// Narrow row in the east-west lane behind the florist. These five
// spaces terminate at the blank wall behind 403 University.
const floristRow=[
 [367.891,-43.121,1.568,1,0xf3f1ed,.143],
 [370.843,-43.265,1.594,0,0x35363a,.143],
 [376.684,-43.129,4.687,6,0x5b645e,.143],
 [379.605,-43.164,1.588,2,0xe1e2dd,.143]
]
export function floristCars(g){
 for(let [x,z,a,k] of floristRow){
  const [L,W]=specs[k]
  g.rect(new Frame(null,x,z,a),0,0,L-.129,W-.019,.104)
 }
}
const storeBays=[
 [365.44,-124.715,.019,1,0xe1e1df,.128],
 [365.62,-113.232,-.02,4,0x303438,.128],
]
export function elevenCars(g){
 for(let [x,z,a,k] of storeBays){
  const [L,W]=specs[k]
  g.rect(new Frame(null,x,z,a),0,0,L-.127,W-.034,.097)
 }
}
// The private lot between 411 and 437 Lytton. The first bay to the
// right, beside the old bank entrance, stays clear.
export const officeBays=[
 [385.419,-156.622,pi-.006,1,0xf6f7fa,.143],
 [385.57,-159.297,.02,2,0x413f3d,.143],
 [385.388,-164.753,pi+.018,3,0x711b1e,.143],
 [385.41,-173.043,pi-.006,6,0x5b666b,.143],
 [396.825,-160.348,pi+.017,9,0xdbdcdd,.143],
 [396.857,-163.192,.012,0,0x202130,.143],
 [396.772,-168.685,pi-.013,5,0x225c73,.143],
 [396.891,-171.34,pi+.015,1,0xf2efea,.143],
]
export function officeCars(g){
 for(let [x,z,a,k] of officeBays){
  const [L,W]=specs[k]
  g.rect(new Frame(null,x,z,a),0,0,L-.118,W-.032,.093)
 }
}
// 437 Kipling's side drive runs between the office and the Upham house.
const byKipling=[
 [441.838,-60.557,-.023,2,0x8a8d8b,.151],
 [448.094,-60.739,pi-.016,0,0x4e5358,.151],
]
export function kiplingCars(g){
 for(let [x,z,a,k] of byKipling){
  const [L,W]=specs[k]
  g.rect(new Frame(null,x,z,a),0,0,L-.119,W-.033,.091)
 }
}
// Angled parking off Cowper between 480 Lytton and First Citizens.
// The striped aisle and the adjacent accessible stall stay open.
const angled=[
 [479.811,-113.879,-1.069,2,0x636d72,.141],
 [482.834,-113.971,-1.083+pi,0,0xe9ebe8,.141],
 [494.188,-113.885,-1.092,1,0x777166,.141],
 [500.127,-113.904,-1.099,2,0xededea,.141],
 [477.084,-104.562,.991,1,0xd5d2cf,.141],
 [480.008,-104.368,1.014,4,0x333539,.141],
 [488.836,-104.436,1.011+pi,0,0x8f4245,.141],
 [491.934,-104.308,.973,1,0xb5b3af,.141],
 [497.747,-104.45,1.019,2,0x485e66,.141]
]
export function wingCars(g){
 for(let [x,z,a,k] of angled){
  const [L,W]=specs[k]
  g.rect(new Frame(null,x,z,a),0,0,L-.12,W-.03,.093)
 }
}
// The Grelli's open bays face the side drive behind University.
// Leave the outer stall and the tandem approach to the north door open.
const grelli=[
 [648.307,-54.255,-pi/2-.015,11,0xbfc0b2,.159],
 [655.964,-54.288,pi/2-.006,1,0x243d4e,.159]
]
export function grelliCars(g){garageCarWalls(g,grelli)}
// Webster House. The rear carport entrance closest to Lytton stays clear.
const websterSenior=[
 [741.509,-119.422,.014,1,0x5e686f,.16],
 [741.667,-117.086,pi-.008,2,0xedece8,.16],
 [741.576,-112.373,.018,0,0x292929,.16],
 [741.649,-107.726,pi,1,0xd8d8d8,.16],
 [741.52,-105.334,.009,6,0x21516b,.16],
 [741.615,-100.731,.008,3,0xb3816e,.16],
 [741.632,-98.392,pi-.012,2,0xf1efea,.16],
]
export function websterSeniorCars(g){garageCarWalls(g,websterSenior)}
// 318–338 University. The fifth vehicle in the survey occupies the
// end of the lane. Keep that space open for turning and deliveries.
const byLoading=[
 [217.521,48.111,-.041,11,0x767e84,.134],
 [228.372,48.127,pi-.022,1,0xe3e1d7,.134],
 [231.662,43.919,.037,8,0x4d626b,.134],
 [244.761,48.064,pi+.041,3,0x70716f,.134],
]
export function loadingCars(g){garageCarWalls(g,byLoading)}
export function laneCars(){
 return [...atBryant,...atWebster,...floristRow,...storeBays,...officeBays,...byKipling,...angled,...grelli,...websterSenior,...byLoading]
}
