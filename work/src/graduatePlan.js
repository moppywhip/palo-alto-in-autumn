// Hotel President, 488 University. Local coordinates for this plan use
// the city's grid, with x increasing toward Cowper. The wall-to-wall
// dimensions are 122' 11" and 62' 6", inside a 130' by 72' 6" parcel.
import {pi} from './palette.js'
import {Frame} from './mesh.js'
import {shaftWalls,lowerY} from './graduateLift.js'
import {barberWalls} from './presidentRetailPlan.js'
import {swing} from './doors.js'

export const west=463.407,east=500.872,front=11.527,back=30.577
export const center=(west+east)/2,base=lowerY
export const deskZ=20.041,study=477.752,studyZ=15.432,cafeBar=485.593
export const jamb=13.569,doorWidth=1.947,sideZ=22.618,sideX=500.623,sideW=1.146
export const arrival=b=>new Frame(b,center,jamb,pi,base)
export const valetEntry=b=>new Frame(b,sideX,sideZ,-pi/2,base)
export const entryDesk=b=>new Frame(b,478.178,8.941,pi,.151)
export const lobby=(b,x=0,z=0,a=0)=>new Frame(b,x,z,a,base)
export const glazedBays=[[.929,5.306],[6.447,11.573],[12.326,16.618],
 [16.949,20.516],[20.875,25.303],[26.071,31.202],[32.11,36.464]]
export const frontLights=[5.877,11.971,16.832,20.708,25.675,31.656]
export const sideLights=[13.756,16.798,19.836]
export const sidePosts=[494.903,488.908]
export const pairedLights=[472.135,474.339]
export const waitingLamps=[13.682,15.438,17.177]
export const libraryTable=b=>lobby(b,study,studyZ,-pi/2)
export const register=b=>lobby(b,472.793,deskZ,pi)
export const lounge=b=>lobby(b,469.866,15.294,-pi/2)
export const coffee=b=>lobby(b,480.133,23.878)
export const backbar=b=>lobby(b,cafeBar,27.123,pi/2)
export const windows=[477.529,480.982,486.542]
export const rearLights=[25.216,26.477,27.819,29.128]
export const cafeChandeliers=[477.574,480.732,483.623]
export const lobbyColumns=[[475.254,18.339],[480.211,18.339]]
export const hallLamps=[489.173,492.907,496.349,499.564]
export const lobbyPlants=[
 [474.927,17.786,2.612],[474.828,12.359,2.587],
 [480.097,12.451,3.175],[470.619,12.541,1.923],
 [470.571,18.379,1.494],[479.811,18.722,1.689],
 [483.44,14.408,1.729],[476.059,26.437,1.811],
 [481.397,29.81,1.136],[476.521,24.545,2.036]
]
export function surveyPresident(data){
 const r=data.b.find(t=>t[0]===1018)
 if(!r)return
 r[2]=26.218
 r[4]=[east,front,west,front,west,back,east,back]
}

export const graduate={x:482.138,z:front,y:base,a:pi,ceiling:5.331,half:18.735,depth:19.058,
 name:'Graduate Palo Alto',grid:[469.011,9.486,269,172,105,2],
 contains:(x,z)=>{
  if(x<=469.639||x>sideX||z<front+.146||z>back-.129)return false
  if(z<jamb)return x<480.137
  return x<484.093||z>21.534&&z<23.661||x<488.194&&z>=23.648
 },lights:[]}

