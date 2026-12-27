// The deep 1904 roof beside the west-facing cedar bungalow. The small
// porch faces Cowper, two different shed dormers face the neighboring
// yards and a much flatter modern addition stands beside the drive.
import {Frame} from './mesh.js'
import {M,tint,rng,pi} from './palette.js'
import {sign} from './atlas.js'
import {pair,skin,border,landing,pave,cart,curbGate,molding} from './eastHomeParts.js'
import {downspout,sconce,transomDoor,course,hipped} from './woodwork.js'
import {sash,spindles,profile,lathe} from './carpentry.js'
import {highSash,overheadPanels} from './eastHomeEmma.js'
import {gardenTree,pots,tuft} from './garden.js'
import {parkKip} from './eastHomeKipling.js'
import {slider,boxDoor} from './eastHomeModern.js'
import {chair} from './props.js'

const h=pi/2,clap=0xa1ac94,sage=0x88957a,eave=0xf0ead6,white=0xf3eddf,putty=0xe1d7bd,ash=0xd9cdb3
const reed=0x756449,roof=0x544f4a,forest=0x354e3e,oak=0x8c5934,chestnut=0x773e2b,brick=0xa05a42
const mortar=0xa59885,slate=0x625f5b,iron=0x423f3b,steel=0x393733,accent=0x945632,plank=0x785541
const lawn=0x758142,boxwood=0x465f30,willow=0x566c39,clay=0xa3624a,dust=0xad9980,moss=0x617239
const red=0xb75e50,honey=0xe7d282,rose=0xb44665,alder=0x836642,henna=0xa68362,pool=0x656c62
const rust=0xae6d4f,fir=0x415937,flax=0xcdc2a1,gravel=0xab9f89,lemon=0xb0974b,oakleaf=0xa95318
export const porch935Cars=[
 [538.117,646.162,pi+.022,1,0x613831,.143],
 [548.268,646.258,.031,0,0xe9e4d9,.143],
 [524.791,622.412,pi-.013,0,0x35383b,.145],
 [524.612,625.401,.011,4,0xbebdb6,.145]
]
function dormer(q,l,w,H,reach,c=clap){
 const t=8.612
 skin(q,0,-.54,w,1.093,3.435,H,c,M.SHAKE)
 q.beam([0,H,.247],[0,t,-reach],.141,w+.349,roof,M.ROOF)
 q.box(0,H-.117,.224,w+.378,.168,.143,eave,M.PLANK)
 q.box(0,H-.227,.119,w+.208,.118,.288,white,M.PLANK)
 for(let s of pair){
  let p=q.sub((w*.5+.011)*s,0,-s*h)
  p.b.quad(p.p(0,3.418,.004),p.p(0,H,.004),p.p(s*reach,t,.004),p.p(s*reach,t-.17,.004),c,M.SHAKE)
  p.beam([-.244*s,H-.069,.12],[s*reach,t-.047,.12],.117,.127,eave,M.PLANK)
  q.box(s*(.5*w-.044),H-1.104,.064,.116,1.967,.126,eave,M.PLANK)
 }
 sash(q,0,H-1.18,.083,w-.543,1.359,w>4?4:2,eave,l,3,pool)
 if(l)molding(q,l,0,H-.427,.072,w-.229,white)
}
function ridge935(q,l){
 const g=q.sub(.049,.031)
 skin(q,0,-6.203,8.559,12.399,.087,3.709,clap,M.CLAP)
 skin(q,-2.054,-13.633,4.322,2.941,.089,3.873,clap,M.CLAP)
 profile(g,[[-4.583,3.647],[-.184,8.557],[4.516,3.611]],12.472,roof,sage,eave,l,M.SHAKE,M.ROOF,.362)
 dormer(q.sub(4.191,-6.451,-h),l,4.358,6.193,4.352,sage)
 dormer(q.sub(-4.146,-7.629,h),l,2.516,6.249,3.997,sage)
 // Short pent roof over the service door and the lower rear extension.
 q.beam([-2.015,4.027,-12.037],[-2.015,3.671,-15.377],.128,4.921,roof,M.ROOF)
 q.box(-2.031,3.616,-15.355,4.958,.117,.149,white,M.PLANK)
 const u=q.sub(-2.103,-15.14,pi)
 highSash(u,l,1.047,1.948,1.537,1.472,2,eave)
 transomDoor(u.sub(-.83,.012),.023,.564,forest,white,l,2)
 landing(u.sub(-.818,.174),l,1.257,1.109,.573,3,mortar)
 const back=q.sub(.05,-12.467,pi)
 for(let x of [-3.276,-1.307])highSash(back,l,x,2.104,1.274,1.596,1,eave)
 highSash(back,l,0,5.663,2.768,1.692,3,eave)
 for(let s of pair){
  const f=q.sub(4.301*s,-6.193,-s*h)
  for(let x of [-4.752,-2.638,.21,2.701,4.941])sash(f,x,2.143,.061,1.229,1.633,x===.21?2:1,eave,l,1,pool)
  f.box(0,.187,.023,12.503,.236,.132,mortar,M.STUCCO)
  if(l)for(let x of [-5.953,6.017])downspout(f,x,.074,3.604,cream,l,.229)
 }
 // Lower roof turns below the long paired dormer. It has a much
 // shallower pitch than the high side above.
 const p=q.sub(4.236,-3.02,-h)
 p.beam([0,3.849,-.482],[0,3.257,1.067],.111,6.138,roof,M.ROOF)
 p.box(0,3.221,1.048,6.169,.109,.113,white,M.PLANK)
 for(let x of [-2.816,2.815])p.box(x,1.628,.921,.109,3.113,.111,white,M.PLANK)
}
const cream=0xf8ecdb
function porch935(q,l){
 q.box(-.019,3.67,.109,8.917,.178,.247,putty,M.PLANK)
 q.box(-.013,3.78,.151,9.033,.063,.327,white,M.PLANK)
 q.box(.093,.228,.045,8.759,.297,.177,mortar,M.STONE)
 for(let x of [-4.167,4.155])q.box(x,1.917,.041,.159,3.116,.154,ivory,M.PLANK)
 // Tall lights under the porch roof and a separate sash bank to the right.
 highSash(q,l,1.479,2.063,2.652,1.883,3,white,0x8b8b7e,.173,.227)
 highSash(q,l,3.439,2.064,.807,1.893,1,white,0x858982,.031,.627)
 highSash(q,l,-3.51,2.116,.737,1.581,1,ivory)
 highSash(q,l,-1.202,2.066,.731,1.466,1,ivory)
 highSash(q,l,-.184,5.548,2.599,1.876,3,white,0x758077,.117,-.137)
 q.box(-.175,5.422,.064,2.999,2.164,.037,putty,M.PLANK)
 molding(q,l,-.185,6.583,.109,2.989,white)
 q.box(-.181,4.465,.135,3.064,.121,.294,white,M.PLANK)
 q.box(-.169,7.282,.075,.824,.314,.101,white,M.PLANK)
 for(let j=0;j<4;j++)q.box(-.169,7.193+.059*j,.168,.706,.034,.061,forest,M.PLANK)
 if(l){
  for(let s of pair){
   q.box(-.186+s*1.378,5.528,.134,.127,2.184,.091,ivory,M.PLANK)
   q.beam([-.146+s*2.718,5.139,.136],[-.197+s*3.187,5.139,.136],.127,.432,eave,M.PLANK)
   for(let j=0;j<3;j++)q.box(-.155+s*(.838+.728*j),7.311-.779*j,.171,.164,.138,.428,white,M.PLANK)
  }
  course(q,0,.033,8.157,.351,3.471,clap,l,.134,.013)
  molding(q,l,1.473,3.137,.067,2.891,white)
  q.box(.117,.802,.072,7.995,.085,.133,putty,M.PLANK)
 }
 const f=q.sub(-2.366,.032)
 transomDoor(f,.058,.668,chestnut,eave,l,3)
 f.box(-.019,.373,.931,3.178,.552,1.996,forest,M.CLAP)
 f.box(-.023,.647,1.005,3.293,.089,2.113,slate,M.PLANK)
 profile(f.sub(0,2.121),[[-1.868,2.988],[0,3.812],[1.898,2.988]],2.161,roof,sage,white,l,M.SHAKE,M.ROOF,.266)
 f.box(0,2.935,2.109,3.725,.166,.218,white,M.PLANK)
 f.box(0,2.937,1.181,3.562,.079,2.246,cream,M.PLANK)
 const posts=[-1.493,1.466]
 for(let x of posts){
  lathe(f,x,1.842,.681,2.207,.126,eave,l)
  f.box(x,1.53,1.877,.136,.051,.141,forest,M.PLANK)
  if(l){
   spindles(f.sub(x,.967,-Math.sign(x)*h),0,0,.697,1.603,.826,eave,l,false)
   f.beam([x,2.484,1.893],[x-Math.sign(x)*.437,2.848,1.893],.132,.15,white,M.PLANK)
  }
 }
 landing(f.sub(-.014,2.014),l,2.193,1.266,.686,4,mortar,forest)
 if(l){
  sign(f,0,3.083,2.247,.431,.172,'935',forest,'Fraunces',654,2)
  f.ring(0,3.399,2.184,.389,.125,.042,eave,M.PLANK)
  f.box(0,3.392,2.174,.786,.031,.077,eave,M.PLANK)
  sconce(f,-.673,2.136,.066,l)
  pots(f,-1.191,1.354,rng(93599),l,.744,rose,.696)
 }
}
const ivory=0xefe8d7
function victorian935(b,r,l,nav){
 const q=new Frame(b,529.601,638.632,h+.016)
 if(nav){
  for(let car of porch935Cars.slice(0,2))parkKip(nav,car)
  nav.rect(q,-2.372,1.659,3.362,3.399,.067)
  const p=q.p(1.024,0,6.283)
  nav.disc(p[0],p[2],.135)
  nav.rect(q,4.712,-2.997,.847,5.791,.033)
  return
 }
 ridge935(q,l)
 porch935(q,l)
 pave(q.sub(-2.348,3.161),1.728,5.796,.144,brick,M.BRICK,4)
 pave(q.sub(7.612,-24.238,-.013),3.066,33.172,.143,dust,M.CONCRETE,9)
 q.flat(.17,.118,4.509,11.432,8.799,lawn,M.GRASS)
 border(q.sub(1.969,1.041),l,4.977,1.293,.733,boxwood,0,93511,true)
 border(q.sub(-4.504,1.931),l,1.247,2.281,1.086,willow,red,93513)
 border(q.sub(.523,5.936),l,2.529,1.154,.718,boxwood,0,93515)
 q.flat(5.099,.124,-8.845,1.472,17.837,gravel,M.GRAVEL)
 if(l){
  const R=rng(935)
  gardenTree(q,1.024,6.283,3.283,1.436,oakleaf,93519,l)
  gardenTree(q,-4.487,2.891,2.797,1.191,0x878434,93516,l)
  for(let j=0;j<27;j++)tuft(q,R.b(-.928,4.826),.136,R.b(1.016,1.948),.35,R.b(.216,.589),R.pick([lemon,willow,fir]),R)
  pots(q,-.761,3.138,R,l,.837,honey)
  pots(q,-3.852,3.07,R,l,.873,rose)
  for(let i=0;i<2;i++)cart(q.sub(4.976,-7.766-.721*i,-h),l,i?0x4d5358:0x3d5244)
 }
}
function rear935(b,r,l,nav){
 const q=new Frame(b,550.815,639.225,h+.016)
 if(nav){
  nav.rect(q,-.073,1.454,5.427,1.955,.072)
  return
 }
 skin(q,0,-5.388,7.611,10.793,.105,5.439,ash,M.STUCCO)
 q.box(0,5.506,-5.384,7.998,.162,11.286,slate,M.ROOF)
 q.box(0,5.426,-5.429,8.063,.129,11.376,eave,M.PLANK)
 q.box(0,2.616,-5.369,7.709,.192,10.944,forest,M.PLANK)
 q.beam([0,3.038,-.14],[0,2.428,1.751],.148,4.274,slate,M.ROOF)
 q.box(0,2.398,1.716,4.354,.129,.182,ivory,M.PLANK)
 for(let x of [-1.837,1.807])q.box(x,1.272,1.454,.126,2.261,.128,forest,M.PLANK)
 for(let u of [-2.137,.221,2.498])slider(q,l,u,4.128,.012,1.636,1.233,2,white,u<0?.68:.381)
 for(let x of [-2.783,2.696])slider(q,l,x,1.363,.064,1.536,1.139,2,white,.911)
 boxDoor(q.sub(.783,.042),l,forest,true,'933')
 boxDoor(q.sub(-.748,.037),l,burgundy,true,'931')
 const side=q.sub(3.83,-5.367,-h)
 for(let x of [-3.687,-.691,2.813])slider(side,l,x,4.263,.028,2.133,1.027,2,white,.418)
 overheadPanels(side.sub(-1.763,.044),l,5.103,2.187,ivory,true,6)
 slider(side,l,2.941,1.451,.048,2.216,1.161,3,white,.357)
 q.flat(5.954,.138,-5.181,4.465,11.669,dust,M.CONCRETE)
 q.flat(1.418,.14,1.885,9.558,4.417,gravel,M.CONCRETE)
 if(l){
  const R=rng(93586)
  pots(q,2.373,1.241,R,l,.813,red)
  sconce(q,0,1.931,.152,l)
  for(let s of pair)downspout(q,3.641*s,.098,5.436,white,l,.264)
 }
}
const burgundy=0x813d34


