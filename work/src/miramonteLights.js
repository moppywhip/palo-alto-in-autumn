// @ts-check
// Castilleja. Shallow segmental heads on the broad casements to the
// right of the front door, half rounds on the little pair to the left.
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {M,pi,tint} from './palette.js'
import {sash} from './carpentry.js'

export const iron=0x3c3531,plaster=0xf0e4cf,edge=0xe5d4ba
const shade=0x625245,glass=0x677476,leaf=0x5a3524

/** @param {Frame} q @param {Detail} l @param {number} w
 * @param {number} base @param {number} spring @param {number} r
 * @param {number} color @param {boolean} [wood]
 */
export function roundHead(q,l,w,base,spring,r,color,wood=false){
 const half=w/2,n=l===2?18:l?12:6
 const height=spring-base,m=wood?M.VERTICAL_SIDING:M.WINDOW
 // Keep the sill and the straight stiles in the low mesh. The painted
 // jambs come forward from the glass or wooden panels to the architrave.
 q.front(0,(spring+base)/2,.024,w,height,color,m)
 q.box(0,base,.062,w+.12,.065,.12,iron,M.IRON)
 for(const sign of [-1,1])
  q.box(sign*(half+.018),base+height/2,.061,.076,height,.117,iron,M.IRON)
 const b=q.b
 for(let i=0;i<n;i++){
  const a=i*pi/n,A=(i+1)*pi/n
  const x=half*Math.cos(a),X=half*Math.cos(A),y=spring+r*Math.sin(a),Y=spring+r*Math.sin(A)
  // Use tinted glass in the transom so a reflected room cannot restart
  // its texture at each voussoir.
  b.tri(q.p(0,spring,.024),q.p(x,y,.024),q.p(X,Y,.024),wood?color:0x465154,
    wood?M.PLANK:M.GLASS)
  if(l)b.quad(q.p(x,y,.023),q.p(x,y,.123),q.p(X,Y,.123),q.p(X,Y,.023),shade,M.IRON)
 }
 q.ring(0,spring,.123,half,r,.053,iron,M.IRON,n)
 q.ring(0,spring,.095,half+.05,r+.05,.056,edge,M.STUCCO,n)
}

/** @param {Frame} q @param {Detail} l @param {number} w
 * @param {boolean} [broad] */
export function light(q,l,w,broad=false){
 const sill=1.348,spring=broad?2.724:2.756,cap=broad?.314:w*.51
 roundHead(q,l,w,sill,spring,cap,glass)
 q.box(0,sill-.065,.085,w+.193,.087,.201,edge,M.STONE)
 if(!l)return
 q.box(0,spring,.084,w,.047,.057,iron,M.IRON)
 if(broad)q.box(0,(sill+spring+cap)/2,.081,.042,spring+cap-sill,.057,iron,M.IRON)
 for(let j=1;j<3;j++)
  q.box(0,sill+(spring-sill)*j/3,.069,w,.03,.042,iron,M.IRON)
 if(l===2)for(const s of [-1,1]){
  q.box(s*(w/2+.078),(sill+spring)/2,.046,.045,spring-sill,.094,edge,M.STUCCO)
  q.box(s*w*.316,1.419,.089,.059,.029,.025,0x86715b,M.METAL)
 }
}

