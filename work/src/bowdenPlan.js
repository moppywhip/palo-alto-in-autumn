// North California landing and Jerry Bowden Park. The ramp shares its
// terminal vertices with the plaza. It remains open all the way to the
// rails. No flat lawn or landing extends over the cut.
import {T,inside} from './mesh.js'
import {M,TAU,cos,sin} from './palette.js'
import {buildPatch,position} from './pathPaving.js'
import {point,half,almaHead} from './calUnderCuts.js'

export const bowden='Jerry Bowden Park'
export const pad=[-120.12,2506.84,5.05]
const park=[-162.1,2490.06,-135.22,2487.72,-135.58,2483.9,-98.79,2480.68,-98.88,2632.33,
 -92.67,2633.81,-93.48,2642.76,-112.04,2616.18,-117.82,2609.41,-125.06,2603.29,
 -133.01,2600.93,-146.32,2599.44,-150.15,2597.29,-152.89,2592.04]
export const atBowden=(x,z)=>z>2480&&z<2643&&x> -163&&x< -92&&inside(x,z,park)
export const bowdenPaths=[
 [point(almaHead),[-134.38,2486.48],[-134.73,2488.06],[-135.95,2491.24],[-136.23,2507.31],[-137.02,2510.74],
  [-137.04,2528.13],[-107.64,2528.13],[-98.45,2528.73]],
 [[-137.04,2528.13],[-137.04,2594.16],[-107.64,2594.16],[-107.64,2528.13]],
 [[-137.04,2580.42],[-153.99,2580.42]]
].map(points=>({points,name:bowden,w:2.36,tunnel:false}))

const turf=0xcfb592,slab=0xc0b8a8,soft=0x315e6c
const circle=r=>Array.from({length:32},(_,i)=>[pad[0]+r*cos(i*TAU/32),pad[1]+r*sin(i*TAU/32)])
// Retain one perimeter per pour, free of the triangulation diagonals.
// The exposed 3–5 cm above the cut lawn need a face even at low detail.
export const borders=[]
function patch(loop,y,c,m=M.CONCRETE,weight=10,skin=2){
 const area=loop.reduce((a,[x,z],i)=>{
  const [X,Z]=loop[(i+1)%loop.length]
  return a+x*Z-z*X
 },0)
 borders.push({points:area>0?loop:loop.slice().reverse(),y,c,m})
 const tile=points=>buildPatch(points.map(p=>position(p,y)),bowden,c,m,weight,{skin})
 if(loop.length<5)return tile(loop)
 for(const ix of T.ShapeUtils.triangulateShape(loop.map(([x,z])=>new T.Vector2(x,z)),[]))tile(ix.map(i=>loop[i]))
}
const rect=(x,z,X,Z,...p)=>patch([[x,z],[X,z],[X,Z],[x,Z]],...p)

