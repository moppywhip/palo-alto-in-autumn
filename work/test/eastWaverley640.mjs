// Follow both public approaches around the bungalows, including the
// offset gallery door. Check all four flights with the tracking camera.
import assert from 'node:assert/strict'
import {d,g,height,buildingCheck,checkParking,checkCuts,checkLabels,walk,report} from './eastWalks.js'
import {Batch} from '../src/mesh.js'
import {building} from '../src/block.js'
import {courtCar} from '../src/eastWaverley646.js'
buildingCheck(64476,5.746,5.973,[
 [330.379,228.176,243.065],[328.978,230.67,232.59],[327.059,230.333,232.362],
 [326.692,230.284,232.26],[313.94,234.491,238.824],[321.724,238.174,241.758],
 [311.76,228.542,229.121],[308.863,228.58,239.118]
])
buildingCheck(64477,5.765,6.041,[
 [307.414,232.56,240.217],[305.126,239.189,241.604],[301.619,231.441,233.974],
 [298.341,230.003,241.311]
])
checkCuts(64476,1)
checkParking(courtCar)
checkLabels(['640','646','MASTERWORKS','FINE ART','Waverley colour studies 0'])
for(let l of [0,1,2]){
 const batch=new Batch()
 building(batch,d.b.find(([id])=>id===64476),l)
 let panes=0
 for(let i=0;i<batch.vi;i++){
  let m=batch.n[i*4+3]
  if(m===78)panes++
  assert(m<50||m>57)
 }
 assert(panes>=12)
}
for(let z of [231.764,232.029,232.403])walk([[333.471,z],[326.688,z]])
walk([[326.782,230.326],[326.782,232.218],[333.628,232.218]])
walk([[333.779,226.159],[333.779,246.612]])
walk([[331.108,229.115],[331.108,237.663]])
walk([[336.641,240.925],[330.026,240.925],[325.311,238.99],[308.307,238.99],
 [308.307,228.817],[314.99,228.817]])
walk([[308.463,239.643],[304.255,239.643]])
walk([[301.637,230.1],[301.637,233.904]])
walk([[313.962,239.211],[313.962,234.537]])
for(let [x,z,t]of [[326.761,232.091,1.084],[313.571,234.992,.796],[304.942,239.685,.972],[301.618,233.609,.866]]){
 assert(Math.abs(height(x,z)-t)<.006)
}
for(let [x,z]of [[325.937,232.007],[327.55,234.712],[303.681,239.921],[311.578,241.267],[321.838,242.641]])assert(g.occupied(x,z,.14)||g.inside(x,z))
report()
