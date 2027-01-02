// @ts-check
import {verge} from './calCollegeVerge.js'
// 255 College. High metal roofs and warm lap siding. A low second
// gable shades the porch, with a path between brick posts at the curb.
/** @import {Batch,Frame} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,rng,tint} from './palette.js'
import {ash,site,apron,solids,wall} from './calAshPlan.js'
import {infill,window,spout,number} from './calCollegeTimber.js'
import {trim,wood,tallRoof,span,extension,porch} from './calCollegeSeam.js'
import {square} from './willowApproachCraft.js'
import {bush,pots,gardenTree,tuft} from './garden.js'
import {transomDoor,course} from './woodwork.js'
import {pane} from './calAshMasonry.js'

const cedar=0x775440,walnut=0x5c3c32,rail=0x614538,brick=0x9e5642
const walk=0xb6a388,foundation=0x593e38,stone=0x968368,bronze=0xa48246,white=0xf0eadb
const rise=.745,y=.164,step=1.677,door=-1.054
/** @template {Batch|null} B @param {Frame<B>} f */
const frame=f=>f.sub(255.403,-173.842,pi-.0094)
const grade=apron(),p=frame(ash(null))
grade.put(p,[-4.958,-.098,-5.047,5.943,-4.877,7.728,4.538,7.693,4.426,-.207],
 .13,0x816043,M.SOIL)
grade.put(p,[-2.044,1.353,-.052,1.42,-.201,3.466,-.641,4.799,-.552,5.488,-.124,6.718,
 -.072,8.951,-1.787,8.94,-1.825,6.893,-2.07,5.552,-2.129,4.709,-1.906,3.421],y,walk,M.AGGREGATE)
grade.put(p,square(-1.887,.771,5.054,1.812),rise,0x976f52,M.PLANK)
for(let j=0;j<3;j++)grade.put(p,square(door,step+.179+j*.358,1.732,.358),rise-(rise-y)*(j+1)/4,
 0x978572,M.CONCRETE,.087,2)
grade.put(p,[1.984,.061,2.883,.11,3.721,1.307,4.231,3.112,4.631,3.178,4.71,3.834,4.067,3.933,
 3.516,3.443,3.079,2.001,2.622,1.244,2.066,.985],.143,0x947456,M.GRAVEL)

