// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
// Lower deck fittings. Keep the prints shared by every coach to avoid
// duplicating atlas pages as the train passes a platform.
import {M,pi,sin,cos} from './palette.js'
import {tintedPane} from './shuttleCabin.js'
import {pic,sign,textFit} from './atlas.js'

const trim=0x2f363d,rubber=0x181e23,steel=0x959c9f,claret=0xb52227
const inside=0xe3dfd5
/**
 * @param {Frame} f @param {number} x @param {number} y @param {number} z @param {number} w @param {number} h
 * @param {number} rad
 */
export function gasket(f,x,y,z,w,h,rad){
 const b=f.b
 // A rounded gasket runs just inside the rectangular steel opening.
 for(const u of [-1,1])for(const v of [-1,1]){
  const end=f.p(x+u*(w/2+.003),y+v*(h/2+.003),z)
  const arc=(/** @type {number} */ t)=>f.p(x+u*(w/2-rad+rad*cos(t)),y+v*(h/2-rad+rad*sin(t)),z)
  let p=arc(0)
  for(let i=1;i<=4;i++){
   const q=arc(pi*.125*i)
   if(u===v)b.tri(end,q,p,rubber,M.MATTE)
   else b.tri(end,p,q,rubber,M.MATTE)
   p=q
  }
 }
}
function route(){
 return pic('caltrain-route-2026',396,84,(/** @type {CanvasRenderingContext2D} */ c,/** @type {number} */ w,/** @type {number} */ h)=>{
  c.fillStyle='#faf8ed';c.fillRect(0,0,w,h)
  c.fillStyle='#ba2435';c.fillRect(19,31,w-38,5)
  for(const [i,x] of [48,140,251,353].entries()){
   c.fillStyle='#ba2435';c.beginPath();c.arc(x,33,i===1||i===2?10:7,0,pi*2);c.fill()
   c.fillStyle='#fbf8ee';c.beginPath();c.arc(x,33,4,0,pi*2);c.fill()
  }
  textFit(c,'ZONE 3',197,13,98,13,'Narrow',710,'#3f505b',2)
  textFit(c,'Menlo Park',48,60,78,14,'Narrow',590,'#535358')
  textFit(c,'Palo Alto',140,60,88,18,'Sans',700,'#202b31')
  textFit(c,'California Ave',251,60,115,18,'Sans',700,'#202b31')
  textFit(c,'San Antonio',353,60,71,14,'Narrow',590,'#535358')
 })
}
function power(){
 return pic('caltrain-power',199,69,(/** @type {CanvasRenderingContext2D} */ c,/** @type {number} */ w,/** @type {number} */ h)=>{
  c.fillStyle='#264d68';c.fillRect(0,0,w,h)
  c.fillStyle='#f6f2dc';c.fillRect(12,21,29,19);c.fillRect(23,40,6,11)
  for(const x of [17,31])c.fillRect(x,12,4,15)
  textFit(c,'Power outlets',116,23,129,18,'Sans',670)
  textFit(c,'Below seats',115,45,121,16,'Sans',580)
 })
}
/** @param {Frame} q @param {Detail} l @param {number} s @param {number} door */
export function divider(q,l,s,door){
 const f=q.sub(door-.918,.886*s,-pi/2)
 f.box(0,1.021,0,.936,.634,.077,inside,M.CABIN)
 f.box(0,2.65,0,.951,.355,.11,inside,M.CABIN)
 f.box(0,1.314,0,.947,.052,.098,steel,M.METAL)
 f.box(0,.767,0,.938,.123,.079,0x8d928f,M.METAL)
 tintedPane(f,0,1.907,0,.863,1.157,.274)
 for(const side of [-1,1]){
  f.box(.43*side,1.904,0,.069,1.177,.071,inside,M.CABIN)
  f.box(.392*side,1.903,0,.026,1.173,.052,trim,M.MATTE)
  f.box(0,1.905+.567*side,0,.787,.026,.052,trim,M.MATTE)
 }
 f.pole(s*.459,.06,.704,1.887,.023,steel,M.CHROME,.023,7)
 if(l<2)return
 gasket(f,0,1.905,.004,.761,1.109,.052)
 for(const a of [0,pi]){
  const r=f.sub(0,0,a)
  r.front(0,1.44,.013,.766,.158,0xffffff,M.SIGN,route())
  r.front(0,2.279,.014,.742,.011,0x929aa1)
  for(let j=-4;j<=4;j++)r.disk(j*.082,2.24,.014,.009,.009,0xe4e5e4,M.MATTE,7)
  for(let j=0;j<4;j++)r.front(0,.901+.019*j,.042,.646,.008,0x9b9c9a)
 }
 f.sub(0,0,pi).front(0,1.125,.043,.38,.133,0xffffff,M.SIGN,power())
 f.pipe([s*.46,2.525,.049],[s*.374,2.546,.015],.024,steel,M.CHROME,.024,7)
 // Flush screws at each lower corner.
 for(const x of [-.408,.408])for(const y of [.867,1.242])f.disk(x,y,.042,.008,.008,steel,M.CHROME,7)
}
/** @param {Frame} q @param {number} j @param {number} s */
export function doorHardware(q,j,s){
 const insideFace=q.sub(0,0,pi)
 const badge=pic('cal-door-decal',144,39,(/** @type {CanvasRenderingContext2D} */ c,/** @type {number} */ w,/** @type {number} */ h)=>{
  c.fillStyle='#f9f3df';c.fillRect(0,0,w,h)
  c.strokeStyle='#b42523';c.lineWidth=3;c.strokeRect(2,2,w-4,h-4)
  textFit(c,'EXIT',w/2,h/2,104,31,'Narrow',730,'#9b2524',3)
 })
 for(const y of [.85,2.526])insideFace.front(-j,y,-1.533,.214,.058,0xffffff,M.SIGN,badge)
 const x=-j-s*.269
 insideFace.disk(x,1.099,-1.535,.056,.056,trim,M.MATTE,14)
 insideFace.disk(x,1.099,-1.533,.045,.045,0xfaf3d7,M.MATTE,14)
 insideFace.disk(x,1.099,-1.531,.034,.034,claret,M.MATTE,14)
 for(const r of [-1,1])insideFace.front(x+r*.01,1.099,-1.5305,.004,.024,0xffe8c8)
 // Both centre strips stay inside the moving-door volume.
 insideFace.front(-j+.374*s,1.602,-1.533,.026,2.084,rubber)
 gasket(insideFace,-j,1.846,-1.535,.471,1.077,.085)
 gasket(q,j,1.846,1.583,.471,1.077,.085)
}
/** @param {Frame} q @param {number} low @param {number} door */
export function vestibuleTrim(q,low,door){
 const face=q.sub(low,0,pi/2,-.19)
 const cabinet=face.sub(.69,.064)
 cabinet.front(0,2.22,.01,.329,.072,0xf2eddf)
 sign(cabinet,0,2.22,.013,.296,.038,'STAIRWAY',trim,'Narrow',655,2)
 for(const u of [-1,1]){
  cabinet.front(0,1.74+u*.647,.011,.59,.009,0x9c9a94)
  cabinet.pipe([u*.181,1.316,.034],[u*.181,1.819,.034],.014,steel,M.CHROME,.014,7)
 }
 cabinet.front(.017,1.628,.012,.282,.334,0xe4dfcd)
 cabinet.front(0,1.216,.013,.45,.026,0x8e9190)
 for(let j=0;j<8;j++)cabinet.front(0,.889+j*.018,.015,.227,.009,0x686e73)
 // The red emergency handle and its light-colored instruction bezel sit
 // on the narrow equipment panel at the right of the doorway.
 const release=face.sub(1.141,.058)
 release.box(0,2.421,0,.15,.504,.072,0xb2211c,M.METAL)
 release.front(0,2.558,.039,.117,.142,0xede0b8)
 release.front(0,2.431,.039,.076,.059,0x343838)
 release.box(0,2.422,.059,.094,.022,.034,0xc94e3b,M.METAL)
 for(let j=0;j<4;j++)release.front(0,2.543-j*.009,.042,.07,.003,trim)
 // Paired ceiling sensors and recessed LED downlights in the vestibule.
 for(const d of [-1,1]){
  q.pole(door,.321*d,2.492,.036,.068,inside,M.CABIN,.068,10)
  q.pole(door,.321*d,2.489,.012,.051,0xfff1dc,M.GLOW,.051,10)
  q.pole(door-.785,.153*d,2.472,.058,.061,inside,M.CABIN,.066,11)
  q.ball(door-.785,2.47,.153*d,.043,rubber,M.GLASS,.046,.043,9)
 }
}
