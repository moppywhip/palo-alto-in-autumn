// Waverley at University. The corner of the building is a covered walk
// outside a chamfered glass wall. All room depths increase away from the
// street. Coordinates shared by the doors, public floor, actors and lamps.
import {Frame} from './mesh.js'
import {pi,cos} from './palette.js'
import {swing} from './doors.js'

const baseY=.162,origin=350.38,front=-11.43
const wP=5.375,edge=9.997
export const corner=b=>new Frame(b,origin,front,0,baseY)
export const phoFrame=b=>corner(b).sub(edge,0)
export const yayoi={name:'YAYOI',x:origin+edge/2,z:front,y:baseY,a:0,half:edge/2,ceiling:4.189,depth:17.442,lights:[]}
export const pho={name:'Phở Bánh Mì',x:origin+edge+wP/2,z:front,y:baseY,a:0,half:wP/2,ceiling:3.302,depth:16.718,lights:[]}
export const mealZones=[yayoi,pho]
export const west=1.05/27.46
export const doorHeight=2.584
export const cutD=4.273,cutX=4.164
const out=cutD*west+.076
export const cutAngle=Math.atan2(cutD-.073,cutX-out)
export const cutLen=Math.hypot(cutD-.073,cutX-out)
export const cornerGlass=f=>f.sub(out,-cutD,cutAngle)
export const woodenWidth=1.257
export const woodenDoor=f=>cornerGlass(f).sub(cutLen-.17-woodenWidth/2,0)
export const phoX=.839,phoW=1.194,phoD=.938
export const phoDoor=f=>f.sub(phoX,-phoD)
export const phoOpen=2.463
export const hostY=f=>f.sub(5.674,-1.666,.567)
export const flyers=f=>f.sub(1.084,-1.573,.352)
export const handout=f=>f.sub(1.613,.515,-.17)
export const umbrellas=[[2.511,.847],[3.473,.853],[4.537,.847]]
export const menuBowl=.769
export const seatGap=.665
export const solo=f=>cornerGlass(f).sub(1.351,-.42)
export const leftTables=[5.431,7.576,9.701,11.876,14.021]
export const tablesY=[4.035,6.342,9.352,11.688]
export const benchY=[1.515,3.605,5.576,7.723,9.691,11.815,13.897]
export const middle=[4.041,5.598]
export const eastX=8.471
export const serving=15.432
export const yFront=woodenDoor(corner(null)).sub(0,2.364)
export const pFront=phoDoor(phoFrame(null)).sub(0,2.272)
const a=woodenDoor(corner(null))
// For the diagonal doorway, continue the interior boundary along the
// glass up to its two street façades. The tiled triangle stays outside.
export const mealRooms=[
 {name:yayoi.name,grid:[yFront.x-2.625,yFront.z-19.875,91,162,21,159],contains:(x,z)=>{
  const d=front-z
  return d>-.014&&d<yayoi.depth&&x>origin+.044+d*west&&x<origin+edge-.055&&
   (x-a.x)*a.v+(a.z-z)*a.u>-.013
 }},
 {name:pho.name,grid:[pFront.x-1.25,pFront.z-18.625,54,152,10,149],contains:(x,z)=>{
  const d=front-z
  return x>origin+edge+.04&&x<origin+edge+wP-.049&&d<pho.depth&&d>(x<origin+edge+1.769?phoD-.016:.028)
 }}
]

