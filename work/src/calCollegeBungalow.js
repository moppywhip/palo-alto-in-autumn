// @ts-check
import {verge} from './calCollegeVerge.js'
// 277 College. White double bargeboards, a shallow shed over the
// entrance, square projecting purlins and a clipped hedge at the gate.
/** @import {Frame,Batch} from './mesh.js' */
/** @import {Placement,Detail} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,tint,rng} from './palette.js'
import {site,ash,apron,wall,solids} from './calAshPlan.js'
import {cover,roofWindow,infill,spout,window,number,vent} from './calCollegeTimber.js'
import {arbor,arborBounds} from './calCollegeTrellis.js'
import {facet,square} from './willowApproachCraft.js'
import {course,transomDoor} from './woodwork.js'
import {bush,tuft,pots} from './garden.js'

const boards=0xb9ac91,ivory=0xeee2c9,stem=0xa29b79,shake=0x7a6655
const jamb=0x654432,rail=0x835636,brick=0x985637,wood=0x795540,stone=0xbbab93
const door=1.543,base=.628,walk=.165
const ridge={x:.016,y:4.598,pitch:.292,left:-5.216,right:5.183,front:.453,rear:-12.996}
const low={x:-1.791,y:4.063,pitch:.299,left:-5.155,right:1.121,front:2.362,rear:-.414}
const tail={x:-2.332,y:3.862,pitch:.259,left:-5.037,right:.352,front:-10.078,rear:-15.929}
/** @template {Batch|null} B @param {Frame<B>} f */
const frame=f=>f.sub(221.261,-173.477,pi+.0064)
const paving=apron(),ground=frame(ash(null))
paving.put(ground,[-5.12,-1.507,4.575,-1.566,4.687,6.509,-5.282,6.486],.146,0x6a753e,M.GRASS)
paving.put(ground,[-4.937,1.719,.896,1.651,.803,2.815,-.767,3.465,-2.065,3.214,-4.86,3.764],.16,0x73583d,M.SOIL)
paving.put(ground,[.674,.063,2.639,.034,2.294,3.638,2.66,5.368,2.684,7.532,1.575,7.615,1.498,5.853,1.019,3.57],walk,0xbdaa93,M.CONCRETE)
paving.put(ground,square(1.886,.745,2.405,1.794),base,stone,M.CONCRETE)
for(let i=0;i<2;i++)paving.put(ground,square(door,.165+1.642+i*.33,1.497,.33),
 base-(i+1)*(base-walk)/3,0xb39277,M.CONCRETE,.09,2)
paving.put(ash(null),[212.823,-182.786,216.014,-182.787,218.131,-179.945,218.046,-173.406,216.418,-172.691,
 216.494,-160.039,219.128,-158.839,218.959,-157.524,213.678,-157.054,213.701,-179.573],.162,0xb2a18b,M.AGGREGATE)
paving.slab(214.301,221.826,-157.592,-151.824,0x937757,M.SOIL,.124)

