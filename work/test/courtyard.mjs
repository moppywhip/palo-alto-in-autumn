// A standing player and a map arrival share x,z under the bridge.
import assert from 'node:assert/strict'
globalThis.stanfordDistrict=true
const bridge=11.75,garden=6.90
globalThis.stanfordGrade=(x,z,old)=>old===garden?garden:bridge
globalThis.stanfordBlocked=()=>false
const {Grounds,atStanford}=await import('../src/grounding.js')
const g=Object.create(Grounds.prototype)
const p={x:-2146.345,z:442.22,campusGround:garden}
assert(atStanford(p.x,p.z))
for(const dx of [.1,0,0,-.1,0]){
 g.shift(p,dx,0)
 assert.equal(g.floor(p),garden)
}
p.campusGround=null
g.shift(p,0,0)
assert.equal(g.floor(p),bridge)
g.shift(p,.14,0)
assert.equal(g.floor(p),bridge)
