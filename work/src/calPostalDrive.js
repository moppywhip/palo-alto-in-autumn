// @ts-check
// The short head-in row below the side sign and the longer angled row
// behind it sit on different sides of the narrow planted divider.
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {BodySlot,ParkedCar,LotRegistry} from '../types/parking.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,rng} from './palette.js'
import {ash,apron,wall} from './calAshPlan.js'
import {bush,tuft} from './garden.js'
import {specs,paint} from './motors.js'
import {E,N,W} from './calPostalFacade.js'

const f=ash(null),grey=0x74716b,kerb=0xb2aa94,white=0xd6d4c5
const road=.146
export const paving=apron()
const {put,slab}=paving
slab(W-.031,238.797,-92.302,N+.143,0xb1a895,M.CONCRETE,.153)
put(f,[E-.057,-91.775,238.798,-91.775,238.798,-92.258,243.919,-92.258,
 243.919,-57.08,241.261,-56.335,236.079,-56.991,235.941,-66.077,
 E-.057,-66.077],road,grey,M.ROAD)
put(f,[244.854,-92.233,255.584,-92.233,255.584,-59.121,256.75,-57.281,
 256.241,-55.956,253.19,-55.91,252.179,-57.325,246.936,-57.378,244.854,-59.113],
 .15,0x76736b,M.ROAD)
put(f,[243.921,-92.232,244.852,-92.232,244.852,-59.051,246.885,-57.306,
 252.083,-57.306,253.106,-55.963,246.146,-55.783,243.921,-57.031],.208,0x72583a,M.SOIL)
put(f,[255.591,-91.78,263.883,-91.78,263.713,-90.868,256.785,-82.824,
 256.757,-61.688,255.591,-62.279],.189,0x796343,M.SOIL)
put(f,[245.033,-92.226,253.514,-92.226,253.514,-89.691,251.715,-88.438,
 248.307,-85.047,245.033,-85.047],.194,0x7b623c,M.SOIL)
const sideZ=-88.634,backZ=-81.678,backX=249.145,angle=pi-.551
/** @typedef {[u:number,v:number,yaw:number,type:BodySlot,colour:number,level:number]} Park */
/** @type {Park[]} */
const spaces=[
 [236.997,sideZ,.006+pi,1,10,road],
 [237.095,sideZ+2.863,pi-.013,2,0,road],
 [236.943,sideZ+5.674,pi+.027,1,20,road],
 [237.172,sideZ+11.323,pi+.014,3,7,road],
 [backX+.092,backZ,angle-.011,5,8,.15],
 [backX-.018,backZ+3.066,angle+.018,6,1,.15],
 [backX+.186,backZ+9.118,angle+.006,3,7,.15],
 [backX-.036,backZ+18.12,angle-.019,2,12,.15],
 [backX+.139,backZ+21.167,angle+.011,0,0,.15]
]
/** @type {ParkedCar[]} */
export const driveCars=spaces.map(([x,z,a,k,c,y])=>{
 const q=f.sub(x,z,a)
 return [q.x,q.z,q.a,k,paint[c],y+.003]
})
/** @param {LotRegistry} world */
export function park(world){world.lotCars.push(...driveCars)}

/** @param {Placement} q @param {Obstacles} g */
export function driveWalls(q,g){
 for(const [x,z,a,k]of spaces){
  const [w,d]=specs[k]
  g.rect(q.sub(x,z,a),0,0,w-.102,d-.069,.076)
 }
 g.rect(q,244.386,-75.431,.878,33.207,.077)
 wall(g,q,244.576,-58.949,246.919,-56.584,.487)
 wall(g,q,246.876,-56.437,252.049,-56.499,.487)
 g.rect(q,249.343,-90.83,8.124,2.223,.057)
 wall(g,q,246.031,-86.11,249.124,-89.544,.886)
 g.rect(q,256.136,-76.321,1.024,27.885,.083)
 wall(g,q,256.317,-83.073,262.998,-90.856,.263)
 for(const [x,z]of [[236.442,-66.568],[236.494,-58.677],[245.915,-73.465]])g.post(q,x,z,.149)
}
/** @param {Frame} f @param {Detail} l */
function border(f,l){
 const r=rng(22917)
 for(const [x,z,w,d]of [[243.951,-75.062,.117,33.789],[244.824,-75.163,.114,33.775],
 [255.561,-77.172,.125,29.127],[260.003,-91.752,7.826,.118],[246.672,-85.051,3.236,.142]]){
  f.box(x,.195,z,w,.132,d,kerb,M.CONCRETE,31)
 }
 for(let j=0;j<39;j++){
  const x=244.391+r.b(-.056,.074),z=-91.721+j*.849
  bush(f,x,.209,z,.521,r.b(.685,.923),r.pick([0x4c6233,0x566d3c,0x6b7337]),r,l)
  if(l)tuft(f,x-.32,.213,z+.12,.277,.521,r.pick([0x716737,0x737c45]),r)
 }
 for(let i=0;i<33;i++){
  const X=i<22?256.125:252.3-i%11*.725
  const Z=i<22?-90.992+i*1.24:-90.816+i%11*.378+r.b(-.455,.521)
  bush(f,X,.202,Z,r.b(.419,.787),r.b(.752,1.252),r.pick([0x515931,0x6c6838,0x8b8243]),r,l)
 }
 for(let i=0;i<12;i++){
  const x=244.613+.661*i,z=-58.796+Math.min(2.12,i*.491)
  bush(f,x,.218,z,.541,r.b(.938,1.524),0x706441,r,l)
 }
}
/** @param {Frame} q @param {Detail} l */
export function drive(q,l){
 border(q,l)
 for(let i=0;i<=5;i++){
  const v=sideZ+(i-.5)*2.836
  q.flat(236.931,road+.005,v,5.146,.074,white,M.WHITELINE)
  if(i===5)break
  q.box(E+.456,.209,v+1.415,.174,.135,1.522,kerb,M.CONCRETE,31)
 }
 for(let i=0;i<=8;i++){
  const s=q.sub(backX,backZ+(i-.5)*3.021,angle)
  s.flat(0,.156,0,5.528,.074,white,M.WHITELINE)
  if(i===8)break
  q.sub(backX,backZ+i*3.021,angle).box(2.632,.223,0,.184,.153,1.684,kerb,M.CONCRETE,31)
 }
 for(const [x,z]of [[236.442,-66.568],[236.494,-58.677]]){
  q.pole(x,z,road,.934,.073,0xdbac3b,M.METAL,.071,8,false)
  q.pole(x,z,.872,.067,.078,white,M.METAL,.078,8)
 }
 const u=q.sub(245.915,-73.465)
 u.pole(0,0,.151,.483,.166,kerb,M.PEBBLE,.162,9)
 u.pole(0,0,.616,6.158,.086,0x666155,M.METAL,.06,8)
 u.box(.319,6.698,0,.626,.103,.122,0x473e38,M.METAL)
 u.box(.664,6.781,0,.539,.191,.701,0x655342,M.METAL)
 u.box(.664,6.659,0,.481,.057,.646,0xfdefce,M.GLOW,47)
 if(!l)return
 for(let i=0;i<4;i++){
  const p=q.sub(241.279+i*.538,-56.431)
  p.pole(0,0,.149,.004,.175,0x564f47,M.METAL,.175,14)
  for(let j=-2;j<=2;j++)p.flat(.044*j,.156,0,.019,.216,0x2d2e2c)
 }
}
