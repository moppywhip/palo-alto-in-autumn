// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Material} from '../types/geometry.js' */
import {M} from './palette.js'
import {span} from './willowApproachCraft.js'
import {base,walk,door,face,sill,clay,brick,stone,drive,path} from './lowellScarletPlan.js'

const moss=0x7d8847,earth=0x745637,cross=13.744
/** @param {number[]} p @param {number} y @param {number} c @param {Material} m */
function pave(p,y,c,m,b=.048){path.put(base,p,y,c,m,b)}
/** @param {number} x @param {number} z @param {number} X @param {number} Z
 * @param {number} y @param {number} c @param {Material} m */
function slab(x,z,X,Z,y,c,m,b=.048){pave([x,z,X,z,X,Z,x,Z],y,c,m,b)}

// The pickup parks next to the three street trees. The gap in the low
// privet is level with the back of curb, with two little brick risers
// only once clear of the public walk.
const a=cross-.666,b=cross+.667,lo=cross-.843,hi=cross+.856
pave([a,walk(a)+1.447,b,walk(b)+1.447,b,walk(b)+2.677,a,walk(a)+2.677],.141,
  0xb8af9c,M.CONCRETE,.099)
pave([lo,walk(lo)+.006,hi,walk(hi)+.006,hi,15.761,lo,15.761],.151,clay,M.BRICKWALK)
slab(lo-.047,14.964,hi+.047,16.296,.278,0xa76046,M.BRICKWALK)
const stations=[
 [13.736,15.979,.799],[13.765,14.75,.78],[13.853,13.518,.763],
 [14.11,12.248,.754],[14.452,11.161,.742],[14.765,9.917,.744],
 [14.896,8.691,.762],[14.943,7.617,.746],[14.947,5.249,.761]
]
const left=stations.flatMap(([x,z,r])=>[x-r,z])
const right=stations.flatMap(([x,z,r])=>[x+r,z])
pave(left.concat(stations.slice().reverse().flatMap(([x,z,r])=>[x+r,z])),
 .407,clay,M.BRICKWALK,.178)
// A low brick kerb contains the lawn on the street side of the house.
pave([4.631,4.563,5.969,2.867,18.427,3.02,18.339,13.213,
 16.611,15.214,14.354,15.475,7.224,14.145,5.125,9.716],
 .272,moss,M.GRASS)
pave([6.128,4.011,13.437,3.751,13.55,6.075,11.127,6.459,7.128,6.009],
 .291,earth,M.SOIL)
pave([16.533,-7.189,18.34,-7.114,18.497,16.583,15.029,16.551,
 14.756,15.737,15.491,12.916,16.338,10.497,16.534,6.611],.169,0x715235,M.SOIL)
pave([16.213,4.449,18.386,4.36,18.433,14.764,15.517,14.636,16.259,8.776],
 .294,earth,M.SOIL)
pave([.297,16.528,.923,5.011,1.564,3.241,5.346,2.841,
 6.866,5.436,7.208,8.12,6.814,10.46,9.216,13.115,11.296,14.46,
 12.815,15.211,12.84,16.512],.149,0x6f523a,M.SOIL)
pave([4.853,4.676,6.464,3.545,7.083,8.497,6.957,10.018,11.649,14.193,
 12.376,15.054,11.078,14.681,6.225,10.671],.283,earth,M.SOIL)
pave([1.812,-5.886,2.939,-5.967,2.858,3.41,.899,6.936],.189,earth,M.SOIL)

// Four projecting courses of brick. The canopy curves down to the
// plaster on each side. Leave the threshold open right into the reveal.
for(const [z,w,y,c] of [[6.104,2.364,.536,clay],[5.776,2.232,.664,0xb16a4a],
 [5.444,2.106,.792,0xa35f43],[5.112,2.001,sill,brick]]){
 slab(door-w*.5,face-.116-y*.33,door+w*.5,z,y,c,M.BRICKWALK,y-.147)
}

// A gently tapering drive passes left of the central hedges and right
// of the conifer. The opening at the public walk follows the full cut.
const L=drive-2.004,R=drive+2.004
pave([L,walk(L)+.006,R,walk(R)+.006,.481,12.936,1.018,6.564,
 1.533,1.473,2.127,-2.479,2.429,-4.847,2.391,-6.901,
 3.154,-7.919,-3.624,-7.964,-3.635,-5.82,
 -3.221,-1.461,-2.609,4.629,-2.646,6.84,-3.573,13.001],
 .154,0xbcb298,M.CONCRETE)
pave([-4.198,-6.223,-3.897,-6.153,-3.307,-1.318,-2.596,4.744,
 -2.495,6.209,-3.761,15.918,-4.209,16.216],.128,earth,M.SOIL)

// Shallow north stoop and a paved link to the garage court.
pave([2.198,-5.964,6.535,-5.993,6.65,-12.744,7.337,-13.975,6.281,-14.366,
 5.005,-12.557,4.877,-8.471,2.982,-7.927,2.124,-6.977],.16,0xae9675,M.AGGREGATE)
slab(5.088,-7.811,6.877,-6.083,.281,stone,M.CUT_STONE)
slab(5.162,-7.511,6.745,-6.061,.414,stone,M.CUT_STONE,.281)
slab(5.229,-7.159,6.696,-6.051,.539,stone,M.CUT_STONE,.414)

/** @param {Frame} f */
export function edgings(f){
 for(const line of [left,right]){
  for(let i=2;i<line.length;i+=2){
   const q=span(f,line[i-2],line[i-1],line[i],line[i+1])
   q.box(0,.354+(i%4)*.0009,0,q.len+.004,.115,.114,brick,M.BRICK,31)
  }
 }
 for(const [x,z,w,y]of [[cross,16.297,1.789,.278],[cross,15.979,1.618,.407],
  [door,6.108,2.364,.536],[door,5.779,2.232,.664],
  [door,5.449,2.106,.792],[door,5.116,2.004,sill]]){
  f.box(x,y-.023,z,w+.018,.055,.079,brick,M.BRICK,61)
  for(let j=.098-w/2;j<w/2-.016;j+=.105)
   f.box(x+j,y-.026,z+.023,.006,.038,.041,0xbfae97,M.MATTE,1)
 }
 for(const [z,x,X]of [[15.406,-3.682,.287],[12.279,-3.453,.504],
 [9.736,-3.051,.712],[6.984,-2.645,.966],[4.198,-2.633,1.241],
 [1.552,-2.901,1.504],[-1.177,-3.151,1.886],[-4.145,-3.368,2.317]]){
  f.flat((x+X)/2,.156,z,X-x,.018,0x847967,M.MATTE)
 }
}
