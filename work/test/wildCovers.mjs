import assert from 'node:assert/strict'
import {Batch} from '../src/mesh.js'
import {wildLayout,wildGuests} from '../src/wildTables.js'
import {placeSetting} from '../src/wildService.js'
import {pose,supper,Stride,transform} from '../src/pose.js'
import {shoulders} from '../src/person.js'
import {inPalm,forkGrip,knifeGrip} from '../src/silverware.js'
import {setPrinter} from '../src/atlas.js'

// Test the actual positions of each accessory after rotation into the
// Village frame. Use millimetres to expose a glass placed off its top
// or a menu tucked under a neighbour's charger.
const b=new Batch(),grain=.0025
let table,occupancy,order,occupied=0,total=0,count=0,minimum=1,spill=0,other=0
const lists=[]
setPrinter(name=>{lists.push(name);return [0,0,1,1]})
wildLayout(b,q=>{table=q;occupancy=new Map();order=0},(q,s,t)=>{
 if(!t)return
 order++
 const v=b.vi
 placeSetting(q,s,t,2)
 if(typeof s.k==='string'){
  assert.equal(b.vi,v)
  return
 }
 assert(b.vi>v)
 if(s.k>0)occupied++
 total++
 const at=(x,z)=>Math.round(x/grain)+4096*Math.round(z/grain)
 let height=1
 for(let i=v;i<b.vi;i++){
  const x=b.v[i*5]-table.x,y=b.v[i*5+1]-table.y-t.y,z=b.v[i*5+2]-table.z
  const a=x*table.u+z*table.v,c=z*table.u-x*table.v
  const gap=t.round?t.d*.5-Math.hypot(a,c):Math.min(t.w*.5-Math.abs(a),t.d*.5-Math.abs(c))
  if(gap<0){if(!spill)console.log('edge',t.kind,t.x,order,[a,y,c],s.k);spill++}
  minimum=Math.min(minimum,gap)
  height=Math.min(height,y)
  const key=at(a,c)
  const prev=occupancy.get(key)
  if(prev&&prev!==order){if(!other)console.log('overlap',t.kind,t.x,order,prev,[a,y,c],s.k);other++}
  occupancy.set(key,order)
  count++
 }
 assert(height>-.0004&&height<.003,t.kind+' '+t.x+' height '+height)
})
console.log({occupied,total,count,minimum,spill,other,menus:lists.length})
assert.equal(spill,0)
assert.equal(other,0)
assert(occupied>=45&&total>=111&&count>=150000)
assert(lists.includes('wildseed • drinks'))


// Run a full bite cycle on each of the twelve body types for each
// plate. A utensil has to meet its own food, clear the table, and return
// to the mouth. Both handles must stay in the palms throughout the lift.
const courses=new Map(),joints=new Float32Array(Stride)
const gap=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]))
let nearest=Infinity,slip=0,reach=0,samples=0
wildGuests((q,x,z,a,p,k,h,support)=>{
 if(p!==supper)return
 assert(support?.course)
 courses.set(support.course.name,support)
})
assert.equal(courses.size,4)
for(const [name,support] of courses)for(let id=102;id<=113;id++){
 const c=support.course,w=shoulders(id)
 let lip=0,bites=0
 for(let i=0;i<540;i++){
  pose(joints,0,supper,i/60,0,0,0,id,id*.431,0,1.34,w,null,support)
  const point=(k,p)=>transform(joints,k,p)
  const fork=point(15,[0,0,0]),knife=point(8,inPalm(w))
  if(gap(fork,point(1,[.122,1.558,0]))<.003)lip++
  if(gap(fork,[c.reach,c.top+c.height,c.side])<.014)bites++
  if(name==='burger'){
   // Clear the bun and the vertical bamboo pick on its far edge.
   assert(Math.hypot(knife[0]-.451,knife[2]+.061)>.065)
   assert(Math.hypot(fork[0]-.451,fork[2]+.061)>.066)
  }
  assert(Math.min(fork[1],knife[1])>=c.top+.02,name)
  nearest=Math.min(nearest,gap(fork,knife))
  for(const j of [8,14]){
   const side=j===8?-1:1,s=side*.194*w
   const hold=j===8?point(8,inPalm(w,knifeGrip)):point(15,[forkGrip,0,0])
   slip=Math.max(slip,gap(hold,point(j,[0,.779,s-side*.004])))
   reach=Math.max(reach,gap(point(j-1,[0,.843,s]),point(j,[0,.843,s])))
  }
  samples++
 }
 assert(lip>21&&bites>30,name+' '+id)
}
console.log({samples,slip,reach,nearest})
assert(slip<.009&&reach<.005&&nearest>.035)
