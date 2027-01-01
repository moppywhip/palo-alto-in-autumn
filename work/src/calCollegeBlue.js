// @ts-check
// 231 College. A small gable below a second, deeper one. The porch
// opening is centred between the rails, the door sits to the left.
/** @import {Batch,Frame} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,rng,tint} from './palette.js'
import {apron,ash,site,outline,wall} from './calAshPlan.js'
import {square,span} from './willowApproachCraft.js'
import {cover,infill,siding,window,vent,spout} from './calCollegeTimber.js'
import {bush,tuft,pots} from './garden.js'
import {course} from './woodwork.js'
import {sign} from './atlas.js'

const pine=0x69877f,shaded=0x576c67,sill=0x607679,ivory=0xebeadd,door=0x713c2e
const iron=0x414140,rock=0x7d7771,slate=0x59534c,brass=0xc0945e
const gable={x:-.213,y:4.802,pitch:.366,left:-4.94,right:4.951,front:.458,rear:-8.508}
const porch={x:.137,y:3.831,pitch:.398,left:-2.329,right:2.603,front:2.234,rear:-.144}
const rear={x:1.837,y:3.911,pitch:.319,left:-.424,right:3.876,front:-8.234,rear:-12.102}
const start=1.941,y=.695,floor=.161
/** @template {Batch|null} B @param {Frame<B>} f */
const frame=f=>f.sub(284.089,-173.183,pi-.0217)
const path=apron(),p=frame(ash(null)),cx=.129
const body=[-4.491,0,4.467,0,3.524,-11.534,.055,-11.534,.055,-8.266,-4.491,-8.266]
// Stay to the west of the tree at the front of the walk.
path.put(p,[-5.289,-1.881,-5.644,1.394,-4.673,4.431,-3.771,8.518,4.318,8.518,
 4.591,3.336,4.593,-.497],.117,0x667a3c,M.GRASS)
path.put(p,[-.742,.172,.989,.144,.985,4.226,1.173,6.791,1.119,8.851,-.359,8.814,
 -.478,6.925,-.751,4.635],floor,rock,M.AGGREGATE)
path.put(p,square(.139,.921,3.864,2.04),y,sill,M.CONCRETE)
for(let i=0;i<3;i++)
 path.put(p,square(cx,start+.157+i*.314,1.972,.314),y-(i+1)*(y-floor)/4,
  0x766555,M.PLANK,.157,2)
path.put(p,[-4.418,-.146,-4.76,1.447,-3.176,1.997,-2.038,2.004,-1.744,1.136,-1.821,-.21],.151,0x6f553e,M.SOIL)
path.put(p,[1.637,0,2.194,1.867,2.691,2.046,4.598,1.691,4.592,-.194],.146,0x836347,M.SOIL)

