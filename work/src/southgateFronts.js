// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
/** @import {Random} from './palette.js' */
/** @import {HomePlan, PorchDetail, FacadeDetail} from '../types/homes.js' */
// Street elevations in Southgate. Local +z points out to the sidewalk.
// At Mariposa the approach and short arch are on edge 10. The fireplace
// gable, which is both wider and closer to the road, is edge 12.
import {M,pi,cos,sin,tint} from './palette.js'
import {sash} from './carpentry.js'
import {doorLight,wood} from './porchFrame.js'
import {sconce} from './woodwork.js'
import {vault} from './mission.js'
import {bush,tuft,pots} from './garden.js'
import {paint,specs} from './motors.js'
import {hydrant} from './hydrant.js'
import {escobita} from './escobita.js'
import {escobitaCourt} from './escobitaCourt.js'
import {mariposa} from './mariposa.js'
import {castillejaSouth} from './castillejaSouth.js'
import {manzanitaCastilleja} from './manzanitaCastilleja.js'
import {manzanitaMariposa} from './manzanitaMariposa.js'
import {registerYard} from './stoops.js'
import {agave,strapLeaves} from './straps.js'

const plaster=0xf3eee4,oxide=0x97563d,iron=0x312e2c,terracotta=0xa56647
const brick=0x9d5b42,ink=0x355056,olive=0x657142
const wallZ=5.917,stepZ=5.092,walkWidth=1.489,patio=.593
const start=stepZ+.99,end=8.007,approach=.146,threshold=patio+.541

/** @param {Frame<null>|Frame} f */
const mariposaDrive=f=>f.sub(-4.54,2.191,-pi/2)

/** @satisfies {Record<number,HomePlan>} */
export const southgateFronts={
 ...escobita,...escobitaCourt,...mariposa,...castillejaSouth,
 ...manzanitaCastilleja,...manzanitaMariposa,
 67012:{side:M.STUCCO,color:plaster,skirt:plaster,trim:0xe7ded0,sill:0xd7cbb9,noVents:true,
  base:patio,ceiling:2.982,panes:1,glass:0x84928d,shingles:oxide,finish:M.TILE,flatColor:0x958c7b,
  openDeck:true,inset:[-.951,.951,1.143],sideLights:{9:false,11:false,12:false},
  deck:brick,walk:brick,step:[0,walkWidth,3,.31],landing:stepZ,curved:true,walkable:true,
  stepBase:approach,treads:brick,stepMaterial:M.BRICKWALK,driveMaterial:M.CONCRETE,
  parking(f){
   const q=mariposaDrive(f)
   return [[q.x,q.z,q.a,2,paint[1],.142]]
  },detail:chimneyHouse}
}

// A stepped, battered flue with a cut-through vent under the clay cap.
/** @param {Frame} f @param {Detail} l */
function fireplace(f,l){
 const sections=[
  [.155,1.96,.692],[2.145,1.96,.692],[2.414,1.57,.607],
  [2.634,1.357,.528],[4.831,.954,.436],[5.402,.913,.414]
 ]
 for(let i=1;i<sections.length;i++){
  const [a,w,d]=sections[i-1],[b,v,e]=sections[i],p=w/2,q=v/2
  f.b.quad(f.p(-p,a,d),f.p(p,a,d),f.p(q,b,e),f.p(-q,b,e),plaster,M.STUCCO)
  f.b.quad(f.p(p,a,d),f.p(p,a,-.134),f.p(q,b,-.134),f.p(q,b,e),plaster,M.STUCCO)
  f.b.quad(f.p(-p,a,-.134),f.p(-p,a,d),f.p(-q,b,e),f.p(-q,b,-.134),plaster,M.STUCCO)
  if(b>4.8)f.b.quad(f.p(p,a,-.134),f.p(-p,a,-.134),f.p(-q,b,-.134),f.p(q,b,-.134),plaster,M.STUCCO)
 }
 for(const s of [-1,1]){
  f.box(s*.366,5.582,.138,.182,.36,.552,plaster,M.STUCCO,15)
  f.beam([0,5.918,.135],[s*.608,5.783,.135],.102,.768,oxide,M.TILE)
 }
 f.box(0,5.416,.145,.829,.04,.533,iron,M.STONE)
 f.box(0,5.757,.14,.913,.078,.554,plaster,M.STUCCO)
 if(l){
  for(const u of [-.153,0,.153])f.box(u,5.589,.146,.023,.349,.034,iron,M.IRON)
  // The little barrel tiles face the street. Keep a continuous cap at distance.
  if(l===2)for(let j=-4;j<=4;j++){
   const h=5.97-Math.abs(j)*.032
   f.pipe([j*.142,h,-.269],[j*.142,h,.519],.051,terracotta,M.TILE,.051,8)
  }
 }
}

