// The one-way aisle is east of the middle of this parcel. Its west edge
// steps behind the cleaners. At that point the lines turn from 45 to 30°.
import {M,pi,rng,cos,sin} from './palette.js'
import {Frame,inside} from './mesh.js'
import {specs} from './motors.js'
import {cal,floor} from './calParkFrame.js'

const y=.141,paving=[
 188.98,-14.222,197.423,-14.222,197.424,-50.419,196.654,-53.933,
 182.358,-53.921,182.358,-47.763,185.736,-47.735,185.736,-39.188,188.975,-39.188
]
const rows=[
 // First line at x,z, pitch along the wall, stripe angle, painted length, units.
 [189.216,-18.239,3.707,.793,4.235,[
  [4,0xf4f1e7,.011,3.787],null,[10,0x333642,-.024,3.747],[11,0x8e3b33,.008,3.354],null
 ]],
 [186.177,-43.012,3.534,.518,5.553,[null,[1,0xb6b8be,.021,2.91]]]
]
const cars=[]
for(let [x,z,d,a,,units]of rows){
 for(let [i,unit]of units.entries()){
  if(!unit)continue
  const [k,c,da,s]=unit
  const q=cal(null).sub(x,z-d*(i+.5),a).sub(s,0,-pi+da)
  cars.push([q.x,q.z,q.a,k,c,y])
 }
}
export function mayfieldCars(w){w.lotCars.push(...cars)}
export function mayfieldGrade(u,v){return inside(u,v,paving)?y:null}
export function lane(f,l,g){
 if(g){
  for(let [x,z,a,k]of cars){
   const [w,d]=specs[k]
   g.rect(new Frame(null,x,z,a),0,0,w-.122,d-.087,.058)
  }
  return
 }
 floor(f,paving,y,0x7b7974,M.ROAD)
 const r=rng(503),paint=0xdad6c8
 for(let [x,z,d,a,w,units]of rows){
  for(let i=0;i<=units.length;i++){
   const q=f.sub(x,z-d*i,a)
   q.flat(w*.5,y+.009,0,w,.096,paint,M.WHITELINE)
   if(a<.6&&i<units.length)q.flat(.272,y+.011,-.296,.114,.523,paint,M.WHITELINE)
   if(!l||i===units.length)continue
   // Irregular oil stains in the uncovered part of each parking bay.
   const t=f.sub(x,z-d*(i+.5),a)
   for(let j=0;j<3;j++){
    const s=t.sub(r.b(1.37,2.237),r.b(-.321,.323),r.b(.24,1.9))
    const poly=[]
    for(let k=0;k<7;k++)poly.push(.28*r.b(.71,1.17)*cos(2*pi*k/7),.18*r.b(.68,1.21)*sin(2*pi*k/7))
    floor(s,poly,y+.003+j*.001,j?0x67645f:0x716e67,M.ROAD)
   }
  }
 }
}
