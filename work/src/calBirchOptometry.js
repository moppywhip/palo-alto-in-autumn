// @ts-check
// 2307 Birch. The two eaves turn independently around the recessed
// glazed corner. The three banks of high windows continue east above
// the long Cambridge wall toward the glass blocks by the garage.
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,tint} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {glazing,entry,tracklights} from './display.js'
import {outline} from './calAshPlan.js'
import {chair} from './calAshPatios.js'
import {units} from './calAshMasonry.js'

const x0=123.18,north=-91.73,east=147.808
export const join=-78.89
const front=124.327,corner=-90.488,divider=129.54,turn=-85.41
const wall=0xe7e1d4,ivory=0xf0ece1,eave=0xeae6d9,flashing=0xb5b3a9
const oak=0x966650,mortar=0xc6bca6,blue=0x344c54,frame=0xeeeade
const pierU=123.01,pierV=-91.944

/** @param {Placement} f @param {Obstacles} g */
export function opticsWalls(f,g){
 outline(g,f,[front,corner,divider,corner,divider,north,east,north,east,join,
  123.723,join,123.723,-80.498,x0,-80.498,x0,turn,front,turn])
 g.rect(f,pierU,pierV,.963,.955,.029)
}

/** @param {Frame} q @param {Detail} l @param {number} w @param {number} count */
function ribbon(q,l,w,count){
 const span=w/count
 q.box(0,3.133,-.088,w,.951,.159,mortar,M.STUCCO,3)
 for(let i=0;i<count;i++){
  const u=-w/2+span*(i+.5)
  q.box(u,3.114,.016,span-.104,.676,.032,frame,M.METAL,61)
  q.front(u,3.119,.036,span-.169,.623,tint(blue,.86+(i%3)*.042),M.GLASS)
  if(!l)continue
  q.box(u,3.119,.061,.035,.645,.044,ivory,M.METAL)
  q.box(u,3.132,.053,span-.138,.033,.039,frame,M.METAL)
 }
 q.box(0,2.735,.033,w-.141,.117,.184,ivory,M.STONE)
}
/** @param {Frame} f @param {Detail} l */
function clerestory(f,l){
 for(const [a,b,count] of [[x0,129.582,4],[130.072,134.193,3],[134.586,141.224,5]]){
  ribbon(f.sub((a+b)/2,north,pi),l,b-a,count)
 }
 for(const [a,b]of [[129.582,130.072],[134.193,134.586]]){
  f.box((a+b)/2,3.136,north+.046,b-a,.932,.181,wall,M.STUCCO,3)
 }
 for(const [a,b,count] of [[north,-86.424,4],[-86.055,-81.955,3]]){
  ribbon(f.sub(x0,(a+b)/2,pi/2),l,b-a,count)
 }
 f.box(x0+.051,3.142,-86.239,.151,1.072,.382,wall,M.STUCCO,12)
 f.box(x0+.103,3.151,-80.429,.196,1.096,3.064,wall,M.STUCCO,13)
 // The stepped soffit casts separate shadows over the high windows
 // and the terracotta paving under the lower return.
 f.box(126.123,2.543,-86.946,7.717,.282,11.824,eave,M.STUCCO)
 f.box(126.122,2.668,-86.946,7.772,.062,11.867,ivory,M.METAL)
 f.box(123.052,2.598,-83.706,1.913,.184,4.257,eave,M.STUCCO)
 f.box(132.713,3.779,-85.96,20.197,.327,14.181,wall,M.STUCCO)
 f.box(132.721,3.94,-85.973,20.253,.056,14.242,eave,M.METAL)
 f.box(132.726,3.861,-85.972,20.266,.044,14.214,flashing,M.METAL)
 f.box(145.274,3.658,-85.298,5.084,.421,12.867,wall,M.STUCCO)
 f.box(145.275,3.889,-85.286,5.133,.082,12.936,flashing,M.METAL)
 if(l)for(const [x,z]of [[123.409,-89.473],[127.05,-91.564],[123.64,-86.954]]){
  f.pole(x,z,2.381,.036,.099,0xffedce,M.GLOW,.104,10)
 }
}
/** @param {Frame} f @param {Detail} l */
function blockWall(f,l){
 const q=f.sub(east,north,pi),w=east-divider
 q.box(w/2,1.349,-.099,w,2.627,.198,wall,M.STUCCO,1)
 q.box(3.294,3.104,-.112,6.588,.998,.214,wall,M.STUCCO,3)
 q.box(2.487,3.863,-.094,4.974,.129,.231,eave,M.STONE)
 // An inset matrix of glass bricks. The isolated blocks and projecting
 // bands step down together from the last clerestory.
 q.box(1.423,1.105,.032,1.469,2.01,.07,mortar,M.STONE)
 if(!l)q.front(1.423,1.105,.069,1.367,1.957,0x657472,M.GLASS)
 else for(let j=0;j<10;j++)for(let i=0;i<7;i++){
  const x=.844+i*.193,y=.241+j*.192
  q.front(x,y,.072,.179,.18,tint(0x7b8985,.826+.076*((i*11+j*3)%5)),M.GLASS)
  if(l===2)q.front(x-.047,y+.05,.077,.025,.051,0xb0b8af,M.CHROME)
 }
 for(const [start,n,y]of [[.798,10,2.583],[2.802,1,2.036],[2.802,6,1.485],[5.307,1,.969]]){
  for(let j=0;j<n;j++){
   const x=start+j*.501
   q.front(x,y,.005,.236,.236,mortar,M.STONE)
   q.front(x,y,.009,.198,.196,0x657674,M.GLASS)
   if(l)q.box(x,y-.115,.023,.247,.029,.063,ivory,M.STONE)
  }
 }
 for(let j=0;j<4;j++){
  const start=5.434+j*.323,y=1.718+.242*j,end=10.838+.236*j
  q.box((start+end)/2,y,.047,end-start,.079,.116,tint(wall,1.034),M.STONE)
  q.box(end,.5*(y+.122),.041,.077,y-.116,.106,eave,M.STUCCO,15)
 }
 q.box(12.622,2.226,.018,.297,.154,.092,0x9a4441,M.METAL)
}
// The cabinet spans 2.27 m. Twelve frames leave a small gap either
// side of each 14 cm pair. Vary the rim, lens shape and shelf shadow.
const rack=()=>pic('Birch optical 84 frame tray',888,448,
 /** @param {CanvasRenderingContext2D} c */
 c=>{
  c.fillStyle='#e7dfd1';c.fillRect(0,0,888,448)
  for(let y=0;y<7;y++)for(let j=0;j<12;j++){
   c.save();c.translate(37+74*j,39+y*64);c.scale(.486,.486)
   c.fillStyle='#c7bba9';c.fillRect(-77,27,155,9)
   c.fillStyle='#958c80';c.fillRect(-77,29,155,2)
   c.lineWidth=4.4+(j+y)%3
   c.strokeStyle=['#352d24','#8b4b32','#31282e','#835f5a','#294043','#706348','#ad8747'][(j+2*y)%7]
   const depth=13+4*((j+3*y)%3),corner=(y+j)%4===1?-12:-7
   c.beginPath()
   for(let s of [-1,1]){
    c.moveTo(s*7,-2)
    c.bezierCurveTo(s*9,-16,s*53,corner-6,s*58,corner)
    c.bezierCurveTo(s*58,11,s*46,depth,s*23,depth-4)
    c.quadraticCurveTo(s*12,depth-6,s*7,-2)
    c.lineTo(-s*7,-2)
   }
   if((y*3+j)%5===1){c.fillStyle='#746a62';c.fill()}
   c.stroke()
   c.fillStyle='#f2ece3';c.fillRect(-46,-5,19,4);c.fillRect(19,-5,19,4)
   c.restore()
  }
 })
