// @ts-check
// The shallow hip runs behind a square parapet. Its rear utility
// wing is lower and widens by two metres toward the service drive.
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {M,pi,sin,tint} from './palette.js'
import {facet} from './willowApproachCraft.js'
import {mat as ivy} from './climbingIvy.js'
import {downpipe,service,shutter} from './calAshMasonry.js'
import {entry,glazing,room} from './display.js'
import {sign} from './atlas.js'
import {stationName,flag} from './calPostalSigns.js'

export const W=223.993,E=234.237,N=-91.934,S=-58.205
export const width=E-W,door=6.148,setback=.427,wing=236.157,step=-66.152
const module=width/10,silver=0xb9bfbd,plaster=0xb5b5b1,coping=0xd5cfc0,cap=5.762
const tile=0x858d93,iron=0x565d64,sill=.298,head=3.37,threshold=.169
/** @param {Frame} f @param {Detail} l */
function lobby(f,l){
 const q=f.sub(width/2,0)
 room(q,width-module*1.94,3.531,5.03,0xbab19e,0x867d71,0xd4cabe,threshold,.126)
 q.flat(.998,threshold+.005,-1.164,2.007,1.169,0x333c42,M.FABRIC)
 // A bank of PO boxes visible through the left lights. The working
 // area behind this short section of the lobby is out of view.
 for(let i=0;i<3;i++){
  const p=q.sub(-3.176+i*1.753,-4.762)
  p.box(0,1.303,0,1.743,2.312,.449,0x776b57,M.METAL)
  p.box(0,2.495,0,1.744,.104,.507,0x3c444d,M.METAL)
  if(l===2)for(let j=0;j<10;j++){
   const z=j===0?.247:.234
   p.front(0,.474+j*.185,z,1.708,.166,j%4?0xa99e85:0xa69d8c,M.METAL)
   for(let c=0;c<6;c++){
    const x=(c-2.5)*.281
    p.front(x+.134,.475+j*.185,z+.005,.013,.154,0x675e50,M.METAL)
    p.front(x,.508+j*.185,z+.006,.111,.038,0xe5e1d1,M.MATTE)
    p.disk(x,.438+j*.185,z+.008,.019,.018,0x463d37,M.METAL,6)
   }
  }
 }
 const wall=q.sub(2.849,-4.854)
 wall.box(0,1.921,0,2.312,3.415,.178,0x536572,M.MATTE)
 wall.front(0,1.938,.097,1.515,1.206,0xc4aa87,M.FABRIC)
 for(let i=0;i<3;i++)wall.front(-.478+i*.472,1.966,.104,.362,i===1?.751:.557,0xfdf7e8,M.MATTE)
 for(const x of [-3.5,-1.326]){
  q.box(x,.682,-1.14,.171,1.047,.661,0x838081,M.METAL)
  q.box(x+.184,1.179,-1.141,.516,.091,.747,0xa09b93,M.STONE)
 }
 q.box(-2.297,1.123,-1.132,2.71,.058,.705,0xc3baab,M.STONE)
 for(const x of [-2.831,-.136,2.537])for(const z of [-1.614,-3.906]){
  q.box(x,3.496,z,1.24,.039,.429,iron,M.METAL,47)
  q.box(x,3.47,z,1.18,.027,.386,0xfff1d1,M.GLOW,47)
 }
}
/** @param {Frame} q @param {Detail} l */
function windows(q,l){
 const left=5*module,right=7*module
 // The pair of doors is set back from the line of mullions.
 if(!l)q.front(door,1.757,-setback,2.012,3.244,0x474547,M.GLASS)
 for(const [x,w,n] of [[module*3,module*4,4],[module*8,module*2,2]]){
  if(!l){
   q.front(x,(head+sill)/2,-.008,w,head-sill,0x51636b,M.GLASS)
   continue
  }
  glazing(q,x,w,sill,head,n,silver,l,-.017,1.325,.049,.571)
  q.box(x,2.349,-.009,w-.019,.047,.108,silver,M.METAL)
  q.box(x,.203,-.035,w-.044,.153,.142,plaster,M.STONE,15)
  q.box(x,.273,.024,w+.031,.073,.186,tint(silver,.8),M.METAL,31)
 }
 for(const [x,k] of [[module/2,0],[width-module/2,1]]){
  q.box(x,(head+.106)/2,-.104,module,head-.106,.197,k?tile:0x979898,M.STUCCO,k?11:7)
  for(let y of [.296,1.319,2.347,head-.029])q.box(x,y,.029,module-.008,.04,.058,silver,M.METAL)
  q.box(x+(k?1:-1)*(module/2-.026),1.824,.026,.04,3.072,.059,silver,M.METAL)
 }
 q.flat(door,.156,-.234,right-left+.014,.658,0xb6afa3,M.STONE)
 for(const s of [-1,1]){
  const x=s<0?left:right
  q.box(x,1.739,-.247,.087,3.272,.523,silver,M.METAL)
 }
 if(!l)return
 lobby(q,l)
 q.box(door,3.362,-.247,right-left,.09,.49,plaster,M.STUCCO)
 entry(q,door,-setback,right-left-.133,head-.036,silver,l,null,true,2.442,threshold,true)
 // The transom, broad rails and notices are on different planes.
 q.box(door,2.389,-setback+.053,1.963,.154,.073,0xafad9e,M.METAL)
 for(let side of [-.941,-.047,.047,.941]){
  q.box(door+side,1.279,-setback+.038,.078,2.186,.065,0xb6b5ad,M.METAL,13)
 }
 q.front(door-.63,1.47,-setback+.059,.186,.41,0xe8e2d0,M.MATTE)
 for(let j=0;j<6;j++)q.front(door-.633,1.572-.042*j,-setback+.063,.15,.009,0x545859)
 q.box(.517,1.81,.032,.629,.478,.071,0x574b38,M.METAL)
 q.front(.517,1.81,.071,.565,.414,0x857052,M.METAL)
 sign(q,.517,1.921,.079,.486,.062,'CAMBRIDGE',0xffecbc,'Serif',650)
 sign(q,.517,1.842,.079,.471,.043,'POST OFFICE',0xffecbc,'Serif')
 for(let j=0;j<4;j++)q.front(.517,1.783-j*.038,.076,.417-j*.015,.009,0xbbaa86)
 q.box(width-.679,1.576,.041,.172,.19,.08,0x343f4a,M.METAL)
 q.disk(width-.679,1.563,.091,.061,.063,silver,M.METAL,12)
}
/** @param {Frame} f @param {Detail} l */
export function postalFront(f,l){
 const q=f.sub(E,N,pi)
 q.box(width*.5,(head+cap)/2,-.111,width,cap-head,.222,plaster,M.STUCCO,51)
 q.box(width*.5,cap-.027,.014,width+.088,.126,.316,coping,M.STONE)
 q.box(width*.5,cap-.138,.044,width+.031,.09,.215,0x8d8e85,M.CONCRETE,47)
 windows(q,l)
 stationName(q,l)
 flag(q.sub(8.382,.013,0,4.539),l)
 const edge=q.sub(width-.147,.015)
 /** @param {number} x */
 const tip=x=>cap-.381+.212*sin(7*x)
 ivy(edge,l,265,[[0,.458,.47,tip]])
}
/** @param {Frame} f @param {Detail} l */
export function postalBody(f,l){
 const x0=224.276,x1=233.091,z0=-91.642,z1=-58.357,mid=229.08
 const a=-86.654,b=-62.771,peak=6.492,low=5.077,skin=0xbeb9a7
 const roof=0xccc6b7
 // Four broad planes terminate against the taller outer parapets.
 const w=f.sub(W,0,pi/2)
 w.front((N+S)/2,2.693,0,S-N,5.304,0x9b9384,M.STUCCO)
 f.box((W+E)*.5,4.153,(N+S)/2,width-.336,1.813,S-N-.413,skin,M.CONCRETE,16)
 facet(f,[x0,z0,mid,a,mid,b,x0,z1],x=>low+(peak-low)*(x-x0)/(mid-x0),roof,M.ROOF)
 facet(f,[x1,z0,x1,z1,mid,b,mid,a],x=>peak+(low-peak)*(x-mid)/(x1-mid),0xbdb9b1,M.ROOF)
 facet(f,[x0,z0,x1,z0,mid,a],(x,z)=>low+(peak-low)*(z-z0)/(a-z0),0xd8d2c2,M.ROOF)
 facet(f,[x0,z1,mid,b,x1,z1],(x,z)=>low+(peak-low)*(z1-z)/(z1-b),roof,M.ROOF)
 f.box(mid,peak+.021,(a+b)/2,.138,.073,b-a+.134,silver,M.METAL)
 // The upper wall continues behind the low wing. Close the step under
 // the cap and return both parapets to the back of the front fascia.
 f.box(233.104,4.527,(S+step)/2,.224,1.353,S-step+.03,skin,M.STUCCO,4)
 f.box(233.66,4.641,step-.087,1.154,1.629,.174,skin,M.STUCCO,1)
 f.box(W+.113,5.164,(S+N)/2,.226,.351,S-N-.361,skin,M.STUCCO,20)
 const x=233.192
 f.box(x,5.275,(S+N)/2,.158,.562,S-N-.426,plaster,M.CONCRETE)
 f.box(x,5.581,(S+N)/2,.227,.077,S-N-.386,coping,M.METAL)
 const side=f.sub(E,N,-pi/2)
 const A=step-N
 side.box(-A/2,2.748,-.761,A,5.414,1.522,0xcac7c1,M.STUCCO,17)
 side.box(-A/2,5.482,-.081,A-.064,.097,.234,0x98988e,M.METAL)
 side.box(-.571,5.563,-.065,1.126,.249,.176,plaster,M.METAL)
 side.box(-A/2,3.228,.019,A-.031,.057,.074,0xb7b5b1,M.CONCRETE,53)
 // The four projecting sconces cast a diagonal line across the drive.
 for(let i=0;i<4;i++){
  const u=-4.157-i*5.958
  side.box(u,3.228,.121,.34,.217,.302,0x767676,M.METAL)
  side.box(u,3.119,.174,.309,.041,.194,0xefe4c8,M.GLOW)
  if(l)side.box(u,3.333,.151,.388,.036,.339,0x9c9994,M.METAL)
 }
 // Lower stepped section on New Mayfield Lane.
 f.box((233.231+wing)/2,1.907,(S+step)/2,wing-233.231,3.733,S-step,0xacaaa4,M.STUCCO,7)
 f.box((233.13+wing)/2,3.833,(S+step)/2,wing-233.06,.136,S-step+.083,0x8d8b82,M.METAL)
 const rear=f.sub((W+233.211)/2,S)
 rear.box(0,2.666,-.134,233.211-W,5.299,.268,plaster,M.STUCCO,25)
 rear.box(0,5.384,-.143,233.217-W,.152,.396,coping,M.METAL)
 if(!l)return
 for(const [x,z,h]of [[227.45,-81.861,6.731],[228.931,-76.787,7.027],[228.038,-72.262,6.793],[228.998,-67.532,6.984]]){
  f.pole(x,z,h-1.31,1.275,.096,silver,M.METAL,.104,9)
  f.pole(x,z,h-.062,.079,.159,0x92908b,M.METAL,.157,9)
 }
 for(const x of [-3.965,4.123])downpipe(rear,l,x,5.261,.087)
 service(rear,l,-2.947,.016,0x8d938b,1.231,2.299)
 shutter(rear,l,.513,1.686,.039,3.249,3.047,0x9e9d95)
 rear.box(.498,3.302,.221,3.896,.151,.617,0xa5a8a4,M.METAL)
 for(let i=0;i<3;i++)rear.box(2.612+i*.376,1.714,.094,.342,.651,.193,0x82857f,M.METAL)
 rear.pipe([2.649,2.113,.098],[2.649,5.322,.098],.029,silver,M.METAL)
 service(f.sub(wing,-62.193,-pi/2),l,.142,.014,0x737b79,1.086)
 downpipe(side,l,-A+.218,5.45)
}
