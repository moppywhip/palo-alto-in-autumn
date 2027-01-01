// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Material} from '../types/geometry.js' */
// Angular concrete joins the rounded drive court. Its two ends follow
// the public sidewalk and the flare observed in the aerial photograph.
import {M} from './palette.js'
import {lot,axis,gate,drive,walk,walkEdge,curb,threshold,edgeStone} from './lowellTudorPlan.js'
const base=lot(null),brick=0xa35841,brick2=0xb6644a,concrete=0xc6b7a1
/** @param {number[]} p @param {number} y @param {number} c @param {Material} m */
function put(p,y,c,m,b=.051,open=-1){walk.put(base,p,y,c,m,b,open)}

/** @param {number} x */
const lap=x=>walkEdge(x)+.004
const a=drive-1.429,b=drive+1.429
put([a,lap(a),a+.057,14.043,.262,10.638,.957,6.193,1.047,4.532,1.063,.871,3.47,.873,
 3.482,3.16,6.414,3.217,6.442,7.214,5.338,8.036,4.541,8.889,3.804,10.472,
 3.252,12.056,3.005,13.674,b,lap(b)],.15,concrete,M.CONCRETE)

const l=axis-.654,r=axis+.654
// The strip of bricks between the sycamores runs across the verge.
put([l,walkEdge(l)+1.445,r,walkEdge(r)+1.445,r,curb(r)-.007,l,curb(l)-.007],.147,brick,M.BRICKWALK)
put([axis-1.342,lap(axis-1.342),axis-1.353,14.882,l,14.877,l,5.919,
 6.419,5.892,6.408,4.841,l,4.787,l,3.581,r,3.578,r,14.875,
 axis+1.353,14.884,axis+1.342,lap(axis+1.342)],.158,brick,M.BRICKWALK)
// Two short risers together with the flanking terracotta topiaries.
/** @param {number} x @param {number} X @param {number} z @param {number} Z @param {number} y @param {number} c @param {Material} m */
function slab(x,X,z,Z,y,c,m,b=.027){
 put([x,z,X,z,X,Z,x,Z],y,c,m,b)
}
slab(axis-1.317,axis+1.317,14.897,16.186,.279,brick2,M.BRICKWALK,.158)
slab(axis-1.311,axis+1.311,14.903,15.849,.401,brick,M.BRICKWALK,.279)
slab(axis-.691,axis+.694,14.433,14.904,.274,brick2,M.BRICKWALK)
slab(axis-.729,axis+.729,2.118,4.733,.285,brick2,M.BRICKWALK)
slab(axis-.774,axis+.774,2.084,4.39,.416,brick,M.BRICKWALK,.285)
slab(axis-.807,axis+.807,1.866,4.119,threshold,edgeStone,M.CUT_STONE,.416)
// The paving behind the wing is visible from the lane end. Outline the
// small beds by the lawn and the paved extension beside the rear gable.
put([10.917,-21.581,10.906,-22.657,8.42,-22.887,8.385,-25.274,10.711,-27.488,
 13.854,-27.484,13.802,-21.998,15.994,-21.882,15.958,-9.13,14.395,-9.111,
 14.391,-21.594],.146,concrete,M.AGGREGATE)
slab(.941,3.048,-4.997,.93,.145,concrete,M.CONCRETE)
put([1.294,-4.992,1.315,-6.975,2.113,-8.482,3.485,-9.019,9.881,-9.191,
 9.861,-7.688,3.985,-7.742,3.061,-7.421,2.61,-6.614,2.655,-4.978],.153,edgeStone,M.PEBBLE)

/** @param {Frame} f */
export function joints(f){
 const driveSeam=0x8e8172
 for(const [z,x,X]of [[15.484,.081,2.885],[12.589,.193,3.121],[9.697,.431,4.127],
  [6.639,.924,6.394],[3.418,1.119,6.362]]){
  f.flat((x+X)/2,.1537,z,X-x,.015,driveSeam,M.MATTE)
 }
 for(const [z,y,w]of [[16.183,.282,2.613],[15.846,.405,2.601],[gate-.741,.277,1.308],
  [4.727,.288,1.475],[4.381,.419,1.556],[4.109,.547,1.615]]){
  f.box(axis,y-.014,z,w,.035,.064,0x994f3b,M.BRICKWALK,21)
 }
}
