// @ts-check
import {verge} from './calCollegeVerge.js'
// Two doors facing College with the passage and meters to the east.
// The long hip over the parking side ends lower than the front roof.
/** @import {Frame,Batch} from './mesh.js' */
/** @import {Detail,Placement,Vector} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,tint,rng} from './palette.js'
import {site,ash,apron,solids,wall} from './calAshPlan.js'
import {hip} from './calCollegeCourt.js'
import {spout,number} from './calCollegeTimber.js'
import {tracks} from './calCollegeShutters.js'
import {service,units} from './calAshMasonry.js'
import {motorCourt} from './calCambridgePublic.js'
import {paint} from './motors.js'
import {twinFront,twoDoorsFloor,twinBounds,pictureLight,putty,powder,white} from './calCollege305Facade.js'
import {bush} from './garden.js'

const rafter=0x9f9989,steel=0x847c70,dark=0x443e34,shingles=0x5e5c56,walk=.162
const side=5.774,off=2.671,first=-15.567,back=-31.319
// Low returns by the front edges of the two covered bays. The rest of
// the return is set about half a metre behind the wall of the upper flat.
const a=-20.476,b=-25.743,edge=2.102,wallX=-3.445
/** @template {Batch|null} B @param {Frame<B>} f */
const frame=f=>f.sub(176.712,-177.931,pi+.0046)
const p=apron(),q=frame(ash(null))
twoDoorsFloor(p,q)
p.put(q,[5.466,4.948,9.265,4.944,9.036,2.816,8.981,-33.916,2.006,-33.868,1.914,-30.892,
 1.982,b-.08,wallX-.163,b-.084,wallX-.163,a+.176,1.936,a+.142,1.933,-15.315,5.715,-15.332,
 5.717,3.484],walk,0x837970,M.ROAD)
