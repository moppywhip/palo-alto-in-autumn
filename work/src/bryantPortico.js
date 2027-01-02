// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
/** @import {HomePlan,PorchDetail} from '../types/homes.js' */
/** @import {Random} from './palette.js' */
// East corner of Churchill at Bryant. A high arched opening in a hip
// roof covers the upper balcony, with a separate stone portico below it.
import {M,pi,tint} from './palette.js'
import {eyebrowRoof} from './bryantEyebrows.js'
import {sign} from './atlas.js'
import {wall} from './roof.js'
import {sash,lathe} from './carpentry.js'
import {ironwork,vault} from './mission.js'
import {sconce} from './woodwork.js'
import {walkHeight,registerYard,overhang} from './stoops.js'
import {clipped} from './lincolnDetails.js'
import {bush,tuft} from './garden.js'
import {cypress} from './eastHomePorches.js'

const cream=0xf2e8d0,limestone=0xe1d4b6,trim=0xfff5dd,slate=0x888581,iron=0x37342f
const paint=0x4d5550,glass=0x657475,paver=0xe1d5bc,threshold=.447,landing=.482
const half=1.894,recess=2.183,upper=3.294,gateZ=10.517
const pathWidth=1.62
// The stone walk meets the underside of the last projecting nosing.
const bottom=overhang+2*.369
const walks=[
 [0,(12.262+bottom)/2,pathWidth,12.262-bottom,walkHeight],
 [-6.009,3.077,10.43,1.281,.131],[6.703,3.077,11.818,1.281,.131],
 [-10.553,-1.957,1.319,8.822,.133],[-11.929,.791,3.221,1.315,.136],
 [11.948,-.306,1.328,5.52,.133]
]

/** @satisfies {Record<number,HomePlan>} */
export const bryantPortico={
 50951:{color:cream,side:M.STUCCO,trim,shingles:slate,glass,panes:2,
  ceiling:5.487,base:threshold,foundation:limestone,plinth:M.STONE,noVents:true,
  fit:eyebrowRoof,inset:[-half,half,recess],openSky:true,archedEave:true,openDeck:true,
  step:[0,2.59,2,.369],walkable:true,landing,deck:paver,deckMaterial:M.STONE,
  stepMaterial:M.STONE,nosingMaterial:M.STONE,treads:paver,walk:paver,curved:true,
  streetDrive:false,sideLights:{0:false,9:false},court:[-14.528,-8.143,1.1,-24.98],detail:portico}
}

/** @param {Frame} q @param {Detail} l @param {number} x
 * @param {number} y @param {number} w @param {number} h */
function shutter(q,l,x,y,w,h){
 q.box(x,y,.083,w,h,.078,paint,M.PLANK)
 if(!l)return
 q.front(x,y,.134,w-.07,h-.086,0x393e3a,M.PLANK)
 q.box(x,y,.151,w-.045,.082,.033,paint,M.PLANK)
 if(l===2){
  const n=22
  for(let i=0;i<n;i++)
   q.box(x,y+((i+.5)/n-.5)*(h-.093),.144,w-.08,.036,.038,paint,M.PLANK)
  for(const s of [-1,1])q.box(x,y+s*(h*.5-.186),.167,w,.022,.016,iron,M.IRON)
 }
}

