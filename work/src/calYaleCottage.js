// South of the College circle. The two ridges cross over the east
// window. The much lower front porch cuts into the north slope.
import {M,pi} from './palette.js'
import {site,solids} from './calAshPlan.js'
import {pane,downpipe} from './calAshMasonry.js'
import {facet} from './willowApproachCraft.js'
import {garden,grounds,garageDrive,car} from './calYaleCornerGarden.js'

const chalk=0xe5dfd0,cream=0xf5eee1,dove=0xcccbbe,lichen=0x67604f
const shadow=0x463f36,cedar=0x5a3d32,glass=0x51615c
const rise=5.121,pitch=.397
const front=f=>f.sub(-334.393,-186.702,pi)
const garage=f=>f.sub(-330.834,-158.592,-pi/2)
const main=f=>f.sub(-336.244,-179.574)

function verge(q,w,h,d,l,c=chalk){
 const y=h-w*d
 q.b.tri(q.p(-w,y,.016),q.p(w,y,.016),q.p(0,h,.016),c,M.CLAP,[-q.v,0,q.u])
 // Both halves of the bargeboard meet on a true vertical mitre.
 const rake=(X,z,a,b,color)=>{
  for(const [L,R] of [[-X,0],[0,X]]){
   const p=(x,t,k=0)=>q.p(x,h-d*Math.abs(x)-t,z+k)
   q.b.quad(p(L,b),p(R,b),p(R,a),p(L,a),color,M.PLANK)
   q.b.quad(p(L,b,-.106),p(R,b,-.106),p(R,b),p(L,b),color,M.PLANK)
  }
 }
 rake(w+.356,.343,0,.167,cream)
 if(l){
  rake(w,.22,.167,.262,dove)
  for(let s of [-1,1])q.box(s*w*.659,y+(h-y)*.327-.322,.168,.095,.105,.421,cream,M.PLANK,29)
 }
}
// Ridge runs in local z. Extend the plane to the rake at either end.
function pitched(q,w,h,d,start,end,color=lichen){
 for(const s of [-1,1]){
  const x=s*(w+.391)
  facet(q,[0,start,x,start,x,end,0,end],u=>h-s*u*d,color,M.ROOF,.104,dove)
  q.box(x,h-(w+.391)*d-.071,(start+end)/2,.098,.164,end-start+.018,cream,M.PLANK,31)
 }
}

