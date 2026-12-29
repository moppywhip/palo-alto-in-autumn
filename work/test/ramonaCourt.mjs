// Public walk from the alley past the patio, then up to the signed
// landing. Verify every tread follows the newel instead of using a
// straight invisible ramp from the base to the office doors.
import assert from 'node:assert/strict'
import {Batch} from '../src/mesh.js'
import {tastingRoom} from '../src/wineRoom.js'
import {deLemos} from '../src/ramonaStudio.js'
import {alFresco520} from '../src/wineLanterns.js'
import {mansoorRoom} from '../src/mansoor.js'
import {boutiqueRoom} from '../src/forestSpa.js'
import {side530} from '../src/ramona530.js'
import {visit} from './shopVisit.js'
import {g,walk,report} from './eastWalks.js'
import {ramonaWest} from '../src/laneRamona.js'
import {mansoor,forestSpa} from '../src/ramona530Plan.js'
import {wineRoom,stair,steps520} from '../src/ramona520Plan.js'
// Tighter than the streamed block, which also includes the inn and
// coffee shops. This catches a world point transformed twice by a
// local roof or railing frame even if it remains in the same block.
for(let [make,x0,z0,x1,z1] of [
 [tastingRoom,59.8,47.4,77.6,56.3],
 [deLemos,52.6,47.2,76.8,60.3],
 [alFresco520,60,48.3,79.5,58.9],
 [mansoorRoom,65.5,58.3,77.1,63.9],
 [side530,65.5,58.1,77.1,59.4],
 [boutiqueRoom,69,66.3,77.1,71.7]
]){
 const b=new Batch()
 for(let l=0;l<3;l++){
  b.vi=b.ii=0
  make(b,l)
  for(let i=0;i<b.vi*5;i+=5){
   const x=b.v[i],z=b.v[i+2]
   if(!(x>=x0&&x<=x1&&z>=z0&&z<=z1))assert.fail('Escaped '+make.name+' at '+[x,z])
  }
 }
}
visit(ramonaWest,51648,wineRoom,[
 [[0,-1.45],[0,1.946],[.192,3.994],[.213,6.839],[-.251,9.733],[-.218,11.347],[1.218,11.637],[1.223,15.022]],
 [[.213,6.839],[1.131,8.833],[3.351,8.733]],
 [[-.251,9.733],[-3.071,9.698]]
])
visit(ramonaWest,51648,mansoor,[
 [[4.214,-1.171],[4.214,1.928],[3.745,3.389],[3.524,3.851],[3.292,4.122],[1.958,4.13],[1.953,1.639],[1.944,.634],[-.926,.673]],
 [[.712,.627],[-.582,.791],[-1.177,1.13],[-3.849,1.416],[-4.27,1.932]]
])
visit(ramonaWest,51648,forestSpa,[
 [[-2.462,-1.048],[-2.462,1.516],[-1.873,3.435],[-.508,3.447],[-.002,1.497],[2.816,1.358]]
])
const {Z,inner,landing,floor,rise,n,m}=stair
for(let k=0;k<3;k++){
 const path=[],r=inner+.381+k*.206
 for(let j=0;j<(n+m)*12;j++){
  const [x,z]=steps520((j+.5)/12,r)
  assert(!g.inside(x,z)&&!g.occupied(x,z,.28),'Stair obstruction '+[j,k,x,z])
  assert(Math.abs(g.floor({x,z})-floor-rise*(Math.floor(j/12)+1))<.094,'Tread mismatch '+[x,z])
  // Use chord lengths a walker can cover without a stop on every
  // half tread. Sample the actual surface twelve times as densely.
  if(j<=n*12&&j%24===0)path.push([x,z])
 }
 path.push([landing+.53,Z-r])
 if(k===1)walk([[78.247,57.234],[66.288,57.371],[62.834,57.22],[62.456,56.345],[63.326,Z+r],...path])
}
walk([[78.178,57.261],[65.837,57.322],[62.172,57.229],[61.057,56.044]])
// Take both turns from the pedestrian street at the new heaters,
// past the patio tables and the projecting bell niche. Walk through
// the entry into the bar without the directory or a camera reset.
walk([[62.299,56.107],[63.132,57.348],[67.232,57.326],[74.47,57.264],[78.342,57.174],[78.343,51.993],[75.13,51.993],[70.309,51.785]])
// Approach from Hamilton beneath the hotel balconies, turn through
// the outer arch to Mansoor, then cross the shared lobby to Forest.
// Test the return north around both stools and the corner tree.
walk([[78.3,130.86],[78.3,81.743],[78.3,65.113],[75.497,65.119],[75.45,61.245]])
walk([[75.45,68.436],[75.45,64.876],[78.3,64.998],[78.3,48.985]])
report()
