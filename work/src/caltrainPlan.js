// Distances are in city metres, increasing south. OSM surveyed track
// centres continue the Peninsula Subdivision as far as the Oregon dip.
import {mix,clamp} from './palette.js'
import {calParking} from './caltrainLot.js'
import {westRamp,eastRamp,westCourt,calOffset} from './calUnderCuts.js'

export const nextNorth=[[1413.38,-192.11],[1945.9,-192.05],[2163.07,-192.27],[2414.77,-191.18],[2482.49,-191.11],[2535.31,-191.25],[2586.86,-191.09],[2664.34,-191.18],[2705.35,-191.26],[2749.23,-191.05],[2902.33,-192.19],[2978.36,-192.43],[2985.21,-192.38],[3035.61,-192.02],[3096.91,-192.2]]
export const nextSouth=[[1413.51,-196.06],[1945.65,-196.48],[2163.24,-196.36],[2415.1,-196.54],[2483.36,-196.34],[2535.42,-196.45],[2586.49,-196.56],[2664.31,-196.56],[2704.81,-196.51],[2748.96,-196.2],[2895.48,-196.45],[2939.3,-197.05],[2985.08,-198.11],[3025.29,-199.03],[3088.04,-200.05]]

const mapRows=rows=>rows.map(([z,x])=>[z+calOffset,x])
export const calStart=2500.85+calOffset,calEnd=2697.49+calOffset,calStop=(calStart+calEnd)/2
export const calPlatform=z=>z>=calStart&&z<=calEnd
// The back edges are discontinuous where passengers enter the subway.
// Consecutive rows with equal stationing form a transverse return. The
// intermediate span is the flat public roof of each descending ramp.
// West of the south end there are two triangular islands and a second
// boarding pad. Join the curb corners with a continuous concrete shoulder.
const southEnd=[
 [2643.474,-204.267,-205.831],[2644.73,-204.28,-205.61],[2648.57,-204.31,-205.604],
 [2650.34,-202.46,-203.777],[2657.64,-202.4,-203.762],[2659.32,-204.28,-205.149],
 [2662.4,-206.081,-207.68],[2669.852,-205.94,-207.721],[2671.752,-205.17,-206.872],
 [2674.812,-202.566,-204.268],[2697.49,-202.37,-203.741]
]
export const southApron=mapRows(southEnd.map(([z,,edge])=>[z,edge]))
const west=[
 ...mapRows([[2500.85,-201.78],[2502.77,-202.81],[2508.37,-202.78],[2512.18,-202.71],
 [2519.31,-202.68],[2526.46,-202.66],[2526.46,-203.69],[2527.18,-203.7],
 [2555.29,-203.7],[2556.09,-203.63],[2563.83,-202.89]]),
 ...westRamp.slice(0,2).map(([z,,x])=>[z,x]),
 westRamp[1].slice(0,2),westRamp[2].slice(0,2),
 ...westCourt.slice(1,11).map(([x,z])=>[z,x]),
 ...mapRows(southEnd)
]
const east=[
 [calStart,-183.54],[eastRamp[0][0],eastRamp[0][2]],
 ...eastRamp.slice(0,2).map(([z,x])=>[z,x]),
 [eastRamp[1][0],eastRamp[1][2]],[eastRamp[2][0],eastRamp[2][2]],
 ...eastRamp.slice(2).map(([z,x])=>[z,x]),
 [eastRamp.at(-1)[0],eastRamp.at(-1)[2]],...mapRows([[2654.19,-183.54],[2654.19,-185.12],[2697.49,-185.06]])
]
export const calEdge=d=>d===1?west:east
export function calLip(z,d){
 const list=calEdge(d)
 let i=1
 while(i<list.length-1&&list[i][0]<=z)i++
 const [z0,x]=list[i-1],[z1,X]=list[i]
 return mix(x,X,(z-z0)/(z1-z0))
}
// Geometry and ground queries share the same grade. The depot, forecourt
// and landings meet the train platform at .455. Retain a flush step-free
// passage between the kerb ramps at each end of the station house.
export const forecourt=mapRows([
 [2500.85,-201.78],[2502.77,-203.84],[2507.33,-208.49],[2509.42,-209.73],
 [2512.18,-209.83],[2526.46,-209.78],[2529.47,-209.53],[2532.37,-206.64],
 [2535.31,-204.94],[2555.29,-204.94],[2556.09,-203.63]
])
export function outerLip(z){
 const rows=z>=southApron[0][0]?southApron:forecourt
 let i=1
 while(i<rows.length-1&&rows[i][0]<=z)i++
 const [z0,x]=rows[i-1],[z1,X]=rows[i]
 return mix(x,X,(z-z0)/(z1-z0))
}
// The zebra reaches a kink where the edge of the passenger lot and
// the sloping apron intersect. Meet both edges with one dropped curb,
// carrying the same three panels into the mesh and the floor query.
const [lotX,lotZ,farX,farZ]=calParking
const pitch=(farZ-lotZ)/(farX-lotX),lotEdge=x=>lotZ+pitch*(x-lotX)
const [[z1,x1],[z2,x2],[z3,x3]]=forecourt.slice(1,4)
const k=(x3-x2)/(z3-z2),corner=(x2+k*(lotEdge(0)-z2))/(1-k*pitch)
const ux=5.564/Math.hypot(5.564,11.455),uz=11.455/Math.hypot(5.564,11.455)
export const entryLip=[
 [-210.97,lotEdge(-210.97)],[corner,lotEdge(corner)],[x2,z2],
 [mix(x2,x1,.26),mix(z2,z1,.26)]
].map(([x,z])=>[x,z,x*uz-z*ux])
export const entryPoint=([x,z],t)=>[x-1.514*t*ux,.124-.112*t,z-1.514*t*uz]
function entryHeight(x,z){
 if(z<2506.65||z>2510.38||x< -211.71||x> -207.18)return 0
 const v=x*uz-z*ux
 for(let i=1;i<entryLip.length;i++){
  const [a,b,c]=entryLip[i-1],[A,B,C]=entryLip[i]
  if(v<c||v>C)continue
  const s=(v-c)/(C-c),d=uz*(mix(b,B,s)-z)+ux*(mix(a,A,s)-x)
  if(d>=0&&d<=1.514)return .124-d*(.112/1.514)
 }
 return 0
}
// The wider flare at the north end gives the turn from the zebra
// a gentler grade. Taper again before the hedges at the depot.
export const apronSpan=z=>1.705+.376*clamp((forecourt[4][0]-z)/(forecourt[4][0]-z3))
export const calApron=(x,z)=>{
 if(z<calStart||z>forecourt.at(-1)[0]&&z<southApron[0][0])return 0
 const edge=outerLip(z)
 if(x<edge)return entryHeight(x,z)
 const span=Math.min(apronSpan(z),calLip(z,1)-edge)
 const base=.124+.042*clamp((z-forecourt[5][0])/(forecourt[6][0]-forecourt[5][0]))
 return span>.052?mix(base,.455,Math.min(1,(x-edge)/span)):.455
}
export const calPlate=(z,d)=>d===1?z>=westRamp[1][0]&&z<westRamp[2][0]:z>=eastRamp[1][0]&&z<eastRamp[2][0]

