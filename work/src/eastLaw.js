// The pair of 1930s properties at Webster retain deeply residential
// proportions despite their office use. No retail shells on these lots.
import {Frame,unit} from './mesh.js'
import {M,pi,sin,cos,tint,rng} from './palette.js'
import {iron,silver} from './millwork.js'
import {bush,tuft,greens,gardenTree,pots} from './garden.js'
import {sign,pic,textFit} from './atlas.js'
import {sides,vault,openings} from './eastMasonry.js'
import {casement,timberDoor,hipped,portico,clipped,paving} from './eastHeritage.js'

const blue=0x536365,denim=0x445353,bar=0x40504f,ivory=0xdcd0a8
const bay=b=>new Frame(b,700.043,18.614,pi-.006)
const patio=b=>new Frame(b,714.907,19.674,pi-.003)
const studio=b=>new Frame(b,726.437,18.723,pi-.003)
function eyebrow(f,l,x,b,w){
 const c=0xe4dbba,z=.348
 f.b.quad(f.p(x-w/2,b,z),f.p(x+w/2,b,z),f.p(x+w/2,b+.136,0),f.p(x-w/2,b+.136,0),c,M.METAL,unit(-f.v*.136,z,f.u*.136))
 f.box(x,b-.057,z,w,.135,.09,tint(c,.897),M.METAL)
 if(l)for(let s of sides){
  const X=x+s*(w/2-.135)
  f.beam([X,b-.298,.021],[X,b,z],.044,.047,bar,M.METAL)
 }
}
function blueOffice(f,l){
 const R=rng(600.11)
 f.box(0,.322,-.047,9.632,.542,.168,denim,M.STUCCO)
 f.box(0,6.186,-7.526,9.977,.171,15.483,denim,M.STUCCO)
 f.box(0,6.591,-7.519,10.084,.095,15.539,0x657172,M.METAL)
 f.box(0,6.406,.045,9.912,.373,.222,blue,M.STUCCO)
 f.box(0,6.374,-7.656,9.632,.297,15.022,0x807c74,M.GRAVEL)
 // A parapet with three inset panels above four small pale window hoods.
 for(let y of [0,3.134]){
  let cuts=[[-3.649,-1.914,.996+y,2.593+y],[1.914,3.649,.996+y,2.593+y]]
  cuts.splice(1,0,y?[-.377,.377,4.265,5.57]:[-.573,.573,.38,2.714,.199])
  const openingsHere=openings(f.sub(-4.828,0),9.656,y,y?6.324:3.134,blue,M.STUCCO,cuts.map(([a,b,s,t,z])=>[a+4.828,b+4.828,s,t,z]),.128)
  for(let i=0;i<=2;i++){
   let q=openingsHere[i]
   if(!y&&i===1){
    timberDoor(q,l,1.046,.356,2.708,0x553525,bar,'',.749)
    continue
   }
   casement(q,l,0,q.s,q.h,q.w,i===1?1:2,i===1?3:2,bar,y?.061:.623,.018,R.pick([0x827b6f,0x746857,0x767575]))
   q.box(0,q.s-.088,.131,q.w+.174,.121,.223,0x9d9580,M.STONE)
   q.box(0,q.h+.047,.128,q.w+.277,.097,.184,ivory,M.PLANK)
  }
  for(let s of sides)eyebrow(f,l,s*2.781,y+2.776,2.188)
 }
 for(let j of [-1,0,1]){
  let w=j?1.943:1.003
  f.box(j*2.781,6.39,.161,w,.311,.035,ivory,M.STUCCO)
  if(l)f.box(j*2.781,6.39,.193,w-.127,.206,.026,0xcdbe9c,M.STUCCO)
 }
 for(let s of sides){
  const p=f.sub(s*4.821,-7.512,-s*pi/2)
  p.front(0,3.207,0,15.047,6.433,blue,M.STUCCO)
  p.box(0,6.392,.036,15.031,.379,.132,blue,M.STUCCO)
  p.pole(-s*7.312,.098,.119,6.105,.062,0x57564b,M.METAL,.062,6)
  for(let j of [-2,-1,0,1,2]){
   let x=j*2.676
   for(let y of [0,3.134]){
    casement(p,l,x,1.09+y,2.598+y,j?.981:1.763,j?1:2,2,bar,R.b(.072,.446))
    eyebrow(p,l,x,y+2.772,j?1.356:2.037)
   }
  }
  p.box(0,.322,.024,15.098,.421,.074,denim,M.STUCCO)
 }
 let back=f.sub(0,-15.053,pi)
 back.front(0,3.186,0,9.672,6.389,blue,M.STUCCO)
 timberDoor(back,l,1.067,.187,2.422,denim,bar)
 for(let s of sides)for(let j of [0,1])casement(back,l,2.766*s,1.071+j*3.134,2.546+j*3.134,1.537,2,2,bar,.376)
 const hood=f.sub(0,1.22)
 portico(hood,l,2.069,2.913,3.353,0xc8a462,M.TILE)
 for(let s of sides){
  let x=s*.875
  f.box(x,1.591,1.222,.113,2.511,.127,ivory,M.PLANK)
  f.box(x,.487,1.217,.189,.319,.201,ivory,M.STONE)
  f.box(x,2.717,1.211,.211,.152,.217,ivory,M.PLANK)
  f.box(x,2.363,.141,.187,.281,.208,0xf5d493,M.GLOW)
  f.box(x,2.522,.143,.244,.052,.229,denim,M.METAL)
 }
 f.box(0,.254,.728,2.467,.269,1.593,0x8b644d,M.BRICK)
 f.box(0,.16,1.678,2.578,.119,.337,0xaf7861,M.BRICKWALK)
 sign(f,0,2.96,1.341,.521,.16,'600',0x403423,'Fraunces',628,4)
 let plaque=f.sub(1.322,.121)
 plaque.box(0,1.541,0,.786,.556,.05,0x745438,M.METAL)
 plaque.box(0,1.541,.026,.733,.502,.035,0xc0a06d,M.METAL)
 sign(plaque,0,1.644,.049,.67,.093,'Nolan Barton',0x40301e,'Fraunces',562,2)
 sign(plaque,0,1.531,.05,.674,.083,'Olmos & Luciano',0x40301e,'Fraunces',562,1)
 sign(plaque,0,1.404,.049,.477,.055,'LLP',0x40301e,'Sans',553,3)
 for(let j of [-1,1])f.pole(j*3.11,-9.662,6.3,.79,.148,0x737569,M.METAL,.144,8)
}
function lawYard(f,l){
 const R=rng(701.422)
 paving(f,1.55,7.031,1.693,0xb1a18c)
 for(let s of sides){
  clipped(f.sub(s*2.755,1.038),l,3.116,1.233,1.257,33+s,0,true)
  clipped(f.sub(s*3.583,6.447),l,4.785,.443,1.467,87+s,s===1?0xf1876a:0)
 }
 // Only the tall narrow conifer and ivy are additions to mapped trees.
 for(let [x,z,w,h] of [[-1.631,3.282,.665,2.971],[-4.715,1.511,.872,3.688],[-5.234,-2.641,1.472,4.173]]){
  f.pole(x,z,.107,h*.843,.062,0x493527,M.BARK,.025,6)
  if(l)for(let j=0;j<4;j++)bush(f,x,.19+j*h*.218,z,w*(1-j*.171),h*.419,j%2?0x677637:0x66763c,R,l)
 }
 if(l){
  let q=f.sub(-4.876,-5.62,pi/2)
  for(let j=0;j<8;j++)for(let i=0;i<5;i++){
   let x=-4.111+j*1.289,y=.156+i*.971
   bush(q,x,y,.109,.812,1.348,R.pick([0x4e5930,0x62723b,0x84562c,0xc36c31]),R,l)
  }
  for(let j=0;j<64;j++){
   let x=R.b(-4.862,5.367),z=R.b(2.325,7.882)
   if(Math.abs(x)>.942)tuft(f,x,.134,z,R.b(.565,1.147),R.b(.342,.737),R.pick(greens),R)
  }
 }
}
export function nolan(b,r,l){
 const q=bay(b)
 blueOffice(q,l)
 lawYard(q,l)
}

