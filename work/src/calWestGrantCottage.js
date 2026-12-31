// The last single-storey cottage before El Camino. The long hipped
// roof steps out to the east at the porch. A white picket fence turns
// in at the path to the side door. The low green shed is set behind it.
import {M,pi,tint,rng} from './palette.js'
import {cal} from './calBirchPlan.js'
import {site,guard} from './calBirchJoinery.js'
import {hips,slider} from './calWestGrantHouses.js'
import {square,facet,skirt,span} from './willowApproachCraft.js'
import {bush,tuft} from './garden.js'
import {yard} from './calGrantSouthPaving.js'

const shell=0xe2d8ae,trim=0xe5e3d0,shade=0x746442,pane=0x63604c,wood=0x735338
const bed=.151,walk=.158
const at=f=>f.sub(-132.781,180.864,-.008027)
const slabs=[
 [[-138.677,150.488,-122.387,150.461,-122.361,193.486,-138.691,193.476],bed,0x7a6141,M.SOIL],
 [[-137.047,186.241,-129.736,186.311,-127.811,192.27,-137.349,192.739],.155,0x839139,M.GRASS],
 [[-129.921,183.719,-127.974,183.762,-127.706,193.478,-128.985,193.523],walk,0xbaa686,M.CONCRETE]
]
function roof(q,l){
 const h=hips(q,l,3.577,7.749,2.893,4.361,0x966443,0xcebb9d,3.949)
 const p=[3.541,-7.627,4.599,-7.644,4.6,3.924,3.546,3.912]
 const e=(x,z)=>h(3.545,0)-.197*(x-3.545)
 facet(q,p,e,0x955f3a,M.SHAKE,.096,0x807054)
 skirt(q,p,e,.162,0xe2c6a1,M.PLANK)
 // The one-piece east gutter turns down under the projecting hip.
 q.box(4.573,2.647,-1.915,.132,.122,11.645,shade,M.METAL)
 q.pole(4.14,3.547,.141,2.431,.048,0xb5a085,M.METAL,.048,7)
 q.pipe([4.14,2.536,3.547],[4.578,2.607,3.546],.044,shade,M.METAL,.045,6)
 for(let [x,z,r]of [[1.405,-1.261,.078],[.378,.718,.112],[2.04,-3.474,.069],[-1.109,4.542,.065]]){
  q.pole(x,z,h(x,z)-.096,.667,r,0x96836b,M.METAL,r,8)
  q.pole(x,z,h(x,z)+.521,.097,r+.049,0x6b5747,M.METAL,r+.08,8)
  if(l)q.pole(x,z,h(x,z)-.062,.154,r+.132,0x7c674f,M.METAL,r+.073,7)
 }
}
function cottage(q,l,g){
 if(g){
  g.rect(q,0,-.061,6.463,14.347)
  g.rect(q,3.618,-1.806,.998,10.672)
  return
 }
 roof(q,l)
 q.box(0,1.432,-.061,6.462,2.784,14.339,shell,M.STUCCO,15)
 q.box(3.644,1.358,-1.806,.927,2.622,10.657,shell,M.STUCCO,15)
 const front=q.sub(0,7.1085)
 front.front(0,.283,.014,6.472,.374,0xb8aa87,M.STUCCO)
 const panes=[[-1.962,1.471],[.108,1.646],[2.119,1.113]]
 for(let [j,[x,w]]of panes.entries()){
  const p=front.sub(x,0),bar=j===2?1:2,dx=w/bar
  p.front(0,1.613,.052,w+.167,1.853,trim,M.PLANK)
  for(let i=0;i<bar;i++){
   const u=(i-(bar-1)/2)*dx
   p.front(u,1.609,.064,dx-.054,1.693,j?0x3e4b4b:0x566160,M.WINDOW)
   const drop=[.376,.707,.331,.249,.92][i+j*2]
   p.front(u,2.454-drop*.5,.083,dx-.083,drop,0xa7a390,M.BLINDS)
   if(l)p.box(u,1.685,.106,dx-.034,.044,.061,trim,M.PLANK,61)
  }
  for(let s of [-1,1])p.box(s*(w/2+.03),1.611,.085,.073,1.737,.104,trim,M.PLANK,13)
  p.box(0,.713,.081,w+.226,.077,.211,tint(trim,.843),M.PLANK,61)
  p.box(0,2.516,.073,w+.211,.088,.137,trim,M.PLANK,61)
 }
 const entry=q.sub(3.231,5.021,-pi/2)
 entry.front(0,1.309,.029,1.052,2.239,trim,M.PLANK)
 entry.front(0,1.307,.051,.944,2.164,wood,M.PLANK)
 entry.front(0,1.784,.078,.756,.825,pane,M.WINDOW)
 entry.ball(.364,1.189,.096,.057,0xb2996e,M.CHROME,.047,.056,8)
 for(let a of [-.128,.121])entry.front(a,1.784,.091,.031,.817,trim,M.PLANK)
 entry.front(0,.719,.088,.748,.744,0x533c2b,M.PLANK)
 const side=q.sub(-3.231,.018,pi/2)
 for(let i=0;i<4;i++)slider(side,l,-5.238+i*3.462,1.147,1.287,1.291,i+1,trim)
 const wing=q.sub(4.1075,-1.806,-pi/2)
 for(let i=0;i<3;i++)slider(wing,l,-3.195+3.209*i,1.146,1.113,1.261,2*i+3,trim)
 const rear=q.sub(0,-7.2305,pi)
 slider(rear,l,1.512,1.138,1.434,1.314,1,trim)
 slider(rear,l,-1.457,1.321,.963,1.18,3,trim)
}

