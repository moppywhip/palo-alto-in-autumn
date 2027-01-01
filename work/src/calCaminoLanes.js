import {hypot} from './palette.js'

// The two white dividers are 3.20 m apart. Hold the outside offset
// through each curve in metres measured perpendicular to the kerb.
export const throughOffset=8.626
export function station(rows,i,side,d){
 const j=side>0?1:2
 const a=rows[i-1]||rows[i],b=rows[i+1]||rows[i]
 return rows[i][j]+d*side*hypot(1,(a[j]-b[j])/(a[0]-b[0]))
}

// Ordinates along the two kerb lines, after the tangent returns.
export const dividedSections=[
 [[-248,-170.41,-137.54],[-236,-173.67,-140.73],[-215,-179.39,-146.31],[-211,-180.48,-147.39]],
 [[-180.64,-188.51,-155.48],[-154,-195.52,-162.63],[-125,-203.16,-170.42],[-110.8,-206.90,-174.24]],
 [[-88.75,-211.16,-178.54],[-80,-211.58,-179.50],[-70,-212.24,-180.63],
  [-60,-212.69,-181.19],[-42,-213.23,-181.27],[-21,-213.31,-181.37],[-14.13,-213.25,-181.39]],
 [[14.5,-213.25,-181.39],[34,-213.30,-181.48],[77,-213.41,-181.68],
  [98,-213.46,-181.77],[111,-213.49,-181.55],[139,-213.57,-181.75],
  [174,-213.66,-181.87],[187.4,-213.69,-181.88]],
 // Continue the two tangents through the offset mouths of Oxford.
 [[-380.67,-134.95,-102.13],[-355.54,-141.32,-108.805],
  [-320,-150.33,-118.23],[-311.35,-152.638,-120.54],
  [-297.42,-157.00,-124.349],[-277.11,-162.52,-129.78],[-248,-170.41,-137.54]]
]

// Interleave the sections in driving order, omitting the shared break
// at the College bus stop and the first station of the Page Mill taper.
export const through=[]
for(const k of [4,0,1,2,3]){
 const rows=dividedSections[k]
 for(let i=0;i<rows.length-(k===4||k===3?1:0);i++)
  through.push([rows[i][0],station(rows,i,1,throughOffset),station(rows,i,-1,throughOffset)])
}

// White stop bars on opposite approaches. At College the left-turn
// pocket is southbound, and the crossing itself is noticeably skewed.
export const collegeBars=[
 [-174.211,-216.697,-162.839,-212.747],
 [-171.189,-186.294,-156.507,-182.568]
]
export const collegeWalk=[[-179.368,-215.09],[-149.293,-203.824]]

// The northbound bar at Grant extends across the pocket for the
// left turn. The southern crossing sits between two concrete noses.
export const grantBars=[
 [-210.824,194.782,-200.558,194.822],
 [-198.303,214.771,-184.832,214.693]
]
export const grantWalk=[[-213.752,210.709],[-181.885,210.968]]

// Caltrans PD-22B. Along-street station, then the middle through lane
// on each carriageway, in the California Ave frame. The two tapers are
// independent. The west side loses its buffer first at Grant, then the
// east side shifts to make room for both Page Mill left-turn pockets.
export const approach=[
 [187.4,-205.064,-190.506],
 [193.8,-205.146,-190.507],
 [210.2,-206.472,-190.517],
 [218.7,-206.661,-190.525],
 [239.6,-206.739,-190.543],
 [251.5,-206.766,-190.376],
 [270.7,-206.799,-189.457],
 [282.6,-206.814,-189.113],
 [299.1,-206.838,-189.021],
 [317.0,-206.852,-189.038],
 [332.0,-206.873,-189.063],
 [354.8,-206.952,-189.136],
 [378.2,-207.064,-189.218]
]
