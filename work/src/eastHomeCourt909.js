// The smaller homes are reached by a landscaped path between the
// buildings. Sand-coloured concrete is scored with narrow dark dividers.
// Both courts are open from Cowper all the way to the driveway.
import {Frame,unit} from './mesh.js'
import {M,tint,pi,rng,sin,cos,round} from './palette.js'
import {sign} from './atlas.js'
import {skin,pair,pave,border,cart} from './eastHomeParts.js'
import {sconce,downspout,course} from './woodwork.js'
import {profile} from './carpentry.js'
import {slider,boxDoor} from './eastHomeModern.js'
import {fittedGarage,twinWest,cedarGate} from './eastHome911.js'
import {gardenTree,bush,tuft,pots} from './garden.js'
import {chair,iron} from './props.js'

const h=pi*.5,tau=2*pi,tan=0xbbae96,sage=0xaaa38e,wood=0xb6aa97,white=0xf2eee3
const cream=0xe6ddc8,sand=0xc6b39c,stucco=0xc4bdae,mortar=0x776049,brick=0x9c5443
const oak=0x78573e,cedar=0x916c4f,gravel=0xaca193,roof=0x5a5959,black=0x363638
const steel=0x686463,slate=0x636257,lead=0x515958,door=0x6b5143,brown=0x6f513b
const copper=0xa75d32,mahogany=0x744a38,asphalt=0x706a60,shutter=0xe6e1d6
const moss=0x7f8435,fir=0x516020,straw=0xaf8f47,plum=0x774332,ruby=0x9f3229
const pale=0x99933d,grass=0x748137,leaf=0x55652e,willow=0x4e602b,lemon=0xbb8b26
const plumTree=0x934030,soil=0x755842,newLeaf=0x8eae39,frond=0x537333,wheat=0xa89c60

