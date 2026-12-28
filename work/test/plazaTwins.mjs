import assert from 'node:assert/strict'
import {d,w,g,walk,report} from './eastWalks.js'
import {Walker} from '../src/walker.js'
import {Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {building} from '../src/block.js'
import {rooms,roomAt,roomStep} from '../src/rooms.js'
import {twinGuests,vic,fox,z0,y0} from '../src/plazaTwinPlan.js'

const {abs,hypot,ceil,cos,sin,max,min}=Math
const names=new Set(),patrons=[],doors=[],triangles=[],b=new Batch()
setPrinter(id=>{names.add(id.split('/')[0]);return [0,0,1,1]})
const row=d.b.find(a=>a[0]===59635)
for(let l=0;l<3;l++){
 b.vi=b.ii=0
 building(b,row,l)
 triangles.push(b.ii/3)
 const pairs=new Set()
 for(let i=0;i<b.vi;i++){
  let [x,y,z,u,v]=b.v.subarray(i*5,i*5+5),m=b.n[i*4+3]
  assert(Number.isFinite(x+y+z+u+v))
  assert(m<50||m>57,'stock shop image')
  if(y<.27||y>2.151)continue
  if(abs(u)>2048&&v>2048){
   const X=abs(u)-4096,Z=v-4096
   pairs.add(X)
   if(l===2)doors.push([X,Z,x-X,z-Z,Math.sign(u)])
  }else assert(g.inside(x,z)||g.occupied(x,z,.148),'unmarked fixture at '+[x,y,z])
 }
 assert.equal(pairs.size,4)
}
for(let name of ['222','230','222 mobile','G-1000','230 trail 0','230 plaid','fox 230','Authorized Retailer','5G Home Internet'])assert(names.has(name),name)
twinGuests((f,x,z,a)=>{
 const q=f.sub(x,z,a)
 const p=w.life.crowd.patrons.find(v=>hypot(v.x-q.x,v.z-q.z)<.001&&abs(v.a-q.a)<.001)
 assert(p&&rooms[roomAt(p.x,p.z)].name===(q.x<58?vic:fox).name,'missing shopper')
 assert(g.occupied(p.x,p.z,.121)||g.inside(p.x,p.z))
 assert.equal(p.y,y0)
 patrons.push(p)
})
assert.equal(patrons.length,11)
const planner=new Walker(w).planner,exits=[]
for(let s of [vic,fox]){
 const room=rooms.findIndex(r=>r.name===s.name),[X,Z,W,H]=s.grid
 assert(room>0)
 assert(planner.fromStore([s.x-s.door,z0+s.recess+.358],room))
 // Re-evaluate the two moving panels on both approaches, sample all
 // unblocked positions on the interior planning grid and walk 1 in 9.
 let clear=9,count=0,walked=0
 let hinges=doors.filter(([x])=>abs(x-s.x)<2)
 for(let x=s.x-s.door-1.937;x<s.x-s.door+1.944;x+=.024)for(let z=z0-.934;z<z0+s.recess+.825;z+=.031){
  if(g.inside(x,z)||g.occupied(x,z,.287))continue
  for(let [u,w,a,b,d]of hinges){
   let v=min(1,max(0,(hypot(x-u,z-w)-2.775)/2.249)),r=d*(1-v*v*(3-2*v))*1.559
   clear=min(clear,hypot(x-u-a*cos(r)-b*sin(r),z-w-b*cos(r)+a*sin(r)))
  }
 }
 assert(clear>.257&&clear<.485,'moving glass clearance '+clear)
 for(let i=0;i<W;i++)for(let j=0;j<H;j++){
  let x=X+roomStep*i,z=Z+roomStep*j
  if(roomAt(x,z)!==room||g.inside(x,z)||g.occupied(x,z,.287))continue
  count++
  assert.equal(g.floor({x,z}),y0)
  const p=planner.fromStore([x,z],room)
  assert(p&&roomAt(...p.at(-1))===-1,'trapped in '+[s.name,x,z])
  if(!g.occupied(x,z,.317))assert(planner.exits[room][i+j*W])
  if((i+7*j)%9)continue
  let a={x,z}
  for(let [u,v]of p.slice(1)){
   let n=ceil(hypot(u-a.x,v-a.z)/.069),dx=(u-a.x)/n,dz=(v-a.z)/n
   for(let k=0;k<n;k++){
    const h=g.floor(a)
    g.move(a,dx,dz)
    assert(abs(h-g.floor(a))<.045)
   }
   assert(hypot(a.x-u,a.z-v)<.046,'blocked path '+[x,z,u,v,a.x,a.z])
  }
  walked++
 }
 assert(count>2963&&walked>308)
 exits.push({shop:s.name,count,walked,clear})
}
console.log({triangles,exits})

const routes=(s,points)=>walk(points.map(([x,d])=>[s.x-x,z0+d]))
routes(vic,[[0,-1.469],[0,1.47],[-2.126,1.58],[-2.123,12.965],[1.99,12.981],[2.126,4.823],[-1.58,4.78]])
routes(fox,[[-.718,-1.447],[-.718,5.238],[-.336,5.614],[-.336,8.143],[-1.41,8.884],[-1.234,14.442],[1.383,14.409]])
routes(fox,[[-1.21,14.038],[-1.991,15.791],[-1.988,17.843]])
const auto=new Walker(w)
for(let [s,x,a]of [[vic,-2.038,6.481],[vic,1.683,15.67],[fox,-1.178,12.478],[fox,-2.031,17.672]]){
 auto.go({x:s.x-x,z:z0+a,a:0,b:0})
 assert.equal(auto.place,s.name)
 assert(auto.guide(8))
 let n=0
 while(!auto.trail.finished&&n++<23607){
  auto.trail.advance(g,auto.p,.153)
  assert(auto.trail.stalled<1.1,'route to Paly blocked')
 }
 assert(auto.trail.finished)
}
report()