const pearl=0xd5cfc1,brown=0x53362b,paint=0xe6dac6,tile=0x9e6041
function spanish(f,l){
 const w=7.569,h=5.978,d=11.282
 const R=rng(610.595)
 // Main block behind the single story arched porch.
 f.front(0,h/2,0,w,h,pearl,M.STUCCO)
 casement(f,l,-1.877,.922,2.354,2.439,3,3,brown,.17)
 for(let s of sides){
  let q=f.sub(s*3.774,-d/2,-s*pi/2)
  q.front(0,h/2,0,d,h,pearl,M.STUCCO)
  q.box(0,.321,.031,d,.408,.092,tint(pearl,.833),M.STUCCO)
  casement(f,l,s*1.893,3.888,5.298,1.266,2,3,brown,.058)
  for(let i of [-1,1]){
   q.pole(i*5.344,.062,.126,5.751,.049,0x534c45,M.METAL,.049,6)
  }
  for(let j of [-1,0,1]){
   let x=j*3.559
   casement(q,l,x,.959,2.272,1.849,2,3,brown,.123)
   casement(q,l,x,3.896,5.167,1.422,2,3,brown,.293)
  }
 }
 const rear=f.sub(0,-d,pi)
 rear.front(0,h/2,0,w,h,pearl,M.STUCCO)
 timberDoor(rear,l,1.041,.133,2.481,0x643f26,paint)
 for(let x of [-2.123,2.123])for(let y of [0,2.965])casement(rear,l,x,1+y,2.517+y,1.516,2,3,brown,.537)
 hipped(f.sub(0,-d/2),8.119,d+.559,5.972,7.142,l,tile,0x9c8170,M.TILE,.164,.372)
 f.box(-3.835,3.353,-2.802,.677,6.711,.871,0xb76d4e,M.BRICK)
 f.box(-3.835,6.717,-2.802,.797,.126,1.02,0x987360,M.STONE)
 f.box(-3.835,6.857,-2.802,.548,.151,.623,brown,M.METAL)
 let entry=f.sub(1.897,.107)
 timberDoor(entry,l,1.247,.269,2.582,0x642d24,brown,'610',.644)
 for(let s of sides){
  const x=1.043*s
  entry.box(x,1.961,.048,.166,.313,.167,0xf1c782,M.GLOW)
  entry.box(x,2.134,.047,.186,.057,.182,0x434136,M.METAL)
 }
 let front=f.sub(1.877,2.317)
 front.box(0,.158,-1.119,3.765,.212,2.422,0xac8264,M.TILE)
 front.box(0,3.011,-1.186,3.804,.133,2.421,pearl,M.PLANK)
 for(let k of [-1,0,1]){
  let x=k*1.094,spring=k?1.823:1.953,rise=k?.478:.59
  vault(front,l,x,.948,.254,spring,rise,3.031,.211,pearl,M.STUCCO)
  if(!k)continue
  if(k===1){
   const grille=front.sub(x,-.189)
   grille.arch(0,.291,0,.937,2.04,brown,M.PLANK,13)
   if(l)for(let h of [-2,-1,0,1,2])grille.box(h*.162,1.165,.023,.128,1.708,.055,tint(0x693c29,R.b(.887,1.135)),M.PLANK)
  }
 }
 for(let s of sides){
  front.box(s*1.734,1.605,-.099,.344,2.891,.231,pearl,M.STUCCO)
  front.box(s*.545,1.608,-.099,.154,2.879,.231,pearl,M.STUCCO)
  let q=front.sub(s*1.898,-1.202,-s*pi/2)
  vault(q,l,0,1.555,.253,1.885,.719,3.116,.271,pearl,M.STUCCO)
  for(let k of sides)q.box(k*.951,1.573,-.103,.349,2.986,.199,pearl,M.STUCCO)
 }
 sign(front,-.551,1.572,.043,.132,.354,stack610(),brown)
 // Three eaves around the porch with individually rolled end tiles.
 hipped(f.sub(1.858,1.169),4.054,2.677,3.023,3.543,l,tile,0x94654b,M.TILE,.058,.206)
 for(let s of sides)pots(front,s*1.412,.547,R,l,.806,0x9d4a51)
}
function stack610(){
 return pic('eastVertical610',58,164,(g,w,h)=>{
  for(let i=0;i<3;i++)textFit(g,'610'[i],w/2,28+i*53,38,43,'Fraunces',643,'#fff')
 })
}