/** @param {Frame} f @param {Detail} l */
function archTiles(f,l){
 // The front door is set back in the arch. Carry the top tread to
 // the recessed threshold across the full depth of the alcove.
 f.box(0,(threshold+patio)/2,-.597,1.719,threshold-patio,.978,brick,M.BRICKWALK)
 // Polychrome risers between the dark nosings of the raised entrance.
 for(let j=0;j<3;j++){
  const y=patio+.091+j*.181,z=.515-j*.193
  f.box(0,y,z-.177,1.709,.182,.37,brick,M.BRICKWALK,29)
  if(!l)continue
  f.front(0,y,z+.011,1.69,.147,0xe6dac6,M.STONE)
  if(l===2)for(let k=-5;k<=5;k++){
   const x=k*.151
   for(let s of [-1,1])f.beam([x+s*.061,y,z+.023],[x,y+.057,z+.023],.027,.019,ink,M.GLAZE)
   f.disk(x,y-.018,z+.035,.021,.021,k%2?0x215784:0xde8f37,M.GLAZE,6)
  }
 }
}

/** @type {PorchDetail} */
function chimneyHouse(frame,o,l,nav,r){
 if(nav){
  const f=frame.f,q=mariposaDrive(f)
  registerYard(nav,f,[-.728,start,.728,end],()=>approach)
  nav.rect(q,0,0,specs[2][0]-.111,specs[2][1]-.06,.063)
  for(const [left,right] of [[-2.895,-.817],[.817,10.192]])
   nav.rect(f,(left+right)/2,wallZ,right-left,.211,.055)
  nav.rect(f,5.127,2.372,1.961,.709,.071)
  nav.rect(f,9.746,1.37,1.685,.199,.05)
  nav.post(f,-2.1,10.59,.214)
  return
 }
 if(!('rear' in frame))return
 const {f,rear}=frame
 const g=f.sub(5.12672,2.00730,.01943)
 fireplace(g,l)
 for(const s of [-1,1]){
  const x=s*2.268
  sash(g,x,2.218,.023,.746,1.477,1,iron,l,1,0x808989,false)
  g.box(x,1.418,.084,.927,.071,.213,0xba7851,M.TILE)
  if(l){
   wood(g,x,2.547,.087,.733,.043,.062,iron)
   wood(g,x,2.22,.087,.037,1.474,.062,iron)
  }
 }
 // The pointed end of the roof projects over the stepped chimney.
 for(const s of [-1,1]){
  g.beam([0,4.744,.327],[s*4.186,3.763,.327],.085,.212,oxide,M.TILE)
  if(l===2)for(let j=1;j<24;j++){
   const x=s*.173*j,h=4.77-.234*Math.abs(x)
   g.pipe([x,h,.424],[x,h,-.032],.055,terracotta,M.TILE,.064,7)
  }
 }
 // Deep porch. The shadow falls on the door a metre behind the reveal.
 vault(f,0,2.051,.175,1.902,.953,.282,plaster,l===2?24:12,.791)
 doorLight(rear,0,threshold,0x674132,0x80513a,l,0)
 archTiles(f,l)
 f.box(-.694,2.082,-.49,.064,.532,.108,iron,M.IRON)
 f.box(0,patio*.5+.02,stepZ/2,walkWidth,patio-.035,stepZ+.056,brick,M.BRICKWALK)
 f.flat(0,patio+.009,stepZ/2,walkWidth+.02,stepZ+.078,brick,M.BRICKWALK)
 // A pale, tile-capped wall stops just short of the shared sidewalk.
 for(const [a,b] of [[-2.895,-.817],[.817,10.192]]){
  f.box((a+b)/2,.573,wallZ,b-a,1.013,.211,plaster,M.STUCCO,15)
  f.box((a+b)/2,1.103,wallZ,b-a+.064,.061,.272,terracotta,M.TILE)
  if(l===2)for(let x=a+.317;x<b;x+=.327)f.box(x,1.127,wallZ,.012,.018,.267,0x7f4c35,M.STONE)
 }
 f.box(9.771,1.134,1.37,1.679,2.164,.18,plaster,M.STUCCO)
 f.box(9.63,1.103,1.478,1.141,2.062,.073,ink,M.PLANK)
 // The brick path continues from the courtyard stairs to the public walk.
 f.box(0,approach-.032,(start+end)/2,1.456,.064,end-start,brick,M.BRICKWALK)
 if(!l)return
 for(const s of [-1,1]){
  f.flat(s*.668,.151,(start+end)/2,.109,end-start,0x804533,M.BRICKWALK)
  if(l===2)for(let z=start+.227;z<end;z+=.227)
   f.flat(s*.668,.154,z,.11,.009,0xc19276,M.STONE)
 }
 verge(f,l,r)
 // The wall retains a strip of dry garden. Several separate creepers grow
 // from the low, street-facing bed and reach the clay coping.
 f.flat(5.479,.159,4.246,9.319,3.126,0x92714f,M.SOIL)
 f.flat(5.508,.122,7.021,9.412,1.945,0xb59972,M.SOIL)
 for(const [x,h,t] of [[1.31,.96,.23],[2.143,1.24,-.182],[3.636,.977,.091],
                        [5.691,1.123,.336],[7.244,1.052,-.137],[9.052,1.302,.159]]){
  bush(f,x,.149,r.b(5.056,5.46),r.b(.372,.59),r.b(.83,1.363),olive,r,l)
  climber(f,x,h,t,l,r)
 }
 for(const x of [1.532,8.083]){
  bush(f,x,.166,3.46,.711,2.118,0x819061,r,l)
  if(l===2)for(let j=0;j<7;j++){
   const a=pi*j/3.5
   f.pipe([x,.154,3.46],[x+cos(a)*.506,1.433,3.46+sin(a)*.548],.026,0x8a7660,M.BARK,.012,5)
  }
 }
 if(l===2){
  for(let j=0;j<44;j++)tuft(f,r.b(1.034,9.783),.172,r.b(3.442,5.49),r.b(.279,.498),r.b(.476,.983),r.pick([0xafab52,olive,0x6c8562]),r)
  pots(f,-1.184,.726,r,l,1,0,.131)
  sconce(f,-1.093,2.358,.08,l)
 }
}

