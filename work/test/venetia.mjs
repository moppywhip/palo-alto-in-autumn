// The upper casements light one tall room. A clear walking line runs
// through each folded storefront to the back gallery or tasting table.
import assert from 'node:assert/strict'
import {d,w,g,height,walk,report} from './eastWalks.js'
import {Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {building} from '../src/block.js'
import {Walker} from '../src/walker.js'
import {rooms,roomAt,roomStep} from '../src/rooms.js'
import {coffee,wine,venetiaGuests,venetiaSeats,venetiaZones} from '../src/venetiaPlan.js'

const {hypot,abs,max,ceil}=Math
const b=new Batch(),names=new Set(),triangles=[]
setPrinter(id=>{names.add(id.split('/')[0]);return [0,0,1,1]})
for(let l=0;l<3;l++){
 b.vi=b.ii=0
 building(b,d.b.find(r=>r[0]===51737),l)
 triangles.push(b.ii/3)
 for(let j=0;j<b.vi;j++){
  const [x,y,z,u,v]=b.v.subarray(j*5,j*5+5),m=b.n[4*j+3]
  assert(Number.isFinite(x+y+z+u+v))
  if(x<370.79||x>381.162)continue
  assert(m<50||m>57)
  if(abs(u)>2048||v>2048||m>=25&&m<=36)continue
  const h=y-height(x,z)
  if(h>.191&&h<1.942)assert(g.inside(x,z)||g.occupied(x,z,.223),'unprotected fixture '+[x,y,z])
 }
}
for(let t of ['417','419','Venetia gondola','Venetia Barolo','Plymire Venetian canal 9','ENOTECA  VENETIA','VINI    D’ITALIA'])assert(names.has(t),t)

const people=[]
venetiaGuests((f,x,z,a,p,k)=>{
 const q=f.sub(x,z,a),C=w.life.crowd.patrons.find(v=>hypot(v.x-q.x,v.z-q.z)<.001&&abs(v.a-q.a)<.001)
 assert(C&&roomAt(q.x,q.z)>=0,'indoor guest '+[q.x,q.z])
 assert(g.inside(q.x,q.z)||g.occupied(q.x,q.z,.091))
 assert(abs(C.y-height(q.x,q.z)-(p===5?.302:0))<.016)
 for(let v of people)assert(hypot(q.x-v.x,q.z-v.z)>.563)
 people.push(C)
})
let seats=0,filled=0,high=0
venetiaSeats(null,null,(q,type,k)=>{
 const chair=type==='high'||type==='bar'
 if(chair){
  high++
  // A cup must sit above the counter, not over the walking lane.
  const a=q.sub(0,type==='bar'?.554:.513)
  assert(g.inside(a.x,a.z))
 }
 if(k){
  const group=type==='curb'?w.life.crowd.static:people
  assert(group.some(p=>hypot(q.x-p.x,q.z-p.z)<.006),'empty '+type+' '+q.x)
  filled++
 }
 seats++
})
assert.deepEqual([people.length,seats,filled,high],[28,51,28,13])

const auto=new Walker(w),planner=auto.planner
const paths=[
 [[coffee.entry,-1.358],[coffee.entry,1.724],[-.778,2.873],[-.789,9.211],[-1.134,10.107],[-.794,11.172],[-.794,19.317]],
 [[wine.entry,-1.358],[wine.entry,2.113],[.788,3.462],[.771,11.437],[1.101,12.722],[1.082,14.117]]
]
let count=0,walked=0
for(let [j,t]of venetiaZones.entries()){
 const room=rooms.findIndex(r=>r.name===t.name)
 assert(room>=0)
 for(let [x,y,z,r,p]of t.lights){
  assert(roomAt(x,z)===room&&y>1&&y<t.ceiling&&r>1.5&&p>.21)
  assert(abs(x-t.x)<t.half&&z<t.z&&z>t.z-t.depth)
 }
 const path=paths[j].map(([x,d])=>[t.x+x,t.z-d])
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
assert(count>2860&&walked>151)
console.log({triangles,people:people.length,seats,high,filled,count,walked})
report()