function courtyard(f,l){
 const R=rng(610.173)
 paving(f.sub(1.917,2.29),1.477,7.635,0,0xb78a72,M.BRICKWALK)
 clipped(f.sub(-1.979,1.349),l,2.949,.852,1.283,61,0xefccaa)
 clipped(f.sub(-.551,4.013),l,2.832,1.101,1.631,614,0xa7515a)
 clipped(f.sub(1.031,7.746),l,1.221,.871,1.327,613)
 clipped(f.sub(3.927,4.719),l,1.924,.674,1.504,611)
 const gate=f.sub(5.708,1.679)
 for(let s of sides){
  gate.box(s*1.261,1.127,0,.992,2.129,.358,pearl,M.STUCCO)
  gate.box(s*1.263,2.224,0,1.105,.119,.424,0x978878,M.STONE)
  gate.box(s*.762,1.259,0,.158,2.388,.512,pearl,M.STUCCO)
 }
 gate.arch(0,.131,.002,1.555,2.451,brown,M.PLANK,16)
 gate.ring(0,1.864,.018,.747,.692,.112,iron,M.METAL,17)
 for(let s of sides)gate.box(s*.702,.993,.066,.064,1.721,.076,iron,M.METAL)
 gate.box(0,1.656,.036,.398,.398,.074,iron,M.METAL)
 for(let i of sides)for(let j of sides)gate.box(i*.089,1.651+j*.088,.075,.151,.152,.014,i===j?0x87a5ab:0xcd9756,M.GLASS)
 gate.box(.508,1.044,.079,.092,.241,.105,0x997953,M.METAL)
 if(l){
  for(let i=0;i<12;i++){
   let x=(i-5.5)*.111
   gate.box(x,.827,.025,.011,1.307,.024,tint(brown,.673),M.PLANK)
  }
  for(let j=0;j<=9;j++){
   let a=j*pi*.1
   gate.pipe([.79*cos(a),1.846+.721*sin(a),.059],[1.042*cos(a),1.848+.978*sin(a),.059],.021,iron,M.METAL,.012,6)
  }
 }
 paving(gate,1.337,8,0,0xb1a68e,M.CONCRETE)
 gardenTree(f,-2.558,6.921,3.347,1.546,0x8d4d3e,611,l)
}
export function spanishOffice(b,r,l){
 const q=patio(b)
 spanish(q,l)
 courtyard(q,l)
}


