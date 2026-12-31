// All areas use the town's street coordinates, in metres. The
// California Avenue blocks extend west only at the south end of Bryant.
export const town=[-1187,-863,884,1453]
export const bryant=[-310,town[3],397,2644]
export const california=[-916,2308,bryant[0],bryant[3]]
// Walkable ends of the side streets. Keep the unsurveyed approaches
// to the Oregon Expressway between them closed. Ordered west to east
// for the paper outline and the ragged last rows of the guide grid.
export const yale=[california[0],bryant[3],-730,2690]
export const grant=[-675,bryant[3],-304,2732]
export const platforms=[-211,bryant[3],-179,2706]
export const oregon=[116,bryant[3],225,2660.05]
export const southernEnds=[yale,grant,platforms,oregon]
export const southLimit=Math.max(...southernEnds.map(end=>end[3]))
export const southSpur=x=>southernEnds.find(r=>x>=r[0]&&x<=r[2])
export function inOldPaloAlto(x,z){
 if(z<=bryant[3])return z>=bryant[1]&&x<=bryant[2]&&x>=(z>=california[1]?california[0]:bryant[0])
 const end=southSpur(x)
 return !!end&&z<=end[3]
}

// Clearance from the old county horizon to any part of the newly
// surveyed streets. A roof can cross the edge with all vertices outside.
export function southernMargin(x,z,X=x,Z=z){
 const clearance=([left,top,right,bottom])=>Math.hypot(Math.max(0,left-X,x-right),Math.max(0,top-Z,z-bottom))
 return Math.min(clearance(bryant),clearance(california),...southernEnds.map(clearance))
}
