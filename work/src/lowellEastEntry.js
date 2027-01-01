// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Obstacles} from './obstacles.js' */
/** @import {Detail, Material} from '../types/geometry.js' */
import {M,rng,pi,tint} from './palette.js'
import {paths,plot,front,east,northWalk,eastWalk,sill,entry,drive,ivory,cream,flint,clinker,stone,shutter,oak,espresso,copper,iron} from './lowellEastPlan.js'

const base=plot(null),left=entry-.687,right=entry+.687
const near=drive-2.177,far=drive+2.177
// Flare at the foot of the garden path. The two clipped beds sit in
// its return corners. Back edges follow the surveyed sidewalk taper.
paths.put(base,[entry-1.239,northWalk(entry-1.239)-.005,entry+1.239,northWalk(entry+1.239)-.005,
 entry+1.233,-6.234,right,-6.142,right,-.495,left,-.495,left,-6.142,entry-1.233,-6.234],
 .153,clinker,M.BRICKWALK,.087,0)
/**
 * @param {number} x @param {number} z @param {number} X @param {number} Z
 * @param {number} y @param {number} bottom @param {number} skip
 * @param {number} [c] @param {Material} [m]
 */
function slab(x,z,X,Z,y,bottom,skip,c=clinker,m=M.BRICKWALK){
 paths.put(base,[x,z,X,z,X,Z,x,Z],y,c,m,bottom,skip)
}
const steps=[[-.494,-.13,.288],[-.13,.241,.423],[.241,1.752,sill]]
for(const [i,[z,Z,y]] of steps.entries())
 slab(entry-.86,z,entry+.864,Z,y,i?steps[i-1][2]:.128,2)
paths.put(base,[19.697,16.327,21.523,16.32,eastWalk(near)+.004,near,eastWalk(far)+.004,far,
 21.527,20.804,19.697,20.794],.149,stone,M.CONCRETE,.064,2)
// Side doorway reached by a short stair with an iron rail.
slab(19.756,15.239,21.259,16.324,.153,.061,2,stone,M.CONCRETE)
slab(19.632,15.211,20.018,16.316,.294,.146,3,flint,M.STONE)
slab(18.959,15.208,19.632,16.316,.432,.167,3,stone,M.STONE)
slab(6.25,9.961,8.526,12.745,.153,.081,0,0xbc8566,M.BRICKWALK)
slab(8.526,10.384,10.337,11.239,.149,.082,3,0xba815f,M.BRICKWALK)

/** @param {Frame} f @param {Detail} l */
function paving(f,l){
 if(!l)return
 // Individual soldier-course edges frame the alternating brick bond.
 const R=rng(49073)
 for(const s of [-1,1])for(let i=0;i<27;i++){
  f.flat(entry+s*.622,.158,-6.127+(i+.5)*.208,.124,.198,tint(clinker,R.b(.81,1.14)),M.STONE)
 }
 for(const [z,,y] of steps){
  for(let j=0;j<15;j++)
   f.box(entry+(j-7)*.114,y-.015,z+.049,.109,.038,.121,tint(clinker,R.b(.85,1.19)),M.BRICK,31)
 }
 for(const x of [21.541,23.61])f.flat(x,.153,drive,.015,4.292,flint,M.AGGREGATE)
 f.flat(22.43,.154,drive,5.264,.012,0x857962,M.AGGREGATE)
 for(const s of [-1,1]){
  const q=f.sub(21.376,drive+s*2.134,s*.026)
  q.flat(0,.156,0,3.136,.051,0xb1a38c,M.PEBBLE)
 }
 f.flat(7.44,.158,11.223,2.166,.027,0x906e5d,M.BRICK)
}
/** @param {Frame} f @param {Detail} l */
function lamp(f,l){
 f.front(0,0,.024,.136,.206,espresso,M.METAL)
 f.box(0,.024,.108,.089,.084,.167,iron,M.METAL)
 f.pole(0,.187,-.102,.149,.037,0xffdd96,M.GLOW,.053,8)
 f.pole(0,.187,.048,.072,.138,shutter,M.METAL,.047,8)
 if(!l)return
 f.pole(0,.187,-.139,.034,.068,copper,M.METAL,.093,8)
 for(const s of [-1,1])f.pole(s*.073,.212,-.111,.159,.008,iron,M.METAL,.009,5)
}
/**
 * @param {Frame} q @param {Detail} l @param {number} y @param {number} w
 * @param {number} h @param {number} hue
 */