/**
 * @param {Frame} f @param {number} x @param {number} h @param {number} lean
 * @param {Detail} l @param {Random} r
 */
function climber(f,x,h,lean,l,r){
 const z=wallZ+.16,c=r.pick([0x4a6128,0x607237,0x5f6e2c])
 bush(f,x,.128,z+.116,.303,.501,tint(c,.72),r,l)
 for(let k=0;k<3;k++){
  const a=(k-1)*r.b(.18,.43)+lean,w=x+a,v=r.b(.634,1)*h+.162
  const p=z+r.b(.021,.065)
  f.pipe([x,.146,z+.131],[w,v,p],.012,0x73634f,M.BARK,.006,4)
  for(let j=1;j<4;j++){
   const u=(j+r.b(.18,.731))*.269
   bush(f,x+a*u,.127+(v-.154)*u,p,.161+r.b(-.046,.063),r.b(.245,.462),tint(c,r.b(.817,1.243)),r,l)
  }
  if(l===2&&v>1.05)
   bush(f,w,1.019,wallZ+.017,.274,.342,tint(c,1.128),r,l)
 }
}

/** @param {Frame} f @param {Detail} l @param {Random} r */
function verge(f,l,r){
 // Parallel to the Mariposa curb. The house is skewed by just over two degrees.
 const q=f.sub(-2.1,10.59,-pi/2-f.a+.002)
 q.flat(5.82,.116,-.293,12.861,1.733,0x745035,M.SOIL)
 hydrant(q.sub(0,0,-.052,.117),l,9)
 for(const [x,z,d,c] of [[2.482,.117,.392,0xa18a3d],[3.38,-.243,.33,0x886233],
                       [6.261,.084,.53,0x899852],[9.632,-.098,.462,0xb6ad47],[11.314,.142,.322,0x919548]]){
  if(l===2)strapLeaves(q,x,.117,z,1.074*d,d,c,r)
  else tuft(q,x,.117,z,d,d,c,r)
 }
 agave(q,l,3.956,.117,-.066,.278,0x82997b,r)
 if(l===2)for(let i=0;i<39;i++)
  q.ball(r.b(.463,12.099),.115,r.b(-.463,.438),r.b(.018,.06),r.pick([0x6c5544,0x866c51,0x3f372a]),M.BARK,.018,.034,4)
}
