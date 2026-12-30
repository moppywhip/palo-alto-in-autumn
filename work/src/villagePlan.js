// Town & Country Village. Local x follows the shopfronts along El Palo Alto.
// (0,0) is the end of the low tiled roof by El Camino. Dimensions are in
// metres. Footprint data traces eaves, including the public arcades. The
// polygons here follow the inner shop walls and service courts instead.
import {inset} from './macArthurPaving.js'
import {Frame,inside,edge} from './mesh.js'
import {hypot,rng} from './palette.js'
export const villageAngle=.586
export const village=(b,y=0)=>new Frame(b,-447.73,567.12,villageAngle,y)
const origin=village(null)
export const villagePos=(x,z)=>[origin.x+origin.u*x-origin.v*z,origin.z+origin.v*x+origin.u*z]
export const villageLocal=(x,z)=>[(x-origin.x)*origin.u+(z-origin.z)*origin.v,(z-origin.z)*origin.u-(x-origin.x)*origin.v]
// Shared boundary of the lantern island and the public sidewalk.
export const gutter=[[46.671,119.149],[42.341,116.96],[39.771,113.41],[39.778,108.377],[42.59,108.308]].map(q=>villagePos(...q))
export const drain=inset(gutter,-.517)
// Waypoints are on the public walk between Horsefeather and the book
// and apparel wing. Leave room on either side of the long planters.
export const railEntry=[[228.91,-79],[229.403,-72.835],[226.246,-66.127],[225.523,-59.816],
 [225.397,-54.125],[225.441,-46.265],[225.728,-35.773],[224.014,-31.014],[224.089,-10.547],
 [226.253,-4.011],[226.377,11.635],[222.013,15.217]].map(p=>villagePos(...p))
