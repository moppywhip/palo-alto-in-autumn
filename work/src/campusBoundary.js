// The handoff at Wellesley continues up Stanford Avenue, then follows
// the back of the Amherst lots. The survey script reads these same bends.
/** @type {[number,number][]} */
export const terraceEdge=[[-1153,2140],[-2011,2215.31],[-1961,2805]]
// Line along the outside of El Camino Real, the Quarry Road approaches
// and Palm Drive's two ramps. Shared by the parkland and street surveys.
// Both banks are in metres in the University's street frame.
export const campusEdge=[
 [-1106,-1050],[-1065,-644],[-1037.457,-494.192],[-982.999,-417.076],[-963.963,-324.241],
 [-940.346,-179.5],[-885.711,-201.876],[-768,-247],[-742,-251],[-695,-249],
 [-508,-238],[-393,-229],[-376,-206],[-387,-163],[-399,-144],
 [-403,-118],[-410,-77],[-419,-36],[-427,1.7],
 [-461,20],[-487,31],[-536,53.2],[-536,93.34],
 [-492,74.46],[-432,49.31],[-434,82],[-438,119],[-447,185],
 [-444,233],[-481,433],[-521,667],[-526,708],
 [-579,1050],[-634,1404],[-662,1596],[-728,1832],[-808.903,2140],
 ...terraceEdge
]
// The parcel across Arboretum runs from the rear drive, around the
// chamfered entrances and along the garden path to the garage. Keep the
// original sidewalk line for the avenue mesh and the public crossings.
export const orchardEdge=[
 [-1015.674,-463.345],[-1036.534,-452.378],[-1059.138,-442.708],
 [-1081.257,-434.743],[-1094.738,-429.304],[-1151.013,-407.338],
 [-1164.305,-385.251],[-1161.044,-366.792],[-1133.859,-297.163],
 [-1130.139,-288.871],[-1106.501,-296.008],[-1058.048,-311.939],
 [-1022.208,-324.553],[-1001.023,-326.375],[-966.209,-335.195],
]
export const campusBoundary=[...campusEdge.slice(0,3),...orchardEdge,...campusEdge.slice(4),[-3768,2805],[-3768,-1050]]
export const campusOutline=campusBoundary.flat()
export const westEnd=-536
export const connected=!!globalThis.stanfordDistrict
