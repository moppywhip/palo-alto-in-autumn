// @ts-check
/** @import {Batch} from './mesh.js' */
import {Frame} from './mesh.js'
import {pi} from './palette.js'
import {pavement} from './willowApproachCraft.js'

// Town axes, just west of the chimney. Lowell lies along -z, Middlefield
// along +x. Each entrance is set out from its own public paving edge.
/** @template {Batch|null} B @param {B} b */
export const plot=b=>new Frame(b,820,1700)
/** @param {number} x */
export const northWalk=x=>-6.78322+.004157*x
/** @param {number} z */
export const eastWalk=z=>25.10635+.002221*z
export const paths=pavement()
export const entry=14.343,drive=18.585,sill=.558
export const cream=0xe5dac3,ivory=0xf4ebd9,stone=0xc8bfa9,flint=0x988b77,
 oak=0x51382b,espresso=0x372927,shutter=0x453430,iron=0x353638,
 copper=0x95704a,clinker=0x965441,eave=0xd2c6b3,cap=0x746659

// The right-hand casement stands forward of the front door. The entry
// returns and the two steps use this same recess at every distance.
export const walls=[
 3.865,1.918,10.427,1.918,10.427,.747,13.473,.747,13.473,1.751,
 15.212,1.751,15.212,1.291,21.118,1.291,21.118,7.489,
 18.971,7.489,18.971,16.194,19.721,16.194,19.721,20.848,
 13.542,20.848,13.542,16.122,13.542,11.317,10.335,11.317,10.335,8.283,
 7.573,8.283,7.573,9.967,3.865,9.967,3.865,8.281
]
export const upstairs=[
 10.427,.747,16.473,.747,16.473,2.897,17.602,2.897,
 17.602,12.984,13.408,12.984,13.408,8.247,10.427,8.247
]
/** @param {Frame} f @param {number} x @param {number} z */
export const front=(f,x,z)=>f.sub(x,z,pi)
/** @param {Frame} f @param {number} x @param {number} z */
export const east=(f,x,z)=>f.sub(x,z,-pi*.5)