const officeHours=()=>pic('2307 Birch hours',194,273,
 /** @param {CanvasRenderingContext2D} c */
 c=>{
  c.fillStyle='#f7f1e1';c.fillRect(0,0,194,273)
  c.fillStyle='#244349';c.fillRect(0,0,194,49)
  textFit(c,'CAMBRIDGE',97,26,166,21,'Serif',640,'#fff9ef',2)
  for(const [i,t]of ['OPTOMETRY','MON – FRI','8:30 – 5:00','FIRST SATURDAY','9:00 – 1:00'].entries())
   textFit(c,t,97,77+i*41,174,i===3?15:19,'Sans',620,'#264449',2)
 })
const plate=()=>pic('Birch Cambridge Optometry wall',576,342,
 /** @param {CanvasRenderingContext2D} c */
 c=>{
  c.fillStyle='#f5f2ea';c.fillRect(0,0,576,342)
  c.strokeStyle='#316269';c.lineWidth=6
  c.beginPath();c.moveTo(114,153)
  c.bezierCurveTo(228,10,342,167,467,111);c.stroke()
  c.beginPath();c.arc(206,118,35,.19,pi-.22);c.stroke()
  textFit(c,'CAMBRIDGE',288,207,458,54,'Serif',515,'#2c5257',4)
  textFit(c,'OPTOMETRY',288,267,394,36,'Sans',525,'#364f55',7)
 })

