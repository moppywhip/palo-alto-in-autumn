// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Material} from '../types/geometry.js' */
import {M} from './palette.js'
import {home,path,lowell,pass,entry,front,sill,stone,clay} from './lowellIvoryPlan.js'

const f=home(null),moss=0x7b8447,bed=0x735237
/** @param {number[]} points @param {number} y @param {number} c @param {Material} m */
function pave(points,y,c,m,base=.053){path.put(f,points,y,c,m,base)}
/** @param {number} a @param {number} z @param {number} b @param {number} Z
 * @param {number} y @param {number} c @param {Material} m */
function slab(a,z,b,Z,y,c,m,base=.053){pave([a,z,b,z,b,Z,a,Z],y,c,m,base)}

// The hedge opening falls east of the porch axis. The brick path
// straightens at the foot of the entry steps.
const lo=9.424,hi=10.691
pave([lo,lowell(lo)+.004,hi,lowell(hi)+.004,10.684,13.076,9.762,8.399,
  9.753,6.254,8.443,6.216,8.453,8.519,9.441,13.199],.154,clay,M.BRICKWALK)
slab(entry-1.192,5.633,entry+1.207,6.986,.259,0xb37557,M.BRICKWALK)
slab(entry-1.159,5.521,entry+1.173,6.666,.377,0xb7775c,M.BRICKWALK,.259)
slab(entry-1.144,5.349,entry+1.142,6.353,.497,0xb47558,M.BRICKWALK,.377)
slab(entry-1.431,front-.047,entry+1.438,6.031,sill,stone,M.TRAVERTINE)
// An informal path leads across the low windows to the arched gate.
pave([9.664,8.706,10.666,8.686,12.307,8.283,14.278,7.778,
  15.775,6.961,16.115,5.792,16.106,3.724,14.963,3.716,14.963,5.646,
  14.711,6.202,13.822,6.729,12.097,7.302,10.441,7.707,9.641,7.671],.149,0xaf9074,M.AGGREGATE)
slab(pass-.588,3.418,pass+.584,4.691,.246,stone,M.CUT_STONE)

// Broad mulch bands sit under the street shrubs. The central low
// ground remains open between the trees, right up to the foundation.
pave([1.532,-8.538,2.458,-8.606,2.497,3.535,13.846,3.382,19.338,-.653,
 24.793,-.524,24.698,14.996,22.561,16.397,1.526,16.428],.118,moss,M.GRASS)
pave([1.548,4.331,7.432,4.381,7.573,6.092,6.195,8.671,7.078,12.737,
 8.853,13.001,9.34,14.227,9.314,16.618,1.432,16.568],.132,bed,M.SOIL)
pave([10.787,16.59,10.824,14.036,11.948,12.531,14.312,13.161,
 16.054,11.865,15.527,8.336,16.725,5.946,19.802,3.823,20.03,-4.648,
 24.949,-4.681,24.969,14.789,23.523,16.588],.131,0x74543b,M.SOIL)
pave([10.677,4.015,14.808,4.039,14.815,5.721,13.833,6.644,10.696,6.417],
 .138,0x664935,M.SOIL)
slab(1.545,-9.654,2.674,4.569,.125,0x7e6047,M.SOIL)
slab(7.183,-10.435,11.356,-4.573,.153,0xb5a997,M.AGGREGATE)
// The two short concrete treads tie the north door to the path
// between the kitchen wall and the detached garage.
slab(11.19,-10.042,13.306,-6.621,.158,0xbbac94,M.AGGREGATE)
slab(11.345,-8.226,13.138,-6.664,.288,0xbca58c,M.CUT_STONE)
slab(11.406,-7.866,13.041,-6.639,.424,stone,M.CUT_STONE,.288)
slab(13.328,-8.159,18.611,-6.652,.133,0x6f5539,M.SOIL)
/** @param {Frame} q */
export function edges(q){
 for(const [z,y,w]of [[6.983,.262,2.439],[6.663,.38,2.341],[6.351,.501,2.304],[6.03,sill+.004,2.911]]){
  q.box(entry,y-.028,z,w,.057,.054,y<sill?0x975b46:0xc0b39f,M.CUT_STONE,61)
 }
 for(let j=0;j<7;j++){
  const t=j/6,x=14.897-4.562*t,z=6.664+1.522*t
  q.box(x,.144,z,.502,.022,.404,0xb9a28b,M.TRAVERTINE,31)
 }
}
