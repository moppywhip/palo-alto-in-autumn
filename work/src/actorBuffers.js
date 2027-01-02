// @ts-check
// These are staging arrays, not visibility limits. A crowded mall can
// exceed a thousand poses before the local passing solver even runs.
// Retain the high-water mark and keep every existing offset valid.
import {Stride} from './pose.js'

/** @param {Float32Array} data @param {number} required */
export function reserveFloats(data,required){
 if(required<=data.length)return data
 const next=new Float32Array(Math.max(required,2*data.length))
 next.set(data)
 return next
}

/**
 * Reserve the current pose and its previous-frame partner before taking
 * any subarray views. Only the active bank may grow. The other bank
 * holds last frame's history and will be reused on the next swap.
 * @param {{used:number,joints:Float32Array}} crowd
 * @param {number} [people]
 */
export function reservePoses(crowd,people=1){
 const required=crowd.used+people*2*Stride
 if(required>crowd.joints.length)crowd.joints=reserveFloats(crowd.joints,required)
}
