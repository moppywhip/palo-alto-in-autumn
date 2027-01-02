// @ts-check
/** @import {Drive} from '../types/approaches.js' */

/**
 * One interpretation of the compact survey row for paving, curb cuts and
 * parking. The drive may reach the street at a different depth than the door.
 * A zero ramp depth means there's a planted verge to measure at the curb.
 * @param {Drive} drive @param {number} setback @param {number} garden
 */
export function driveProfile(drive,setback,garden){
 const [curb,walkStart,rampDepth,slabEnd]=drive[3]??[setback,garden,0,undefined]
 return {curb,parkingEnd:Math.min(garden,walkStart),rampDepth,slabEnd}
}

/**
 * Only cross a verge without a cut on older lots with no measured contact.
 * A measured drive blocked by a lamp or a tree stops on the level sidewalk.
 * @param {ReturnType<typeof driveProfile>} profile
 * @param {number} rear @param {number|undefined} cut
 */
export function driveSlab({curb,parkingEnd,slabEnd},rear,cut){
 const end=cut!==undefined?curb-cut:slabEnd??curb-.183
 const minLength=cut===undefined?2.236:.22
 if(rear+end<minLength)return null
 const apron=cut===undefined&&slabEnd===undefined&&curb-parkingEnd>1.934
 return {length:apron?rear+curb-1.8165:rear+end,apron}
}

/**
 * From the square head of a drive to the outer ends of the shared
 * pavement. Use the same four corners for the mesh and foot contact.
 * @param {NonNullable<import('../types/homes.js').HomePlan['driveHead']>} head
 * @param {number} x @param {number} rear @param {number} length @param {number} fallback
 */
export function forecourt(head,x,rear,length,fallback){
 const [left,right,depth,color,width=fallback]=head
 const knee=Math.min(length-.01,depth)-rear
 return {left,right,knee,color,end:length-rear,a:x-width/2,b:x+width/2}
}

/** @param {number} x */
export const slabHeight=x=>x<0?.130:.133
