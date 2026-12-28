// The low Bryant Street facade at 1100. The tall gable behind the
// chimney sits on the second storey, over the Lincoln return.
import {lincolnRoofs} from '../geo/lincoln.js'
import {M,pi,rng,tint} from './palette.js'
import {Frame,edge} from './mesh.js'
import {sash,spindles} from './carpentry.js'
import {downspout} from './woodwork.js'
import {shell,clipped,cedarFence} from './lincolnDetails.js'
import {coursing} from './lincolnPair.js'
import {sign} from './atlas.js'
import {bush,greens,gardenTree} from './garden.js'
import {strapLeaves} from './straps.js'

const redwood=0x805b4e,grain=0x674b41,walnut=0x52372e,slate=0x696366,soffit=0xa69979
const green=0x8bbb9c,olive=0x647664,cream=0xb5ad94,copper=0x735946,shadow=0x34282b
const stone=0x988d80,glass=0x95a2a0,concrete=0xada096
export const bryantCorner={50634:cottage,50635:shed}

export function bryantCornerGarden(d){
 if(!d.shrub)return
 const out=[]
 for(let i=0;i<d.shrub.length;i+=3){
  let x=d.shrub[i]/8,z=d.shrub[i+1]/8
  if(x>131.09&&x<161.989&&z>852.152&&z<867.428)continue
  out.push(...d.shrub.slice(i,i+3))
 }
 d.shrub=out
}

function lamp(q,x,y,z,l){
 q.box(x,y,z+.091,.137,.361,.149,walnut,M.IRON)
 q.box(x,y+.111,z+.183,.129,.136,.146,shadow,M.IRON)
 q.pole(x,z+.221,y+.107,.067,.119,shadow,M.METAL,.076,8)
 if(l){
  q.ball(x,y+.235,z+.222,.083,0xe6cf97,M.GLOW)
  q.pole(x,z+.221,y+.161,.12,.066,0xcdab7c,M.GLASS,.059,7)
  q.box(x,y-.136,z+.171,.069,.055,.068,copper,M.METAL)
 }
}