function door(q,l,y,w,h,hue){
 const u=y+h/2
 q.front(0,u,.012,w+.214,h+.055,espresso,M.MATTE)
 q.front(0,u,.034,w,h,hue,M.HEARTWOOD)
 for(const s of [-1,1])q.box(s*(w/2+.065),u,.09,.112,h+.112,.139,ivory,M.PLANK,13)
 q.box(0,y+h+.084,.091,w+.293,.119,.169,ivory,M.PLANK,61)
 q.box(0,y+.009,.107,w+.111,.037,.192,flint,M.STONE,61)
 for(const i of [-1,1]){
  const x=i*w*.225
  for(const [b,t] of [[.109,.432],[.546,.926]]){
   const width=w*.358,H=h*(t-b),v=y+h*(t+b)/2
   q.front(x,v,.043,width,H,tint(hue,.673),M.PLANK)
   q.front(x,v,.05,width-.057,H-.064,tint(hue,1.16),M.HEARTWOOD)
   if(!l)continue
   for(const s of [-1,1]){
    q.box(x+s*width*.5,v,.058,.023,H+.019,.035,tint(hue,1.348),M.PLANK,13)
    q.box(x,v+s*H*.5,.054,width-.019,.025,.035,oak,M.PLANK,49)
   }
  }
 }
 q.box(.407*w,y+1.04,.071,.074,.228,.044,copper,M.METAL,61)
 q.ball(.408*w,y+1.007,.133,.041,copper,M.METAL)
 if(l){
  q.disk(.407*w,y+1.093,.096,.031,.031,espresso,M.METAL,8)
  q.box(0,y+.993,.074,.281,.076,.052,copper,M.METAL,61)
  q.front(0,y+.988,.104,.232,.022,espresso,M.METAL)
 }
}
/** @param {Frame} f @param {Detail} l */
function doubleDoors(f,l){
 const q=east(f,19.721,drive)
 q.front(0,1.272,.017,4.477,2.246,espresso,M.MATTE)
 for(const d of [-1,1]){
  const x=d*1.096
  q.front(x,1.249,.029,2.097,2.184,stone,M.PLANK)
  for(let i=0;i<5;i++){
   const y=.377+i*.431
   q.box(x,y,.049,2.088,.417,.037,cream,M.PLANK,61)
   if(!l)continue
   for(let j=0;j<4;j++){
    const u=x+(j-1.5)*.479
    q.front(u,y,.074,.403,.284,eaveTone,M.PLANK)
    q.box(u,y,.088,.367,.248,.027,0xe0d7c4,M.PLANK,61)
   }
  }
  q.box(x,.162,.069,2.095,.036,.076,0x554c42,M.METAL,61)
  if(l)q.box(x,.744,.117,.145,.027,.034,0x60554a,M.METAL)
 }
 for(const u of [-2.194,0,2.194])q.box(u,1.243,.097,.103,2.191,.153,ivory,M.PLANK,13)
 q.box(0,2.393,.102,4.511,.116,.193,eaveTone,M.PLANK,61)
 q.front(0,2.473,.014,4.428,.039,flint,M.PLANK)
 // The little side entrance is set back from the face of the doors.
 door(east(f,18.971,15.721),l,.432,.789,1.999,oak)
 lamp(q.sub(2.208,0,0,1.899),l)
 const z=15.174
 for(const [x,y,h] of [[19.082,.431,.884],[19.569,.431,.873],[20.216,.152,.903]])
  f.pole(x,z,y,h,.018,iron,M.METAL,.018,6,false)
 if(l)for(let i=1;i<7;i++){
  const x=19.082+i*.162
  f.pole(x,z,x<19.632?.431:x<20.018?.29:.152,x<19.632?.857:.918,.0097,iron,M.METAL,.0097,5,false)
 }
 f.beam([19.057,1.319,z],[19.568,1.319,z],.051,.038,iron,M.METAL)
 f.beam([19.568,1.319,z],[20.337,1.012,z],.052,.038,iron,M.METAL)
}
const eaveTone=0xbaaf9c
/** @param {Frame} f @param {Detail} l */
export function entrances(f,l){
 paving(f,l)
 door(front(f,entry,1.751),l,sill,.98,2.193,espresso)
 lamp(front(f,15.469,1.291).sub(0,0,0,2.346),l)
 // Tall pot against the recessed reveal, next to the dark timber door.
 const q=f.sub(13.693,1.071,pi)
 q.pole(0,0,sill,.447,.101,0x604c40,M.STONE,.155,10,'end')
 q.pole(0,0,.948,.079,.167,0x826953,M.STONE,.173,10)
 q.pole(0,0,.995,.451,.027,0x77543f,M.BARK,.015)
 for(const [y,r] of [[1.224,.162],[1.469,.129]])q.ball(0,y,0,r,0x3c582c,M.SHRUB,r*1.175,r,10)
 doubleDoors(f,l)
}
/** @param {Obstacles} g */
export function entryWalls(g){
 g.post(base,13.693,1.071,.144)
 g.wall(839.07,1715.174,840.339,1715.174,.034)
}