/** @param {Frame} f @param {Detail} l */
function wings(f,l){
 for(const s of [-1,1]){
  for(const x of [s*3.29,s*5.18,s*7.05]){
   // Smaller paired eyebrow windows flank a single shuttered window.
   const outer=Math.abs(x)>4,top=outer?5.389:5.268
   const w=outer?.897:.993,h=outer?1.669:1.548
   sash(f,x,top-h/2,.019,w,h,2,trim,l,3,glass)
   for(const t of [-1,1])shutter(f,l,x+t*(w/2+.242),top-h/2,.331,h+.066)
   if(outer&&l){
    f.ring(x,5.579,.061,.619,.307,.058,trim,M.STONE,l===2?16:8)
    f.box(x,5.557,.05,1.314,.09,.16,trim,M.STONE)
   }
  }
  for(const [x,w,count] of [[3.204,1.027,2],[6.134,2.284,3]]){
   sash(f,s*x,1.803,.028,w,1.773,count,trim,l,3,glass)
   if(count===3)transom(f.sub(s*x,0),l,w,2.774,.399)
   else for(const t of [-1,1])shutter(f,l,s*x+t*.777,1.814,.331,1.791)
   if(l){
    if(count===2)f.box(s*x,2.841,.092,w+.514,.063,.282,trim,M.STONE)
    f.box(s*x,.832,.091,w+.285,.086,.237,limestone,M.STONE)
    for(const t of [-1,1])f.box(s*x+t*(w*.5+.123),1.822,.063,.128,1.938,.156,trim,M.STONE)
   }
  }
  const q=f.sub(s*5.113,0)
  q.box(0,3.246,.042,6.441,.059,.136,limestone,M.STONE)
  if(l)q.box(0,3.277,.093,6.45,.062,.25,trim,M.STONE)
  q.box(s*3.046,2.989,.032,.238,5.104,.124,cream,M.STONE)
 }
}

/** @param {Frame} rear @param {Detail} l */
function fanlight(rear,l){
 const n=l===2?22:12,w=.663,b=upper+.062,spring=4.981
 rear.arch(0,b,.024,1.549,2.424,limestone,M.STONE,n)
 rear.arch(0,b+.034,.051,1.416,spring-b+.674,iron,M.PLANK,n)
 rear.arch(0,b+.093,.078,w*2,spring-b+.57,glass,M.WINDOW,n)
 rear.ring(0,spring,.123,w,w,.081,paint,M.PLANK,n)
 rear.box(0,spring,.117,w*2,.093,.104,paint,M.PLANK)
 rear.box(0,(b+spring)*.5,.126,.079,spring-b,.088,paint,M.PLANK)
 for(const s of [-1,1]){
  rear.box(s*(w+.039),(spring+b)/2,.099,.085,spring-b,.108,paint,M.PLANK)
  rear.box(s*.774,(spring+b)/2,.045,.086,spring-b,.182,trim,M.STONE)
  sconce(rear,s*1.139,4.734,.044,l)
 }
 if(l){
  for(let i=1;i<5;i++){
   const a=pi*i/5
   rear.beam([0,spring,.134],[w*Math.cos(a),spring+w*Math.sin(a),.134],.027,.036,paint,M.PLANK)
   rear.box(0,b+i*(spring-b)/5,.115,2*w,.024,.033,paint,M.PLANK)
  }
  for(const s of [-1,1])rear.box(s*w*.5,(b+spring)/2,.112,.022,spring-b,.033,paint,M.PLANK)
  rear.ring(0,spring,.145,.229,.229,.029,paint,M.PLANK,14)
 }
}

