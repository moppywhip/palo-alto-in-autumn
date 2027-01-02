// @ts-check
/** @import {Batch} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {Frame} from './mesh.js'
import {M,pi} from './palette.js'
import {panes,perimeter,square} from './willowApproachCraft.js'
import {fixture} from './fixture.js'
import {sign} from './atlas.js'
import {cottageRoof,garageRoof} from './senecaRoof.js'
import lantern from '../geo/fixtures/senecaLantern.json' with {type:'json'}

/** @template {Batch|null} B @param {B} b */
export const lot=b=>new Frame(b,1200,300)
// The curb is to the left in the plan. The front door sits behind the edge
// of the long eave, between the two groups of living room windows.
export const rooms=[
 19.555,-2.109,14.93,-2.109,14.93,-.938,12.019,-.938,12.019,5.557,
 12.905,5.557,12.905,7.672,12.019,7.672,12.019,10.038,8.695,10.038,
 8.695,15.254,10.60,15.254,10.60,23.803,14.147,23.803,14.147,25.96,
 18.167,25.96,18.167,18.148,19.555,18.148]
export const outbuilding=square(17.602,33.066,5.911,5.98)
const lime=0xe2dbca,trim=0xf2ecdb,reveal=0xbab4a4,shadow=0x6f6858,
 cedar=0x765036,ink=0x373831,teal=0x45534c,bronze=0x9c7947
// Offsets from the centre of each straight wall section, in matching order.
/** @typedef {[center:number,width:number,sill:number,top:number,sashes:number,blind:number,shutters?:boolean]} Opening */
/** @type {Record<number,Opening[]>} */
const windows={
 0:[[-.051,2.55,1.012,2.36,3,.29]],
 2:[[0,1.58,1.29,2.36,2,.61]],
 3:[[-1.59,1.946,.942,2.39,3,.55,true],[1.497,2.016,.942,2.39,3,.129,true]],
 7:[[0,1.59,.914,2.39,2,.08]],
 8:[[.225,1.718,1.047,2.365,2,.36]],
 9:[[.094,3.49,.861,2.39,5,.12,true]],
 11:[[-2.13,2.081,1.136,2.318,3,.46],[1.854,2.51,.934,2.318,3,.35]],
 12:[[.23,1.515,1.157,2.329,2,.7]],
 14:[[.23,2.064,.969,2.286,3,.86]],
 15:[[-1.89,1.735,1.297,2.292,2,.89],[1.42,1.659,1.291,2.292,2,.63]],
 17:[[-7.42,2.016,1.131,2.291,3,.7],[-2.09,1.327,1.56,2.291,2,.86],
  [2.56,2.29,.892,2.291,3,.75],[7.43,2.119,1.171,2.291,3,.87]]
}

/** @param {Frame} wall @param {Detail} l @param {Opening} section */
function windowBay(wall,l,[x,w,b,t,n,shade,shutters]){
 const h=t-b,m=(b+t)/2
 const q=wall.sub(x,0,0,m)
 // The reveal is open up to the sash. There is no stucco or depth decal
 // underneath the glass, including in the far silhouette.
 panes(q.sub(0,-.159),0,0,w+.009,h+.004,n,l,trim,shade,.094,.054)
 for(const s of [-1,1]){
  q.box(s*(w+.053)/2,0,-.072,.056,h,.156,reveal,M.STUCCO,s>0?8:4)
  q.box(0,s*(h+.033)/2,-.072,w,.036,.156,reveal,M.STUCCO,s>0?32:16)
  if(l)q.box(s*(w+.045)/2,0,.021,.061,h+.094,.054,trim,M.PLANK,13)
  if(shutters){
   const side=q.sub(s*(w/2+.284),.012)
   side.box(0,0,.023,.406,h,.046,teal,M.PLANK,61)
   if(l===2){
    for(const v of [-1,1]){
     side.box(.171*v,0,.052,.043,h,.036,0x4c5e52,M.PLANK,13)
     side.box(0,v*(h*.5-.048),.052,.306,.075,.035,0x55665c,M.PLANK,61)
    }
    for(let j=0;j<21;j++)side.box(0,(j-10)*(h-.217)/20,.048,.297,.024,.019,0x34443d,M.PLANK,49)
   }
  }
 }
 if(!l)return
 q.box(0,h*.5+.036,.023,w+.116,.072,.081,trim,M.PLANK,61)
 q.box(0,-h*.5-.029,.018,w+.218,.087,.242,trim,M.PLANK,61)
 if(l===2){
  for(let i=0;i<n;i++)for(const dy of [-.156,.163]){
   const gap=(w-.054)/n
   q.box((i-(n-1)/2)*gap,h*dy,-.093,gap-.045,.018,.028,trim,M.MATTE,49)
  }
  q.box(0,-h*.5-.077,.009,w+.117,.031,.085,shadow,M.PLANK,45)
 }
}

