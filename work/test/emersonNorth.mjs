import assert from 'node:assert/strict'
import {d,w,g,walk,report,buildingCheck} from './eastWalks.js'
import {potGuests} from '../src/emersonHotPot.js'
import {rubyGuests,rubyTables} from '../src/emersonRuby.js'
import {taneGuests} from '../src/emersonTane.js'
import {diningChairs} from '../src/aquarius.js'
import {Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {building} from '../src/block.js'

const {hypot,abs}=Math
const path=[[7.695,-57.723],[7.695,-26.178]]
walk(path)
walk([[7.699,-53.287],[8.517,-53.287]])
walk([[7.697,-43.671],[8.517,-43.671]])
walk([[7.735,-36.79],[8.517,-36.79]])
walk([[7.749,-33.822],[8.517,-33.822]])
for(let x of [7.627,7.764]){
 buildingCheck(1007,6.851,8.022,[[x,-57.227,-41.892]])
 buildingCheck(1008,8.537,9.784,[[x,-41.887,-26.33]])
}
let guests=0
function person(f,x,z,a,indoors=true){
 const t=f.sub(x,z,a)
 const patron=w.life.crowd.patrons.find(k=>hypot(k.x-t.x,k.z-t.z)<.002&&abs(k.a-t.a)<.002)
 assert(patron,'missing patron at '+[t.x,t.z])
 assert.equal(patron.y,t.y)
 if(indoors)assert(g.inside(t.x,t.z))
 else assert(g.occupied(t.x,t.z,.318))
 guests++
}
for(let add of [potGuests,rubyGuests,taneGuests])add((q,x,z,a)=>person(q,x,z,a))
rubyTables(null,q=>{
 if(q.z<-46)for(let s of [-1,1])person(diningChairs(q,s),0,0,0,false)
})
assert.equal(guests,34)
const names=new Set()
setPrinter(id=>{names.add(id.split('/')[0]);return [0,0,1,1]})
const specs=[
 [1007,['TASTY POT','443','443 pot menu','443 over the bay','445','445 menu','ruby','Rangoon Ruby'],[-53.287,-43.671]],
 [1008,['TANE','VEGAN IZAKAYA','461','471'],[-36.79,-33.822]]
]
let tr=[0,0,0]
for(let [id,signs,doors] of specs){
 const r=d.b.find(a=>a[0]===id)
 for(let l=0;l<3;l++){
  const b=new Batch()
  names.clear()
  building(b,r,l)
  let glass=new Set()
  for(let j=0;j<b.vi;j++){
   const [x,y,z,s,t]=b.v.subarray(j*5,j*5+5),m=b.n[j*4+3]
   assert(Number.isFinite(x+y+z+s+t))
   assert(m<50||m>57,'canned storefront '+id)
   if(m===78)for(let i=0;i<doors.length;i++)
    if(x<10.2&&abs(z-doors[i])<1.31&&y<.261)glass.add(i)
  }
  assert.equal(glass.size,doors.length,'glass door missing '+id)
  assert(b.i.subarray(0,b.ii).every(i=>i<b.vi))
  tr[l]+=b.ii/3
  if(l)for(let s of signs)assert(names.has(s),s)
 }
}
console.log('443 to 471 Emerson passed',{guests,tr})
report()