/** @param {Frame} f @param {Frame} rear @param {Detail} l */
function balcony(f,rear,l){
 // Keep the internal return well behind the eave so daylight reaches
 // the transom. The arched soffit itself comes from the roof triangles.
 rear.front(0,6.341,0,half*2,1.708,cream,M.STUCCO)
 for(const s of [-1,1]){
  const q=f.sub(s*half,-recess*.5,s*pi/2)
  wall(q,s===1?[[-recess/2,7.237],[recess/2-.321,5.857],[recess/2,5.737]]:
   [[-recess/2,5.778],[-recess/2+.321,5.857],[recess/2,7.219]],5.487,cream,M.STUCCO,null)
 }
 fanlight(rear,l)
 // A bowed stone slab with a continuous iron rail.
 f.box(0,upper-.162,.145-recess*.5,4.151,.324,recess+.29,limestone,M.STONE)
 /** @param {number} x */
 const curve=x=>.948-.141*x*x
 const n=l===2?28:14
 for(let j=0;j<n;j++){
  const x=4.151*(j/n-.5),u=4.151*((j+1)/n-.5)
  const z=curve(x),v=curve(u)
  f.b.quad(f.p(x,upper,.29),f.p(x,upper,z),f.p(u,upper,v),f.p(u,upper,.29),limestone,M.STONE)
  const low=upper-.324
  f.b.quad(f.p(x,low,.29),f.p(u,low,.29),f.p(u,low,v),f.p(x,low,z),trim,M.STONE)
  f.b.quad(f.p(x,low,z),f.p(u,low,v),f.p(u,upper,v),f.p(x,upper,z),limestone,M.STONE)
  for(const [y,d] of [[upper-.054,.168],[low+.048,.103]])
   f.beam([x,y,z],[u,y,v],.086,d,trim,M.STONE)
 }
 for(let i=0;i<=n;i++){
  const x=3.747*(i/n-.5),z=curve(x)-.095,w=i%(n/2)===0?.049:.021
  f.box(x,upper+.519,z,w,1.054,w,iron,M.IRON)
  if(i===n)continue
  const X=x+3.747/n,Z=curve(X)-.095
  for(const y of [.143,.891,1.018])
   f.beam([x,upper+y,z],[X,upper+y,Z],.034,y>1?.057:.032,iron,M.IRON)
  if(l===2&&!(i%2)){
   const q=f.sub(X,Z,Math.atan2(Z-z,X-x))
   for(const y of [.272,.769])q.ring(0,upper+y,.021,.083,.092,.013,iron,M.IRON,10,0,2*pi)
  }
 }
 for(const s of [-1,1])ironwork(f.sub(s*1.877,.197,pi/2,upper+.022),.362,.993,l,iron)
}

/** @param {Frame} q @param {Detail} l @param {number} w @param {number} y @param {number} rise */
function transom(q,l,w,y,rise){
 const n=l===2?22:12,r=w*.5
 q.box(0,y,.101,w+.1,.061,.186,trim,M.PLANK)
 q.ring(0,y,.141,r,rise,.074,trim,M.STONE,n)
 for(let i=0;i<n;i++){
  const t=i*pi/n,T=(i+1)*pi/n
  q.b.tri(q.p(0,y,.081),q.p(r*Math.cos(t),y+rise*Math.sin(t),.081),
   q.p(r*Math.cos(T),y+rise*Math.sin(T),.081),glass,M.WINDOW)
 }
 if(l)for(let i=-2;i<=2;i++){
  const h=rise*Math.sqrt(1-(i/3)**2)
  q.box(w*i/6,y+h*.5,.132,.027,h,.04,trim,M.PLANK)
 }
}

/** @param {Frame} q @param {Detail} l @param {number} x @param {number} z @param {number} y */
function lantern(q,l,x,z,y){
 if(!l)return
 const f=q.sub(x,z,0,y)
 f.pole(0,0,0,.118,.092,iron,M.IRON,.061,6)
 f.pole(0,0,.117,.242,.081,0xffdf9a,M.GLOW,.119,6)
 f.pole(0,0,.359,.096,.154,iron,M.IRON,.032,6)
 f.ball(0,.478,0,.034,iron,M.IRON)
 if(l===2)for(let i=0;i<6;i++){
  const a=pi*i/3,c=Math.cos(a),s=Math.sin(a)
  f.pipe([c*.086,.109,s*.086],[c*.125,.363,s*.125],.009,iron,M.IRON,.011,4)
 }
}

