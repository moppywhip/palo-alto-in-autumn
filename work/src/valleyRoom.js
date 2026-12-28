// Customer area, printed bento photos, short linear fixtures and return
// air registers. This is an estimate of the dining room beyond the parts
// visible through the glass. The stone tile meets the first dark sill.
import {M,pi,sin,tint,rng} from './palette.js'
import {sign} from './atlas.js'
import {valley,half452,valleyAt,down452,valleyTables} from './university452Plan.js'
import {lunchTables} from './valleyMeals.js'
import {valleyCounter} from './valleyCounter.js'
import {valleyPrint} from './valleyArt.js'

const metal=M.METAL,wood=M.PLANK,black=0x303235,wall=0xeee2cc,oak=0xb88951
const ivory=0xfff4dc,silver=0xa6a69d,sides=[-1,1]
const extent=valley.depth,H=valley.ceiling-valley.y,W=half452
function shell(q,l){
 const w=2*W
 q.box(0,-.036,-.5*(.379+extent),w,.072,extent-.379,0xa6a096,M.STONE,16)
 const marble=0xb6aa95
 if(l){
  const rows=23,n=7,R=rng(723457)
  const h=extent-.349
  for(let j=0;j<rows;j++)for(let i=0;i<n;i++){
   q.flat(w*((i+.5)/n-.5),.001,-.366-h*(j+.5)/rows,w/n-.006,h/rows-.005,tint(marble,R.b(.936,1.032)),M.LIMESTONE)
  }
 }
 q.box(0,H+.056,-extent*.5,w+.244,.112,extent+.013,0xf0e2ce,M.STUCCO,32)
 q.front(0,H*.5,-extent,w+.037,H+.023,0xeee9d8,M.STUCCO)
 for(let s of sides){
  const side=q.sub(s*W,0,s*pi/2),D=extent-.378,x=-s*(extent+.378)*.5
  side.front(x,H*.5,0,D,H,wall,M.STUCCO)
  side.box(x,.087,.011,D,.174,.047,0x67432b,wood)
  side.box(x,.947,.004,D,.055,.059,0xa6794c,wood)
  side.box(x,H-.059,.022,D,.118,.119,0xd9d0bd,M.STONE)
  if(l)for(let j=0;j<3;j++){
   const v=side.sub(-s*(4.82+j*3.02),.039)
   v.box(0,1.914,0,.911,1.269,.092,0x4d3221,wood)
   v.front(0,1.914,.049,.859,1.225,0xfaf1db,M.MATTE)
   sign(v,0,1.914,.053,.769,1.119,valleyPrint(2*j+(s>0?1:0)))
   if(l===2){
    for(let a of sides){
     v.box(.431*a,1.92,.052,.016,1.223,.017,oak,wood)
     v.box(0,1.914+a*.614,.051,.867,.016,.017,oak,wood)
    }
   }
  }
  if(l)side.box(x,.185,.017,D,.028,.043,0x9e784a,wood)
 }
 q.flat(1.34,.006,-.923,1.374,.98,0x433b32,M.FABRIC)
 if(l)for(let j=-7;j<=7;j++)q.flat(1.34,.007,-.931+j*.059,1.265,.009,0x705d49,M.FABRIC)
}
function ceiling(q,l){
 for(let [x,d]of down452){
  const k=d<3.4||d>13.22
  q.box(x,H-.052,-d,.231,.097,.94,k?black:silver,metal)
  q.box(x,H-.102,-d,.193,.02,.903,0xffecc7,M.GLOW)
  if(l===2)for(let s of sides)q.box(x+s*.051,H-.118,-d,.013,.014,.889,0xfffbdf,M.GLOW)
 }
 for(let d of [3.221,7.102,11.281,15.463]){
  q.box(0,H-.048,-d,1.074,.078,.402,silver,metal)
  q.box(0,H-.089,-d,1.028,.039,.362,0x6c6860,metal)
  if(l)for(let j=-5;j<=5;j++)q.box(0,H-.116,-d+j*.03,1.027,.02,.014,0xd8cfc2,metal)
 }
 q.box(0,H-.147,-13.972,2*W,.294,.296,0xefe2c8,M.STUCCO)
 const p=q.sub(1.437,-.548,pi)
 p.box(0,2.756,0,.394,.223,.082,0x312d2a,metal)
 sign(p,0,2.756,.045,.343,.147,'EXIT',0xef6546,'Sans',800,3,true)
 if(l){
  for(let j=0;j<15;j++)q.box(0,H-.012,-(j+1)*1.089,2*W-.101,.019,.024,0xdfd2bd,metal)
  for(let i=-2;i<=2;i++)q.box(i*1.021,H-.013,-extent*.5,.022,.022,extent-.331,0xeadbc5,metal)
 }
 valleyTables(q.b,(p,w,i)=>{
  const y=2.376+.044*sin(i*11)
  p.pole(0,0,y+.168,H-y-.181,.012,black,metal,.011,6)
  p.pole(0,0,y,.211,.148,0x39302b,metal,.059,11)
  p.pole(0,0,y-.008,.038,.137,0xe7b46f,metal,.112,11)
  p.pole(0,0,y-.023,.025,.121,0xffe4b1,M.GLOW,.133,10)
  if(l){
   p.pole(0,0,H-.061,.059,.074,black,metal,.069,7)
   p.pole(0,0,y+.19,.066,.031,oak,metal,.029,9)
   p.ball(0,y-.031,0,.044,ivory,M.GLOW,.041,.046,6)
  }
 })
}
export function lunchRoom(b,l){
 const f=valleyAt(b)
 shell(f,l)
 ceiling(f,l)
 lunchTables(b,l)
 valleyCounter(b,l)
}
