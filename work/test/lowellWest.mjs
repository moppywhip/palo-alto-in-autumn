import assert from 'node:assert/strict'
import {Batch,scales} from '../src/mesh.js'
import {M} from '../src/palette.js'
import {atAsh} from '../src/calAshPlan.js'
import {lowellWest,lowellWestGarage} from '../src/lowellWest.js'
import {frontage,axis} from '../src/lowellWestPlan.js'
import {lowell658} from '../src/lowell658.js'
import {lots} from './calYaleLots.js'

const sites=[lowellWest,lowellWestGarage]
const test=lots(sites,[49081,49092],1,2),g=test.g
const route=points=>points.map(([x,z])=>atAsh(x+780,z+1700))
const walk=points=>test.both(route(points))
const height=(x,z)=>g.height(780+x,1700+z)

// From the brick strip between the planes right up to the front door.
// Approach it from either end of Lowell and from the street itself.
for(const z of [-7.841,-7.556,-7.213])walk([[-4.22,z],[21.87,z]])
walk([[axis,-10.96],[axis,-7.54],[axis,-4.637],[axis,-2.071],[axis,2.133]])
for(let [z,h]of [[-8.95,.147],[-5.711,.157],[.921,.267],[1.191,.392],[2.013,.517]])
 assert.equal(height(axis,z),h)
for(let x of [axis-.38,axis,axis+.38,15.482,16.813,17.764]){
 const z=frontage(x)
 for(let i=-8;i<=8;i++)assert(height(x,z+i*.0005)>.137,'Foot dropped at '+[x,z,i])
}
// Down the open side of the red car, far enough to reach the driveway gate.
walk([[16.72,-10.763],[16.72,-7.617],[17.71,-6.713],[17.71,.327],[16.859,2.951]])
walk([[18.923,-7.576],[19.75,-5.63],[19.784,.778]])
for(const [x,z] of [[axis,2.68],[.74,4.4],[-.2,-10.72],[16.301,-2.754],
 [14.566,2.085],[16.84,3.479],[13.917,26.274],[2.165,-5.862],
 [axis+.932,1.792],[axis-3.44,2.22]])
 assert(g.inside(x+780,z+1700)||g.occupied(x+780,z+1700,.208),'Can enter '+[x,z])
assert.equal(lowell658.grade(798.327,1696.593),null)
assert.equal(lowellWest.grade(799.28,1696.59),null)
for(let i=0;i<2;i++){
 const s=sites[i],b=new Batch()
 s.draw(b,null,2)
 let siding=0,peak=-1
 for(let k=0;k<b.ii;k+=3){
  const indices=[b.i[k],b.i[k+1],b.i[k+2]],a=indices[0]
  peak=Math.max(peak,...indices.map(i=>b.v[i*5+1]))
  if(b.n[4*a+3]!==M.CLAP||Math.abs(b.n[4*a+1])>5)continue
  const course=indices.map(i=>b.v[i*5+1]-b.v[i*5+4]*scales[M.CLAP])
  assert(Math.max(...course)-Math.min(...course)<.0004,'Siding slopes on '+s.id)
  siding++
 }
 assert(siding>=12&&peak>(i?3.95:9.14)&&peak<(i?4.098:9.25),'Gable at '+s.id)
}
test.finish()