// Broad, folding leaves of the tree fern in the return by 913. A stem
// bends first outward and then down. The tip carries smaller leaflets.
export function spreadingFern(f,l,H,seed){
 const R=rng(seed)
 f.pole(0,0,.127,H*.542,H*.078,0x5b3927,M.BARK,H*.094,l?8:5)
 if(!l)return
 const m=l===2?19:11,n=l===2?18:8
 for(let j=0;j<m;j++){
  const q=f.sub(0,0,j*2.39996+R.b(-.131,.131),.12+H*.536)
  const reach=H*R.b(.54,.851)*(1-.204*j/m)
  const rise=H*R.b(.212,.341)+.223*H*j/m
  const droop=H*(.493-.242*j/m)*R.b(.531,1.126)
  const bend=R.b(-.111,.111),roll=R.b(-.24,.181)
  let color=R.pick([0xb8ce56,0x94b548,0x67982b,0x779321,0x8da542])
  let place=(t,x=0,hang=0)=>[x+bend*t*t,rise*sin(t*2.721)-droop*t*t+roll*x-hang,reach*t]
  for(let k=0;k<6;k++)q.beam(place(k/6),place((k+1)/6),H*(.015-.001*k),H*.013,0x668736,M.MOSS)
  for(let i=0;i<n;i++){
   let t=.089+.887*i/n
   let a=.149*H*(.304+.967*sin(pi*t))*(1-.277*t)
   let b=t+.099*(1.168-t),d=.64/n
   for(let s of pair){
    let A=q.p(...place(t)),B=q.p(...place(t+d)),C=q.p(...place(b,s*a*.697,a*.073)),D=q.p(...place(b+d,s*a*.617,a*.091)),E=q.p(...place(b+d*.752,s*a,a*.341))
    let c=tint(color,R.b(.771,1.136))
    let normal=unit(q.u*s*.211,.971,q.v*s*.211)
    q.b.quad(A,B,D,C,c,M.MOSS,normal)
    q.b.tri(C,D,E,tint(c,.908),M.MOSS,normal)
   }
  }
 }
}
function louver(f,l,x,y,w,t,n=3,blind=0){
 // Equal lights have individual mullions, with a bright white reveal.
 let q=f.sub(x,.023,0,y)
 q.box(0,0,.039,w+.161,t+.143,.102,cream,M.PLANK)
 q.front(0,0,.094,w,t,0x819091,M.WINDOW,[0,0,1,1])
 if(blind&&l){
  let H=t*blind
  for(let i=0;i<n;i++){
   let u=w*((i+.5)/n-.5)
   q.front(u,(t-H)*.5,.108,w/n-.046,H,shutter,M.BLINDS,[0,0,1,H*.778])
   if(l===2&&blind>.619)for(let j=0,k=round(H/.107);j<k;j++)q.box(u,t*.5-(j+.5)*H/k,.122,w/n-.099,.022,.026,tint(shutter,.967),M.PLANK)
  }
 }
 for(let j=0;j<=n;j++)q.box(w*(j/n-.5),0,.124,j&&j<n?.078:.063,t+.086,.066,white,M.METAL)
 q.box(0,-t*.5-.048,.118,w+.19,.056,.149,white,M.PLANK)
 q.box(0,t*.5+.032,.124,w+.121,.074,.062,white,M.PLANK)
}
function strip(q,l,w,a,b,k=copper){
 if(l===2)course(q,0,.029,w,a,b,k,l,.172,.023)
}
function skylights(q,l,x,z,y,n=2,w=1.17){
 for(let j=0;j<n;j++){
  let f=q.sub(x+(j-(n-1)*.5)*2.588,z,0,y)
  let corner=(a,b)=>f.p(a*w/2,-b*.357,b*.523)
  f.b.quad(corner(-1,-1),corner(1,-1),corner(1,1),corner(-1,1),0x657887,M.GLASS,unit(-f.v*.63,1,f.u*.63))
  for(let s of pair){
   f.box(0,-s*.358,.523*s,w+.144,.166,.092,lead,M.METAL)
   f.beam([s*w*.5,.337,-.501],[s*w*.5,-.378,.519],.177,.087,lead,M.METAL)
  }
  if(l)f.beam([0,.372,-.518],[0,-.351,.517],.039,.044,steel,M.METAL)
 }
}
function pitchedHood(f,l,w,d,t,y){
 // The soffit can be seen from the court. Both slopes have a pale
 // fascia, aligned with the one on the edge of the deck.
 for(let s of pair){
  let x=s*w*.5
  f.beam([x,y,-d*.5],[0,t,-d*.5],.118,d+.064,roof,M.ROOF)
  f.beam([x,y-.083,-d*.5],[0,t-.08,-d*.5],.055,d,cream,M.PLANK)
  f.beam([x,y-.069,.056],[0,t-.064,.056],.168,.123,white,M.PLANK)
  f.box(x,y-.08,-d*.5,.127,.174,d+.134,cream,M.PLANK)
 }
 f.box(0,y-.171,-.109,w-.613,.128,.145,white,M.PLANK)
 f.box(0,(y+t)*.5-.103,-.11,.126,t-y,.135,white,M.PLANK)
 if(l){
  f.box(0,t,-d*.5,.165,.073,d+.158,tint(roof,1.226),M.ROOF)
  f.box(0,y-.228,-.152,w-.437,.082,.051,tint(cream,.752),M.PLANK)
 }
}
function gabledPorch(f,l,address,w=2.941,d=1.337,truth=0){
 const p=f.sub(0,d)
 const height=2.966,top=3.847
 // Front gate is inset to the left of the right post at 913. The door
 // and its side reveal are a metre back from the railing overhead.
 f.box(.63,1.351,d*.533,w*.5-.194,2.547,d*1.06,tan,M.CLAP)
 f.box(-w*.5+.084,1.434,d*.478,.16,2.627,d,cream,M.STUCCO)
 f.box(-.146,1.398,d*.5,.148,2.556,d,cream,M.STUCCO)
 f.box(-.729,.181,d*.5,1.425,.162,d+.079,tint(sand,.917),M.CONCRETE)
 boxDoor(f.sub(-.786,.279,0,.211),l,truth?0x69584a:door,false)
 f.box(0,height-.254,d*.5,w,.414,d+.04,tan,M.CLAP)
 f.box(0,height-.009,d*.464,w+.139,.132,d+.172,cream,M.PLANK)
 f.box(0,top-.477,d+.028,w+.021,.947,.167,tan,M.CLAP)
 strip(p.sub(0,.103),l,w,top-.969,top-.009,tan)
 strip(p.sub(.632,.093),l,w*.5-.231,.187,2.642,tan)
 f.box(0,top,d+.093,w+.196,.076,.253,white,M.PLANK)
 for(let s of pair){
  let x=s*(w*.5-.046)
  f.box(x,top-.485,d*.49,.152,.972,d,tan,M.CLAP)
  f.box(x,top,d*.49,.211,.076,d+.126,white,M.PLANK)
  f.box(s*(w*.5-.243),4.692,d-.248,.121,1.772,.133,white,M.PLANK)
  f.box(s*(w*.5-.242),5.479,d-.224,.152,.107,.195,trim,M.PLANK)
 }
 slider(f,l,-.114,4.013,.048,1.957,1.994,2,white,.113)
 pitchedHood(f.sub(0,d+.23),l,w+.159,d+1.719,6.654,5.631)
 if(l){
  sign(p,-.093,1.882,.111,.215,.111,address+'',iron,'Sans',582,2)
  f.box(-.779,.262,d-.183,.891,.031,.389,0x826243,M.FABRIC)
  sconce(f,-.058,2.097,d-.234,l)
  pots(p,.081,.314,rng(address*12),l,.863,0x8fa334)
  f.box(.451,4.193,.184,.043,.274,.081,lead,M.METAL)
 }
}
const trim=0xe7dfd0
function rearDeck(p,l,w,c=wood){
 p.box(0,2.897,1.087,w,.227,2.199,cream,M.STUCCO)
 p.box(0,3.439,2.151,w,.889,.134,c,M.CLAP)
 p.box(0,3.925,2.167,w+.157,.099,.224,white,M.PLANK)
 for(let s of pair){
  p.box((w*.5-.041)*s,3.471,1.086,.127,.862,2.101,c,M.CLAP)
  p.box((w*.5-.048)*s,3.931,1.06,.221,.092,2.176,white,M.PLANK)
  p.box((w*.5-.134)*s,1.437,1.993,.158,2.837,.152,cream,M.PLANK)
 }
 slider(p,l,0,3.998,.041,w*.66,2.068,3,white,.33)
 slider(p,l,0,1.439,.041,w*.767,2.125,3,trim,-.226)
 if(l){
  let R=rng(5201+w*37)
  for(let s of pair)pots(p,s*(w*.5-.41),1.551,R,l,.736,s===1?0xb64751:0xbb7423,3.015)
  chair(p.sub(.364,.791,-.327,3.017),l,oak)
 }
}
function unit913(q,l){
 // A long profile runs back to front along the ridge. The outer edge
 // crosses into the adjacent gable at 915 and is slightly higher here.
 skin(q,12.802,.048,8.548,8.326,.117,5.598,tan,M.CLAP)
 profile(q.sub(8.471,.011,h),[[-4.614,5.367],[.172,8.427],[4.488,5.471]],8.669,roof,sage,cream,l,M.CLAP,M.ROOF,.217)
 let f=q.sub(12.933,-4.102,pi)
 gabledPorch(f,l,913,2.95,1.393,1)
 louver(f,l,2.904,4.252,2.547,1.287,4,.273)
 louver(f,l,2.899,1.453,2.358,1.453,3,.283)
 louver(f,l,-2.693,4.224,2.074,1.221,3,.483)
 louver(f,l,-2.814,1.435,1.969,1.465,2,.183)
 strip(f,l,8.311,.142,5.34,tan)
 f.beam([2.832,3.026,.023],[2.832,2.704,.893],.136,2.873,roof,M.ROOF)
 f.box(2.813,2.662,.879,2.821,.107,.135,cream,M.PLANK)
 f.box(2.902,5.321,.421,2.749,.151,.181,trim,M.PLANK)
 if(l){
  downspout(f,4.351,.154,5.443,cream,l,.327)
  f.box(3.321,.194,.346,1.631,.152,.431,brick,M.BRICK)
 }
 skylights(f,l,.347,-2.81,7.653,2,.972)
 const back=q.sub(12.665,4.233)
 rearDeck(back,l,3.177)
 louver(back,l,-3.103,4.166,1.239,1.38,2,.812)
 louver(back,l,3.014,4.152,1.273,1.337,2,.191)
 louver(back,l,3.04,1.394,1.216,1.245,2,.21)
 q.box(16.589,6.334,.411,.752,4.287,1.483,stucco,M.STUCCO)
 q.box(16.589,8.507,.413,.829,.128,1.527,cream,M.STONE)
 q.pole(16.55,.418,8.533,.232,.193,steel,M.METAL,.171,8)
 q.pole(16.55,.418,8.746,.108,.226,black,M.METAL,.208,8)
}
function unit915(q,l){
 skin(q,21.993,2.826,10.075,9.142,.088,5.443,sage,M.CLAP)
 profile(q.sub(16.937,2.886,h),[[-4.993,5.128],[.18,8.496],[4.966,5.221]],11.456,roof,stucco,white,l,M.STUCCO,M.ROOF,.194)
 let f=q.sub(20.466,-1.793,pi)
 gabledPorch(f.sub(.621,.017),l,915,2.368,1.182)
 louver(f,l,-1.993,4.198,2.279,1.276,3,.191)
 louver(f,l,-2.05,1.414,2.159,1.49,3,.634)
 louver(f,l,2.563,4.247,1.057,1.277,1,.827)
 strip(f,l,6.71,.241,5.159,sage)
 if(l)downspout(f,3.167,.127,5.153,white,l,.348)
 skylights(f,l,-.919,-3.696,7.954,2,1.217)
 let g=q.sub(21.216,7.423)
 rearDeck(g.sub(1.532,.021),l,4.331,sage)
 louver(g,l,-2.342,4.264,2.863,1.336,3,.144)
 louver(g,l,-2.323,1.537,2.989,1.483,3,.632)
}
function wing917(q,l){
 // Last cross gable spans the two garages and wraps behind 915. The
 // smaller projection has its own little open deck facing the lane.
 skin(q,28.011,.358,7.529,16.432,.093,5.392,stucco,M.STUCCO)
 profile(q.sub(28.041,-7.926,pi),[[-4.225,5.170],[.193,7.974],[4.224,5.232]],16.452,roof,stucco,white,l,M.STUCCO,M.ROOF,.218)
 let f=q.sub(31.857,.623,-h)
 fittedGarage(f.sub(4.872,.105),l,4.957,cream)
 fittedGarage(f.sub(-1.383,.061),l,5.117,cream)
 boxDoor(f.sub(-4.987,.016,0,.131),l,door,false,'917')
 f.box(-5.393,2.591,.386,2.566,.158,.802,cream,M.PLANK)
 for(let x of [-6.732,-3.733,1.265,4.906])louver(f,l,x,4.064,2.168,1.238,3,x>0?.281:.632)
 f.box(.239,3.373,.084,2.102,.938,.783,wood,M.CLAP)
 f.box(.239,3.875,.069,2.206,.081,.836,white,M.PLANK)
 let base=q.sub(24.189,-4.797,h)
 louver(base,l,-.367,4.294,3.644,1.282,4,.211)
 boxDoor(base.sub(-1.959,.029,0,.142),l,door,true)
 louver(base,l,.922,1.462,1.921,1.364,3,.748)
 let north=q.sub(27.964,-7.963,pi)
 fittedGarage(north,l,4.916,cream)
 for(let s of pair){
  louver(north,l,1.741*s,4.219,2.523,1.287,3,.414)
  if(l)downspout(north,s*3.522,.058,5.49,trim,l,.288)
 }
 north.box(0,6.674,.084,.625,.596,.145,white,M.PLANK)
 for(let i=0;i<6;i++)north.box(0,6.493+i*.078,.173,.519,.047,.046,slate,M.METAL)
 let rear=q.sub(28.046,8.487)
 rearDeck(rear,l,5.257,stucco)
 if(l)for(let j=0;j<3;j++)sconce(f,[-7.44,-4.22,1.694][j],2.199,.063,l)
}


