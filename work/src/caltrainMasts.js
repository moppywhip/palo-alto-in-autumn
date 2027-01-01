// @ts-check
// Stationing in the track frame, increasing southeast. The county's
// 2025 aerial shows a single line of supports beside the creek, a split
// at the approach to the depot and centre supports between the platforms.
// Each track has its own registration arm, even on a shared support.
/** @import {Batch} from './mesh.js' */
/** @import {Detail,Point} from '../types/geometry.js' */
/** @typedef {(z:number,d:number,extended:boolean)=>number} Track */
/** @typedef {(z:number,extended:boolean)=>number} Height */
/** @typedef {'long'|'split'|'central'|'pair'|'portal'} Support */
/** @typedef {{x:number,z:number,kind:Support,arms:number[],bridge:number,terminal:boolean}} Mast */
/** @typedef {{z:number,x:number,staticX:number,feedX:number}} WirePoint */
/** @typedef {{a:WirePoint,b:WirePoint,d:number,track:Track,rise:Height}} Span */
/** @typedef {<T>(x:number,z:number,make:(b:Batch,args:T,l:Detail)=>void,args:T,radius:number)=>void} Insert */
import {Frame} from './mesh.js'
import {M,pi,ceil,abs,hypot,min,max,mix} from './palette.js'
import {pic,textFit} from './atlas.js'

const green=0x355954,ochre=0xc4ab86,alloy=0xb6b8b3,steel=0x686d70
const dark=0x3d4546,porcelain=0x534b42,wire=0x454644

export function voltagePlate(){
 return pic('caltrain-voltage-plate',112,182,(/** @type {CanvasRenderingContext2D} */ c,/** @type {number} */ w,/** @type {number} */ h)=>{
  c.fillStyle='#f6c74b';c.fillRect(0,0,w,h)
  c.strokeStyle='#25261e';c.lineWidth=3;c.strokeRect(3,3,w-6,h-6)
  c.lineJoin='round';c.lineWidth=6
  c.beginPath();c.moveTo(56,16);c.lineTo(97,92);c.lineTo(15,92);c.closePath();c.stroke()
  c.fillStyle='#242821';c.beginPath()
  c.moveTo(60,36);c.lineTo(44,60);c.lineTo(57,60);c.lineTo(49,80)
  c.lineTo(69,53);c.lineTo(56,53);c.closePath();c.fill()
  textFit(c,'HIGH',56,118,83,23,'Narrow',800,'#22231d',1)
  textFit(c,'VOLTAGE',56,146,96,23,'Narrow',800,'#22231d',1)
  for(const y of [10,172]){c.beginPath();c.arc(56,y,2.4,0,2*pi);c.fill()}
 })
}

// West and east track stationing, structure, and lateral distance to
// the base. The rows north of El Palo Alto continue the visible line.
// Spans become shorter at the crossing, station throat and overpass.
/** @type {readonly [number,number,Support,number,number][]} */
const positions=[
 [-1020,-1020,'long',4.41,0],[-953,-953,'long',4.41,0],
 [-886,-886,'long',4.41,0],[-819,-819,'long',4.41,0],[-752,-752,'long',4.41,0],
 [-682.18,-682.18,'long',4.62,0],[-663.05,-663.05,'long',4.41,0],
 [-630.29,-630.29,'long',4.02,0],[-576.14,-576.14,'long',3.76,0],
 [-531.62,-531.62,'long',3.74,0],[-475.39,-475.39,'long',3.56,0],
 [-426.75,-426.28,'split',3.22,3.84],[-374.28,-374.26,'split',3.13,4.66],
 [-323.1,-322.12,'split',3.16,3.69],[-270.86,-270.64,'split',3.22,5.37],
 [-206.55,-215.57,'split',3.18,5.56],[-152.04,-156.41,'split',3.22,5.91],
 [-89.12,-89.12,'central',0,0],[-35.87,-35.87,'central',0,0],
 [27.44,27.44,'central',0,0],
 [84.34,91.58,'split',3.28,5.14],[139.47,140.24,'split',3.28,3.76],
 [195.40,195.72,'split',3.09,3.42],[245.37,244.96,'split',3.12,3.11],
 [290.24,289.97,'split',3.22,3.15],[337.95,336.83,'split',3.04,3.08],
 [385.03,390.81,'split',3.33,3.02],[451.62,451.41,'split',2.79,2.82],
 [512.18,512.18,'portal',3.54,3.73],[566.79,566.79,'portal',3.37,3.33],
 [616.96,616.96,'portal',3.47,3.41],[682.68,682.68,'portal',3.38,3.42],
 [749.57,749.57,'portal',3.42,3.33],[816.74,816.74,'portal',3.45,3.36],
 [872.11,872.11,'portal',3.19,3.42],
 [938.74,938.39,'pair',3.22,3.48],[1006.39,1006.08,'pair',3.27,3.46],
 [1076.23,1076.65,'pair',3.28,3.38],[1136.36,1136.09,'pair',3.35,3.43],
 [1190.79,1190.43,'pair',3.35,3.45],[1245.91,1245.57,'pair',3.35,3.52],
 [1312.75,1312.23,'pair',3.36,3.37],[1379.3,1379.3,'pair',3.254,3.275]
]
export const lastMast=positions[positions.length-1][0]

