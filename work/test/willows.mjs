// From the sidewalk on Middlefield to both ends of the shop. Check the
// stocked displays, not just the original county building rectangle.
import assert from 'node:assert/strict'
import {d,w,g,height,walk,report} from './eastWalks.js'
import {Batch} from '../src/mesh.js'
import {building} from '../src/block.js'
import {setPrinter} from '../src/atlas.js'
import {Walker} from '../src/walker.js'
import {roomAt,rooms,roomStep} from '../src/rooms.js'
import {willowsStock} from '../src/willowsStock.js'
import {middlefieldSite} from '../src/willowsSite.js'
import {barrel} from '../src/willowsShell.js'
import {middlefield,atMarket,inWillows,willows,willowsDoor,threshold,customers60} from '../src/willowsPlan.js'
const {abs,ceil,hypot,max}=Math
const names=new Set(),b=new Batch(),parts=[],triangles=[],f=middlefield(null)
const street=(x,z)=>{const q=f.sub(x,z);return [q.x,q.z]}
const local=p=>atMarket(...p).map(k=>+k.toFixed(3))
const add=(x,z,fn,o)=>parts.push([fn,o])
willowsStock(w,add)
const cars=[]
middlefieldSite({data:d,light:{add(){}},lotCars:cars},add)
setPrinter(n=>{names.add(n.split('/')[0]);return [0,0,1,1]})
for(let id of [58082,2200633])parts.push([building,d.b.find(rec=>rec[0]===id)])
for(let l=0;l<3;l++){
 b.vi=b.ii=0
 for(let [fn,o] of parts)fn(b,o,l)
 triangles.push(b.ii/3)
 for(let i=0;i<b.vi;i++){
  let [x,y,z,u,v]=b.v.subarray(i*5,i*5+5)
  assert(Number.isFinite(x+y+z+u+v))
  assert(x>760&&z> -775&&x<890&&z< -647)
  if(!inWillows(x,z)||y<threshold+.183||y>threshold+1.965)continue
  assert(g.inside(x,z)||g.occupied(x,z,.223),'unprotected fixture '+[...local([x,z]),y])
 }
}
for(let key of ['THE WILLOWS MARKET','Willows bent sign','Willows shop local','Willows deli 2','WM goods Sculpin beer','CHECKOUT','FINE WINE'])assert(names.has(key),key)
assert(barrel(0,-8.3)>7.25&&barrel(10,-16)<5.354)
const auto=new Walker(w),p=auto.planner,room=roomAt(...street(.006,-7.749))
assert.equal(rooms[room].name,willows.name)
assert.equal(roomAt(...willowsDoor),-1)
for(let [x,y,z]of willows.lights)assert.equal(roomAt(x,z),room)
let visitors=0
customers60((q,x,z,a,pose,k)=>{
 const s=q.sub(x,z,a)
 const group=pose===0?w.life.crowd.static:w.life.crowd.patrons
 assert.equal(roomAt(s.x,s.z),pose===0?-1:room)
 const c=group.find(t=>hypot(s.x-t.x,s.z-t.z)<.002)
 assert(c&&(k<40||k>43))
 assert(g.occupied(s.x,s.z,.137),'floating shopper '+[x,z])
 assert(!g.inside(s.x,s.z),'shopper inside wall '+[x,z])
 assert(abs(c.y-height(s.x,s.z))<.012)
 visitors++
})
for(let [x,z]of cars)assert(g.inside(x,z),'missing parked car '+[...local([x,z])])
let samples=0,exits=0,trapped=[]
const [X,Z,W,H]=rooms[room].grid
for(let i=0;i<W;i++)for(let j=0;j<H;j++){
 const x=X+i*roomStep,z=Z+j*roomStep
 if(roomAt(x,z)!==room||g.inside(x,z)||g.occupied(x,z,.288))continue
 samples++
 assert.equal(height(x,z),threshold)
 if(samples%31!==1&&p.exits?.[room]?.[j*W+i])continue
 const steps=p.fromStore([x,z],room)
 if(!steps||roomAt(...steps.at(-1))!==-1){trapped.push(local([x,z]));continue}
 let s={x,z}
 for(let [u,v]of steps.slice(1)){
  const n=max(1,ceil(hypot(s.x-u,s.z-v)/.066)),dx=(u-s.x)/n,dz=(v-s.z)/n
  for(let t=0;t<n;t++)g.move(s,dx,dz)
  assert(hypot(s.x-u,s.z-v)<.049,'stalled at '+local([u,v])+' from '+local([x,z]))
 }
 exits++
}
assert(!trapped.length,JSON.stringify([trapped.length,trapped.slice(0,5),trapped.at(-1)]))
for(let path of [
 [[.11,8.224],[.035,1.586],[.036,-2.961],[1.492,-4.849],[1.398,-6.713],[.876,-7.489],[.045,-10.755],[.385,-13.115],[.047,-16.408],[.829,-19.105],[.965,-22.685]],
 [[.331,-13.551],[-7.949,-13.38],[-7.949,-19.154],[-7.874,-21.687],[-7.501,-22.532],[-1.478,-22.531]],
 [[1.09,-7.022],[3.884,-6.183],[4.85,-10.03],[4.873,-15.214],[5.733,-16.205],[5.573,-21.274],[5.726,-22.059]]
])walk(path.map(([x,z])=>street(x,z)))
assert(samples>10000&&exits>300)
console.log({triangles,visitors,cars:cars.length,samples,exits})
report()
