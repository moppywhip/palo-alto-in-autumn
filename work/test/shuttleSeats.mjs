import assert from 'node:assert/strict'
import {coachGroup,passengers,highRows,lowRows,windowSeat} from '../src/shuttleSeats.js'
import {Stride,pose,seated} from '../src/pose.js'
import {palette,shoulders,whenSeated,people} from '../src/person.js'

const poses=new Float32Array(Stride)
let total=0
for(let i=0;i<10;i++){
 const group=coachGroup(i,seated,palette)
 assert(group.length>=4&&group.length<=8)
 for(const [j,r] of group.entries()){
  const {a,t,l,base}=r
  assert((base>.8?highRows:lowRows).some(row=>Math.abs(row-t)<.02))
  assert(Math.abs(l)<1.013&&Math.abs(l)>.48)
  assert(Math.hypot(windowSeat.t-t,windowSeat.l-l)>.74)
  assert(group.slice(j+1).every(row=>Math.hypot(row.t-t,row.l-l)>.424))
  assert(people.includes(whenSeated(a.k)))
  assert(Math.abs((.465+a.support.raise)*a.s-.491)<.001)
  for(let time of [0,3,10,12.5,43]){
   pose(poses,0,seated,time,0,0,0,a.index,a.phase,0,1.34/a.s,shoulders(a.k),null,a.support,null,null,a.k)
   assert(poses.every(Number.isFinite))
  }
  total++
 }
 const angle=i*1.399, U=Math.cos(angle),V=Math.sin(angle),pitch=.061,bank=-.018
 const cabin={x:140.82,y:4.22,z:13.819,U,V,a:angle,pitch,bank,fade:1}
 let n=0
 const bus={riders:group,cabin}
 const place=(a,x,y,z,ang)=>{
  const r=group[n++]
  assert.equal(r.a,a)
  const dx=x-cabin.x,dz=z-cabin.z
  assert(Math.abs(dx*U+dz*V-r.t)<.0001)
  assert(Math.abs(dz*U-dx*V-r.l)<.0001)
  assert(Math.abs(y-cabin.y-r.base-pitch*r.t-bank*r.l)<.0001)
  assert.equal(ang,angle)
 }
 passengers([bus],place,seated,palette)
 assert.equal(n,group.length)
 bus.cabin=null
 passengers([bus],assert.fail,seated,palette)
}
console.log('Seated passengers checked',total)
