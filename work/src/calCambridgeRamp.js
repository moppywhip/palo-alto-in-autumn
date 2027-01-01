// @ts-check
// Cambridge Place, east end. The concrete entry runs downhill, under
// the second floor, beside a narrow brick-framed service opening.
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {M,pi} from './palette.js'
import {sign} from './atlas.js'
import {atAsh} from './calAshPlan.js'
import {left,right,lip,toe} from './calCambridgePit.js'

export const doorZ=-109.829,garageStop=-119.763
const middle=(left+right)/2,shadow=0x413e3a,metal=0x494841
const breakZ=-110.183,grade=.173,drop=.17
/** @param {number} z */
function rampY(z){return grade+drop*Math.min(0,z-breakZ)}
/** @param {number} x @param {number} z */
export function rampLevel(x,z){
 const [u,v]=atAsh(x,z)
 if(u<left||u>right||v>lip||v<toe)return null
 return rampY(v)
}
/** @param {Frame} f @param {Detail} l */
function slope(f,l){
 const w=right-left
 for(const [a,b]of [[lip,breakZ],[breakZ,-113.613],[-113.613,-117.11],[-117.11,toe]]){
  const va=rampY(a),vb=rampY(b)
  f.b.quad(f.p(left,va,a),f.p(right,va,a),f.p(right,vb,b),f.p(left,vb,b),
   b===breakZ?0xd2b895:0xb1997f,M.CONCRETE,null,null,b===breakZ?1:[.71,.69,.346,.318])
  if(!l)continue
  f.beam([middle,va+.001,a],[middle,vb+.001,b],.017,.009,0x706658,M.MATTE)
  if(b!==toe)f.flat(middle,vb+.004,b,w,.016,0x665e53,M.MATTE)
 }
 // Grated drain and lid in the sloping apron, just off Cambridge.
 f.box(middle,.174,-109.676,.431,.039,.314,shadow,M.IRON,31)
 if(l===2)for(let i=-4;i<=4;i++)f.box(middle+i*.046,.195,-109.678,.017,.014,.298,metal,M.IRON,31)
}
/** @param {Frame} f @param {Detail} l */
function grill(f,l){
 const u=f.sub(middle,garageStop),y=rampY(garageStop),h=2.553
 u.front(0,y+h*.518,-.526,5.718,h+.191,0x292923,M.IRON)
 for(const s of [-1,1]){
  u.box(s*2.697,y+h/2,0,.17,h+.06,.13,metal,M.METAL)
  u.box(s*1.332,y+.19,.013,2.612,.372,.074,0x5d5950,M.IRON)
 }
 u.box(0,y+h/2,.007,.062,h,.136,metal,M.METAL)
 u.box(0,(y+h+2.932)/2,-.159,5.613,2.952-(y+h),.345,shadow,M.CONCRETE)
 u.box(0,y+h,.126,5.65,.171,.172,0x71695c,M.METAL)
 if(!l)return
 for(let i=-14;i<=14;i++)u.box(i*.185,y+1.321,.021,.029,2.391,.037,0x767064,M.IRON,31)
 for(let i=0;i<6;i++)u.box(0,y+.426+i*.388,.058,5.462,.033,.029,0x706859,M.IRON,31)
 u.box(-.991,y+1.57,.083,.54,.371,.041,0xcabfac,M.METAL)
 sign(u,-.991,y+1.637,.108,.46,.089,'PRIVATE',0x962f28,'Sans',720,4)
 sign(u,-.991,y+1.528,.108,.439,.073,'PARKING',shadow)
}
/** @param {Frame} f @param {Detail} l */
export function ramp(f,l){
 slope(f,l)
 const a=doorZ-.569,top=2.861
 // Side returns stop inside the ramp excavation.
 for(let s of [-1,1]){
  const p=f.sub(s>0?right-.023:left+.024,(toe+a)/2,s*pi/2)
  p.front(0,.461,0,a-toe,4.948,0x867567,M.CONCRETE,null,[.36,.39,.67,.61])
  p.box(0,1.334,-.075,a-toe,.146,.221,0x756452,M.METAL,17)
  if(l){
   for(const d of [-2.311,1.365]){
    p.box(d,1.713,.027,.455,.383,.033,0xbeb3a2,M.METAL)
    sign(p,d,1.767,.052,.368,.097,'PRIVATE',0xa33931)
    sign(p,d,1.648,.052,.323,.077,'PARKING',0x403c34)
   }
   p.beam([-4.62,2.034,.136],[4.58,2.034,.136],.032,.03,0x75695f,M.METAL)
  }
 }
 f.box(middle,top+.082,(doorZ+toe)/2,right-left+.149,.168,doorZ-toe,0x866f5b,M.CONCRETE,32)
 for(const z of [-111.077,-115.263,-118.611]){
  f.box(middle,2.751,z,5.623,.249,.323,0x706455,M.CONCRETE,47)
  f.box(middle,2.588,z,1.451,.083,.142,metal,M.METAL,31)
  f.box(middle,2.537,z,1.338,.036,.124,0xe6d1ad,M.GLOW,47)
 }
 // Returns at the street line and the half-width sash at far left.
 for(const [x,a,w]of [[145.736,pi/2,1.539],[152.071,-pi/2,.637]]){
  const t=f.sub(x,doorZ-w/2,a)
  t.front(0,1.417,0,w,2.971,0x904d37,M.BRICK)
 }
 f.front(146.125,1.412,-111.33,.791,2.921,0x795043,M.BRICK)
 f.sub(146.499,doorZ-.775,pi/2).front(0,.801,0,1.542,4.09,0x824c37,M.BRICK)
 f.box(146.062,.182,doorZ-.777,.727,.063,1.541,0xb99979,M.CONCRETE)
 grill(f,l)
 if(!l)return
 const post=f.sub(152.456,doorZ)
 post.pipe([0,2.703,-.021],[0,2.703,.109],.101,metal,M.METAL)
 post.ball(0,2.701,.124,.119,0xf6efd9,M.GLOW,.116,.099,8)
 post.pipe([0,.868,-.02],[0,.868,.116],.151,0x95432e,M.METAL,.132,10)
 post.disk(0,.868,.119,.081,.081,0x713521,M.METAL,9)
 post.pole(0,.041,.149,.407,.024,0xba9363,M.METAL)
 post.box(0,.517,.054,.137,.146,.123,0x98664d,M.METAL)
}
