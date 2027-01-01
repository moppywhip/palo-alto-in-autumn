// @ts-check
/** @import {Batch} from './mesh.js' */
// Local x and z follow the city axes with origin (800,1660). The
// eaves face the positive z side of the frame, toward Lowell.
import {Frame} from './mesh.js'
import {pavement} from './willowApproachCraft.js'

/** @template {Batch|null} B @param {B} b */
export const lot=b=>new Frame(b,800,1660)
/** @param {number} x */
export const walkEdge=x=>16.63+(x-3)*.002588
export const walk=pavement()
export const render=0xe5dfd1,edgeStone=0xc5b79e,
  reveal=0x373430,oak=0x624635,trim=0xf2ecdb,
  chalk=0xd4cebb,slate=0x595652,iron=0x383634,cream=0xe1d9c5
export const axis=12.49,spring=2.133,archR=.674,threshold=.544
export const gate=15.247,drive=1.457
/** @param {number} x */
export const curb=x=>walkEdge(x)+2.703