function unit518(q,l){
 // Taller centre block projects into the group of rear patios.
 skin(q,12.733,.384,8.534,8.412,.098,7.905,stucco,M.STUCCO)
 let north=q.sub(12.923,-3.833,pi)
 profile(north,[[-4.477,7.726],[.019,10.317],[4.756,7.709]],8.519,roof,stucco,cream,l,M.STUCCO,M.ROOF,.206)
 skin(north,.389,.448,4.687,.818,3.111,8.019,stucco,M.STUCCO)
 profile(north.sub(.389,.874),[[-2.434,7.998],[0,9.654],[2.445,7.994]],2.156,roof,stucco,white,l,M.STUCCO,M.ROOF,.163)
 louver(north.sub(.413,.878),l,0,7.587,2.866,1.391,3,.166)
 louver(north.sub(.433,.879),l,0,4.431,2.759,1.628,3,.85)
 let door518=north.sub(-.246,.054)
 boxDoor(door518.sub(0,.011,0,.136),l,door,true,'518')
 for(let s of pair){
  louver(north,l,s*2.14,1.541,1.493,1.368,2,.371)
  louver(north,l,3.478*s,6.16,.834,2.309,1,.39)
  north.box(1.977*s,1.668,.753,.164,2.963,.186,trim,M.PLANK)
 }
 north.box(-.062,3.081,.373,4.355,.179,1.456,trim,M.PLANK)
 north.box(-.157,.176,.761,3.842,.144,1.637,sand,M.AGGREGATE)
 let south=q.sub(12.942,4.641)
 for(let x of [-2.431,.063,2.233]){
  louver(south,l,x,7.139,1.51,1.238,2,x>0?.182:.686)
  louver(south,l,x,4.231,1.511,1.218,2,.228)
 }
 louver(south,l,.142,1.493,2.143,1.366,3,.632)
 boxDoor(south.sub(2.143,.042,0,.151),l,0x6d6653)
 if(l){
  sconce(door518,.781,2.197,.077,l)
  downspout(south,3.764,.054,7.714,white,l,.235)
  downspout(north,-3.929,.071,7.665,white,l,.229)
  let R=rng(518147)
  pots(north,1.141,1.314,R,l,.868,copper,.248)
  pots(north,-1.479,1.086,R,l,.931,straw,.258)
  // Small open landing at the top of the shared court with a bicycle.
  south.box(1.331,.162,.585,4.878,.106,1.178,sand,M.AGGREGATE)
  sconce(south,1.397,2.093,.153,l)
  pots(south,.947,.683,R,l,.81,straw,.216)
 }
}
function pair520(q,l){
 // Higher ridges run east–west. Two much lower breaks above the garage
 // allow for the opposing recessed terraces at second-floor level.
 skin(q,21.261,.752,8.329,17.157,.084,5.335,wood,M.CLAP)
 let g=q.sub(17.053,.811,h)
 profile(g,[[-8.992,5.172],[-3.898,8.045],[-2.388,6.758],[2.212,6.736],[4.112,8.094],[9.019,5.131]],8.67,roof,sage,trim,l,M.CLAP,M.ROOF,.11)
 let north=q.sub(21.189,-7.813,pi)
 gabledPorch(north,l,520,2.812,1.052)
 slider(north,l,2.714,1.392,.064,2.065,2.331,3,white,-.315)
 slider(north,l,-2.716,1.383,.043,2.016,2.301,3,white,.343)
 louver(north,l,2.801,4.242,1.954,1.308,3,.613)
 louver(north,l,-2.747,4.224,1.844,1.26,3,.25)
 strip(north,l,8.343,.163,5.223,wood)
 let south=q.sub(21.144,9.34)
 gabledPorch(south,l,907,2.927,.923)
 for(let x of [-2.773,2.89]){
  louver(south,l,x,4.242,2.16,1.337,3,.236)
  louver(south,l,x,1.492,2.042,1.448,3,x>0?.611:.292)
 }
 strip(south,l,8.013,.158,5.243,wood)
 let side=q.sub(17.028,6.59,h)
 louver(side,l,.209,4.143,1.898,1.368,3,.311)
 louver(side,l,.273,1.367,1.944,1.383,3,.608)
 if(l){
  for(let s of pair){
   downspout(north,s*3.942,.122,5.222,trim,l,.311)
   downspout(south,s*3.851,.143,5.337,white,l,.311)
  }
  skylights(north,l,.046,-2.754,7.297,2,.968)
  skylights(south,l,.164,-2.823,7.311,2,.959)
 }
 skin(q,28.295,.637,6.073,13.792,.099,2.891,stucco,M.STUCCO)
 skin(q,28.353,.597,6.046,9.356,2.853,5.257,stucco,M.STUCCO)
 let east=q.sub(31.388,.643,-h)
 profile(east,[[-5.299,5.167],[-3.432,6.931],[-.245,5.824],[2.945,7.543],[5.169,5.377]],6.304,roof,wood,white,l,M.CLAP,M.ROOF,.237)
 fittedGarage(east.sub(3.54,.032),l,5.204,white)
 fittedGarage(east.sub(-3.536,.053),l,5.186,cream)
 east.box(0,2.479,.187,13.093,.152,.397,cream,M.PLANK)
 for(let x of [-3.497,-.091,3.164])louver(east,l,x,4.267,2.279,1.357,3,x<0?.746:.273)
 rearDeck(q.sub(28.537,-4.117,pi),l,5.671,wood)
 rearDeck(q.sub(28.447,5.256),l,5.71,wood)
 if(l){
  sconce(east,0,2.008,.219,l)
  downspout(east,-6.331,.019,2.994,trim,l,.186)
  for(let s of pair)east.box(.236*s,1.434,.132,.207,.308,.116,lead,M.METAL)
 }
}
function yard520(q,l){
 // Two entrances from Channing. A tall screen splits the patios and
 // returns into the fork in the walk beneath the large surveyed tree.
 let R=rng(52041)
 q.flat(20.108,.12,-10.421,22.145,4.107,soil,M.SOIL)
 q.flat(13.049,.124,-7.331,8.661,5.648,soil,M.SOIL)
 pave(q.sub(12.959,-5.069,pi),1.704,7.698,.141,sand,M.AGGREGATE,4)
 pave(q.sub(21.983,-8.448,pi),1.42,4.711,.148,sand,M.AGGREGATE,3)
 q.flat(21.293,.137,-9.604,7.382,3.428,sand,M.AGGREGATE)
 for(let i=0;i<4;i++)q.flat(19.337+i*1.345,.14,-9.63,.045,3.38,mortar,M.BRICK)
 for(let [x,z,w]of [[10.337,-10.786,3.513],[15.58,-10.817,3.487],[19.219,-11.123,3.891],[24.477,-11.124,3.537]]){
  cedarGate(q.sub(x,z,pi),l,w,x>16?1.491:1.163,oak)
 }
 for(let [x,z,w]of [[8.631,-9.459,2.63],[17.186,-9.497,3.318],[26.221,-8.943,4.295]]){
  cedarGate(q.sub(x,z,h),l,w,1.645,cedar)
 }
 border(q.sub(9.921,-11.702),l,2.851,.854,1.061,leaf,ruby,518003)
 border(q.sub(15.702,-11.388),l,2.813,.874,.934,willow,0,518004)
 border(q.sub(26.119,-11.56),l,4.021,.921,1.104,leaf,0,520011)
 border(q.sub(18.628,-11.796),l,2.858,.776,.833,fir,lemon,520013)
 if(l){
  gardenTree(q,19.247,-10.498,3.38,1.537,0x995125,520315,l)
  gardenTree(q,10.536,-6.324,4.943,1.771,0x804935,518215,l)
  for(let s of pair){
   chair(q.sub(24.084+s*.659,-9.65,s*1.989,.153),l,hazel)
   pots(q,21.451+s*2.62,-10.685,R,l,.931,lemon)
  }
  q.pole(24.113,-9.636,.144,.509,.056,iron,M.METAL)
  q.pole(24.113,-9.636,.652,.058,.417,hazel,M.PLANK,.431,10)
  for(let j=0;j<3;j++)bush(q,28.534+j*.943,.143,-8.381,.713,R.b(1.149,1.89),R.pick([willow,leaf,fir]),R,l,ruby)
 }
}
const hazel=0x925f40
function yard520Nav(q,nav){
 for(let [x,z,w]of [[10.337,-10.786,3.513],[15.58,-10.817,3.487],[19.219,-11.123,3.891],[24.477,-11.124,3.537]])nav.rect(q,x,z,w,.126,.046)
 for(let [x,z,w]of [[8.631,-9.459,2.63],[17.186,-9.497,3.318],[26.221,-8.943,4.295]])nav.rect(q,x,z,.179,w,.038)
 nav.rect(q,12.873,-4.589,3.92,1.531,.041)
 nav.rect(q,21.081,-8.337,2.721,1.194,.033)
 nav.post(q,19.247,-10.498,.166)
 nav.post(q,10.536,-6.324,.164)
 nav.rect(q,24.053,-9.654,1.733,.778,.041)
}


