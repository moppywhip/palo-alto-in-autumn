// @ts-check
/** @import {Batch} from './mesh.js' */
import {Frame} from './mesh.js'
import {pavement} from './willowApproachCraft.js'

// Metres relative to Lowell's north block, looking from Lowell. The
// diagonal break in the curb at x 793.92 runs through the brick walk.
export const west=-4.322,east=18.535,north=-30.004
export const door=14.947,ra=.664,spring=2.812,sill=.921,face=3.684
export const front=4.011,center=9.686,drive=-1.752
export const browHalf=1.727,lip=.319,join=3.004,fall=.611
/** @param {number} z */
export const lowRoof=z=>6.455-fall*z
export const bay=[[6.107,front],[7.472,5.066],[11.903,5.066],[13.264,front]]
/** @template {Batch | null} B @param {B} b */
export const home=b=>new Frame(b,780,1660)
/** @param {number} x */
export const walk=x=>16.6069+(x-13.9195)*(x<13.9195?.000127:.002557)
export const path=pavement(),base=home(null),lane=pavement()

export const plaster=0xe8ddc7,trim=0xf0e7d4,reveal=0xc5b59c,shadow=0x47382f,
 under=0xc9b89e,clay=0xa76147,brick=0x8a4b38,metal=0x716b61,iron=0x36312a,
 roof=0x635855,stone=0xb39e84,glass=0x394c4a
