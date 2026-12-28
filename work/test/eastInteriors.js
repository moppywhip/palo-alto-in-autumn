// Route and rendering checks shared by the University Avenue shops.
import assert from 'node:assert/strict'
import {d,w,g,height,walk} from './eastWalks.js'
import {Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {building} from '../src/block.js'
import {Walker} from '../src/walker.js'
import {rooms,roomAt,roomStep} from '../src/rooms.js'

const {hypot,abs,max,ceil}=Math
export function checkShop(id,bounds,hinges,labels){
 const [left,back,right,front]=bounds
 const b=new Batch(),names=new Set(),triangles=[]
 setPrinter(id=>{names.add(id.split('/')[0]);return [0,0,1,1]})
 for(let l=0;l<3;l++){
  b.vi=b.ii=0
  building(b,d.b.find(r=>r[0]===id),l)
  let count=0
  const moving=hinges.map(()=>0)
  for(let j=0;j<b.vi;j++){
   const [x,y,z,u,v]=b.v.subarray(j*5,j*5+5),m=b.n[4*j+3]
   assert(Number.isFinite(x+y+z+u+v))
   if(x<left||x>right||z<back||z>front)continue
   count++
   if(abs(u)>2048||abs(v)>2048){
    const i=hinges.findIndex(q=>hypot(q.x-abs(u)+4096,q.z-v+4096)<.001)
    assert(i>=0,'unexpected hinge '+[x,y,z,u,v])
    moving[i]++
    continue
   }
   if(m>=25&&m<=36)continue
   const h=y-height(x,z)
   if(h>.191&&h<1.942)assert(g.inside(x,z)||g.occupied(x,z,.223),'unprotected fixture '+[x,y,z])
  }
  assert(moving.every(v=>v>21),'door leaf missing at detail level '+l)
  triangles.push(b.ii/3)
  assert(count>64,'empty shop at detail level '+l)
 }
 for(let s of labels)assert(names.has(s),s)
 return triangles
}

export function checkGuests(callback,seats,pass=()=>true){
 const people=[]
 callback((q,x,z,a,p,k)=>{
  if(!pass(q,x,z,p,k))return
  const P=q.sub(x,z,a)
  const C=w.life.crowd.patrons.find(v=>hypot(v.x-P.x,v.z-P.z)<.001&&abs(v.a-P.a)<.001)
  assert(C&&roomAt(P.x,P.z)>=0,'indoor guest '+[P.x,P.z])
  assert(g.inside(P.x,P.z)||g.occupied(P.x,P.z,.091))
  assert(abs(C.y-P.y)<.016)
  for(let v of people){
   const gap=hypot(P.x-v.x,P.z-v.z)
   assert(gap>.534)
   if(gap<1.915)assert.notEqual(v.k,C.k)
  }
  people.push(C)
 })
 let count=0,filled=0
 seats((q,k)=>{
  count++
  const at=people.find(p=>hypot(p.x-q.x,p.z-q.z)<.006)
  if(!k)return assert(!at)
  assert(at,'missing guest at '+[q.x,q.z])
  filled++
 })
 return [people.length,count,filled]
}

export function checkExits(t,paths,minCount){
 const auto=new Walker(w),planner=auto.planner
 const room=rooms.findIndex(r=>r.name===t.name)
 assert(room>=0)
 for(let [x,y,z,r,p]of t.lights){
  assert(roomAt(x,z)===room&&y>1&&y<t.ceiling&&r>1.5&&p>.21)
  const c=Math.cos(t.a||0),s=Math.sin(t.a||0),u=(x-t.x)*c+(z-t.z)*s,d=(x-t.x)*s-(z-t.z)*c
  assert(abs(u)<t.half&&d>0&&d<t.depth)
 }
 for(let path of paths){
  assert.equal(roomAt(...path[0]),-1)
  assert.equal(roomAt(...path.at(-1)),room)
  walk(path)
 }
 const [X,Z,W,H]=rooms[room].grid
 let count=0,walked=0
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
 for(let path of paths){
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
 assert(count>=minCount&&walked>minCount/25)
 return {count,walked}
}
