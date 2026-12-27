// Check full runs of gallery, not just the points where the map drops you.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {village,arcadeGrade,villageLocal} from '../src/villagePlan.js'
import {runs} from '../src/villageRoofs.js'
import {units} from '../src/villageDirectory.js'
import {location} from '../src/sidewalk.js'
const world=new World(JSON.parse(readFileSync('geo/world.json')),null)
const g=world.nav,c=world.life.crowd
let samples=0
function clear(x,z,pad,label){
 if(g.skin(x,z)!==11||g.occupied(x,z,pad)||g.inside(x,z)){
  const coords=villageLocal(x,z).map(n=>n.toFixed(3))
  assert.fail(label+' at '+coords+' blocked at '+pad+' m radius')
 }
 assert.equal(g.floor({x,z}),arcadeGrade)
 samples++
}
assert.equal(units.length,73)
for(let [k,[x,z,a,L,d]] of runs.entries()){
 const f=village(null).sub(x,z,a)
 // Runs 1 and 10 terminate against a service wall, square on.
 for(let i=.566;i<L-.566;i+=.1){
  let p=f.sub(i,d/2)
  clear(p.x,p.z,.41,'Arcade '+k)
 }
 const shops=units.filter(v=>v.run===k).sort((a,b)=>a.at-b.at)
 let end=0
 for(let v of shops){
  assert(Math.abs(v.at-v.w/2-end)<.011,'Open seam on row '+k)
  end+=v.w
  if(v.entry===null)continue
  for(let j=.545;j<d*.51;j+=.125){
   let p=v.q.sub(v.entry*v.w,j)
   clear(p.x,p.z,.286,'Entry '+v.text)
  }
 }
 if(shops.length)assert(Math.abs(end-L)<.013)
}
let walkers=0
for(let {path,walkers:group,tag} of c.ways)if(tag==='gallery'){
 walkers+=group.length
 for(let i=0;i<path.len;i+=.2){
  let [x,y,z]=location(path,i)
  clear(x,z,.222,'Shopper')
  assert.equal(y,arcadeGrade)
 }
}
assert(walkers>20)
assert(world.village.cars>250&&world.village.placed>480)
console.log(samples,'clear samples,',units.filter(v=>v.entry!==null).length,'entries,',walkers,'walking shoppers')

