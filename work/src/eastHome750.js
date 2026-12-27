// Apartment over a private garden, with a lower patio and an open
// terrace facing back toward the carport. The roof changes from a
// long gable on the street side to a short hip at the rear.
import {Frame} from './mesh.js'
import {M,pi,rng} from './palette.js'
import {hipped,downspout,sconce} from './woodwork.js'
import {profile} from './carpentry.js'
import {slider,drive,boxDoor,rail} from './eastHomeModern.js'
import {skin,pair,pave,border,landing,chimney} from './eastHomeParts.js'
import {sign} from './atlas.js'
import {pots,gardenTree} from './garden.js'
import {specs} from './motors.js'

const h=pi*.5,stucco=0xd6cbb3,putty=0xe5ddcd,trim=0xf3eede,edge=0x6b6358
const glass=0x8c9897,olive=0x4d6354,sage=0x6d806d,metal=0x675645,roof=0x777265
const granite=0xb3a795,brick=0x936047,stone=0xb69d76,oak=0x81563e
export const patioCars=[
 [664.941,388.067,-h-.021,0,0x73867f,.148],
 [668.092,388.029,h+.028,1,0xb1ab9d,.148]
]
export function install750(d){
 const a=d.b.find(r=>r[0]===55907)
 if(!a)return
 a[4]=[670.873,397.321,670.929,390.737,663.471,390.723,663.477,387.643,659.196,387.659,659.217,385.262,648.93,385.216,648.837,397.272]
 if(a[11]?.[2]){
  a[11][2][0]=3.24
  a[11][2][3]=[12.49,-3.431]
 }
}
function terrace(f,l,nav){
 if(nav){
  for(let [x,z,a,k] of patioCars){
   const [L,W]=specs[k]
   nav.rect(f.sub(x,z,a),0,0,L-.148,W-.037,.094)
  }
  nav.rect(f,669.838,388.22,.167,5.118,.078)
  nav.rect(f,663.555,385.642,.223,.224,.031)
  return
 }
 drive(f.sub(645.999,382.322,-h-.022),3.226,29.988,0x938777)
 f.flat(664.418,.143,386.888,10.427,7.695,0x858075,M.ROAD)
 f.flat(666.686,.148,387.995,6.348,5.348,0x969083,M.AGGREGATE)
 f.flat(654.027,.14,383.768,10.436,2.113,0x827b6d,M.ROAD)
 for(let i=0;i<3;i++)f.flat(663.696+i*3.079,.159,387.979,.056,4.935,trim)
 for(let x of [664.944,668.127])f.box(x,.192,390.082,1.629,.127,.126,granite,M.CONCRETE)
 const q=f.sub(666.662,385.607,pi)
 for(let s of pair){
  q.box(s*3.136,1.615,-.018,.236,2.923,.231,putty,M.STUCCO)
  q.box(s*3.131,1.517,-4.804,.22,2.888,.223,putty,M.STUCCO)
 }
 q.box(-3.157,1.598,-2.474,.172,2.907,4.964,stucco,M.STUCCO)
 q.box(0,2.811,-2.386,6.426,.214,4.898,creamColor,M.STONE)
 q.box(0,2.689,-.068,6.732,.184,.224,metal,M.PLANK)
 q.box(0,2.972,-1.552,6.823,.244,3.474,putty,M.STUCCO)
 q.flat(0,3.097,-1.566,6.51,3.273,0xb19075,M.TERRAZZO)
 q.box(0,3.247,-.223,6.817,.424,.178,stucco,M.STUCCO)
 for(let s of pair)q.box(s*3.265,3.258,-1.562,.175,.446,3.006,stucco,M.STUCCO)
 rail(q.sub(0,-.158),l,6.553,3.389,.684,olive,4)
 for(let s of pair)rail(q.sub(3.264*s,-1.551,-s*h),l,2.93,3.406,.657,olive,5)
 const door=q.sub(.656,-3.032)
 slider(door,l,0,4.254,.016,2.483,2.182,2,trim,.199,glass)
 sconce(door,-1.546,4.736,.046,l)
 if(l){
  q.box(.024,2.679,-2.879,1.311,.048,.221,0xffe6ba,M.GLOW)
  pots(q,2.613,-.916,rng(746),l,1.119,0xde8857,3.098)
  const p=q.sub(-2.266,-1.609,-.24,3.094)
  p.pole(0,0,.048,.738,.043,metal,M.METAL)
  p.pole(0,0,.728,.058,.476,oak,M.PLANK,.476,12)
  for(let s of pair){
   const c=p.sub(0,.805*s,s>0?0:pi)
   c.box(0,.47,0,.521,.096,.524,metal,M.PLANK)
   c.box(0,.721,.239,.506,.465,.065,oak,M.PLANK)
   for(let t of pair)c.box(t*.197,.239,.03,.056,.471,.382,metal,M.PLANK)
  }
 }
}
const creamColor=0xeee4d9
function shutters(p,l,x,y,w,b){
 const q=p.sub(x,0,0,y)
 slider(q,l,0,0,.021,w,b,w>2?3:2,trim,.046,glass)
 q.box(0,-b*.5-.061,.077,w+.189,.11,.189,putty,M.STONE)
 if(l===2)for(let k=0;k<9;k++)q.box(0,(k-4)*b*.097,.041,w-.118,.027,.019,0xc7c0a7,M.PLANK,17)
}
function bayWindow(f,l){
 const q=f.sub(670.931,392.489,-h+.008)
 for(let y of [.237,3.045]){
  const p=q.sub(0,0,0,y)
  p.box(0,.433,.318,2.634,.822,.613,stucco,M.STUCCO)
  p.box(0,.868,.322,2.687,.083,.767,trim,M.STONE)
  p.box(0,2.488,.246,2.859,.117,.722,trim,M.PLANK)
  shutters(p.sub(0,.61),l,0,1.661,1.997,1.404)
  for(let s of pair){
   const side=p.sub(1.361*s,.33,-s*.85)
   side.box(0,.451,0,.982,.843,.127,stucco,M.STUCCO)
   slider(side,l,0,1.669,.011,.801,1.416,1,trim,.421,glass)
   side.box(0,2.461,.067,.976,.114,.239,trim,M.PLANK)
  }
 }
 hipped(q.sub(0,.097),3.832,2.056,5.346,5.963,roof,edge,l,.376)
}
function groundFloor(f,l){
 // The street door is at the far south end beyond the projecting bay.
 const q=f.sub(670.974,395.927,-h+.01)
 q.box(0,.244,.484,2.434,.223,1.114,0xb99975,M.STONE)
 boxDoor(q.sub(.369,.029,0,.366),l,olive,false)
 for(let s of pair)q.box(1.054*s,1.458,.771,.154,2.39,.151,trim,M.PLANK)
 slider(q,l,-.641,1.583,.072,.597,1.658,1,trim,.39,glass)
 q.box(0,2.691,.529,2.534,.123,1.249,putty,M.PLANK)
 q.box(0,2.759,1.124,2.627,.155,.122,edge,M.PLANK)
 sconce(q,-.036,2.091,.193,l)
 if(l){
  q.box(.314,2.737,1.196,.653,.267,.06,olive,M.STONE)
  sign(q,.312,2.736,1.232,.534,.17,'750',trim,'Fraunces',625,5)
  pots(q,-.676,.636,rng(750),l,.736,0xe89168,.366)
 }
 shutters(q,l,0,4.411,1.902,1.619)
 pave(q.sub(.311,.988),1.443,2.511,.143,0xb29b81,M.STONE)
 landing(q.sub(.243,.971),l,1.734,.658,.374,2,granite)
 const entry=f.sub(661.313,387.625,pi)
 boxDoor(entry.sub(.203,.048,0,.394),l,olive,true)
 slider(entry,l,-.769,1.637,.037,.54,1.796,1,trim,.241)
 sconce(entry,1.181,2.188,.073,l)
 if(l)sign(entry,1.192,1.726,.158,.429,.168,'746',olive,'Sans',608,3)
 landing(entry.sub(.211,.171),l,1.581,.714,.397,2,granite)
 for(let y of [1.841,4.341]){
  for(let x of [-5.593,-2.748,.263,3.317,5.986,8.739])shutters(f.sub(659.774,397.357),l,x,y,1.526,1.362)
  for(let x of [-3.276,-.462,2.817])shutters(f.sub(653.951,385.172,pi),l,x,y,1.621,1.464)
 }
 const back=f.sub(648.778,391.177,h)
 for(let x of [-3.497,-.974,1.343,3.958])for(let y of [1.648,4.243])shutters(back,l,x,y,1.432,1.374)
 for(let z of [388.753,397.022])downspout(f.sub(670.939,z,-h),0,.053,5.728,putty,l,.154)
}
export function webster750(b,r,l,nav){
 const f=new Frame(b)
 terrace(f,l,nav)
 if(nav){
  nav.rect(f,671.358,392.489,.801,3.212,.119)
  nav.rect(f,671.374,395.975,.856,2.423,.073)
  return
 }
 skin(f,654.005,391.253,10.277,12.083,.104,5.573,stucco,M.STUCCO)
 skin(f,661.365,392.458,4.553,9.619,.147,5.691,stucco,M.STUCCO)
 skin(f,667.224,394.038,7.362,6.561,.139,5.838,stucco,M.STUCCO)
 skin(f,667.128,389.716,7.596,2.199,2.882,5.819,stucco,M.STUCCO)
 hipped(f.sub(653.956,391.287),11.061,12.792,5.487,7.193,roof,edge,l,.403)
 const p=f.sub(670.945,393.277,-h+.008)
 profile(p,[[-4.428,5.681],[.009,7.122],[4.991,5.799]],17.043,roof,stucco,edge,l,M.STUCCO,M.ROOF,.416)
 p.box(.346,5.58,-8.516,9.044,.156,17.625,putty,M.PLANK)
 chimney(f.sub(655.857,393.526),l,.568,.588,6.491,7.833,brick)
 for(let s of pair)p.box(s*4.736+.264,5.682,-8.521,.143,.153,17.931,edge,M.METAL)
 bayWindow(f,l)
 groundFloor(f,l)
 border(f.sub(672.732,391.419,-h),l,5.538,1.727,.948,0x4c6735,0xe8c56d,750)
 border(f.sub(664.826,398.033),l,13.527,.991,1.388,0x456333,0,746,true)
 border(f.sub(668.968,384.393),l,1.358,.881,.628,0x496934,0xe3c28a,754)
 if(l)gardenTree(f,672.558,388.375,3.591,1.432,0x943d36,7502,l)
}

