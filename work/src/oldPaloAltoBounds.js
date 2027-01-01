// All areas use the town's street coordinates, in metres. The
// California Avenue blocks extend west only at the south end of Bryant.
export const town=[-1187,-863,884,1453]
export const bryant=[-310,town[3],397,2644]
// Yale drifts west as it runs north. Clear both walks past the two
// traffic circles and across Oxford, including the narrow rear courts.
// Grant keeps its narrower approach.
export const california=[-1133,2308,bryant[0],bryant[3]]
export const oxford=[-976,2156,bryant[0],california[1]]
export const westOfBryant=z=>z>=california[1]?california[0]:z>=oxford[1]?oxford[0]:bryant[0]
// Walkable ends of the side streets. Keep the unsurveyed approaches
// to the Oregon Expressway between them closed. Ordered west to east
// for the paper outline and the ragged last rows of the guide grid.
export const grant=[-916,bryant[3],-239,2732]
export const sheridan=[grant[0],grant[3],-358,2830]
// The two Park walks continue past 2625 and the tiled apartment court.
// The ramp and railway beyond the retaining wall stay outside this row.
export const southPark=[sheridan[2],grant[3],-256,2768]
const parkRow=[sheridan[0],southPark[1],southPark[2],southPark[3]]
// Sheridan runs diagonally across the old southern edge. Keep the
// full walk past the Ivy Park drive on the surveyed side of Ash.
export const sheridanGardens=[sheridan[0],sheridan[3],-570,2858]
// The Mayfield pitches and the walk behind the southern goals reach
// almost to Page Mill. Keep the entire path up to the El Camino corner.
export const mayfield=[sheridan[0],sheridanGardens[3],-759,2930]
// The station parking aisle and the service lane meet the north walk
// of Grant. The ground between them belongs to the same walkable row.
export const platforms=[grant[2],bryant[3],-179,2706]
const stationRow=[grant[0],bryant[3],platforms[2],platforms[3]]
export const oregon=[116,bryant[3],225,2660.05]
export const southernEnds=[grant,sheridan,sheridanGardens,mayfield,southPark,platforms,oregon]
export const southLimit=Math.max(...southernEnds.map(end=>end[3]))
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
export function inOldPaloAlto(x,z){
 if(z<=bryant[3])return z>=bryant[1]&&x<=bryant[2]&&x>=westOfBryant(z)
 const end=southSpur(x,z)
 return !!end&&z<=end[3]
}

// Clearance from the old county horizon to any part of the newly
// surveyed streets. A roof can cross the edge with all vertices outside.
export function southernMargin(x,z,X=x,Z=z){
 const clearance=([left,top,right,bottom])=>Math.hypot(Math.max(0,left-X,x-right),Math.max(0,top-Z,z-bottom))
 return Math.min(clearance(bryant),clearance(oxford),clearance(california),...southernEnds.map(clearance))
}
