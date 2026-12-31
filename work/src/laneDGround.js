// Small, irregular hardstandings in the service lane. Keep a strip of
// the original asphalt continuous. Heights include the raised concrete
// returns at 1004 and the open carport off the south end.
import {M,atan2,hypot} from './palette.js'
import {inside,bounds} from './mesh.js'

const sand=0xb5aa98,ash=0xa49d90,warm=0xb0a294,granite=0x978977
const pads=[]
function add(ring,y,c,m=M.CONCRETE){
 pads.push({ring,y,c,m,extent:bounds(ring)})
}
function rect(x,z,X,Z,y,c,m){
 add([x,z,x,Z,X,Z,X,z],y,c,m)
}
rect(44.916,724.6,45.8,733.46,.136,0xaba295)
add([41.064,730.839,41.024,734.213,42.024,734.401,42.097,731.077],.139,warm)
rect(36.271,735.861,41.764,740.636,.138,granite,M.GRAVEL)
rect(40.392,742.818,41.983,748.806,.141,ash)
rect(45.022,742.621,54.043,744.319,.137,0xb5a58d,M.GRAVEL)
rect(44.914,745.934,46.042,750.378,.142,ash)
rect(39.727,750.065,41.925,755.892,.139,granite,M.GRAVEL)
rect(44.82,751.417,45.992,755.147,.14,sand)
add([53.04,752.966,53.074,757.038,54.063,756.893,54.049,753.263],.129,0xb4a593,M.GRAVEL)
rect(40.975,759.74,41.985,765.679,.142,0xb1a897)
// The diagonal threshold at 1027 projects past the neighboring roof.
// The concrete widens down the lane instead of crossing the garage door.
add([41.282,767.969,39.992,771.674,41.702,772.031,42.243,768.626],.141,0xbcaf9d)
add([44.94,755.519,45.048,764.778,51.65,764.666,52.885,762.053,
 52.774,755.126,47.708,755.126,46.582,756.581],.138,granite,M.GRAVEL)
// At 1030 the service path bends towards the side door behind the bay.
add([44.927,766.861,44.914,775.138,49.961,775.131,50.249,773.877,
 51.193,773.443,52.522,773.341,52.769,767.504],.141,warm)
add([50.244,772.573,50.24,774.682,54.053,774.441,54.056,772.473],.134,0xb39e7c,M.GRAVEL)
rect(44.991,775.19,47.699,778.65,.139,ash)
rect(44.877,787.716,48.641,789.611,.143,0xad9e86,M.BRICKWALK)
add([48.608,787.718,48.622,789.602,54.1,789.848,54.09,787.568],.135,0xb1a086,M.GRAVEL)
add([44.947,791.752,44.887,795.087,46.364,795.113,46.933,791.984],.14,sand)
rect(44.938,806.156,46.436,810.969,.144,0x9c8a74,M.GRAVEL)
rect(44.968,811.808,46.345,817.397,.14,0xbdb3a4)
add([34.417,801.758,34.379,804.991,39.794,805.062,39.817,804.946,
 41.926,804.842,41.878,801.503,37.028,801.325],.137,0x9a8d79,M.GRAVEL)
rect(39.999,804.968,41.953,813.455,.144,0xbcb19f)
rect(33.651,805.155,40.001,808.39,.144,sand)
rect(40.297,815.144,41.897,817.925,.138,0xaa9381,M.BRICKWALK)

export function laneDGrade(x,z,kind=false){
 if(x<33||x>54.2||z<724||z>818)return null
 for(const {ring,extent:[a,b,u,v],y,m}of pads)
  if(x>=a&&x<=u&&z>=b&&z<=v&&inside(x,z,ring))return kind?(m===M.GRAVEL?7:2):y
 return null
}
const seams=[
 [41.266,732.55,42.05,732.585,.139],
 [45.814,728.72,44.916,728.72,.136],
 [40.618,745.796,41.965,745.785,.141],
 [41.302,762.741,41.968,762.752,.142],
 [45.044,771.308,51.915,771.274,.141],[47.912,767.194,47.942,774.944,.141],
 [40.011,808.321,41.935,808.346,.144],[40.033,811.675,41.911,811.659,.144]
]
export function lanePads(f,l,nav,z0,z1){
 if(nav)return
 for(const {ring,extent,y,c,m} of pads){
  if(extent[1]<z0||extent[1]>=z1)continue
  // The open bay slab is drawn by the carport to continue its material.
  if(extent[0]===33.651)continue
  f.b.poly([ring],y,c,m)
 }
 if(!l)return
 for(let [x,z,u,v,y]of seams)if(z>=z0&&z<z1)
  f.sub((x+u)*.5,(z+v)*.5,atan2(v-z,u-x)).flat(0,y+.003,0,hypot(x-u,z-v),.018,0x746758)
}
