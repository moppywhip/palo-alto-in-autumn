// @ts-check
/** @import {Batch} from './mesh.js' */
/** @import {Bounds} from '../types/geometry.js' */
// Lowell is almost parallel to world X. Keep the same axes as the 1 ft roof
// survey, with a local origin at (800,1700). The street is on the −z side.
import {Frame} from './mesh.js'
import {pi} from './palette.js'
import {pavement} from './willowApproachCraft.js'

/** @template {Batch|null} B @param {B} b */
export const plot=b=>new Frame(b,800,1700)
/** @template {Batch|null} B @param {Frame<B>} f @param {number} x @param {number} z */
export const front=(f,x,z)=>f.sub(x,z,pi)
export const paths=pavement()
/** @type {Bounds} */
export const grounds=[798.534,1690.436,813.774,1739.726]
/** @param {number} x */
export const walkEdge=x=>-6.85408+(x-3.0412)*(x<3.0412?-.00222:.00431886)
// The entry is inset behind the slender hip. Its piers, the gate
// and the house each block separately on the way up the steps.
export const walls=[
 .719,.425,.719,20.452,1.558,20.452,1.558,21.767,5.038,21.767,
 5.038,20.448,9.083,20.448,9.083,13.251,6.517,13.251,
 6.517,7.807,8.081,7.807,8.081,2.367,7.267,2.367,7.267,.852,
 3.842,.852,3.842,.425]
export const bay=[9.021,13.097,9.021,18.642,12.074,18.642,12.074,13.097]
export const ochre=0xb8a481,cream=0xe4d9c2,porcelain=0xeee7d7,
 charcoal=0x342f29,walnut=0x583f30,brass=0xa78051
