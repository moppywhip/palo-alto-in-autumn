import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {pottery,barnBase,sweep,arhaus,designLevels,returnStair} from '../src/stanfordCenter/sandPlan.js'
import {point} from '../src/stanfordMall/axis.js'
import {tread,station,fraction} from '../src/stanfordMall/flight.js'

const {abs,hypot,atan2,max,ceil,min}=Math
const world=new World(JSON.parse(readFileSync('geo/world.json')),null)
const g=world.nav,player=new Walker(world),p=player.p,cam=player.follow
cam.enabled=true
p.fov=60
function exercise(unit,f,heights,fromUpper){
 const start=(x,z,a,k,y=heights[k])=>player.go({x,z,a,b:-.137,deck:k||y>heights[0]?{layer:k,y}:null})
 let samples=0,maxStep=0,frames=0
 const rise=heights[1]-heights[0]
 // Cross the landing in each lane. Approaching from outside the turn
 // has to carry through to the other end without a floor snap.
 for(let dir of [1,-1])for(let off of [0,.208,-.217]){
  const s=dir>0?-f.foot:f.run+f.head
  start(...tread(f,s,off),0,dir>0?0:1)
  for(let j=0;j<ceil((f.run+f.foot+f.head)/.04);j++){
   let u=s+j*dir*.04,[x,z]=tread(f,u,off)
   g.move(p,x-p.x,z-p.z)
   assert(hypot(p.x-x,p.z-z)<.002,'blocked at '+[dir,off,u])
   const floor=heights[0]+rise*fraction(f,min(f.run,max(0,u)))
   assert(abs(floor-g.floor(p))<.002,'walking height '+[floor,g.floor(p)])
   samples++
  }
  assert.equal(p.deck?.layer||0,dir>0?1:0)
 }
 // Use normal controller input and the conservative camera (before
 // the native mesh sweep is ready). This used to lose the walker in
 // the middle and move the lens by a metre at the top handrail.
 for(let down of [false,true])for(let hz of [30,60]){
  let a=down?f.run+1.27:-1.44,ds=(down?-1:1)*2.156/hz
  const [x,z]=tread(f,a)
  start(x,z,atan2(tread(f,a+ds)[1]-z,tread(f,a+ds)[0]-x),+down)
  let last
  const n=ceil((f.run+2.36)/abs(ds))
  for(let i=0;i<n;i++){
   const here=station(f,p.x,p.z,.02)
   if(here>0&&here<f.run)a=here
   const [X,Z]=tread(f,a+ds*2.13)
   p.a=atan2(Z-p.z,X-p.x)
   player.stepFrame(1/hz,0,1,false,1,false)
   a+=ds
   const c=cam.camera
   assert(cam.active&&cam.visibility>.91,'lost framing '+[hz,a])
   if(last){
    const jump=hypot(last[0]-c.x,last[1]-c.y,last[2]-c.z)
    maxStep=max(maxStep,jump)
    assert(jump*hz<7.5,'camera snap '+[hz,jump,a])
   }
   last=[c.x,c.y,c.z]
   frames++
  }
  assert(abs(g.floor(p)-heights[down?0:1])<.002)
 }
 const [X,Z,a]=unit.r.arrival
 let routes=0
 function escape(){
  const path=player.planner.build(p,{x:X,z:Z,a,b:0})
  assert(path,'missing route from '+[p.x,p.z])
  for(let j=0;j<1700&&!path.finished;j++){
   const y=g.floor(p)
   path.advance(g,p,.126)
   assert(path.stalled<.339,'jam '+[p.x,p.z])
   assert(abs(y-g.floor(p))<.102,'vertical discontinuity')
  }
  assert(path.finished&&!p.deck&&hypot(p.x-X,p.z-Z)<.063)
  routes++
 }
 for(let s of [0,.007,.034,.085,.204,.39,.48,.53,.712,.94,1,1.14]){
  const t=min(1,fraction(f,s*f.run))
  start(...tread(f,s*f.run),0,t<.5?0:1,heights[0]+rise*t)
  escape()
 }
 for(let t of fromUpper){
  start(...point(f.q,...t),0,1)
  escape()
 }
 console.log('Walking line, landing and guided returns at '+unit.number,{samples,frames,maxStep,routes})
}
exercise(pottery,sweep,barnBase,[[-4.14,-5.995],[11.426,-7.55],[5.114,2.379]])
exercise(arhaus,returnStair,designLevels,[[-15.893,-6.483],[-14.617,9.993],[8.391,7.192]])
