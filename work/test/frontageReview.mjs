// Street evidence must survive a new survey without being assigned to
// a different facade, neighboring unit or a building behind the house.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {records} from '../references/frontages.mjs'
import {alongStreet,indexOfChecks,streetCheck,modeledStreetCheck,survey} from '../mac/frontageReview.mjs'
const data=JSON.parse(readFileSync('geo/world.json'))
const raw=new Map(data.b.map(r=>[r[0],r]))
for(const r of records){
 const row=raw.get(r.id)
 assert(row,'Retired building '+r.id)
 const check=streetCheck(row)
 assert.equal(check.status,r.status,'Recheck the selected face of '+r.id)
 const notes=readFileSync('references/'+r.notes,'utf8')
 if(r.url)assert(notes.includes(r.url),'Missing photo source for '+r.id)
 else assert.match(notes,/photograph supplied/i)
}
const brick=raw.get(67008),sample=records.find(r=>r.id===67008)
assert.throws(()=>indexOfChecks([sample,sample]),/Duplicate/)
assert.throws(()=>indexOfChecks([{...sample,unknown:''}]),/Incomplete/)
assert.throws(()=>indexOfChecks([{...sample,modeledFace:[1,2,NaN]}]),/Incomplete/)
assert.equal(modeledStreetCheck(raw.get(49902)).status,'changed','replacement house fell back to survey')
const moved=structuredClone(brick)
moved[4]=moved[4].map((a,i)=>a+(i%2?0:1))
assert.equal(streetCheck(moved).status,'changed')
assert.equal(streetCheck([999999,...brick.slice(1)]).status,'unlogged')
const nearby=survey(data,{near:67008,range:42})
assert.equal(nearby[0].id,67008)
assert(nearby.every((r,i)=>!i||nearby[i-1].distance<=r.distance))
const esco=survey(data,{street:'Escobita Avenue'})
for(const [id,status] of [[67008,'front'],[67009,'front'],[49881,'partial'],[49902,'screened'],[49896,'front']]){
 const record=esco.find(r=>r.id===id)
 assert.equal(record.check.status,status)
 assert(record.fittedRoof)
}
assert(!esco.some(r=>r.id===67010))
const block=alongStreet(data,[67008,67009],42)
assert.equal(block.length,new Set(block).size)
assert(block.includes(49897)&&block.includes(49936)&&block.includes(49902))
assert(block.every(id=>esco.some(r=>r.id===id)))
assert.throws(()=>alongStreet(data,[67008],-1),/positive radius/)
const city=survey(data)
assert.equal(city.length,data.b.length)
assert.equal(city.filter(r=>r.check.status!=='unlogged').length,records.length)
console.log(city.length,'outlines,',records.length,'street references with a matching facade')
