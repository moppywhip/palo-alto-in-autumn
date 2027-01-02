// @ts-check
/** @import {Bounds} from '../types/geometry.js' */
import {campusEdge,terraceEdge} from './campusBoundary.js'
// All areas use the town’s street coordinates, in metres.
/** @type {Readonly<Bounds>} */
export const town=[-1187,-863,884,1453]
// Keep both walks through the fork at Boyce and the public side of
// the Fife junction. The survey continues past the playable streets.
/** @type {Readonly<Bounds>} */
export const seneca=[town[2],-150,1278,474]
/** @param {number} x @param {number} z */
export const inSeneca=(x,z)=>x>=seneca[0]&&x<=seneca[2]&&z>=seneca[1]&&z<=seneca[3]
/** @param {number} x @param {number} z @param {number} [X] @param {number} [Z] */
export const senecaMargin=(x,z,X=x,Z=z)=>Math.hypot(Math.max(0,seneca[0]-X,x-seneca[2]),Math.max(0,seneca[1]-Z,z-seneca[3]))
/** @type {Readonly<Bounds>} */
export const bryant=[-310,town[3],397,2644]
// Retain the full width through the two Lowell blocks. The eastern
// boundary stays beyond both sidewalks of Middlefield to Tennyson.
/** @type {Readonly<Bounds>} */
export const lowell=[bryant[2],town[3],town[2],1868]
/** @param {number} z */
export const eastOfBryant=z=>z<=lowell[3]?lowell[2]:bryant[2]
// East of the playing fields the two surveys meet on an oblique line.
// The rectangular bound is for allocating cells and framing the map.
// For movement use the exact campus edge, including both changes in
// direction between Churchill and Stanford Avenue.
export const southCampusEdge=campusEdge.filter(([x,z])=>z>=1050&&z<=2140&&x> -1000)
/** @type {Readonly<Bounds>} */
export const evergreen=[southCampusEdge[southCampusEdge.length-1][0],town[3],bryant[0],2140]
/** @type {Readonly<Bounds>} */
export const california=[terraceEdge[1][0],2308,bryant[0],bryant[3]]
/** @type {Readonly<Bounds>} */
export const oxford=[california[0],evergreen[3],bryant[0],california[1]]
/** @param {number} z */
export function caminoEdge(z){
 let i=1
 while(i<southCampusEdge.length-1&&z>southCampusEdge[i][1])i++
 const [x,a]=southCampusEdge[i-1],[X,b]=southCampusEdge[i]
 return x+(X-x)*((z-a)/(b-a))
}
// Keep one source of truth for the turn into Stanford Avenue. Its
// centre line and the back of the Amherst lots are both on a grade.
const [[seamX,seamZ],[bendX,bendZ],[endX,endZ]]=terraceEdge
const slope=(bendZ-seamZ)/(seamX-bendX)
/** @param {number} x */
export const stanfordAvenueEdge=x=>seamZ+Math.max(0,seamX-x)*slope
/** @param {number} z */
export function westOfBryant(z){
 if(z<seamZ)return caminoEdge(z)
 if(z<bendZ)return seamX-(z-seamZ)/slope
 return bendX+(z-bendZ)*(endX-bendX)/(endZ-bendZ)
}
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
 // The edge slopes west towards larger z. For a box spanning several
 // rows, its southeast corner is therefore closest to Stanford's edge.
 const edge=caminoEdge(Math.min(evergreen[3],Math.max(evergreen[1],Z)))
 // The western limit reaches its minimum at the turn behind Amherst.
 const nearest=Z<bendZ?Math.max(Z,seamZ):z>bendZ?Math.min(z,bryant[3]):bendZ
 return Math.min(clearance(bryant),clearance(lowell),clearance([edge,evergreen[1],evergreen[2],evergreen[3]]),
  clearance([westOfBryant(nearest),seamZ,california[2],california[3]]),...southernEnds.map(clearance))
}
