import {homer248} from './homer248.js'
import {plating} from './homerTwoThirty.js'
import {woodRow} from './homerWood.js'
import {thompson} from './homerBakery.js'
import {aprons} from './homerRowPlan.js'
export {rowHeight,rowWalls} from './homerRowPlan.js'

export function homerRow(b,r,l){
 aprons(b)
 thompson(b,l)
 woodRow(b,l)
 plating(b,l)
 homer248(b,l)
}
