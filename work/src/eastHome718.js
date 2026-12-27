// The pair of uneven turn-of-the-century cottage footprints behind the Webster
// redwoods. Both have substantial upper floors set deep into the lot.
import {Frame} from './mesh.js'
import {M,pi,rng} from './palette.js'
import {sash,profile,lathe,spindles,skirt} from './carpentry.js'
import {course,downspout,sconce,hipped,transomDoor} from './woodwork.js'
import {skin,pair,molding,border,pave,landing,chimney,sashCap,cart,dentils} from './eastHomeParts.js'
import {drive} from './eastHomeModern.js'
import {pickets} from './eastHomeLucy.js'
import {bush,tuft,pots,gardenTree} from './garden.js'
import {grille} from './eastMasonry.js'
import {sign} from './atlas.js'

const h=pi*.5,olive=0xb7b89c,sage=0x6f8064,cedar=0x886e57
const cream=0xf7ecd4,mist=0xa0b1ac,oxide=0x7c4430,stone=0xa7957b
const plaster=0xdfcca8,white=0xfff9ec,slate=0x575349,blue=0x46616b

export function install718(d){
 const plot=d.b.find(r=>r[0]===55889)
 if(plot){
  plot[4]=[667.61,334.16,668.87,334.15,668.77,329.752,667.419,329.717,667.412,326.613,661.42,326.55,661.53,329.91,656.79,329.82,656.81,328.39,655.42,328.36,655.44,327.12,649.95,327.03,650.14,333.58,651.15,333.6,651.12,335.45,667.58,335.44]
  if(plot[11]?.[2])plot[11][2][3]=null
 }
 const cottage=d.b.find(r=>r[0]===55888)
 if(cottage?.[11]?.[2])cottage[11][2][3]=[-9.136,17.18]
}
function porch718(f,l){
 const entry=f.sub(4.859,-1.387)
 skin(f,4.869,-4.451,3.082,6.146,.118,2.832,olive)
 entry.box(0,.327,.667,3.198,.504,1.34,stone,M.CLAP)
 entry.box(0,.601,.674,3.269,.112,1.431,cream,M.PLANK)
 transomDoor(entry.sub(-.297,.041),0,.677,oxide,cream,l,3)
 sconce(entry,.487,2.316,.085,l)
 sash(entry,1.048,1.896,.137,.461,1.451,1,cream,l,1,mist)
 for(let s of pair)lathe(entry,s*1.38,1.208,.671,2.129,.129,cream,l)
 spindles(entry,.906,1.243,.684,.872,.705,cream,l)
 entry.sub(1.384,.559,-h).box(0,.896,.009,1.173,.546,.154,olive,M.CLAP)
 entry.box(1.385,1.206,.545,.196,.076,1.278,cream,M.PLANK)
 const hood=entry.sub(0,1.284)
 hood.box(0,2.807,-3.297,3.496,.237,7.886,cream,M.PLANK)
 skirt(hood,0,3.597,2.931,.624,-6.928,.838,slate,cream,l)
 hood.box(0,2.736,.464,3.326,.162,.114,cream,M.PLANK)
 hood.box(-.391,2.741,.517,.58,.253,.087,sage,M.PLANK)
 if(l){
  sign(hood,-.391,2.744,.565,.449,.161,'718',white,'Fraunces',651,4)
  pots(entry,.837,.752,rng(718),l,.723,0xf7efd6,.665)
  entry.flat(-.258,.668,.582,.848,.526,0x8e6a4a,M.FABRIC)
 }
 landing(entry.sub(-.298,1.373),l,1.376,1.118,.663,3,stone)
}
function garden718(f,l){
 const r=rng(718)
 pave(f.sub(7.323,-18.674),1.283,22.942,.133,0x938578,M.GRAVEL,8)
 // Fork to the detached shed behind the cottage and the front stoop.
 pave(f.sub(4.574,1.059),1.318,3.911,.153,0xb59a83,M.BRICKWALK,7)
 pave(f.sub(4.105,3.824,-h),1.079,3.438,.151,0xaf9483,M.BRICKWALK,6)
 f.flat(6.154,.145,-15.701,4.083,5.866,0x9d9788,M.AGGREGATE)
 border(f.sub(.871,1.216),l,4.486,1.147,.73,0x577539,0xeecb81,718)
 border(f.sub(-1.449,-7.445,h),l,14.042,.561,1.214,0x556534,0,719,true)
 border(f.sub(5.906,1.799),l,.956,2.592,1.257,0x4d6737,0xe1bf7a,714)
 pickets(f.sub(-.583,4.489),l,2.135,.757,cream,2.27)
 pickets(f.sub(2.207,4.49),l,2.945,.723,cream,2.172)
 pickets(f.sub(-1.688,2.283,h),l,4.397,.761,cream,2.181)
 if(!l)return
 gardenTree(f,-.243,2.739,3.481,1.309,0x677b3e,718,l)
 for(let j=0;j<18;j++)tuft(f,.454+3.293*r(),.15,3.643+r()*.47,.327,.318+r()*.322,0x727b42,r)
 for(let i=0;i<4;i++)bush(f,2.692+.71*r(),.127,1.721+i*.534,.478,.722,0x64783c,r,l,i%2?0xa54035:0)
 cart(f.sub(6.128,3.212,-.217),l,0x234539,.913)
}
export function webster718(b,r,l,nav){
 const f=new Frame(b,668.801,333.086,-h-.0054)
 if(nav){
  nav.rect(f,4.849,-.649,3.088,1.42,.014)
  nav.rect(f,4.578,.562,1.288,1.108,.056)
  nav.rect(f,1.022,4.493,5.311,.092,.047)
  nav.rect(f,-1.67,2.283,.102,4.388,.039)
  nav.rect(f,6.128,3.212,.599,.607,.032)
  return
 }
 const g=new Frame(b)
 // Full-height ridge is behind the shallow, asymmetric front gable.
 const two=g.sub(663.527,332.555,-h-.003)
 skin(two,0,-3.967,5.533,7.979,.147,5.272,olive)
 profile(two,[[-3.217,5.114],[.014,7.284],[3.18,5.116]],7.973,slate,olive,cream,l,M.CLAP,M.ROOF,.371)
 for(let q of [two,two.sub(0,-7.993,pi)]){
  for(let x of [-1.353,1.316])sashCap(q,l,x,.072,4.271,5.369,1.162,1,cream,2,mist)
  grille(q,0,6.56,.074,.36,.466,cream,l)
  course(q,0,.029,5.394,3.991,5.156,olive,l,.143)
 }
 for(let s of pair){
  const q=two.sub(s*2.786,-4.143,-s*h)
  for(let x of [-2.537,.031,2.493])sash(q,x,4.231,.021,1.066,1.109,1,cream,l,2,mist)
  for(let x of [-2.817,-.826,2.012])sash(q,x,1.764,.048,.952,1.432,1,cream,l,1,mist)
  q.box(0,3.237,.038,7.877,.169,.117,cream,M.PLANK)
  q.box(0,4.981,.179,8.67,.193,.37,cream,M.PLANK)
  course(q,0,.021,7.804,.46,5.047,olive,l,.158)
 }
 skin(f,1.061,-2.683,4.429,5.408,.069,3.156,olive)
 skin(f,-1.738,-3.316,1.236,4.343,.143,3.118,olive)
 profile(f,[[-2.591,3.064],[-.016,4.143],[3.472,2.967]],5.36,slate,olive,cream,l,M.CLAP,M.ROOF,.32)
 f.box(-1.724,2.994,-.479,1.391,.187,1.486,cream,M.PLANK)
 f.box(1.092,.348,.052,4.483,.512,.117,sage,M.PLANK)
 for(let x of [-1.038,3.169])f.box(x,1.739,.073,.124,2.916,.134,cream,M.PLANK)
 for(let x of [-.517,2.672])sashCap(f,l,x,.037,.969,2.623,.656,1,cream,2,mist)
 sashCap(f,l,1.063,.043,.933,2.621,1.822,2,cream,2,mist)
 molding(f,l,1.071,.635,.061,4.515,cream)
 course(f,1.012,.022,4.251,.663,2.936,olive,l,.143)
 grille(f,.031,3.582,.096,.64,.311,cream,l)
 dentils(f,l,.406,3.016,.15,5.731,cream,.234)
 downspout(f,-1.124,.067,2.891,cream,l,.129)
 porch718(f,l)
 // Cross-ridge behind the north side and the small shaded rear return.
 const back=g.sub(652.79,327.359,pi)
 skin(back,0,-3.139,5.138,6.434,.111,2.91,olive)
 skin(back,-.51,-6.845,4.407,2.22,.097,2.924,olive)
 profile(back,[[-3.031,2.812],[-.319,4.178],[2.925,2.794]],8.188,slate,olive,cream,l)
 sashCap(back,l,-.623,.174,.784,2.308,1.353,2,cream,1)
 const q=g.sub(649.978,331.125,h)
 transomDoor(q.sub(-.016,0),0,.439,sage,cream,l)
 landing(q.sub(-.063,.081),l,1.223,.692,.446,2,stone)
 garden718(f,l)
}
export function shed718(b,r,l,nav){
 if(nav)return
 const f=new Frame(b,646.611,328.798,pi+.004)
 skin(f,0,-3.889,5.363,7.861,.131,2.421,sage)
 profile(f,[[-2.939,2.378],[.661,3.438],[3.005,2.531]],7.817,slate,cream,cream,l,M.CLAP,M.ROOF,.223)
 for(let [x,w] of [[-1.664,1.202],[.889,1.374]])sash(f,x,1.71,.093,w,.904,2,cream,l,-2)
 const q=f.sub(-2.689,-4.137,h)
 transomDoor(q.sub(-1.256,0),0,.164,cedar,cream,l)
 sash(q,1.089,1.496,.044,1.544,1.049,2,cream,l,-2)
}


