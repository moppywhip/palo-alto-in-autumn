// @ts-check
// 261 College. A return walk beside the redwood connects the shed to the
// garage's side door. The other end of the walk is a brick sitting area.
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,tint,rng} from './palette.js'
import {ash,apron,site,solids,wall} from './calAshPlan.js'
import {square,facet,span} from './willowApproachCraft.js'
import {cover,infill,vent,spout} from './calCollegeTimber.js'
import {service,pane} from './calAshMasonry.js'
import {cushion} from './upholstery.js'
import {pots} from './garden.js'

const stucco=0xdac497,blue=0x55747a,green=0x436959,slate=0x76614c
const concrete=0xb1a08b,white=0xe1dbca,iron=0x363737,wood=0x885e40
const grade=apron(),f=ash(null)
const y=.15
grade.put(f,[236.879,-156.619,240.238,-156.735,240.296,-154.123,241.752,-150.786,241.922,-147.439,237.61,-147.309],
 y,concrete,M.AGGREGATE)
grade.put(f,[240.124,-155.894,246.782,-156.015,247.383,-152.79,247.099,-151.98,
 246.171,-151.32,244.843,-151.046,241.157,-150.986,240.114,-151.909],.174,0xa57550,M.BRICK)
grade.put(f,[240.899,-151.622,246.785,-151.663,247.414,-151.023,247.614,-144.452,
 241.799,-144.069,241.453,-148.229],.138,0x698a40,M.GRASS)
grade.put(f,[241.213,-145.667,241.345,-147.535,242.717,-147.46,244.038,-146.945,
 245.832,-146.816,245.823,-145.782,243.804,-145.807,242.356,-146.209],.161,0x927b61,M.CONCRETE)
