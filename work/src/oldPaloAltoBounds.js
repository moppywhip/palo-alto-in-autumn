// @ts-check
/** @import {Bounds} from '../types/geometry.js' */
// All areas use the town's street coordinates, in metres. The
// California Avenue blocks extend west only at the south end of Bryant.
/** @type {Readonly<Bounds>} */
export const town=[-1187,-863,884,1453]
/** @type {Readonly<Bounds>} */
export const bryant=[-310,town[3],397,2644]
// Retain the full width through the two Lowell blocks. The eastern
// boundary stays beyond both sidewalks of Middlefield to Tennyson.
/** @type {Readonly<Bounds>} */
export const lowell=[bryant[2],town[3],town[2],1868]
/** @param {number} z */
export const eastOfBryant=z=>z<=lowell[3]?lowell[2]:bryant[2]
// Yale drifts west as it runs north. Clear both walks past the two
// traffic circles and across Oxford, including the narrow rear courts.
// Grant keeps its narrower approach.
/** @type {Readonly<Bounds>} */
export const california=[-1147,2308,bryant[0],bryant[3]]
/** @type {Readonly<Bounds>} */
export const oxford=[-976,2156,bryant[0],california[1]]
/** @param {number} z */
export const westOfBryant=z=>z>=california[1]?california[0]:z>=oxford[1]?oxford[0]:bryant[0]
// Walkable ends of the side streets. Keep the unsurveyed approaches
// to the Oregon Expressway between them closed. Ordered west to east
// for the paper outline and the ragged last rows of the guide grid.
/** @type {Readonly<Bounds>} */
export const grant=[-916,bryant[3],-239,2732]
/** @type {Readonly<Bounds>} */
export const sheridan=[grant[0],grant[3],-358,2830]
// The two Park walks continue past 2625 and the tiled apartment court.
// The ramp and railway beyond the retaining wall stay outside this row.
/** @type {Readonly<Bounds>} */
export const southPark=[sheridan[2],grant[3],-256,2768]
/** @type {Readonly<Bounds>} */
const parkRow=[sheridan[0],southPark[1],southPark[2],southPark[3]]
// Sheridan runs diagonally across the old southern edge. Keep the
// full walk past the Ivy Park drive on the surveyed side of Ash.
/** @type {Readonly<Bounds>} */
export const sheridanGardens=[sheridan[0],sheridan[3],-570,2858]
// The Mayfield pitches and the walk behind the southern goals reach
// almost to Page Mill. Keep the entire path up to the El Camino corner.
/** @type {Readonly<Bounds>} */
export const mayfield=[sheridan[0],sheridanGardens[3],-759,2930]
// The station parking aisle and the service lane meet the north walk
// of Grant. The ground between them belongs to the same walkable row.
/** @type {Readonly<Bounds>} */
export const platforms=[grant[2],bryant[3],-179,2706]
/** @type {Readonly<Bounds>} */
const stationRow=[grant[0],bryant[3],platforms[2],platforms[3]]
/** @type {Readonly<Bounds>} */
export const oregon=[116,bryant[3],225,2660.05]
/** @type {readonly Readonly<Bounds>[]} */
export const southernEnds=[grant,sheridan,sheridanGardens,mayfield,southPark,platforms,oregon]
export const southLimit=Math.max(...southernEnds.map(end=>end[3]))
/** @param {number} x @param {number} z */
export function southSpur(x,z){
 if(z<=stationRow[3]&&x>=stationRow[0]&&x<=stationRow[2])return stationRow
 if(z>grant[3]&&z<=parkRow[3]&&x>=parkRow[0]&&x<=parkRow[2])return parkRow
 if(z>sheridanGardens[3]&&x>=mayfield[0]&&x<=mayfield[2])return mayfield
 if(z>sheridan[3]&&x>=sheridanGardens[0]&&x<=sheridanGardens[2])return sheridanGardens
 if(x>=grant[0]&&x<=grant[2]){
  if(z>grant[3]&&x<=sheridan[2])return sheridan
  if(z>southPark[3]&&x<=southPark[2])return southPark
  return grant
 }
 if(x>=platforms[0]&&x<=platforms[2])return platforms
 if(x>=oregon[0]&&x<=oregon[2])return oregon
}
/** @param {number} x @param {number} z */
export function inOldPaloAlto(x,z){
 if(z<=bryant[3])return z>=bryant[1]&&x<=eastOfBryant(z)&&x>=westOfBryant(z)
 const end=southSpur(x,z)
 return !!end&&z<=end[3]
}

// Clearance from the old county horizon to any part of the newly
// surveyed streets. A roof can cross the edge with all vertices outside.
/** @param {number} x @param {number} z @param {number} [X] @param {number} [Z] */
export function southernMargin(x,z,X=x,Z=z){
 /** @param {Readonly<Bounds>} bounds */
 const clearance=([left,top,right,bottom])=>Math.hypot(Math.max(0,left-X,x-right),Math.max(0,top-Z,z-bottom))
 return Math.min(clearance(bryant),clearance(lowell),clearance(oxford),clearance(california),...southernEnds.map(clearance))
}
