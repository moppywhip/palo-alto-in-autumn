import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {building} from '../src/block.js'
import {checkCell} from '../src/verify.js'
import {places} from '../src/places.js'
import {rooms,roomAt,roomStep} from '../src/rooms.js'
import {inBell,bellHeight,bellGuests,bookGrid,low,high,head,foot} from '../src/bellsPlan.js'
const data=JSON.parse(readFileSync('geo/world.json')),world=new World(data,null)
const g=world.nav,walk=new Walker(world),follow=walk.follow
const {hypot,abs,ceil,PI:pi}=Math
const room=rooms.findIndex(t=>t.name==='Bell’s Books')
const [X,Z,W,H]=bookGrid
assert(room>0)
const clear=(x,z,r=.317)=>!g.occupied(x,z,r)&&!g.inside(x,z)
for(let x=-7.96;x> -44.68;x-=.055){
 assert(clear(x,78.471,.371),'Public passage across Lane 5 East '+x)
 assert.equal(roomAt(x,78.471),-1)
}
for(let d=-1.57;d<24.361;d+=.057){
 const x=-9.505-d,z=83.32
 assert(clear(x,z,.326),'Door to the stair to the map table '+d)
 if(d<0)continue
 assert.equal(roomAt(x,z),room)
 let floor=d<=foot?low:d>=head?high:low+(d-foot)*(high-low)/(head-foot)
 assert(abs(g.height(x,z)-floor)<.001&&abs(g.floor({x,z})-floor)<.001)
}
for(let d of [10.94,11.341,12.444,13.379,14.54])for(let s of [-1,1]){
 let x=-9.505-d,z=83.32-s*1.017
 assert(g.inside(x,z),'Balcony well open from side '+[x,z])
 assert.equal(g.floor({x,z:83.32-s*2.199}),high)
}
let people=0
bellGuests((q,x,z,a)=>{
 const p=q.sub(x,z,a),here=world.life.crowd.patrons.find(k=>hypot(k.x-p.x,k.z-p.z)<.001&&abs(k.a-p.a)<.003)
 assert(here&&roomAt(p.x,p.z)===room)
 assert.equal(here.y,bellHeight(p.x,p.z))
 assert(g.occupied(p.x,p.z,.052))
 people++
})
assert.equal(people,6)
let grid=0,routes=0,upper=0
const paths=walk.planner
assert(paths.fromStore([-27.33,83.32],room))
for(let i=0;i<W;i++)for(let j=0;j<H;j++){
 let x=X+i*roomStep,z=Z+j*roomStep
 if(!inBell(x,z)||!clear(x,z))continue
 grid++
 if(g.floor({x,z})===high)upper++
 assert(paths.exits[room][i+j*W],'Stranded at '+[x,z])
 if((i*3+j)%19!==1)continue
 let route=paths.fromStore([x,z],room)
 assert(route&&roomAt(...route.at(-1))===-1)
 let p={x,z}
 for(let [a,b]of route.slice(1)){
  const n=ceil(hypot(a-p.x,b-p.z)/.101),dx=(a-p.x)/n,dz=(b-p.z)/n
  for(let k=0;k<n;k++){
   let prev=g.floor(p)
   g.move(p,dx,dz)
   assert(abs(prev-g.floor(p))<.102,'Non-continuous stair '+[p.x,p.z,prev,g.floor(p)])
  }
  assert(hypot(a-p.x,b-p.z)<.013,'Blocked exit '+[p.x,p.z])
 }
 routes++
}
assert(grid>3700&&upper>1800&&routes>193)
let trail=paths.build({x:-35.17,z:84.81},places.find(p=>p.id==='theatre'))
assert(trail&&trail.total>40&&trail.total<585)

const records=[59680,59682]
let labels=new Set(),triangles=[]
setPrinter((id,w,h)=>{assert(w*h>0);labels.add(id.split('/')[0]);return [0,0,1,1]})
for(let id of records){
 const row=data.b.find(t=>t[0]===id)
 for(let l=0;l<3;l++){
  const b=new Batch()
  building(b,row,l)
  checkCell({x:-23,z:82,k:id,extra:0},b)
  assert(b.i.subarray(0,b.ii).every(i=>i<b.vi))
  let glass=0
  for(let j=0;j<b.vi;j++){
   const [x,y,z]=b.v.subarray(5*j,5*j+3),m=b.n[j*4+3]
   if(m===78)glass++
   assert(m<50||m>57,'Old storefront card still present')
   if(l!==2||!inBell(x,z))continue
   const h=bellHeight(x,z)
   if(y>h+.2&&y<h+2.19)assert(!clear(x,z,.212),'Geometry enters walkway '+[x,y,z])
  }
  if(id===59680)triangles.push(b.ii/3)
  assert(glass>=8)
 }
}
for(let key of ['bells-type-BELL’S','bells-type-BOOK','bells-type-STORE','bells-local-map','bells-anniversary','bells-dirca-1'])assert(labels.has(key),key)
assert([...labels].filter(s=>s.startsWith('bells-shelf-')).length>=19)
assert([...labels].filter(s=>s.startsWith('bells-jacket-')).length>=30)
let frames=0,visible=0
for(let third of [true,false])for(let direction of [1,-1]){
 follow.enabled=third
 const x=direction===1?-7.829:-30.669,z=83.307,end=direction===1?-30.663:-7.833
 walk.go({x,z,a:direction===1?pi:0,b:.042})
 let stair=0
 for(let j=0;j<745;j++){
  walk.stepFrame(1/60,0,1,false,1,false)
  const p=walk.p,q=follow.camera
  assert([q.x,q.y,q.z,q.a,q.b].every(Number.isFinite))
  assert.equal(follow.active,third)
  assert(abs(p.z-z)<.013&&abs(p.x-x)<23.051)
  assert(q.y>g.height(q.x,q.z)+.236,'Lens below stairs '+[q.x,q.y,q.z])
  if(third){
   if(follow.visibility>.95)visible++
   for(let k=1;k<=17;k++){
    let X=p.x+(q.x-p.x)*k/17,Z=p.z+(q.z-p.z)*k/17
    assert(!g.occupied(X,Z,.132),'Camera blocked '+[X,Z])
   }
  }
  if(p.x< -9.505-foot&&p.x> -9.505-head)stair++
  frames++
  if(direction*(p.x-end)<0)break
 }
 assert(hypot(walk.p.x-end,walk.p.z-z)<.067)
 assert(stair>87)
}
assert(visible>1190)
console.log('Bell’s Books passed',{grid,upper,routes,frames,visible,people,triangles})

