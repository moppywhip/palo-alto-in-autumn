// Whole Foods, 774 Emerson. Dimensions and signage notes in references/wholeFoods.md.
// World coordinates here keep the physical obstacles, animated doors and
// hand-placed store fixtures on the same line as the city sidewalk.
import {fixtures} from './wholeFoodsLayout.js'
import {Frame} from './mesh.js'
import {wholePaving,wholeStreetWalls} from './wholeFoodsStreet.js'
import {wholeLotWalls} from './wholeFoodsLot.js'
export const wholeLevel=.162
export const wholeFrame=b=>new Frame(b,0,0,0,wholeLevel)
export const wholeGrid=[-43,350,328,552,115,523]
export const storeEdge={west:-41.075,east:-9.147,north:352.86,south:413.61}
export const homerEntrance=-28.583,emersonEntrance=387.956
// Positions along the two outward-facing frames. U increases towards
// Emerson at the front and towards Forest down the long return.
export const wholeFaces=[
 {emerson:false,anchor:[0,413.61,0],door:homerEntrance,
  piers:[-40.88,-36.994,-31.432,-25.734,-20.128,-14.555,-9.236],
  bays:['solid','film','entry','shop','shop','racks'],words:[1,3]},
 {emerson:true,anchor:[-9.147,0,-Math.PI*.5],door:-emersonEntrance,
  piers:[-413.528,-407.721,-402.126,-396.602,-391.397,-384.515,-377.447,-371.379,-365.182,-359.238,-353.032],
  bays:['address','shop','shop','shop','entry','service','sill','sill','sill','sill'],words:[0,3,5,8]}
]
export const wholeRacks=[
 // Alley, front window, and the end of the Emerson canopy.
 [-17.313,414.197,0,10],[-23.151,414.173,0,7],
 [-8.578,394.011,-Math.PI*.5,8],[-8.511,376.731,-Math.PI*.5,5]
]
export const wholeBins=[[-30.227,414.078,0],[-8.702,409.214,-Math.PI*.5]]
export const wholeLoops=[
 [-11.269,414.239,0,0],[-12.302,414.239,0,0xa29967],[-13.322,414.239,0,0],
 [-8.47,412.567,-Math.PI*.5,0],[-8.47,411.743,-Math.PI*.5,0],[-8.47,410.919,-Math.PI*.5,0]
]
function perimeter(g){
 const {west,east,north,south}=storeEdge
 const q=wholeFrame(null)
 g.rect(q,west+.126,(north+south)*.5,.282,south-north)
 g.rect(q,(west+east)*.5,north+.123,east-west,.277)
 for(let {emerson,anchor,door,piers}of wholeFaces){
  const f=q.sub(...anchor)
  const start=emerson?-south:west,end=emerson?-north:east
  for(let [a,b]of [[start,door-1.047],[door+1.047,end]])g.rect(f,(a+b)*.5,-.048,b-a,.231,.035)
  for(let x of piers)g.rect(f,x,.019,.919,.474,.042)
 }
 for(let [x,z,a,n]of wholeRacks)g.rect(q.sub(x,z,a),0,0,.92+(n-1)*.257,.584,.047)
 for(let [x,z,a]of wholeBins)g.rect(q.sub(x,z,a),0,0,1.391,.526,.052)
 for(let [x,z,a,c]of wholeLoops)g.rect(q.sub(x,z,a),0,c?.08:0,c?1.721:.762,c?.456:.106,.045)
}
export function inWhole(x,z){
 const {west,east,north,south}=storeEdge
 return x>west&&x<east&&z>north&&z<south
}
export function wholeWalls(g){
 wholeStreetWalls(g)
 wholeLotWalls(g)
 perimeter(g)
 const f=wholeFrame(null)
 for(let o of fixtures){
  const q=f.sub(o.x,o.z,o.a)
  g.rect(q,0,0,o.w,o.d,.041)
  if(o.kind==='case')g.rect(q,0,-1.72,o.w,.641,.032)
  if(o.kind==='counter')g.rect(q,0,-1.633,o.w,.418,.038)
 }
}
export function prepareWhole(data){wholePaving(data)}