// Opening report and local photography. Two communal tables touch at
// each centre bay. The single station is tucked into the corner glass.
// Positive entries eat a meal. Negative entries are parties waiting.
const left=[[0,0],[30,-27],[0,22,0,31],[-31,-25,0,0],[28,26,0,0]]
const center=[
 [-27,0,-34,0,25,0,0,0],
 [0,0,26,28,32,24,0,29],
 [0,30,0,21,-35,0,-32,0],
 [0,-22,0,-31,0,0,34,23]
]
const east=[
 [32,0,22,0],[0,-28,-23,0],[0,0,0,0],[27,24,33,31],
 [0,21,0,25],[0,0,-29,0],[-35,0,-22,0]
]
export function teishokuTables(b,table,seat){
 const f=corner(b),p=solo(f)
 table?.(p,1,'solo',0,0)
 seat?.(p.sub(0,-seatGap),26,'single',0)
 function group(q,n,type,i,party,direction=1){
  table?.(q,n,type,i,direction)
  for(let j=0;j<n;j++)for(let [k,s]of [-1,1].entries()){
   const v=party[2*j+k],x=(j-(n-1)*.5)*.726
   const kind=type==='east'&&s<0?'bench':'single'
   const twist=v||kind==='bench'?0:.081*cos(i+s*j*5)
   const t=q.sub(x,(v?seatGap:.623)*s,(s===1?pi:0)+twist)
   seat?.(t,v,kind,1+i*5+k+j)
  }
 }
 for(let [i,d]of leftTables.entries()){
  const n=i<2?1:2,x=d*west+.424+n*.363
  group(f.sub(x,-d),n,'west',i,left[i],-1)
 }
 for(let [i,d]of tablesY.entries())for(let [j,x]of middle.entries())
  group(f.sub(x,-d),2,'centre',2*i+j,center[i].slice(4*j,4*j+4),j?1:-1)
 for(let [i,d]of benchY.entries())group(f.sub(eastX,-d,pi/2),2,'east',i,east[i],i%2?1:-1)
}

export const phoRight=[1.096,3.314,5.495,7.751,9.883]
export const phoLeft=[3.511,5.748,7.934,10.415]
export const phoService=13.152
export const quick=f=>f.sub(.599,-12.531)
export const phoCanopy=[4.011,.971]
const phoPairs=[
 [25,29,0,31],[0,0,0,0],[34,0,-27,28],[0,24,0,29],[0,-23,-30,0],
 [-33,-31],[0,27],[22,-28],[0,0]
]
export function phoTables(b,table,seat){
 const f=phoFrame(b)
 for(let [i,d]of [...phoRight,...phoLeft].entries()){
  const right=i<phoRight.length,n=right?2:1
  const q=f.sub(right?4.068:.763,-d,right?pi/2:0),group=phoPairs[i]
  table?.(q,n,'pho',i)
  for(let j=0;j<n;j++)for(let [k,s]of [-1,1].entries()){
   const c=group[2*j+k]
   const q2=q.sub((j-(n-1)*.5)*.721,(c?seatGap:.615)*s,s>0?pi:0)
   seat?.(q2,c,right&&s<0?'banquette':'cross',11+i*5+k*2+j)
  }
 }
}

export function mealGuests(at){
 function diner(q,n){
  if(!n)return
  at(q,0,0,pi/2,n>0?1:0,n>0?52+(n-20)%12:-n,n>0?1:.978)
 }
 teishokuTables(null,null,diner)
 phoTables(null,null,diner)
 const f=corner(null),p=phoFrame(null)
 at(hostY(f),-.079,-.555,1.338,2,46,.978)
 at(f,4.187,-15.991,1.201,4,44)
 at(f,6.136,-15.927,2.073,2,45,.971)
 at(p,2.983,-13.759,1.353,4,46,.972)
 at(p,4.565,-14.043,2.478,2,44)
 at(p,3.135,-12.184,-1.613,2,22,.967)
 at(p,3.691,-11.956,-2.119,3,29,.948)
}

