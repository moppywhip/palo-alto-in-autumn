// Public-facing buildings west of Ramona, organized by street in references/emerson.md.
import {nobu,gallery,meze,meyhouse,restaurantWalls} from './westEmerson.js'
import {eastTrio,houseWalls} from './westEast.js'
export const westShops={51679:eastTrio,51647:nobu,59639:gallery,59640:meze,59641:meyhouse}
export function westWalls(g){
 houseWalls(g)
 restaurantWalls(g)
 g.wall(-11.01,172.24,-10.92,176.02,.08)
}