function upright730(f,l){
 // The tallest ridge is behind the one-story front. A second gable is
 // cut into its Webster-left roof slope and a lower gable faces the street.
 const q=f.sub(.061,-8.587)
 skin(q,0,-2.459,8.587,5.179,.091,6.12,plaster)
 profile(q,[[-4.323,6.048],[-.356,8.335],[4.838,6.014]],5.124,slate,plaster,white,l,M.CLAP,M.ROOF,.382)
 for(let p of [q,q.sub(0,-5.103,pi)]){
  for(let x of [-2.312,1.795])sashCap(p,l,x,.186,4.809,6.027,1.239,2,white,2,0x92a6a9)
  p.box(-.358,7.353,.073,.406,.791,.156,white,M.PLANK)
  grille(p,-.358,7.374,.167,.262,.513,white,l)
 }
 const cut=q.sub(4.261,-2.486,-h)
 profile(cut,[[-2.796,5.997],[.024,7.558],[2.804,6.086]],4.218,slate,plaster,white,l,M.SHAKE,M.ROOF,.293)
 for(let y of [1.887,4.801])sash(cut,0,y,.068,1.786,1.647,2,white,l,3,mist)
 const south=q.sub(-4.341,-2.496,h)
 for(let s of pair){
  for(let y of [1.873,4.762])sash(south,1.119*s,y,.069,1.193,1.575,1,white,l,2)
  downspout(south,2.347*s,.075,5.992,white,l,.124)
 }
 south.box(0,3.324,.073,4.989,.226,.141,white,M.PLANK)
 course(south,0,.042,4.964,.47,5.967,plaster,l,.152)
 const back=q.sub(-.031,-5.112,pi)
 transomDoor(back.sub(.077,.096),.018,.58,blue,white,l)
 landing(back.sub(.077,.207),l,1.344,.806,.608,3,stone)
 for(let s of pair)sashCap(back,l,s*2.719,.084,1.031,2.658,1.381,2,white,2)
}
function stoop730(f,l){
 const p=f.sub(-1.127,-1.792)
 skin(p,0,-3.447,6.038,6.968,.107,3.311,plaster)
 p.box(0,.442,.944,6.252,.745,1.81,plaster,M.CLAP)
 p.box(0,.799,.927,6.353,.162,1.961,white,M.PLANK)
 p.box(0,2.856,.858,6.435,.188,2.253,white,M.PLANK)
 for(let x of [-2.928,-.691,1.442,2.913]){
  lathe(p,x,1.702,.877,1.952,.111,white,l,true)
  p.box(x,2.763,1.704,.313,.091,.322,white,M.PLANK)
  for(let s of pair){
   if(Math.abs(x)>.47&&x*s>1.672)continue
   p.beam([x,2.361,1.688],[x+.479*s,2.77,1.688],.064,.085,white,M.PLANK)
   if(l)p.b.tri(p.p(x+.042*s,2.649,1.694),p.p(x+.052*s,2.776,1.694),p.p(x+.315*s,2.778,1.694),blue,M.PLANK)
  }
 }
 spindles(p,-1.806,1.711,.874,2.036,.789,white,l,true)
 spindles(p,2.196,1.711,.873,1.283,.796,white,l,true)
 for(let s of pair)spindles(p.sub(2.953*s,.811,-h*s),0,0,.871,1.607,.791,white,l,false)
 transomDoor(p.sub(.524,.072),.056,.892,blue,white,l,3)
 sash(p,-1.707,1.943,.102,1.794,1.387,2,white,l,1)
 sash(p,2.232,1.957,.117,1.002,1.286,1,white,l,2)
 sconce(p,-.305,2.341,.146,l)
 if(l){
  pots(p,-.809,1.133,rng(730),l,.689,0xf3e6a5,.877)
  p.box(.342,2.797,2.029,.673,.294,.09,blue,M.PLANK)
  sign(p,.342,2.803,2.078,.478,.158,'730',white,'Fraunces',650,5)
 }
 landing(p.sub(.328,1.852),l,1.772,1.436,.863,4,stone,blue)
}
function bay730(f,l){
 const a=f.sub(3.151,-.138)
 skin(a,0,-3.197,2.739,6.38,.102,3.08,plaster)
 // A chamfered oriel is tucked against the little side gable.
 const front=a.sub(-.051,.02)
 for(let s of pair){
  front.box(s*1.304,1.911,.048,.129,2.213,.092,white,M.PLANK)
  sash(front,.541*s,1.847,.059,.877,1.583,1,white,l,2)
 }
 front.box(0,.76,.133,2.654,.121,.26,white,M.PLANK)
 front.box(0,.474,.035,2.677,.483,.102,plaster,M.CLAP)
 molding(front,l,0,2.756,.072,2.562,white)
 profile(front,[[-1.887,2.963],[-.148,3.953],[1.761,2.954]],6.518,slate,plaster,white,l,M.SHAKE,M.ROOF,.397)
 front.disk(-.14,3.321,.056,.199,.199,0x746d62,M.GLASS,16)
 front.ring(-.14,3.322,.078,.211,.211,.053,white,M.PLANK,17,0,pi*2)
 front.box(-.141,3.333,.088,.429,.027,.028,white,M.PLANK)
 front.box(-.143,3.326,.088,.027,.424,.029,white,M.PLANK)
 const side=a.sub(1.398,-3.124,-h)
 for(let s of pair)sash(side,1.322*s,1.856,.076,1.143,1.445,1,white,l,2)
 downspout(side,2.638,.06,2.944,white,l,.273)
 course(side,0,.013,5.886,.59,2.868,plaster,l,.157)
}
function garden730(f,l){
 const R=rng(730)
 // A single wide ribbon passes the narrow end of the side gable
 // before opening up again to meet the detached workshop.
 drive(f.sub(-9.197,-17.977),2.993,24.049,0x999286)
 f.flat(-6.951,.145,-15.924,6.728,3.287,0x948976,M.GRAVEL)
 pave(f.sub(-.799,1.534),1.583,3.174,.145,0xb7a491,M.CONCRETE)
 border(f.sub(-2.831,1.213),l,2.123,1.162,.598,0x557138,0xdd945c,730)
 border(f.sub(2.524,.903),l,3.879,1.092,.703,0x637235,0xf4cb63,731)
 border(f.sub(4.756,-3.598,h),l,12.013,.725,1.654,0x416032,0,732,true)
 border(f.sub(-5.792,.973),l,2.773,2.241,.798,0x5e7749,0xe3b978,733)
 if(!l)return
 for(let i=0;i<15;i++){
  const x=.537+R()*3.143
  tuft(f,x,.135,2.987+.238*R(),.387,.495+R()*.189,0x6e733d,R)
 }
 gardenTree(f,-4.142,2.665,4.412,1.772,0x9f693d,731,l)
 for(let i=0;i<4;i++)bush(f,-6.322+R(),.141,-.842+R()*.973,.544,1.174,0x426138,R,l)
 cart(f.sub(-7.031,1.853,.048),l,0x2c5257,.923)
}
export function webster730(b,r,l,nav){
 const f=new Frame(b,669.743,342.587,-h-.0081)
 if(nav){
  nav.rect(f,-.798,.812,1.754,1.369,.043)
  nav.rect(f,-7.03,1.854,.619,.635,.068)
  return
 }
 upright730(f,l)
 stoop730(f,l)
 bay730(f,l)
 const q=f.sub(-5.212,-6.647,h)
 const side=q.sub(0,2.527)
 skin(side,0,-1.904,5.762,3.817,.112,3.089,plaster)
 profile(side,[[-3.114,2.994],[.088,4.626],[3.344,3.032]],7.752,slate,plaster,white,l,M.CLAP,M.ROOF,.336)
 for(let x of [-1.593,.048,1.689])sashCap(side,l,x,.041,1.071,2.741,1.067,1,white,3,mist)
 grille(side,.078,3.996,.101,.492,.53,white,l)
 downspout(side,2.725,.027,2.994,white,l,.257)
 hipped(f.sub(0,-5.488),9.372,8.588,3.439,5.481,slate,white,l,.386)
 skirt(f.sub(-1.394,0),0,6.741,2.991,.493,-4.075,1.318,slate,white,l)
 dentils(f,l,-1.394,2.918,.236,6.502,white,.166)
 chimney(f.sub(-.976,-4.692),l,.507,.609,3.493,6.006,0x99614d)
 garden730(f,l)
}
export function garage730(b,r,l,nav){
 if(nav)return
 const f=new Frame(b,651.814,349.637,-h-.009)
 skin(f,0,-3.759,6.042,7.549,.091,2.511,cream)
 profile(f,[[-3.281,2.54],[.053,4.245],[3.319,2.457]],7.654,slate,plaster,white,l,M.SHAKE,M.ROOF,.322)
 const a=f.sub(-.771,.063)
 a.box(0,1.263,.032,3.446,2.228,.123,white,M.PLANK)
 a.box(0,1.226,.095,3.287,2.117,.131,blue,M.PLANK)
 if(l)for(let j=0;j<5;j++){
  a.box(0,.31+j*.422,.164,3.269,.044,.046,0x344953,M.PLANK)
  if(l===2)for(let i=0;i<4;i++){
   a.box((i-1.5)*.823,.523+j*.422,.17,.674,.281,.043,0x536c79,M.PLANK)
   a.front((i-1.5)*.823,.522+j*.422,.196,.594,.212,blue,M.PLANK)
  }
 }
 sash(f,2.048,1.473,.091,.997,1.224,1,white,l,2)
 grille(f,.079,3.357,.191,.783,.525,white,l)
 const q=f.sub(4.878,-4.665)
 skin(q,0,-1.421,3.445,2.958,.117,2.301,plaster)
 hipped(q.sub(0,-1.434),3.711,3.372,2.274,2.709,slate,white,l,.226)
 transomDoor(q.sub(-.354,.159),0,.157,blue,white,l,1)
 sash(q,.901,1.474,.193,.787,.84,1,white,l,1)
}

