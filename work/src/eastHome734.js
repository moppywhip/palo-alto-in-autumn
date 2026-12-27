// Four apartments with a taller rear flat above the tucked-in
// parking. The white exterior stairs also appear behind 738.
import {Frame} from './mesh.js'
import {M,pi,rng} from './palette.js'
import {slider,drive,boxDoor} from './eastHomeModern.js'
import {spindles,profile,skirt} from './carpentry.js'
import {sconce,downspout} from './woodwork.js'
import {skin,pair,pave,border,landing,cart} from './eastHomeParts.js'
import {sign} from './atlas.js'
import {tuft,pots} from './garden.js'
import {specs} from './motors.js'

const h=pi*.5,roof=0x726d61,warm=0xab9d87,cream=0xf7f0e4
const cladding=0xaca18f,trim=0xf8f4e4,shadow=0x877761,deep=0x725c4d
const metal=0x53534a,concrete=0xa99f90
export const websterCars=[
 [644.316,362.683,-.046,2,0x50575c,.146],
 [644.543,357.087,pi+.015,1,0xeae6dd,.146]
]
export function install734(d){
 const a=d.b.find(r=>r[0]===55868)
 if(!a)return
 // Preserve the open area underneath the third-floor apartment and
 // a two-car return court reached by the driveway behind the hedge.
 a[4]=[667.597,363.827,667.553,359.929,670.896,359.894,670.838,354.433,639.958,354.847,639.992,364.237,640.416,364.232,640.382,355.367,649.373,355.219,649.442,361.627,654.811,361.619,654.879,364.026]
 if(a[11]?.[2])a[11][2][3]=[-8.981,24.181]
}
function runStair(q,l){
 const n=14,start=.151,top=2.878,h=(top-start)/n,w=1.148,d=3.978
 for(let s of pair){
  const x=s*(w/2-.027)
  q.beam([x,.066,-.083],[x,top-.189,d+.039],.192,.116,trim,M.PLANK)
  q.beam([x,1.151,-.07],[x,top+.973,d+.043],.079,.107,trim,M.PLANK)
  for(let j=0;j<=n;j++){
   const b=j/n,y=start+b*(top-start)
   q.box(x,y+.431,d*b,j===0||j===n?.105:.054,1.057,j===0||j===n?.116:.047,trim,M.PLANK)
  }
 }
 for(let i=0;i<n;i++){
  const z=d*(i+.5)/n,y=start+h*(i+1)
  q.box(0,y-.041,z,w+.043,.084,d/n+.029,0xc1bbaa,M.PLANK)
  q.box(0,y-.121,z-d/n*.5+.034,w-.09,.158,.058,trim,M.PLANK)
 }
}
function access(f,l){
 const g=f.sub(648.873,364.986)
 g.box(0,2.807,0,4.724,.179,1.729,trim,M.PLANK)
 g.box(0,2.917,0,4.655,.087,1.647,0xc0b59c,M.PLANK)
 g.box(-.411,5.564,0,4.024,.177,1.581,cream,M.PLANK)
 g.box(-.425,5.63,.034,4.048,.058,1.608,greyDeck,M.PLANK)
 for(let [x,z] of [[-2.196,.682],[2.177,.686],[-2.214,-.706],[.865,.698]]){
  g.box(x,1.445,z,.147,2.694,.149,trim,M.PLANK)
  g.box(x,.266,z,.217,.289,.222,concrete,M.CONCRETE)
 }
 // Eccentric paired diagonal supports at the landings.
 for(let s of pair){
  g.beam([s*1.621,.191,.613],[s*2.196,2.78,.611],.137,.132,trim,M.PLANK)
  g.beam([s*1.327-.412,2.908,.713],[s*1.937-.443,5.493,.675],.121,.143,trim,M.PLANK)
  g.box(s*1.946-.423,4.209,.678,.113,2.713,.116,trim,M.PLANK)
 }
 spindles(g,0,.821,2.96,4.589,.962,trim,l,false)
 spindles(g,-.442,.781,5.592,3.917,.95,trim,l,false)
 spindles(g.sub(-2.324,.022,h),0,0,2.918,1.556,.977,trim,l,false)
 spindles(g.sub(1.581,.024,-h),0,0,5.603,1.514,.958,trim,l,false)
 runStair(g.sub(6.287,-.036,h),l)
 runStair(g.sub(-2.319,.041,-h,2.765),l)
 if(l){
  g.box(-1.718,5.871,.363,.411,.449,.418,0xb77954,M.PLANK)
  pots(g,-1.52,.265,rng(734),l,.663,0xc44428,5.742)
  pots(g,.672,.364,rng(737),l,.771,0xffecde,2.963)
 }
}
const greyDeck=0xaba29a
function parking(f,l,nav){
 if(nav){
  for(let [x,z,a,k] of websterCars){
   const [L,W]=specs[k]
   nav.rect(f.sub(x,z,a),0,0,L-.094,W-.045,.112)
  }
  nav.rect(f,652.716,364.941,5.041,1.221,.022)
  for(let x of [646.656,649.751,651.073])nav.rect(f,x,365.672,.153,.155,.051)
  return
 }
 drive(f.sub(645.772,366.531,-h-.015),3.148,30.164,0x999181)
 f.flat(645.478,.143,360.709,10.577,10.524,0x73716c,M.ROAD)
 f.flat(646.679,.145,363.69,11.935,4.716,0x7b7770,M.ROAD)
 for(let i=0;i<=3;i++)f.flat(643.562,.151,355.692+i*2.799,6.092,.059,cream)
 for(let i=0;i<3;i++)f.box(641.009,.196,357.081+i*2.793,.145,.129,1.568,concrete,M.CONCRETE,31)
 f.box(640.139,1.371,359.568,.463,2.529,9.38,warm,M.STUCCO)
 f.box(645.212,1.383,355.043,9.721,2.485,.448,warm,M.STUCCO)
 f.box(644.671,1.405,364.152,8.616,2.512,.137,shadow,M.STUCCO)
 for(let z of [355.523,363.879]){
  f.box(649.011,1.448,z,.257,2.629,.249,warm,M.STUCCO)
  f.box(644.762,2.527,z,9.471,.292,.213,deep,M.PLANK)
 }
 f.box(644.934,2.717,359.624,9.353,.201,8.888,warm,M.STUCCO)
 f.box(644.584,2.529,359.982,1.238,.063,.221,0xffe7ba,M.GLOW)
 if(l){
  f.box(643.216,1.803,355.292,1.529,.618,.232,0x8c8478,M.METAL)
  for(let j=0;j<4;j++){
   f.box(642.687+j*.348,1.921,355.452,.284,.246,.145,0x8f8780,M.METAL)
   f.pole(642.684+j*.348,355.278,.151,1.463,.042,metal,M.METAL)
  }
 }
}
function windows(q,l,spots,low,high){
 for(let [x,w,y=1.748,b=1.344] of spots){
  for(let t of [low,high]){
   if(t===null)continue
   const n=w>2.174?3:w>1.007?2:1
   slider(q,l,x,t+y,.052,w,b,n,trim,Math.abs(x)%1*.83,0x869da1)
   q.box(x,t+y-b/2-.069,.081,w+.141,.113,.147,trim,M.PLANK)
   if(l)q.box(x,t+y+b/2+.072,.082,w+.161,.086,.168,trim,M.PLANK)
  }
 }
}
function rearWing(f,l){
 const rear=f.sub(644.669,359.999,-.011)
 skin(rear,0,0,9.378,8.432,2.738,8.043,cladding,M.STUCCO)
 profile(rear.sub(0,4.206),[[-5.104,8.062],[-.011,9.724],[4.99,8.078]],8.395,roof,cladding,cream,l,M.STUCCO,M.ROOF,.441)
 const facade=rear.sub(0,4.235)
 const side=rear.sub(-4.711,0,h)
 windows(side,l,[[-2.799,1.781],[-.528,1.037],[2.012,1.747]],2.476,5.104)
 windows(rear.sub(0,-4.248,pi),l,[[-2.875,1.863],[.018,1.814],[2.774,1.716]],2.494,5.137)
 for(let y of [2.859,5.609]){
  boxDoor(facade.sub(2.836,.028,0,y-.176),l,deep,true)
  sconce(facade,2.074,y+1.698,.08,l)
  slider(facade,l,-1.783,y+1.168,.089,2.61,1.356,3,trim,.726)
 }
 facade.box(0,5.581,.057,9.714,.181,.167,cream,M.PLANK)
 for(let x of [-4.589,4.524])downspout(facade,x,.056,8.048,cream,l,.133)
 const high=rear.sub(4.699,0,-h)
 for(let u of [-2.736,.153,2.748])slider(high,l,u,7.179,.06,1.497,1.118,2,cream,.434)
 access(f,l)
}
function entry(f,l){
 const q=f.sub(667.561,361.968,-h-.01)
 q.box(0,.267,1.324,3.691,.267,2.661,concrete,M.AGGREGATE)
 q.box(0,2.847,1.459,3.977,.239,3.153,trim,M.PLANK)
 q.box(0,2.968,1.463,3.941,.102,3.106,shadow,M.STONE)
 for(let y of [.282,2.886]){
  const p=q.sub(-.377,.065,0,y)
  boxDoor(p,l,deep,true)
  sconce(p,.781,1.754,.094,l)
  slider(p,l,1.306,1.404,.06,.441,1.728,1,trim,.6)
  if(l)pots(p,-.863,.936,rng(y),l,.674,0xe8b062,.13)
 }
 for(let s of pair){
  q.box(1.809*s,2.933,2.794,.146,5.468,.139,trim,M.PLANK)
  q.box(1.809*s,3.077,2.794,.211,.126,.227,trim,M.PLANK)
 }
 spindles(q,0,2.876,3.016,3.694,.949,trim,l,false)
 spindles(q.sub(-1.811,1.489,h),0,0,3.01,2.687,.943,trim,l,false)
 q.box(.001,5.544,1.484,3.875,.181,3.129,cream,M.PLANK)
 skirt(q,0,4.173,5.657,3.398,-.041,.679,roof,trim,l)
 q.box(0,2.881,3.066,.922,.294,.113,deep,M.METAL)
 if(l){
  sign(q,0,2.891,3.126,.719,.187,'734',trim,'Sans',644,5)
  q.box(1.717,1.309,2.827,.731,.523,.207,metal,M.METAL)
  for(let j=0;j<4;j++)q.box(1.717,1.143+j*.112,2.949,.564,.079,.053,0xb2a591,M.METAL)
 }
 landing(q.sub(-.322,2.631),l,1.742,.477,.421,2,concrete)
 pave(q.sub(-.313,3.096),1.534,3.457,.144,0xb3a796)
}
export function webster734(b,r,l,nav){
 const f=new Frame(b)
 parking(f,l,nav)
 if(nav){
  nav.rect(f,669.001,361.965,2.834,3.859,.045)
  nav.rect(f,669.929,363.921,.375,.471,.067)
  return
 }
 skin(f,661.137,359.012,12.835,9.698,.121,5.637,warm,M.STUCCO)
 skin(f,652.162,358.258,5.552,7.111,.107,5.669,warm,M.STUCCO)
 skin(f,652.187,362.866,5.479,2.366,2.832,5.709,warm,M.STUCCO)
 skin(f,669.127,357.124,3.598,5.663,.108,5.655,warm,M.STUCCO)
 const g=f.sub(670.871,359.052,-h-.011)
 profile(g.sub(0,-3.318),[[-5.102,5.591],[.061,6.676],[5.065,5.543]],18.025,roof,warm,cream,l,M.STUCCO,M.ROOF,.337)
 profile(g,[[-1.197,6.424],[.077,6.69],[5.079,5.553]],3.355,roof,warm,cream,l,M.STUCCO,M.ROOF,.394)
 const front=f.sub(670.961,357.188,-h-.011)
 windows(front,l,[[.023,3.669,1.683,1.581]],0,2.736)
 front.box(0,2.837,.046,5.476,.181,.171,trim,M.PLANK)
 for(let s of pair)front.box(s*2.662,2.833,.039,.157,5.413,.146,trim,M.PLANK)
 const a=f.sub(661.073,363.879)
 const back=f.sub(659.967,354.231,pi)
 windows(a,l,[[-4.28,1.604],[-1.281,1.631],[1.713,1.056],[4.323,1.637]],0,2.745)
 windows(back,l,[[-8.511,1.682],[-5.93,1.417],[-2.929,1.718],[.147,1.543],[3.292,1.506],[6.719,1.649]],0,2.737)
 for(let u of [-5.527,2.436,5.841])downspout(a,u,.062,5.503,cream,l,.122)
 skirt(a,0,13.118,2.711,.655,-.051,.233,roof,trim,l)
 a.box(0,2.643,.507,13.153,.089,.163,trim,M.PLANK)
 entry(f,l)
 rearWing(f,l)
 border(f.sub(672.516,357.211,-h),l,5.633,1.726,1.023,0x536039,0xd6a168,7341)
 border(f.sub(663.297,364.535),l,15.821,.96,1.407,0x485d37,0,7342,true)
 border(f.sub(672.876,364.049,-h),l,1.371,1.772,.911,0x5a7135,0xeca861,7343)
 if(l){
  const R=rng(734)
  for(let j=0;j<14;j++)tuft(f,673.599+.196*R(),.122,354.283+R()*5.698,.277,.417,0x748035,R)
  cart(f.sub(654.628,364.141,-.163),l,0x295662,.916)
  cart(f.sub(655.432,364.11,-.037),l,0x3b5945,1.042)
 }
}