function pickets(f,l,g,x,z,X,Z){
 if(g)return guard(g,f,x,z,X,Z,.057)
 const q=span(f,x,z,X,Z),n=Math.floor(q.len/.172)
 q.box(0,.414,0,q.len,.092,.079,trim,M.PLANK,63)
 q.box(0,.932,0,q.len,.087,.088,trim,M.PLANK,63)
 for(let i=0;i<n;i++){
  const u=q.len*((i+.5)/n-.5),h=1.176+Math.abs(i/n-.47)*.238
  q.box(u,(h+.203)/2,.064,.089,h-.203,.046,trim,M.PLANK,47)
  const p=(x,y,z=.087)=>q.p(x,y,z)
  f.b.tri(p(u-.0445,h),p(u+.0445,h),p(u,h+.092),trim,M.PLANK)
  f.b.tri(p(u+.0445,h,.041),p(u-.0445,h,.041),p(u,h+.092,.041),trim,M.PLANK)
  for(let d of [-.0445,.0445]){
   const edge=[p(u+d,h),p(u+d,h,.041),p(u,h+.092,.041),p(u,h+.092)]
   if(d<0)edge.reverse()
   f.b.quad(...edge,trim,M.PLANK)
  }
 }
 const count=Math.floor(q.len/2.213)
 for(let j=0;j<=count;j++){
  if(j===count&&Math.abs(Z-z)>2)continue
  const u=q.len*((count?j/count:0)-.5)
  q.box(u,.739,.021,.107,1.203,.107,trim,M.PLANK,31)
  if(l)q.pole(u,.021,1.334,.117,.08,trim,M.PLANK,.008,4)
 }
}
function cottageLand(f,l,g){
 pickets(f,l,g,-137.418,192.167,-129.121,192.335)
 pickets(f,l,g,-127.768,192.341,-125.946,192.363)
 pickets(f,l,g,-137.371,187.155,-137.368,192.091)
 if(g){
  guard(g,f,-137.757,151.303,-137.922,187.813)
  guard(g,f,-137.833,151.231,-122.462,151.526)
  guard(g,f,-127.453,191.779,-122.477,191.776,.514)
  guard(g,f,-126.734,183.162,-126.752,191.8,.549)
  return
 }
 for(let q of [span(f,-137.757,151.303,-137.922,187.813),span(f,-137.833,151.231,-122.462,151.526)]){
  q.box(0,.987,0,q.len,1.785,.069,wood,M.VERTICAL_SIDING,15)
  q.box(0,q.len>22?1.884:1.897,0,q.len+.079,.106,.124,0x8d6447,M.PLANK,31)
  const n=Math.floor(q.len/2.556)
  for(let i=0;i<n;i++)q.box(q.len*((i+.5)/n-.5),.994,0,.109,1.807,.116,0x725133,M.PLANK,15)
 }
 const r=rng(44761)
 for(let [x,z,du,dv,n,h]of [[-127.295,191.734,.674,.002,8,1.155],[-126.793,181.089,.009,.791,14,1.133],
  [-125.597,168.697,.054,.904,14,1.572],[-137.324,170.155,.016,.744,21,1.338]]){
  for(let i=0;i<n;i++)bush(f,x+du*i,bed,z+dv*i,r.b(.624,.816),h*r.b(.942,1.077),r.pick([0x5d681e,0x656e2f,0x577126]),r,l?1:0)
 }
 for(let i=0;i<14;i++){
  const x=r.b(-125.135,-122.934),z=r.b(177.174,188.388)
  bush(f,x,bed,z,r.b(.851,1.675),r.b(1.659,3.228),0x647039,r,l?1:0,i%2?0xd75632:0)
 }
 for(let i=0;i<(l?31:8);i++)tuft(f,r.b(-137.05,-129.553),.158,r.b(188.69,191.909),.233,.322,0x848036,r)
}
const garden=yard(slabs,cottageLand)
export const coach=site(44761,(b,r,l)=>{
 const f=cal(b)
 garden.draw(f,l)
 cottage(at(f),l,null)
},(g,f)=>{
 garden.block(g,f)
 cottage(at(f),0,g)
},garden.grade,garden.extent)

