import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {World} from '../src/world.js'
import {cassis} from '../src/homerCassis.js'
import {inCassis} from '../src/homerCassisPlan.js'
import {Walker} from '../src/walker.js'
import {stepInTraffic} from './stepInTraffic.js'
import {roomAt} from '../src/rooms.js'

const w=new World(JSON.parse(readFileSync('geo/world.json')),null),g=w.nav


setPrinter(()=>[0,0,1,1])
const batch=new Batch(),hinges=[],bad=[]
cassis(batch,2)
for(let i=0;i<batch.vi;i++){
 const [x,y,z,u,v]=batch.v.subarray(i*5,i*5+5)
 if(y<.27||y>2.15)continue
 if(Math.abs(u)>2048&&v>2048){
  const X=Math.abs(u)-4096,Z=v-4096
  hinges.push([X,Z,x-X,z-Z,Math.sign(u)])
  continue
 }
 if(g.inside(x,z)||g.occupied(x,z,.149))continue
 bad.push([x,y,z].map(t=>t.toFixed(2)))
}
assert.deepEqual(bad,[])
// Swing the actual moving vertices through every walkable approach.
let clearance=99
for(let x=18.51;x<21.421;x+=.031)for(let z=431.273;z<433.67;z+=.028){
 if(g.inside(x,z)||g.occupied(x,z,.287))continue
 for(let [X,Z,a,c,d] of hinges){
  let u=Math.min(1,Math.max(0,(Math.hypot(x-X,z-Z)-2.775)/2.249)),v=d*(1-u*u*(3-2*u))*1.559
  clearance=Math.min(clearance,Math.hypot(x-X-a*Math.cos(v)-c*Math.sin(v),z-Z-c*Math.cos(v)+a*Math.sin(v)))
 }
}
assert(hinges.length>0&&clearance>.264&&clearance<.465)
// Sample each aisle and continue four full guided trips to Paly.
const walk=new Walker(w)
let N=0,stuck=[]
for(let x=16.925;x<23;x+=.092)for(let z=432.752;z<447.582;z+=.093){
 if(!inCassis(x,z)||g.inside(x,z)||g.occupied(x,z,.287))continue
 N++
 let p={x,z}
 const exit=walk.planner.fromStore([x,z],roomAt(x,z))
 if(!exit){stuck.push([x,z]);continue}
 for(let [X,Z] of exit.slice(1)){
  g.move(p,X-p.x,Z-p.z)
  if(Math.hypot(p.x-X,p.z-Z)>.032){stuck.push([x,z,X,Z]);break}
 }
}
assert.deepEqual(stuck,[])
assert(N>3930)
for(let [x,z]of [[19.964,434.162],[18.554,436.122],[21.33,440.935],[20.747,445.531]]){
 walk.go({x,z,a:0,b:0})
 assert.equal(walk.place,'Cassis')
 assert.equal(g.floor(walk.p),.151)
 assert(walk.guide(8))
 let n=0
 while(!walk.trail.finished&&n++<22600){
  walk.trail.advance(g,walk.p,.154)
  assert(walk.trail.stalled<1.1,'Blocked route from the boutique')
 }
 assert(walk.trail.finished)
}
console.log({exits:N,clearance,triangles:batch.ii/3})

// The Homer map pin sits on the south sidewalk, clear of the curb trees.
for(const [from,to] of [[0,12],[11,12],[12,5],[12,0],[12,8]]){
 walk.go(from)
 assert.equal(walk.guide(to),1)
 const goal=walk.goal
 let frames=0
 while(walk.guiding&&frames++<26500)stepInTraffic(walk,1/30,0,0,true,2)
 assert.equal(walk.arrival,goal)
 assert(Math.hypot(walk.p.x-goal.x,walk.p.z-goal.z)<.1)
}
