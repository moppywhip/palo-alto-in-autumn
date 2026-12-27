// Addison duplex. The pitched roof carries all the way across the
// narrow front unit. A second, much longer ridge runs down the back.
import {Frame} from './mesh.js'
import {M,rng,tint,pi} from './palette.js'
import {sign} from './atlas.js'
import {profile,sash,spindles} from './carpentry.js'
import {course,downspout,transomDoor,sconce} from './woodwork.js'
import {highSash} from './eastHomeEmma.js'
import {skin,pair,cart,border,landing,pave,curbGate,molding} from './eastHomeParts.js'
import {gardenTree,tuft,pots} from './garden.js'
import {parkKip} from './eastHomeKipling.js'
import {chair,canopy} from './props.js'

const h=pi/2,roof=0x575857,soffit=0xe6dbcb,eave=0xece6d6,wall=0xc4cdc9,slate=0x57645e
const trim=0xf6f1e9,soot=0x4d4a46,door=0x455f6a,glass=0x6b7875,iron=0x484746,blue=0x597a82
const grass=0x7d8a43,hazel=0x7f583e,cedar=0x976f4f,mahog=0x994133,alder=0x7d604b
const concrete=0xb7aa97,moss=0x748549,fir=0x54652f,fern=0x85862a,purple=0xaa6d92
const scarlet=0xb3373a,straw=0xc89330,lemon=0xb2ad39,willow=0x627435
export const cars521=[[564.17,685.914,-h+.014,6,0x768291,.145]]
function wallLights(f,l,w,t){
 f.box(0,.341,0,w,.411,.108,tint(concrete,.807),M.STUCCO)
 for(let s of pair){
  f.box(s*(w*.5-.065),t*.5+.127,.051,.146,t-.388,.114,trim,M.PLANK)
  f.box(s*(w*.5-.569),.348,.11,.463,.136,.026,soot,M.METAL)
  if(l)for(let i=0;i<4;i++)f.box(s*(w*.5-.569),.29+i*.032,.129,.45,.016,.027,slate,M.METAL)
 }
 if(l){
  course(f,0,.013,w-.163,.562,t-.146,wall,l,.129,.013)
  f.box(0,.502,.037,w,.111,.154,eave,M.PLANK)
 }
}
function end521(f,l,doorSide=false){
 wallLights(f,l,13.954,2.876)
 for(let x of [-5.2,-2.864,.196,3.432,5.666]){
  if(!doorSide&&x<-2.22)continue
  let n=x===.196?3:1,w=n===1?1.337:2.613
  sash(f,x,1.681,.074,w,1.394,n,eave,l,3,glass)
  if(l)molding(f,l,x,2.424,.073,w+.222,trim)
 }
 f.box(1.112,3.625,.104,1.311,.563,.124,eave,M.PLANK)
 f.box(1.118,3.629,.173,1.137,.397,.081,slate,M.PLANK)
 if(l)for(let j=0;j<5;j++)f.box(1.113,3.47+j*.083,.226,1.171,.042,.064,trim,M.PLANK)
}
function front521(q,l){
 skin(q,.011,-7.034,10.101,14.041,.093,2.947,wall)
 // The ridge and slope lengths come from the 3DEP eave at the drive.
 const side=q.sub(5.111,-7.065,-h)
 profile(side,[[-7.32,2.866],[-1.166,4.985],[2.993,3.401],[7.524,2.85]],10.192,roof,wall,trim,l,M.CLAP,M.ROOF,.341)
 for(let s of pair){
  const f=q.sub(5.112*s,-7.065,-s*h)
  end521(f,l,s>0)
  downspout(q,4.809*s,.068,2.816,soot,l,.236)
  f.box(0,2.821,.087,14.22,.106,.219,eave,M.PLANK)
 }
 let p=q.sub(0,.006)
 wallLights(p,l,10.198,2.889)
 p.box(0,2.789,.164,10.663,.137,.391,soffit,M.PLANK)
 highSash(p,l,-2.669,1.694,3.428,1.544,3,trim,0x7e8986,.05,.182)
 highSash(p,l,.202,1.678,1.396,1.511,1,trim,glass,.083,.303)
 highSash(p,l,3.951,1.678,1.194,1.518,1,trim,glass,.093,.141)
 transomDoor(p.sub(2.137,.04),.034,.494,door,eave,l,3)
 p.box(2.128,.284,.634,2.069,.407,1.436,concrete,M.CONCRETE)
 p.box(2.132,.479,.67,2.124,.073,1.48,tint(concrete,1.062),M.CONCRETE)
 landing(p.sub(2.127,1.369),l,1.672,.825,.512,3,concrete)
 p.beam([2.127,2.883,-.038],[2.127,2.656,1.439],.106,2.261,roof,M.ROOF)
 p.box(2.126,2.633,1.452,2.371,.123,.106,eave,M.PLANK)
 for(let k of pair){
  let u=2.124+k*.929
  p.box(u,1.564,1.152,.109,2.112,.106,eave,M.PLANK)
  p.box(u,.644,1.152,.182,.298,.172,trim,M.PLANK)
  p.beam([u,2.152,1.178],[u-k*.352,2.593,1.178],.083,.123,white,M.PLANK)
  p.beam([u,2.086,1.171],[u,2.617,.631],.079,.131,trim,M.PLANK)
 }
 if(l){
  for(let i=0;i<19;i++)p.box(-4.825+i*.536,2.733,.197,.061,.088,.323,eave,M.PLANK)
  p.box(2.123,.527,.52,.994,.026,.478,0x776342,M.FABRIC)
  p.box(2.126,2.619,1.521,.651,.181,.043,blue,M.PLANK)
  sign(p,2.128,2.625,1.552,.406,.132,'521',white,'Sans',625,4)
  for(let x of [1.401,2.839])sconce(p,x,1.994,.128,l)
  p.box(-2.675,.796,.184,3.578,.284,.343,blue,M.PLANK)
  for(let k of pair)p.box(-2.666+k*1.484,.607,.178,.099,.248,.188,soot,M.METAL)
  const R=rng(521)
  for(let i=0;i<17;i++){
   let u=R.b(-4.335,-.954)
   tuft(p,u,.93,R.b(.129,.236),R.b(.16,.37),R.b(.146,.413),R.pick([moss,fir,fern]),R)
   p.ball(u,1.149,.258,.052,i%3?purple:white,M.FLOWER,.061,.048,5)
  }
  for(let k of pair)pots(p,2.124+k*.707,.914,R,l,.69,scarlet,.524)
 }
}
const white=0xf5f1ea
function back519(q,l){
 skin(q,-3.265,-17.673,6.857,6.392,.109,2.803,wall)
 profile(q.sub(-3.296,-20.916,pi),[[-4.221,2.579],[-.042,4.164],[3.814,2.634]],13.338,roof,wall,trim,l,M.CLAP,M.ROOF,.418)
 skin(q,-2.264,-22.023,3.481,2.324,.107,2.52,wall)
 q.beam([-2.253,2.885,-20.911],[-2.253,2.423,-23.435],.113,3.951,roof,M.ROOF)
 q.box(-2.249,2.391,-23.381,3.966,.124,.119,trim,M.PLANK)
 skin(q,-6.585,-11.859,2.99,4.888,.117,2.826,wall)
 profile(q.sub(-8.092,-11.821,h),[[-2.711,2.629],[-.319,3.511],[2.656,2.571]],5.402,roof,wall,trim,l,M.CLAP,M.ROOF,.241)
 let end=q.sub(-6.58,-9.389)
 highSash(end,l,0,1.565,2.091,1.386,2,trim,glass,.174,.281)
 highSash(q.sub(-8.131,-11.832,h),l,0,1.646,2.877,1.271,3,trim,glass,.117,.126)
 let back=q.sub(-2.269,-23.186,pi)
 clampedDoor(back,l,.349)
 let garden=q.sub(.211,-17.887,-h)
 transomDoor(garden.sub(-.745,.036),.05,.404,blue,trim,l,3)
 highSash(garden,l,1.638,1.397,1.827,1.405,2,eave,glass,.088,.313)
 let front=q.sub(2.933,-14.151,pi)
 transomDoor(front.sub(-1.198,.014),.054,.35,wall,trim,l,3)
 highSash(front,l,.65,1.487,1.938,1.418,2,trim,glass,.054,.817)
 if(l){
  sconce(garden,-1.554,1.945,.097,l)
  sign(garden,.094,1.662,.117,.311,.149,'519',door,'Sans',657,3)
  for(let x of [-6.074,.248])downspout(q.sub(x,-20.914,pi),0,.064,2.637,eave,l,.319)
 }
 // Behind the two units are a low deck and a private second garden.
 let deck=q.sub(2.901,-15.912,0,.339)
 q.box(2.895,.212,-15.966,4.116,.222,3.768,alder,M.PLANK)
 q.box(2.898,.344,-15.937,4.158,.063,3.835,cedar,M.PLANK)
 spindles(deck.sub(2.034,-.041,-h),0,0,.024,3.561,.739,cedar,l,false)
 if(l){
  for(let j=0;j<22;j++)deck.box(-1.945+j*.18,.039,-.017,.018,.018,3.746,alder,M.PLANK)
  let R=rng(51924)
  chair(deck.sub(-.968,-.537,.71,.045),l,hazel)
  chair(deck.sub(1.216,-.279,-1.063,.045),l,hazel)
  pots(deck,1.695,1.468,R,l,.913,scarlet,.047)
  pots(deck,-1.779,1.362,R,l,.74,straw,.048)
  canopy(q.sub(2.379,-18.328,0,.143),1.427,2.328,0xd3c2a2,l,false)
 }
}
function clampedDoor(q,l,t){
 transomDoor(q,.038,t,blue,trim,l,2)
 landing(q.sub(0,.208),l,1.587,.704,t,2,concrete)
}
function addisonYards(q,l){
 q.flat(-.601,.117,2.737,16.21,5.245,grass,M.GRASS)
 q.flat(-6.804,.119,-5.132,3.01,10.438,tint(grass,.984),M.GRASS)
 q.flat(4.419,.123,-19.588,8.377,11.076,tint(grass,.94),M.GRASS)
 pave(q.sub(2.123,2.148),1.311,3.96,.145,concrete,M.AGGREGATE,3)
 pave(q.sub(5.974,-8.555),1.007,9.17,.14,concrete,M.CONCRETE,6)
 pave(q.sub(7.023,-11.282),3.119,17.364,.146,concrete,M.CONCRETE,6)
 // The detached low cabinet in the survey is just beyond the parking.
 let f=q.sub(7.279,-9.984)
 skin(f,0,-1.43,2.527,2.869,.139,1.95,0xd8d3b9,M.CLAP)
 profile(f,[[-1.378,1.904],[0,2.186],[1.386,1.918]],2.866,roof,eave,trim,l,M.CLAP,M.ROOF,.109)
 for(let s of pair){
  let u=.407*s
  f.box(u,.997,.08,.789,1.702,.116,slate,M.PLANK)
  f.box(u,.997,.149,.674,1.598,.052,0xa4a68c,M.PLANK)
  f.box(u-s*.271,1.074,.206,.061,.149,.051,iron,M.METAL)
 }
 curbGate(q.sub(8.913,-19.317,-h),l,11.657,1.697,alder)
 curbGate(q.sub(.01,-24.724,pi),l,17.772,1.578,hazel)
 curbGate(q.sub(-8.567,-15.454,h),l,18.515,1.621,hazel)
 border(q.sub(-2.947,.687),l,4.761,.814,.658,fir,0,5217,true)
 border(q.sub(.367,.689),l,1.263,.813,.934,willow,purple,5218)
 border(q.sub(4.207,.78),l,1.655,1.09,1.122,fir,straw,5219)
 border(q.sub(-6.221,-3.986,h),l,5.491,1.472,1.633,leaf,scarlet,5215)
 border(q.sub(-5.732,2.765,.926),l,2.611,.934,.899,moss,0,5216)
 border(q.sub(7.78,-20.219,h),l,3.461,1.289,1.449,willow,0,5198)
 if(l){
  let R=rng(52112)
  for(let j=0;j<19;j++)tuft(q,R.b(-5.941,.671),.148,R.b(1.166,1.506),R.b(.279,.514),R.b(.196,.575),R.pick([fir,lemon,willow]),R)
  gardenTree(q,-4.615,3.713,3.679,1.714,0x894019,52171,l)
  for(let i=0;i<3;i++)cart(q.sub(-6.12,-7.097-i*.766,h),l,[0x404735,0x3c4448,0x35505c][i])
  for(let s of pair){
   let p=q.sub(4.526+s*.197,3.299)
   p.box(0,.692,0,.129,1.104,.122,tint(cedar,.818),M.PLANK)
   p.box(0,1.213,.063,.322,.31,.417,iron,M.METAL)
   sign(p,0,1.217,.281,.235,.105,s<0?'521':'519',trim,'Sans',584,2)
  }
 }
}
const leaf=0x5c7130
function duplex521(b,r,l,nav){
 const q=new Frame(b,557.229,689.352,.001)
 if(nav){
  parkKip(nav,cars521[0])
  nav.rect(q,2.133,1.043,2.131,2.189,.056)
  nav.rect(q,7.279,-11.403,2.574,2.921,.041)
  nav.rect(q,2.907,-15.925,4.151,3.886,.034)
  nav.rect(q,8.913,-19.317,.154,11.674,.041)
  nav.rect(q,.01,-24.724,17.827,.118,.048)
  nav.rect(q,-8.567,-15.454,.135,18.515,.039)
  nav.post(q,-4.615,3.713,.149)
  nav.rect(q,4.526,3.299,.788,.417,.035)
  return
 }
 front521(q,l)
 back519(q,l)
 addisonYards(q,l)
}
export const addison521={50758:duplex521}