// Only roof and yard evidence exists for these two service buildings.
// Keep their fittings simple and omit any private labels or room layouts.
function canopy(f,l,g){
 const q=f.sub(-134.59,165.942,-.005)
 if(g){
  g.rect(q,-.052,.131,5.141,7.867)
  guard(g,q,2.378,-3.561,4.304,-3.567)
  for(let z of [-3.188,.416,3.841])g.post(q,4.162,z,.078)
  return
 }
 q.box(-.075,1.861,.148,5.158,3.449,7.849,0x665741,M.VERTICAL_SIDING,15)
 const h=(x,z)=>3.706-x*.026-z*.013
 const roof=square(0,.112,5.718,8.632)
 facet(q,roof,h,0x48745d,M.TIN,.098,0x526245)
 skirt(q,roof,h,.161,0x49674e,M.METAL)
 for(let x of [-2.753,-1.826,-.918,.006,.934,1.845,2.766]){
  q.beam([x,h(x,-4.174)+.014,-4.174],[x,h(x,4.393)+.014,4.393],.041,.061,0x6a896c,M.METAL)
 }
 if(l)for(let j=0;j<7;j++){
  const z=-4.073+j*1.391
  q.beam([-2.788,h(-2.788,z)+.024,z],[2.791,h(2.791,z)+.024,z],.039,.057,0x65967c,M.METAL)
 }
 const shed=[2.43,-3.877,2.43,4.014,4.588,4.014,4.588,-3.877]
 const H=(x,z)=>2.871-.11*(x-2.43)
 facet(q,shed,H,0x5b7e62,M.TIN,.076)
 skirt(q,shed,H,.137,0x394c42,M.METAL)
 for(let z of [-3.188,.416,3.841])q.box(4.162,1.343,z,.103,2.561,.111,wood,M.PLANK,15)
 q.box(3.412,1.321,-3.566,1.944,2.551,.071,wood,M.VERTICAL_SIDING,15)
 const face=q.sub(0,4.0725)
 face.front(.331,1.296,.024,1.033,2.295,trim,M.PLANK)
 face.front(.338,1.291,.039,.891,2.251,0x625639,M.PLANK)
 face.front(.337,1.893,.046,.627,.662,0x4a5147,M.WINDOW)
}
function rear(f,l,g){
 const q=f.sub(-127.026,157.09,.039)
 if(g)return g.rect(q,0,0,6.453,5.423)
 hips(q.sub(0,0,pi/2),l,3.078,3.523,2.765,3.833,0x89674e,0xab976c,.445)
 q.box(0,1.392,0,6.443,2.687,5.437,0xad9472,M.CLAP,15)
 const front=q.sub(0,2.7185)
 front.box(0,1.267,.037,3.883,2.261,.098,0x785a3f,M.PLANK,31)
 front.front(0,1.263,.094,3.733,2.193,0x82694a,M.VERTICAL_SIDING)
 if(l)for(let i=-1;i<=1;i++)front.box(i*1.858,1.267,.113,.099,2.171,.079,wood,M.PLANK,61)
 slider(q.sub(3.2215,0,-pi/2),l,.267,1.194,1.337,1.018,2)
}
function service(id,fn){
 return site(id,(b,r,l)=>fn(cal(b),l,null),(g,f)=>fn(f,0,g))
}
export const shed=service(44725,rear),green=service(65458,canopy)
