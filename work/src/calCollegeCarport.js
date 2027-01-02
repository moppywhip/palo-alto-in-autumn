// @ts-check
// 267 College. A low hip runs over three open bays. A taller second
// roof behind it shades the apartments and the iron flight on the east.
/** @import {Frame,Batch} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,tint} from './palette.js'
import {site,apron,ash,solids,wall} from './calAshPlan.js'
import {hip} from './calCollegeCourt.js'
import {shutters,tracks} from './calCollegeShutters.js'
import {number,spout} from './calCollegeTimber.js'
import {stair,stairBounds,treadProfile} from './calCollegeIron.js'
import {service} from './calAshMasonry.js'
import {cart} from './eastHomeParts.js'

const stucco=0xe8d3af,shadow=0xb4a389,linen=0xe6dfcf,shale=0x5a5148
const rail=0x7c97ae,iron=0x454645,blue=0x304359,steel=0x989487
const outer=4.01,end=-26.677,breakAt=-11.935
/** @template {Batch|null} B @param {Frame<B>} f */
const frame=f=>f.sub(231.321,-175.718,pi+.0037)
/** @template {Batch|null} B @param {Frame<B>} q */
const east=q=>q.sub(-outer,0,pi/2)
const floor=apron(),ground=frame(ash(null))
floor.put(ash(null),[227.166,-182.793,235.561,-182.793,235.986,-180.978,236.201,-175.447,
 236.295,-158.096,236.172,-148.249,226.673,-148.274,226.817,-174.661],.159,0xb2a594,M.AGGREGATE)
treadProfile(floor,east(ground))
const binPositions=[[-3.69,3.842,.11,0x2c593d],[-2.947,3.8,-.034,0x225778]]

/** @param {Frame} q @param {Detail} l */
function stalls(q,l){
 // The end walls turn back alongside the stalls. Keep the middle
 // clear to the back wall, with no invisible wall under the lintel.
 for(const x of [-1.338,1.332]){
  q.pole(x,-.131,.141,2.231,.062,0xd6d1bf,M.METAL,.062,9)
  q.pole(x,-.131,.126,.21,.102,0x90897d,M.CONCRETE,.097,8)
  q.box(x,2.321,-.131,.197,.063,.218,shadow,M.METAL)
 }
 for(const s of [-1,1]){
  q.box(s*3.935,1.146,-2.94075,.15,2.46,5.8465,stucco,M.STUCCO,13)
  q.box(s*3.921,.266,-2.975,.164,.223,5.817,shadow,M.CONCRETE,31)
 }
 q.box(0,2.337,-.148,8.017,.202,.289,0xdbcaad,M.STUCCO)
 for(let i=-1;i<=1;i++){
  const t=q.sub(i*2.616,-5.823)
  t.box(0,1.782,.103,2.37,.791,.322,0x927d66,M.PLANK)
  for(const s of [-1,1]){
   t.box(s*.586,1.795,.277,1.141,.718,.052,0xb3a389,M.PLANK,29)
   if(l)t.box(s*.078,1.779,.323,.022,.101,.039,iron,M.METAL)
  }
  t.box(0,.218,.873,1.605,.14,.147,0x817363,M.CONCRETE,31)
  t.box(0,2.36,3.124,1.17,.103,.224,steel,M.METAL)
  t.box(0,2.303,3.116,1.049,.043,.173,0xdedbc8,M.GLASS)
  if(!l)continue
  t.flat(0,.165,3.047,2.419,5.079,0x968b7b,M.AGGREGATE)
  for(const s of [-1,1]){
   t.flat(s*.774,.169,3.248,.276,4.221,0x837866,M.AGGREGATE)
   if(l===2)t.flat(s*.724,.173,3.183,.079,3.99,0x8c8173,M.AGGREGATE)
  }
 }
 for(const [x,z,a,c]of binPositions)cart(q.sub(x,z,a),l,c)
 if(!l)return
 for(const x of [-1.337,1.341])q.flat(x,.17,3.401,.016,6.511,0x746558,M.MATTE)
 for(const z of [1.684,4.19])q.flat(.036,.174,z,8.234,.014,0x827363,M.MATTE)
}

