// Exercise the same named destinations as stanfordWalk.mm. Numeric
// positions move each time someone adds doors to the map.
import {readFileSync,readdirSync} from 'node:fs'
import assert from 'node:assert/strict'
globalThis.stanfordDistrict=true
const {targetsFor}=await import('../src/directory.js')
const targets=targetsFor(JSON.parse(readFileSync('geo/world.json')))
const ids=new Set(targets.map(t=>t.id))
assert.equal(ids.size,targets.length,'duplicate destination id')
let planned=0,manual=0
for(const file of readdirSync('test').filter(name=>name.endsWith('.walk'))){
 const seen=new Set()
 for(const line of readFileSync('test/'+file,'utf8').split(/\r?\n/)){
  if(!line.trim()||line.trimStart().startsWith('#'))continue
  const args=/^\s*(\w+)\s+([01])\s+(\d+)\s+(-1|"[^"]+")\s+(.+)$/.exec(line)
  assert(args,file+' needs a quoted destination id or -1 for explicit waypoints: '+line)
  const [,name,bike,hz,key,steps]=args
  const tag=file+' '+name+' '+(bike==='1'?'ride':'walk')+' '+hz+'Hz'
  assert(!seen.has(tag),tag+' repeated')
  seen.add(tag)
  assert(Number(hz)>=10&&Number(hz)<=240,tag)
  const points=steps.trim().split(/\s+/).map(Number)
  assert(points.length%2===0&&points.every(Number.isFinite),tag+' invalid waypoint')
  if(key==='-1'){
   assert(points.length>=4,tag+' needs a second waypoint')
   manual++
  }else{
   assert.equal(points.length,2,tag+' extra waypoint')
   assert(ids.has(JSON.parse(key)),tag+' missing destination '+key)
   planned++
  }
 }
}
assert(planned&&manual)
console.log({planned,manual})
