import assert from 'node:assert/strict'
import {Batch} from '../src/mesh.js'
import {M} from '../src/palette.js'
import {junction,markings} from '../src/land.js'
import {lowellEast} from '../src/lowellEast.js'
import {atLowell,lowellPost} from '../src/lowellJunction.js'
import {entry,drive,eastWalk,northWalk,sill} from '../src/lowellEastPlan.js'
import {atAsh} from '../src/calAshPlan.js'
import {lots} from './calYaleLots.js'

const test=lots([lowellEast],[49073],1,0),g=test.g
const walk=points=>test.both(points.map(([x,z])=>atAsh(820+x,1700+z)))
const h=(x,z)=>g.height(820+x,1700+z)
const blocked=(x,z)=>g.inside(820+x,1700+z)||g.occupied(820+x,1700+z,.18)

// The front stairs are a walk up from Lowell. The side door is
// approached from the drive and stays clear of the short railing.
for(const offset of [-.198,0,.301]){
 walk([[entry+offset,-10.883],[entry+offset,-7.362],[entry+offset,1.237]])
}
for(const z of [drive-1.036,drive,drive+1.036]){
 walk([[29.204,z],[26.481,z],[22.828,z],[20.245,z]])
}
walk([[24,drive],[21.853,17.236],[20.669,16.933],[20.524,15.777],[19.456,15.793]])
for(const d of [.33,.724,1.042]){
 walk([[-6.034,northWalk(-6.034)-d],[21.208,northWalk(21.208)-d]])
}
walk([[18.725,-7.461],[22.448,-7.457],[23.564,-7.224],[24.629,-6.658],
 [25.431,-5.592],[25.804,-4.433],[25.819,6.961],[eastWalk(24)+.686,24]])
for(const [x,z] of [[13.693,1.071],[entry,1.819],[19.14,drive],[19.489,15.174],
 [27.038,21.824],[18.771,15.748],[23.523,-2.714],[21.54,9.821],[5.02,-2.017],[-5.504,8.01],[-.4,24.166]]){
 assert(blocked(x,z),'Walk-through at '+[x,z])
}
for(const [x,z,y] of [[entry,-5.986,.153],[entry,-.42,.288],[entry,.112,.423],[entry,1.286,sill],
 [21.835,drive,.149],[20.679,15.678,.153],[19.831,15.786,.294],[19.493,15.72,.432]]){
 assert.equal(h(x,z),y,'Grade at '+[x,z])
}
for(let i=-17;i<=17;i++){
 for(const x of [entry-.46,entry,entry+.46])assert(h(x,northWalk(x)+i*.0005)>=.139)
 for(const z of [drive-1.283,drive,drive+1.282])assert(h(eastWalk(z)+i*.0005,z)>.137)
}

const {i:intersections,r:roads}=test.world.data
const corner=intersections.find(([x,z])=>atLowell(x,z))
assert.deepEqual(corner[4],[1])
assert.equal(corner[2][1][0],'Lowell Avenue')
assert(g.occupied(...lowellPost,.091))
const run=roads.find(([name,,,,,,p])=>name==='Middlefield Road'&&Math.abs(p[3]-1685.2)<.01)
for(const l of [0,1,2]){
 const b=new Batch()
 junction(b,corner,l)
 let count=0,near=Infinity,far=-Infinity
 for(let i=0;i<b.vi;i++){
  if(b.n[4*i+3]!==M.WHITELINE)continue
  const x=b.v[5*i],z=b.v[5*i+2]
  assert(Math.abs(x-843.66)<.178&&z>1685.22&&z<1690.44)
  near=Math.min(near,z)
  far=Math.max(far,z)
  count++
 }
 assert(count>0&&far-near>4.8)
 const lane=new Batch()
 markings(lane,run,l,[],intersections)
 let dashed=0
 for(let i=0;i<lane.vi;i++){
  const x=lane.v[i*5],z=lane.v[i*5+2]
  if(Math.abs(x-854)<2)continue
  assert(z<1608.5,'Extra lane after the road narrows at '+z)
  dashed++
 }
 assert(dashed>0)
}
test.finish()
