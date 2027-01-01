// @ts-check
// The gray crown spans the upper seating only. Each single-level end
// carries a lower equipment well. Coordinates follow the roof proportions
// of the two sets parked side by side at Diridon in the county survey.
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {M,pi,sin,cos} from './palette.js'
import {numberInk} from './caltrainDisplay.js'
import {carBay,bodyEnd,bikeCar,hasCab,cabEnd,shoeAt} from './caltrainLayout.js'

const metal=0x95999a,gray=0x555b5d,dark=0x33393b,rubber=0x1f2527
const tin=0xc7c7bd,red=0xb62129,cream=0xe4dfc8,yellow=0xdab968

/** @param {Frame} f @param {number} span @param {Detail} l @param {number} x */
function crown(f,span,l,x){
 const outer=[[0,4.84],[.923,4.84],[1.178,4.81],[1.333,4.726],[1.436,4.599],[1.499,4.475]]
 for(const s of [-1,1]){
  const q=f.sub(0,0,s>0?0:pi)
  for(let j=1;j<outer.length;j++){
   const [z0,y0]=outer[j-1],[z1,y1]=outer[j]
   const a=q.p(-span,y0,z0),b=q.p(-span,y1,z1),c=q.p(span,y1,z1),d=q.p(span,y0,z0)
   q.b.quad(a,b,c,d,j>4?red:metal,M.VEHICLE_PAINT)
   for(const t of [-span,span]){
    const A=q.p(t,4.366,z0),B=q.p(t,y0,z0),C=q.p(t,y1,z1),D=q.p(t,4.366,z1)
    if(t>0)q.b.quad(A,B,C,D,gray,M.METAL)
    else q.b.quad(D,C,B,A,gray,M.METAL)
   }
  }
  if(l)q.box(0,4.836,.908,2*span-.041,.018,.04,0x717574,M.METAL)
  if(l===2)q.box(0,4.786,1.218,2*span-.084,.032,.033,tin,M.METAL)
  // Two small square covers, a little farther apart over the bike bays.
  q.box(x,4.85,0,.724,.029,.709,gray,M.METAL)
  q.box(x,4.872,0,.677,.016,.658,cream,M.METAL)
  if(l===2){
   q.box(x-.302,4.881,0,.021,.021,.601,tin,M.METAL)
   for(const v of [-1,1]){
    q.box(x+.332,4.879,v*.179,.062,.036,.078,gray,M.METAL)
    q.pole(x-.24,v*.26,4.878,.009,.021,gray,M.METAL,.018,6)
   }
  }
 }
}

/** @param {Frame} q @param {Detail} l @param {number} end @param {number} breakAt */
function well(q,l,end,breakAt){
 const x=(breakAt+end)/2,w=end-breakAt
 q.box(x,4.391,0,w-.026,.048,2.9,0x353c41,M.METAL)
 for(const s of [-1,1]){
  q.box(x,4.483,s*1.4275,w-.014,.06,.143,red,M.VEHICLE_PAINT)
  if(l)q.box(x,4.484,s*1.314,w,.053,.066,metal,M.METAL)
 }
 const edge=breakAt+.386
 // Ochre intake cover, split grille and service hatch.
 q.box(edge,4.569,0,.766,.319,2.304,gray,M.METAL)
 q.box(edge,4.742,0,.689,.083,2.203,yellow,M.MATTE)
 q.box(edge,4.788,0,.657,.024,2.107,0xf2d280,M.METAL)
 q.box(edge+.536,4.579,0,.427,.284,.783,tin,M.METAL)
 if(l){
  for(const t of [-1,1]){
   q.box(edge,4.801,t*.508,.585,.012,.917,0xe5c170,M.MATTE)
   q.box(edge+.581,4.489,t*.875,.352,.14,.321,dark,M.METAL)
   q.box(edge+.572,4.612,t*.674,.036,.369,.044,tin,M.METAL)
   q.box(edge+.378,4.567,t*.899,.031,.267,.246,yellow,M.METAL)
   if(l===2)for(let j=0;j<7;j++){
    q.box(edge+.399,4.468+j*.032,t*.874,.022,.014,.146,gray,M.METAL)
    q.box(edge,4.809,t*(.166+j*.113),.506,.009,.047,0xf5d98c,M.METAL)
   }
  }
  q.box(edge+.578,4.661,0,.348,.053,.511,gray,M.METAL)
  if(l===2)for(let i=-3;i<=3;i++)q.box(edge+.578,4.691,.068*i,.29,.022,.028,tin,M.METAL)
  for(let j=-1;j<=1;j++){
   q.pipe([end-.312,4.421,.836+.096*j],[breakAt+1.019,4.452,.836+.096*j],.024,rubber,M.MATTE,.024,6)
  }
 }
}