/** @param {Frame} f @param {Frame} rear @param {Detail} l */
function vestibule(f,rear,l){
 // Pale fluted columns, a curve in the limestone above them and a
 // single dark door between narrow sidelights.
 const top=2.568,oak=0x6a452e,bronze=0x4f3623
 rear.box(0,1.609,.057,2.101,2.32,.093,bronze,M.PLANK)
 rear.box(0,1.628,.127,1.103,2.283,.092,oak,M.PLANK)
 rear.box(0,.478,.171,2.268,.071,.255,limestone,M.STONE)
 for(const s of [-1,1]){
  rear.front(s*.793,1.566,.121,.388,2.051,0x79827a,M.WINDOW)
  rear.box(s*1.063,1.612,.117,.092,2.304,.131,bronze,M.PLANK)
  rear.box(s*.584,1.583,.149,.068,2.291,.116,bronze,M.PLANK)
  rear.box(s*1.439,1.696,.05,.65,2.51,.176,cream,M.STUCCO)
  lathe(f,s*1.6,.216,threshold,2.461,.213,trim,l)
  f.box(s*1.6,2.865,.218,.578,.141,.568,limestone,M.STONE)
  sconce(rear,s*1.274,2.151,.132,l)
 }
 vault(rear,0,2.453,.232,2.241,.628,.21,cream,l===2?21:11,.336)
 vault(f,0,top,.463,3.265,.493,.548,cream,l===2?22:12,.384)
 f.ring(0,top,.476,1.635,.391,.063,trim,M.STONE,l===2?22:12)
 if(l){
  for(const s of [-1,1]){
   for(let i=1;i<7;i++)rear.box(s*.805,.524+i*.327,.15,.413,.036,.039,bronze,M.PLANK)
   rear.box(s*.792,1.55,.151,.025,2.056,.057,bronze,M.PLANK)
   rear.box(s*.437,1.596,.19,.033,2.118,.052,bronze,M.PLANK)
   for(const j of [-1,1])rear.box(s*.319,1.43+j*.161,.191,.249,.054,.046,bronze,M.PLANK)
  }
  rear.ring(0,1.428,.213,.261,.261,.053,bronze,M.PLANK,30,0,2*pi)
  rear.ring(0,1.428,.209,.191,.191,.022,0xae8150,M.METAL,24,0,2*pi)
  rear.box(-.464,1.385,.211,.079,.363,.038,iron,M.IRON)
  rear.ball(-.469,1.481,.254,.047,0xb29c60,M.METAL)
  lantern(f,l,0,-1.23,2.495)
 }
 f.box(0,threshold-.073,.256,3.836,.16,.414,paver,M.STONE)
 for(const s of [-1,1]){
  f.box(s*1.701,threshold*.5,.441,.801,threshold,.89,limestone,M.STONE)
  for(let j=0;j<4;j++){
   const x=s*(1.347+j*.195),z=.789-.46*(j/3)**2
   lathe(f,x,z,threshold,.688,.075,limestone,l===2?1:0,true)
   if(j<3){
    const X=x+s*.195,Z=.789-.46*((j+1)/3)**2
    f.beam([x,1.142,z],[X,1.142,Z],.12,.233,trim,M.STONE)
   }
  }
 }
}

