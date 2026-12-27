import {Frame} from './mesh.js'
import {pi,max,ceil,tint,rng,M} from './palette.js'
import {room} from './display.js'
import {bush,tuft} from './garden.js'
import {lantern} from './laneDetails.js'

import {woodenSash,paintedDoor,steps} from './laneCottage.js'
import {gable} from './lanePerry.js'
import {shingleHip} from './laneTwin.js'
import {base,pillar,rail,windows,scallops} from './laneKipling.js'

// The east elevation of 610 Cowper survives on sheet 3 of the adjacent
// 486 Hamilton design review. Its own gable is to the north of centre.
const french=0xe6cc9e,cream=0xf5ebd7,cinnamon=0x8c4b37,cedar=0xa9654e,ochre=0xc39f6e,
 graphite=0x6a5b53,lead=0x7c7570,stone=0xcaba9e,deck=0xbba28b,moss=0x6a7545,
 lime=0x7b823d,bark=0x493832,taupe=0x8b8171
const house=b=>new Frame(b,499.797,172.456,-pi/2+.0039)

function trellis(q,l,w,h,b=.157){
 q.box(0,(h+b)/2,.041,w,h-b,.108,0x553e32,M.PLANK)
 for(let j of [b,h])q.box(0,j,.121,w,.096,.138,cream,M.PLANK)
 if(l){
  let n=ceil(w/.087)
  for(let i=0;i<n;i++)q.box(((i+.5)/n-.5)*w,(h+b)/2,.119,.048,h-b,.065,cream,M.PLANK)
 }
}
function front(q,l){
 let t=q.sub(0,-2.436)
 paintedDoor(t.sub(.177,.004,0,1.121),l,1.12,2.283,0x6d352c,cream,610,1.267)
 for(let [i,x]of [-2.762,2.812].entries())woodenSash(t,l,x,1.557,1.561,1.794,2,-4,cream)
 woodenSash(t,l,1.549,4.982,1.807,1.907,2,0,cream)
 for(let x of [-3.251,-1.684])woodenSash(t,l,x,4.963,1.013,1.916,1,0,cream)
 for(let s of [-1,1]){
  t.box(4.633*s,5.903,.043,.231,3.017,.182,cream,M.PLANK)
  t.box(1.19*s,2.385,.071,.157,2.831,.129,cream,M.PLANK)
 }
 t.box(0,4.364,.061,9.571,.13,.202,cream,M.PLANK)
 t.box(0,7.123,.103,9.589,.207,.288,cream,M.PLANK)
 if(l){
  t.box(-.821,2.148,.127,.316,.329,.186,0x746353,M.METAL)
  t.box(-.833,2.308,.157,.377,.077,.209,0x423927,M.METAL)
  lantern(t,1.144,2.786,.188,l)
 }
 // Hipped bellcast across the full street front.
 q.box(0,.589,-1.211,9.567,.993,2.416,taupe,M.CLAP)
 q.box(0,1.103,-1.218,9.691,.13,2.491,deck,M.PLANK)
 q.box(0,3.742,-1.151,9.82,.163,2.872,cream,M.PLANK)
 q.box(0,3.673,.118,9.887,.149,.231,taupe,M.PLANK)
 let A=q.p(-5.023,3.865,.311),B=q.p(5.029,3.865,.311)
 let C=q.p(5.028,3.865,-2.714),D=q.p(-5.024,3.865,-2.712)
 let E=q.p(-3.261,4.592,-2.631),F=q.p(3.265,4.593,-2.631)
 q.b.quad(A,B,F,E,graphite,M.ROOF)
 q.b.tri(A,E,D,graphite,M.ROOF)
 q.b.tri(B,C,F,graphite,M.ROOF)
 q.box(0,3.821,.263,10.122,.158,.139,cream,M.PLANK)
 for(let x of [-4.592,-1.011,1.012,4.582])pillar(q.sub(x,-.111),l,1.166,3.632,cream)
 for(let s of [-1,1]){
  q.beam([5.024*s,3.904,.304],[3.269*s,4.632,-2.63],.094,.083,lead,M.METAL)
  trellis(q.sub(2.863*s,.013),l,3.611,1.056)
  rail(q.sub(2.783*s,-.11),l,3.397,1.198,2.096,cream)
  rail(q.sub(4.594*s,-1.217,-s*pi/2),l,2.154,1.199,2.097,cream)
  q.box(4.973*s,3.788,-1.196,.141,.176,3.038,cream,M.PLANK)
 }
 steps(q.sub(0,.013),l,1.991,1.157,6,.258,deck,cream)
}
function cottage(b,r,l){
 let q=house(b),R=rng(610)
 base(q.sub(0,-2.434),9.471,8.825,7.299,french,M.CLAP,cream,1.072)
 base(q.sub(1.55,-10.592),6.43,2.123,7.221,french,M.CLAP,cream,1.065)
 base(q.sub(.91,-11.02),7.906,4.494,3.639,0xe1c49d,M.CLAP,cream,1.097)
 base(q.sub(-3.91,-10.992),1.692,7.325,3.596,0xe2ceab,M.CLAP,cream,1.053)
 let a=q.sub(-.013,-6.762)
 shingleHip(a,l,10.509,9.857,7.343,3.011,graphite,cream,3.933)
 let g=q.sub(1.48,-1.827)
 g.box(0,7.231,-1.046,4.237,.308,2.055,french,M.CLAP)
 gable(g,l,5.134,3.911,7.487,2.068,graphite,ochre,cream)
 scallops(g,l,4.833,7.609,1.917,tint(ochre,1.174))
 woodenSash(g.sub(0,.069),l,0,7.982,.714,.803,1,4,cream,0x89745e,.486)
 gable(q.sub(1.922,-12.984,pi),l,6.154,5.414,7.276,1.694,graphite,ochre,cream,M.CLAP)
 gable(q.sub(-5.023,-9.022,pi/2),l,4.612,4.009,7.367,1.672,graphite,ochre,cream)
 woodenSash(q.sub(-5.021,-9.004,pi/2),l,0,7.824,.661,.704,1,2,cream)
 // Low rear office and a later one-room addition on the southwest.
 shingleHip(q.sub(.826,-13.38,pi/2),l,5.134,8.548,3.691,.634,lead,cream)
 shingleHip(q.sub(-3.903,-14.669),l,2.084,7.921,3.67,.358,lead,cream)
 front(q,l)
 if(l){
  let side=q.sub(-4.781,-6.764,pi/2)
  windows(side,l,[[-3.017,1.617,1.22,1.787],[-.955,1.604,1.047,1.801],[1.887,1.675,1.799,1.717,2],
   [-2.971,4.996,1.143,1.835],[-.929,5.02,1.021,1.794],[2.139,4.956,1.91,1.841,2]],cream)
  let side2=q.sub(4.769,-7.034,-pi/2)
  windows(side2,l,[[-2.831,4.947,1.06,1.901],[.341,4.922,1.783,1.862,2],[3.265,5.119,.884,1.581]],cream)
  let wing=q.sub(-4.817,-14.625,pi/2)
  windows(wing,l,[[-2.569,1.744,1.056,1.258],[-.463,1.745,.775,1.249],[1.438,1.747,.769,1.211]],cream)
  windows(q.sub(.919,-15.553,pi),l,[[-2.924,1.469,1.008,1.791],[2.413,1.47,1.528,1.77,2]],cream)
  paintedDoor(q.sub(.761,-15.554,pi,1.121),l,1.061,2.03,cedar,cream)
  for(let s of [-1,1]){
   q.box(4.792*s,4.415,-6.827,.111,.121,8.721,cream,M.PLANK)
   q.pole(4.713*s,-2.319,.133,7.04,.047,0x9f9186,M.METAL,.047,7)
   q.pole(4.854*s,.121,.147,3.671,.048,cream,M.METAL,.048,8)
  }
 }
 q.box(0,.141,2.406,1.852,.068,1.79,stone,M.CONCRETE)
 for(let s of [-1,1]){
  q.box(s*2.905,.123,1.536,3.306,.059,2.842,0x6d673b,M.GRASS)
  q.box(s*2.901,.179,2.938,3.329,.119,.116,0xb69f83,M.STONE)
  q.box(s*1.269,.172,1.494,.128,.134,2.883,0xb69f83,M.STONE)
  for(let j=0;j<5;j++){
   let x=s*(1.614+.581*j)
   bush(q,x,.147,2.284,.483,R.b(.739,1.004),R.pick([moss,lime,0x596631]),R,max(l,1),j===1?0xd79e77:0)
   if(l)bush(q,x,.146,.439,.509,.794,j%2?0x576431:0x8b823f,R,l)
   if(l===2)for(let j=0;j<3;j++)tuft(q,x+R.b(-.267,.267),.177,R.b(.764,1.604),.162,.348,R.pick([0xa99748,0x8b8943]),R)
  }
 }
}
export const cowperHouse={51751:cottage}
export function cowperHouseBarrier(g,r){
 if(r[0]!==51751)return false
 let q=house(null)
 g.poly(r[4])
 g.rect(q,0,.75,1.988,1.587)
 for(let s of [-1,1])g.rect(q,2.903*s,2.217,3.309,1.215)
 return true
}

