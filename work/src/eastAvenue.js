// University Avenue from Waverley through Webster.
import {northWaverley,northOutdoor} from './eastWaverley.js'
import {bank,bankEast,bankNav,office428} from './eastBank.js'
import {kiplingPost} from './eastKipling.js'
import {westWing,eastWing} from './eastVarsity.js'
import {president,hotelWalls} from './eastPresident.js'
export const eastAvenue={
 1018:president,
 1015:westWing,1016:eastWing,
 65774:kiplingPost,
 59695:bank,59696:bankEast,59697:office428,
 51737:northWaverley
}
export function eastWalls(g){
 northOutdoor(null,0,g)
 bankNav(g)
 hotelWalls(g)
}

export function eastSeats(dine,stand){}
export function eastStrolls(add){}
