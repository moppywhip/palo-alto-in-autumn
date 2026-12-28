// The surveyed points on the stairs and under the east balconies are
// intentionally inside the original city contour. Check visual clearance
// independently of the navigation polygons and both approach directions.
import assert from 'node:assert/strict'
import {sedan} from '../src/eastEverett360Plan.js'
import {g,height,buildingCheck,checkLabels,checkParking,checkCuts,walk,report} from './eastWalks.js'

buildingCheck(57596,18.81,19.611,[
 [271.534,-276.986,-266.137],
 [284.341,-274.136,-240.415],
 [282.965,-273.822,-266.773],
 [283.719,-258.472,-246.517]
])
checkLabels(['360','PRIVATE'])
checkCuts(57596,1)
checkParking([sedan])
for(let [x,z,y]of [[271.521,-273.287,.151],[271.519,-270.374,.477],[271.534,-266.107,1.528],[284.413,-251.417,.153]]){
 assert(Math.abs(height(x,z)-y)<.012,[x,z])
}
for(let [x,z]of [[271.527,-265.417],[265.346,-271.462],[274.233,-268.551],[278.534,-221.317],[281.489,-251.024]])assert(g.inside(x,z))
walk([[258.012,-274.937],[289.112,-274.937]])
walk([[271.523,-275.71],[271.523,-266.139]])
walk([[270.897,-274.812],[270.894,-266.169]])
walk([[272.14,-274.811],[272.143,-266.141]])
walk([[284.294,-277.202],[284.294,-240.222]])
walk([[284.274,-266.379],[282.413,-266.268],[282.393,-257.992]])
walk([[284.284,-256.782],[283.588,-255.837],[283.579,-245.768]])
report()