const beige=0xe2d8c8,gatewood=0x763d2b,trellis=0x68513c
function vineEntry(f,l){
 const R=rng(616.912)
 f.box(0,1.474,0,4.89,2.719,.272,beige,M.STUCCO)
 for(let s of sides){
  let x=s*1.764
  f.box(x,1.536,.134,.251,2.88,.267,trellis,M.PLANK)
  f.box(x,2.931,.411,.181,.186,1.624,trellis,M.PLANK)
  f.box(x,.44,.153,.331,.541,.367,0xa47e63,M.BRICK)
  f.beam([x,2.152,.239],[x,2.921,1.05],.123,.132,trellis,M.PLANK)
  let u=s*.617
  f.box(u,1.287,.157,1.189,2.281,.118,gatewood,M.PLANK)
  for(let h of [.465,1.973])f.box(u,h,.217,1.237,.118,.072,0x5c3325,M.PLANK)
  if(l){
   for(let k=0;k<6;k++)f.box(u+(k-2.5)*.187,1.276,.208,.173,2.073,.033,tint(gatewood,R.b(.78,1.182)),M.PLANK)
   f.pole(s*.078,.31,1.074,.227,.018,iron,M.METAL)
  }
 }
 for(let i=0;i<7;i++)f.box(0,3.037,-.258+i*.249,4.152,.139,.131,trellis,M.PLANK)
 sign(f,1.411,1.541,.157,.32,.12,'616',iron,'Sans',577,4)
 f.box(-1.558,1.468,.192,.596,.482,.127,0x605247,M.METAL)
 f.box(-1.558,1.468,.261,.537,.423,.031,0xd7c99f,M.METAL)
 if(l){
  for(let i=0;i<6;i++)f.front(-1.558,1.589-i*.046,.279,.361+(i%2)*.091,.023,0x73685a)
  // Vigorous vines trained across the lattice and tumbling down the gate.
  for(let k=0;k<23;k++){
   let x=R.b(-2.086,2.164),z=R.b(.56,1.244)
   bush(f,x,2.683+R.b(-.273,.291),z,R.b(.262,.633),R.b(.47,.866),R.pick(greens),R,l,k%5===1?0xcc9783:0)
  }
  for(let s of sides)for(let i=0;i<=6;i++)bush(f,s*2.142,.191+i*.448,.447,.521,.789,0x6f803a,R,l)
 }
}
function partitions(f,l){
 const c=0xaaa28c
 let q=f.sub(-2.49,1.054,pi/2)
 for(let j of [0,1])for(let k=0;k<9;k++){
  let v=j?f.sub(-1.38,2.172):q
  v.box(0,.251+.141*k,0,2.337,.134,.068,tint(c,.91+k*.015),M.PLANK)
  if(k===8)v.box(0,1.47,0,2.461,.067,.113,c,M.METAL)
 }
 for(let z of [-.016,1.111,2.194])f.box(-2.435,.814,z,.088,1.36,.112,ashFence,M.PLANK)
}
const ashFence=0x867963
export function narrowOffice(b,r,l){
 const f=studio(b)
 const R=rng(616.135)
 f.box(0,1.668,-6.351,5.243,3.353,12.719,beige,M.STUCCO)
 f.box(0,3.381,-6.362,5.336,.088,12.852,0xbcb4a1,M.METAL)
 f.flat(0,3.432,-6.362,5.135,12.661,0xaaa69a,M.GRAVEL)
 f.box(.716,3.549,-7.116,1.206,.298,2.342,0xa7a297,M.METAL)
 f.pole(-.777,-8.373,3.309,.407,.128,silver,M.METAL,.128,7)
 for(let s of sides){
  let q=f.sub(s*2.629,-6.311,-s*pi/2)
  for(let j=0;j<4;j++)casement(q,l,(j-1.5)*2.826,1.182,2.539,1.111,1,2,ashFence,.402)
  q.pole(4.98*s,.072,.122,3.156,.046,0x867b6e,M.METAL)
  casement(f,l,s*1.766,1.129,2.503,1.115,1,2,0x867e71,.393)
  pots(f,s*.812,.399,R,l,.857,0xe8ba92)
 }
 timberDoor(f.sub(.113,.018),l,1.047,.186,2.387,brown,ashFence,'616',.741)
 paving(f,1.637,8.795,0,0xb9a890)
 partitions(f,l)
 vineEntry(f.sub(.196,1.969),l)
 clipped(f.sub(-1.92,5.538),l,1.952,.542,3.655,616)
 clipped(f.sub(2.613,5.241),l,2.765,.591,3.446,616.527)
 // Burgundy cordylines and the low stone edging along the shared drive.
 f.box(-3.084,.226,4.248,.114,.29,8.423,0x847662,M.STONE)
 for(let [x,z,h] of [[-2.259,4.37,1.981],[-1.534,5.414,1.549],[2.127,6.19,1.704]]){
  f.pole(x,z,.111,h,.064,0x704b32,M.BARK,.042,7)
  if(l)for(let j=0;j<9;j++)tuft(f,x,h-.254,z,.981,.874,R.pick([0x583729,0x723d2c,0x8c5844]),R)
 }
 if(l)for(let i=0;i<19;i++)tuft(f,R.b(1.153,3.017),.161,R.b(3.17,7.995),.886,.613,greens[i%5],R)
}

export function officeWalls(g){
 let f=bay(null)
 g.rect(f,0,.776,2.511,1.627,.094)
 for(let s of sides)g.rect(f,s*2.751,1.038,3.118,1.215,.122)
 for(let [x,z] of [[-1.631,3.282],[-4.715,1.511],[-5.234,-2.641]])g.post(f,x,z,.217)
 f=patio(null)
 g.rect(f,5.728,1.681,3.661,.41,.132)
 g.post(f,-2.558,6.921,.127)
 f=studio(null)
 g.rect(f,.221,1.958,4.92,.451,.133)
 g.rect(f,-2.451,1.121,.144,2.315,.105)
 for(let [x,z] of [[-2.259,4.37],[-1.534,5.414],[2.127,6.19]])g.post(f,x,z,.069)
}