function slab(q,x,z,w,d,y=.147,c=sand){
 // Broad joints of nearly flush, dark brown aggregate give the paved
 // court a different scale from the sidewalk and the lane at the back.
 q.flat(x,y-.005,z,w,d,mortar,M.AGGREGATE)
 q.flat(x,y,z,w-.091,d-.094,c,M.AGGREGATE)
}
function utility(q,l,x,z){
 const f=q.sub(x,z)
 f.flat(0,.164,0,.511,.323,0x77796b,M.METAL)
 f.flat(0,.167,0,.447,.269,0x688369,M.METAL)
 if(l){
  for(let i=0;i<8;i++)f.flat(-.136+i*.041,.169,-.013,.011,.157,0x516754,M.METAL)
  f.pole(.152,-.044,.169,.012,.026,steel,M.METAL)
 }
}
function cargo(q,l){
 // Small covered cargo bike seen through the break in the courtyard
 // fence. The loose fabric drapes over the bars and the rear carrier.
 const c=0x99a1a1
 if(!l)return
 for(let x of [-.567,.589]){
  q.ring(x,.432,-.021,.284,.287,.044,black,M.MATTE,18,0,tau)
  q.ring(x,.432,0,.259,.267,.019,0x586e78,M.METAL,17,0,tau)
  q.disk(x,.432,.025,.064,.064,lead,M.METAL,8)
  if(l===2)for(let j=0;j<12;j++)q.pipe([x,.432,.01],[x+cos(j*pi/6)*.274,.432+sin(j*pi/6)*.269,.019],.005,lead,M.METAL,.004,4)
 }
 q.pipe([.579,.428,0],[.398,1.037,0],.037,0x3c4a61,M.METAL,.024,6)
 q.pipe([.386,1.031,-.326],[.386,1.031,.266],.024,black,M.METAL)
 q.pipe([.117,.437,.042],[.142,.134,.215],.017,lead,M.METAL)
 for(let s of pair){
  let points=[[-.934,.659],[-.699,.996],[-.234,1.093],[.037,.912],[.405,1.119],[.537,.849]]
  let P=(a,b,d)=>q.p(a,b,d*s)
  for(let j=1;j<points.length;j++){
   let [x,y]=points[j-1],[X,Y]=points[j]
   q.b.quad(P(x,y,.003),P(X,Y,.003),P(X,Y-.112,.329),P(x,y-.116,.318),c,M.FABRIC)
   q.b.quad(P(x,y-.118,.318),P(X,Y-.11,.329),P(X,.479+.041*sin(j),.387),P(x,.479+.041*sin(j-1),.379),tint(c,j%2?.928:.876),M.FABRIC)
  }
 }
}
function centralCourt(q,l){
 // West passage bends around the surveyed trunk instead of erasing it.
 let R=rng(51904)
 q.flat(5.651,.119,-10.38,21.604,4.392,soil,M.SOIL)
 q.flat(14.172,.123,-7.411,11.236,5.824,soil,M.SOIL)
 q.flat(20.284,.12,-5.814,7.969,8.129,soil,M.SOIL)
 q.flat(16.969,.124,-11.475,15.99,3.517,soil,M.SOIL)
 for(let j=0;j<5;j++)slab(q,-4.792+2.052*j,-10.836,2.052,1.406,.145,j%2?sand:0xbba895)
 slab(q,5.267,-10.768,1.994,1.542,.144)
 slab(q,7.196,-10.47,1.914,1.711,.145)
 slab(q,8.995,-9.897,1.688,2.843,.147)
 for(let j=0;j<3;j++)slab(q,9.071+1.731*j,-9.176,1.737,1.486,.159)
 for(let j=0;j<4;j++)slab(q,9.076+1.856*j,-7.597,1.851,1.737,.148,j%2?sand:0xbaa68f)
 slab(q,11.758,-6.074,1.974,1.281,.149)
 slab(q,13.779,-6.235,2.098,1.596,.15)
 for(let j=0;j<3;j++){
  slab(q,16.499+j*1.938,-7.538,1.923,1.786,.147,0xc2ab91)
  slab(q,16.572+j*1.938,-5.829,1.952,1.577,.146)
 }
 slab(q,19.268,-4.182,2.401,1.692)
 slab(q,21.359,-4.057,1.799,1.951,.148,0xb49d86)
 slab(q,22.9,-4.225,1.21,1.656,.15)
 slab(q,23.236,-6.221,1.376,2.283,.144)
 for(let j=0;j<3;j++)slab(q,14.088,-9.412-j*1.637,1.639,1.639,.153,0xbba68c)
 for(let j=0;j<3;j++)slab(q,12.344+j*1.789,-14.271,1.779,1.956,.147)
 // Small side entrance by 907, and a separate opening to the narrow
 // drive between 907 and the gabled north wall of 917.
 slab(q,18.917,-9.464,2.038,1.978)
 slab(q,20.804,-9.394,1.741,1.362,.153)
 slab(q,22.634,-9.446,1.919,1.202,.147)
 slab(q,24.349,-9.547,1.593,1.866,.152)
 utility(q,l,12.159,-6.338)
 utility(q,l,18.259,-4.729)
 for(let [x,z]of [[13.701,-6.092],[20.631,-7.276],[8.741,-8.279]]){
  q.pole(x,z,.156,.013,.121,0xa39a8a,M.METAL,.121,10)
  q.pole(x,z,.172,.007,.077,steel,M.METAL,.077,9)
  if(l===2)for(let i=-2;i<3;i++)q.flat(x+.018*i,.18,z,.011,.089,black,M.METAL)
 }
 // Twin fence lines and a narrower gate around the rear patio on 907.
 cedarGate(q.sub(18.859,-9.019),l,2.622,1.263,oak)
 cedarGate(q.sub(20.87,-8.99),l,1.389,1.239,cedar,true)
 cedarGate(q.sub(21.519,-9.831,-h),l,1.847,1.293,oak)
 cedarGate(q.sub(17.446,-10.535,h),l,3.077,1.268,cedar)
 cedarGate(q.sub(11.619,-12.98),l,3.407,1.375,oak)
 if(l){
  cargo(q.sub(22.014,-9.959,-1.71),l)
  spreadingFern(q.sub(9.682,-5.694),l,2.141,91312)
  spreadingFern(q.sub(9.154,-6.041),1,1.364,91313)
  gardenTree(q,16.024,-5.593,4.494,1.726,0x914825,91344,l,0,true)
  gardenTree(q,22.76,-2.953,3.229,1.561,0x977224,91544,l,0,true)
  gardenTree(q,17.432,-8.897,3.918,1.747,0xad5435,91546,l,0,true)
  // Low information pedestal in front of the fern, and utility boxes at
  // the transition between the stucco and the horizontal boards.
  let info=q.sub(11.326,-9.584,-.681)
  info.box(0,.587,0,.072,.887,.077,lead,M.METAL)
  info.beam([0,1.067,-.124],[0,.964,.116],.057,.336,white,M.METAL)
  for(let i=0;i<3;i++){
   let pos=q.sub(8.474,-4.724-i*.336,-h)
   pos.box(.048,1.36,.151,.193,.359,.244,cream,M.METAL)
   pos.disk(.047,1.45,.283,.071,.071,lead,M.METAL,9)
   pos.box(.072,.723,.119,.034,1.132,.033,steel,M.METAL)
  }
  for(let [x,z,w,d,c]of [[12.172,-10.925,2.613,2.684,fir],[5.412,-9.245,3.023,.962,leaf],[6.817,-12.045,2.799,.616,moss],[16.137,-4.809,2.619,.877,willow],[22.419,-2.668,1.941,1.041,fir],[13.21,-15.369,3.453,.509,leaf],[18.071,-3.512,1.197,.691,leaf]]){
   border(q.sub(x,z),l,w,d,R.b(.431,.901),c,R.pick([0,0,ruby,pale]),R()*41167)
  }
  for(let j=0;j<42;j++){
   let p=R.pick([[12.619,-6.432],[10.724,-6.141],[15.827,-5.281],[21.564,-3.23],[11.186,-10.079]])
   tuft(q,p[0]+R.b(-.551,.513),.136,p[1]+R.b(-.367,.472),R.b(.241,.697),R.b(.264,.465),R.pick([moss,leaf,pale,willow]),R)
  }
 }
}
function courtRails(q,nav){
 nav.rect(q,18.851,-9.019,2.622,.138,.051)
 nav.rect(q,20.87,-8.99,1.389,.134,.048)
 nav.rect(q,21.519,-9.831,.163,1.848,.041)
 nav.rect(q,17.446,-10.535,.143,3.077,.039)
 nav.rect(q,11.606,-12.98,3.443,.15,.036)
 nav.rect(q,22.014,-9.959,.862,1.798,.037)
 nav.post(q,9.682,-5.694,.456)
 nav.post(q,9.154,-6.041,.177)
 nav.post(q,16.024,-5.593,.177)
 nav.post(q,22.76,-2.953,.174)
 nav.post(q,17.432,-8.897,.175)
 nav.post(q,11.326,-9.584,.101)
}
function drive(q,l,n){
 // The lane is level with the accessible driveway. It reaches all four
 // doors between the townhouse wings and the neighbouring tree screen.
 let R=rng(n*371)
 const z=n?-14.132:-9.434,Z=n?11.108:9.339
 const x=n?34.86:34.496,w=n?7.184:6.417
 let N=n?11:8
 let p=q.sub(x,z)
 pave(p,w,Z-z,.146,gravel,M.AGGREGATE,N)
 q.flat(x,.149,z+(Z-z)*.505,.044,Z-z-.084,0x8b8377,M.CONCRETE)
 if(!n){
  q.flat(28.794,.144,-9.516,6.845,3.394,gravel,M.AGGREGATE)
  for(let j=0;j<3;j++)q.flat(25.924+j*2.081,.149,-9.522,.043,3.291,asphalt,M.CONCRETE)
  q.flat(27.681,.132,10.155,14.127,1.27,gravel,M.GRAVEL)
 }
 for(let i=0;i<=N;i+=2){
  let t=z+(Z-z)*i/N
  if(l){
   q.flat(x+.23,.153,t+.074,.292,.271,brown,M.METAL)
   for(let j=0;j<6;j++)q.flat(x+.13+.04*j,.157,t+.068,.013,.216,black,M.METAL)
  }
 }
 for(let j=0;j<3;j++)cart(q.sub(x+w*.5-.617,Z-2.321-j*.711,h-.033),l,[0x3e5054,0x3f5145,0x383f42][j])
 if(n){
  // Set back a few ivory-painted battens among the garden trees.
  for(let k=0;k<3;k++){
   let r=q.sub(38.467,-7.691+k*7.044,-h)
   cedarGate(r,l,6.962,1.858,cedar)
   if(l)border(q.sub(38.018,-7.124+k*7.116,h),l,6.591,.698,1.771,leaf,0,R()*40917)
  }
 }else{
  cedarGate(q.sub(37.72,.022,-h),l,19.122,1.793,oak)
  if(l){
   for(let j=0;j<5;j++)border(q.sub(37.352,-7.281+j*3.372,h),l,3.29,.703,1.527,willow,0,91703+j)
   border(q.sub(20.02,9.838),l,4.551,1.169,.964,leaf,ruby,91599)
  }
 }
}
function northCourt(b,r,l,nav){
 const q=new Frame(b,526.387,584.415,.019)
 twinWest(q,l,nav,903)
 if(nav){
  yard520Nav(q,nav)
  nav.rect(q,38.467,-.664,.163,20.762,.036)
  nav.rect(q,37.882,8.018,.655,2.113,.035)
  nav.rect(q,21.081,9.778,2.989,1.178,.048)
  return
 }
 unit518(q,l)
 pair520(q,l)
 yard520(q,l)
 drive(q,l,true)
}
function southCourt(b,r,l,nav){
 const q=new Frame(b,526.768,605.335,.022)
 twinWest(q,l,nav,909)
 if(nav){
  courtRails(q,nav)
  nav.rect(q,12.951,-4.842,2.915,1.455,.039)
  nav.rect(q,19.873,-2.449,2.354,1.328,.046)
  nav.rect(q,37.721,.022,.148,19.122,.037)
  nav.rect(q,37.097,6.217,.628,2.243,.035)
  for(let [x,z]of [[12.665,4.233],[22.748,7.423],[28.046,8.487]])for(let s of pair)nav.post(q,x+s*((x<15?3.177:x>26?5.257:4.331)*.5-.134),z+1.993,.12)
  return
 }
 unit913(q,l)
 unit915(q,l)
 wing917(q,l)
 centralCourt(q,l)
 drive(q,l,false)
}
export const channingCourt={50769:northCourt,56022:southCourt}

