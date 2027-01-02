import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {campusFrame} from '../src/campusLife.js'
import {position,followLead} from '../src/dogWalks.js'
import {rigs,handlers,garments,leadKey} from '../src/canineRig.js'

const data=JSON.parse(readFileSync('geo/world.json'))
const w=new World(data,null),g=w.nav
const lanes=w.life.crowd.blocks??[],ids=new Set()
const {abs,hypot,sin,cos}=Math
let checks=0,dogs=0,total=0,steps=0
assert.equal(lanes.length,(data.seneca?8:0)+(data.localSites?.includes(63612)?9:0)+(data.collegeTerrace?12:0))
for(const lane of lanes){
 const {pos,count,pitch,people,name}=lane
 const looks=new Set()
 total+=lane.length
 for(let a of people){
  assert(!ids.has(a.index))
  ids.add(a.index)
  looks.add(a.dog?garments[handlers.indexOf(a.k)]:a.k)
 }
 assert.equal(looks.size,people.length,name)
 // Check between the samples too, particularly at the sharp turn
 // from Forest onto Boyce and around the Park Boulevard island.
 for(let i=0;i<count;i++){
  const k=i*3,j=(i+1)%count*3
  const dx=pos[j]-pos[k],dz=pos[j+2]-pos[k+2]
  assert(abs(hypot(dx,dz)/pitch-1)<.04,name)
  for(let f of [0,.5]){
   const x=pos[k]+f*dx,z=pos[k+2]+f*dz
   assert.equal(g.skin(x,z),2,name+' off sidewalk at '+[x,z])
   assert(abs(g.floor({x,z})-pos[k+1])<.004,name)
   assert(!g.occupied(x,z,.36)&&!g.inside(x,z),name+' obstacle at '+[x,z])
   checks++
  }
 }
 const a=people[0]
 if(!a.dog)continue
 dogs++
 assert(handlers.includes(a.k)&&a.leash.k===leadKey&&a.support.lead)
 const size=rigs[a.dog.index].size*a.dog.s
 // Follow one whole lap and the first bend again, across clock wrap.
 let previous
 for(let frame=0;frame<Math.ceil(lane.period*24)+80;frame++){
  const time=frame/24,k=3*Math.floor(time%lane.period/lane.period*count)
  let seen=false
  campusFrame([lane],pos[k],pos[k+2],time-a.off,(r,x,y,z,yaw,speed,motion,distance)=>{
   if(a!==r)return
   seen=true
   const goal=position(g,x,y,z,yaw,time,a)
   assert(goal,name)
   const p=followLead(g,a,x,y,z,goal,time,motion,distance)
   const gap=hypot(p.x-x,p.z-z)
   assert(gap>.367&&gap<1.17,name)
   if(previous)assert(hypot(p.x-previous.x,p.z-previous.z)<2.57/24,name)
   previous=p
   for(let h of [-.306,0,.354]){
    const X=p.x+cos(p.yaw)*size*h,Z=p.z+sin(p.yaw)*size*h
    assert(!g.inside(X,Z)&&!g.occupied(X,Z,.137*size),name)
    assert(abs(p.y-g.floor({x:X,z:Z}))<.05,name)
   }
   steps++
  })
  assert(seen,name)
 }
}
console.log(lanes.length,'blocks',Math.round(total),'m',ids.size,'walkers',checks,'footway checks',dogs,'dogs',steps,'lead samples')