// In the default roof frame the collector is at the negative end.
// Use a full-length shoe spanning the stagger of the contact wire.
// The hinged arm rises clear of the shallow, single-level end well.
/** @param {Frame} q @param {Detail} l */
function collector(q,l){
 const x=shoeAt
 q.box(11.499,4.444,0,2.294,.067,1.446,gray,M.METAL)
 q.box(11.606,4.663,0,1.762,.082,1.213,dark,M.METAL)
 q.pipe([10.606,4.686,-.509],[10.606,4.686,.509],.081,metal,M.METAL,.081,8)
 q.pipe([12.388,5.294,-.463],[12.388,5.294,.463],.064,gray,M.METAL,.064,8)
 q.beam([10.606,4.693,0],[12.388,5.294,0],.112,.112,dark,M.METAL)
 q.beam([12.388,5.294,0],[x,5.888,0],.041,.053,gray,M.METAL)
 q.box(x,5.91,0,.356,.041,1.66,dark,M.METAL)
 for(const s of [-1,1]){
  const z=s*.44
  for(const a of [10.712,12.31]){
   q.pole(a,z,4.463,.162,.079,0x6e4d42,M.MATTE,.074,7)
   if(l===2)for(let j=0;j<4;j++)q.pole(a,z,4.492+j*.035,.016,.111,0xa1705d,M.MATTE,.102,8)
  }
  const offset=x+.137*s
  q.box(offset,5.968,0,.06,.066,1.733,rubber,M.METAL)
  q.box(offset,6.001,0,.073,.014,1.751,0x5c504a,M.METAL)
  q.beam([10.619,4.652,z*.67],[12.233,5.148,z*.75],.037,.044,metal,M.METAL)
  q.beam([12.388,5.294,z],[x,5.888,z*.88],.063,.065,red,M.METAL)
  q.pipe([x,5.943,s*.741],[x,5.943,s*.968],.043,dark,M.METAL,.043,7)
  q.pipe([x,5.943,s*.968],[x+.067,5.82,s*1.198],.041,dark,M.METAL,.027,7)
  if(l){
   q.beam([12.054,5.394,z],[11.478,5.543,-z],.022,.026,metal,M.METAL)
   q.beam([11.426,5.146,z],[10.398,5.827,z],.021,.027,dark,M.METAL)
   q.pipe([x-.163,5.932,z],[x+.163,5.932,z],.035,tin,M.METAL,.035,6)
  }
 }
}

// Narrow electrical gear and broader cooler banks have different layouts.
// A car carries a cooler at only one end. The cab well gets an antenna.
/** @param {Frame} a @param {Detail} l */
function switchgear(a,l){
 a.box(10.798,4.522,.065,1.845,.206,2.009,dark,M.METAL)
 a.box(10.698,4.641,-.517,1.128,.224,.744,gray,M.METAL)
 a.box(11.408,4.64,.428,.591,.217,1.003,0xa8a89e,M.METAL)
 a.pole(10.394,.416,4.617,.128,.267,tin,M.METAL,.224,l?12:6)
 if(!l)return
 a.box(10.172,4.749,-.412,.447,.034,.692,tin,M.METAL)
 a.box(10.967,4.749,-.723,.784,.065,.267,metal,M.METAL)
 for(const k of [-1,1]){
  const side=k*1.172
  a.box(10.846,4.502,side,2.168,.117,.131,gray,M.METAL)
  a.pipe([9.82,4.591,side],[11.947,4.6,side],.035,tin,M.METAL,.035,6)
  a.pipe([10.61,4.804,-.71*k],[11.496,4.774,-.509*k],.028,0xb18156,M.METAL,.028,6)
  a.pipe([10.59,4.78,-.71*k],[10.357,4.728,-.711*k],.028,0xb18156,M.METAL,.028,6)
  a.box(11.412,4.751,.219*k+.409,.404,.035,.25,dark,M.METAL)
 }
 if(l===2){
  a.pole(10.394,.416,4.738,.036,.141,gray,M.METAL,.16,12)
  for(let i=0;i<5;i++){
   a.box(11.238+.081*i,4.773,.411,.019,.021,.798,tin,M.METAL)
   a.pole(10.076+.076*i,-.286,4.754,.059,.023,metal,M.METAL,.022,6)
  }
 }
}