// Shadows and registration arms in Santa Clara County's 2025 orthos.
// Paired supports are staggered along each track, with shared portal
// beams at Churchill and through the western tree line in Peers Park.
// Beyond the platforms the portal shadows continue past the Page Mill
// bridge. The last span extrapolates the preceding spacing.
export const calPosts=[
 [1438.93,1438.93],[1501.8,1501.44],[1569.17,1568.75],[1636.69,1636.2],
 [1704.12,1703.62],[1769.85,1769.77],[1836.25,1837.45],[1904.56,1904.56],
 [1970.12,1970.12],[2025.75,2025.75],[2092.68,2093.25],[2160.14,2160.61],
 [2227.12,2228.12],[2288.01,2289.07],[2344.09,2344.52],[2397.12,2394.49],
 [2447.86,2448.08],[2514.35,2514.62],[2574.17,2567.93],[2635.8,2637.62],
 [2692.4,2692.4],[2751.74,2751.74],[2811.46,2811.46],[2875.68,2875.68],
 [2940.21,2940.21],[3003.41,3003.58],[3058.34,3058.34],[3115.92,3115.92]
]
export const calPost=(track,z,d)=>{
 if(z===1438.93)return d>0?-200.846:-188.46
 if(z===1904.56||z===1970.12||z===2025.75)return d>0?-199.603:-187.335
 if(z>=2288&&z<2480)return track(z,d,true)-d*(d>0?4.752:4.171)
 if(z===2574.17)return -202.48
 if(z===2567.93)return -185.99
 // Keep the concrete foot on the platform side of the stairwell railing.
 if(z===2635.8)return -201.123
 if(z===2637.62)return -186.34
 if(z===2514.35)return -201.87
 if(z===2514.62)return -185.97
 return track(z,d,true)-d*(calPlatform(z)?5.3:3.768)
}