/** @param {Track} track */
export function paloMasts(track){
 /** @type {Mast[]} */
 const masts=[]
 /** @type {[WirePoint[],WirePoint[]]} */
 const anchors=[[],[]]
 for(const [z,Z,kind,west,east] of positions){
  const left=track(z,1,true),right=track(Z,-1,true)
  const shared=kind==='long'||kind==='central'
  const x=kind==='central'?(left+right)/2:left-west
  const X=shared?x:right+(kind==='split'?-east:east)
  const terminal=z===-152.04||z===84.34||z===-576.14||z===195.40
  const bridge=kind==='portal'?(X-x)/2:0
  masts.push({x,z,kind,arms:shared?[left-x,right-x]:[left-x],bridge,terminal})
  if(!shared)masts.push({x:X,z:Z,kind,arms:[right-X],bridge:-bridge,terminal})
  if(shared){
   anchors[0].push({z,x:left,staticX:x-.238,feedX:x-.986})
   anchors[1].push({z:Z,x:right,staticX:x+.238,feedX:x+.986})
  }else{
   anchors[0].push({z,x:left,staticX:x,feedX:x-.533})
   anchors[1].push({z:Z,x:right,staticX:X,feedX:X+(kind==='split'?-.533:.533)})
  }
 }
 return {masts,anchors}
}

/** @param {Frame} q @param {Detail} l @param {number} width @param {number} y */
function suspension(q,l,width,y){
 const x=width-.284
 q.box(width*.5,y+.454,0,width,.071,.098,steel,M.METAL)
 q.box(x,y,0,.131,.048,.095,alloy,M.METAL)
 for(const s of [-1,1]){
  q.beam([x,y+.013,0],[x+.26*s,y+.449,0],.037,.035,steel,M.METAL)
  if(l)for(let i=0;i<6;i++){
   const u=(i+1)/7
   q.box(x+s*.26*u,y+.447*u,0,.107,.029,.097,porcelain,M.METAL)
  }
 }
}

/** @param {Frame} f @param {Detail} l @param {number} facing @param {boolean} shared */
function feed(f,l,facing,shared){
 const q=f.sub(0,0,facing<0?pi:0)
 if(shared){
  q.box(.151,9.671,0,.317,.064,.116,steel,M.METAL)
  q.box(.238,9.712,0,.087,.068,.154,alloy,M.METAL)
  suspension(q,l,1.27,8.429)
  if(l)q.beam([.146,8.501,0],[.641,8.87,0],.037,.05,steel,M.METAL)
 }else{
  q.box(0,9.253,0,.069,.913,.079,steel,M.METAL)
  q.box(0,9.704,0,.251,.076,.123,alloy,M.METAL)
  q.box(.309,8.429,0,.723,.067,.077,alloy,M.METAL)
  q.beam([.126,8.048,0],[.526,8.413,0],.048,.058,steel,M.METAL)
  if(l)for(let j=0;j<9;j++)
   q.box(0,9.027+j*.067,0,.19,.027,.195,dark,M.METAL)
 }
}

