// The paired courtyards, folding windows and single-leaf door on Emerson.
import assert from 'node:assert/strict'
import {d,w,g,height,walk,report} from './eastWalks.js'
import {Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {building} from '../src/block.js'
import {Walker} from '../src/walker.js'
import {rooms,roomAt,roomStep} from '../src/rooms.js'
import {diningRoom,evvia,evviaTables,evviaGuests,evviaLights} from '../src/evviaPlan.js'
import {decks,deckExit,deckGuests,sidewalkDining} from '../src/parkletPlan.js'

const {hypot,abs,min,max,ceil,sin,cos}=Math
const rec=d.b.find(r=>r[0]===59628),b=new Batch(),doors=[],names=new Set(),triangles=[]
const room=rooms.findIndex(r=>r.name==='Evvia Estiatorio')
assert(room>=0)
assert.equal(evviaLights.length,24)
for(let [x,y,z,r,p]of evviaLights)assert(roomAt(x,z)===room&&y>1&&y<3.608&&r>1.5&&p>.21)
setPrinter(name=>{names.add(name.split('/')[0]);return [0,0,1,1]})
const f=diningRoom(null),p=(x,d)=>{
 const [u,,v]=f.p(x,0,-d)
 return [u,v]
}
for(let l=0;l<3;l++){
 b.vi=b.ii=0
 building(b,rec,l)
 triangles.push(b.ii/3)
 const hinges=new Set()
 for(let j=0;j<b.vi;j++){
  const [x,y,z,u,v]=b.v.subarray(j*5,j*5+5),m=b.n[4*j+3]
  if(z< -102.715)continue
  assert(Number.isFinite(x+y+z+u+v))
  assert(m<50||m>57)
  if(abs(u)>2048&&v>2048){
   const X=abs(u)-4096,Z=v-4096
   hinges.add(Z)
   if(l===2)doors.push([X,Z,x-X,z-Z,Math.sign(u)])
  }else if(!(m>=25&&m<=35)){
   const h=y-height(x,z)
   if(h>.191&&h<1.942)assert(g.inside(x,z)||g.occupied(x,z,.223),'fixture at '+[x,y,z])
  }
 }
 assert.equal(hinges.size,1)
}
for(let name of ['420','420 posted menu','420 forged iron','420 indigo weave','420 blue plate'])assert(names.has(name))
const people=[]
function party(indoor){
 return (t,x,z,a,action,k)=>{
  const q=t.sub(x,z,a)
  const person=w.life.crowd.patrons.find(v=>hypot(v.x-q.x,v.z-q.z)<.001&&abs(v.a-q.a)<.001)
  assert(person&&roomAt(q.x,q.z)===(indoor?room:-1),'missing diner '+[q.x,q.z])
  assert(g.occupied(q.x,q.z,.092)||g.inside(q.x,q.z))
  assert(abs(person.y-height(q.x,q.z)-(action===5?.302:0))<.016)
  for(let v of people)assert(hypot(v.x-q.x,v.z-q.z)>.533,'touching '+[v.x,v.z,q.x,q.z])
  if(action===15)assert(person.act===15&&person.k>=102&&person.k<=113&&person.s===1,'missing silverware')
  people.push(person)
 }
}
evviaGuests(party(true))
deckGuests(party(false))
let covers=0,chefs=0,plates=0,outdoor=0
evviaTables(null,null,(q,k,h,d,style)=>{
 covers++
 if(h===.785)chefs++
 if(k>0&&style!=='bar')plates++
 if(k)assert(people.some(v=>hypot(v.x-q.x,v.z-q.z)<.001))
 assert(g.inside(q.x,q.z)||g.occupied(q.x,q.z,.064))
})
assert.equal(chefs,18)
assert(covers>58&&plates>26)
sidewalkDining(null,null,(q,k)=>{
 if(k)assert(people.some(v=>hypot(v.x-q.x,v.z-q.z)<.001))
 outdoor++
})
assert.equal(outdoor,30)
let clear=9
for(let x=-11.72;x< -7.924;x+=.048)for(let z=-102.836;z< -100.471;z+=.053){
 if(g.occupied(x,z,.287)||g.inside(x,z))continue
 for(let [u,w,a,b,d]of doors){
  const v=min(1,max(0,(hypot(x-u,z-w)-2.775)/2.249)),r=d*(1-v*v*(3-2*v))*1.559
  clear=min(clear,hypot(x-u-a*cos(r)-b*sin(r),z-w-b*cos(r)+a*sin(r)))
 }
}
assert(clear>.247&&clear<.591,'door clearance '+clear)
for(let {start,end,level}of decks){
 for(let z=end+.68;z<start-.48;z+=.13)assert.equal(height(-5.537,z),level)
 walk([[-5.56,end+.643],[-5.56,start-.586]])
 for(let [x,z]of w.life.list)assert(x> -2.953||x< -7.261||z<end-2.28||z>start+2.28,'parked on platform')
}
walk([[-8.035,-114.387],[-8.035,-87.371]])
walk([[-8.146,-101.672],[-11.031,-101.672]])
const route=[[6.27,1.306],[4.288,1.299],[4.118,2.657],[3.733,4.215],[3.617,6.662],[4.582,7.895],[4.451,8.931],[3.78,9.52],[3.523,10.557],[2.698,12.075],[1.969,12.496],[.146,12.534],[-1.792,12.11]]
walk(route.map(a=>p(...a)))
const auto=new Walker(w),planner=auto.planner
let count=0
const [X,Z,W,H]=evvia.grid
for(let i=0;i<W;i++)for(let j=0;j<H;j++){
 let x=X+roomStep*i,z=Z+roomStep*j
 if(roomAt(x,z)!==room||g.inside(x,z)||g.occupied(x,z,.287))continue
 count++
 assert.equal(height(x,z),evvia.y)
 const p=planner.fromStore([x,z],room)
 assert(p&&roomAt(...p.at(-1))===-1,'trapped in restaurant '+[x,z])
 if(!g.occupied(x,z,.317))assert(planner.exits[room][i+j*W],'disconnected '+[x,z])
 let a={x,z}
 for(let [u,v]of p.slice(1)){
  let n=ceil(hypot(u-a.x,v-a.z)/.071),dx=(u-a.x)/n,dz=(v-a.z)/n
  for(let k=0;k<n;k++){
   const h=g.floor(a)
   g.move(a,dx,dz)
   assert(abs(h-g.floor(a))<.045)
  }
  assert(hypot(a.x-u,a.z-v)<.046,'blocked path '+[x,z,u,v,a.x,a.z])
 }
}

assert(count>4200)
for(let {start,end} of decks){
 for(let x=-6.783;x< -3.9;x+=.116)for(let z=end+.31;z<start-.28;z+=.128){
  const t=deckExit(x,z)
  if(!t||g.occupied(x,z,.287)||g.inside(x,z))continue
  assert(planner.fromStore([x,z],t.name,t.grid),'no deck exit '+[x,z])
 }
}
for(let [x,z]of [p(1.969,12.496),p(3.733,4.215),p(3.617,6.662),[-5.568,-95.97],[-5.56,-108.53]]){
 auto.go({x,z,a:0,b:0})
 if(x< -10)assert.equal(auto.place,'Evvia Estiatorio')
 assert(auto.guide(8))
 let n=0
 while(!auto.trail.finished&&n++<23607){
  auto.trail.advance(g,auto.p,.153)
  assert(auto.trail.stalled<1.1,'blocked route from '+[x,z])
 }
 assert(auto.trail.finished)
}
report()
console.log({triangles,covers,plates,outdoor,people:people.length,count,clear})