export function bowdenWalk(){
 // The concrete skirt wraps around both flanks of the ramp. The
 // North California sidewalk lies between this and a flared curb cut.
 patch([point(almaHead,-half),point(almaHead,half),point(-137.19,half),
  [-137.34,2491.19],[-137.54,2507.31],[-138.33,2510.56],[-138.38,2528.92],
  [-135.74,2528.92],[-135.70,2510.97],[-134.89,2507.58],[-134.54,2491.22],
  [-132.82,2490.31],[-128.48,2490.29],[-128.49,2483.28],[-137.58,2484.05],
  point(-137.19,-half)],.153,slab)
 // Picnic terrace and the two playgrounds. Layer the safety rubber,
 // sand and transfer pads over the asphalt, each with its own footfall.
 patch([[-134.64,2490.19],[-128.66,2490.17],[-128.73,2485.23],[-113.5,2485.2],
  [-113.52,2483.67],[-101.54,2483.67],[-101.45,2525.16],[-123.15,2525.16],
  [-123.15,2515.68],[-127.51,2515.62],[-127.58,2509.94],[-134.86,2509.92]],.142,0x928a80,M.ROAD,13,5)
 rect(-134.34,2490.72,-129.17,2508.92,.15,slab)
 rect(-123.19,2515.22,-100.89,2527.23,.149,turf,M.PEBBLE,15,19)
 // The gravel meets the round pad flush. Share the two skirt edges
 // at the corner so the two materials never cover the same ground.
 const skirt=circle(pad[2]+.253)
 patch([[-127.64,2510.22],skirt[13],skirt[12],skirt[11],[-123.22,2515.91],
  [-127.64,2515.91]],.15,turf,M.PEBBLE,15,19)
 rect(-134.31,2515.93,-123.18,2526.21,.146,0xae9780,M.PEBBLE,14,19)
 rect(-129.1,2490.59,-115.01,2495.42,.148,0xbfa37c,M.PEBBLE,17,19)
 rect(-126.54,2495.4,-119.74,2498.13,.148,0xbfa37c,M.PEBBLE,17,19)
 patch([[-108.85,2495.64],[-101.51,2495.64],[-101.49,2518.61],[-109.38,2518.61],
  [-111.92,2515.91],[-111.92,2504.87],[-108.85,2504.87]],.159,0xd6bf96,M.PEBBLE,19,19)
 patch([[-115.55,2516.89],[-113.09,2516.89],[-109.86,2520.28],[-109.86,2524.69],[-115.55,2524.69]],.16,0xd0b389,M.PEBBLE,18,19)
 rect(-108.91,2503.93,-104.19,2506.09,.165,soft,M.PLAY_MAT,15,3)
 patch([[-111.94,2513.27],[-109.52,2513.33],[-108.02,2516.01],[-108.01,2518.64],
  [-109.5,2518.64],[-111.94,2516.13]],.165,soft,M.PLAY_MAT,15,3)
 patch(skirt,.15,slab)
 patch(circle(pad[2]),.155,soft,M.PLAY_MAT,15,3)
 // Gravel walk with alternating bench pockets on each side of the
 // long grass court. Open the short paths to Alma and High.
 const gravel=(x,z,X,Z)=>rect(x,z,X,Z,.147,turf,M.PEBBLE,11,19)
 gravel(-138.31,2528.92,-135.74,2595.49)
 gravel(-108.91,2527.21,-106.35,2595.49)
 rect(-138.38,2526.98,-106.35,2529.32,.154,slab)
 patch([[-106.35,2526.98],[-98.80,2527.57],[-98.81,2529.9],[-106.35,2529.32]],.154,slab)
 rect(-135.74,2592.89,-108.91,2595.49,.147,turf,M.PEBBLE,11,19)
 rect(-154.27,2579.08,-138.31,2581.82,.152,0xc7aa83,M.PEBBLE,12,19)
 for(const [x,X,z,Z]of [
  [-133.52,-122.76,2526.19,2526.99],[-135.74,-132.73,2530.12,2537.08],[-135.74,-132.73,2546.1,2553.79],
  [-141.22,-138.31,2555.33,2561.38],[-135.74,-132.73,2563.15,2567.74],[-141.22,-138.31,2569.92,2575.92],
  [-135.74,-132.73,2577.92,2583.53],[-111.99,-108.91,2530.51,2537.63],[-106.35,-104.12,2539.48,2546.03],
  [-111.99,-108.91,2547.1,2553.32],[-106.35,-104.12,2555.52,2561.04],[-111.99,-108.91,2562.93,2568.11],
  [-106.35,-104.12,2570.01,2575.88],[-111.99,-108.91,2578.11,2584.91],[-114.74,-109.41,2595.49,2598.05]
 ])gravel(x,z,X,Z)
 // Cycle stands on the landward edge of the retained ramp wall.
 rect(-149.16,2490.18,-143.36,2496.02,.146,slab)
 rect(-143.36,2490.35,-137.43,2493.14,.146,slab)
}
