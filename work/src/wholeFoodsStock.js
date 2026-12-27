import {fixtures} from './wholeFoodsLayout.js'
import {harvestDisplay} from './wholeFoodsHarvest.js'
import {rearCounters} from './wholeFoodsCounters.js'
import {kitchen} from './wholeFoodsKitchen.js'
import {checkout} from './wholeFoodsCheckout.js'
import {aisles} from './wholeFoodsAisles.js'
import {customers,marketWalks} from './wholeFoodsPeople.js'
import {wholeFrame} from './wholeFoodsPlan.js'
import {wholeCrosswalk,crossX} from './wholeFoodsStreet.js'
import {wholeLot,picnicGuests} from './wholeFoodsLot.js'
export {wholeCars} from './wholeFoodsLot.js'
export function storeDisplay(b,o,l){
 const q=wholeFrame(b).sub(o.x,o.z,o.a)
 if(['farm','scale','barrel','pumpkins','floral'].includes(o.kind)||o.v==='greens')harvestDisplay(q,o,l)
 else if(['stockRoom','case','mochi','return'].includes(o.kind))rearCounters(q,o,l)
 else if(['counter','bread','pie','sushi','steam','soup'].includes(o.kind))kitchen(q,o,l)
 else if(['aisle','end','health','bulk','wine','chiller'].includes(o.kind))aisles(q,o,l)
 else checkout(q,o,l)
}
export function wholeStock(world,insert){
 insert(crossX,422.93,wholeCrosswalk,0,8)
 wholeLot(world,insert)
 for(let o of fixtures)insert(o.x,o.z,storeDisplay,o,.54*Math.max(o.w,o.d))
}
export function wholeGuests(at){picnicGuests(at);customers(at)}
export function wholeStrolls(add){
 // Shoppers in the walking lanes of the three arms of the lot.
 for(let [x,z,X,Z,d]of [
  [-36.631,433.429,-36.659,462.503,18.81],[-53.086,434.442,-53.917,463.474,31.002],
  [-73.588,469.138,-46.234,469.629,29.76],[-33.381,480.798,-33.558,511.016,22.116],
  [-18.713,479.876,-19.102,510.363,24.918]
 ])add(x,z,X,Z,.762,d,'market',.124)
 marketWalks(add)
}