function stoop(q,l){
 // Narrow screen door. The offset landing runs all the way across
 // to the corner, with its short rail running back up the steps.
 q.box(.451,.439,.468,2.354,.694,.991,stone,M.CONCRETE)
 q.box(.451,.786,.481,2.37,.077,1.006,concrete,M.CONCRETE)
 const posts=tint(green,.93)
 for(let j=0;j<4;j++){
  const z=1.117+j*.294,h=.699-j*.147
  q.box(0,h*.5+.045,z,1.433,h-.09,.302,stone,M.CONCRETE)
  if(l)q.box(0,h-.022,z+.015,1.45,.059,.325,concrete,M.CONCRETE,31)
 }
 for(let s of [-1,1]){
  const x=s*.721
  q.box(x,1.029,.926,.117,1.269,.138,posts,M.PLANK)
  q.box(x,1.68,.931,.144,.06,.157,0x94a28a,M.PLANK)
  q.box(x,.829,1.979,.083,.908,.089,green,M.PLANK)
  q.beam([x,1.536,.973],[x,.999,2.157],.064,.094,posts,M.PLANK)
  if(l){
   q.beam([x,1.045,.926],[x,.494,2.154],.046,.053,green,M.PLANK)
   for(let i=1;i<=6;i++)q.box(x,1.294-i*.083,.931+i*.171,.031,.504,.041,green,M.PLANK)
  }
 }
 spindles(q,1.18,.93,.823,.91,.694,green,l,false)
 spindles(q.sub(1.592,.466,pi/2),0,0,.826,.933,.696,green,l,false)
 spindles(q.sub(-.721,.466,pi/2),0,0,.824,.926,.701,green,l,false)
 q.box(1.607,1.23,.925,.123,.831,.117,posts,M.PLANK)
 q.box(1.604,1.653,.928,.14,.041,.154,green,M.PLANK)
 // Lighter wood inside a dark strip around the frame.
 q.box(0,1.849,.031,1.325,2.263,.093,grain,M.PLANK)
 q.box(0,1.853,.084,1.128,2.118,.06,olive,M.PLANK)
 q.box(0,1.863,.127,.981,2.032,.053,green,M.PLANK)
 for(let j of [-1,1]){
  q.front(0,1.854+j*.43,.157,.768,.791,j>0?0x849589:0x566b5d,M.FABRIC)
  if(l===2)for(let n=-17;n<=17;n++)q.front(.021*n,1.854+j*.43,.16,.003,.786,0x536558,M.METAL)
  if(!l)continue
  q.box(.448*j,1.863,.166,.096,2.059,.042,green,M.PLANK)
  q.box(.427*j,1.862,.197,.032,2.061,.032,0x809c80,M.PLANK)
  q.box(0,1.87+.89*j,.18,.818,.081,.068,green,M.PLANK)
  q.box(.612*j,1.825,.082,.108,2.206,.145,walnut,M.PLANK)
 }
 q.box(0,1.854,.181,.865,.087,.054,green,M.PLANK)
 q.box(0,2.979,.119,1.479,.111,.172,walnut,M.PLANK)
 // Straight lean-to canopy and exposed sloping rafters at both ends.
 const a=q.p(-1.242,3.477,-.059),b=q.p(1.242,3.477,-.059)
 const c=q.p(1.242,3.199,1.062),d=q.p(-1.242,3.199,1.062)
 q.b.quad(d,c,b,a,slate,M.ROOF,[.24,.971,0],[0,0,1.305,.622])
 q.b.quad(q.p(-1.239,3.395,-.059),q.p(1.239,3.395,-.059),
          q.p(1.239,3.117,1.062),q.p(-1.239,3.117,1.062),soffit,M.PLANK,[-.24,-.97,0])
 q.box(0,3.157,1.063,2.499,.095,.061,grain,M.PLANK)
 for(let s of [-1,1]){
  const x=s*.838
  q.beam([x,3.301,.071],[x,3.024,1.054],.141,.073,grain,M.PLANK)
  q.box(x,2.908,.079,.081,.816,.126,grain,M.PLANK)
  q.beam([x,2.512,.075],[x,3.053,.752],.11,.096,walnut,M.PLANK)
  q.beam([s*1.215,3.423,0],[s*1.215,3.142,1.066],.104,.072,grain,M.PLANK)
  q.box(x,3.031,1.067,.081,.098,.037,soffit,M.PLANK)
 }
 if(!l)return
 q.box(0,3.041,.528,.078,.134,.955,grain,M.PLANK)
 q.box(0,3.079,1.105,2.555,.032,.055,copper,M.METAL)
 q.box(.448,1.772,.213,.052,.217,.033,shadow,M.IRON)
 q.ball(.464,1.774,.273,.047,copper,M.METAL)
 q.box(-.923,2.47,.082,.331,.167,.074,0xb38a54,M.METAL)
 sign(q,-.923,2.47,.127,.266,.116,'1100',shadow,'Fraunces',660,4)
 lamp(q,-1.347,2.095,.073,l)
 lamp(q,1.413,2.221,.058,l)
}

function bayWindow(q,w,n,l){
 // Three rows and three lights per leaf. Half-depth muntins leave
 // the central mullion and the deep bottom sill proud of the glass.
 q.box(0,2.255,.025,w-.074,1.413,.099,grain,M.PLANK)
 q.front(0,2.281,.078,w-.199,1.215,glass,M.WINDOW,[0,0,1,1])
 q.box(0,1.533,.081,w+.06,.079,.243,olive,M.PLANK)
 if(!l)return
 for(let s of [-1,1]){
  q.box(s*(w*.5-.091),2.253,.099,.072,1.399,.1,olive,M.PLANK)
  q.box(0,2.278+s*.621,.126,w-.179,.081,.106,olive,M.PLANK)
  q.box(0,2.277+s*.199,.1,w-.221,.039,.059,olive,M.PLANK)
 }
 for(let j=1;j<3*n;j++){
  const x=(w-.222)*(j/(3*n)-.5)
  const mid=j%3===0
  q.box(x,2.276,mid?.133:.099,mid?.102:.031,1.183,mid?.115:.044,olive,M.PLANK)
 }
 q.box(0,1.621,.121,w-.065,.031,.114,green,M.PLANK)
 q.box(0,2.996,.068,w-.062,.064,.155,walnut,M.PLANK)
}

