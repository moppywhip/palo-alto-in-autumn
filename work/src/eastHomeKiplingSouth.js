// The south half of the block, where the 1968 flats span three bays and
// two flights of steps on their long wall. The older adjacent house has
// a clipped corner and cross gable, and a boxy flat-roofed rear wing.
import {Frame} from './mesh.js'
import {M,pi,tint,rng} from './palette.js'
import {sign} from './atlas.js'
import {sash,profile,lathe,spindles} from './carpentry.js'
import {hipped,course,downspout,sconce,transomDoor} from './woodwork.js'
import {skin,pair,cart,border,landing} from './eastHomeParts.js'
import {slider,boxDoor,rail} from './eastHomeModern.js'
import {pickets,clippedFir} from './eastHomeLucy.js'
import {gardenTree,tuft,pots,bush} from './garden.js'
import {parkKip} from './eastHomeKipling.js'

const h=pi/2,iron=0x393731,dark=0x41332b,white=0xf5efe3,birch=0xbbaa8b,ash=0xaaa396
const old=0xa39379,saffron=0xd8be86,alpine=0x63716c,bark=0x78503c,mulch=0x806345,red=0x773b30
const lead=0x675a50,cream=0xe7e0ca,khaki=0x98937f,chrome=0xb8b5a1,lens=0x89948a,shadow=0x312c28
const forest=0x556835,olive=0x667344,amber=0xb9873e,gravel=0xad9a7c,brick=0xa86244,pale=0xc9bfb0
const bronze=0x644536
const pitch=3.047
export const kipTandem=[
 [437.059,491.524,.001,1,0x35444f,.146],
 [437.239,494.537,pi+.032,3,0x2b3031,.146]
]
// The official outlines run along the eaves. The parked cars tuck
// their noses several feet under the floor above the garage doors.
export function install831(data){
 let r=data.b.find(a=>a[0]===50576)
 if(r&&r[4][0]===437.1){
  r[4][0]=439.944
  r[4][2]=439.889
  r[6]+=2.84
 }
}
function panels(p,l,w,c,tiles=4,lights=false){
 p.box(0,1.201,.018,w+.215,2.198,.091,0x524736,M.PLANK)
 p.box(0,1.185,.064,w,2.078,.052,c,M.PLANK)
 if(!l)return
 const val=lights?4:5
 for(let i=0;i<=val;i++){
  let y=.144+i*2.065/val
  p.box(0,y,.107,w,.057,.043,tint(c,1.05),M.PLANK,31)
  if(i===val)continue
  if(l===2)for(let k=0;k<tiles;k++){
   const u=w*((k+.5)/tiles-.5)
   if(lights&&i===val-1)p.front(u,y+.25,.11,w/tiles-.127,.244,0x5b6060,M.WINDOW)
   else{
    p.front(u,y+.208,.096,w/tiles-.087,.291,tint(c,.889),M.PLANK)
    p.box(u,y+.221,.105,w/tiles-.144,.24,.033,tint(c,1.045),M.PLANK,27)
   }
  }
 }
 p.box(0,.803,.133,.167,.05,.038,iron,M.METAL)
}
function deck(q,l,w,y,h,c){
 q.box(0,y-.112,-.553,w,.215,1.24,lead,M.PLANK)
 q.box(0,y-.073,.087,w+.065,.138,.149,c,M.PLANK)
 if(l){
  for(let j=0;j<10;j++)q.flat(0,y+.009,.021-j*.123,w,.114,j%3?0x936c4e:0x8a6247,M.PLANK)
 }
 rail(q.sub(0,.057),l,w-.074,y,h,c,5)
 for(let s of pair)rail(q.sub(s*(w*.5-.041),-.543,s*horizon),l,1.197,y,h,c,5)
}
const horizon=pi/2
function flight(p,l,up){
 // 1968 two-level apartment. Measured in the laser points as a
 // 4.2 m inclined run below each landing.
 const rise=2.556/15,d=.277
 const base=.179
 for(let i=0;i<15;i++){
  let x=(i+.5)*d-2.0775,y=base+(i+1)*rise
  p.box(x,y-.055,0,d+.025,.108,1.036,0x957055,M.PLANK)
  p.box(x-d*.526,y-.02,0,.047,.061,1.102,0xb18d67,M.PLANK,31)
 }
 for(let s of pair){
  p.beam([-2.111,.193,s*.472],[2.077,2.652,s*.472],.22,.096,bark,M.PLANK)
  p.beam([-2.23,1.17,s*.497],[2.18,3.714,s*.497],.068,.067,iron,M.METAL)
  p.beam([-2.15,.519,s*.497],[2.133,3.031,s*.497],.048,.052,iron,M.METAL)
  if(l){
   for(let j=0;j<=30;j++){
    let x=-2.101+j*.141
    p.box(x,1.977+x*.58,s*.498,j%10?.023:.064,j%10?.693:.94,.031,iron,M.METAL,31)
   }
  }
 }
 const x=up?1.061:1.268,g=p.sub(2.075+x*.5,0)
 deck(g.sub(0,.495),l,x,2.752,.942,iron)
 for(let s of pair)g.box(0,1.419,.442*s,.116,2.626,.107,lead,M.PLANK)
}
function charger(q,l){
 q.box(0,1.331,.093,.264,.413,.113,chrome,M.METAL)
 q.front(0,1.39,.162,.211,.184,0x222b2f,M.GLASS)
 q.front(0,1.276,.164,.128,.019,0x6db098,M.GLOW)
 if(l){
  q.ring(0,.775,.183,.135,.209,.026,iron,M.METAL,19,.123,pi*1.975)
  q.pipe([-.142,.771,.179],[-.084,1.221,.157],.014,iron,M.BARK,.013,5)
  q.pipe([.132,.771,.181],[.11,1.244,.17],.014,iron,M.BARK,.013,5)
  q.box(.113,1.209,.16,.059,.171,.091,iron,M.METAL)
 }
}
function garageRows(f,l){
 const q=f.sub(-.183,-2.754)
 for(let i=-1;i<=1;i++){
  let p=q.sub(pitch*i,.021)
  panels(p,l,2.604,0xd4cabc,4,i===0)
  p.box(0,2.337,.092,2.809,.127,.148,lead,M.PLANK)
  p.box(0,2.354,.177,.427,.124,.053,0x423932,M.PLANK)
  if(l)sign(p,0,2.359,.207,.315,.082,String(833+i*2),linen,'Sans',751,4)
 }
 for(let j=-1.5;j<=1.5;j++){
  let p=q.sub(pitch*j,.031)
  p.box(0,1.428,.08,.389,2.692,.215,pale,M.STUCCO)
  p.box(0,1.438,2.574,.153,2.609,.157,bark,M.PLANK)
  p.box(0,.337,2.574,.211,.401,.198,0xa48f7c,M.STONE)
  p.box(0,2.47,2.574,.31,.218,.22,bark,M.PLANK)
  if(l)p.beam([0,2.148,2.572],[0,2.571,2.024],.087,.137,bark,M.PLANK)
  if(j===.5)charger(p.sub(0,.176),l)
 }
 q.box(0,2.591,2.621,9.796,.263,.197,bronze,M.PLANK)
 for(let i=-1;i<=1;i++){
  const p=f.sub(pitch*i-.183,.025)
  p.box(0,2.634,-.978,.844,.078,.225,0xafa890,M.METAL)
  p.flat(0,2.587,-.978,.744,.224,0xffe6aa,M.GLOW)
  const w=i===1?1.851:i===0?1.422:2.256
  slider(p,l,0,4.046,.026,w,i===0?.951:1.253,i===0?2:3,white,i===1?.586:.281,lens)
  p.box(0,4.74,.068,w+.22,.073,.134,bronze,M.PLANK)
  if(l===2)for(let j of pair)p.box((w*.5+.133)*j,4.038,.066,.114,1.373,.132,bronze,M.PLANK)
 }
 downspout(f,4.66,.024,5.114,lead,l,.301)
}
const linen=0xede6d6
function triplex(b,r,l,nav){
 const f=new Frame(b,437.075,491.71,h+.0021)
 if(nav){
  for(let j=-1.5;j<=1.5;j++)nav.post(f,pitch*j-.183,-.154,.119)
  for(let car of kipTandem)parkKip(nav,car)
  nav.rect(f,4.9,-5.322,.824,5.491,.066)
  nav.rect(f,4.516,-18.855,1.072,5.521,.066)
  nav.rect(f,6.81,-13.275,3.283,.137,.077)
  return
 }
 const R=rng(831)
 const body=0xcebea5,roof=0x796e5b
 skin(f,-.133,-8.601,9.446,11.646,.074,2.565,body,M.STUCCO)
 skin(f,-.444,-20.117,8.529,11.484,.11,5.296,body,M.STUCCO)
 skin(f,-.127,-7.232,9.548,14.501,2.537,5.211,body,M.CLAP)
 skin(f,-.065,-7.181,9.743,14.421,2.511,2.679,birch,M.PLANK)
 hipped(f.sub(-.024,-6.499),10.392,13.864,5.174,6.573,roof,lead,l,.414)
 hipped(f.sub(-.573,-18.291),9.493,16.243,5.308,6.851,roof,lead,l,.39)
 f.box(.062,5.008,-12.659,8.806,.43,2.812,body,M.CLAP)
 // Closed three-car row and the cantilever above the tandem stalls.
 garageRows(f,l)
 f.flat(-.081,.146,-1.592,10.441,8.663,pale,M.CONCRETE)
 for(let j=-1.5;j<=1.5;j++)f.box(j*pitch-.183,.147,-.053,.019,.006,5.525,0x89756c)
 f.box(-.062,.145,-.144,9.893,.016,.034,0x8b8074)
 const south=f.sub(4.652,-7.154,-h),back=f.sub(3.831,-20.117,-h)
 flight(f.sub(4.928,-5.918,h),l,true)
 flight(f.sub(4.521,-18.232,-h),l,false)
 const path=new Frame(b,449.783,498.394)
 path.flat(0,.141,0,30.724,3.182,0x938979,M.CONCRETE)
 for(let j=-6;j<=6;j++)path.flat(2.248*j,.144,0,.023,3.162,0x746856)
 path.flat(.036,.145,-.574,27.073,.839,0xb6a991,M.CONCRETE)
 if(l){
  // Side doors open onto the long access strip between the drive
  // and the planter, with landings at opposite ends of the walk.
  for(let [q,x,y,label]of [[south,-3.839,2.76,'831'],[south,3.711,.193,'833'],[back,.825,2.746,'835']]){
   let p=q.sub(x,.072,0,y)
   boxDoor(p,l,bronze,true,label)
   p.box(0,2.186,.093,1.241,.093,.213,lead,M.PLANK)
   p.box(0,.019,.489,1.364,.103,1.073,bark,M.PLANK)
   sconce(p,-.713,1.749,.156,l)
  }
  for(let [p,arr]of [[south,[6.411,.156,-1.485,-5.754]],[back,[3.853,-1.787,-4.052]]]){
   for(let u of arr){
    slider(p,l,u,4.069,.044,1.351,1.237,2,white,.276,lens)
    if(Math.abs(u)<5)slider(p,l,u,1.696,.029,1.233,1.172,2,white,.515,lens)
   }
  }
  for(let i=-3;i<=3;i++)for(let y of [1.691,4.041])slider(f.sub(-4.808,-13,h),l,i*3.15,y,.011,1.325,1.159,2,white,.381,lens)
  const garden=f.sub(-.393,-25.864,pi)
  for(let s of pair){
   slider(garden,l,s*2.057,1.472,.014,2.391,2.173,3,white,.321)
   slider(garden,l,s*2.057,4.016,.011,1.873,1.273,2,white,.316)
  }
  deck(garden.sub(0,1.322),l,7.867,.249,.931,lead)
  for(let s of pair)pots(garden,s*3.094,.814,R,l,.703,brick)
 }
 const screen=f.sub(6.94,-13.262)
 screen.box(0,1.096,0,3.599,1.919,.12,0x916f52,M.PLANK)
 for(let x of [-1.751,.464,1.711])screen.box(x,1.151,.083,.131,2.059,.149,0x7c5d40,M.PLANK)
 screen.box(1.026,1.2,.17,.199,.04,.072,iron,M.METAL)
 for(let [x,z,c]of [[7.612,-5.789,0x244f63],[7.52,-6.663,0x4c6146],[7.571,-11.226,0x595351],[7.611,-12.226,0x482f28]]){
  cart(f.sub(x,z,-h+.14),l,c)
 }
 border(f.sub(8.51,-6.119,-h),l,11.35,.646,.95,0x435d34,0,8312,true)
 border(f.sub(-5.413,-8.211,h),l,16.332,.634,1.341,0x676e38,0,8313,true)
}


