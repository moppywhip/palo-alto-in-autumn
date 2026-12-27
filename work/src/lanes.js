// The side streets of downtown Palo Alto. Addresses, sources and coverage
// limits for this block of the survey live in references/lanes.md.
import {ramonaWest,westWalls} from './laneRamona.js'
import {promenade,promenadeSeats,promenadeStrolls} from './laneTerraces.js'
import {ramonaEast,eastWalls} from './laneEast.js'
import {cardinal,cardinalWalls} from './laneCardinal.js'
export const lanes={
 59638:cardinal,
 ...ramonaEast,
 51648(b,r,l){ramonaWest(b,r,l);promenade(b,l)},
}
export function laneWalls(g,r){
 if(r[0]===51648){promenade(null,0,g);return westWalls(g,r)}
 if(r[0]===59638)return cardinalWalls(g)
 return eastWalls(g,r)
}
export function laneSeats(dine,stand){promenadeSeats(dine,stand)}
export function laneStrolls(add){promenadeStrolls(add)}
