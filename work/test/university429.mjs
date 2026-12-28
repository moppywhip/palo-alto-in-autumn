// Unfinished retail at Kipling should stay closed, but its revised
// footprint must leave the sidewalk and the lane completely passable.
import assert from 'node:assert/strict'
import {d,g,walk,report,buildingCheck} from './eastWalks.js'
import {Batch} from '../src/mesh.js'
import {kiplingPost} from '../src/eastKipling.js'
import {checkShop} from './eastInteriors.js'

const id=65774
const r=d.b.find(b=>b[0]===id)
assert.equal(r[2],15.24)
assert.equal(r[4].length,14)
buildingCheck(id,16.976,17.238,[
 [392.513,-10.846,-9.132],[410.08,-10.876,-9.146],[418.256,-10.881,-9.467],
 [410.282,-49.962,-44.472],[420.019,-43.411,-10.038],[418.721,-45.654,-43.712],[391.463,-45.7,-44.369]
])
for(let l=0;l<=2;l++){
 const b=new Batch()
 kiplingPost(b,r,l)
 for(let j=0;j<b.vi;j++){
  const [x,y,z]=b.v.subarray(j*5,j*5+3)
  assert(z>=-44.529&&x>=388.711&&x<=420.421&&z<=-10.196,'outside lot and canopies '+[x,y,z])
 }
}
const triangles=checkShop(id,[388.521,-45.489,420.536,-9.464],[],['425','429','450'])
for(let x of [389.11,391.846,398.091,403.961,409.716,416.124,418.993])assert(g.inside(x,-11.63))
for(let p of [[418.934,-30.769],[418.898,-40.361],[392.421,-43.887],[403.899,-43.813]])assert(g.inside(...p))
walk([[389.517,-47.781],[420.461,-47.742]])
walk([[385.346,-9.911],[418.811,-9.913],[420.103,-11.095],[420.076,-42.96],
 [418.819,-44.849],[413.078,-45.181],[389.512,-45.191]])
console.log({triangles})
report()