function projectingBay(f,l){
 const sides=shell(f.b,'1100bay',l,redwood,grain,slate,.322,M.SHAKE,M.ROOF,stone)
 const outline=lincolnRoofs['1100bay'][0]
 for(let i of [2,3,4]){
  const q=sides[i],w=edge(outline,i).w
  bayWindow(q,w,i===3?2:1,l)
  coursing(q,w,.416,1.458,grain,l)
 }
 if(l){
  const q=f.sub(155.164,861.2,-pi/2)
  for(let i=0;i<4;i++)q.box(-1.094+i*.731,3.16,-.155,.071,.117,.646,cream,M.PLANK)
  // Thin iron plant supports set on either side of the meeting stile.
  for(let x of [-.658,.638]){
   for(let s of [-1,1]){
    q.box(x+s*.166,.776,.223,.015,1.235,.016,shadow,M.IRON)
    q.beam([x+s*.166,1.071,.224],[x,1.372,.224],.016,.019,shadow,M.IRON)
   }
   for(let j=0;j<4;j++)q.box(x,.484+j*.191,.227,.371,.014,.027,shadow,M.IRON)
  }
 }
}


function trimGable(f,w,h,pitch,depth,l){
 for(let s of [-1,1]){
  const x=s*w*.5,y=h-pitch*w*.5
  f.beam([0,h-.123,0],[x,y-.123,0],.186,.089,soffit,M.PLANK)
  if(!l)continue
  f.beam([0,h-.047,.045],[x,y-.047,.045],.074,.073,grain,M.PLANK)
  f.beam([0,h-.219,-.03],[x,y-.219,-.03],.054,.07,cream,M.PLANK)
  const n=Math.ceil(w/.455)
  for(let j=0;j<n;j++){
   const k=(j+.5)/n,Y=h-k*pitch*w*.5
   f.box(x*k,Y-.163,-depth/2,.023,.039,depth-.016,0x958766,M.PLANK)
  }
 }
}
function tails(f,x,X,z,Z,y,Y,l){
 if(!l)return
 let n=Math.ceil((X-x)/.558)
 for(let j=0;j<=n;j++){
  const u=x+(X-x)*j/n
  f.beam([u,y-.193,z],[u,Y-.193,Z],.128,.088,soffit,M.PLANK)
  f.box(u,y-.189,z,.094,.092,.072,grain,M.PLANK)
 }
 f.pipe([x-.088,y-.028,z],[X+.108,y-.028,z],.049,copper,M.METAL,.049,9)
}
function cottage(b,row,l,nav){
 const f=new Frame(b)
 garden(f,l,nav)
 if(nav){
  nav.poly(lincolnRoofs['1100bay'][0],.163)
  nav.rect(f,154.82,856.912,1.097,2.433,.093)
  nav.rect(f,155.876,857.349,1.312,1.608,.058)
  return
 }
 const [back,,short,south,,side,,north]=shell(b,50634,l,redwood,grain,slate,.431)
 const [,highSouth,,highNorth]=shell(b,'1100upper',l,redwood,walnut,slate,3.342,M.SHAKE,M.ROOF,null)
 const front=f.sub(154.281,859.64,-pi/2)
 trimGable(f.sub(154.857,859.64,-pi/2),10.586,5.529,.404,.566,l)
 trimGable(f.sub(149.338,859.654,-pi/2),10.818,7.594,.399,.767,l)
 trimGable(f.sub(139.911,859.654,pi/2),10.83,7.594,.399,.908,l)
 coursing(front,8.729,.411,5.347,grain,l,.404)
 projectingBay(f,l)
 stoop(front.sub(2.291,0),l)
 // Deep brick chimney immediately behind the lower crest. The
 // unequal pots share an oversailing double course of coping.
 f.box(148.739,7.044,859.742,.568,2.757,.802,0x914f3b,M.BRICK)
 f.box(148.739,8.354,859.742,.648,.141,.867,0xa26247,M.BRICK)
 f.box(148.739,8.442,859.742,.689,.063,.901,0x917966,M.STONE)
 for(let s of [-1,1]){
  f.pole(148.783,859.742+s*.179,8.461,.218,.109,shadow,M.METAL,.105,9)
  if(l)f.pole(148.783,859.742+s*.179,8.683,.045,.157,walnut,M.METAL,.153,9)
 }
 sash(side,.062,1.933,.027,1.981,1.401,3,olive,l,3,glass)
 sash(short,.003,1.996,.029,.608,1.234,1,olive,l,3,glass)
 sash(south,-.657,1.875,.025,2.689,1.427,3,olive,l,3,glass)
 for(let [x,w,n,h] of [[-5.223,1.048,1,1.287],[-1.388,2.127,2,1.497],[2.678,1.407,2,1.229],[5.412,1.094,1,.895]])
  sash(north,x,2.044,.019,w,h,n,olive,l,3,glass)
 for(let x of [-2.147,1.966]){
  sash(highNorth,x,4.638,.018,1.471,1.323,2,olive,l,3,glass)
  sash(highSouth,x,4.702,.019,1.378,1.313,2,olive,l,3,glass)
  sash(back,x<0?-.844:x,1.973,.025,1.678,1.407,2,olive,l,3,glass)
 }
 if(!l)return
 const doorway=back.sub(-2.942,.025)
 doorway.box(0,1.372,.021,1.103,2.196,.151,grain,M.PLANK)
 doorway.box(0,1.344,.106,.976,2.128,.077,olive,M.PLANK)
 doorway.front(0,1.895,.149,.822,.88,glass,M.WINDOW)
 doorway.box(0,.208,.367,1.155,.196,.706,stone,M.CONCRETE)
 coursing(north,13.494,.551,3.411,grain,l)
 coursing(highNorth,7.723,3.439,5.575,grain,l)
 tails(f,140.44,154.763,854.187,855.257,3.334,3.753,l)
 tails(f,149.208,154.757,864.899,863.833,3.409,3.786,l)
 tails(f,139.985,149.205,854.204,855.282,5.441,5.812,l)
 tails(f,140.01,149.196,865.113,863.969,5.391,5.819,l)
 for(let x of [-6.422,6.411])downspout(north,x,.02,3.342,copper,l,.914)
 for(let x of [-3.54,3.51])downspout(highNorth.sub(0,0,0,3.633),x,.029,1.811,copper,l,.901)
}
function shed(b,row,l,nav){
 if(nav)return
 const [,,east,north]=shell(b,50635,l,redwood,grain,slate,.233)
 sash(east,.474,1.424,.028,1.112,.746,2,olive,l,2,glass)
 north.box(0,1.076,.03,3.379,1.928,.093,grain,M.PLANK)
 for(let j of [-1,1]){
  north.box(.769*j,1.068,.103,1.488,1.885,.113,olive,M.PLANK)
  north.box(.763*j,1.017,.19,1.499,.074,.066,walnut,M.PLANK)
  if(!l)continue
  north.beam([j*.048,.254,.186],[j*1.471,1.789,.186],.089,.075,walnut,M.PLANK)
  for(let y of [.296,1.84])north.box(.756*j,y,.183,1.501,.096,.074,walnut,M.PLANK)
 }
}


