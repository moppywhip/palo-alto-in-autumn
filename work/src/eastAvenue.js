// University Avenue from Waverley through Webster.
import {northWaverley,northOutdoor} from './eastWaverley.js'
import {bank,bankEast,bankNav,office426} from './eastBank.js'
import {kiplingPost} from './eastKipling.js'
export const eastAvenue={
 65774:kiplingPost,
 59695:bank,59696:bankEast,59697:office426,
 51737:northWaverley
}
export function eastWalls(g){
 northOutdoor(null,0,g)
 bankNav(g)
}