// The 839–843 main ridge is one metre higher than the secondary gables.
// The drive narrows past the corner bay, then opens to the rear yard.
function longLights(p,l,n=2,w=1.796,bay=false){
 sash(p,0,3.217,.057,w,1.889,n,cream,l,1,0x87938d)
 p.box(0,4.318,.087,w+.262,.119,.183,alpine,M.PLANK)
 p.box(0,4.228,.06,w+.157,.095,.177,white,M.PLANK)
 p.box(0,2.146,.08,w+.207,.098,.184,cream,M.PLANK)
 if(l===2){
  for(let i=0;i<=n;i++){
   let u=w*(i/n-.5)
   p.box(u,3.203,.103,.118,2.068,.173,white,M.PLANK)
   p.box(u,4.111,.153,.132,.177,.127,cream,M.PLANK)
  }
  p.box(0,4.424,.125,w+.374,.076,.251,alpine,M.PLANK)
 }
 if(bay)sash(p,0,1.058,.061,.867,.626,1,cream,l,1,lens)
}
function hedges(p,l,w,c,R,flowers=0){
 p.flat(0,.132,0,w,.981,mulch,M.SOIL)
 for(let i=0;i<w-.249;i++){
  let u=-w/2+i+.437
  bush(p,u,.123,.091,.623,R.b(1.217,1.974),tint(c,R.b(.811,1.106)),R,l,flowers)
  if(l===2)for(let j=0;j<3;j++)tuft(p,u+j*.223-.177,.133,.55,.149,.245,tint(olive,R.b(.745,1.457)),R)
 }
}
function doubleWing(b,r,l,nav){
 const q=new Frame(b,438.87,506.9,h+.0082)
 const deck=1.795,c=0xc4bdb0,roof=0x796b60,R=rng(839)
 const left=q.sub(-2.131,.032),cut=q.sub(3.893,-2.612,-pi*.235)
 const gate=q.sub(.769,3.714)
 if(nav){
  nav.rect(q,.752,.905,1.819,2.468,.052)
  nav.rect(q,-3.337,3.918,6.022,.141,.061)
  nav.rect(q,3.628,3.918,3.404,.153,.064)
  return
 }
 const outer=5.132
 skin(q,.405,-9.591,9.113,11.812,.079,outer,c,M.CLAP)
 skin(q,-4.455,-11.409,1.302,7.657,.104,5.183,c,M.CLAP)
 skin(q,.295,-2.344,8.528,3.141,.096,deck,c,M.CLAP)
 skin(q,.118,-3.413,8.292,.997,deck,outer,c,M.CLAP)
 skin(q,-2.556,-18.794,5.065,6.923,.096,4.549,0x9b8c76,M.STUCCO)
 q.box(-2.557,4.572,-18.853,5.283,.189,7.128,alpine,M.PLANK)
 q.box(-2.582,4.685,-18.862,5.298,.081,7.124,0xa29981,M.ROOF)
 hipped(q.sub(.084,-8.667),10.057,14.119,outer,7.762,roof,alpine,l,.538)
 // The low clipped roof over the light basement and the main front
 // gable span different widths. Keep the 20 cm step in the shadow line.
 skin(left,0,-1.996,3.943,3.999,.108,5.127,c,M.CLAP)
 profile(left,[[-2.283,5.121],[0,6.667],[2.243,5.121]],4.175,roof,0xaca394,alpine,l,M.SHAKE,M.ROOF,.331)
 left.box(0,5.089,.135,4.315,.172,.267,cream,M.PLANK)
 left.box(0,4.955,.085,4.033,.132,.228,alpine,M.PLANK)
 left.box(0,1.734,.077,4.089,.161,.178,alpine,M.PLANK)
 for(let s of pair){
  left.box(s*1.907,3.356,.053,.13,3.241,.141,cream,M.PLANK)
  left.box(s*1.738,5.153,.256,.921,.123,.223,alpine,M.PLANK)
 }
 course(left,0,.029,3.819,deck,4.892,c,l,.168)
 longLights(left,l,3,2.582,true)
 left.box(0,5.684,.067,.98,.681,.117,cream,M.PLANK)
 left.front(0,5.682,.143,.823,.525,0x273030)
 if(l)for(let j=0;j<7;j++)left.box(0,5.457+j*.078,.186,.794,.047,.076,alpine,M.PLANK)
 // Angled window head facing the Channing approach.
 skin(cut,0,-.898,2.741,1.82,.092,4.998,c,M.CLAP)
 cut.box(0,1.721,.084,2.816,.139,.176,cream,M.PLANK)
 profile(cut,[[-1.757,5.017],[0,6.232],[1.757,5.017]],3.102,roof,0xb7aa91,alpine,l,M.SHAKE,M.ROOF,.296)
 cut.box(0,4.947,.116,3.365,.149,.277,cream,M.PLANK)
 longLights(cut,l,2,1.812,true)
 for(let s of pair)cut.box(1.334*s,3.324,.061,.119,3.142,.157,cream,M.PLANK)
 const porch=q.sub(1.588,-.872)
 porch.box(0,deck+.026,-1.129,3.812,.139,2.35,0x74645b,M.PLANK)
 porch.box(0,4.202,-1.119,3.637,.136,2.479,cream,M.PLANK)
 porch.beam([0,5.173,-2.884],[0,4.396,.402],.191,3.719,roof,M.ROOF)
 porch.box(0,4.231,.397,3.776,.212,.17,alpine,M.PLANK)
 for(let x of [-1.611,.012,1.471])lathe(porch,x,.067,deck,2.406,.089,cream,l,false)
 spindles(porch,.717,.074,deck,1.453,.759,white,l,false)
 transomDoor(porch.sub(-.823,-2.023),0,deck+.041,bronze,white,l,2)
 sash(porch,.733,3.065,-2.014,.956,1.587,1,cream,l,1)
 if(l){
  porch.box(-.811,4.036,-1.785,.619,.154,.082,alpine,M.PLANK)
  sign(porch,-.812,4.039,-1.734,.477,.097,'839',white,'Fraunces',648,15)
 }
 landing(q.sub(.772,-.769),l,1.621,2.799,deck+.063,10,0xa09884)
 for(let s of pair){
  q.box(.776+s*.891,.703,1.868,.15,1.193,.144,cream,M.PLANK)
  q.beam([.779+s*.88,2.753,-.748],[.779+s*.88,1.189,1.945],.101,.116,cream,M.PLANK)
  q.box(.776+s*.892,1.309,1.867,.197,.072,.187,alpine,M.PLANK)
 }
 if(l){
  const side=q.sub(4.961,-9.385,-h)
  for(let x of [-3.089,.037,3.88])longLights(side.sub(x,.04),l,1,1.166,true)
  downspout(side,5.728,.042,5.013,alpine,l)
  q.box(4.961,1.746,-9.431,.133,.149,11.996,alpine,M.PLANK)
  const west=q.sub(-5.106,-11.549,h)
  profile(west,[[-2.111,5.109],[0,6.729],[2.111,5.109]],3.155,roof,c,alpine,l)
  longLights(west.sub(0,.042),l,2,1.897,true)
  const back=q.sub(-2.556,-22.258,pi)
  boxDoor(back.sub(-.957,.018,0,.273),l,bronze,true)
  slider(back,l,.795,1.503,.023,1.704,1.425,2,linen,.256)
  slider(back,l,.486,3.517,.017,1.234,.605,2,linen,.376)
 }
 q.flat(6.946,.144,-8.945,3.149,26.919,0x998975,M.CONCRETE)
 q.flat(4.558,.145,-21.85,8.711,10.598,0xaf9e87,M.GRAVEL)
 q.flat(.792,.147,2.122,1.236,4.731,0xbdab8f,M.CONCRETE)
 q.flat(-3.293,.126,2.43,6.182,4.128,0x7e8545,M.GRASS)
 q.flat(3.493,.125,2.46,3.536,3.83,0x778149,M.GRASS)
 for(let [x,w]of [[-3.372,6.042],[3.565,3.595]]){
  gate.box(x-.769,.348,.129,w,.269,.166,birch,M.STONE)
  pickets(gate.sub(x-.769,.142),l,w,.699,alpine,1.84)
 }
 hedges(q.sub(-3.209,2.006),l,5.754,0x526031,R,0)
 hedges(q.sub(3.617,1.144),l,3.208,0x456331,R,0xd8ab74)
 border(q.sub(8.8,-11.785,-h),l,30.593,.526,1.806,0x4e612d,0,8413,true)
 if(l){
  clippedFir(q,-5.161,.891,3.123,l,8436)
  gardenTree(q,-4.628,2.494,3.472,1.287,0xbb6830,8395,l)
  pots(q,1.98,.852,R,l,.684,brick)
  for(let i=0;i<3;i++)cart(q.sub(2.076+i*.836,-16.445,pi+.046),l,[0x254c65,0x546749,0x5c5852][i])
 }
}