/** @param {Frame} f @param {Detail} l @param {number} end @param {number} rail @param {boolean} portal */
function bracket(f,l,end,rail,portal){
 const q=f.sub(0,0,end<0?pi:0),r=abs(end)
 if(portal){
  q.box(r,7.324,0,.067,1.489,.073,steel,M.METAL)
  q.box(r-.146,6.57,0,1.012,.072,.073,alloy,M.METAL)
  if(l)for(let j=0;j<8;j++)
   q.box(r,7.412+j*.063,0,.149,.024,.156,porcelain,M.METAL)
 }else{
  // Insulated struts converge beside the contact hanger.
  const span=r+.464
  q.beam([0,6.642,0],[span,6.521,0],.072,.071,alloy,M.METAL)
  q.beam([0,7.862,0],[span-.075,6.548,0],.068,.065,alloy,M.METAL)
  q.beam([0,7.453,0],[r,7.25,0],.035,.032,steel,M.METAL)
  if(l)for(const y of [6.642,7.862]){
   for(let j=0;j<7;j++){
    const t=.204+j*.062
    q.box(t,y-(y-6.538)*t/span,0,.029,.135,.136,dark,M.METAL)
   }
  }
 }
 q.box(r,6.926,0,.051,.671,.048,dark,M.METAL)
 q.beam([r-.597,6.583,0],[r+.006,6.324,0],.038,.045,steel,M.METAL)
 if(l){
  q.box(r,7.25,0,.143,.058,.109,dark,M.METAL)
  q.box(r,6.324,0,.127,.032,.063,dark,M.METAL)
  if(rail)q.beam([r,7.261,0],[r,7.261,rail],.038,.049,alloy,M.METAL)
 }
}

/** @param {Batch} b @param {Mast & {rise:number}} m @param {Detail} l */
function drawMast(b,{x,z,kind,arms,bridge,terminal,rise},l){
 const f=new Frame(b,x,z,0,rise)
 const shared=arms.length===2
 const tint=z>=-216&&z<=141?ochre:green
 const h=shared?9.856:8.889
 const w=shared?.296:.231
 // I-section post on a round, bolted footing.
 f.pole(0,0,.061,.512,.359,0xa4a095,M.CONCRETE,.355,l?12:6)
 f.box(0,h*.5+.291,0,w-.063,h-.562,.098,tint,M.METAL)
 for(const s of [-1,1])
  f.box(0,h*.5+.291,(w-.028)*s/2,w,h-.562,.039,tint,M.METAL)
 f.box(0,h+.027,0,w+.057,.056,w+.067,steel,M.METAL)
 f.box(0,.592,0,w+.186,.072,w+.164,steel,M.METAL)
 if(l){
  for(let i of [-1,1])for(let k of [-1,1]){
   f.pole(i*.155,k*.161,.623,.084,.026,steel,M.METAL,.023,6)
   if(l===2)f.pole(i*.155,k*.161,.625,.033,.044,alloy,M.METAL,.044,6)
  }
  for(const s of [-1,1]){
   const q=f.sub(0,0,s<0?pi:0)
   q.front(0,2.31,w*.5+.013,.206,.335,0xffffff,M.SIGN,voltagePlate())
  }
  for(const y of [5.18,6.636,7.852,8.443])
   f.box(0,y,0,w+.053,.054,w+.032,dark,M.METAL)
 }
 if(shared)for(const d of [-1,1])feed(f,l,d,true)
 else feed(f,l,-arms[0],false)
 if(bridge){
  const q=f.sub(0,0,bridge<0?pi:0)
  q.box(abs(bridge)/2,8.135,0,abs(bridge),.249,.213,steel,M.METAL)
  q.beam([0,6.886,0],[1.437,8.062,0],.092,.094,steel,M.METAL)
  if(l)for(const y of [8.019,8.251])q.box(abs(bridge)/2,y,0,abs(bridge),.046,.31,alloy,M.METAL)
 }
 // On the approach to the creek a single pole reaches both tracks.
 // Separate the two arms to keep the silver diagonals distinct.
 for(const [i,end] of arms.entries()){
  const dz=kind==='long'?(i?-.149:.149):0
  bracket(f.sub(0,dz),l,end,-Math.sign(end)*dz,!!bridge)
  if(terminal){
   const second=.672+dz
   bracket(f.sub(0,second),l,end,-Math.sign(end)*second,false)
  }
 }
 // The two central arms share a clamp. A single crossbar carries the
 // offset brackets at the tensioners and the long creek cantilevers.
 if(!bridge)for(const y of [6.642,7.862]){
  const spread=kind==='long'?.298:0
  if(terminal)f.box(0,y,.336,.154,.11,.944+spread,steel,M.METAL)
  if(l)f.box(0,y,0,w+.084,.114,.332+spread,steel,M.METAL)
 }
 if(terminal&&l){
  const sign=arms[0]>0?-1:1
  const q=f.sub(0,0,sign<0?pi:0)
  q.box(.217,4.137,0,.144,3.701,.172,dark,M.METAL)
  q.pipe([.358,4.223,0],[.358,6.747,0],.015,steel,M.METAL,.015,5)
  q.pipe([.356,6.747,-.114],[.356,6.747,.114],.176,steel,M.METAL,.176,l===2?12:7)
  q.box(.247,6.737,0,.269,.108,.151,steel,M.METAL)
  for(let j=0;j<13;j++)
   q.pole(.358,0,3.13+.083*j,.071,.107,0x8b8475,M.METAL,.108,8)
 }
}

