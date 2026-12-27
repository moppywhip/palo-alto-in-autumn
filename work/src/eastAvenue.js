// University Avenue from Waverley through Webster.
import {northWaverley,northOutdoor} from './eastWaverley.js'
import {bank,bankEast,bankNav,office428} from './eastBank.js'
import {kiplingPost} from './eastKipling.js'
import {westWing,eastWing} from './eastVarsity.js'
import {president,hotelWalls} from './eastPresident.js'
import {corner451,formerFootwear} from './eastKiplingEast.js'
import {rooh,roohWalls,terraceGuests} from './eastRooh.js'
import {boutiques} from './eastBoutiques.js'
import {solidcore} from './eastCowper.js'
import {tower525,towerWall} from './eastTower.js'
import {wings525,courtWalls,courtLife,courtStrolls} from './eastPlaza.js'
import {accel,accelWalls,juiceGuests} from './east500.js'
export const eastAvenue={
 57592:accel,
 1019:wings525,1020:tower525,
 59482:solidcore,
 59481:boutiques,
 57583:corner451,59405:formerFootwear,59406:rooh,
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
 roohWalls(g)
 towerWall(g)
 courtWalls(g)
 accelWalls(g)
}

export function eastSeats(dine,stand){
 terraceGuests(dine,stand)
 courtLife(dine,stand)
 juiceGuests(dine,stand)
}
export function eastStrolls(add){
 courtStrolls(add)
}