/** @param {Frame} q @param {Detail} l */
export function entryLeaves(q,l){
 roundHead(q,l,1.638,1.05,2.791,.247,leaf,true)
 for(const s of [-1,1]){
  const x=s*.407
  q.box(x,1.904,.068,.788,1.697,.084,leaf,M.PLANK)
  q.front(x,2.389,.121,.503,.552,0x323639,M.GLASS)
  q.box(x,1.526,.113,.58,.692,.056,0x41281d,M.PLANK)
  if(!l)continue
  q.box(x,1.526,.154,.502,.614,.036,leaf,M.PLANK)
  for(const side of [-1,1]){
   q.box(x+side*.274,2.389,.154,.044,.639,.065,0x432719,M.PLANK)
   q.box(x,2.389+side*.296,.154,.577,.054,.065,0x432719,M.PLANK)
   q.beam([x-.241,2.389+side*.241,.168],[x+.241,2.389-side*.241,.168],
    .024,.026,iron,M.IRON)
  }
  q.ring(x,2.389,.176,.166,.166,.018,iron,M.IRON,12,0,pi*2)
  q.box(s*.086,1.934,.133,.061,.314,.061,0x9a7951,M.METAL)
  q.ball(s*.086,1.944,.189,.049,0xb4925c,M.METAL)
 }
 q.box(0,2.033,.128,.028,1.956,.051,0x351f17,M.PLANK)
}

/** A quatrefoil grille in the rendered circular head.
 * @param {Frame} q @param {Detail} l @param {number} y @param {number} r */
export function vent(q,l,y,r){
 q.disk(0,y,.019,r,r,0x332f2a,M.IRON)
 q.ring(0,y,.064,r,r,.042,shade,M.STONE,l===2?21:10,0,pi*2)
 if(!l)return
 for(let j=0;j<4;j++){
  const u=Math.cos(j*pi/2),v=Math.sin(j*pi/2)
  q.ring(u*r*.41,y+v*r*.41,.083,r*.466,r*.466,.019,0x5a5043,M.IRON,9,0,2*pi)
  q.box(u*(r+.053),y+v*(r+.053),.064,.061,.062,.093,iron,M.IRON)
 }
}

/** @param {Frame} f @param {Detail} l */
export function garage(f,l){
 // The light-coloured door has a shallow crown above four dark lights,
 // with a matching course running around the head inside the reveal.
 const white=0xe6ddcf,half=2.134,n=l===2?20:10,spring=2.19,r=.289
 f.b.observeGarage?.(f,2*half)
 roundHead(f,l,half*2,.142,spring,r,white,true)
 f.ring(0,spring,.147,half-.161,r-.076,.092,edge,M.STUCCO,n)
 for(let i=0;i<4;i++){
  const x=(i-1.5)*1.016
  f.box(x,1.952,.092,.821,.259,.052,0x545854,M.GLASS)
  if(l)for(const s of [-1,1]){
   f.box(x+s*.409,1.952,.109,.047,.291,.071,white,M.PLANK)
   f.box(x,1.952+s*.132,.109,.816,.032,.071,white,M.PLANK)
  }
  if(l===2)for(let j=0;j<3;j++){
   const y=.432+j*.498
   f.box(x,y,.054,.925,.408,.045,0xc0b8ab,M.PLANK)
   f.box(x,y,.079,.857,.341,.039,0xdcd7cc,M.PLANK)
  }
 }
 for(let j=1;j<=3;j++)f.box(0,.18+.495*j,.044,4.117,.019,.03,0xa9a293,M.PLANK)
 for(const sign of [-1,1]){
  f.box(sign*2.175,1.173,.077,.151,2.081,.171,edge,M.STUCCO)
  f.box(sign*2.082,1.167,.119,.066,2.076,.091,white,M.PLANK)
 }
}

/** @param {Frame} q @param {Detail} l @param {number} w @param {number} h @param {number} y */
export function irons(q,l,w,h,y){
 sash(q,0,y,.013,w,h,w>1?2:1,iron,l,-2,glass)
 if(!l)return
 const n=Math.max(3,Math.round(w/.148))
 for(let i=0;i<n;i++){
  const x=w*((i+.5)/n-.5)
  q.box(x,y,.18,.022,h+.036,.028,iron,M.IRON)
  if(l===2)for(const s of [-1,1])q.box(x,y+h*.287*s,.18,.052,.061,.052,tint(iron,1.28),M.IRON)
 }
 for(const s of [-1,1])q.box(0,y+h*.42*s,.167,w+.123,.031,.04,iron,M.IRON)
}