export function villagePolygon(p){
 let v=[]
 for(let i=0;i<p.length;i+=2)v.push(...villagePos(p[i],p[i+1]))
 return v
}
export const mallBuildings=new Map([[51585,1],[51599,2],[51569,3],[51600,4],[63580,5],[63581,6]])
// The gallery between Howie's and Diptyque is open at its Coastal Oak end.
// Shop walls turn through the angle of Valley Way and face El Camino.
export const villageWalls=[
 null,
 [1.93,-3.74,101.39,-3.74,101.39,-15.7,106.79,-15.7,106.79,-23.85,57.1,-23.85,57.1,-27.58,37.89,-27.58,37.89,-23.48,20.28,-23.48,20.28,-26,-8.18,-26],
 [36.59,27.29,62.65,83.83,129.13,83.83,129.13,53.14,73.47,53.14,70.22,45.36,129.13,45.36,129.13,18.58,54.77,18.58],
 [120.21,-5.19,218.86,-5.19,218.86,-14.44,221.95,-14.44,221.95,-33.93,186.05,-33.93,186.05,-25.21,117.64,-25.21,117.64,-14.66,120.21,-14.66],
 [171.56,17.19,171.56,80.54,227.89,80.54,227.89,64.33,224.12,64.33,224.12,55.82,228.46,55.82,228.46,43.74,223.82,43.74,223.82,17.19],
 [232.05,-34.16,232.05,-6.85,239.65,-6.85,239.65,-19.97,242.9,-19.97,256.13,1.75,272.86,-8.74,256.4,-34.16],
 [255.58,65.95,255.58,85.89,259.73,85.89,259.73,90.96,268.37,90.96,268.37,94.46,296.68,94.46,296.68,74.56,300.42,74.56,300.42,65.95]
]
export const valleySide=edge(villageWalls[2],0)
// The four parasols, the gate and the walk over Los Trancos are on
// a third axis, slightly skew to both of the surrounding arcades.
const court=[59.339,92.48,.413],local=new Frame(null,...court)
export const patio=(b,y=0)=>village(b,y).sub(...court)
export const patioPoint=(x,z)=>{
 const [u,,v]=local.p(x,0,z)
 return [u,v]
}
export const curbCuts=[[6.406,-1],[17.322,1]]
const cutBegins=[]
function rampLip(i){
 const [z,s]=curbCuts[i],landing=z+1.526*s
 const points=[patioPoint(-1.026,z),patioPoint(-1.026,landing),
               patioPoint(1.026,landing),patioPoint(1.026,z)]
 cutBegins.push(...points.slice(0,3))
 return points.flat()
}
export const southLandings=[
 [165.91,81.87,169.137,85.057],[181.753,85.64,182.968,85.64],[251.753,97.4,255.383,97.4]
]
export const rampEdge=({x,z})=>cutBegins.some(([u,v])=>x===u&&z===v)||southLandings.some(([u,v])=>x===u&&z===v)
export const villageAprons=[
 [0,-.15,95.83,-1.02,96.141,1.429,103.835,1.418,105.851,.112,106.117,-2.225,106.184,-8.952,106.9,-9.802,106.9,-26,82,-26,82,-25.1,61.27,-25.1,57.75,-29.62,36.14,-29.62,36.14,-25.59,22,-25.59,19.1,-27.49,-9.21,-27.49,-10.19,-25.8,-10.29,-22.37,-16.96,-21.744,-8.468,-1.751,-6.908,1.594,-6.089,3.151,-5.087,4.773,-1.423,3.179,-.986,1.861],
 [28.92,21.81,29.2,25.26,40.041,49.53,39.071,51.832,43.317,61.723,46.197,68.992,49.377,70.201,55.913,84.78,55.072,87.284,52.218,90.183,52.02,93.529,...patioPoint(-5.427,4.948),...patioPoint(-3.173,6.061),...rampLip(0),...patioPoint(3.164,5.966),...patioPoint(4.88,5.107),62.923,98.441,65.946,96.44,66.42,89.161,68.85,87.71,129.402,87.608,130.6,86.43,134.04,83.39,134.04,17.22,131.59,14.21,123.87,14.21,120.67,13.12,52.36,14.13,36.71,21.81],
 [116.53,-2.47,220.37,-3.32,222.78,-4.39,222.78,-35.68,185.04,-35.68,185.04,-27.29,116.53,-27.29],
 [165.91,13.56,165.91,81.87,169.137,85.057,170.782,89.738,181.753,89.738,181.753,85.64,182.968,85.64,229.69,85.64,232.77,82.69,232.77,64.33,226.13,62.02,226.13,59.05,230.88,57.57,230.88,40.81,225.85,39.02,225.85,14.22,223.88,11.54,168.79,11.54],
 [227.97,-35.7,227.97,-3.07,239.77,-3.07,241.21,-4.29,241.21,-15.41,241.51,-15.41,253.96,4.95,255.94,6.05,277.28,-6.57,257.93,-35.7],
 [39.778,108.377,...patioPoint(-2.896,18.218),...rampLip(1),56.748,110.192,59.91,115.874,59.776,118.94,55.84,119.211,47.593,119.475,42.341,116.96,39.771,113.41],
 [251.24,64.45,251.24,95.67,251.753,96.154,251.753,97.4,255.383,97.4,255.383,96.03,268.44,96.03,268.44,95.27,298.1,95.27,298.1,76.16,302.79,76.16,302.79,63.06,253.67,63.06]
]
// Leave the wooded strip between the back drive and the cycle path
// outside the asphalt. The old triangular end swallowed the canopy.
export const lotOutline=[-8.95,-26.6,18.15,-29.86,17.71,-62.38,235.48,-66.32,240.116,-64.708,258.755,-35.071,277.472,-10.888,297.875,20.573,294.693,22.683,312.604,50.41,318.262,50.255,353.752,103.85,352.414,105.775,347.303,109.068,346.599,120.72,343.642,121.165,342.51,118.557,330.189,118.998,260.65,122.83,169.68,117.17,46.15,119.57,45.314,115.681,27.815,77.117,1.405,19.318,-1.781,20.537,-8.01,6.179,-5.366,4.633,-8.497,-1.943,-18.06,-22.861]
export const inVillage=(x,z)=>x<-142&&x>-519&&z>472&&z<871&&inside(...villageLocal(x,z),lotOutline)
// Gradient at the loading docks is simplified. All walking surfaces share
// their boundaries with terrain and passability queries.
export const lotGrade=.162,arcadeGrade=.278
export const redwoodWell=[63.278,82.714]
export const walkPanels=[
 [17,-1.24,21,-1.25,21,14.6,17,14.6],
 [104.2,-.9,108.1,-.9,108.1,13.19,104.2,13.19],
 [119.02,-3.57,122.68,-3.57,122.68,13.7,119.02,13.7],
 [167.49,-3.94,171.11,-3.94,171.11,11.92,167.49,11.92],
 [138.2,81.49,162.11,81.49,162.11,84.63,138.2,84.63]
]
// The survey contains a few poles, pergolas and roof returns interpreted
// as private trees. Retain street trees. Fill known palms and olives from
// the plaza and lot islands where sources disagree.
const landscape=[
 [-4.77,2.36,7,13.96,3.59,.69],[3.67,18.47,7,13.09,3.82,.77],[19.61,15.97,3,10.92,6.31,.49],
 [33.89,18.65,3,9.12,4.56,.47],[21.69,23.17,10,6.2,2.84,.29],
 [39.91,62.58,3,7.9,3.7,.47],[48.1,88.74,5,9.2,4.34,.44],
 // Two overlapping crowns behind the lantern. The long drooping
 // leaflets are visible in the reverse view from the shop terrace.
 [48.819,113.479,7,10.683,3.66,.796,'Phoenix'],[54.476,115.403,7,10.498,3.639,.768,'Phoenix'],
 [39.287,51.052,7,8.79,2.38,.351],[44.797,62.994,7,8.68,2.68,.431],[46.516,68.257,7,10.54,2.29,.401],[75.13,99.6,10,8.3,3.6,.31],
 [88.28,99.8,10,8.9,3.32,.34],[105.23,99.27,10,8.79,3.97,.35],
 [132.51,102.6,3,9,4,.41],[132.89,88.54,3,9.89,5.85,.54],[132.96,69.46,3,7.27,3.66,.35],
 [135.97,43.18,3,7.62,3.83,.48],[130.33,50.17,3,10.7,5.35,.53],[123.21,49.13,3,8.95,4.16,.44],
 [148.24,15.73,3,9.28,4.5,.46],[155,23.78,3,11.37,6.29,.61],
 [149.15,47.9,10,9.63,3.99,.32],[151.89,65.17,10,8.53,3.42,.32],
 [147.461,114.391,7,11.57,3.46,.687,'Phoenix'],[176.612,107.368,7,9.72,3.94,.754,'Phoenix'],
 [174.14,90.91,3,10.39,6.26,.7],[185.618,97.366,5,7.517,2.13,.29],
 [191.107,101.933,2,12.89,5.977,.46],[212.24,100.41,10,9.3,4.1,.33],
 [237.746,96.42,5,8.69,3.45,.38],[236.768,103.068,5,8.77,3.18,.329],
 [249.14,58.44,3,10.9,4.61,.38],[248.92,76.39,3,8.89,3.96,.319],
 [250.683,98.742,7,11.84,3.04,.61,'Phoenix'],[256.882,98.682,7,11.79,3.168,.627,'Phoenix'],
 [255.6,24.28,10,9.37,3.28,.37],[259.42,52.17,10,8.1,3.37,.3],
 [269.47,38.87,10,8.72,4,.39],[282.83,60.15,10,8.84,3.79,.31],
 [289.42,6.74,2,9.63,4.4,.45],[284.71,43.55,3,9.11,4.21,.34],
 [66.95,1.21,10,8.2,3.5,.27],[99.716,.611,3,9.673,5.716,.61],[144.52,.27,10,8.61,3.35,.27],
 [183.34,.48,10,9.9,4.41,.29],[201.09,.39,10,9.78,4.45,.42],[222.142,-.737,7,10.587,3.124,.533],[228.788,-.713,7,10.215,3.215,.509],
 [151.819,110.392,7,11.35,3.47,.703,'Phoenix'],[183.054,113.006,7,10.082,3.854,.774,'Phoenix'],
 // Opposite ends of the open lattice between the taqueria and bakery.
 [45.429,18.409,7,8.42,2.30,.463],[39.9,20.908,7,8.187,2.267,.439]
]
const prepared=new WeakSet()
export function prepareVillage(d){
 if(prepared.has(d))return
 prepared.add(d)
 d.s.push([10,villagePolygon(lotOutline)],...villageAprons.map(p=>[11,villagePolygon(p)]))
 for(let rec of d.r)if(['El Palo Alto Ave','Coastal Oak Avenue','Valley Way','Los Trancos Lane','Hummingbird Way'].includes(rec[0]))rec[4]=4
 let retained=d.t.filter(([x,z,k,h,w,r,src])=>{
  if(src===1||x>=-147||x<=-516||z<=478||z>=853)return true
  let [a,b]=villageLocal(x,z)
  return b<-30||!inside(a,b,lotOutline)||a>=307||a>=282&&b>98
 })
 let r=rng(3751)
 for(let [x,z,type,h,w,dia,genus] of landscape){
  let [a,b]=villagePos(x,z)
  if(retained.some(([u,v])=>Math.abs(a-u)<3.2&&hypot(a-u,b-v)<3.2))continue
  const t=[a,b,type===10?1:type,h,w,dia,0,0,[type,Math.round(r.b(-31,31)),Math.round(r.b(-33,27)),0,0,0,0]]
  if(genus)t.push(genus)
  retained.push(t)
 }
 // The opening in the tiles above #65 was treated as roof by the
 // footprint filter. Use the upper cloud, which rises to 15.34 m.
 const [x,z]=villagePos(...redwoodWell)
 retained.push([x,z,4,14.44,5.42,.913,0,0,[4,0,0,0,0,0,0],null,0,{variant:4,angle:-villageAngle}])
 d.t=retained
}