export const smallTables=[
 [471.26,15.511,.824,.469,'coffee'],[472.022,15.174,.516,.413,'timber'],
 [472.018,16.025,.451,.478,'timber'],[471.693,18.073,.482,.538,'side'],
 [473.098,18.151,.821,.462,'ivory'],[473.881,15.446,.779,.517,'coffee'],
 [473.324,12.711,.461,.659,'marble'],[479.484,12.831,.456,.576,'marble'],
 [477.522,29.613,.617,.718,'bistro'],[480.902,29.605,.697,.781,'bistro'],
 [480.169,25.206,.925,.467,'chest'],[483.42,26.495,.643,.754,'dining'],
 [483.385,27.891,.613,.749,'dining'],[482.758,29.614,.623,.736,'bistro']
]
export const sofas=[
 [470.461,17.054,-1.57,1.785,0x773e27],[473.659,13.69,0,2.017,0xc4a58a],
 [480.189,26.028,pi,1.841,0xe4cfa4]
]
export function seatGraduate(b,seat){
 const place=(x,z,a,k,type,c=0x6b3629)=>seat(lobby(b,x,z,a),k,type,c)
 for(let i=0;i<6;i++){
  const z=13.643+.715*i
  place(study-.817,z,-pi/2,[0,24,0,30,0,0][i],'refectory')
  place(study+.817,z,pi/2,[0,0,21,0,0,27][i],'refectory')
 }
 for(let [i,s]of [-1,1].entries())place(study,studyZ+s*2.607,i?pi:0,0,'end')
 const wing='wing',club='club',salon='slipper'
 place(470.97,13.222,-.559,0,club,0xb87550)
 place(472.435,13.306,.037,0,club,0x866143)
 place(472.617,16.878,2.774,32,club,0x828f40)
 place(474.153,16.393,3.091,0,club,0x798038)
 place(474.619,15.275,1.411,26,club,0xac5529)
 place(472.341,18.134,-1.88,0,salon,0x91324a)
 place(473.896,18.12,1.387,23,salon,0xbb8541)
 place(479.584,16.572,1.519,0,club,0x566531)
 for(let [i,c]of [23,0,0,31,0,0].entries())place(cafeBar-.742,25.279+i*.739,-pi/2,c,'fringe',0xcfb48c)
 place(476.846,29.542,-1.149,0,salon,0xad4c41)
 place(478.18,29.482,1.098,28,salon,0xab503d)
 place(480.195,29.566,-1.437,22,'bent')
 place(481.536,29.301,1.914,0,'bent')
 place(483.241,29.219,.658,0,'bent')
 place(482.014,29.258,-.913,0,'bent')
 place(479.034,24.802,-.736,0,wing)
 place(481.352,24.791,.692,24,wing)
 place(483.672,25.893,-.106,32,'slat')
 place(483.558,28.479,3.094,0,'slat')
 place(483.025,26.749,-1.907,0,'slat')
 place(482.862,27.893,-1.61,25,'slat')
}
export function graduateGuests(at){
 seatGraduate(null,(q,k,type)=>{if(k)at(type==='fringe'?q.sub(0,0,0,.271):q,0,0,pi/2,type==='fringe'?5:0,k,1)})
 for(let [x,z,a,k,mode=2]of [
  [473.338,20.88,-1.355,28],[470.859,19.215,1.476,20],
  [483.381,17.973,1.849,25],[483.198,18.738,-1.341,30],
  [486.421,26.191,2.996,29],[478.141,26.737,-1.912,21,3],
  [489.167,23.212,.233,26],[490.301,23.118,3.096,31]
 ])at(lobby(null,x,z),0,0,a,mode,k,1)
}
export function hotelWalls(g){
 const f=lobby(null)
 const rect=(x,z,X,Z,r=.018)=>g.rect(f,(x+X)*.5,(z+Z)*.5,X-x,Z-z,r)
 // The old row ended 44 cm short of the western party wall.
 rect(462.951,front,469.852,back)
 rect(483.959,front,484.238,20.138)
 rect(488.53,front,east,20.138)
 barberWalls(g)
 rect(488.409,20.075,east,21.688)
 rect(488.029,23.548,east,back)
 rect(469.717,front,480.461,11.892)
 rect(480.051,front,480.497,jamb+.37)
 rect(483.783,front,484.166,jamb+.368)
 rect(480.287,jamb-.086,center-doorWidth*.5,jamb+.119)
 rect(center+doorWidth*.5,jamb-.083,484.065,jamb+.116)
 swing(arrival(null),0,g,doorWidth,2.298,0,0)
 for(let s of [-1,1]){
  const a=sideZ+s*sideW/2
  g.rect(f,sideX,a+s*.354,.483,.731,.018)
 }
 swing(valetEntry(null),0,g,sideW,2.238,0,0,-1)
 // Core, mezzanine stair and the hotel service wing.
 rect(483.881,19.963,488.656,21.677)
 rect(469.596,21.512,473.35,back)
 rect(473.31,23.617,475.413,back)
 shaftWalls(rect)
 rect(475.362,30.312,488.236,back)
 rect(477.946,21.524,480.246,23.833)
 rect(475.319,23.702,481.886,23.889)
 rect(483.67,23.676,488.179,23.886)
 rect(475.417,23.513,479.126,24.016)
 rect(483.993,23.644,488.209,23.991)
 // Lobby seating against the west salon wall and check-in.
 rect(470.245,19.692,475.123,21.513)
 rect(469.603,14.382,470.239,16.303)
 rect(469.598,12.144,469.969,19.754)
 rect(469.784,11.825,472.377,13.642)
 rect(476.966,11.868,478.629,18.372)
 rect(476.374,13.163,479.007,17.851)
 rect(478.417,11.764,480.361,13.128)
 for(let [x,z]of lobbyColumns)rect(x-.243,z-.276,x+.242,z+.267)
 rect(470.016,13.209,474.789,17.667)
 rect(470.437,17.51,472.238,18.564)
 rect(471.984,12.374,474.897,13.413)
 rect(479.013,16.14,479.959,17.014)
 // Bar, raised ledge, tables and seating groups.
 rect(485.173,24.33,488.196,29.863)
 rect(484.517,24.827,485.342,29.308)
 rect(483.853,24.139,487.143,24.615)
 rect(478.703,23.721,481.689,26.463)
 rect(476.031,29.423,478.551,30.533)
 rect(482.613,26.124,484.029,28.527)
 rect(482.029,28.854,483.608,30.438)
 rect(483.712,29.088,488.048,30.411)
 rect(475.244,25.797,476.067,27.312)
 for(let [x,z,w]of smallTables)g.post(f,x,z,w*.503)
 for(let [x,z,a,w]of sofas)g.rect(lobby(null,x,z,a),0,-.034,w+.041,.823,.031)
 seatGraduate(null,(q,k,type)=>{
  const w=type==='wing'?.916:type==='slipper'?.643:type==='club'?.714:.535
  g.rect(q,0,-.034,w,type==='wing'?.854:w+.042,.016)
 })
 for(let [x,z]of lobbyPlants)g.post(f,x,z,.329)
 graduateGuests((q,x,z,a,p)=>{if(p&&p!==5)g.rect(q,x,z,.464,.397,.016)})
 g.rect(entryDesk(null),0,0,.826,.632,.028)
 g.disc(488.97,11.264,.114)
 rect(500.862,24.416,501.129,24.952)
 for(let x of [469.334,490.502,495.483])g.disc(x,30.753,.084)
}
const light=(x,y,z,r,p,c=0xffcf8f)=>graduate.lights.push([x,base+y,z,r,p,c])
for(let z of waitingLamps)light(study,1.491,z,1.876,.317,0xffb15c)
for(let z of [12.957,17.347])light(472.002,2.975,z,3.821,.439,0xffbc78)
for(let x of pairedLights)light(x,1.841,deskZ-.127,2.588,.511)
for(let [x,z]of [[474.645,15.733],[477.375,15.245],[481.241,16.053],[472.797,19.179]])light(x,3.506,z,4.833,.453,0xffe0b7)
light(470.746,2.862,15.309,3.577,.619,0xffefdb)
light(474.312,2.087,22.621,1.829,.518,0xffd59b)
light(470.891,.921,15.331,1.998,.382,0xff822e)
for(let z of hallLamps)light(z,2.259,22.634,2.926,.411)
for(let [x,z]of [[482.123,13.701],[482.183,18.296],[482.235,22.375],[487.158,22.671],[476.925,22.611]])light(x,2.445,z,3.194,.432)
for(let x of cafeChandeliers)light(x,2.688,27.195,3.983,.74,0xffd49e)
for(let z of rearLights)light(485.334,1.905,z,2.434,.471,0xffc576)
light(487.333,2.485,27.113,2.741,.842,0xffddbb)
light(480.172,.959,24.732,2.019,.355,0xff9642)
for(let x of [478.836,481.543])light(x,2.647,24.441,2.513,.432)
for(let x of [477.578,480.87])light(x,2.538,29.315,2.904,.364,0xffe3ba)
