// Ramona through the arcade, both flights to its upper gallery and
// sight lines through the little north-facing corner bakery.
import assert from 'node:assert/strict'
import {d,w,g,walk,report,height} from './eastWalks.js'
import {Walker} from '../src/walker.js'
import {Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {building} from '../src/block.js'
import {rooms,roomAt,roomStep} from '../src/rooms.js'
import {marvel,sideGuests} from '../src/ramonaSidePlan.js'
import {plazaHeight,galleryGrid} from '../src/ramonaSteps.js'
const {abs,hypot,atan2,sin,cos,min,max,round,ceil}=Math
const names=new Set(),doors=[],triangles=[],b=new Batch()
setPrinter(id=>{names.add(id.split('/')[0]);return [0,0,1,1]})
for(let id of [1012,1013]){
 const row=d.b.find(a=>a[0]===id)
 if(id===1013)assert.deepEqual(row[4].slice(8,14),[99.288,53.575,94.52,53.575,94.52,71.59])
 for(let l=0;l<=2;l++){
  b.vi=b.ii=0
  building(b,row,l)
  triangles.push(b.ii/3)
  const hinges=new Set(),upper=[0,0,0,0]
  let gable=0,wing=0,rear=0
  for(let i=0;i<b.vi;i++){
   let [x,y,z,u,v]=b.v.subarray(i*5,i*5+5),m=b.n[i*4+3]
   assert(Number.isFinite(x+y+z+u+v))
   assert(m<50||m>57,'stock shop image')
   if(id===1013){
    if(x<96.18&&x>94&&z>53.57&&z<60.31)gable=max(gable,y)
    if(x>100&&x<115.68&&z>46.72&&z<55.58)wing=max(wing,y)
    if(x>114.1&&x<115.5&&z>66&&z<71.5)rear=max(rear,y)
    if(m===16||m===23){
     if(x<95&&z>53.575&&z<60.307&&y>4.9&&y<7.4)upper[0]++
     if(x<95&&z>53.575&&z<60.307&&y>9&&y<11.5)upper[1]++
     if(x<95&&z>60.5&&z<71.4&&y>4.9&&y<7.4)upper[2]++
     if(x<97&&z>60.5&&z<71.4&&y>8.5&&y<11)upper[3]++
    }
   }else if(z<24.56)continue
   const h=y-height(x,z)
   if(abs(u)>2048&&v>2048){
    const X=abs(u)-4096,Z=v-4096
    hinges.add(X)
    if(l===2)doors.push([X,Z,x-X,z-Z,Math.sign(u)])
   }else if(h>.19&&h<1.927&&m!==30&&m!==31&&m!==36)assert(g.inside(x,z)||g.occupied(x,z,.258),'unmarked fixture '+[id,l,x,y,z])
  }
  assert.equal(hinges.size,id===1012?0:1)
  if(id===1012)continue
  assert(abs(gable-13.18)<.31&&abs(wing-14.73)<.28&&abs(rear-13.79)<.238,'roof levels '+[gable,wing,rear])
  assert(upper.every(n=>n>=8),'missing upper windows '+upper)
 }
}
for(let k of ['103 copper','103 menu','De Novo','250 University Avenue','Ramona courtyard directory','citiplaza 106','106 display','107 crest 1','107 raised letters','Fruit Tart','Ube Tart','107 rattan'])assert(names.has(k),k)
const visitors=[],room=rooms.findIndex(r=>r.name==='Marvel Cake')
assert(room>0)
for(let patio of [true,false])sideGuests((f,x,z,a)=>{
 const q=f.sub(x,z,a)
 const p=w.life.crowd[patio?'static':'patrons'].find(v=>hypot(v.x-q.x,v.z-q.z)<.001&&abs(v.a-q.a)<.001)
 assert(p,'missing customer')
 assert.equal(roomAt(p.x,p.z),p.z>=53.81&&p.z<=60.176?room:-1)
 assert(g.occupied(p.x,p.z,.12)||g.inside(p.x,p.z))
 assert.equal(p.y,f.y)
 for(let v of visitors)assert(hypot(p.x-v.x,p.z-v.z)>.57)
 visitors.push(p)
},patio)
assert.equal(visitors.length,22)
const auto=new Walker(w),planner=auto.planner
const x0=marvel.x-marvel.door,z0=marvel.z+marvel.recess
let clear=9,count=0,walked=0
for(let x=x0-1.937;x<x0+1.944;x+=.021)for(let z=z0-1.964;z<z0+.825;z+=.026){
 if(g.inside(x,z)||g.occupied(x,z,.287))continue
 for(let [u,w,a,b,d]of doors){
  let v=min(1,max(0,(hypot(x-u,z-w)-2.775)/2.249)),r=d*(1-v*v*(3-2*v))*1.559
  clear=min(clear,hypot(x-u-a*cos(r)-b*sin(r),z-w-b*cos(r)+a*sin(r)))
 }
}
assert(clear>.246&&clear<.485,'moving glass clearance '+clear)
const [X,Z,W,H]=marvel.grid
for(let i=0;i<W;i++)for(let j=0;j<H;j++){
 let x=X+roomStep*i,z=Z+roomStep*j
 if(roomAt(x,z)!==room||g.inside(x,z)||g.occupied(x,z,.287))continue
 count++
 assert.equal(height(x,z),marvel.y)
 const p=planner.fromStore([x,z],room)
 assert(p&&roomAt(...p.at(-1))===-1,'trapped in bakery '+[x,z])
 if(!g.occupied(x,z,.317))assert(planner.exits[room][i+j*W],'disconnected '+[x,z])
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
console.log({triangles,count,walked,clear})
assert(count>221)
walk([[92.51,29.95],[92.51,48.812],[96.75,48.812],[96.75,51.074],[96.75,57.039],[96.302,57.431],[96.302,59.511]])
walk([[92.418,54.907],[92.418,65.369],[94.393,65.369]])
walk([[92.66,43.712],[97.579,43.712],[102.815,43.726],[115.76,43.13],[125.09,43.13]])
for(let [x,z,shop]of [[96.75,56.776,true],[96.302,59.513,true],[101.55,41.832],[99.807,39.924],[97.22,35.925]]){
 auto.go({x,z,a:0,b:0})
 if(shop)assert.equal(auto.place,'Marvel Cake')
 assert(auto.guide(8))
 let n=0
 while(!auto.trail.finished&&n++<23607){
  auto.trail.advance(g,auto.p,.153)
  assert(auto.trail.stalled<1.1,'route to Paly blocked')
 }
 assert(auto.trail.finished)
}
report()
let escaped=0
for(let x=96.72;x<102.21;x+=.055)for(let z=35.176;z<42.4;z+=.051){
 if(plazaHeight(x,z)===null||g.occupied(x,z,.287)||g.inside(x,z))continue
 const a={x,z},path=auto.planner.fromStore([x,z],'gallery',galleryGrid)
 assert(path&&path.at(-1)[0]<96.72,'no stair exit '+[x,z])
 for(let [u,v]of path.slice(1)){
  const n=ceil(hypot(u-a.x,v-a.z)/.085),dx=(u-a.x)/n,dz=(v-a.z)/n
  for(let k=0;k<n;k++)g.move(a,dx,dz)
  assert(hypot(a.x-u,a.z-v)<.046,'blocked descent '+[x,z,a.x,a.z,u,v])
 }
 escaped++
}
assert(escaped>2350)

// Ascend and descend off-centre as well. The stair slope closes up the
// chase view. Check its actual ground separation and all camera rays.
const dt=1/60
const player=new Walker(w),p=player.p,follow=player.follow
follow.enabled=true
let frames=0,visible=0,near=9
for(let a of [-.17,0,.144])for(let s of [1,-1]){
 const route=[[94.011,35.926+a],[99.837+a,35.926+a],[99.837+a,41.835+a*.16],[101.657,41.834]]
 assert(abs(height(...route[1])-1.592)<.002)
 assert(abs(height(...route[2])-4.29)<.002)
 walk(route,.067,false)
 if(s<0)route.reverse()
 let [x,z]=route[0]
 player.go({x,z,a:0,b:-.023})
 for(let [X,Z]of route.slice(1)){
  p.a=atan2(Z-p.z,X-p.x)
  let n=round(hypot(X-p.x,Z-p.z)/(2.156*dt))
  for(let j=0;j<n+16;j++){
   player.stepFrame(dt,0,j<n?1:0,false,1,false)
   const q=follow.camera
   near=min(near,q.y-height(q.x,q.z))
   assert(follow.active&&near>.235,'low camera on steps')
   for(let k=1;k<=13;k++){
    const x=p.x+(q.x-p.x)*k/13,z=p.z+(q.z-p.z)*k/13
    assert(!g.occupied(x,z,.106),'camera crosses wall '+[x,z])
   }
   frames++
   if(follow.visibility>.95)visible++
  }
  assert(hypot(p.x-X,p.z-Z)<.12,'blocked step')
 }
}
assert(visible>frames*.724)
console.log({frames,visible,near,escaped})