/** @param {Frame} f @param {Detail} l */
function storm(f,l){
 const q=f.sub(-.448,0)
 q.box(0,1.787,.038,1.119,2.241,.136,ivory,M.PLANK,29)
 q.box(0,1.765,.114,.958,2.132,.061,door,M.PLANK,29)
 q.front(0,1.853,.158,.746,1.763,0x73624c,M.WINDOW,[0,0,1,1])
 if(!l)return
 q.box(0,.811,.153,.749,.121,.026,0x8b4a34,M.PLANK,29)
 for(const x of [-.256,-.011,.235])q.box(x,1.852,.18,.016,1.763,.023,iron,M.IRON,29)
 for(let k=-4;k<=4;k++)q.box(0,1.855+k*.202,.186,.735,.017,.031,iron,M.IRON,29)
 if(l===2)for(const s of [-1,1])for(let j=-1;j<=1;j++){
  q.beam([s*.024,1.846+j*.398,.207],[s*.229,2.039+j*.398,.207],.016,.013,iron,M.IRON)
  q.beam([s*.229,1.631+j*.398,.211],[s*.024,1.827+j*.398,.211],.016,.014,iron,M.IRON)
 }
 q.box(.428,1.615,.179,.07,.168,.041,iron,M.IRON)
 q.disk(.425,1.622,.252,.049,.067,brass,M.METAL)
 q.box(.855,2.073,.093,.206,.387,.168,0x403932,M.IRON)
 q.front(.855,2.055,.184,.143,.251,0xffd99d,M.GLOW)
 for(const s of [-1,1])q.box(.855+s*.024,2.061,.193,.012,.269,.011,iron,M.METAL)
}
/** @param {Frame} f @param {Detail} l */
function steps(f,l){
 const c=porch.x
 cover(f,l,porch,0x554c41,ivory)
 infill(f,porch,-1.912,2.184,2.922,1.879,pine,M.CLAP)
 f.box(c,2.907,1.782,4.257,.153,.178,ivory,M.PLANK)
 f.box(c,2.892,.887,4.034,.074,1.814,0xcac1aa,M.PLANK,32)
 sign(f,c,3.152,1.902,.434,.162,'231',0x374a47,'Sans',610,3)
 for(const s of [-1,1]){
  const u=c+s*1.788,inner=c+s*.971
  f.box(u,1.788,1.738,.164,2.222,.161,ivory,M.PLANK)
  f.box(u,.774,1.736,.209,.169,.212,0xdad9cc,M.PLANK)
  f.box(inner,1.116,1.747,.089,.862,.098,ivory,M.PLANK)
  f.box((u+inner)/2,1.556,1.743,.861,.076,.128,ivory,M.PLANK)
  f.box(u,1.552,.853,.105,.064,1.694,ivory,M.PLANK)
  f.box(u,1.113,.166,.096,.897,.101,ivory,M.PLANK)
  if(l){
   f.box(u,2.791,1.748,.227,.127,.196,ivory,M.PLANK)
   f.beam([u,2.591,1.71],[u+s*.499,2.924,1.771],.066,.084,ivory,M.PLANK)
  }
 }
 f.box(-1.23,1.326,1.782,.463,.392,.124,0x687c77,M.IRON)
 f.box(-1.23,1.516,1.793,.523,.072,.161,ivory,M.METAL)
 for(let j=0;j<4;j++){
  const h=y-j*(y-floor)/4
  f.box(cx,h-.019,start+.314*j-.005,2.042,.036,.059,0x94745c,M.PLANK)
 }
 const r=rng(231532)
 pots(f,1.53,.839,r,l,.823,0xf2e7ae,y+.003)
 pots(f,-1.293,.515,r,l,.62,0xc76749,y+.004)
 if(l)for(let k=0;k<4;k++)f.flat(cx+.038*k,.164,3.827+1.418*k,1.319,.012,0x4c4742,M.MATTE)
}