p.put(q,[-6.213,-33.91,2.103,-33.892,2.155,-31.242,-5.917,-31.205],.152,0xb5ad93,M.CONCRETE)
p.put(q,[-6.033,3.872,-5.663,3.797,-5.703,-32.352,-6.09,-32.35],.149,0x9b8566,M.GRAVEL)
const cars=motorCourt([],walk,[
 [177.179,-156.157,-pi+.005,0,paint[4],walk+.002],
 [169.595,-147.296,pi/2+.014,6,paint[7],walk+.002]
])
/** @param {Frame} q @param {Detail} l */
function roof(q,l){
 hip(q.sub(0,first/2,pi/2),l,16.442,12.517,5.496,7.395,shingles,rafter,steel)
 const x=(off-side)*.5
 hip(q.sub(x,-21.505,pi/2),l,20.615,9.352,5.216,6.661,tint(shingles,1.046),powder,steel)
 if(!l)return
 // The vent stacks are clustered to either side of the ridge, with
 // a second group at the valley separating the two heights.
 for(const [u,z]of [[-.28,-3.492],[-1.639,-5.362],[1.13,-6.122],[2.563,-6.107],
  [-.581,-8.912],[1.452,-9.292],[1.477,-10.531],[-.611,-13.65],[-3.531,-15.84],[-2.892,-16.42],
  [-2.787,-23.914],[.442,-25.832],[-3.116,-26.517]]){
  const h=Math.max(7.395-.3034*Math.max(Math.abs(u),z+5.823,-z-9.746),
   6.661-.309*Math.max(Math.abs(u-x),z+15.873,-z-27.134))
  q.pole(u,z,h-.119,.519,.073,steel,M.METAL,.079,8)
  q.pole(u,z,h+.384,.049,.104,0xa19d94,M.METAL,.108,8)
 }
 for(const [x,z,h]of [[1.709,-6.12,6.881],[-1.723,-12.956,6.343],[-.642,-25.631,6.331]]){
  q.box(x,h-.126,z,.592,.49,.691,steel,M.METAL,31)
  q.box(x,h+.145,z,.761,.119,.767,0xb2ad9e,M.METAL,31)
 }
}
/** @param {Frame} q @param {Detail} l */
function electric(q,l){
 q.box(0,1.413,.018,.324,.496,.142,0x303332,M.METAL,29)
 q.box(0,1.418,.098,.294,.446,.089,0xd4d0c6,M.METAL,29)
 q.front(0,1.499,.148,.151,.023,0x659677,M.GLOW)
 if(!l)return
 q.pole(0,.05,1.627,1.024,.018,steel,M.METAL)
 /** @type {Vector[]} */
 const lead=[[0,1.2,.118],[.121,.878,.264],[.292,.665,.311],[.362,.479,.387],[.309,.329,.431],
  [.112,.288,.477],[-.134,.342,.494],[-.219,.624,.378],[-.217,1.149,.299],[-.23,1.351,.214]]
 for(let i=0;i<lead.length-1;i++)q.pipe(lead[i],lead[i+1],.016,0x212323,M.MATTE,.017,6,false)
 q.pipe([-.23,1.337,.199],[-.17,1.389,.074],.047,dark,M.METAL,.028,9)
}
/** @param {Frame} q @param {Detail} l */
function parking(q,l){
 const left=q.sub(edge,0,-pi/2),up=q.sub(off,0,-pi/2)
 const end=q.sub(0,back,pi)
 q.box((off-side)/2,4.058,(first+back)/2,side+off,2.408,first-back,putty,M.STUCCO,46)
 q.box((wallX-side)/2,1.456,(first+back)/2,side+wallX,2.796,first-back,putty,M.STUCCO,12)
 for(const [u,v]of [[first,a],[b,back]]){
  q.box((wallX+edge)/2,1.452,(u+v)/2,edge-wallX,2.804,u-v,putty,M.STUCCO,u===b?5:6)
 }
 const bay=(a+b)/2
 q.box(edge-.143,1.441,bay,.139,2.801,.154,0x86837b,M.METAL,15)
 q.box(edge-.143,.308,bay,.246,.303,.268,0xa49a87,M.CONCRETE,31)
 q.box(-.684,2.625,bay,5.463,.334,.165,rafter,M.PLANK,47)
 q.box(edge-.087,2.646,bay,.161,.407,a-b,rafter,M.PLANK,44)
 const niche=q.sub(wallX,0,-pi/2)
 electric(niche.sub(24.689,0),l)
 if(l){
  for(const u of [21.532,24.277]){
   const nearPlug=u>23
   niche.box(u,nearPlug?2.132:1.946,.186,2.629,nearPlug?.755:1.127,.408,0xa49885,M.PLANK,45)
   for(let j=0;j<4;j++)niche.box(u+(j-1.5)*.642,nearPlug?2.153:1.967,.434,.631,nearPlug?.671:1.043,.072,powder,M.PLANK,29)
  }
  for(const z of [21.815,24.442]){
   niche.box(z,.216,.791,1.883,.131,.154,0x9b9280,M.CONCRETE,31)
   niche.box(z,2.809,1.894,1.217,.113,.251,0x978c79,M.METAL,47)
   niche.box(z,2.751,1.894,1.117,.047,.163,white,M.GLASS,47)
  }
 }
 service(left,l,17.441,.026,0x4d453a,1.016)
 number(left,l,18.247,1.842,.021,'309',dark)
 tracks(left,l,19.258,1.945,1.167,1.069,2,white,.718)
 pictureLight(left,l,27.497,1.798,2.39,1.154,.371)
 tracks(left,l,30.171,2.139,1.048,.842,2,white,.852)
 for(const x of [17.647,22.241,26.433,29.317])tracks(up,l,x,4.117,x>25?1.681:1.517,1.146,2,white,x>24?.083:.554)
 for(const u of [-.938,3.104])tracks(end,l,u,4.23,1.611,1.121,2,white,.114)
 end.front((side-edge)/2,1.452,0,side+edge,2.804,putty,M.STUCCO)
 tracks(end,l,4.268,1.741,1.216,1.096,2,white,.482)
 units(q,l,walk,[[2.603,-29.567,.762,1.218,.852],[2.601,-16.202,.741,1.076,.74]])
}
/** @param {Frame} q @param {Detail} l */
function sides(q,l){
 q.box(0,2.791,first/2,side*2,5.516,-first,putty,M.STUCCO,14)
 const west=q.sub(side,0,-pi/2),east=q.sub(-side,0,pi/2)
 for(const [x,w]of [[4.57,.897],[8.144,1.76],[13.54,1.571]]){
  tracks(west,l,x,4.577,w,.937,2,white,.31)
  tracks(west,l,x+.481,1.908,w+.052,1.15,2,white,.58)
 }
 for(const x of [-5.762,-9.973,-13.319,-18.276,-23.534,-27.424,-30.163]){
  tracks(east,l,x,x<first?4.292:4.577,1.31,1.041,2,white,.492)
  tracks(east,l,x+.238,1.962,1.23,.964,2,white,.184)
 }
 if(!l)return
 for(let i=0;i<3;i++){
  const x=-1.229-i*.421
  east.box(x,1.747,.114,.412,1.19,.258,powder,M.METAL,29)
  east.box(x,1.748,.25,.376,1.117,.055,0xbeb7aa,M.METAL,29)
  east.pole(x,.127,.184,1.114,.037,0x756b5c,M.METAL)
  east.pipe([x,.606,.202],[x,.606,.374],.136,steel,M.METAL,.131,10)
  east.pipe([x,.604,.372],[x,.604,.478],.111,0x708288,M.GLASS,.102,10)
  east.pipe([x,2.298,.117],[x,4.491,.117],.029,powder,M.METAL)
 }
 for(const u of [-.551,-3.762,-6.916,-14.463,-18.968,-24.547,-28.142])east.front(u,.533,.018,.421,.142,0x554f46,M.BLINDS)
 spout(west,l,14.937,0,5.454,powder)
}
/** @param {Frame} f @param {Detail} l */
function draw(f,l){
 verge(f,l,305)
 const q=frame(f)
 sides(q,l)
 roof(q,l)
 twinFront(q,l)
 parking(q,l)
 const fence=f.sub(167.91,-175.64,pi/2)
 fence.box(12.544,.995,0,25.074,1.728,.091,0x6e5040,M.VERTICAL_SIDING,31)
 fence.box(12.519,1.871,.021,25.197,.099,.152,0xa57f62,M.PLANK,31)
 for(let j=0;j<=12;j++)fence.box(j*2.079,1.059,-.017,.138,1.859,.149,0x533927,M.PLANK,31)
 if(!l)return
 for(const h of [.377,1.614])fence.box(12.592,h,-.069,25.069,.074,.062,0x9a7156,M.PLANK,29)
 const r=rng(30566)
 for(const x of [3.379,4.28,5.536,7.234])bush(q,x,.144,-33.939,.571,r.b(.552,1.481),0x526336,r,l)
}
/** @param {Placement} f @param {Obstacles} g */
function walls(f,g){
 g.post(f,180.923,-183.247,.181)
 const q=frame(f)
 solids(g,q,[[-side,-1.409,0,first],[1.229,side,0,first],[-1.427,1.265,-.757,first],
  [-side,edge,first,a],[-side,edge,b,back],[-side,wallX,a,b],[edge-.211,edge-.065,(a+b)/2-.079,(a+b)/2+.079],
  [2.281,2.948,-15.651,-16.744],[2.241,2.984,-28.953,-30.172]])
 wall(g,f,167.91,-175.64,167.91,-150.562,.077)
 wall(g,q,-side,-.91,-side,-2.273,.358)
 twinBounds(q,g)
 cars.occupy(g)
}
export const twinHouse={...site(44712,draw,walls,p),extra:cars.park}