function garage923(f,l){
 // Two pairs of narrow folding panels, one behind each parking pad.
 for(let s of pair){
  const p=f.sub(1.364*s,0)
  p.box(0,1.173,.055,2.629,2.189,.133,eave,M.PLANK)
  p.box(0,1.186,.141,2.445,2.062,.079,0xa6a688,M.PLANK)
  if(l){
   for(let j=0;j<7;j++){
    let x=(j-3)*.338
    p.box(x,1.637,.193,.297,.346,.021,putty,M.PLANK)
    p.front(x,1.641,.21,.266,.286,0x565c56,M.GLASS)
    p.box(x,.793,.18,.028,1.283,.029,tint(sage,.848),M.PLANK)
   }
   for(let y of [.503,1.003,1.428,1.846])p.box(0,y,.196,2.427,.037,.038,putty,M.PLANK)
   p.box(.021,1.156,.211,.129,.056,.019,iron,M.METAL)
  }
 }
 f.box(0,2.317,.135,5.797,.128,.238,white,M.PLANK)
}
function duplex923(b,r,l,nav){
 const q=new Frame(b,527.737,626.409,h+.009)
 if(nav){
  for(let p of porch935Cars.slice(2))parkKip(nav,p)
  nav.rect(q,4.483,3.11,2.261,.19,.051)
  nav.rect(q,5.648,1.339,.173,3.582,.039)
  return
 }
 skin(q,.063,-16.243,7.927,32.444,.097,2.521,flax,M.STUCCO)
 q.box(.018,2.411,-16.317,8.491,.126,33.648,ivory,M.PLANK)
 hipped(q.sub(.004,-16.126),8.71,33.695,2.471,3.276,slate,putty,l,.129)
 // The little raised vent breaks the otherwise level long ridge.
 q.box(.247,3.549,-15.36,.573,.643,.494,0xb89273,M.BRICK)
 q.box(.248,3.898,-15.361,.721,.11,.636,putty,M.STONE)
 q.box(.248,4.012,-15.364,.369,.129,.39,steel,M.METAL)
 garage923(q.sub(-1.297,.014),l)
 boxDoor(q.sub(2.553,.073,0,.122),l,0x5c7668,true,'923')
 q.box(2.551,2.327,.473,2.744,.113,1.173,eave,M.PLANK)
 q.box(2.551,2.392,.474,2.799,.059,1.206,slate,M.ROOF)
 q.box(3.782,1.183,.964,.102,2.203,.107,alder,M.PLANK)
 q.box(2.547,.147,.796,2.605,.192,1.537,0xc6b89e,M.CONCRETE)
 for(let s of pair){
  let p=q.sub(s<0?-3.942:4.054,-16.223,-s*h)
  for(let x of [-13.628,-10.864,-8.501,-5.798,-3.626,.833,3.681,7.373,10.705,13.554]){
   if(s>0&&x>-.1&&x<2)continue
   const w=x>0?1.914:1.773
   slider(p,l,x,1.465,.041,w,1.151,2,white,Math.sin(x*6.135)>.418?-.64:.319)
   p.box(x,.853,.025,w+.116,.087,.199,putty,M.PLANK)
  }
  for(let x of [-15.961,15.96])downspout(p,x,.016,2.558,ivory,l,.317)
 }
 let d=q.sub(4.066,-16.889,-h)
 boxDoor(d,l,0x607569,false,'925')
 d.box(0,2.312,.523,2.966,.117,1.198,white,M.PLANK)
 d.box(0,2.374,.513,3.067,.077,1.219,slate,M.ROOF)
 let end=q.sub(.133,-32.487,pi)
 for(let s of pair)slider(end,l,s*2.046,1.345,.036,2.558,1.396,3,eave,s<0?.419:-.537)
 const R=rng(923)
 // The two cars in the survey are beside one another at the street.
 // Each uses its own run of concrete beside a mature street hackberry.
 pave(q.sub(-2.603,.081),6.703,6.991,.145,0xb4ab9c,M.CONCRETE,4)
 pave(q.sub(2.313,.627),1.426,6.544,.15,straw,M.CONCRETE,4)
 pave(q.sub(4.791,-20.418),1.307,27.486,.145,straw,M.CONCRETE,15)
 pave(q.sub(3.528,3.414),3.106,1.438,.154,straw,M.CONCRETE,1)
 q.flat(2.744,.122,3.384,5.464,6.663,grass,M.GRASS)
 q.flat(5.182,.129,-19.441,1.936,4.387,0xb59874,M.CONCRETE)
 curbGate(q.sub(4.483,3.11),l,2.261,1.213,0x745340)
 curbGate(q.sub(5.661,1.356,-h),l,3.433,1.234,0x745340)
 border(q.sub(3.88,5.764),l,1.336,1.685,1.061,willow,rose,92374)
 border(q.sub(-6.643,3.117),l,.814,4.897,.747,boxwood,0,92388)
 border(q.sub(1.143,4.907),l,.631,3.223,.824,willow,0,92387)
 if(l){
  pots(q,3.431,.847,R,l,.814,rose,.25)
  sconce(d,.789,1.868,.138,l)
  chair(d.sub(1.769,.551,-.428,.155),l,plank)
  pots(d,-1.126,.672,R,l,.926,red)
  for(let s of pair)sconce(q,-1.325+2.724*s,2.079,.139,l)
  for(let i=0;i<3;i++)cart(q.sub(-4.386-i*.772,-.694,.066),l,[0x2f5051,0x544941,0x3e555a][i])
  q.pole(1.366,5.728,.134,.918,.049,plank,M.PLANK,.046,6)
  for(let s of pair){
   q.box(1.361+s*.147,1.142,5.729,.279,.247,.438,steel,M.METAL)
   sign(q,1.361+s*.147,1.147,5.958,.178,.096,s===-1?'923':'925',white,'Sans',614,2)
  }
 }
}
const straw=0xb4a18a,grass=0x7e833d
export const duetCowper={56023:duplex923,50754:victorian935,50753:rear935}