// Rear roofs at the Homer and Cowper property line. The city joins two
// separate sets of doors into a single narrow outline at 55817.
function lucyGarage(b,r,l,nav){
 if(nav)return
 const home=new Frame(b,462.626,456.515,pi+.022)
 skin(home,.021,-2.844,5.769,5.753,.061,2.682,0xd2b58c,M.STUCCO)
 profile(home,[[-2.967,2.603],[0,3.406],[2.964,2.603]],5.82,lead,0xd3b78f,bark,l,M.STUCCO,M.ROOF,.114)
 panels(home,l,4.676,0xbcae91,7,true)
 const cow=new Frame(b,471.032,459.639,-h+.025)
 skin(cow,.004,-2.697,5.786,5.469,.089,2.517,0xd8c8aa,M.STUCCO)
 profile(cow,[[-3.03,2.505],[0,3.33],[3.024,2.505]],5.539,0x66594e,0xd3c3a4,cream,l,M.STUCCO,M.ROOF,.119)
 for(let s of pair)panels(cow.sub(s*1.359,0),l,2.323,0xe1d6c4)
 cow.flat(0,.144,2.47,5.125,5.21,0xaba38c,M.CONCRETE)
 if(l)for(let s of pair)downspout(cow,s*2.827,.053,2.477,birch,l)
}
function cottage819(b,r,l,nav){
 const q=new Frame(b,462.855,467.337,h+.014)
 if(nav)return
 skin(q,0,-3.295,4.959,6.628,.087,2.671,0x91a4ad,M.CLAP)
 profile(q,[[-2.695,2.648],[0,3.284],[2.702,2.648]],6.671,0x766d60,0x8c9ba5,linen,l,M.CLAP,M.ROOF,.222)
 boxDoor(q.sub(-1.145,.029,0,.324),l,alpine,true,'819')
 sash(q,1.093,1.496,.029,1.434,1.29,2,linen,l,1)
 q.box(-1.127,.196,.619,1.281,.267,1.206,ash,M.CONCRETE)
 q.flat(.003,.147,3.714,4.983,7.195,0xc7aa84,M.BRICKWALK)
 if(l){
  sconce(q,-1.997,1.956,.039,l)
  const side=q.sub(-2.481,-3.412,h)
  for(let x of [-1.453,1.44])sash(side,x,1.494,.024,1.107,1.193,1,linen,l)
  pots(q,-.219,.666,rng(819),l,.52,brick)
 }
}
function gardenRoom(b,r,l,nav){
 if(nav)return
 const p=new Frame(b,474.849,497.408,-h+.023)
 skin(p,0,-2.874,7.421,5.777,.113,2.359,0x5f4d3e,M.CLAP)
 p.box(0,2.422,-2.888,7.787,.177,6.07,0x424039,M.METAL)
 p.box(0,2.522,-2.898,7.752,.047,6.008,0x858179,M.ROOF)
 slider(p,l,-1.286,1.264,.021,3.681,2.078,3,iron,.104,lens)
 slider(p,l,2.116,1.684,.018,2.281,.676,2,iron,.226)
 p.box(-.221,.149,.625,7.151,.154,1.275,bark,M.PLANK)
 if(l)for(let s of pair){
  const side=p.sub(s*3.743,-2.89,-s*h)
  slider(side,l,-.051,1.625,.016,2.287,.902,2,iron,.197,lens)
 }
}
export const southKipling={50576:triplex,55870:doubleWing,55817:lucyGarage,64558:cottage819,55846:gardenRoom}