/** @param {Frame} q @param {Detail} l */
function facade(q,l){
 // The main gable continues down behind the porch and the side office.
 const upper=q.sub(0,1.614),step=q.sub(0,-10.218,pi),back=q.sub(0,-14.317,pi)
 q.box(.012,1.682,-5.109,9.15,3.477,10.218,wood,M.CLAP,12)
 // Fill both flanks below the high offset rear ridge, including
 // the short return into the east pitch of the main roof.
 q.sub(-4.559,0,pi/2).front(-12.268,2.631,0,4.098,5.276,wood,M.CLAP)
 q.sub(-4.559,0,pi/2).front(-9.536,4.337,0,1.364,1.862,wood,M.CLAP)
 q.sub(1.635,0,-pi/2).front(12.213,2.411,0,4.208,4.809,wood,M.CLAP)
 infill(q,span,-4.563,4.587,-.036,0,wood,M.CLAP)
 infill(upper,porch,-4.439,.689,3.003,0,wood,M.CLAP)
 infill(step,{...span,x:-span.x},-4.587,4.563,-.028,0,wood,M.CLAP)
 infill(back,{...extension,x:-extension.x},-1.635,4.559,-.024,0,wood,M.CLAP)
 for(const [x,h]of [[-4.439,3.826],[.689,3.549]]){
  q.box(x,(h+3.009)/2,.782,.083,h-3.009,1.654,walnut,M.CLAP,12)
 }
 infill(q.sub(0,-.693,pi),{...porch,x:-porch.x},1.617,4.493,3.423,0,wood,M.CLAP)
 tallRoof(q,l)
 // Wide, dark casings and light sash, in three pieces towards the drive.
 q.box(2.609,1.857,.031,3.274,1.528,.121,walnut,M.PLANK,29)
 for(const [x,w]of [[1.422,.618],[2.595,1.493],[3.778,.626]]){
  pane(q,l,x,1.875,.098,w,1.261,trim,0x87735a,1,1,true)
  if(l)q.box(x,1.946,.187,w-.041,.036,.026,white,M.PLANK,29)
 }
 q.box(2.604,1.084,.101,3.382,.092,.223,walnut,M.PLANK,31)
 window(q,l,.582,4.959,1.946,1.491,2,trim)
 window(q,l,-.043,6.618,.514,.861,1,trim)
 window(upper,l,-1.974,4.594,1.433,1.061,2,trim)
 const east=q.sub(-4.563,0,pi/2),west=q.sub(4.587,0,-pi/2)
 for(let i=0;i<3;i++)window(east,l,-1.801-3.23*i,1.954,1.526,1.312,2,walnut)
 window(west,l,5.111,2.122,1.323,1.037,2,walnut)
 window(west,l,8.72,1.947,1.154,1.218,1,walnut,2)
 window(back,l,1.81,5.239,1.773,1.414,2,trim)
 window(back,l,3.098,1.875,1.642,1.483,2,walnut)
 transomDoor(back.sub(.145,0),0,.301,cedar,trim,l,2)
 q.box(.019,.351,-5.102,9.202,.573,10.281,foundation,M.PLANK,15)
 q.box(-1.462,.327,-12.276,6.248,.529,4.136,foundation,M.PLANK,13)
 for(const [f,x,w]of [[west,5.117,10.203],[east,-5.102,10.171],[q,2.617,3.815]]){
  course(f,x,.002,w,.632,3.356,0x594333,l,.122,.017)
 }
 spout(west,l,.181,0,3.217,0x756352,.387)
 spout(east,l,-9.841,0,3.116,0x685443,.414)
 if(l){
  west.box(.526,.791,.056,.222,.327,.115,0x796655,M.METAL)
  west.pipe([.526,.443,.099],[.526,.947,.099],.023,0x706452,M.METAL)
  for(const x of [-4.52,4.541])q.box(x,1.968,.041,.11,2.704,.102,cedar,M.PLANK,29)
  for(let i=0;i<7;i++)upper.front(-2.002,5.368+i*.038,.019,.494-i*.031,.013,0x48392f,M.IRON)
 }
}
/** @param {Frame} p @param {Detail} l */
function veranda(p,l){
 p.box(-1.869,2.979,.732,5.215,.107,1.832,0x654131,M.PLANK)
 p.box(-1.855,2.918,1.604,5.294,.239,.193,cedar,M.PLANK)
 transomDoor(p.sub(door,0),.022,rise,0x614136,0x96674a,l,2)
 window(p,l,-3.059,1.834,1.42,1.416,2,0xbfa883,2)
 for(const x of [-4.249,.498]){
  const post=p.sub(x,1.437)
  post.box(0,.887,0,.312,1.466,.327,brick,M.BRICK,15)
  post.box(0,1.617,0,.417,.106,.411,stone,M.CONCRETE)
  post.box(0,2.226,0,.166,1.313,.171,cedar,M.PLANK,15)
  post.box(0,2.743,0,.251,.148,.262,walnut,M.PLANK)
  if(l)post.beam([0,2.351,.022],[x>0?-.506:.508,2.806,.022],.098,.146,cedar,M.PLANK)
 }
 p.box(-3.062,1.415,1.449,2.226,.099,.147,walnut,M.PLANK)
 for(let j=0;j<14;j++)p.box(-4.034+.145*j,1.04,1.45,.059,.689,.068,0x805c43,M.PLANK,15)
 p.box(-2.005,1.026,1.469,.143,.885,.134,cedar,M.PLANK,31)
 number(p,l,-1.066,2.921,1.708,'255',white)
 if(!l)return
 p.pole(-.907,.742,2.676,.278,.014,bronze,M.METAL)
 p.pole(-.907,.742,2.568,.185,.107,0xffd99b,M.GLOW,.145,7)
 p.pole(-.907,.742,2.725,.107,.165,0x523e2a,M.IRON,.045,7)
 const r=rng(6551)
 pots(p,-2.336,1.098,r,l,.915,0xe6553f,rise+.002)
 pots(p,.196,.756,r,l,1.101,0xffcd4f,rise+.005)
 for(let j=0;j<4;j++)
  p.box(door,rise-j*(rise-y)/4-.022,step+j*.358,1.724,.039,.069,cedar,M.PLANK)
}
/** @param {Frame} p @param {Detail} l */
function border(p,l){
 const f=p.sub(0,7.638),r=rng(255105)
 for(const x of [-4.616,-1.954,.013,2.116,4.376]){
  f.box(x,.613,0,.274,1.051,.293,brick,M.BRICK,15)
  f.box(x,1.14,0,.333,.097,.342,0xc3ac87,M.CONCRETE)
  f.pole(x,.003,1.195,.141,.157,stone,M.CONCRETE,.031,4)
 }
 for(const [a,b]of [[-4.58,-1.956],[.035,4.377]]){
  const w=b-a,x=(a+b)/2
  f.box(x,.301,-.012,w,.398,.191,brick,M.BRICK)
  f.box(x,.877,.011,w,.092,.141,cedar,M.PLANK)
  if(l)for(let i=a+.183;i<b-.162;i+=.127)
   f.box(i,.663,.026,.072,.399,.066,rail,M.PLANK,15)
 }
 for(const [x,z,h,w,c]of [[-2.598,5.722,3.461,1.398,0x793f36],[.707,5.057,3.694,1.179,0x7e9029],
   [3.943,2.832,2.917,1.032,0x9fa042],[2.768,6.282,2.381,.958,0x54782a]])
  gardenTree(p,x,z,h,w,c,Math.round((x+5)*1073),l,0,true)
 for(let i=0;i<19;i++){
  const x=i<8?r.b(-4.429,-2.581):r.b(.656,4.17)
  const z=r.b(1.381,7.067),height=z>6.36?r.b(.7,1.296):r.b(.874,2.193)
  bush(p,x,.124,z,r.b(.519,.768),height,r.pick([0x4f7032,0x607739,0x577044,0x94a549]),r,l)
 }
 if(!l)return
 for(let j=0;j<36;j++){
  const z=r.b(2.81,7.326),x=(j%2?.127:-2.359)+r.b(-.073,.078)
  tuft(p,x,.139,z,.269,r.b(.236,.546),r.pick([0xb07a2e,0x7a8738,0x709047]),r)
 }
 for(let i=0;i<4;i++)p.flat(-.977,y+.005,8.294-i*1.617,1.562,.015,tint(brick,.698),M.MATTE)
}
/** @param {Frame} f @param {Detail} l */
function draw(f,l){
 verge(f,l,255)
 const q=frame(f)
 facade(q,l)
 veranda(q,l)
 border(q,l)
}
/** @param {Placement} f @param {Obstacles} g */
function walls(f,g){
 const q=frame(f)
 solids(g,q,[[-4.563,4.587,-10.218,0],[-4.559,1.635,-14.317,-10.155]])
 wall(g,q,-4.616,7.638,-1.954,7.638,.164)
 wall(g,q,.013,7.638,4.376,7.638,.16)
 wall(g,q,-4.386,4.572,-2.894,4.422,1.088)
 wall(g,q,1.636,3.071,3.711,5.641,1.121)
 wall(g,q,-4.243,1.437,-1.967,1.437,.147)
 g.post(q,.498,1.437,.172)
 g.post(q,.196,.756,.264)
 g.post(q,.707,5.057,.19)
}
export const copperHome=site(44715,draw,walls,grade)
