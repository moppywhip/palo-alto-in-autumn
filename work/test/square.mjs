import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Batch} from '../src/mesh.js'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {setPrinter} from '../src/atlas.js'
import {square,plazaTables} from '../src/lytton.js'
import {places} from '../src/places.js'
const data=JSON.parse(readFileSync('geo/world.json'))
const w=new World(data,null),g=w.nav,c=w.life.crowd
const trees=data.t.filter(t=>t[7]===3),chairs=[]
assert.equal(trees.length,13)
assert.equal(trees.filter(t=>t[2]===0).length,4)
assert(c.ways.filter(t=>t.tag==='square').length>=2)
plazaTables(null,(v,_,seats)=>{
 for(let [q] of seats){
  chairs.push(q)
  assert(g.occupied(q.x,q.z,.286))
  for(let [x,z] of trees)assert(Math.hypot(x-q.x,z-q.z)>1.27,`well too close to chair at ${q.x},${q.z}`)
  for(let f of chairs)if(f!==q)assert(Math.hypot(f.x-q.x,f.z-q.z)>.711)
 }
})
setPrinter(()=>[0,0,1,1])
for(let lv=0;lv<=2;lv++){
 const b=new Batch()
 square(b,trees,lv)
 assert(b.v.subarray(0,b.vi*5).every(Number.isFinite))
 assert(b.i.subarray(0,b.ii).every(i=>i<b.vi))
 let water=0,spray=0,drop=0,lo=1,hi=0
 for(let i=0;i<b.vi;i++){
  let m=b.n[i*4+3],[x,y,z,u,v]=b.v.subarray(i*5,i*5+5)
  if(m===48){
   assert(g.occupied(x,z,.285)||g.inside(x,z))
   assert(x+z<=29.85)
   lo=Math.min(y,lo);hi=Math.max(y,hi)
   water++
  }else if(m===49){
   if(u>=32){
    assert(u<32.844&&v>=0&&v<64)
    drop++
   }
   spray++
  }
 }
 assert(water>=(lv?95:31)&&hi>.591&&lo<.201&&spray>1000)
 if(lv)assert(drop>1000)
}
let walker=new Walker(w)
for(let [x,z] of [[places[1].x,places[1].z],[9.19,12.356],[12.983,22.021],[32.616,31.541],[18.103,37.345]]){
 walker.go({x,z,a:0,b:0})
 assert.equal(walker.place,'Lytton Plaza')
 assert(Math.hypot(x-walker.p.x,z-walker.p.z)<.06)
 assert(walker.guide(8))
 for(let i=0;i<27000&&!walker.trail.finished;i++)walker.trail.advance(g,walker.p,.118)
 assert(walker.trail.finished)
}
console.log(trees.length,'trees,',chairs.length,'bistro chairs, three levels of the fountain, five guided walks to Paly')