/** @param {Frame} f @param {Detail} l */
function gates(f,l){
 const q=f.sub(0,gateZ)
 for(const s of [-1,1]){
  for(const [distance,h,w] of [[1.167,1.676,.68],[3.818,1.458,.476]]){
   const x=s*distance
   q.box(x,h/2+.096,0,w,h,.532,cream,M.STUCCO)
   q.box(x,h+.144,0,w+.127,.139,.677,trim,M.STONE)
   q.box(x,h+.048,0,w+.068,.061,.609,limestone,M.STONE)
   if(distance<2){
    q.box(x,1.181,.268,.463,.881,.009,limestone,M.STONE)
    q.front(x,1.181,.28,.375,.791,cream,M.STUCCO)
    lantern(q,l,x,0,h+.218)
   }
  }
  const fence=q.sub(s*2.54,0,0,.249)
  ironwork(fence,2.132,.984,l,iron)
  if(l)q.box(s*2.54,.185,0,2.132,.229,.244,limestone,M.STONE)
 }
 // Keep the wrought-iron gate swung into the garden. The metalwork
 // follows the photograph, with the latch clear of the path.
 const leaf=q.sub(-.817,-.044,-pi*.505,.197)
 ironwork(leaf.sub(.811,0),1.622,1.276,l,iron)
 leaf.ring(.811,1.233,.008,.793,.289,.047,iron,M.IRON,17)
 if(l){
  for(let i=0;i<7;i++){
   const a=i*pi/6
   leaf.box(.811+.791*Math.cos(a),1.256+.143*Math.sin(a),.018,.022,
    .108+.289*Math.sin(a),.026,iron,M.METAL)
  }
  for(const side of [-1,1]){
   leaf.ring(.811+side*.46,.548,.034,.174,.218,.026,iron,M.METAL,16,0,pi*2)
   leaf.ring(.811+side*.264,1.076,.034,.107,.124,.021,iron,M.METAL,14,0,pi*2)
  }
  leaf.box(.811,.209,.031,1.11,.118,.063,iron,M.IRON)
  leaf.box(1.55,.899,.047,.153,.244,.071,iron,M.METAL)
  q.front(-1.167,1.392,.291,.336,.173,0x514337,M.METAL)
  sign(q,-1.167,1.392,.301,.26,.09,'1501',0xe1c489,'Serif',540,3)
 }
}

const greens=[
 [1.746,4.35,2.588,.405],[2.469,4.243,3.396,.545],[3.279,4.196,2.713,.468],
 [4.37,1.468,2.793,.49],[7.82,1.582,3.454,.515],
 [2.587,8.981,2.769,.486],[3.331,9.338,3.428,.664]
]

/** @param {Frame} f @param {Detail} l @param {Random} r */
function forecourt(f,l,r){
 for(const [x,z,w,d,h] of walks)f.flat(x,h,z,w,d,paver,M.STONE)
 for(const s of [-1,1]){
  for(const [i,[x,z,h,w]] of greens.entries()){
   const seed=1630+i+s*312
   // Keep the full sprays on the silhouettes and at the front gate.
   const tier=l===2&&[0,2,4,6].includes(i)?1:l
   cypress(f.sub(s*x,z),tier,h*(1+s*.023*Math.sin(2*i)),w,seed)
  }
  f.flat(s*2.411,.121,4.421,3.219,1.326,0x644933,M.SOIL)
  f.flat(s*1.011,.116,6.716,.421,3.382,0x765035,M.SOIL)
  if(l){
   for(const z of [4.992,8.677]){
    f.pole(s*.983,z,.129,.222,.025,iron,M.IRON)
    f.pole(s*.983,z,.35,.092,.042,0xffe0a4,M.GLOW)
    f.pole(s*.983,z,.44,.054,.093,iron,M.METAL,.029)
   }
   for(let i=0;i<9;i++){
    const x=s*(1.339+i*.35)
    bush(f,x,.145,10.99,r.b(.301,.413),r.b(.481,.79),0x435526,r,l)
    if(l===2)tuft(f,x,.139,11.248,.424,.367,0x788138,r)
   }
   for(let i=0;i<8;i++)bush(f,s*(2.18+i*.81),.129,1.876,
    r.b(.4,.611),r.b(.365,.59),i%3?0x526326:0x78372e,r,l,i%3?0:0xb3533c)
   if(l===2){
    for(let i=0;i<10;i++)f.flat(s*.393,.147,1.967+i*1.036,.779,.011,0x957f68,M.STONE)
    for(let i=0;i<12;i++)tuft(f,s*1.043,.124,5.264+i*.241,.235,.231,0x665e31,r)
   }
  }
 }
 // The low wing has a slate hood and planted wall beside the path.
 f.flat(9.756,.126,.973,2.97,2.431,0x624831,M.SOIL)
 for(let i=0;i<5;i++){
  const x=8.67+.568*i
  bush(f,x,.135,1.674,r.b(.346,.464),r.b(.541,.824),i%2?0x536733:0x6c4129,r,l,i%2?0:0xa05044)
 }
 if(l)for(const s of [-1,1]){
  const x=9.924+s*.924
  f.pole(x,.65,.121,1.119,.037,0x69482d,M.BARK,.022)
  for(const a of [-1,0,1]){
   const X=x+a*.334,y=a===0?1.764:1.44,z=.778+a*.126
   f.beam([x,.844,.65],[X,y,z],.042,.037,0x69482d,M.BARK)
   bush(f,X,y-.388,z,.294,.741,0x627536,r,l)
  }
 }
 gates(f,l)
}

