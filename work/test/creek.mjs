// Exercise both travel layers and both travel directions at the same world
// coordinates. A bridge passing one test can still trap walkers below it.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {places} from '../src/places.js'
import {location} from '../src/sidewalk.js'
import {trainingFrame} from '../src/creekLife.js'
import {hollows} from '../src/channel.js'
import {gridKey,bridges,railroad} from '../src/creekPlan.js'
const d=JSON.parse(readFileSync('geo/world.json')),w=new World(d,null),g=w.nav
const s=g.stream,list=a=>Array.from({length:a.length/2},(_,i)=>[a[i*2],a[i*2+1]])
assert.equal(s.paths.length,6)
let steps=0
function traverse(path,deck,reverse,lower=false){
 if(reverse)path=path.slice().reverse()
 const [x,z]=path[0],p={x,z}
 s.spawn(p,lower)
 const crossed=new Set()
 let peak=0,low=100,high=-100,onDeck=0,distance=0
 for(let [X,Z]of path.slice(1)){
  const u=p.x,v=p.z,len=Math.hypot(X-u,Z-v),n=Math.ceil(len/.142)
  distance+=len
  for(let j=0;j<n;j++){
   const prev=g.floor(p);g.move(p,(X-u)/n,(Z-v)/n);const h=g.floor(p)
   const drift=Math.hypot(p.x-u-(X-u)*(j+1)/n,p.z-v-(Z-v)*(j+1)/n)
   assert(drift<.069,'Blocked at '+[p.x,p.z])
   peak=Math.max(peak,Math.abs(h-prev))
   high=Math.max(high,h);low=Math.min(low,h)
   if(p.bridge){assert.equal(p.bridge,deck);onDeck++}
   if(p.below)for(let b of [...bridges,railroad])if(b.contains(p.x,p.z))crossed.add(b.name)
   steps++
  }
 }
 if(lower){
  assert(high< -5.96&&low> -9.24&&distance>2000)
  assert.equal(crossed.size,5)
  assert(peak<.083)
 }else if(deck){
  assert(low>-.01&&peak<.15)
  assert(onDeck>deck.length*6.5)
 }else{
  assert(low< -6.5&&high>.083&&peak<.088)
  assert.equal(!!p.below,!reverse)
 }
}
for(let reverse of [false,true]){
 for(let a of bridges)for(let e of [0,a.half-.75,-a.half+.75]){
  traverse([a.point(-1,e),a.point(a.length+1,e)],a,reverse)
 }
 for(let p of s.paths)traverse(list(p),null,reverse)
 traverse(list(s.axis).filter(([x])=>x> -579&&x<877),null,reverse,true)
}
const walker=new Walker(w)
let routes=0
for(let start of [0,8,13,14,15,16])for(let end of [0,8,13,14,15,16]){
 if(start===end||![13,14,15].some(k=>k===start||k===end))continue
 walker.go(start)
 assert.equal(walker.guide(end),1)
 const tr=walker.trail,p=walker.p
 for(let i=0;i<15e3&&!tr.finished&&tr.stalled<.45;i++)tr.advance(g,p,.238)
 assert(tr.finished,`Failed to guide ${start} to ${end} at ${p.x} ${p.z}`)
 assert(Math.hypot(p.x-places[end].x,p.z-places[end].z)<.092)
 assert.equal(!!p.below,end===14)
 routes++
}
// Bridge walkers need the deck elevation rather than the river below.
const crowd=w.life.crowd,aerial=crowd.ways.filter(a=>a.tag==='bridge')
assert.equal(aerial.length,2)
for(let {path,walkers} of aerial){
 assert(walkers.length>=1)
 for(let t=0;t<path.len;t+=.098)for(let v of [-.45,0,.45]){
  const [x,y,z]=location(path,t,v),p={x,z}
  s.spawn(p,false)
  assert(Math.abs(y-g.floor(p))<.064,'Feet above the deck at '+[x,z,y])
 }
}
// Check the rendered pool list at all fifteen low-water locations.
const water=new Set()
for(let tile of s.tiles.values())if(tile.water)for(let [key,d]of tile.water){
 const x=tile.x+(key%32)*.5,z=tile.z+Math.floor(key/32)*.5
 const depths=[s.depth(x,z),s.depth(x+.5,z),s.depth(x,z+.5),s.depth(x+.5,z+.5)]
 assert(Math.max(...depths)>=d)
 assert(Math.max(...depths)<d+.362)
 water.add(d)
}
assert.equal(water.size,hollows.length)
for(let [x,z,d]of hollows){
 const tile=s.tiles.get(gridKey(x,z))
 assert.equal(tile.water.get(2*(x-tile.x)+64*(z-tile.z)),d)
 assert(s.depth(x,z)>d+.035)
}
let timber=0
for(let tile of s.tiles.values())for(let [x,z]of tile.logs){
 assert(g.occupied(x,z,.01,true))
 assert(s.distance(x,z,s.current)>1.30&&s.distance(x,z)>1.30)
 timber++
}
assert(timber>100)
// The replacement structures are tucked against the tracks. The old
// footprint in the lot would cut off this walk beside the building.
assert(g.inside(-225,-442)&&g.inside(-226,-413)&&!g.inside(-254,-447))
for(let [x,z,X,Z]of [[-295,-581,-301.41,-514],[-231.9,-467.68,-231.32,-437.33],[-219,-592,-219,-462]]){
 for(let j=0;j<=1000;j++){
  const a=x+j*(X-x)/1000,b=z+j*(Z-z)/1000
  assert(!g.occupied(a,b,.337)&&!g.inside(a,b),'Blocked field approach '+[a,b])
 }
}
for(let i=0;i<480;i++){
 const runners=[]
 trainingFrame(crowd.club,-260,-540,i*.17,(a,x,y,z)=>{
  assert(!g.occupied(x,z,.29)&&g.skin(x,z)===7)
  assert(runners.every(([u,v])=>Math.hypot(x-u,z-v)>.81))
  runners.push([x,z])
 })
 assert.equal(runners.length,12)
}
console.log({routes,steps,tiles:s.tiles.size,pools:water.size,timber})
