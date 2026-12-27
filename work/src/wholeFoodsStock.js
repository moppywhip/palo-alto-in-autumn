import {wholeActive,wholeFrame} from './wholeFoodsPlan.js'
import {wholeCrosswalk,crossX} from './wholeFoodsStreet.js'
import {wholeLot,picnicGuests} from './wholeFoodsLot.js'
export {wholeCars} from './wholeFoodsLot.js'
export function wholeStock(world,insert){
 insert(crossX,422.93,wholeCrosswalk,0,8)
 wholeLot(world,insert)
}
export function wholeGuests(at){picnicGuests(at)}
export function wholeStrolls(add){
 // Shoppers in the walking lanes of the three arms of the lot.
 for(let [x,z,X,Z,d]of [
  [-36.631,433.429,-36.659,462.503,18.81],[-53.086,434.442,-53.917,463.474,31.002],
  [-73.588,469.138,-46.234,469.629,29.76],[-33.381,480.798,-33.558,511.016,22.116],
  [-18.713,479.876,-19.102,510.363,24.918]
 ])add(x,z,X,Z,.762,d,'market',.124)
}
