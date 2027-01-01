// @ts-check
// Hole in the block surface for the ramp at Cambridge Place. The hole
// remains inside one terrain polygon and starts beyond the sidewalk.
import {ash} from './calAshPlan.js'
import {ring} from './willowApproachCraft.js'

export const left=146.502,right=152.099,lip=-109.482,toe=-120.776
const frame=ash(null)
export const pit=ring(frame,[left,lip,right,lip,right,toe,left,toe])
export const center=frame.sub((left+right)/2,(lip+toe)/2)