function canopy(f,l){
 const q=main(f),b=front(f)
 // The outer valley follows the intersection of the porch plane and
 // the north roof. Matching their end points avoids a second roof below.
 const x=1.851,W=5.813,w=3.571,h=4.298
 const valley=(h-rise)/pitch
 const zw=-5.548,half=valley-zw
 facet(q,[-W,0,W,0,W,zw,x+half,zw,x,valley,x-half,zw,-W,zw],
  (_,v)=>rise+v*pitch,lichen,M.ROOF,.112,dove)
 for(let s of [-1,1]){
  facet(q,[x,valley,x+s*half,zw,x+s*w,zw,x+s*w,-7.513,x,-7.513],
   u=>h-(u-x)*s*pitch,0x716753,M.ROOF,.111,dove)
  facet(q,[0,0,s*W,0,s*W,W],(_,v)=>rise-v*pitch,lichen,M.ROOF,.111,dove)
  facet(q,[0,0,s*W,W,s*W,9.228,0,9.228],u=>rise-s*u*pitch,0x6c6353,M.ROOF,.107,dove)
  q.box(s*W,2.717,7.49,.102,.172,3.497,cream,M.PLANK,31)
  b.box(s*w,2.813,-.831,.088,.164,2.043,cream,M.PLANK,31)
 }
 q.box(-2.554,2.849,zw,6.493,.179,.127,cream,M.PLANK,31)
 verge(q.sub(5.344,0,-pi/2),5.154,rise,pitch,l)
 verge(q.sub(-5.303,0,pi/2),5.144,rise,pitch,l)
 verge(q.sub(0,8.716),5.372,rise,pitch,l)
 verge(b,3.203,h,pitch,l,dove)
 if(!l)return
 for(const g of [b,q.sub(5.344,0,-pi/2)]){
  const y=g===b?3.616:4.436
  g.box(0,y,.028,.544,.364,.073,cream,M.PLANK,29)
  g.front(0,y,.073,.448,.282,shadow,M.IRON)
  for(let i=-2;i<=2;i++)g.box(0,y+.053*i,.087,.472,.021,.053,dove,M.PLANK,21)
 }
}
function hearth(q,l){
 // The aerial on the brick stack is visible above the hedge from Yale.
 const a=q.sub(3.71,-2.577,-.014)
 a.box(0,4.474,0,.817,2.233,.591,0x99573d,M.BRICK,15)
 a.box(0,5.658,0,.967,.157,.701,0xb27659,M.BRICK,31)
 a.box(0,5.826,0,.658,.188,.417,0x8e543c,M.BRICK,31)
 if(!l)return
 a.pole(-.427,.251,4.083,3.471,.027,0x675f54,M.METAL,.015,6)
 const b=a.sub(-.427,.251,-.524)
 b.box(0,7.373,0,1.543,.038,.027,shadow,M.METAL)
 for(let i=0;i<5;i++)b.box(-.686+.326*i,7.402,0,.018,.021,.994-.119*i,0x857764,M.METAL)
}
function porch(q,l){
 q.box(0,1.761,-1.957,6.447,2.551,.19,chalk,M.CLAP,1)
 q.box(0,2.958,-.929,6.512,.237,2.101,cream,M.PLANK,47)
 for(let x of [-2.997,.817,2.983]){
  q.box(x,1.776,0,.236,2.489,.255,cream,M.PLANK,15)
  q.box(x,.911,0,.419,.637,.451,dove,M.CLAP,31)
  if(l){
   q.box(x,1.244,0,.464,.067,.484,cream,M.PLANK,31)
   q.box(x,2.763,0,.348,.116,.321,cream,M.PLANK,15)
  }
 }
 for(let x of [-2.817,-1.24,.336])q.box(x,1.032,.017,.118,.832,.113,0x303b35,M.IRON,29)
 for(let y of [.731,1.396])q.box(-1.124,y,.035,3.778,.052,.092,0x293933,M.IRON)
 if(l)for(let i=1;i<26;i++)q.box(-2.977+.143*i,1.05,.044,.02,.64,.022,0x24372e,M.IRON,15)
 pane(q,l,-1.044,1.834,-1.819,2.853,1.478,cream,glass,2,4,false,.058)
 q.box(1.873,1.654,-1.791,1.143,2.142,.169,cream,M.PLANK,29)
 q.front(1.873,1.639,-1.697,.984,2.007,cedar,M.PLANK)
 if(!l)return
 pane(q,l,1.873,2.126,-1.68,.758,.791,0x694e37,glass,2,3,false,.039)
 for(let s of [-1,1])q.front(1.873+s*.203,1.159,-1.679,.335,.826,0x79523b,M.PLANK)
 q.ball(2.287,1.548,-1.649,.056,0xad8858,M.METAL)
 q.box(.98,2.124,-1.736,.148,.321,.182,shadow,M.IRON,29)
 q.front(.98,2.124,-1.634,.103,.206,0xffe2a3,M.GLOW)
}
function cottage(f,l,g){
 const q=main(f),p=front(f)
 if(g){
  solids(g,q,[[-5.303,5.344,-5.148,8.716],[-11.908,-5.24,-4.316,3.317]])
  for(let x of [-2.997,.817,2.983])g.rect(p,x,0,.414,.45,.026)
  g.rect(p,-1.09,.02,3.774,.081,.023)
  g.rect(p,0,-1.829,6.345,.136,.028)
 }else{
  q.box(.02,1.591,1.784,10.647,2.988,13.864,chalk,M.CLAP,15)
  q.box(.015,.334,1.783,10.703,.508,13.897,0x9c8a75,M.STUCCO,15)
  // Low rear addition under the second tree, offset from the main ridge.
  const wing=q.sub(-11.908,-.994,pi/2)
  wing.box(0,1.448,-3.329,6.478,2.732,6.666,dove,M.CLAP,13)
  pitched(wing,3.239,4.197,.362,-6.945,.324)
  verge(wing,3.239,4.197,.362,l,dove)
  pane(wing,l,.31,1.819,.014,2.118,1.063,cream,glass,1,3,true)
  const long=wing.sub(3.239,-3.284,-pi/2)
  pane(long,l,.376,1.897,.017,2.28,1.343,cream,glass,2,3)
  const east=q.sub(5.344,0,-pi/2),rear=q.sub(0,8.716)
  pane(east,l,1.592,1.798,.013,2.467,1.488,cream,glass,2,3)
  pane(east,l,-2.063,2.094,.013,1.417,.807,cream,glass,1,2,true)
  pane(east,l,-5.995,1.841,.013,2.214,1.164,cream,glass,1,3)
  pane(q.sub(-3.31,-5.148,pi),l,.05,1.87,.021,2.497,1.384,cream,glass,2,3)
  for(let s of [-1,1]){
   pane(rear,l,s*2.746,1.795,.014,2.06,1.281,cream,glass,1,3,s>0)
   downpipe(east,l,s*4.842,2.751,.118,0x999586)
  }
  canopy(f,l)
  hearth(q,l)
  porch(p,l)
 }
 garden(f,l,g)
}

