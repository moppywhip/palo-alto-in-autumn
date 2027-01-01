// @ts-check
/** @import {Obstacles} from './obstacles.js' */
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {M,rng} from './palette.js'
import {hedge} from './calYaleLots.js'
import {cart} from './calYaleEastBlockDetail.js'
import {tuft} from './garden.js'
import {lot,walkEdge,curb,iron} from './lowellTudorPlan.js'

// Lowell viewed looking north. The diagonal guy passes on the street
// side of the small plane before meeting a rod near the back of curb.
const poleX=-2.598,poleZ=18.644,rodX=5.448,rodZ=19.06,wire=0x4c453b
const bins=[[10.423,19.827,0x404c35,.109],[11.697,19.889,0x2a719d,-.079]]
/** @param {Obstacles} g */
export function streetWalls(g){
 const f=lot(null)
 g.post(f,poleX,poleZ,.174)
 g.rect(f,-2.157,18.655,1.515,.724,.079)
 // Limit the low cable barrier to its actual head-height projection.
 g.wall(800+rodX,1660+rodZ,800+rodX-1.716,1660+rodZ-.09,.041)
 for(const [x,z,c,a]of bins)cart(f,0,g,x,z,c,a,.005)
}
/** @param {Frame} f @param {Detail} l */
export function street(f,l){
 const p=f.sub(poleX,poleZ),steel=0x858983
 p.pole(0,0,.063,10.368,.158,0x826045,M.BARK,.099,l?11:7)
 for(let k=0;k<3;k++)p.pole(0,0,.928+k*.269,.053,.168,0xe0ac37,M.METAL,.167,11,false)
 for(const y of [7.628,8.314,9.59])p.pole(0,0,y,.09,.133,iron,M.METAL,.138,10)
 const x=rodX-poleX,z=rodZ-poleZ
 p.pipe([x,.107,z],[.041,8.348,.002],.015,wire,M.METAL,.014,6)
 p.pipe([x,.127,z],[x*.659,2.937,z*.659],.039,steel,M.METAL,.041,7)
 if(l){
  p.pipe([x,.104,z],[x-.106,.246,z-.004],.051,iron,M.METAL,.038,7)
  p.pipe([.079,8.341,.001],[.278,8.102,.014],.033,steel,M.METAL,.051,7)
  p.box(0,8.762,.002,.527,.113,.107,0x58432e,M.PLANK,31)
  for(const s of [-1,1]){
   p.pole(s*.209,0,8.802,.098,.028,steel,M.METAL,.024,6)
   p.pole(s*.209,0,8.88,.103,.054,0x56494a,M.STONE,.043,7)
  }
 }
 // Galvanized double arm and flat lamp head over the roadway.
 p.pipe([0,7.681,.094],[.039,7.94,1.382],.047,steel,M.METAL,.043,7)
 p.pipe([0,7.022,.092],[.039,7.94,1.382],.038,steel,M.METAL,.031,7)
 p.pipe([.039,7.94,1.382],[.049,8.011,2.446],.042,steel,M.METAL,.038,7)
 p.box(.049,8.015,2.587,.282,.113,.556,0x787976,M.METAL,31)
 p.box(.049,7.94,2.656,.225,.052,.378,0xc9c5af,M.MATTE,47)
 if(l)p.pole(0,0,6.996,.116,.137,iron,M.METAL,.142,10)
 for(const [x,z,c,a]of bins)cart(f,l,null,x,z,c,a,.005)
 hedge(f,null,l,-2.781,18.644,-1.541,18.687,.755,.592,.117)
 if(!l)return
 const R=rng(26756)
 for(const [x,z]of [[4.023,18.702],[10.106,18.71],[14.081,18.719],[19.26,18.738]]){
  f.pole(x,z,.096,.019,.452,0x725840,M.SOIL,.423,11)
  for(let j=0;j<7;j++)tuft(f,x+R.b(-.381,.356),.113,z+R.b(-.322,.335),.112,R.b(.07,.163),0x687736,R)
 }
 for(let j=0;j<18;j++){
  const x=R.b(20.071,21.154)
  tuft(f,x,.114,curb(x)-R.b(.214,1.104),.318,R.b(.2,.42),R.pick([0x64713f,0x4d6232,0x596331]),R)
 }
 // A small flush service cover, in the lawn east of the brick crossing.
 f.box(16.323,.119,walkEdge(16.323)+2.287,.403,.026,.272,0x999984,M.CONCRETE,31)
 f.box(16.323,.139,walkEdge(16.323)+2.287,.356,.021,.24,steel,M.METAL,31)
}