/** @param {Frame} f @param {Detail} l */
function conditioner(f,l){
 const p=f.sub(-3.095,.052,0,1.682)
 p.box(0,0,.148,.81,.438,.491,ivory,M.METAL)
 p.front(-.111,.021,.403,.512,.337,0x605c54,M.IRON)
 p.front(.242,.023,.411,.137,.303,0xb6afa0,M.METAL)
 if(l){
  for(let j=0;j<9;j++)p.box(-.111,j*.036-.124,.413,.527,.019,.041,0xa09f94,M.METAL,29)
  for(const u of [-.342,.336])
   p.beam([u,-.556,.044],[u,-.221,.344],.047,.031,ivory,M.METAL)
 }
}
/** @param {Frame} f @param {Detail} l */
function shell(f,l){
 const back=f.sub(0,-8.266,pi),annex=f.sub(0,-11.534,pi),front=f.sub(-.013,0)
 const east=f.sub(-4.491,0,pi/2)
 const west=span(f,4.467,0,3.524,-11.534)
 cover(f,l,gable,slate,ivory)
 cover(f,l,rear,0x5a564c,ivory)
 front.front(.001,1.479,0,8.958,2.928,pine,M.CLAP)
 infill(f,gable,-4.491,4.467,2.943,0,pine,M.CLAP)
 east.front(-4.133,1.585,0,8.266,3.144,shaded,M.CLAP)
 // The driveway wall angles in toward the two unequal overhangs.
 const a=-west.len/2,step=a+west.len*8.432/11.534
 siding(west,a,step,3.034,3.238,.015,0,pine,M.CLAP)
 siding(west,step,-a,3.238,3.316,.015,0,pine,M.CLAP,a)
 // The rear addition ends in a separate, noticeably lower roof.
 back.front(2.218,1.477,0,4.546,2.93,shaded,M.CLAP)
 infill(back,{...gable,x:-gable.x},-3.79,4.491,2.942,0,shaded,M.CLAP)
 f.sub(.055,-8.266,pi/2).front(-1.634,1.648,0,3.268,3.272,pine,M.CLAP)
 annex.front(-1.789,1.627,0,3.47,3.213,shaded,M.CLAP)
 infill(annex,{...rear,x:-rear.x},-3.524,-.054,3.2335,0,shaded,M.CLAP)
 for(const x of [-4.404,4.391]){
  f.box(x,1.519,.037,.125,2.987,.074,ivory,M.PLANK,29)
  vent(f,l,x*.874,.416)
 }
 for(const x of [-3.087,3.124])
  window(f,l,x,2.036,1.256,1.344,1,ivory)
 conditioner(f,l)
 for(const u of [-1.691,-4.546,-6.51])window(east,l,u,1.932,1.184,1.254,1,ivory)
 for(const u of [-3.504,.415,3.827])window(west,l,u,1.859,1.196,1.171,1,ivory)
 window(annex,l,-1.853,2.116,1.861,1.069,2,ivory)
 window(back,l,2.166,1.935,1.225,1.167,1,ivory)
 for(const x of [gable.left-.085,gable.right+.085])if(l){
  const h=gable.y-Math.abs(x-gable.x)*gable.pitch
  f.box(x,h-.045,-4.025,.112,.091,8.993,ivory,M.METAL)
  f.box(x+Math.sign(x)*.055,h,-4.025,.036,.028,9.006,ivory,M.METAL)
 }
 spout(east,l,-7.984,0,3.093,ivory,.538)
 spout(west,l,-5.631,0,2.925,ivory,.591)
 course(f,0,0,8.826,.23,2.908,pine,l,.18,.009)
}
/** @param {Frame} q @param {Detail} l */
function garden(q,l){
 const r=rng(231211)
 for(const u of [-4.081,-3.212,-2.469,2.64,3.372,4.219]){
  bush(q,u,.13,r.b(.71,1.211),r.b(.542,.807),r.b(.86,1.299),
   r.pick([0x3b502b,0x53662c,0x425b39]),r,l,u===-3.212?0xdfac73:0)
 }
 for(const s of [-1,1]){
  const u=s<0?-1.628:1.816
  bush(q,u,.142,2.423,.604,.816,0x486438,r,l)
  if(l)for(let i=0;i<6;i++)tuft(q,u+r.b(-.265,.377),.122,r.b(2.676,3.343),.28,r.b(.263,.483),0x859546,r)
 }
 const strip=rng(53254)
 for(let i=0;i<11;i++){
  const u=-5.502+.102*Math.sin(i*.623),v=6.892-i*.546
  bush(q,u,.138,v,strip.b(.58,.899),strip.b(1.071,1.764),strip.pick([0x697334,0x536934]),strip,l)
 }
 if(l){
  for(let j=0;j<21;j++){
   const s=j%2===0?1:-1
   tuft(q,s*r.b(1.587,4.036),.105,r.b(1.421,7.857),r.b(.101,.166),r.b(.08,.146),r.pick([0x84983c,0x657443]),r)
  }
  for(let j=0;j<3;j++){
   const bin=q.sub(4.814-.102*j,-.938-j*.901,pi/2)
   const color=[0x424c49,0x406750,0x345574][j]
   bin.box(0,.62,0,.593,.933,.729,color,M.MATTE)
   bin.box(0,1.103,.013,.671,.082,.792,tint(color,.765),M.MATTE)
   bin.box(0,1.027,.407,.243,.053,.103,color,M.METAL)
   for(let s of [-1,1])bin.sub(.306*s,-.198,s*pi/2).disk(0,.237,0,.119,.057,iron,M.MATTE)
  }
 }
}
/** @param {Frame} f @param {Detail} l */
function draw(f,l){
 const q=frame(f)
 shell(q,l)
 storm(q,l)
 steps(q,l)
 garden(q,l)
}
/** @param {Placement} f @param {Obstacles} g */
function walls(f,g){
 const q=frame(f)
 outline(g,q,body)
 for(let d of [-1,1]){
  wall(g,q,.137+d*.971,1.741,.137+d*1.788,1.741,.087)
  wall(g,q,.137+d*1.788,.184,.137+d*1.788,1.741,.078)
  wall(g,q,2.489*d,.973,4.021*d,.873,.477)
 }
 wall(g,q,-5.58,1.327,-5.51,6.722,.462)
 wall(g,q,4.814,-.913,4.613,-2.783,.38)
}
export const blueHouse=site(44777,draw,walls,path)