function garden(f,l,nav){
 const box=0x4f642e
 // The two arms of the hedge do not meet at the corner. The northern
 // arm turns down Lincoln, where it runs behind the sidewalk trees.
 const hedges=[
  [160.671,852.879,160.678,856.695,1.157,1.451,box],
  [160.815,858.179,160.823,862.399,1.096,1.471,0x516331],
  [160.823,862.401,160.748,864.267,1.201,1.278,0x546632],
  [156.997,853.044,160.538,853.07,1.949,1.284,0x4b6030],
  [140.866,853.029,146.11,853.068,2.11,1.169,0x4f7031],
  [136.128,854.032,136.31,858.461,2.176,1.114,0x4c6333],
  [136.202,858.616,139.856,858.757,2.093,.997,0x59683d],
  [138.234,867.631,147.676,867.689,1.911,.853,0x465c31]
 ]
 clipped(f,l,nav,hedges)
 cedarFence(f.sub(154.016,867.612),12.763,1.661,l,nav,grain,.305)
 cedarFence(f.sub(130.922,853.362),3.161,1.794,l,nav,grain,.29)
 if(nav){
  nav.disc(158.748,856.108,.383)
  return
 }
 f.flat(164.579,.128,857.398,1.797,1.219,0xc7b9a5,M.CONCRETE)
 // Bare soil, narrow transverse joints and a shallow step up from the curb.
 const r=rng(48922),walk=f.sub(156.408,857.364,-pi/2)
 walk.flat(0,.121,2.761,1.272,5.573,0x725943,M.SOIL)
 for(let i=0;i<6;i++){
  walk.flat(0,.131,.485+i*.904,1.229,.885,tint(0xb7a797,r.b(.901,1.013)),M.CONCRETE)
 }
 f.flat(146.564,.119,866.594,28.481,1.983,0x9b8b72,M.GRAVEL)
 for(let i=0;i<10;i++)
  f.flat(155.012+(.732*i),.123,865.894,.705,1.835,tint(0xab9b89,r.b(.962,1.04)),M.STONE)
 f.flat(134.127,.121,857.021,3.106,8.631,0xa89f89,M.GRAVEL)
 f.flat(134.1,.122,852.586,3.255,.581,0xb1a28b,M.CONCRETE)
 f.flat(156.371,.115,861.154,2.624,5.165,0x5c422d,M.SOIL)
 f.flat(156.913,.118,855.21,3.331,2.726,0x674e39,M.SOIL)
 for(let [x,z,w,h,c] of [
  [158.751,856.102,.651,1.128,0x7c3620],[158.11,855.07,.712,1.265,0x6b6e37],
  [157.064,854.379,.629,.958,0x496123],[156.036,854.158,1.113,1.822,0x68392c],
  [154.587,854.014,.837,1.311,0x8a6033],[153.098,853.548,.713,1.048,0x797735],
  [158.439,858.882,.528,.784,0x714135],[158.331,861.119,.895,.909,0x5a6636],
  [156.997,863.623,.846,1.063,0x697332],[151.911,852.968,.881,.903,0x767640],
  [149.983,853.631,.567,.798,0x5c7529],[142.077,853.908,.707,1.225,0x495531],
  [145.596,853.707,.551,.955,0x8d6f28],[147.352,853.121,.76,1.22,0x5f703d]
 ])bush(f,x,.117,z,w,h,c,r,l)
 gardenTree(f,157.448,853.935,5.524,1.898,0x997024,485273,l)
 if(l<2)return
 // Short hand-pruned woody shoots rise unevenly above the flat cuts.
 // Place the tips farther apart next to the walk to leave the gate open.
 for(let [x,z,u,v,h,w]of hedges.slice(0,4)){
  const count=Math.ceil((u-x+v-z)*9.2)
  for(let j=0;j<count;j++){
   const t=(j+r.b(.2,.8))/count
   const X=x+(u-x)*t,Z=z+(v-z)*t
   const dx=(v-z)>1?r.b(-.417,.41)*w:0,dz=dx?0:r.b(-.418,.439)*w
   const q=f.sub(X+dx,Z+dz,r.b(0,pi*2)),top=h+r.b(-.037,.188)
   const d=r.b(-.086,.085),twig=r.pick([0x58392c,0x714e32,0x73593c])
   q.pipe([0,h-.326,0],[d,top,.043],.021,twig,M.BARK,.012,5)
   q.pipe([d*.429,h-.157,.024],[d+.078,top+.026,-.072],.012,twig,M.BARK,.007,4)
   if(r()<.672)q.b.spray(q.p(d,top-.071,.035),q.a,r.b(.11,.913),.237,.262,r.b(-1.3,1.3),r.pick([0x536831,0x63834a,0x695727]),M.SHRUB,[q.v*.412,.778,-q.u*.412])
  }
 }
 for(let j=0;j<36;j++){
  const x=r.b(155.316,159.477),z=j%2?r.b(854.936,856.48):r.b(858.392,863.811)
  if(x<156.738&&z<857)continue
  strapLeaves(f,x,.132,z,r.b(.175,.436),r.b(.179,.483),r.pick(greens),r)
 }
}