/** @param {Frame} q @param {Detail} l */
function cooler(q,l){
 q.box(10.604,4.561,0,1.838,.267,1.973,gray,M.METAL)
 q.box(11.881,4.529,-.253,.423,.218,1.564,dark,M.METAL)
 for(const s of [-1,1]){
  const z=.471*s
  q.pole(10.654,z,4.651,.067,.431,metal,M.METAL,.426,l?14:8)
  q.pole(10.654,z,4.711,.026,.367,dark,M.METAL,.356,l?14:8)
  if(l){
   for(let k=0;k<(l===2?8:4);k++){
    const t=k*pi/(l===2?8:4),a=.348*cos(t),b=.348*sin(t)
    q.beam([10.654+a,4.748,z+b],[10.654-a,4.748,z-b],.019,.016,metal,M.METAL)
   }
   q.pole(10.654,z,4.733,.03,.117,tin,M.METAL,.11,9)
   q.box(11.37,4.708,z,.214,.1,.716,metal,M.METAL)
   q.box(10.618,4.623,s*1.11,2.027,.096,.166,dark,M.METAL)
   q.pipe([9.421,4.64,s*1.012],[11.952,4.64,s*1.012],.042,gray,M.METAL,.042,7)
  }
 }
}

/** @param {Frame} q @param {Detail} l */
function inverter(q,l){
 q.box(11.327,4.546,0,1.826,.26,2.007,dark,M.METAL)
 q.box(11.633,4.705,0,.813,.126,1.878,metal,M.METAL)
 for(let j=-1;j<=1;j++){
  q.box(11.818,4.776,j*.613,.308,.048,.218,gray,M.METAL)
  if(l)q.box(10.727,4.695,j*.608,.351,.056,.479,gray,M.METAL)
 }
}

/** @param {Frame} q @param {Detail} l */
function antenna(q,l){
 q.box(11.244,4.472,0,1.291,.108,1.681,0x222a2e,M.METAL)
 q.box(11.438,4.608,0,.789,.167,1.492,metal,M.METAL)
 q.pole(11.536,-.332,4.682,.1,.134,dark,M.METAL,.129,l?12:7)
 if(l)q.pole(11.536,-.332,4.766,.051,.073,rubber,M.MATTE,.043,8)
}

/** @param {Frame} q @param {number} key @param {Detail} l */
export function trainEquipment(q,key,l){
 const {upperEnd}=carBay(key),end=bodyEnd(key),cab=hasCab(key),bike=key===bikeCar
 const other=q.sub(0,0,pi)
 crown(q,upperEnd+.014,l,bike?3.254:2.413)
 well(q,l,cab?cabEnd:end,upperEnd)
 well(other,l,end,upperEnd)
 const first=q.b.vi
 // Cab numbers face the nose. Intermediate roofs can face either way.
 const label=cab?q:other
 label.sub(upperEnd-.724,0,-pi/2).flat(0,4.847,0,cab?1.386:1.739,.66,0xf5f7ed,M.SIGN,numberInk())
 if(cab){
  antenna(q,l)
  cooler(other,l)
 }else{
  if(bike){
   collector(other,l)
   inverter(q,l)
  }else{
   cooler(other,l)
   switchgear(q,l)
  }
  // Mark just these parts for a half-turn in the train's local frame.
  // The shared interior, doors and their signs keep their orientation.
  for(let i=first*5+3;i<q.b.vi*5;i+=5)q.b.v[i]=-128-q.b.v[i]
 }
}
