// @ts-check
import {verge} from './calCollegeVerge.js'
// 261 College. Three parallel ridges step down towards the rear bay and
// the front room. The entrance is in the return, approached from the drive.
/** @import {Batch,Frame} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,rng,tint} from './palette.js'
import {ash,site,apron,solids,wall} from './calAshPlan.js'
import {cover,infill,vent,spout,roofWindow} from './calCollegeTimber.js'
import {facet,square} from './willowApproachCraft.js'
import {pane,service} from './calAshMasonry.js'
import {sign} from './atlas.js'
import {pots} from './garden.js'
import {addGarden,gardenBounds,frontLawn} from './calCollegeGates.js'

const stucco=0xdfc89e,trim=0x365855,fascia=0x52726c,ceiling=0xad7d4c
const iron=0x373733,bronze=0xb68642,glass=0x80725f,green=0x88a847
const sand=0xb29f88,roof=0x64554e,base=.848,walk=.157
const span={x:-.078,y:5.049,left:-4.894,right:5.116,pitch:.357,front:.434,rear:-13.139}
const small={x:-1.881,y:4.372,left:-4.937,right:1.664,pitch:.368,front:2.114,rear:-1.799}
const back={x:1.212,y:4.752,left:-2.799,right:5.134,pitch:.381,front:-9.69,rear:-18.538}

/** @template {Batch|null} B @param {Frame<B>} f */
const frame=f=>f.sub(244.206,-173.683,pi-.0232)
const paths=apron(),ground=frame(ash(null))
frontLawn(paths,ground)
paths.put(ground,square(.785,.811,2.108,1.645),base,sand,M.CONCRETE)
for(let i=0;i<3;i++)paths.put(ground,square(2.012+i*.346,.733,.346,1.428),base-(i+1)*(base-walk)/4,
 0xbca992,M.CONCRETE,.122,3)
// Narrow path alongside the wing, broadening at the projecting bay.
paths.put(ground,[-4.717,-10.841,-2.124,-10.841,-2.126,-17.761,-4.468,-20.093,-4.742,-19.732],
 .169,0xbbaa95,M.CONCRETE)

/**
 * Three-light casements with high rectangular transoms. Draw the glass
 * in individual panes to keep the window reflections behind the stiles.
 * @param {Frame} f @param {Detail} l @param {number} x @param {number} w
 * @param {number} [y] @param {number} [h]
 */