/** @param {Frame} q @param {Detail} l */
function front(q,l){
 for(const [x,w,n,blind]of [[-2.249,1.258,2,.293],[1.038,2.456,4,.175]]){
  tracks(q,l,x,3.918,w,1.047,n,linen,blind)
  shutters(q,l,x,3.914,w,1.139,rail,.362)
 }
 const lamp=q.sub(-.28,0,0,2.873)
 lamp.box(0,0,.054,.186,.302,.124,0x635044,M.IRON)
 lamp.pole(0,.157,-.117,.222,.077,0xcabc98,M.GLASS,.136,6)
 lamp.pole(0,.157,.098,.099,.158,iron,M.IRON,.033,6)
 if(l){
  lamp.pole(0,.157,-.202,.086,.023,iron,M.IRON,.084,6)
  lamp.pole(0,.157,.196,.042,.019,0x71624a,M.METAL)
  number(q,l,3.451,2.629,.009,'267',0x56453b)
 }
}
/** @param {Frame} q @param {Detail} l */
function exterior(q,l){
 q.box(0,3.612,-5.9675,8.02,2.472,11.935,stucco,M.STUCCO,45)
 q.box(0,1.171,-8.917,8.02,2.410,6.106,0xdcc8a5,M.STUCCO,13)
 // A small step up in the eaves and ridge is visible from next door.
 q.box(0,2.678,(end+breakAt)/2,8.083,5.41,breakAt-end,0xe4cfae,M.STUCCO,15)
 hip(q.sub(.008,-6.549,pi/2),l,14.069,9.403,4.846,6.284,0x766451,0xd1c4ac,shale)
 hip(q.sub(-.026,-19.303,pi/2),l,15.783,9.442,5.432,6.878,0x67594b,0x495562,0x525b60)
 // Join the two hip ends under the raised rear plane.
 q.box(0,5.063,-11.879,7.826,.684,1.109,0xd1bfa0,M.STUCCO)
 front(q,l)
 stalls(q,l)
 const side=east(q),west=q.sub(outer,0,-pi/2)
 stair(side,l)
 tracks(side,l,-10.599,4.024,1.309,.918,2,steel,.343)
 tracks(west,l,4.29,4.034,1.45,.914,2,steel,.985)
 tracks(west,l,8.152,4.021,2.156,1.027,3,steel,.214)
 service(west,l,6.919,.018,blue,.942,2.054)
 tracks(west,l,9.977,1.776,1.573,1.008,2,steel,.635)
 for(const s of [-1,1]){
  const r=q.sub(4.0415*s,0,-pi/2*s)
  for(const x of [13.798,17.56,21.328,24.806]){
   tracks(r,l,x*s,4.202,x<16?1.179:1.57,1.13,2,steel,x>20?.821:.251)
   if(x>16)tracks(r,l,x*s,1.714,1.813,1.008,2,steel,x>20?.241:.838)
  }
  service(r,l,14.132*s,.013,blue,.957,2.044)
  spout(r,l,s*26.339,.026,5.246,shale,.693)
  spout(r,l,s*12.176,.013,5.188,shale,.643)
 }
 const back=q.sub(0,end,pi)
 for(const x of [-1.959,2.021]){
  tracks(back,l,x,4.166,2.393,1.114,3,steel,.62)
  tracks(back,l,x,1.735,2.284,1.108,3,steel,.834)
 }
 if(!l)return
 for(const [x,z,h]of [[.652,-5.659,6.491],[1.582,-10.215,5.99],[-.77,-15.879,6.951],[.971,-20.207,6.987],[-2.652,-24.194,6.309]]){
  q.pole(x,z,h-.734,.741,.099,steel,M.METAL,.096,7)
  q.pole(x,z,h,.05,.136,tint(steel,1.151),M.METAL,.131,7)
 }
}
/** @param {Placement} f @param {Obstacles} g */
function walls(f,g){
 const q=frame(f)
 solids(g,q,[[-outer,outer,-5.864,end]])
 for(const s of [-1,1])wall(g,q,s*3.935,-.029,s*3.935,-5.917,.074)
 for(const x of [-1.338,1.332])g.post(q,x,-.131,.084)
 for(const [x,z]of binPositions)g.rect(q,x,z,.642,.69,.031)
 stairBounds(east(q),g)
}
export const collegeCarport=site(44729,(f,l)=>exterior(frame(f),l),walls,floor)
