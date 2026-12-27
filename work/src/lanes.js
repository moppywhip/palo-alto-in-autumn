// The side streets of downtown Palo Alto. Addresses, sources and coverage
// limits for this block of the survey live in references/lanes.md.
import {ramonaWest,westWalls} from './laneRamona.js'
import {promenade,promenadeSeats,promenadeStrolls} from './laneTerraces.js'
export const lanes={
 51648(b,r,l){ramonaWest(b,r,l);promenade(b,l)},
}
export function laneWalls(g,r){
 if(r[0]===51648){promenade(null,0,g);return westWalls(g,r)}
 return false
}
export function laneSeats(dine,stand){promenadeSeats(dine,stand)}
export function laneStrolls(add){promenadeStrolls(add)}