/** @param {Frame} q @param {Detail} l */
function gables(q,l){
 infill(q,ridge,-4.326,4.38,3.217,0,boards,M.CLAP)
 infill(q.sub(0,-12.417,pi),{...ridge,x:-ridge.x},-4.38,4.326,3.217,0,boards,M.CLAP)
 infill(q.sub(0,1.917),low,-4.375,.968,3.071,0,boards,M.CLAP)
 infill(q.sub(0,-15.581,pi),{...tail,x:-tail.x},.398,4.326,3.173,0,boards,M.CLAP)
 cover(q,l,ridge,shake,ivory)
 cover(q,l,low,0x786350,ivory)
 cover(q,l,tail,0x807160,ivory)
 // The porch roof leaves the lower gable in front of its uphill edge.
 facet(q,[.861,-.09,4.807,-.09,4.807,1.949,.848,1.949],(x,z)=>3.217-.142*z,0x837664,M.ROOF,.112,0xc7b29a)
 q.box(2.85,2.895,1.954,3.967,.165,.083,ivory,M.PLANK)
 q.beam([4.807,3.147,-.09],[4.807,2.861,1.954],.164,.089,ivory,M.PLANK)
 for(const r of [ridge,low]){
  const z=r.front-.533
  for(const s of [-1,0,1]){
   const x=r.x+s*(r===low?2.038:3.133),h=r.y-Math.abs(x-r.x)*r.pitch
   q.box(x,h-.214,z+.237,.144,.168,.778,jamb,M.PLANK)
   q.box(x,h-.232,z+.22,.127,.104,.835,0x926745,M.PLANK)
   if(s&&l)q.beam([x,h-.506,z+.018],[x,h-.291,z+.371],.064,.082,ivory,M.PLANK)
  }
  for(let j=-3;j<=3;j++){
   const y=r.y-.349-.024*Math.abs(j)
   q.front(r.x+j*.113,y,z+.09,.059,.18-.018*Math.abs(j),0x534837,M.MATTE)
  }
 }
 if(!l)return
 roofWindow(q,ridge,1.731,-10.313,1.138,.991,0x454239)
 for(const [x,z]of [[-2.933,-2.94],[-.517,-7.092],[1.072,-5.631],[-2.919,-6.237]]){
  const h=ridge.y-Math.abs(x-ridge.x)*ridge.pitch
  q.pole(x,z,h-.173,.547,.079,0x978775,M.METAL,.074,7)
  q.pole(x,z,h+.362,.089,.119,0xb09f88,M.METAL,.053,7)
 }
}
/** @param {Frame} q @param {Detail} l */
function body(q,l){
 q.box(.027,1.558,-6.2085,8.706,3.318,12.417,boards,M.CLAP,15)
 q.box(-1.7035,1.489,.956,5.343,3.164,1.922,boards,M.CLAP,13)
 q.box(-2.361,1.532,-13.999,3.928,3.282,3.164,stem,M.CLAP,14)
 const bay=q.sub(0,1.917)
 for(const [x,w,n]of [[-3.011,1.655,2],[-.668,1.537,2]]){
  window(bay,l,x,1.987,w,1.266,n,ivory,3)
  vent(bay,l,x,.414)
 }
 course(bay,-1.691,0,5.261,.174,3.039,0xb29e80,l,.135)
 transomDoor(q.sub(door,0),0,base,0x6a4935,ivory,l,3)
 number(q,l,2.577,2.116,.016,'277')
 window(q,l,3.658,1.987,1.019,1.282,1,ivory,3)
 for(const x of [-4.264,.829]){
  bay.box(x,1.619,.014,.14,2.928,.091,ivory,M.PLANK,29)
  bay.box(x,.614,.031,.18,.193,.12,0xc4b597,M.PLANK)
 }
 // The timber posts sit on heavy painted plinths either side of the steps.
 for(const x of [2.589,4.16]){
  const p=q.sub(x,1.465)
  p.box(0,.559,0,.444,.916,.45,brick,M.BRICK,31)
  p.box(0,1.029,0,.511,.113,.517,ivory,M.CONCRETE)
  p.box(0,1.925,0,.236,1.811,.23,ivory,M.PLANK)
  p.box(0,2.711,0,.327,.121,.333,ivory,M.PLANK)
  if(l)p.beam([0,2.302,.011],[(x<3?-1:1)*.414,2.791,.034],.091,.106,ivory,M.PLANK)
 }
 q.box(3.342,2.786,1.443,2.586,.19,.22,0xdfceac,M.PLANK)
 q.box(3.368,.711,1.467,1.363,.157,.169,0xd2bc98,M.PLANK)
 const east=q.sub(-4.326,0,pi/2),west=q.sub(4.38,0,-pi/2)
 for(const x of [1.826,5.179,8.614,10.937]){
  window(east,l,-x,1.968,1.38,1.251,2,ivory,2)
  window(west,l,x,x===5.179?2.133:1.942,x>8?.813:1.52,x>8?.721:1.153,x>8?1:2,ivory,3)
  vent(west,l,x+.44)
 }
 for(const x of [-2.647,-.741])window(q.sub(0,-12.417,pi),l,x,1.974,1.308,1.174,2,ivory)
 window(q.sub(0,-15.581,pi),l,2.164,1.884,2.091,1.137,3,ivory,2)
 spout(west,l,11.918,.03,3.133,0x907862,.789)
 spout(east,l,-7.767,.037,3.122,0x987a60,.828)
 if(!l)return
 q.pole(2.261,.291,2.61,.425,.023,wood,M.METAL)
 q.pole(2.261,.291,2.392,.23,.093,0xf4c585,M.GLOW,.112,6)
 q.pole(2.261,.291,2.617,.091,.151,wood,M.METAL,.038,6)
 for(const t of [-1,1]){
  const x=door+t*.736
  q.pipe([x,1.343,1.392],[x,1.027,2.33],.024,0x50483f,M.IRON)
  q.pole(x,2.279,.153,.899,.027,0x514438,M.IRON)
 }
}
/** @param {Frame} q @param {Detail} l */
function garden(q,l){
 const r=rng(2777)
 for(const [a,b]of [[-5.142,1.371],[2.889,3.348]]){
  const x=(a+b)/2,n=Math.ceil((b-a)/.151)
  for(const h of [.362,.868])q.box(x,h,6.209,b-a,.093,.077,rail,M.PLANK)
  for(let i=0;i<=n;i++){
   const t=a+(b-a)*i/n,h=1.018+.042*Math.sin(i*.573)
   if(l||i%2===0)q.box(t,h/2+.122,6.256,l?.094:.155,h,.052,tint(wood,r.b(.91,1.118)),M.PLANK,31)
   if(i%5===0)bush(q,t,.143,5.912,.584,r.b(1.158,1.428),r.pick([0x72813b,0x5e7230,0x617531]),r,l)
  }
  for(const t of [a,b])q.box(t,.706,6.188,.135,1.196,.122,jamb,M.PLANK)
 }
 for(const [x,z,w,h]of [[-4.447,3.725,.832,2.559],[-3.281,2.831,.685,1.514],[-2.148,2.915,.655,.974],
  [-.891,2.858,.794,1.231],[.074,2.798,.532,1.088],[3.938,2.295,.617,1.767]]){
  bush(q,x,.154,z,w,h,r.pick([0x7a8a3a,0x567036,0x71813d,0x526237]),r,l)
 }
 if(!l)return
 for(let i=0;i<17;i++)tuft(q,r.b(-3.863,.19),.15,r.b(3.11,4.009),.327,r.b(.231,.538),r.pick([0x849246,0x9b9131]),r)
 pots(q,2.803,.544,r,l,.764,0xac6242,base-.004)
}
/** @param {Frame} f @param {Detail} l */
function draw(f,l){
 verge(f,l,277)
 const q=frame(f)
 gables(q,l)
 body(q,l)
 garden(q,l)
 arbor(f,l)
}
/** @param {Placement} f @param {Obstacles} g */
function walls(f,g){
 const q=frame(f)
 solids(g,q,[[-4.326,4.38,0,-12.417],[-4.375,.968,1.917,0],[-4.325,-.397,-12.405,-15.581]])
 wall(g,q,-5.142,6.084,1.371,6.091,.265)
 wall(g,q,2.889,6.12,3.362,6.122,.241)
 wall(g,q,-4.148,3.431,.051,2.802,.561)
 wall(g,q,2.577,1.459,4.136,1.459,.207)
 for(const t of [-1,1])wall(g,q,door+t*.736,1.264,door+t*.736,2.313,.031)
 arborBounds(f,g)
}
export const bungalow277=site(44714,draw,walls,paving)
