// Public-facing buildings west of Ramona, organized by street in references/emerson.md.
import {nobu,gallery,meze,meyhouse,restaurantWalls,rowSeats} from './westEmerson.js'
import {eastTrio,houseWalls} from './westEast.js'
import {delfinaCorner,delfinaWalls,office644,courtSeats} from './westForest.js'
import {complex,complexWalls} from './westApartments.js'
import {medicalCourts,spaWalls} from './westEmersonSouth.js'
import {homerMarkets,homerWalls,homerPatrons} from './westHomer.js'
import {highSouth,garageWalls,highPatrons} from './westHigh.js'
import {forestShops} from './westCross.js'
import {philzShop,philzWalls,philzPeople} from './westPhilz.js'
export const westShops={...philzShop,...forestShops,...highSouth,...homerMarkets,...medicalCourts,64480:complex,64481:complex,64482:complex,51680:delfinaCorner,59642:office644,51679:eastTrio,51647:nobu,59639:gallery,59640:meze,59641:meyhouse}
export function westWalls(g){
 philzWalls(g)
 garageWalls(g)
 homerWalls(g)
 spaWalls(g)
 complexWalls(g)
 delfinaWalls(g)
 houseWalls(g)
 restaurantWalls(g)
 g.wall(-11.01,172.24,-10.92,176.02,.08)
}

export function westSeats(dine,stand){
 philzPeople(dine,stand)
 highPatrons(dine,stand)
 homerPatrons(dine,stand)
 rowSeats(dine)
 courtSeats(dine,stand)
}

// The county outline here includes the restaurant's fabric awning.
// Keep the full sidewalk passable under it.
export function westFootprint(g,r){
 if(r[0]!==65484||!westShops[65484])return false
 const p=r[4].map((n,i)=>i%2&&n<432.9?432.9:n)
 g.poly(p,.14)
 return true
}