/** @param {Frame} f @param {Detail} l */
function returns(f,l){
 const chimney=f.sub(-8.433,-3.12)
 chimney.box(0,3.671,0,.776,7.14,1.066,cream,M.STUCCO)
 chimney.box(0,7.214,0,.886,.147,1.185,trim,M.STONE)
 chimney.pole(0,0,7.284,.306,.234,0xa16a4d,M.BRICK)
 if(l)chimney.pole(0,0,7.57,.16,.282,0x50473a,M.IRON)
 const side=f.sub(-8.336,0,pi/2+.016)
 for(const u of [1.521,4.594,7.537]){
  sash(side,-u,4.492,.031,.893,1.416,2,trim,l,3,glass)
  sash(side,-u,1.612,.041,.928,1.667,2,trim,l,3,glass)
 }
 const wing=f.sub(9.868,-.895,-.028)
 sash(wing,0,4.399,.042,1.678,1.284,3,trim,l,3,glass)
 for(const s of [-1,1])shutter(wing,l,s*1.081,4.399,.329,1.277)
 wing.box(0,2.983,.044,3.108,.184,.365,trim,M.STONE)
 for(let j=0;j<5;j++)wing.box(0,3.412-j*.083,.249+j*.217,3.119,.097,.283,slate,M.ROOF)
 wing.box(0,2.99,1.167,3.276,.151,.196,trim,M.STONE)
 sconce(wing,0,2.343,.197,l)
}

/** @type {PorchDetail} */
function portico(frame,o,l,nav,r){
 const {f}=frame
 clipped(f,l,nav,[
  [-13.24,gateZ,-4.094,gateZ,2.864,1.036], [4.077,gateZ,13.271,gateZ,2.796,1.029],
  [-13.541,gateZ,-13.541,1.695,2.832,1.335], [-13.541,-.086,-13.541,-21.142,2.907,1.345],
  [13.31,gateZ,13.31,-21.102,2.494,1.18]],0x485522)
 if(nav){
  for(const [x,z,w,d,h] of walks)registerYard(nav,f,[x-w/2,z-d/2,x+w/2,z+d/2],()=>h)
  for(const s of [-1,1]){
   nav.rect(f,s*2.473,gateZ,3.308,.498,.032)
   nav.rect(f,s*1.611,.496,.611,.873,.061)
   for(const [x,z,,w] of greens)nav.post(f,s*x,z,.522*w)
  }
  nav.rect(f,-.816,gateZ-.84,.049,1.63,.036)
  nav.rect(f,-13.541,.788,.107,1.926,.041)
  nav.rect(f,-8.531,-3.12,.63,1.107,.069)
  for(const x of [9,10.848])nav.post(f,x,.65,.051)
  return
 }
 if(!('rear' in frame))return
 wings(frame.f,l)
 balcony(frame.f,frame.rear,l)
 vestibule(frame.f,frame.rear,l)
 forecourt(frame.f,l,r)
 returns(frame.f,l)
 const side=frame.f.sub(-13.541,.795,pi*.5,.177)
 ironwork(side,1.816,1.577,l,iron)
 for(const x of [-.983,.983]){
  side.box(x,.815,0,.492,1.63,.472,cream,M.STUCCO)
  side.box(x,1.639,0,.587,.12,.542,trim,M.STONE)
 }
}
