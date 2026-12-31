// The covered approach projects toward Cambridge from the low side
// aisle. Its end parallels the street even though the ridge does not.
import {M,pi,rng,sin,cos} from './palette.js'
import {bush,tuft} from './garden.js'
import {sign} from './atlas.js'
import {span,perimeter,facet,skirt,square} from './willowApproachCraft.js'
import {solids,wall} from './calAshPlan.js'
import {church} from './calOxfordWesleyNave.js'

const beam=0x96635a,honey=0xcca18c,bark=0x775640,cream=0xefdfc2,reed=0x6c7432
const cover=[19.604,-.514,19.592,7.925,28.233,9.198,29.196,2.05,28.331,1.873,28.322,-.449]
const ceiling=(x,z)=>3.499-(z-6)*.013
const wallStone=0xc19378,foot=0xbda895
const walkway=[19.446,-.176,28.076,-.142,29.223,2.022,28.518,9.832,17.94,8.125,17.917,6.661,16.336,5.996,15.802,4.236,18.134,3.344]
export function porchPaving(p,f){
 const q=church(f)
 p.put(q,walkway,.153,0xc2b69f,M.AGGREGATE)
 p.put(q,[.048,3.41,.13,4.606,7.819,5.906,15.602,6.831,18.396,5.486,18.33,3.411],
  .173,0x7a5742,M.SOIL)
 p.put(f,square(-102.102,-107.748,.831,.873),.146,bark,M.SOIL)
}
function glass(q,l){
 // Two doors behind the planting, recessed under the canopy.
 const h=2.594,bronze=0x664039
 q.box(0,h/2+.12,.041,4.591,h,.17,bronze,M.PLANK)
 for(let i of [-1,1]){
  const a=q.sub(i*1.71,.136)
  for(let j=0;j<4;j++)a.front(0,.515+j*.572,.019,.965,.502,j%2?0x676573:0x4c4a53,M.GLAZE)
  const d=q.sub(i*.531,.131)
  d.front(0,1.508,.019,.891,1.864,0x403c45,M.GLASS)
  d.front(0,.391,.021,1.02,.296,0x99665d,M.PLANK)
  d.box(0,1.059,.044,1.017,.116,.067,0x8e6253,M.PLANK)
  if(l)for(let u of [-.282,.282])d.box(u,1.05,.117,.047,.06,.153,0x907058,M.METAL)
  d.box(0,1.066,.19,.787,.06,.063,0xb89b6f,M.METAL)
  if(l)for(let k of [0,1,2])d.box(i*.505,.454+k*.898,.064,.031,.148,.049,0x9a8068,M.METAL)
 }
 if(l){
  q.front(1.69,1.501,.161,.401,.503,0xded6bf,M.MATTE)
  for(let j=0;j<6;j++)q.front(1.696,1.649-j*.05,.17,j===5?.179:.315,j?.009:.031,0x543e37,M.MATTE)
 }
}
function board(q,l){
 q.box(0,1.601,0,.881,1.213,.101,beam,M.PLANK)
 if(!l)return
 q.front(0,1.601,.054,.801,1.127,0xab8765,M.STUCCO)
 for(let i=0;i<2;i++)for(let j=0;j<2;j++){
  const a=q.sub(.361*(i-.5),.059,0,1.532+.397*(j-.5))
  a.front(0,0,.003,.297,.377,i===j?0xffedce:0xbfd2c5,M.MATTE)
  for(let k=0;k<5;k++)a.front(-.014,.117-k*.056,.006,k===3?.143:k?.232:.204,k?.007:.027,0x755345,M.MATTE)
 }
 sign(q,0,2.076,.076,.531,.115,'WESLEY',0x58392c,'Serif',618)
}
function stoneCross(f,l){
 const q=f.sub(-94.359,-110.676)
 q.box(0,1.573,0,3.027,3.171,.334,wallStone,M.SPLITFACE,15)
 q.box(-.454,1.53,.236,.089,1.876,.089,cream,M.METAL)
 q.box(-.454,1.897,.233,.969,.077,.082,cream,M.METAL)
 board(q.sub(.714,.213),l)
 q.box(-1.378,3.178,.366,.309,.175,.225,0x745143,M.METAL)
 q.front(-1.378,3.176,.482,.221,.108,0xefcb91,M.GLOW)
 const r=rng(121455)
 for(let i=0;i<3;i++){
  const a=q.sub((i-1)*.71,.547-i*.019)
  a.pole(0,0,.154,.448,.207,0x3b5354,M.GLAZE,.314,l?11:7)
  a.pole(0,0,.551,.081,.318,0x425962,M.GLAZE,.316,l?11:7)
  if(l)bush(a,0,.568,0,.315,.532,0x455d39,r,1)
  for(let j=0;j<6;j++){
   const t=2.357*j+r.b(-.227,.127)
   a.sub(.225*sin(t),.229*cos(t),t-.786).ball(0,.842+r.b(-.14,.171),0,.131,
    r.pick([0x6c9047,0x48623d,0x56793c]),M.SHRUB,.365,.108,4)
  }
 }
}
function pier(f,l){
 const q=f.sub(-99.887,-110.19)
 q.box(0,1.605,0,1.157,3.223,.668,honey,M.SPLITFACE,15)
 q.box(0,3.195,0,1.187,.211,.758,beam,M.PLANK)
 if(l)for(let i=0;i<12;i++)for(let s of [-1,1]){
  q.box(.549*s,.343+i*.211,.317,.132,i%2?.089:.132,.134,i%3?honey:wallStone,M.SPLITFACE)
 }
 const p=q.sub(1.549,-.003)
 p.box(0,.342,0,2.009,.423,.733,wallStone,M.SPLITFACE,31)
 p.box(0,.552,.299,2.002,.103,.151,foot,M.CONCRETE)
 p.flat(0,.56,-.027,1.954,.466,bark,M.SOIL)
 const r=rng(470034)
 for(let i=0;i<7;i++){
  const x=i*.293-.884
  bush(p,x,.538,0,.293,r.b(.186,.439),r.pick([0x4c6d44,0x7a8f47,0x3d5d39]),r,1,i%3?0:0xc38878)
 }
}
function hedge(q,l,g){
 const r=rng(37682)
 if(g){
  wall(g,q,10.789,4.778,16.983,4.84,.598)
  wall(g,q,1.591,3.763,8.962,4.282,.363)
  return
 }
 for(let i=0;i<21;i++){
  const x=.239+.471*i,z=4.02+x*.059+r.b(-.22,.177)
  bush(q,x,.148,z,.536,r.b(.382,.703),r.pick([0x627733,0x688041,0x50602e,reed]),r,1,i%4===1?0xd48d6b:0)
  if(l)tuft(q,x,.164,z+.415,.302,.342,0xa3a45c,r)
 }
 bush(q,2.868,.214,4.597,.432,1.864,0x4d6930,r,1)
 bush(q,.457,.204,4.081,.52,1.705,0x678639,r,1)
 for(let i=0;i<8;i++){
  const x=i*.845+10.721
  bush(q,x,.167,4.695,.887,r.b(2.648,3.471),0x425c32,r,1)
  bush(q,x,.157,5.234,.651,r.b(.479,.721),0x67793c,r,1,i%3?0:0xbb8362)
 }
}
export function porch(f,l,g){
 const q=church(f)
 hedge(q,l,g)
 if(g){
  solids(g,f,[[-95.967,-92.868,-110.909,-109.852],[-100.475,-97.309,-110.594,-109.793]])
  g.rect(q,23.954,.241,4.673,.352,.064)
  wall(g,q,28.611,2.19,27.905,7.487,.144)
  return
 }
 facet(q,cover,ceiling,0x79665a,M.ROOF,.179,0x9a7466)
 skirt(q,cover,ceiling,.219,beam,M.PLANK)
 perimeter(q,cover,p=>p.box(0,3.478,.018,p.len,.089,.113,0xbb887e,M.METAL))
 const left=q.sub(18.244,3.483)
 if(l){
  for(let [y,w,t]of [[2.157,1.635,'WESLEY'],[1.86,2.241,'METHODIST'],[1.563,1.599,'CHURCH']])
   sign(left,0,y,.039,w,.192,t,cream,'Sans',660,18)
 }
 for(let i=0;i<4;i++){
  const x=20.133+2.507*i
  q.box(x,3.199,3.795,.184,.244,7.516,beam,M.PLANK)
  if(l&&i)q.box(x-.997,3.246,4.739,.281,.127,.321,0xe8cdad,M.GLOW)
 }
 const right=span(q,28.611,2.19,27.905,7.487)
 right.box(0,1.611,0,right.len,3.224,.318,wallStone,M.SPLITFACE,15)
 glass(q.sub(23.954,.133))
 stoneCross(f,l)
 pier(f,l)
}
