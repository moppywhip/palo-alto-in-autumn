// The entrance faces El Camino. The splayed windows, deep arch and
// group of three brass bells are on the same axis as the nave.
import {M,pi} from './palette.js'
import {arch} from './calAshMasonry.js'
import {sign} from './atlas.js'
import {arcade,embrasure,treble,limestone,white} from './calOxfordAnandaBells.js'

const iron=0x3e3026,oak=0x914835,clay=0xb96948,rose=0xbd725b
const terra=0x9b563d,brass=0xc6a362
export const entryHeight=.669
function door(q,l){
 const key=3.297
 const bands=[[2.166,1.001,.117,terra],[2.414,1.128,.239,clay],[2.662,1.249,.295,terra],
  [2.912,1.374,.328,clay],[3.166,1.502,.375,0xc27654]]
 q.arch(0,.72,.014,2.318,3.771,0x894430,M.STUCCO)
 for(let [w,h,z,c]of bands){
  arch(q,0,key,z,w,h,z-.003,c,M.STUCCO,l===0?10:22,.131)
  for(let sx of [-1,1]){
   q.box((w/2+.063)*sx,(key+.746)/2,z*.5,.132,key-.746,z,c,M.STUCCO,13)
  }
 }
 for(let i of [-1,1]){
  const a=i*.533
  q.box(i*1.343,3.279,.181,.698,.085,.501,clay,M.STUCCO)
  q.box(i*1.344,3.178,.225,.621,.067,.421,terra,M.STUCCO)
  q.box(i*1.347,3.124,.222,.589,.038,.379,0xcc7453,M.STUCCO)
  q.box(a,1.878,.067,1.058,2.484,.102,oak,M.PLANK,29)
  q.box(a,1.889,.104,.992,2.323,.064,rose,M.PLANK,29)
  for(let j=0;j<4;j++){
   const y=1.133+j*.535
   q.box(a,y,.142,.771,.416,.028,oak,M.PLANK,29)
   q.front(a,y,.166,.718,.362,j<2?0xa85b45:0x433630,j<2?M.PLANK:M.WINDOW)
  }
  q.box(a,.861,.176,1.025,.377,.028,iron,M.METAL,29)
  if(l){
   q.box(.115*i,1.844,.169,.128,.507,.039,0x69452e,M.METAL)
   q.pipe([.097*i,1.626,.232],[.097*i,2.059,.232],.024,brass,M.METAL,.025,7)
   for(let y of [1.656,2.011])q.box(.099*i,y,.206,.039,.048,.087,brass,M.METAL)
  }
 }
}
function wall(q,l){
 const w=5.596,c=limestone
 const ledge=5.351
 const draw=(a,b,h,H)=>q.front((a+b)/2,(h+H)/2,0,b-a,H-h,c,M.STUCCO)
 draw(-w,w,.036,1.773)
 draw(-w,w,3.106,ledge)
 let t=-w
 for(const x of [-3.434,3.434]){
  draw(t,x-.417,1.773,3.106)
  t=x+.417
  embrasure(q,x,2.4395,-.357,.522,1.035,.357)
 }
 draw(t,w,1.773,3.106)
 for(let sx of [-1,1]){
  const a=2.243*sx,b=w*sx
  const p=(x,y)=>q.p(x,y,0)
  const A=[p(a,ledge),p(b,ledge),p(b,6.268),p(a,8.114)]
  if(sx===-1)A.reverse()
  q.b.quad(...A,c,M.STUCCO)
  q.beam([b,6.271,.016],[0,9.341,.016],.136,.144,0x47382d,M.PLANK)
 }
 treble(q,l)
 draw(-2.243,2.243,7.351,8.114)
 q.b.tri(q.p(-2.243,8.114,0),q.p(2.243,8.114,0),q.p(0,9.359,0),c,M.STUCCO)
 q.box(0,9.334,.043,.382,.443,.344,white,M.STUCCO)
 q.box(0,9.529,.049,.493,.121,.416,limestone,M.STUCCO)
 q.pole(0,.018,9.59,.349,.021,brass,M.METAL,.016,6)
 if(!l)return
 q.disk(0,9.342,.222,.154,.157,0x8f7b65,M.STUCCO,8)
 q.disk(0,9.36,.228,.113,.103,0xb6a894,M.STUCCO,8)
 // Shallow button housing on the left jamb.
 q.box(-1.414,1.975,.413,.181,.289,.108,0xd0bc8e,M.METAL)
 q.front(-1.413,2.026,.478,.119,.124,0x373939,M.MATTE)
 q.disk(-1.416,1.89,.48,.037,.036,brass,M.METAL,9)
 sign(q,3.623,4.419,.061,2.297,.427,'ANANDA',iron,'Serif',611,1)
 sign(q,3.721,4.041,.051,3.457,.241,'CHURCH OF SELF-REALIZATION',iron,'Sans',604,1)
}
export function entrance(q,l){
 const n=q.sub(-5.598,.424)
 wall(n,l)
 door(n,l)
}
