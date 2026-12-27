// Store 207. The outer shell and roof steps are in Village coordinates.
// Interior fixtures and visitors refer to this plan. Approximate stock
// layout, with a generous accessible aisle around each island.
import {pi} from './palette.js'
import {inside,edge} from './mesh.js'
import {village,villageLocal,villageWalls,arcadeGrade,villagePolygon} from './villagePlan.js'
export const marketShape=villageWalls[6],shopLevel=arcadeGrade+.018
export const storeView=(b)=>village(b,shopLevel)
export const shopDoors=[76.31,80.715]
export const frontEdge=marketShape[0]
export function inMarket(x,z){return inside(...villageLocal(x,z),marketShape)}
// Center x,z, length along local aisle, width, rotation, family.
export const goodsPlan=[]
function bay(kind,x,z,w,d,a=0,variant=0){
 goodsPlan.push({kind,x,z,w,d,a,variant})
}
// Checkouts face the doors. Belts are offset to create a bagging well.
for(let i=0;i<6;i++)bay('till',260.87,67.17+i*2.212,3.26,.939,0,i)
bay('desk',257.345,69.28,5.172,1.019,pi/2)
bay('posies',256.894,84.748,2.31,1.231)
bay('posies',260.996,88.323,1.989,1.236,0,1)
bay('tower',260.981,84.31,2.652,1.158,pi/2,0)
bay('tower',261.13,80.971,1.682,1.231,0,1)
bay('board',263.59,88.701,1.96,1.205)
bay('bananas',265.41,84.993,3.05,1.397,pi/2)
bay('fruit',265.41,81.137,2.753,1.39,pi/2,1)
bay('fruit',269.025,83.71,3.146,1.487,pi/2,2)
bay('fruit',269.025,88.761,2.839,1.486,pi/2,3)
bay('fruit',272.628,83.71,3.14,1.511,pi/2,4)
bay('fruit',272.628,88.761,2.824,1.434,pi/2,5)
for(let j=0;j<3;j++){
 bay('dry',265.61+3.433*j,72.019,7.492,1.223,pi/2,j)
 bay('end',265.61+3.433*j,76.116,1.17,.592,0,j)
}
for(let i=0;i<2;i++){
 const x=276.234+i*3.273
 bay('freezer',x,73.173,8.419,1.399,pi/2,i)
 bay('freezer',x,85.629,8.748,1.399,pi/2,i+2)
}
for(let i=0;i<2;i++){
 const x=282.906+i*3.254
 bay('dry',x,73.117,8.236,1.247,pi/2,i+3)
 bay(i?'bottles':'dry',x,85.716,8.789,1.254,pi/2,i+5)
}
// Perimeter chillers. The open side of the fixture is local +z.
for(let [x,z,w,a,n] of [
 [262.92,90.277,6.129,pi,0],[279.689,93.868,22.332,pi,1],
 [290.232,81.144,23.765,pi/2,2],[276.428,66.559,26.671,0,3]
])bay('cold',x,z,w,1.017,a,n)
export const baskets=[[268.093,81.394,1.847,false],[263.287,85.373,1.385,false],[274.106,76.816,1.537,true],[281.616,73.09,-1.679,true],[288.815,82.459,-1.716,true],[271.235,88.836,-1.562,true]]
export const posts=[[264.049,78.033],[264.049,86.993],[274.19,78.033],[284.353,78.033]]
// All store fixtures have matching walking constraints, including the
// narrow nibs either side of the automatic glass doors.
export function marketWalls(g){
 const q=storeView(null)
 for(let j=1;j<marketShape.length/2;j++){
  const e=edge(marketShape,j)
  g.rect(q.sub(e.cx,e.cz,e.a),0,0,e.w,.161,.054)
 }
 let z=marketShape[1]
 for(let c of shopDoors.concat([marketShape[3]+1.038])){
  let b=c-1.038
  g.rect(q,frontEdge,(b+z)*.5,.153,b-z,.052)
  z=c+1.038
 }
 g.poly(villagePolygon([290.979,65.95,290.979,94.46,296.68,94.46,296.68,74.56,300.42,74.56,300.42,65.95]),.052)
 for(let {x,z,w,d,a}of goodsPlan)g.rect(q.sub(x,z,a),0,0,w,d,.055)
 for(let [x,z,a]of baskets)g.rect(q.sub(x,z,a),.05,0,.89,.492,.031)
 for(let [x,z]of posts)g.post(q,x,z,.126)
}