/** @param {Frame} f @param {Detail} l */
function frameWall(f,l){
 f.box(0,.612,-.044,2.36,.887,.231,oak,M.PLANK)
 f.box(0,1.619,-.174,2.325,1.228,.154,mortar,M.STONE)
 f.front(0,1.627,-.091,2.269,1.136,ivory,M.SIGN,rack())
 for(const x of [-1.153,1.153])f.box(x,1.625,-.052,.051,1.245,.147,oak,M.PLANK)
 if(l===2){
  f.box(0,1.053,.012,2.407,.048,.389,0xf7eee5,M.STONE)
  for(let j=1;j<7;j++)f.box(0,1.06+j*.162,-.049,2.307,.013,.06,0xced6ca,M.CHROME)
 }
}
/** @param {Frame} f @param {Detail} l */
function inside(f,l){
 // A single room sits behind both windows. No party wall at the corner.
 f.flat(127.166,.178,-87.587,5.723,5.823,0x988575,M.STRIP_OAK)
 f.box(129.958,1.414,-87.944,.187,2.644,5.209,0xc2b7a3,M.STUCCO)
 f.box(127.084,1.419,-85.149,5.811,2.627,.166,0xcac0ad,M.STUCCO)
 for(let x of [125.811,128.307])frameWall(f.sub(x,-85.498,pi),l)
 frameWall(f.sub(129.638,-89.087,pi/2),l)
 tracklights(f,127.173,-86.281,2.371,4.61,4,l)
 tracklights(f,127.094,-89.844,2.364,4.589,4,l)
 const q=f.sub(127.272,-87.873,.062,.179)
 q.pole(0,0,0,.754,.087,flashing,M.METAL,.062,8)
 q.pole(0,0,.003,.035,.343,blue,M.METAL,.317,12)
 q.box(0,.75,0,1.754,.069,.884,0xb8855a,M.PLANK)
 for(let s of [-1,1]){
  chair(q.sub(.18*s,.771*s,s<0?.15:pi-.32),l,0x725243,'weave')
  q.sub(s*.581,-.117*s,pi*s*.5).box(0,.827,0,.171,.091,.357,ivory,M.MATTE)
 }
 for(const x of [-.39,.022,.43]){
  q.box(x,.805,.132,.319,.05,.233,0x302f32,M.MATTE)
  q.box(x,.833,.131,.291,.018,.213,0xb2a194,M.FABRIC)
  if(l===2)for(const s of [-1,1]){
   q.pole(x+.047*s,.127,.846,.008,.038,0x392424,M.CHROME,.038,8)
   q.pipe([x+.021*s,.846,.153],[x,.851,.161],.005,0x845349,M.METAL,.005,5)
  }
 }
}
/** @param {Frame} f @param {Detail} l */
function cornerGlass(f,l){
 const northPane=f.sub(divider,corner,pi),w=divider-front
 const west=f.sub(front,corner,pi/2),d=turn-corner
 // Low red plinth turns below the two square display windows.
 northPane.box(w/2,.357,-.016,w,.396,.197,oak,M.BRICK,51)
 northPane.box(w/2,.577,.034,w+.046,.082,.194,0x9b7360,M.TILE)
 west.box(.658,.361,-.017,1.316,.403,.142,oak,M.BRICK)
 west.box(4.003,.358,-.023,2.14,.396,.166,oak,M.BRICK)
 if(!l){
  northPane.front(w/2,1.494,0,w,1.88,blue,M.GLASS)
  west.front(d/2,1.302,0,d,2.239,blue,M.GLASS)
 }else{
  inside(f,l)
  glazing(northPane,w/2,w-.147,.607,2.432,2,frame,l,0,0,.091,.37)
  northPane.box(1.312,1.497,.042,2.502,.065,.096,frame,M.METAL)
  glazing(west,.676,1.201,.596,2.42,1,frame,l,-.006,0,.043,.421)
  entry(west,2.132,-.054,1.511,2.39,frame,l,null,true,2.218,.172)
  glazing(west,3.995,2.035,.553,2.419,1,frame,l,-.014,0,.066,.399)
  west.box(3.983,1.337,.027,2.05,.049,.062,frame,M.METAL)
  west.front(2.364,1.694,-.028,.267,.376,ivory,M.SIGN,officeHours())
 }
 for(const x of [.04,1.298,2.973,d-.037])west.box(x,1.293,.024,.129,2.249,.147,ivory,M.STUCCO,15)
 // The southern pier of the doorway bears the vertical street number.
 const end=f.sub(x0,turn,pi/2)
 end.box(2.461,1.361,-.564,4.925,2.508,1.128,0xcbbfae,M.STUCCO,1)
 f.box(123.747,1.353,turn+.066,1.171,2.494,.132,wall,M.STUCCO,2)
 f.box(123.452,1.823,-80.442,.553,3.522,.126,wall,M.STUCCO,1)
 f.box(123.725,1.681,-79.684,.193,3.332,1.615,wall,M.STUCCO,8)
 end.box(.113,1.281,.038,.219,2.268,.151,ivory,M.STONE)
 for(let j=0;j<4;j++)sign(end,.115,2.134-j*.293,.122,.178,.251,'2307'[j],0x303536,'Sans',555)
 for(const [x,y,w,h]of [[1.636,1.329,1.884,1.239],[3.959,1.252,1.832,1.536]]){
  end.box(x,y,.041,w,h,.101,ivory,M.STONE)
  if(x<2)end.front(x,y,.096,w-.051,h-.041,ivory,M.SIGN,plate())
  else if(l)for(let j=0;j<7;j++)for(let i=0;i<8;i++)
   end.front(x+(i-3.5)*.22,y+(j-3)*.205,.094,.203,.191,tint(0x909994,1+((i+j)%4)*.022),M.GLASS)
 }
 f.box(divider+.075,1.405,(north+corner)/2,.15,2.668,corner-north,wall,M.STUCCO,8)
 f.box(pierU,1.262,pierV,.963,2.339,.955,ivory,M.STUCCO,15)
 for(let i=0;i<5;i++){
  const y=.633+i*.384,q=f.sub(pierU-.482,pierV,pi/2)
  q.front(.108,y,.001,.229,.228,0x8d8c81,M.STONE)
  q.front(.108,y,.004,.187,.185,0x556569,M.GLASS)
  if(l)q.box(.111,y-.107,.017,.227,.027,.048,ivory,M.STONE)
 }
}
/** @param {Frame} f @param {Detail} l */
export function optometry(f,l){
 cornerGlass(f,l)
 clerestory(f,l)
 blockWall(f,l)
 f.box(east-.081,(3.542+.129)*.5,(north+join)/2,.162,3.542-.129,join-north,wall,M.STUCCO,4)
 f.box(145.231,1.793,join-.088,5.086,3.49,.176,wall,M.STUCCO,1)
 if(!l)return
 units(f,l,3.968,[[140.287,-84.981,.951,.657,.513],[140.739,-82.275,1.216,.781,.663]])
 for(let [x,z]of [[145.883,-88.201],[145.194,-88.393],[144.01,-82.918]]){
  f.pole(x,z,3.879,.376,.095,flashing,M.METAL,.094,8)
  f.pole(x,z,4.238,.075,.141,flashing,M.METAL,.13,8)
 }
}
