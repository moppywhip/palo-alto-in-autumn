// North side of Sand Hill Walk. Survey axes run through the shared
// party walls. The front of 800 looks across the circular corner.
import {pi} from '../palette.js'
import {site,arc} from '../stanfordMall/axis.js'
import {boutique} from './leases.js'

const corner=arc(-129.273,-124.453,9.294,0,pi/2,3)
const barnOutline=[
 corner.at(-1),[-129.273,-95.667],[-112.724,-95.667],[-110.112,-95.667],
 [-110.112,-95.146],[-106.123,-95.146],[-106.123,-95.667],[-99.747,-95.667],
 [-99.747,-96.497],[-95.294,-96.497],[-95.294,-112.137],[-97.956,-112.137],
 [-97.956,-120.08],[-95.926,-120.08],[-95.926,-124.453],...corner.slice(0,3)
]
export const pottery=boutique('Pottery Barn','800',barnOutline,2.405,2.047,3.405,-1.86,16)
export const barnBase=[.162,5.618]
export const atriumAt=[-116.494,-106.461]
export const rotunda=site(null,barnBase[0]).sub(...atriumAt)
export const sweep={
 q:rotunda,from:0,to:1,width:1.717,run:11.374,
 turn:{radius:3.303,start:-.696,rest:1.566},head:1.951,foot:2.023
}
