// @ts-check
/** @import {Batch} from './mesh.js' */
import {Frame} from './mesh.js'
import {pavement} from './willowApproachCraft.js'

// Local metres with positive z toward Lowell and positive x toward
// Middlefield. The north and west corners follow the city parcel.
export const west=1.396,north=-30.002,front=4.033,entry=9.056
export const sill=.614,pass=15.538,ra=.684,spring=2.076
export const court=-13.465,driveHalf=1.866
/** @template {Batch | null} B @param {B} b */
export const home=b=>new Frame(b,820,1660)
/** @param {number} x */
export const lowell=x=>16.672+(x+1)*.002576
/** @param {number} z */
export const middlefield=z=>25.082-(z+30)*.000535
export const path=pavement(),lane=pavement()

// The window beads and fascia read as cool white against the slightly
// warmer plaster. The side passage is shaded by a long sweeping rake.
export const wall=0xe6e3d9,bead=0xf2eee2,stone=0xc2b7a5,
  pale=0xd5cebd,metal=0x989286,shadow=0x433c37,clay=0xa35e45,
  oak=0x5a3829,iron=0x383836,roofTile=0x77716c
