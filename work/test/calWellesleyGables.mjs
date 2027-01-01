import assert from 'node:assert/strict'
import {Batch,scales} from '../src/mesh.js'
import {M} from '../src/palette.js'
import {lots} from './calYaleLots.js'
import {wellesleyGables,wellesleyGarage} from '../src/calWellesleyGables.js'

const {f,g,both,travel,finish}=lots([wellesleyGables,wellesleyGarage],[44396,44424],1,2)
// From the park, pass the hedge, driveway, first tree and lamp. The
// full walk stays open even on the inhabited side of the block.
both([[-498.377,-144.705],[-498.542,-127.137],[-498.255,-126.264],[-497.547,-124.827]])
both([[-498.42,-136.174],[-495.483,-135.941],[-492.65,-135.696],
 [-491.558,-135.503],[-489.416,-135.495]])
// Go around the south side of the parked SUV and along the house.
both([[-502.117,-129.094],[-497.424,-129.094],[-497.17,-127.693],
 [-491.635,-127.589],[-490.874,-127.103],[-481.917,-127.502],[-477.846,-127.575],[-474.819,-126.918],
 [-472.642,-127.215],[-470.519,-129.427],[-466.96,-129.427]])
const door=travel([[-491.926,-135.566],[-489.42,-135.503]])
assert.equal(g.floor(door),.564)
for(const [u,v]of [[-501.791,-139.141],[-494.379,-129.297],[-482.19,-130.791],
 [-463.13,-129.718],[-485.68,-125.928],[-500.174,-140.185]]){
 const {x,z}=f.sub(u,v)
 assert(g.occupied(x,z,.203)||g.inside(x,z),'Missing contact at '+[u,v])
}
// The siding must be horizontally aligned on the triangular ends too.
for(const s of [wellesleyGables,wellesleyGarage]){
 const b=new Batch()
 s.draw(b,null,2)
 let seen=0
 for(let i=0;i<b.ii;i+=3){
  if(b.n[b.i[i]*4+3]!==M.CLAP)continue
  if(Math.abs(b.n[b.i[i]*4+1])>5)continue
  const offset=j=>b.v[j*5+1]-b.v[j*5+4]*scales[M.CLAP]
  const heights=[...b.i.slice(i,i+3)].map(offset)
  assert(Math.max(...heights)-Math.min(...heights)<.001,'Siding courses tilt on '+s.id)
  seen++
 }
 assert(seen>=(s===wellesleyGarage?10:20),'Lost siding on '+s.id)
}
finish()
