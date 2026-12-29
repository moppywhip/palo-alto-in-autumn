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
 [-579,1050],[-634,1404],[-662,1596],[-728,1832],[-847,2285],
 [-882,2805]
]
export const campusBoundary=[...campusEdge,[-3768,2805],[-3768,-1050]]
export const campusOutline=campusBoundary.flat()
export const westEnd=-536
export const connected=!!globalThis.stanfordDistrict