export function mealWalls(g){
 const f=corner(null),t=phoFrame(null)
 function rect(q,x,d,w,h,r=.024){g.rect(q,x,-d,w,h,r)}
 // The service walls continue to the alley. The bent façade is three
 // separate solids so the door and the front pavement stay open.
 const wx=d=>origin+west*d
 g.poly([wx(serving),front-serving,360.237,front-serving,360.237,front-.015,
  360.503,front-.015,360.503,front-phoService,365.748,front-phoService,
  365.748,-38.937,351.43,-38.89])
 g.poly([350.38+out,-11.43-cutD,wx(cutD)-.04,front-cutD,
  wx(serving)-.035,front-serving-.067,wx(serving)+.239,front-serving-.068,
  wx(cutD)+.217,front-cutD+.026])
 rect(f,.238,.254,.532,.559)
 rect(f,7.067,.116,5.931,.288)
 rect(f,7.779,.259,.318,.317)
 const e=cornerGlass(f)
 rect(e,(cutLen-woodenWidth-.157)*.5,.015,cutLen-woodenWidth-.116,.245)
 rect(e,cutLen-.064,.023,.246,.205)
 rect(woodenDoor(f),woodenWidth/2,-.555,.153,1.541,.05)
 rect(flyers(f),0,0,1.154,.482,.041)
 rect(hostY(f),0,.177,1.301,1.158)
 rect(f,9.673,7.766,.372,15.112)
 rect(f,1.786,15.354,2.126,.975)
 rect(f,8.388,15.283,2.916,.792)
 teishokuTables(null,(q,n,k,i,side)=>{
  if(k==='solo'){
   rect(q,-.061,0,.869,.855)
   rect(q,-.113,.681,.735,.609,.039)
  }
  else rect(q,0,0,.728*n+.054,1.839,.038)
 })
 // Shallow public window sill, recessed Phở entry, bench and register.
 rect(t,3.491,.102,3.788,.291)
 rect(t,1.779,.518,.427,1.091)
 rect(t,.142,.463,.217,.989)
 swing(phoDoor(t),0,g,phoW,phoOpen,0,0,1)
 rect(handout(t),0,0,.561,.433,.044)
 rect(t,5.211,6.896,.319,13.421)
 rect(t,4.933,5.514,.522,11.135)
 rect(t,2.513,12.946,4.894,.553)
 rect(quick(t),0,0,.835,.784)
 rect(t,2.513,12.447,1.626,.464)
 rect(t,4.808,12.314,.783,.845)
 rect(t,1.474,.879,.287,.298)
 phoTables(null,(q,n,k,i)=>rect(q,0,0,n*.72+.056,1.869,.091))
 for(let [x,z]of umbrellas)rect(t,x,-z,.798,1.002)
 mealGuests((q,x,z,a,pose)=>{
  if(pose>1)g.post(q,x,z,.236)
 })
}

function lamp(f,t,x,d,y,r,k,c){
 const [u,,z]=f.p(x,0,-d)
 t.lights.push([u,y,z,r,k,c])
}
const W=corner(null),P=phoFrame(null)
for(let d of [...leftTables,2.895])lamp(W,yayoi,d>3?1.51:2.185,d,2.88,2.869,.451,0xffd498)
for(let d of [...tablesY,14.157]){
 for(let x of middle)lamp(W,yayoi,x,d,2.918,3.385,.438,0xffdcac)
}
lamp(W,yayoi,5.655,1.807,2.647,2.631,.52,0xffdfa9)
for(let d of benchY)lamp(W,yayoi,8.955,d,2.595,2.862,.63,0xffdcab)
for(let x of [3.083,4.906,6.664])lamp(W,yayoi,x,15.749,2.071,2.028,.352,0xffebcf)
for(let d of phoRight)lamp(P,pho,3.961,d,2.219,2.447,.478,0xffbd7c)
for(let d of phoLeft)lamp(P,pho,.885,d,2.356,2.557,.439,0xffcc7b)
lamp(P,pho,2.614,.777,2.553,2.476,.396,0xffd491)
for(let d of [3.862,7.316,10.665])lamp(P,pho,2.33,d,2.947,2.795,.394,0xffda9b)
for(let x of [1.033,2.616,4.251]){
 lamp(P,pho,x,12.974,2.24,2.481,.488,0xffd590)
 lamp(P,pho,x,15.197,2.262,2.314,.435,0xffeee0)
}
