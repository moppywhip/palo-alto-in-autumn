import assert from 'node:assert/strict'
import {Batch,Frame} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {bistroService} from '../src/cardinalBreakfast.js'
import {displayTrays} from '../src/manresaPastry.js'
import {hotSurfaces} from '../mac/hot.mjs'
import {person} from '../src/person.js'
setPrinter(()=>[0,0,1,1])
const bake=hotSurfaces()
const plate=new Batch(50000)
const emit=()=>{
 const q=new Frame(plate,73.092,108.1,-.824,.915)
 bistroService(q,2,1,true)
 bistroService(q.sub(-1,0),2,4,false)
 displayTrays(new Frame(plate,-326,737.942,.638,1.28),2)
}
emit()
const first=plate.vi
// The pore, caramel and sugar shaders need a continuous coordinate
// field. One repeated texture sample made whole trays look waxed.
const grain=new Set()
for(let j=0;j<first;j++)if(plate.n[j*4+3]===-126)
 grain.add(plate.v[j*5+3]+','+plate.v[j*5+4])
assert(grain.size>10000,'Missing surface coordinates for the pastry display')
emit()
assert.equal(plate.vi,first*2)
const sources=bake()
// Two hand props and the shuttle. The occupied table emits once,
// neither inverted glass emits, and two croissants are warm.
assert.equal(sources.length,6*4)
assert(sources.every(Number.isFinite))
assert(plate.v.subarray(0,5*plate.vi).every(Number.isFinite))
function closest(b,point,hand=false){
 let gap=10
 for(let j=0;j<b.vi;j++){
  if(hand&&b.v[j*5+3]!==14)continue
  const t=j*5,x=b.v[t]-point[0],z=b.v[t+2]-point[2],y=b.v[t+1]-point[1]
  gap=Math.min(gap,Math.hypot(x,y,z))
 }
 return gap
}
const gaps=[]
for(let i of [0,1,3,4,5]){
 const row=sources.subarray(i*4,i*4+4)
 const d=closest(i<2?person(38+i,2):plate,row,i<2)
 gaps.push(d)
 assert(d<(i<2?.002:i===3?.011:.024),[i,d])
}
console.log({first,gaps})
