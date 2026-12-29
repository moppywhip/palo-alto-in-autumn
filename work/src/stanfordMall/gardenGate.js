// Accessible crossing at the end of Shopping Center Way. The two short
// crossings over the loop give onto a broad clear strip behind the
// bollards. The rolled paving on Garden Walk begins a few metres in.
import {M,pi,rng,cos,sin,tint} from '../palette.js'
import {sign} from '../atlas.js'
import {site,range,point} from './axis.js'
import {paving,splines,cube,dish,bollards,bed,lined} from './pavers.js'
import {directory} from './directory.js'
import {slat,streetItem} from './walk.js'
import {crossing} from './parking.js'

const tone=0xd3c9ba,khaki=0xb7ab96,brick=0xad836b,iron=0x323739
const westEdge=-52.186
const strip=10.012
const edges=[
 [westEdge,120.626],[-7.136,120.915],[-7.164,115.283],[-3.785,112.012],[-1.441,100.023],
 [-3.221,80.119],[-4.107,71.983],[-3.551,65.21],[3.631,35.76],[4.328,30.279],
 [9.007,27.267],[11.094,27.298],[10.497,25.211],[10.008,24.67],[strip,10.062],
 [strip,6.417],[strip,-5.239],[strip,-8.272],[strip,-14.618],[westEdge,-14.618]
]
function thresholds(plan){
 const walk=site(null)
 // The central herringbone band extends over the threshold. Do not
 // create a hidden step under it where the striped slopes reach grade.
 plan.surface(edges,.147,M.AGGREGATE,0xc7bda9,2)
 plan.rim(edges.slice(11,15),.147,0,khaki,M.CONCRETE,false)
 plan.rim(edges.slice(15,17),.147,0,khaki,M.CONCRETE,false)
 plan.rim(edges.slice(17,19),.147,0,khaki,M.CONCRETE,false)
 plan.surface([[strip,-11.311],[18.685,-11.311],[19.663,-8.739],[21.891,-5.956],[25.761,-4.33],[25.761,4.313],[20.174,5.338],[15.388,10.937],[strip,10.937]],.005,M.BRICKWALK,brick,2,1.893)
 const lamps=[[8.713,10.093],[8.668,-9.828]]
 for(let [x,z]of lamps)dish(plan,x,z,.414,4.423,.147)
 for(let [z,w]of [[8.221,3.545],[-6.753,3.094]]){
  const y=.147
  plan.incline(walk.sub(strip+.569,z,pi/2),w,1.159,.006,y)
  // Conventional upright white piano keys on the red brick.
  const f=walk.sub(14.436,z)
  for(let j=0;j<7;j++){
   let x=11.791+j*1.045
   slat(plan,[x,z-1.147],[x,z+1.146],.536,.021,0xf1e8d9,M.WHITELINE)
  }
  slat(plan,[8.918,z-1.252],[8.918,z+1.252],.633,.159,0xe4bb33,M.TILE)
  slat(plan,[9.363,z-1.252],[9.363,z+1.252],.147,.159,0xe9bf32,M.TILE)
 }
 const posts=[[5.649,-4.343],[5.651,4.739]]
 bollards(plan,posts[0],posts[1],5,.147)
 splines(plan,[[9.961,-4.723],[9.961,5.927]],.144,.151,0xac4b3b,M.CONCRETE)
 splines(plan,[[9.988,11.229],[9.968,24.688],[10.467,25.349],[11.037,27.262]],.132,.151,0xb24836,M.CONCRETE)
 // Very even paving in the recessed bays near Alo, warmer joints in the
 // walking band. Leave the lower course visible until LOD 2 loads.
 plan.surface([[westEdge,-4.667],[-1.137,-4.667],[3.546,-3.721],[4.709,-2.849],[4.735,3.257],[1.894,4.185],[westEdge,4.286]],.149,M.BRICKWALK,0xcac2b1,2,1.917)
 paving(plan,-24.05,6.391,40.947,4.482,0,.148,0)
 paving(plan,-40.091,-5.292,23.914,2.621,0,.149,1)
 paving(plan,-4.875,-5.711,13.69,1.938,0,.149,0)
 lined(plan,[6.139,-8.217],[6.144,20.174],6.149,.149)
 lined(plan,[6.086,20.434],[5.973,30.641],4.361,.149)
 lined(plan,[4.029,30.933],[3.492,37.243],4.39,.149)
 lined(plan,[1.692,37.841],[-.161,59.977],1.744,.148)
 splines(plan,[[2.169,-4.277],[4.781,-3.011],[4.71,3.318],[1.798,4.373],[-51.973,4.382]],.213,.158,0xb7aa92,M.CUT_STONE)
 splines(plan,[[-51.938,-4.636],[-.119,-4.629],[2.198,-4.297]],.211,.157,0xe5d6be,M.STONE)
}
function social(plan){
 for(let [x,z] of [[-.541,.44],[-10.716,.5],[-23.683,-2.424],[-40.06,3.631]])dish(plan,x,z,.12,4.555,.15)
 directory(plan,-4.616,.77,-.719)
 streetItem(plan,-6.814,.562,-.199,'bins')
 streetItem(plan,-24.516,3.309,pi,'bin')
 streetItem(plan,3.047,14.497,pi/2,'bin')
 // White folded-edge pots in several staggered groups leave wide gaps
 // in front of the doors. Alternate seasonal drifts in each group.
 let groups=[
  [-14.312,.412,1.145,3],[-15.528,.233,1.153,2],[-16.669,.504,1.074,3],[-17.726,.099,1.073,4],
  [-23.026,.416,1.126,2],[-21.872,.229,1.103,3],[-22.607,1.526,1.004,4],
  [-27.418,-.621,1.121,4],[-27.09,.487,1.109,3],[-27.611,1.701,1.168,2],
  [1.956,11.953,.992,0],[1.823,13.071,1.064,1],[2.477,17.838,1.037,4],
  [2.667,18.932,.996,1],[2.449,20.043,.951,0]
 ]
 for(let [x,z,w,k]of groups)cube(plan,x,z,k,w,.15,-.027)
 bed(plan,-31.414,.722,4.332,2.683,3,.009,29,.15)
 bed(plan,-32.791,-1.673,3.473,1.694,2,pi,24,.15)
 plan.tree(-32.6,.024,15,5.138,2.43,.149)
 // The main bisector stays unobstructed on the walk to Bloomingdale’s.
 let q=site(null,.15)
 for(let [x,z,a,k]of [[-3.784,1.791,-2.278,24],[-8.12,-1.662,2.12,26],[-8.894,-.904,-.724,33],[-13.885,6.827,1.151,35],[-29.925,5.689,.516,38],[-21.231,-2.751,3.412,36],[3.802,21.93,1.114,29]])plan.stand(q.sub(x,z,a),k)
 plan.stroll(-43.307,5.221,-19.172,5.223,.511,12.116)
 plan.stroll(-18.993,5.087,1.146,5.078,.372,11.719)
 plan.stroll(-42.618,-3.723,-24.961,-3.528,.318,15.279)
 plan.stroll(-21.527,-3.336,.347,-3.437,.357,14.164)
 plan.stroll(7.576,-8.329,7.576,19.216,.462,11.272)
 plan.stroll(6.938,18.619,5.91,34.411,.379,10.884)
}
export function gardenGate(plan){
 thresholds(plan)
 social(plan)
}
