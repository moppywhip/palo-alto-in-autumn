// Four vehicles behind the corner stair, four along the Ash Street curb.
// Points are in the same frame as the rest of the merchant walk.
import {M,pi,rng} from './palette.js'
import {specs} from './motors.js'
import {ash} from './calAshPlan.js'
import {bush} from './garden.js'

const grade=.147,h=pi/2
const list=[
 [-5.027,16.717,h+.013,4,0x26272b,0],
 [-5.065,23.189,h-.024,0,0xedeae1,0],
 [-5.037,29.716,h+.012,6,0x343946,0],
 [-5.112,36.494,h-.004,11,0xc2c8c9,0],
 [-11.211,43.873,-h-.046,7,0xeae8e0,grade],
 [-13.989,43.366,-h+.025,3,0x9fa7ac,grade],
 [-16.737,43.538,-h-.023,6,0x252936,grade],
 [-22.124,43.533,-h+.009,8,0x242530,grade]
]
const lots=list.map(([x,z,a,k,c,y])=>{
 const q=ash(null).sub(x,z,a)
 return [q.x,q.z,q.a,k,c,y]
})
export function customerCars(w){w.lotCars.push(...lots)}
export function parkingFloor(p){
 p.slab(-32.45,-8.399,38.331,48.411,0x86827a,M.ROAD,grade)
 p.slab(-46.478,-32.456,45.339,48.844,0x96928b,M.ROAD,grade)
 p.slab(-10.001,-8.371,40.278,43.097,0x695237,M.SOIL,.157)
}
export function parking(f,l,g){
 if(g){
  for(let [x,z,a,k]of list){
   const [w,h]=specs[k]
   g.rect(f.sub(x,z,a),0,0,w-.136,h-.062,.089)
  }
  g.rect(f,-8.426,43.403,.239,6.481,.032)
  g.rect(f,-9.24,41.716,1.65,2.859,.038)
  return
 }
 const c=0xd7c497
 f.box(-8.426,.434,43.403,.239,.886,6.481,c,M.STUCCO,31)
 f.box(-8.426,.885,43.403,.283,.061,6.532,0xdfcfad,M.CONCRETE,31)
 if(!l)return
 const stripe=0xe4ded3
 for(let i=0;i<=4;i++){
  const z=13.469+i*6.579
  f.flat(-4.301,.014,z,.618,.096,stripe,M.WHITELINE)
  f.flat(-3.971,.014,z,.087,.539,stripe,M.WHITELINE)
 }
 for(let i=0;i<=8;i++)f.flat(-9.853-i*2.721,.154,43.784,.067,5.804,0xbebab2,M.WHITELINE)
 for(let i=0;i<8;i++){
  const x=-11.216-i*2.721
  f.box(x,.207,40.979,1.537,.119,.188,0xb2a890,M.CONCRETE,31)
 }
 const r=rng(405)
 for(let i=0;i<3;i++)bush(f,-9.265,.156,41.069+.703*i,.545,.531,r.pick([0x697d3f,0x8d823d,0x6a6137]),r,1)
}
