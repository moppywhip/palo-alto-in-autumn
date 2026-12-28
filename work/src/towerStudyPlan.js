// Paly Tower Building. The restored learning center occupies the tall
// gable beside the tower. The interior is an impression of that room and
// the coffered hall, restricted to the main public spaces in the game.
import {campus,mainDoor,doorsill,schoolPoint,onCampus,towerPos} from './schoolFrame.js'
import {swing,swingPair} from './doors.js'
import {pi} from './palette.js'

export const studyX=-13.946,studyHalf=5.008,windowEnd=19.232
export const hallFront=-3.682,hallBack=-7.224,hallLeft=-20.227,hallRight=10.382
export const backDoor=2.014
export const studyStart=-3.461,studyEnd=windowEnd-.268
export const bays=5,span=(studyEnd-studyStart)/bays
export const studyAxis=(b)=>campus(b,doorsill).sub(studyX,0)
export const frontGate=b=>campus(b,doorsill).sub(mainDoor,.391)
export const quadGate=b=>campus(b,doorsill).sub(backDoor,-13.047,pi)
export const libraryGate=b=>studyAxis(b).sub(0,hallFront+.088,pi)
const [u,v]=schoolPoint(mainDoor,2.512)
export const towerArrival={x:u,z:v,a:towerPos[2]-pi/2}
export const entryWidth=2.296,exitWidth=1.228,libraryWidth=1.961
export const centerName='Paly Tower Building'
export const studyGrid=[-464.5,929.5,304,336,Math.round((u+464.5)*8),Math.round((v-929.5)*8)]
export function withinTower(x,z){
 const [a,b]=onCampus(x,z)
 return (a>hallLeft&&a<hallRight&&b>hallBack&&b<hallFront)
  ||(Math.abs(a-mainDoor)<1.588&&b>hallFront-.01&&b<.411)
  ||(Math.abs(a-backDoor)<.851&&b<hallBack+.01&&b> -13.074)
  ||(Math.abs(a-studyX)<studyHalf-.12&&b>hallFront-.01&&b<studyEnd+.072)
}
// The tables and fittings share one set of transforms between collision,
// furniture and the cast. Positive local z points towards the end window.
export const aisleR=studyHalf-.268
export const cases=[]
for(let d of [-1,1])for(let i=1;i<=4;i++){
 if(d===1&&i===1)continue
 const z=studyStart+i*span
 cases.push([d,z,1.943])
}
export const desks=[
 // x, z, rotation, width, depth, high
 [0,3.805,-.013,2.335,1.196,false],
 [-1.824,7.696,.024,1.911,.971,false],
 [.655,10.671,pi/2,2.346,1.128,true],
 [-1.406,14.163,-.028,2.114,1.078,false]
]
export const deskChairs=[
 // index, side, offset, pull, model, clothing
 [0,1,-.741,.224,48,0x2c536c],[0,1,.58,.329],[0,-1,-.684,.302],[0,-1,.563,.21,20,0x836f50],
 [1,-1,.453,.24,50,0x293f48],[1,-1,-.484,.264],[1,1,.435,.297,33,0x7d3d27],
 [2,1,-.617,.22],[2,1,.6,.251,49,0x27536c],[2,-1,-.608,.189,28,0x155349],[2,-1,.643,.277],
 [3,1,-.547,.286,51,0x594e62],[3,-1,.534,.279],[3,1,.545,.279]
]
export const lounges=[
 [-3.431,5.419,-.886,26,0x544765],[-3.323,9.567,-2.136],
 [3.43,5.675,.786],[3.428,8.305,2.219,35,0x285149],
 [-3.482,15.11,-.869,25,0x677d55],[-3.299,17.546,-2.115],
 [3.442,14.726,.837],[3.406,17.396,2.121,48,0x814232]
]
export const sideTables=[[-3.953,7.488],[3.857,7.012],[-3.853,16.366],[3.887,16.107]]
export const ottomans=[[-2.064,16.331,.357],[2.122,16.455,.366]]
export const lamps=[[-4.199,7.985],[4.175,6.531],[-4.101,15.877],[4.132,16.529]]
export const fixtureZ=[1.165,5.655,10.179,14.644]
export const wallLights=[]
for(let i=0;i<5;i++)for(let d of [-1,1])if(d<0||i!==1)wallLights.push([d,studyStart+(i+.057)*span])
export const ceilingLamps=[-18.52,-15.492,-12.457,-9.43,-6.403,-3.376,-.349,2.678,5.705,8.732]
export const centerY=(hallFront+hallBack)/2
export function studyFurniture(b,add){
 const f=studyAxis(b)
 for(let [d,z,w]of cases)add('case',f.sub(d*(aisleR-.235),z,d*pi/2),w,.447)
 add('counter',f.sub(0,-.938),5.352,.639)
 for(let d of [-1,1])add('return',f.sub(d*2.411,.251,d*pi/2),1.743,.548)
 for(let [i,[x,z,a,w,t,high]]of desks.entries())add('table',f.sub(x,z,a),w,t,high,i)
 for(let [i,[j,d,o,p,k,c]]of deskChairs.entries()){
  const [x,z,a,,,high]=desks[j]
  add('chair',f.sub(x,z,a).sub(o,d*(desks[j][4]*.5+p),d>0?pi:0,high?.265:0),.482,.533,high,i,k,c)
 }
 for(let [i,[x,z,a,k,c]]of lounges.entries())add('lounge',f.sub(x,z,a),.864,.878,false,i,k,c)
 for(let [x,z]of sideTables)add('side',f.sub(x,z),.515,.456)
 for(let [x,z,r]of ottomans)add('stool',f.sub(x,z),r*2,r*2)
 for(let [x,z]of lamps)add('lamp',f.sub(x,z),.322,.322)
}
export function studyGuests(visitor){
 studyFurniture(null,(kind,q,w,d,high,i,k,c)=>{
  if(k)visitor(q.sub(0,-.023,pi/2),high?10:3,k,c,.991+.014*Math.cos(i*2.8))
 })
 const h=campus(null,doorsill)
 for(let [x,z,a,k,c]of [[6.102,-4.305,-2.48,28,0x6b4565],[5.397,-4.913,.614,32,0x234a54],[-5.742,-6.277,1.653,23,0x4a503d],[-5.784,-4.788,-1.363,25,0x804626]]){
  visitor(h.sub(x,z,a),1,k,c,.985)
 }
}
export function indoorWalls(g){
 const f=campus(null),frontL=mainDoor-1.588,frontR=mainDoor+1.588
 const left=studyX-studyHalf,right=studyX+studyHalf
 const block=(x,z,X,Z)=>g.rect(f,(x+X)/2,(z+Z)/2,X-x,Z-z,.037)
 block(-32.81,-12.99,hallLeft,-.64)
 block(hallRight,-12.99,32.95,-.64)
 block(hallLeft,-12.99,backDoor-.851,hallBack)
 block(backDoor+.851,-12.99,hallRight,hallBack)
 block(hallLeft,hallFront,left+.265,-.64)
 block(right-.265,hallFront,frontL,-.64)
 block(frontR,hallFront,hallRight,-.64)
 block(2.095,-.65,frontL,.39)
 block(frontR,-.65,6.253,.39)
 for(let d of [-1,1]){
  block(mainDoor+d*1.337-.19,.083,mainDoor+d*1.337+.19,.39)
  block(studyX+d*(studyHalf-.132)-.135,hallFront,studyX+d*(studyHalf-.132)+.135,windowEnd)
 }
 block(left,studyEnd,right,windowEnd)
 block(left,hallFront,studyX-libraryWidth*.5,studyStart)
 block(studyX+libraryWidth*.5,hallFront,right,studyStart)
 swingPair(frontGate(),0,g,entryWidth,2.868,0)
 swingPair(libraryGate(),0,g,libraryWidth,2.372,0)
 swing(quadGate(),0,g,exitWidth,2.436,0,0,-1)
 studyFurniture(null,(kind,q,w,d)=>g.rect(q,0,0,w,d,.035))
 // The space behind armchairs and between their footrests is too
 // narrow for a person. Keep navigation out of isolated half-steps.
 const c=studyAxis(null)
 for(let [x,z,w,d]of [[-3.71,16.086,1.967,3.273],[3.63,16.133,1.955,3.152],[4.096,7.833,.957,1.882],[-.217,10.675,.209,.432]])g.rect(c,x,z,w,d,.04)
 studyGuests((q,act)=>{if(act===1)g.disc(q.x,q.z,.177)})
}
function volume(name,x,z,half,depth,ceiling){
 const p=campus(null).sub(x,z)
 return {name,x:p.x,z:p.z,a:p.a,y:doorsill,half,depth,ceiling,lights:[]}
}
const library=volume('Tower Learning Center',studyX,studyEnd+.18,aisleR+.13,studyEnd-studyStart+.37,11.649)
const hall=volume('Tower hall',(hallRight+hallLeft)*.5,hallFront+.12,(hallRight-hallLeft)*.5,hallFront-hallBack+.26,4.38)
const vestibule=volume('Tower entrance',mainDoor,.394,1.62,.394-hallFront,4.31)
const terrace=volume('Quad vestibule',backDoor,hallBack,.874,hallBack+13.051,4.31)
export const towerZones=[library,hall,vestibule,terrace]
const center=studyAxis(null),base=campus(null,doorsill)
for(let z of fixtureZ)library.lights.push([...center.p(0,4.217,z+span*.496),6.182,2.442,0xffe4c1])
for(let [d,z]of wallLights)library.lights.push([...center.p(d*4.38,2.686,z),2.845,.41,0xffdcaa])
// Skylight scattered by the white plaster in the deep reveals.
for(let d of [-1,1])for(let i=2;i<5;i++)library.lights.push([...center.p(d*4.426,2.836,studyStart+(i+.5)*span),4.766,.566,0xdcecff])
library.lights.push([...center.p(0,3.44,studyEnd-.42),5.984,.954,0xfff8de])
for(let [x,z]of lamps)library.lights.push([...center.p(x,1.361,z),2.47,.343,0xffd289])
for(let x of ceilingLamps)hall.lights.push([...base.p(x,2.923,centerY),3.271,.571,0xffeed7])
for(let [zone,x,z] of [[vestibule,mainDoor,-1.704],[terrace,backDoor,-8.63],[terrace,backDoor,-11.384]]){
 zone.lights.push([...base.p(x,2.976,z),3.397,.683,0xffead9])
}