/** @param {Frame} q @param {Detail} l */
function porch(q,l){
 const h=2.055
 q.front(0,1.487,.006,1.199,h+.12,ink,M.MATTE)
 q.box(0,1.478,.033,1.008,h,.045,cedar,M.PLANK,13)
 for(const s of [-1,1]){
  q.box(.558*s,1.485,.066,.103,h+.042,.134,trim,M.PLANK,13)
  q.box(.512*s,1.483,.091,.024,h,.04,0xc1ae97,M.PLANK,13)
 }
 q.box(0,2.542,.065,1.268,.113,.136,trim,M.PLANK,61)
 q.box(0,.466,.086,1.104,.057,.154,shadow,M.TIMBER,29)
 q.front(0,1.931,.062,.778,.795,0x465153,M.WINDOW)
 if(l){
  for(let s of [-1,1]){
   const x=s*.201
   q.box(.398*s,1.93,.071,.046,.838,.034,0x65432e,M.PLANK,13)
   q.box(0,1.931+s*.407,.069,.796,.037,.041,0x805e3d,M.PLANK,61)
   q.front(x,1.017,.059,.336,.783,0x493120)
   q.box(x,1.017,.069,.292,.742,.018,cedar,M.PLANK,61)
   q.box(.132*s,1.931,.071,.023,.788,.021,0x805532,M.TIMBER,13)
   q.box(0,1.931+s*.138,.071,.766,.022,.022,0x805532,M.TIMBER,49)
  }
  q.box(.429,1.33,.066,.069,.315,.025,bronze,M.METAL,61)
  q.ball(.428,1.352,.123,.045,bronze,M.METAL)
  q.box(0,1.197,.082,.285,.073,.033,bronze,M.METAL)
  q.box(.689,1.254,.023,.062,.109,.041,ink,M.METAL)
  if(l===2){
   q.front(.689,1.25,.047,.031,.032,0xecd7ad,M.GLOW)
   q.front(0,1.199,.102,.224,.018,ink,M.IRON)
  }
 }
 if(l)sign(q,-.801,1.733,.014,.329,.142,'701',ink,'Serif',610,3)
 fixture(q.sub(-.801,.002,0,1.917),l,lantern)
}

/** @param {Frame} f @param {Detail} l */
export function cottage(f,l){
 perimeter(f,rooms,(q,i)=>{
  /** @param {number} lo @param {number} hi */
  const panel=(lo,hi,b=.071,t=2.747)=>{
   if(hi>lo+.0002)q.front((lo+hi)/2,(b+t)/2,0,hi-lo,t-b,lime,M.STUCCO)
  }
  let edge=-q.len/2
  for(const item of windows[i]||[]){
   const [x,w,b,t]=item,left=x-w/2,right=x+w/2
   panel(edge,left)
   panel(left,right,.071,b)
   panel(left,right,t)
   windowBay(q,l,item)
   edge=right
  }
  panel(edge,q.len/2)
  if(i===5)porch(q,l)
  if(i!==5&&l)q.box(0,.238,.009,q.len,.167,.023,0xb7ad96,M.STUCCO,17)
 })
 // Line the entry return. A flat soffit closes the opening into the roof.
 const port=f.sub(12.905,6.6145,pi/2)
 port.box(0,2.703,.63,2.128,.141,1.296,0xd1c5ad,M.PLANK,45)
 port.box(0,2.664,1.248,2.314,.134,.136,trim,M.PLANK,47)
 if(l){
  port.flat(0,.453,.41,.876,.516,0x72523a,M.FABRIC)
  for(const [x,z] of [[11.94,-.83],[8.617,10.139],[8.617,15.132],[10.524,23.601]]){
   f.pole(x,z,.233,2.099,.046,0xd8cebb,M.METAL,.046,7)
   f.pipe([x,2.321,z],[x-.336,2.781,z],.044,trim,M.METAL)
   f.pipe([x,.257,z],[x-.196,.169,z],.047,0xb9ab96,M.METAL)
   if(l===2)for(let h of [.451,2.086])f.pole(x,z,h,.043,.052,0x99917d,M.METAL)
  }
 }
 cottageRoof(f,l)
}

/** @param {Frame} f @param {Detail} l */
export function carriage(f,l){
 const base=f.sub(17.602,33.066)
 perimeter(f,outbuilding,q=>q.front(0,1.226,0,q.len,2.274,lime,M.STUCCO))
 const q=f.sub(14.6465,33.066,pi/2)
 q.front(0,1.205,.013,5.274,2.162,shadow,M.MATTE)
 q.front(0,1.198,.026,5.087,2.109,0xd4cbb7,M.PLANK)
 q.box(0,2.314,.064,5.48,.145,.154,trim,M.PLANK,61)
 for(let s of [-1,1])q.box(s*2.62,1.197,.067,.144,2.15,.147,trim,M.PLANK,13)
 if(l)for(let j=0;j<4;j++){
  const y=.411+j*.528
  q.front(0,y+.256,.036,5.08,.014,0x8c836e,M.MATTE)
  for(let i=0;i<8;i++){
   const x=(i-3.5)*.627
   if(j===3){
    panes(q.sub(0,.022),x,y,.538,.303,2,l,trim,.14,.026,.031)
   }else if(l===2){
    q.box(x,y,.034,.562,.412,.029,0xafa592,M.PLANK,61)
    q.box(x,y,.044,.505,.35,.029,0xd9d1bf,M.PLANK,61)
   }
  }
 }
 if(l)q.box(0,.87,.073,.216,.04,.04,ink,M.METAL,61)
 garageRoof(base,l)
}
