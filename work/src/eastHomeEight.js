// First two facades down Cowper from the south side of Homer.
// An oblique yellow corner and the much plainer white flats beside it.
import {Frame,unit} from './mesh.js'
import {M,pi,cos,sin,round,tint,rng} from './palette.js'
import {sash,spindles,skirt} from './carpentry.js'
import {hipped,course,sconce,downspout} from './woodwork.js'
import {sign} from './atlas.js'
import {grille} from './eastMasonry.js'
import {timberDoor,casement} from './eastHeritage.js'
import {skin,pair,molding,landing,pave,border,curbGate,chimney,sashCap,cart} from './eastHomeParts.js'
import {drive,slider} from './eastHomeModern.js'
import {bush,pots,gardenTree,tuft} from './garden.js'
import {ionic} from './eastHomeHomer.js'

const h=pi/2,ivory=0xeee9d9,flax=0xe5dece,charcoal=0x423932
const mocha=0x5b4234,bronze=0x867969,slate=0x685949,celadon=0x426350
const caramel=0xc29852,lemon=0xe9bf5e,vanilla=0xfcf5de,pale=0xc6d0c4
function bayWindows(q,l){
 const w=1.476
 q.box(0,4.226,.269,w+.073,1.431,.527,lemon,M.STUCCO)
 for(let s of pair){
  let v=q.sub((w*.5+.473)*s,.241,-s*.471)
  v.front(0,4.742,.014,1.111,2.355,flax,M.PLANK)
  sash(v,0,4.686,.023,.917,1.621,1,vanilla,l,1)
  v.box(0,3.598,.057,1.166,.174,.133,ivory,M.PLANK)
  v.box(0,5.698,.063,1.126,.181,.147,vanilla,M.PLANK)
 }
 const p=q.sub(0,.528)
 p.front(0,4.694,.014,w+.039,2.303,lemon,M.STUCCO)
 sash(p,0,4.692,.046,1.362,1.683,1,vanilla,l,1)
 p.box(0,5.676,.072,w+.126,.167,.171,vanilla,M.PLANK)
 p.box(0,3.644,.071,w+.136,.175,.167,vanilla,M.PLANK)
 for(let s of pair){
  p.box(.742*s,4.701,.039,.093,1.997,.167,vanilla,M.PLANK)
  if(l){
   p.box(.57*s,3.451,-.156,.111,.391,.478,ivory,M.PLANK)
   p.beam([.57*s,3.272,-.482],[.57*s,3.571,.04],.131,.124,vanilla,M.PLANK)
  }
 }
 if(l===2){
  p.box(0,5.223,.149,1.355,.046,.071,ivory,M.PLANK)
  for(let s of pair)p.box(.213*s,5.342,.149,.037,.243,.061,ivory,M.PLANK)
 }
}
export function palmCluster(q,l,h,seed,c=0x53633a){
 // Slender yuccas, each crown made of drooping, creased strap leaves.
 const R=rng(seed)
 const v=[R.b(-.128,.128),h,R.b(-.163,.163)]
 q.pipe([0,.134,0],v,.052,0x735135,M.BARK,.089,7)
 if(!l){q.ball(v[0],h,v[2],.443,c,M.MOSS,.634,.485,6);return}
 const n=l===2?65:24
 for(let j=0;j<n;j++){
  let a=2.401*j+R()*.5
  const x=cos(a),z=sin(a),k=j/n
  let t=R.b(.637,1.199),drop=.885-1.595*k
  let r=t*(.151+.437*sin(2.863*k)),w=R.b(.019,.045)
  const p=(u,dx=0,dy=0)=>q.p(v[0]+x*r*u-z*dx,h+t*(.761-.664*k)*u+t*(drop-.761+.664*k)*u*u+dy,v[2]+z*r*u+x*dx)
  const C=tint(k>.778?0x8d6936:c,.791+R()*.49)
  const nrm=unit(x,.814-k,z)
  if(l===2){
   q.b.quad(p(0,w*.5),p(.636,w),p(.636,0,.013),p(0),C,M.PLA,nrm)
   q.b.quad(p(0),p(.636,0,.013),p(.636,-w),p(0,-w*.5),tint(C,.873),M.PLA,nrm)
   q.b.tri(p(.636,w),p(1),p(.636,-w),C,M.PLA,nrm)
  }else q.b.tri(p(0,w),p(1),p(0,-w),C,M.PLA,nrm)
 }
}
export function cowper800(b,r,l,nav){
 const f=new Frame(b,494.891,440.75,-h+.011432)
 const d=11.488,w=13.963
 if(nav){
  nav.rect(f,-.561,.858,5.439,1.978,.068)
  nav.rect(f,-.814,2.594,2.896,1.605,.072)
  nav.rect(f,4.343,.342,3.223,.776,.056)
  nav.rect(f,-5.997,3.162,1.657,2.943,.052)
  nav.rect(f,4.863,4.629,1.765,2.88,.079)
  nav.rect(f,-7.446,-4.043,.141,8.287,.069)
  return
 }
 skin(f,0,-d*.5,w,d,.079,6.136,lemon,M.STUCCO)
 skin(f,3.712,-11.993,6.611,1.418,.075,6.019,lemon,M.STUCCO)
 skin(f,-.116,-5.928,13.928,11.89,.021,.629,0x9f907c,M.STONE)
 hipped(f.sub(0,-6.112),15.816,14.978,6.116,8.784,0x6b6257,ivory,l,1.058)
 const q=f.sub(-.521,.016)
 // Twin canted upper bays with the little paired landing windows between.
 for(let s of pair){
  bayWindows(f.sub(4.712*s,.025),l)
  casement(f,l,s*1.158,4.826,5.484,1.132,2,1,vanilla,0,.034)
 }
 // Low horizontal side light to the right of the front porch.
 skin(f,4.429,.293,3.284,.669,0,2.978,lemon,M.STUCCO)
 molding(f,l,4.434,1.203,.632,3.569,ivory)
 casement(f,l,4.428,1.466,2.554,2.941,3,1,vanilla,0,.642)
 hipped(f.sub(4.445,.159),3.894,1.742,2.792,3.139,slate,ivory,l,.236)
 sashCap(f,l,-4.941,.039,1.274,2.793,2.516,2,vanilla,1)
 q.box(0,.356,.958,5.462,.718,2.072,lemon,M.STUCCO)
 q.box(0,.734,.924,5.599,.081,2.243,ivory,M.PLANK)
 timberDoor(q.sub(-.231,.07),l,1.387,.806,2.954,0x2a5a40,vanilla,'800',.377)
 for(let s of pair){
  casement(q,l,s*1.403-.229,1.091,2.884,.834,1,2,vanilla,0,.06)
  ionic(q,l,2.452*s,1.863,.863,2.211,.193,vanilla)
  q.box(2.417*s,.661,1.851,.692,1.132,.619,lemon,M.STUCCO)
  q.box(2.411*s,1.233,1.849,.753,.116,.687,ivory,M.PLANK)
  q.box(2.522*s,.893,1.091,.411,.991,1.933,lemon,M.STUCCO)
  q.box(2.512*s,1.426,1.092,.513,.125,2.067,ivory,M.PLANK)
  q.box(1.974*s,.828,1.861,.775,1.143,.391,lemon,M.STUCCO)
  q.box(1.989*s,1.441,1.886,.864,.111,.481,vanilla,M.PLANK)
  if(l){sconce(q,s*2.01,2.531,.159,l);q.box(2.396*s,3.039,1.817,.74,.139,.774,vanilla,M.PLANK)}
 }
 q.box(0,3.154,1.026,5.906,.208,2.495,ivory,M.PLANK)
 skirt(q,0,6.697,3.258,2.72,-.112,.244,0x787566,ivory,l)
 if(l)for(let i=-5;i<=5;i++)q.box(i*.544,3.116,2.412,.1,.169,.562,ivory,M.PLANK)
 landing(q.sub(-.207,1.934),l,2.196,1.332,.816,4,0x986043,mocha)
 pave(q.sub(-.167,3.222),2.444,5.891,.144,0x9d6752,M.BRICKWALK)
 // Homer wraps around the north side. A lower ledge and two sets of
 // paired sashes continue the creams and ochres around the corner.
 const homer=f.sub(w/2,-6.334,-h)
 for(let [x,w,n] of [[-4.606,2.278,2],[-1.365,1.466,1],[1.882,2.112,2],[4.484,1.217,1]]){
  for(let y of [1.969,4.737])sash(homer,x,y,.017,w,1.619,n,ivory,l,2)
 }
 molding(homer,l,0,.894,.024,12.657,caramel)
 for(let x of [-5.776,5.823])downspout(homer,x,.119,5.996,ivory,l,.641)
 const rear=f.sub(-2.964,-d,pi),left=f.sub(-w*.5,-d*.5,h)
 for(let x of [-4.022,-.819,2.025,4.298]){
  sash(left,x,4.689,.026,1.628,1.521,2,ivory,l,2)
  sash(left,x,1.943,.026,1.574,1.407,2,ivory,l,2)
 }
 for(let x of [-1.967,1.493])sash(rear,x,4.529,.043,1.971,1.219,2,ivory,l,2)
 timberDoor(rear.sub(-.335,.027),l,.981,.718,2.921,mocha,ivory)
 landing(rear.sub(-.36,.153),l,1.661,1.165,.721,4)
 chimney(f.sub(2.517,-8.441),l,.991,.831,5.921,8.927,0xcda564)
 curbGate(f.sub(-7.491,-4.329,h),l,7.094,1.521,0x72513e)
 if(!l)return
 border(f.sub(3.862,1.869),l,4.626,1.683,1.236,0x65833b,0,8001)
 border(f.sub(-4.972,3.997),l,3.867,2.627,1.498,0x415833,0xcc8967,8002)
 border(f.sub(-6.031,1.293),l,2.952,1.447,1.317,0x597838,0,8003)
 border(f.sub(5.757,4.667),l,2.513,2.983,.858,0x47612f,0xefd090,8004)
 border(homer.sub(-.623,.824),l,10.746,1.558,1.76,0x58612f,0,8005,true)
 border(homer.sub(3.682,1.041),l,4.764,1.368,1.051,0x9a5440,0xd5c196,8006)
 gardenTree(f,-4.182,3.315,3.695,1.919,0x95a046,8007,l)
 gardenTree(f,4.923,4.572,4.221,1.671,0x8f4934,8008,l)
 const R=rng(800)
 for(let s of pair)pots(f,1.975*s-.631,2.562,R,l,1.27,0xbc6051)
 if(l===2){
  for(let k=0;k<18;k++){
   let x=(k<10?-4.673:3.392)+R()*1.683
   tuft(f,x,.137,3.665+R()*2.144,.189+R()*.563,.163+R()*.488,0x6b7a42,R)
  }
 }
}
export function cowper810(b,r,l,nav){
 const f=new Frame(b,496.128,455.194,-h+.01399)
 const d=19.904,w=7.866,cream=0xede6d7
 const south=f.sub(-w*.5,-d*.5,h),north=f.sub(w*.5,-d*.5,-h)
 if(nav){
  nav.rect(f,-3.919,1.132,.211,2.415,.054)
  nav.rect(f,3.835,1.194,.223,2.632,.046)
  nav.rect(f,1.787,3.122,1.203,1.528,.084)
  return
 }
 skin(f,0,-d/2,w,d,.085,5.417,cream,M.STUCCO)
 hipped(f.sub(0,-d*.5),9.676,21.654,5.398,6.776,0x93826b,ivory,l,.761)
 for(let [x,z,r,y] of [[-1.304,-5.192,.097,6.721],[-1.204,-6.424,.091,6.742],[.761,-13.212,.115,6.971]]){
  f.pole(x,z,5.675,y-5.675,r,bronze,M.METAL,r,6)
  f.pole(x,z,y,.103,r*1.56,bronze,M.METAL,r*1.22,6)
 }
 for(let j=0;j<2;j++){
  const y=j*2.576
  for(let [x,w,t] of [[-1.732,1.311,1.526],[2.018,.981,1.201]])sash(f,x,y+2.217-t*.5,.038,w,t,1,ivory,l,1,0x909581)
  for(let [x,w,n] of [[8.051,1.189,1],[5.511,2.296,2],[.257,1.171,1],[-3.151,1.835,2],[-7.384,1.996,2]]){
   sash(south,x,y+1.56,.044,w,1.461,n,ivory,l,1,0x929482)
   sash(north,-x,y+1.509,.031,w*.977,1.392,n,ivory,l,1)
  }
 }
 // Shadowed entrance cut into the long wall, off a red-brick side path.
 const entry=south.sub(2.643,.039)
 entry.front(0,1.333,.023,1.622,2.41,0x3a3028)
 timberDoor(entry.sub(-.066,.055),l,1.149,.224,2.425,0x715239,0xe6ddc6,'810',.194)
 entry.box(0,2.592,.169,2.013,.223,.445,cream,M.STUCCO)
 sconce(entry,-.991,2.299,.142,l)
 casement(entry,l,0,4.07,4.953,1.361,2,2,ivory,0,.035)
 for(let z of [-1.223,-13.879,-18.231])downspout(f.sub(-3.967,z,h),0,.069,5.264,0xddd5c6,l,.497)
 const back=f.sub(0,-d,pi)
 for(let y of [1.495,4.117])for(let x of [-2.111,1.814])sash(back,x,y,.025,1.686,1.406,2,ivory,l,1)
 drive(f.sub(-5.921,-19.827),2.568,27.427,0xb5af9d)
 pave(f.sub(-4.456,-12.896),1.005,19.907,.154,0xa0634a,M.BRICKWALK)
 f.flat(0,.131,3.104,7.671,6.233,0xa38464,M.SOIL)
 for(let s of pair){
  const u=3.867*s
  f.box(u,.307,1.249,.181,.611,2.554,0xb57555,M.BRICK)
  f.box(u,.636,1.249,.198,.056,2.58,0xc18e6c,M.STONE)
  f.beam([u,.62,2.427],[u,.172,4.036],.122,.183,0xb57555,M.BRICK)
 }
 if(!l)return
 for(let [x,z,t,c] of [[-3.209,.909,2.629,0x31452d],[1.407,1.164,2.304,0x5a3343],[2.977,.812,1.775,0x475c33],[2.479,1.056,1.367,0x394b2d]])palmCluster(f.sub(x,z),l,t,x+2*z,c)
 const R=rng(810)
 for(let j=0;j<17;j++){
  const x=R.b(-3.419,3.421),z=R.b(1.619,5.594)
  if(j%2)tuft(f,x,.135,z,R.b(.223,.491),R.b(.151,.318),0x7d8043,R)
  else bush(f,x,.146,z,R.b(.153,.368),R.b(.171,.469),0x6a7c49,R,1)
 }
 if(l===2){
  cart(f.sub(3.01,4.633,.321),l,0x244b68)
  cart(f.sub(2.172,4.38,.173),l,0x3b573e)
 }
}

