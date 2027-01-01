// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Obstacles} from './obstacles.js' */
/** @import {Detail} from '../types/geometry.js' */
import {M,pi,cos,sin,rng} from './palette.js'
import {span} from './willowApproachCraft.js'
import {bush,gardenTree,tuft} from './garden.js'
import {hedge} from './calYaleLots.js'
import {paint,specs} from './motors.js'
import {base} from './lowellScarletPlan.js'

// Keep the street trees and utility pole in the existing city and
// adjoining Tudor registrations. Only the hedge and strip continue.
const rows=[
 [.907,18.469,2.806,18.442,.534,.588],
 [1.727,19.033,2.511,19.038,.544,.551],
 [3.937,18.654,8.984,18.652,.997,.494],
 [10.371,18.691,12.538,18.694,1.019,.506],
 [14.886,18.684,16.475,18.687,.956,.617]
]
const hedges=[
 [-3.89,12.304,-3.801,8.232,.814,2.721],
 [-3.873,7.926,-3.963,-6.997,.677,2.104],
 [1.443,8.595,1.947,2.696,.799,.971],
 [2.033,2.268,2.201,-1.001,.748,.933],
 [3.587,4.279,5.665,4.414,1.311,1.151],
 [7.346,5.868,11.884,5.884,.768,.811],
 [16.711,5.053,16.997,8.604,.951,1.406],
 [17.428,9.353,17.497,14.326,1.071,1.709],
 [17.193,-10.284,17.41,-5.003,.792,1.747],
 [17.471,-4.447,17.664,.703,.838,1.638],
 [6.673,15.577,10.232,15.629,1.347,2.454],
 [10.551,15.451,11.787,15.119,1.067,1.191]
]
const shrubs=[
 [1.463,12.288,1.049,1.04,0x7d692d],[2.677,11.821,1.225,1.198,0x4c6829],
 [3.971,11.352,.984,1.368,0x59623b],[2.781,9.771,1.351,1.708,0x72482c],
 [3.615,7.991,1.467,1.587,0x775535],[4.869,9.512,1.274,1.561,0x55542b],
 [5.811,11.696,1.466,1.334,0x49602a],[5.773,13.433,1.134,1.317,0x51682a],
 [8.815,14.584,1.525,2.046,0x2f5728],[10.185,14.646,1.254,2.241,0x355828],
 [11.707,14.392,.752,1.14,0x736b3a],[12.917,5.54,.687,1.701,0x51602b],
 [16.87,9.988,.97,1.636,0x43582c],[16.661,11.507,.876,1.158,0x615b30],
 [16.472,12.837,.937,1.317,0x32512d],[16.266,13.857,.839,1.268,0x415328],
 [17.674,5.544,.707,2.563,0x4a683d],[17.748,7.252,.837,3.316,0x3a6036]
]
const trees=[
 [9.356,11.72,4.312,1.513,0x95502b],[3.942,7.781,3.942,1.227,0x9f4f29],
 [17.34,8.47,5.694,.89,0x3f5b2f],[7.28,-20.841,4.867,2.358,0x987932]
]
const fleet=[
 // Westbound silver pickup by the street trees, then a white electric
 // crossover on the inset paving, well back from the public sidewalk.
 [4.32,20.732,pi+.003,7,paint[12],.003],[-.314,-3.294,-pi/2+.029,8,paint[2],.154]
]
/** @param {{lotCars:number[][]}} w */
export function parked(w){
 for(const [x,z,a,k,c,y]of fleet)w.lotCars.push([780+x,1660+z,a,k,c,y])
}
/** @param {Obstacles} g */
export function gardenWalls(g){
 for(const [x,z,X,Z,w,h]of [...hedges,...rows])hedge(base,g,0,x,z,X,Z,w,h,.117)
 for(const [x,z,r]of shrubs)g.post(base,x,z,r*.482)
 for(const [x,z]of trees)g.post(base,x,z,.142)
 for(const [x,z,a,k]of fleet)g.rect(base.sub(x,z,a),0,0,specs[k][0]-.127,specs[k][1]-.061,.087)
}
/** @param {Frame} f @param {Detail} l */
export function planting(f,l){
 const R=rng(48837)
 for(const [x,z,X,Z,w,h]of hedges)hedge(f,null,l,x,z,X,Z,w,h,z<0?.114:.171)
 for(const [x,z,X,Z,w,h]of rows){
  const q=span(f,x,z,X,Z)
  // Leave a narrow gap between the two trimmed rows at the drive.
  const soil=x<3?w-.052:w+.065
  q.box(0,.103,0,q.len+w*.47,.036,soil,0x7c5c3e,M.SOIL,31)
  hedge(f,null,l,x,z,X,Z,w,h,.118)
 }
 for(const [x,z,r,h,c]of shrubs){
  const y=z<9||x>12?.269:.144
  if(!l)f.pole(x,z,y,h*.804,r*.739,c,M.SHRUB,r*.503,5)
  else bush(f,x,y,z,r,h,c,R,2,x===10.185?0x98252d:0)
 }
 if(!l)return
 for(const [x,z,h,r,c]of trees)
  gardenTree(f,x,z,h,r,c,Math.round((x+z)*3567),l,0,true)
 // Low yellow-green tufts run between the brick bend and the bay.
 for(let j=0;j<20;j++){
  const a=pi*(.103+.811*j/20)
  tuft(f,9.718+2.52*cos(a),.269,6.877+.75*sin(a),R.b(.286,.471),R.b(.31,.62),R.pick([0x807c3c,0x918332,0xc38434]),R)
 }
 for(let j=0;j<14;j++){
  tuft(f,16.294+R.b(-.055,.561),.275,5.463+j*.594,.463,R.b(.316,.775),0x5a702d,R)
 }
 // The paving around the street tree is left free of planted material
 // at its roots. A narrow brick pad separates two lower lengths.
 f.box(1.046,.12,18.918,.712,.049,.587,0x985d44,M.BRICKWALK,31)
 f.box(16.844,.131,15.799,.48,.063,.359,0x89836d,M.METAL,31)
 for(let j=0;j<12;j++)tuft(f,1.618+j*.021,.151,8.038+j*.619,.632,R.b(.372,.79),0x937733,R)
}
