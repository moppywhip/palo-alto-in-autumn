// The YAYOI door opens across the chamfer. The Phở entry faces straight
// out from the adjacent bay. Check the closed leaves, the pavements,
// a sample diner at each occupied setting and escape from both rooms.
import assert from 'node:assert/strict'
import {d,w,g,height,walk,report} from './eastWalks.js'
import {Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {building} from '../src/block.js'
import {Walker} from '../src/walker.js'
import {rooms,roomAt,roomStep} from '../src/rooms.js'
import {mealZones,mealGuests,teishokuTables,phoTables,corner,phoFrame,
 woodenDoor,woodenWidth,phoDoor,phoW,yFront,pFront} from '../src/university403Plan.js'

const hinges=[woodenDoor(corner()).sub(woodenWidth/2,0),phoDoor(phoFrame()).sub(phoW/2,0)]
const {hypot,abs,max,ceil}=Math
const b=new Batch(),names=new Set(),triangles=[]
setPrinter(id=>{names.add(id.split('/')[0]);return [0,0,1,1]})
for(let l=0;l<3;l++){
 b.vi=b.ii=0
 building(b,d.b.find(r=>r[0]===51737),l)
 triangles.push(b.ii/3)
 const moving=[0,0]
 for(let j=0;j<b.vi;j++){
  const [x,y,z,u,v]=b.v.subarray(j*5,j*5+5),m=b.n[4*j+3]
  assert(Number.isFinite(x+y+z+u+v))
  if(x<349.908||x>365.721||z< -28.911||z> -9.48)continue
  if(abs(u)>2048||abs(v)>2048){
   const i=hinges.findIndex(q=>hypot(q.x-u+4096,q.z-v+4096)<.001)
   assert(i>=0,'unexpected hinge '+[x,y,z,u,v])
   moving[i]++
   continue
  }
  if(m>=25&&m<=36)continue
  const h=y-height(x,z)
  if(h>.191&&h<1.942)assert(g.inside(x,z)||g.occupied(x,z,.223),'unprotected fixture '+[x,y,z])
 }
 assert(moving.every(v=>v>21),'door leaf missing at detail level '+l)
}
for(let s of ['YAYOI','やよい軒','403 tablet 2','405','Phở Bánh Mì -1','405 cut paper 2','PHỞ BÁNH MÌ'])assert(names.has(s),s)

const people=[]
mealGuests((f,x,z,a,p,k)=>{
 const q=f.sub(x,z,a),C=w.life.crowd.patrons.find(v=>hypot(v.x-q.x,v.z-q.z)<.001&&abs(v.a-q.a)<.001)
 assert(C&&roomAt(q.x,q.z)>=0,'indoor guest '+[q.x,q.z])
 assert(g.inside(q.x,q.z)||g.occupied(q.x,q.z,.091))
 assert(abs(C.y-height(q.x,q.z))<.016)
 for(let v of people){
  const gap=hypot(q.x-v.x,q.z-v.z)
  assert(gap>.534)
  if(gap<1.915)assert.notEqual(v.k,C.k)
 }
 people.push(C)
})
const seats=[]
let filled=0,served=0
for(let each of [teishokuTables,phoTables]){
 let n=0
 each(null,null,(q,k)=>{
  n++
  const at=people.find(p=>hypot(p.x-q.x,p.z-q.z)<.006)
  if(!k)return assert(!at)
  assert(at)
  filled++
  if(k>0){
   served++
   const a=q.sub(0,.424)
   assert(g.inside(a.x,a.z),'meal in aisle')
  }
 })
 seats.push(n)
}
assert.deepEqual([people.length,seats,filled,served],[60,[77,28],53,33])

const auto=new Walker(w),planner=auto.planner
const doorstep=yFront.sub(0,2.596),sill=pFront.sub(0,.496)
const paths=[
 [[doorstep.x-350.38,-11.43-doorstep.z],[3.619,.656],[4.388,1.687],[3.021,2.437],[2.768,2.996],[2.779,7.843],[6.931,7.843],[6.931,13.856],[4.912,14.218]],
 [[sill.x-360.377,-11.43-sill.z],[.839,1.601],[2.136,2.873],[2.121,10.989],[2.109,11.721]]
]
let count=0,walked=0
for(let [j,t]of mealZones.entries()){
 const room=rooms.findIndex(r=>r.name===t.name)
 assert(room>=0)
 for(let [x,y,z,r,p]of t.lights){
  assert(roomAt(x,z)===room&&y>1&&y<t.ceiling&&r>1.5&&p>.21)
  assert(abs(x-t.x)<t.half&&z<t.z&&z>t.z-t.depth)
 }
 const path=paths[j].map(([x,d])=>[t.x-t.half+x,t.z-d])
 assert.equal(roomAt(...path[0]),-1)
 assert.equal(roomAt(...path.at(-1)),room)
 walk(path)
 const [X,Z,W,H]=rooms[room].grid
 for(let i=0;i<W;i++)for(let j=0;j<H;j++){
  const x=X+i*roomStep,z=Z+j*roomStep
  if(roomAt(x,z)!==room||g.inside(x,z)||g.occupied(x,z,.287))continue
  count++
  assert.equal(height(x,z),t.y)
  if(planner.exits?.[room]?.[i+j*W]&&count%19!==1)continue
  const q=planner.fromStore([x,z],room)
  assert(q&&roomAt(...q.at(-1))===-1,'trapped patron '+[x,z])
  if(!g.occupied(x,z,.317))assert(planner.exits[room][i+j*W],'isolated grid point '+[x,z])
  if(walked&&count%19!==1&&count%17!==1)continue
  walked++
  let a={x,z}
  for(let [u,v]of q.slice(1)){
   const n=max(1,ceil(hypot(u-a.x,v-a.z)/.071)),dx=(u-a.x)/n,dz=(v-a.z)/n
   for(let k=0;k<n;k++){
    const h=g.floor(a)
    g.move(a,dx,dz)
    assert(abs(h-g.floor(a))<.045)
   }
   assert(hypot(a.x-u,a.z-v)<.045,'blocked route '+[x,z,u,v,a.x,a.z])
  }
 }
 const [x,z]=path.at(-1)
 auto.go({x,z,a:0,b:0})
 assert.equal(auto.place,t.name)
 assert(auto.guide(8))
 let n=0
 while(!auto.trail.finished&&n++<24363){
  auto.trail.advance(g,auto.p,.153)
  assert(auto.trail.stalled<1.1,'stalled '+t.name)
 }
 assert(auto.trail.finished)
}
walk([[350.061,-18.47],[350.061,-14.511],[349.861,-12.008],[349.861,-10.787],[350.743,-10.039],[352.519,-9.637],[366.513,-9.641]])
assert(count>2710&&walked>129)
console.log({triangles,people:people.length,seats,served,filled,count,walked})
report()