function lights(f,l,x,w,y=2.12,h=1.425){
 f.box(x,y,.017,w,h,.144,trim,M.PLANK,29)
 const widths=[.242,.516,.242],inner=w-.183,top=h*.203
 let a=x-w/2+.049
 for(const k of widths){
  const u=a+inner*k/2,d=inner*k
  f.front(u,y-(top+.003)/2,.095,d,h-top-.147,glass,M.BLINDS)
  f.front(u,y+(h-top-.051)/2,.098,d,top-.049,0x758688,M.WINDOW)
  if(l===2){
   for(const s of [-1,1])f.box(u+d*.5*s,y,.105,.019,h-.034,.033,fascia,M.PLANK,29)
  }
  a+=d+.0425
 }
 if(l)f.box(x,y+h/2+.131,.071,w+.156,.177,.161,0xc4ae84,M.STUCCO,31)
}
/** @param {Frame} q @param {Detail} l @param {number} x @param {number} y @param {number} r */
function roundVent(q,l,x,y,r){
 q.disk(x,y,.018,r,r,trim,M.METAL,18)
 if(!l)return
 q.disk(x,y,.023,r*.897,r*.897,0x222525,M.IRON,18)
 for(let j=-4;j<=4;j++){
  const t=j*.18
  q.box(x,y+r*t,.032,r*Math.sqrt(.727-t*t)*2,.015,.031,0x596260,M.METAL,29)
 }
}
/** @param {Frame} q @param {Detail} l */
function entrance(q,l){
 const p=q.sub(.618,.001)
 p.box(0,1.951,.041,1.396,2.312,.15,0x344735,M.PLANK,29)
 p.box(-.119,1.91,.147,1.007,2.119,.099,green,M.PLANK,29)
 p.front(.529,2.021,.129,.213,1.866,0x796b4f,M.WINDOW)
 p.box(-.046,.862,.184,1.389,.041,.233,0x716b59,M.METAL,31)
 if(l){
  p.disk(-.117,2.544,.209,.29,.312,0x5d7430,M.PLANK)
  p.disk(-.117,2.55,.219,.243,.249,0x625d45,M.WINDOW)
  p.front(-.117,2.414,.229,.581,.306,green,M.PLANK)
  p.box(-.117,2.562,.239,.563,.037,.031,0x74863a,M.PLANK)
  for(const x of [-.318,.07]){
   p.front(x,1.672,.21,.317,1.185,0x627533,M.PLANK)
   p.front(x,1.669,.222,.278,1.144,0x839d3a,M.PLANK)
  }
  p.box(.285,1.834,.227,.086,.231,.037,iron,M.METAL)
  p.pole(.292,.296,1.792,.054,.035,bronze,M.METAL)
  p.pipe([.291,1.802,.291],[.291,1.831,.206],.021,iron,M.METAL)
  p.box(-.011,3.184,.834,1.746,.092,1.529,ceiling,M.PLANK)
  p.box(.728,3.242,.798,.152,.211,1.658,tint(ceiling,.883),M.PLANK)
  for(let i=0;i<9;i++)p.box(-.683+i*.153,3.152,.836,.016,.037,1.508,0x704f35,M.PLANK,47)
  p.pole(-.374,1.103,3.012,.127,.103,0xffcf8c,M.GLOW)
  p.pole(-.374,1.103,3.123,.027,.144,iron,M.IRON)
 }
 const rail=q.sub(0,1.416)
 for(const [x,y,b]of [[.677,1.731,base],[1.768,1.731,base],[2.956,1.146,walk]]){
  rail.pole(x,0,b-.013,y-b+.017,.027,trim,M.METAL)
  rail.pole(x,0,b-.012,.075,.05,iron,M.IRON)
 }
 rail.pipe([.674,1.736,0],[1.807,1.736,0],.028,trim,M.METAL)
 rail.pipe([1.8,1.736,0],[2.96,1.147,0],.028,trim,M.METAL)
 rail.pipe([.678,1.733,.022],[.678,1.733,-.747],.028,trim,M.METAL)
 rail.pole(.678,-.737,base-.021,.923,.028,trim,M.METAL)
 // The metal number plate is beside the window above a white letterbox.
 q.box(4.115,2.824,.027,.519,.198,.064,iron,M.METAL,29)
 q.box(4.145,1.452,.087,.373,.457,.195,0xece9de,M.METAL)
 q.box(4.145,1.678,.118,.409,.062,.231,0xdcd9ca,M.METAL)
 if(!l)return
 sign(q,4.115,2.826,.067,.443,.142,'261',0xf9edde,'Serif',720,3)
 q.front(4.145,1.582,.188,.228,.036,0x5e6161,M.IRON)
 q.disk(4.145,1.449,.191,.016,.016,bronze,M.METAL,8)
 q.box(4.342,2.153,.037,.026,1.103,.047,0x907450,M.METAL)
 const r=rng(26116)
 for(const [x,k]of [[.025,.648],[.501,.586],[1.004,.746]])pots(q,x,1.492,r,l,k,0xe78665,base+.004)
}
/** @param {Frame} f @param {Detail} l */
function bay(f,l){
 const q=f.sub(-1.197,.081),cap=0x637270
 const w=2.321,d=.59,a=.531
 q.box(0,2.051,d-.148,w-.046,2.061,.296,trim,M.PLANK,29)
 lights(q.sub(0,d),l,0,w,2.094,1.979)
 for(const s of [-1,1]){
  const p=q.sub(s*(w/2+a/2),d/2,-s*Math.atan2(d,a))
  pane(p,l,0,2.1,0,Math.hypot(a,d)+.071,2.01,trim,glass,1,1,true)
  pane(q,l,s*2.002,2.106,-.013,.652,2.032,trim,glass,1,1,true)
  q.b.tri(q.p(s*w/2,1.105,d),q.p(s*(w/2+a),1.105,0),q.p(s*(w/2+.016),.561,0),0xb19769,M.STUCCO)
 }
 // Sloped cheeks below the extended sill.
 q.b.quad(q.p(-w/2,1.096,d),q.p(w/2,1.096,d),q.p(w/2,.548,0),q.p(-w/2,.548,0),stucco,M.STUCCO)
 facet(q,square(0,.336,5.324,1.29),(x,z)=>3.772-.396*z,roof,M.ROOF,.131,ceiling)
 q.box(0,3.323,.988,5.4,.124,.14,cap,M.PLANK)
 for(const s of [-1,1]){
  q.beam([s*2.652,3.798,-.211],[s*2.652,3.33,.994],.15,.126,fascia,M.PLANK)
  vent(q,l,1.918*s,.544)
 }
 if(l){
  spout(f,l,1.482,0,3.358,0xebe3cf,.872)
  q.box(2.488,3.013,.068,.146,.126,.178,0xe4c69d,M.GLOW)
 }
}
/** @param {Frame} q @param {Detail} l */
function drawHome(q,l){
 const front=q.sub(0,1.612),rear=q.sub(0,-18.017,pi)
 q.box(.016,1.719,-6.32,8.952,3.534,12.64,stucco,M.STUCCO,12)
 q.box(1.162,1.709,-15.219,6.783,3.524,5.596,stucco,M.STUCCO,12)
 q.box(-2.292,1.744,.755,4.231,3.588,1.714,stucco,M.STUCCO,12)
 infill(q,span,-4.46,4.492,-.026,0,stucco)
 infill(front,small,-4.408,-.176,-.032,0,stucco)
 const close=q.sub(0,-12.64,pi)
 infill(close,{...span,x:-span.x},-4.492,4.46,-.032,0,stucco)
 infill(rear,{...back,x:-back.x},-4.554,2.229,-.028,0,stucco)
 infill(q,back,-2.229,4.554,3.003,-9.992,stucco)
 cover(q,l,span,roof,fascia)
 cover(q,l,small,tint(roof,1.054),fascia)
 cover(q,l,back,roof,fascia)
 lights(front,l,-2.201,2.672)
 lights(q,l,2.657,2.237)
 roundVent(q,l,span.x+.042,4.266,.252)
 roundVent(front,l,small.x,3.744,.178)
 for(const x of [-3.658,-.712])vent(front,l,x,.486)
 vent(q,l,3.088,.481)
 spout(front,l,-4.233,0,3.231,0xb5aa87,.441)
 entrance(q,l)
 bay(rear,l)
 const right=q.sub(4.492,0,-pi/2),left=q.sub(-4.46,0,pi/2)
 for(const x of [1.639,5.513,9.742])pane(right,l,x,2.227,0,x<4?1.999:1.23,1.198,trim,0x6b796e,1,2)
 for(const x of [-2.495,-7.24,-10.723])pane(left,l,x,2.371,0,1.533,1.091,trim,0x757770,1,2)
 for(const x of [2.284,4.36])pane(q.sub(4.554,-12.674,-pi/2),l,x,2.119,0,1.328,1.244,trim)
 service(close,l,3.274,.043,green,1.086,2.214)
 if(!l)return
 /** @type {[typeof span,number,number][]} */
 const skylights=[[span,-1,-2.19],[span,-1,-4.122],[span,-1,-7.65],[span,1,-4.79],[back,1,-14.3]]
 for(const [r,s,z]of skylights){
  const x=r.x+s*2.811
  roofWindow(q,r,x,z,1.394,1.006,0x4b575a)
 }
}
/** @param {Frame} f @param {Detail} l */
function draw(f,l){
 verge(f,l,261)
 const q=frame(f)
 drawHome(q,l)
 addGarden(q,l)
}
/** @param {Placement} f @param {Obstacles} g */
function walls(f,g){
 const q=frame(f)
 solids(g,q,[[-4.46,4.492,-12.64,0],[-4.408,-.176,-.01,1.612],[-2.229,4.554,-18.017,-12.421],
  [-.571,2.962,-18.732,-17.992]])
 wall(g,q,.677,1.416,2.954,1.416,.044)
 g.post(q,.466,1.334,.293)
 gardenBounds(q,g)
}
export const ochreHome=site(44731,draw,walls,paths)
