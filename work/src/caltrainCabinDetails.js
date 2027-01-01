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
 * @param {number} rad @param {number} [color]
 */
export function gasket(f,x,y,z,w,h,rad,color=rubber){
 const b=f.b
 // A rounded gasket runs just inside the rectangular steel opening.
 for(const u of [-1,1])for(const v of [-1,1]){
  const end=f.p(x+u*(w/2+.003),y+v*(h/2+.003),z)
  const arc=(/** @type {number} */ t)=>f.p(x+u*(w/2-rad+rad*cos(t)),y+v*(h/2-rad+rad*sin(t)),z)
  let p=arc(0)
  for(let i=1;i<=4;i++){
   const q=arc(pi*.125*i)
   if(u===v)b.tri(end,q,p,color,M.MATTE)
   else b.tri(end,p,q,color,M.MATTE)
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
 gasket(insideFace,-j,1.846,-1.533,.539,1.172,.118,0xebe9e3)
 gasket(q,j,1.846,1.585,.539,1.172,.118,0xf2f2ef)
}
export const cabinetLip=.012
/** @param {Frame} q @param {number} low @param {number} door */
export function vestibuleTrim(q,low,door){
 const face=q.sub(low,0,pi/2,-.19)
 const cabinet=face.sub(.69,cabinetLip)
 // A narrow gasket and a stamped inspection cover ahead of the
 // cabinet skin. The grille, latches and screws all sit on the cover.
 cabinet.box(0,1.055,.004,1.162,.543,.012,0x838687,M.METAL)
 cabinet.box(0,1.055,.011,1.145,.528,.009,0xbdbeb7,M.MATTE)
 cabinet.front(0,1.216,.018,.45,.026,0x8e9190)
 for(let j=0;j<8;j++){
  const y=.889+j*.018
  cabinet.front(0,y,.018,.227,.009,0x555d60)
  cabinet.box(0,y+.006,.019,.229,.004,.009,steel,M.METAL)
 }
 for(const u of [-1,1])for(const s of [-1,1]){
  cabinet.disk(.54*u,1.055+.226*s,.018,.007,.007,steel,M.METAL,9)
  cabinet.front(.54*u,1.055+.226*s,.019,.008,.002,trim)
 }
 cabinet.box(0,2.011,.002,.329,.072,.009,0xf2eddf)
 sign(cabinet,0,2.011,.009,.296,.038,'STAIRWAY',trim,'Narrow',655,2)
 for(const u of [-1,1]){
  const x=u*.181
  cabinet.pipe([x,1.357,.046],[x,1.819,.046],.014,steel,M.CHROME,.014,10)
  for(const y of [1.357,1.819]){
   cabinet.pipe([x,y,0],[x,y,.046],.014,steel,M.CHROME,.014,10)
   cabinet.disk(x,y,.003,.022,.022,steel,M.METAL,12)
  }
 }
 cabinet.box(.017,1.628,.003,.282,.334,.01,0xe4dfcd)
 // The red emergency handle and its light-colored instruction bezel sit
 // on the narrow equipment panel at the right of the doorway.
 const release=face.sub(1.141,.044)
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

// Viewed from the last row on the upper level. The glass in this
// narrow cabinet has its own pocket behind the raised black seal.
/** @param {Frame} q @param {number} low @param {number} high */
export function stairCasework(q,low,high){
 const span=high-low,at=(high+low)*.5
 const ivory=0xe8e5df,edge=0xb1b0ac
 // The return flight tucks in against the outer wall. Leave the
 // headroom above the top tread open all the way to the centreline.
 q.box(at,3.417,1.235,span,2.182,.228,ivory,M.CABIN)
 q.box(at,2.1955,1.243,span,.261,.212,inside,M.CABIN)
 q.box(at,4.317,1.084,span,.461,.074,ivory,M.CABIN)
 q.beam([low+.006,4.505,1.042],[high-.006,4.505,1.042],.048,.11,edge,M.METAL)
 const side=q.sub(at,1.12,pi)
 for(const y of [3.474,4.227])side.front(0,y,.002,span-.04,.009,edge)
 for(const s of [-1,1]){
  side.front(.859*s,3.245,.004,.009,1.599,edge)
  for(const y of [3.349,4.051])side.disk(.817*s,y,.007,.011,.011,steel,M.METAL,8)
 }
 // The equipment panel faces back into the saloon.
 const f=q.sub(low,1.188,pi/2,3.743)
 f.box(0,.023,.131,.316,.746,.28,ivory,M.CABIN)
 f.box(0,.005,.27,.31,.73,.032,edge,M.METAL)
 for(const s of [-1,1]){
  f.box(s*.134,0,.347,.073,.718,.123,ivory,M.CABIN)
  f.box(0,s*.309,.347,.195,.109,.123,ivory,M.CABIN)
  f.front(s*.134,0,.411,.056,.684,0xf1efe9,M.CABIN)
  f.front(0,s*.3,.411,.212,.088,0xf1efe9,M.CABIN)
 }
 f.front(0,.005,.289,.297,.716,0xf1efe9,M.CABIN)
 f.disk(0,.309,.418,.015,.015,steel,M.METAL,11)
 f.box(0,-.363,.207,.35,.019,.432,steel,M.METAL)
 for(const s of [-1,1]){
  f.front(s*.109,0,.414,.026,.519,rubber,M.MATTE)
  f.front(0,s*.269,.414,.192,.028,rubber,M.MATTE)
 }
 gasket(f,0,0,.417,.241,.557,.115,0xf1efe9)
 f.front(0,0,.297,.19,.508,0x393334,M.MATTE)
 gasket(f,0,0,.413,.196,.516,.092)
 f.pole(.009,.328,-.228,.269,.065,0x94231d,M.METAL,.065,14)
 f.pole(.009,.328,.041,.037,.064,0x7c241f,M.METAL,.021,14)
 f.box(.004,.088,.342,.118,.025,.032,steel,M.METAL)
 f.pipe([-.04,.088,.343],[-.064,-.108,.368],.012,rubber,M.MATTE,.012,7)
 f.front(.01,-.088,.397,.071,.123,0xf0ddbd)
 tintedPane(f,0,0,.402,.188,.496,.206)
 f.front(0,.051,.404,.118,.107,0xbe3123)
 f.front(0,.051,.405,.112,.101,0xfff1d5)
 f.front(0,.051,.406,.094,.088,0xbc3023)
 f.front(0,.042,.407,.024,.044,0xfff1d5)
 f.front(.011,.077,.407,.045,.012,0xfff1d5)
}