const house={x:-.058,y:3.429,left:-2.434,right:2.399,pitch:.326,front:.576,rear:-6.158}
const pad=.185
/** @param {Frame} q @param {Detail} l */
function garage(q,l){
 const w=3.697
 q.box(0,1.417,-2.878,w,2.976,5.756,stucco,M.STUCCO,12)
 cover(q,l,house,slate,0x506961)
 infill(q,house,-w/2,w/2,-.053,0,stucco)
 infill(q.sub(0,-5.756,pi),{...house,x:-house.x},-w/2,w/2,-.051,0,stucco)
 const side=q.sub(-w/2,0,pi/2)
 service(side,l,-1.428,.003,blue,1.027,2.131)
 spout(side,l,-.433,0,2.72,0xded4c2,.47)
 vent(side,l,-2.604,.341)
 q.box(0,1.349,.067,3.212,2.451,.148,0x44605f,M.PLANK,29)
 q.front(0,1.321,.148,3.076,2.37,blue,M.PLANK)
 q.box(0,2.706,.156,.295,.114,.146,0xd8d4c3,M.METAL)
 if(!l)return
 for(let j=0;j<4;j++){
  const a=.45+.579*j
  for(let i=-1.5;i<2;i++){
   q.box(i*.752,a,.158,.646,.411,.041,tint(blue,.71),M.PLANK,29)
   q.front(i*.752,a,.186,.594,.346,tint(blue,1.082),M.PLANK)
  }
  q.front(0,a-.276,.169,3.061,.019,0x3c5155,M.MATTE)
 }
 q.box(0,.871,.195,.184,.048,.058,iron,M.IRON)
 for(const x of [-1.733,1.733])q.box(x,1.286,.019,.085,2.359,.158,white,M.PLANK,29)
 q.disk(0,2.707,.239,.081,.041,white,M.GLOW,11)
}
/** @param {Frame} q @param {Detail} l */
function storage(q,l){
 q.box(0,1.26,-1.063,3.418,2.668,2.126,0xd7bfa4,M.CLAP,15)
 facet(q,square(0,-1.036,3.812,2.584),(x,z)=>2.722+.103*z,0x56726a,M.METAL,.14,0x9f8061)
 q.box(0,2.668,.236,3.843,.152,.092,green,M.PLANK)
 pane(q,l,-1.044,1.827,.048,.744,.593,0xebd7b7,0x55514a,1,2)
 service(q,l,.703,.009,0xdabea0,.907,2.018)
 q.box(.703,1.128,.221,.867,.074,.033,0xf4e0bd,M.PLANK)
 q.box(1.409,1.233,.422,.526,1.005,.732,0x805337,M.PLANK)
 q.box(1.409,1.774,.413,.623,.111,.808,0x877456,M.PLANK)
 if(!l)return
 for(let j=-7;j<=7;j++){
  const x=j*.217
  q.front(x,1.321,.006,.014,2.422,0xb1987f,M.PLANK)
 }
 q.box(.721,1.946,.207,.231,.084,.038,green,M.IRON)
 for(const x of [-1.648,1.633])q.box(x,1.394,.003,.092,2.527,.156,white,M.PLANK,29)
 const p=q.sub(-1.731,-1.025,pi/2)
 for(let j=-4;j<=4;j++)p.front(j*.233,1.245,0,.021,2.467,0xae8e66,M.PLANK)
}
/** @param {Frame} q @param {Detail} l @param {number} n */
function seat(q,l,n){
 const w=n*.647+.104
 q.box(0,.314,.006,w,.081,.719,iron,M.IRON,31)
 for(const s of [-1,1]){
  const p=q.sub(s*(w*.5-.016),0)
  for(const z of [-.358,.358])p.box(0,.313,z,.031,.617,.032,iron,M.METAL,15)
  p.box(0,.617,0,.039,.029,.763,iron,M.METAL)
  p.box(0,.012,0,.035,.022,.761,iron,M.METAL,15)
  p.beam([0,.611,-.345],[0,.927,-.445],.029,.034,iron,M.METAL)
 }
 q.box(0,.931,-.446,w,.034,.037,iron,M.METAL)
 if(!l)return
 for(let j=0;j<n;j++){
  const x=(j-(n-1)/2)*.647
  cushion(q,1,x,.418,.036,.638,.141,.656,0xa9a8a3)
  cushion(q,1,x,.724,-.287,.631,.533,.147,0xbbbab6,-1,-.214,.021*(j-.34))
  if(l===2)cushion(q,1,x+.064,.678,-.136,.425,.456,.204,0xe9e5dc,-1,-.313,-.125)
 }
}
/** @param {Frame} q @param {Detail} l */
function patio(q,l){
 q.flat(0,.001,0,3.411,2.639,0xdad4c6,M.FABRIC)
 for(let i=-10;i<=10;i++)q.flat(i*.164,.004,0,.081,2.635,iron,M.FABRIC)
 seat(q.sub(0,-1.108,.016),l,2)
 for(const s of [-1,1])seat(q.sub(s*1.331,.146,s*1.172),l,1)
 q.box(0,.474,-.112,1.112,.043,.673,0x80634b,M.PLANK)
 if(!l)return
 for(const s of [-1,1])for(const t of [-1,1])q.box(s*.511,.236,-.112+t*.293,.034,.455,.039,iron,M.IRON,15)
 pots(q,.048,-.114,rng(261667),l,.569,0xf3d98c,.503)
}
/** @param {Frame} f @param {Detail} l */
function draw(f,l){
 garage(f.sub(239.696,-147.661,pi-.018),l)
 storage(f.sub(244.102,-145.911,pi-.037),l)
 patio(f.sub(243.343,-153.228,-.031,pad),l)
 const side=span(f,247.778,-158.153,247.682,-151.123)
 for(const x of [-3.371,-.429,3.363])side.pole(x,0,.151,.988,.031,green,M.METAL)
 side.box(0,1.121,0,6.765,.041,.041,green,M.METAL)
 side.box(0,.643,.002,6.756,.032,.038,green,M.METAL)
 const end=span(f,236.089,-139.788,247.247,-140.089)
 end.box(0,.972,0,end.len,1.739,.176,0xb5a178,M.BRICK,31)
 end.box(0,1.847,0,end.len+.06,.094,.226,0x998664,M.CONCRETE)
 const fence=span(f,247.498,-140.202,247.884,-159.224)
 fence.box(0,1.021,0,fence.len,1.826,.082,wood,M.PLANK,31)
 if(!l)return
 for(let x=-fence.len/2;x<=fence.len/2;x+=1.898){
  fence.box(x,.995,0,.114,1.95,.153,tint(wood,.716),M.PLANK,31)
  if(l===2)for(let i=1;i<11&&x+i*.171<fence.len/2;i++)
   fence.box(x+.171*i,1.041,0,.144,1.791,.104,tint(wood,.769+(i*61%13)*.033),M.PLANK,3)
 }
 for(let i=0;i<10;i++)f.flat(238.703+i*.041,.156,-155.123+i*.746,2.834,.018,0x917d65,M.MATTE)
}
/** @param {Placement} f @param {Obstacles} g */
function walls(f,g){
 solids(g,f.sub(239.696,-147.661,pi-.018),[[-1.849,1.849,-5.756,0]])
 solids(g,f.sub(244.102,-145.911,pi-.037),[[-1.709,1.709,-2.126,0],[1.116,1.691,0,.766]])
 const p=f.sub(243.343,-153.228,-.031)
 solids(g,p,[[-.713,.726,-1.536,-.741],[-.548,.548,-.471,.256]])
 for(const s of [-1,1])g.post(p,s*1.331,.146,.47)
 wall(g,f,247.778,-158.153,247.682,-151.123)
 wall(g,f,236.089,-139.788,247.247,-140.089,.117)
 wall(g,f,247.498,-140.202,247.884,-159.224,.091)
}
export const ochreGarage=site(44721,draw,walls,grade)
