// North California Avenue to Oregon Avenue. The other two corner
// houses at North California are registered in bryantCalifornia.js.
import {northHouses} from './bryantNeighborsNorth.js'
import {cottages} from './bryantNeighborsCottages.js'
import {middle} from './bryantNeighborsMiddle.js'
import {oakSites} from './bryantNeighborsOak.js'
import {late} from './bryantNeighborsLate.js'
import {south} from './bryantNeighborsSouth.js'
import {oregon} from './bryantNeighborsOregon.js'
import {garages} from './bryantNeighborsGarages.js'

export const bryantNeighbors=[...northHouses,...cottages,...middle,...oakSites,...late,...south,...oregon,...garages]