// Two plain white doors with three recessed lights apiece.
function carriage(q,l,x){
 q.box(x,1.213,.016,2.734,2.166,.127,shadow,M.PLANK,29)
 q.front(x,1.232,.083,2.619,2.107,cream,M.MATTE)
 for(let i=-1;i<=1;i++){
  const u=x+.809*i
  q.front(u,1.893,.091,.731,.591,0x9e9888,M.PLANK)
  q.front(u,1.893,.096,.687,.554,0x343c3e,M.WINDOW)
  if(l)q.front(u,1.893,.102,.036,.56,cream,M.PLANK)
 }
 if(!l)return
 for(const s of [-1,1])q.box(x+s*1.282,1.232,.101,.063,2.099,.046,cream,M.PLANK,29)
 for(const y of [.235,.661,1.092,1.555]){
  q.front(x,y,.098,2.468,.009,0xb4ad9e,M.MATTE)
  q.front(x,y-.012,.098,2.468,.013,0xfdf5eb,M.MATTE)
 }
 q.box(x,.679,.103,.141,.033,.031,0x989687,M.METAL,29)
}
function refuse(q,l,c){
 const dark=0x373632
 q.box(0,.664,0,.531,.867,.558,c,M.MATTE,15)
 q.box(0,1.122,0,.578,.082,.618,c,M.MATTE,31)
 if(!l)return
 for(let side of [-1,1]){
  q.pipe([side*.236,.239,-.208],[side*.334,.239,-.208],.093,dark,M.MATTE,.093,9)
  q.box(side*.134,.655,.281,.025,.58,.031,c,M.MATTE,29)
 }
 q.box(0,1.176,-.278,.49,.037,.061,dark,M.MATTE)
 q.front(0,.87,.287,.096,.063,0xc3bfaf,M.MATTE)
}
function coachHouse(f,l,g){
 const q=garage(f)
 if(g){
  g.rect(q,0,-3.088,6.241,6.217,.063)
  g.rect(q,-2.731,.438,1.146,.635,.027)
  car.block(g)
  return
 }
 q.box(0,1.271,-3.096,6.252,2.441,6.192,dove,M.CLAP,15)
 pitched(q,3.126,3.409,.307,-6.528,.405,0x5e5749)
 verge(q,3.126,3.409,.307,l)
 verge(q.sub(0,-6.192,pi),3.126,3.409,.307,l)
 for(let s of [-1,1]){
  carriage(q,l,1.459*s)
  const side=q.sub(s*3.126,-3.092,-s*pi/2)
  pane(side,l,-.645,1.694,.022,1.472,.774,cream,glass,1,3,s<0)
  downpipe(side,l,s*2.834,2.326,.124,0xadaa9f)
 }
 q.box(0,1.277,.036,.148,2.259,.177,cream,M.PLANK,29)
 q.box(0,2.382,.042,5.784,.139,.172,cream,M.PLANK,29)
 q.box(0,2.741,.041,.354,.321,.123,cream,M.PLANK,29)
 q.front(0,2.741,.109,.29,.242,0x5c564d,M.METAL)
 if(l)for(let i=-2;i<=2;i++)q.front(0,2.741+i*.043,.115,.28,.017,dove,M.PLANK)
 refuse(q.sub(-2.392,.499,.012,.023),l,0x3c4840)
 refuse(q.sub(-3.051,.523,-.042,.023),l,0x34516c)
}

export const yaleCorner=[
 site(44496,cottage,(f,g)=>cottage(f,0,g),grounds),
 {...site(44385,coachHouse,(f,g)=>coachHouse(f,0,g),garageDrive),extra:car.add}
]