// One ribbon per conductor. Its opposing edges give the centreline and
// diameter to the Metal coverage pass. Keeping both endpoints in the
// regular street stream applies the rail grade exactly once, including
// at a joint between blocks with different levels of detail.
/** @param {Batch} b @param {Point} p @param {Point} q @param {number} r */
export function conductor(b,p,q,r,color=wire){
 const vertical=p[2]===q[2]
 /** @param {Point} a @param {number} s @returns {Point} */
 const edge=([x,y,z],s)=>vertical?[x+s*r,y,z]:[x,y+s*r,z]
 b.quad(edge(p,-1),edge(q,-1),edge(q,1),edge(p,1),color,M.CABLE)
}

/** @param {Batch} b @param {Span} span @param {Detail} l */
export function wireSpan(b,{a,b:end,d,track,rise},l){
 const length=end.z-a.z,n=max(4,ceil(length/7.3)),sag=.312*(length/65)**2
 /** @param {number} i @returns {Point[]} */
 function section(i){
  const t=i/n,z=mix(a.z,end.z,t),y=rise(z,true),crown=4*sag*t*(1-t)
  return [[track(z,d,true),7.25+y-crown,z],
   [mix(a.staticX,end.staticX,t),9.711+y-crown*1.64,z],
   [mix(a.feedX,end.feedX,t),8.429+y-crown*2.1,z]]
 }
 let p=section(0)
 for(let i=1;i<=n;i++){
  const q=section(i)
  for(let k=0;k<3;k++){
   const r=k===2?.011:.015
   conductor(b,p[k],q[k],r)
  }
  if(i<n){
   const [x,,z]=q[0],at=6.31+rise(z,true)
   conductor(b,[x,at,z],q[0],.009,steel)
   if(l===2)b.tube([x,at-.012,z],[x,at+.059,z],.023,.023,alloy,M.METAL,5,false)
  }
  p=q
 }
}

/** @param {Insert} insert @param {Span} span */
export function insertWire(insert,span){
 const {a,b}=span
 const side=[a.x,a.staticX,a.feedX,b.x,b.staticX,b.feedX]
 const lo=min(...side),hi=max(...side)
 // Include the two side wires even where all the supports are west
 // of the tracks or change sides at the station throat.
 insert((lo+hi)/2,(a.z+b.z)/2,wireSpan,span,hypot(hi-lo,b.z-a.z)/2+.75)
}

/** @param {Insert} insert @param {Track} track @param {Height} rise */
export function paloElectrification(insert,track,rise){
 const {masts,anchors}=paloMasts(track)
 for(const m of masts)
  insert(m.x,m.z,drawMast,{...m,rise:rise(m.z,true)},max(2,abs(m.bridge),...m.arms.map(abs))+1)
 for(const [i,rows] of anchors.entries()){
  const d=i?-1:1
  for(let k=1;k<rows.length;k++){
   const a=rows[k-1],b=rows[k]
   insertWire(insert,{a,b,track,d,rise})
  }
 }
}
