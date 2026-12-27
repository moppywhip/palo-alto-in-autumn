// Whole Foods, 774 Emerson. Dimensions and signage notes in references/wholeFoods.md.
// World coordinates here keep the physical obstacles, animated doors and
// hand-placed store fixtures on the same line as the city sidewalk.
import {Frame} from './mesh.js'
import {wholePaving,wholeStreetWalls} from './wholeFoodsStreet.js'
import {wholeLotWalls} from './wholeFoodsLot.js'
export const wholeLevel=.162
export const wholeFrame=b=>new Frame(b,0,0,0,wholeLevel)
export const wholeGrid=[-43,350,328,552,115,523]
export const storeEdge={west:-41.075,east:-9.147,north:352.86,south:413.61}
export const homerEntrance=-28.56,emersonEntrance=388.487
export const wholeActive=false
export function inWhole(x,z){
 const {west,east,north,south}=storeEdge
 return wholeActive&&x>west&&x<east&&z>north&&z<south
}
export function wholeWalls(g){
 wholeStreetWalls(g)
 wholeLotWalls(g)
 g.poly([-9.08,352.85,-41.01,352.78,-41.11,413.68,-37.27,413.68,-37.27,415.05,-9.12,415.10],.14)
}
export function prepareWhole(data){wholePaving(data)}
