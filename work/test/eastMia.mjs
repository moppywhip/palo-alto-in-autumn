// Distinct access to the stair, the basement and the lobby. Verify each
// slope in both directions and use the geometry of the upper floors to
// check for low headroom through the covered part of the drive.
import assert from 'node:assert/strict'
import {g,d,height,buildingCheck,checkLabels,checkCuts,walk,report} from './eastWalks.js'

buildingCheck(65480,25.83,26.23,[
 [574.203,-299.118,-291.441],
 [579.318,-300.942,-290.375],
 [581.432,-300.931,-291.071],
 [593.734,-303.974,-291.185],
 [591.404,-303.864,-291.248]
])
buildingCheck(57839,5.554,6.002)
assert.equal(d.b.find(r=>r[0]===57839)[11]?.length,3)
checkLabels(['mia','535 Everett','P A L O','LUXURY APARTMENTS','BBQ GUIDELINES'])
checkCuts(65480,1)
for(let [x,z,y] of [[579.352,-299.936,-1.103],[574.216,-298.976,1.524],[593.51,-303.914,1.524],[574.217,-293.534,.15]]){
 assert(Math.abs(height(x,z)-y)<.012,[x,z])
}
for(let [x,z] of [[572.385,-295.39],[572.731,-335.913],[580.331,-301.976],[585.192,-296.741],[574.135,-300.096],[594.441,-305.206]]){
 assert(g.inside(x,z)||g.occupied(x,z,.247),[x,z])
}
walk([[562.077,-290.451],[613.841,-290.451]])
for(let x of [573.786,574.148,574.537])walk([[x,-290.331],[x,-299.118]])
for(let x of [577.096,579.422,581.444])walk([[x,-288.441],[x,-300.917]])
for(let x of [590.752,593.511,596.118])walk([[x,-290.182],[x,-303.924]])
walk([[574.161,-298.972],[574.151,-292.461],[574.996,-291.391],[578.841,-291.122],[579.337,-293.116],[579.331,-300.643]])
report()
