// Castilleja, Mariposa and the last gardens before the railway.
import {M,pi,rng,tint} from './palette.js'
import {sash,pediment,skirt} from './carpentry.js'
import {sconce} from './woodwork.js'
import {bush} from './garden.js'
import {survey,snow,bronze,windows,drains,stack,panelDoor,archDoor,garage,casement,fanlight} from './palySouthShell.js'

const butter=0xe4ca9a,taupe=0x997e5f,coffee=0x554336

// A long canopy links the rear wing to the garden gate on Castilleja.
// The gate and paving are part of the yard so the drive meets the curb.
function carport(s){
 const {q,l,trim}=s,f=q.sub(-6.212,8.242,pi/2)
 f.box(0,2.609,.264,5.83,.214,5.802,0xc8b6a2,M.GRAVEL)
 f.box(0,2.712,.262,5.915,.079,5.875,0xc6bfb5,M.METAL)
 for(const u of [-2.642,2.642]){
  f.box(u,1.327,2.928,.171,2.495,.179,trim,M.PLANK)
  f.box(u,2.39,.26,.187,.224,5.793,trim,M.PLANK)
  if(l){
   f.box(u,1.321,-2.273,.167,2.477,.174,trim,M.PLANK)
   f.beam([u,1.852,2.914],[u,2.354,2.393],.082,.103,trim,M.PLANK)
  }
 }
 if(l)for(let j=0;j<10;j++)
  f.box(0,2.46,j*.602-2.368,5.744,.116,.067,trim,M.PLANK)
 const g=q.sub(-.132,6.573)
 g.box(0,2.631,0,6.138,.162,3.226,0xccbcac,M.GRAVEL)
 for(let k of [-1,1])g.box(k*2.896,1.361,1.423,.122,2.513,.124,trim,M.PLANK)
}

const sixtyTwo=survey(49899,[0xd3b897,0xd4c3a9,0x967154,.349],s=>{
 const {F,q,l,trim,color,base}=s,f=F[0],bronze=0x6b5946
 // A deep raised belt follows the horizontal step at the upper floor.
 for(const i of [0,2,3,4,8,9,19,20,21]){
  const t=F[i],w=i===0?5.358:t.w+.052,X=i===0?-1.028:0
  t.box(X,2.995,.069,w,.109,.169,taupe,M.STONE,29)
  if(l){
   t.box(X,3.08,.05,w,.054,.152,tint(trim,.973),M.STONE,29)
   t.box(X,2.923,.048,w,.055,.12,bronze,M.PLANK,29)
  }
 }
 casement(f,-1.208,1.639,.014,2.63,1.517,4,3,trim,l,0x8d9b91)
 casement(f,-1.216,4.182,.011,1.343,1.266,2,3,bronze,l)
 f.box(-1.21,.802,.074,2.942,.123,.195,taupe,M.STONE)
 // The porch turns away from Churchill below the western side of the hip.
 panelDoor(f,2.55,base,.992,1.974,0x5b4733,trim,l,3)
 skirt(f,2.533,2.643,2.296,1.432,-.119,.461,s.shingles,trim,l)
 for(const x of [1.403,3.611]){
  f.box(x,1.182,1.273,.174,2.193,.173,color,M.STUCCO)
  f.box(x,.455,1.273,.309,.613,.343,taupe,M.STONE,31)
  f.box(x,.798,1.273,.346,.094,.369,trim,M.STONE)
 }
 sconce(f,1.788,1.998,.022,l)
 windows(s,[
  [1,1.614,1.656,1.42,2,-1.441,1.596],[2,1.599,2.252,1.448,3,.15],
  [2,4.183,1.635,1.298,2,.108],[3,1.647,1.961,1.384,3,.127],
  [3,4.219,1.862,1.299,3,-.022],[4,1.645,1.25,1.373,1,.106],[4,4.217,1.333,1.239,2,.09],
  [6,1.536,1.66,1.412,2,-.149],[8,4.202,1.592,1.329,2,.069],
  [9,1.525,1.944,1.258,2,-.17],[9,4.299,1.431,1.249,2,-.117],
  [11,1.492,1.323,1.131,2,-2.122,1.813],[12,1.579,1.118,.99,2,.966],
  [14,1.595,1.269,.982,2,-2.777,1.765],[15,1.529,1.539,1.009,2,-2.832,.619,3.337],
  [17,1.545,1.618,1.132,2,-1.725,1.863],[17,4.002,1.173,1.363,2,1.997],
  [19,1.671,1.618,1.399,2,-1.227,1.327],[19,4.174,1.274,1.349,2,-1.325,1.193],
  [20,1.717,1.15,1.328,1,.057],[20,4.146,1.157,1.275,1,.097],
  [21,1.627,1.33,1.347,2,.026],[21,4.193,1.265,1.286,2,.132]
 ],-2,bronze)
 panelDoor(F[12],-1.003,.16,.925,2.076,coffee,trim,l,2)
 stack(q,-3.147,-3.411,7.056,.934,.607,color,l,M.STUCCO,4.894,2)
 stack(q,3.737,-6.615,7.184,.782,.598,color,l,M.STUCCO,5.412)
 if(l)for(const i of [0,2,3,4,19,20,21]){
  const g=F[i],n=Math.floor((i?g.w:4.746)/.518)
  for(let j=0;j<n;j++)g.box(-g.w/2+.292+j*.518,i===0?5.087:5.116,.161,.076,.09,.398,taupe,M.PLANK)
 }
 carport(s)
 drains(s,[-1,1,3,-4,10,-16,18,20],.36,taupe)
},[[8,-.041,coffee]])

const eightySix=survey(49935,[0xe4ddce,0x48382e,0x50463e,.383],s=>{
 const {F,l,base,trim,color}=s,f=F[0]
 // The two diagonals converge beneath the upper light, forming a full V.
 f.box(0,2.944,.063,6.464,.156,.124,trim,M.PLANK)
 casement(f,-1.147,1.781,.012,2.274,1.526,3,4,trim,l,0x6e8079)
 casement(f,.049,4.335,.018,.761,1.301,1,4,trim,l,0x667774)
 for(const u of [-1,1]){
  f.beam([.052,2.972,.056],[u*1.614,4.6,.056],.13,.096,trim,M.PLANK)
  f.box(u*1.602,3.774,.051,.115,1.741,.089,trim,M.PLANK)
  f.beam([.05,6.343,.256],[3.283*u,2.864,.256],.132,.13,trim,M.PLANK)
  if(l)f.beam([.05,6.148,.071],[3.137*u,2.823,.071],.092,.081,trim,M.PLANK)
 }
 archDoor(f,1.917,base,1.179,2.263,0x563927,0xc2af94,l,M.STONE,true)
 sconce(f,1.011,2.214,.011,l)
 f.box(-1.158,.952,.06,2.526,.119,.189,0xbdb39f,M.STONE)
 casement(F[2],.172,1.712,.02,1.163,1.268,2,4,trim,l)
 stack(F[3],-3.257,.195,7.157,.938,.77,color,l,M.STUCCO,.154,0)
 if(l){
  F[3].box(-3.258,7.286,.188,.743,.255,.596,0xa68364,M.BRICK)
  F[3].box(-3.258,7.457,.188,.926,.081,.727,bronze,M.METAL)
 }
 windows(s,[
  [3,1.698,1.446,1.411,2,-.56,3.762],[3,4.452,1.02,1.123,1,1.618,4.894],
  [4,1.665,1.642,1.437,2,-3.447,2.617],[4,4.378,1.357,1.187,2,-2.619,.983],
  [5,1.769,1.662,1.506,2,-4.633,.637,4.875],[5,4.425,1.277,1.281,2,-2.857,.513,2.163]
 ],-2,trim)
 drains(s,[1,3,4,-6],.276,trim)
},[[4,-.67,coffee],[5,-1.674,coffee]])

const garage86=survey(49858,[0xdad3c5,0x7a6653,0x62574e,.163],s=>{
 garage(s.F[0],.159,3.546,1.946,0x9c886d,s.trim,s.l)
 windows(s,[[1,1.493,1.313,.721,2,.641],[2,1.374,1.341,.769,2,-1.22],[5,1.419,.988,.684,1,-1.462]])
 panelDoor(s.F[3],-.069,.168,.864,1.978,coffee,s.trim,s.l,2)
 drains(s,[-1,3,-6])
})

// Plaster oriels on timber corbels. The side toward Mariposa gets two
// shallow projecting gables, only one of which has a semicircular light.
function oriel(s,f,x,w,lo,head,depth,fan){
 const {l,color,trim,shingles}=s,t=f.sub(x,depth)
 t.box(0,(lo+head)*.5,-depth*.5,w,head-lo,depth,color,M.STUCCO)
 pediment(t,0,head,.064,w+.369,w*.158,depth+.924,trim,color,shingles,l,M.STUCCO)
 const n=fan?4:2
 for(let j=0;j<n;j++){
  const u=w*(j/(n-1)-.5)*.81
  t.box(u,lo-.113,-depth*.44,.127,.214,depth*.961,trim,M.PLANK)
  if(l)t.beam([u,lo-.429,-depth],[u,lo-.161,-.186],.122,.113,trim,M.PLANK)
 }
 if(fan){
  const y=head-.553
  sash(t,0,y-.606,.01,1.173,1.192,1,trim,l,0,0x93a6a4,false)
  for(const u of [-1,1])sash(t,u*.882,y-.611,.013,.423,1.189,1,trim,l,0,0x92a3a3,false)
  fanlight(t,0,y+.045,.008,1.138,trim,l)
 }else sash(t,0,(lo+head)*.5+.097,.013,1.093,1.389,1,trim,l,1,0x8b9b9a)
}

const ninetyTwo=survey(49857,[0xd7b99a,snow,0x907b65,.298],s=>{
 const {F,l,trim,color,base,q}=s,f=F[0],a=F[7],g=F[5]
 // Churchill looks onto the lower garden wing. The upper window is in the
 // cross gable behind its roof, with a second fanlight over the sash.
 sash(f,-2.561,1.764,0,1.668,1.578,2,trim,l,1)
 for(const x of [.662,3.147])sash(f,x,1.603,0,1.901,1.346,2,trim,l,1)
 const upper=q.sub(1.517,-8.659,pi)
 upper.box(0,4.862,-.266,3.354,1.813,.592,color,M.STUCCO,29)
 pediment(upper,0,5.658,.129,3.856,.582,1.897,trim,color,s.shingles,l,M.STUCCO)
 sash(upper,0,4.658,.073,1.238,.887,1,trim,l,0,0x8a9b97,false)
 for(const x of [-.94,.94])sash(upper,x,4.658,.073,.473,.887,1,trim,l,0,0x899b9a,false)
 fanlight(upper,0,5.164,.069,1.212,trim,l)
 stack(q,-2.804,-4.336,6.518,.782,.642,color,l,M.STUCCO,2.813)
 // Main entrance, corner bay over the passage, garage and flower box.
 oriel(s,a,-2.504,2.117,3.021,5.46,.599,false)
 oriel(s,a,2.119,3.531,3.12,5.91,.837,true)
 archDoor(a,-2.561,base,1.304,2.413,0x573c31,0xc2a88b,l,M.STUCCO)
 sconce(a,-3.549,2.124,.039,l)
 sash(a,-.63,1.621,0,1.107,1.384,1,trim,l)
 sash(a,1.989,1.787,0,1.614,1.331,2,trim,l)
 sash(a,-.565,4.353,0,.699,1.063,1,trim,l)
 sash(a,4.67,4.255,0,.71,1.218,1,trim,l)
 a.box(-5.189,3.967,.147,1.979,2.375,.354,color,M.STUCCO,29)
 sash(a,-5.317,4.247,.345,.663,1.406,1,trim,l)
 a.box(1.998,.963,.267,1.914,.328,.513,0x564032,M.PLANK,29)
 if(l){
  const r=rng(9292)
  for(let j=0;j<5;j++)bush(a,1.31+.348*j,1.09,.279,.217,.293,0x5d7437,r,l,0xbe453b)
 }
 garage(g,.04,3.806,2.123,0xd7d3c9,trim,l)
 sash(g,.133,3.61,0,1.93,1.218,2,trim,l)
 windows(s,[
  [1,1.739,1.592,1.348,2,-1.436,1.124],[2,1.631,1.155,1.172,1,.034],
  [3,1.569,1.673,1.319,2,-5.054,-1.601,3.227,5.339],[3,3.707,1.446,1.057,2,3.319],
  [4,1.552,1.411,1.327,2,-2.327,1.462],[4,3.544,1.56,1.19,2,-1.74,1.739],
  [9,1.682,1.081,1.236,1,-.104]
 ])
 drains(s,[-1,1,4,5,-6,-8,8],.253,trim)
},[[3,.72,coffee]])

// The 1920s garage at 96 was converted into a house. Preserve the tall
// steel openings, tiled skirt, substantial flat deck and separate rooflights.
function factoryWindow(f,x,l,w=2.064,h=2.621,y=2.298){
 const t=f.sub(x,0),metal=0x706c62
 t.box(0,y,.053,w+.148,h+.145,.125,0xd8bea5,M.STUCCO,29)
 casement(t,0,y,.123,w,h,3,3,metal,l,0x929d97,h*.391)
 t.box(0,y-h*.5-.116,.102,w+.201,.093,.219,0xcdb69f,M.STONE)
 if(l===2){
  // The horizontal rails of the transoms continue into the returns.
  t.box(0,y+h*.5+.075,.103,w+.21,.072,.171,0xbfa68d,M.STONE)
  for(let k=0;k<3;k++){
   const X=(k-1)*w/3
   t.front(X,y+.089,.196,w*.299,.019,tint(metal,.891),M.METAL)
  }
 }
}

function skylights(q,l){
 const frame=0xc9c6bb,glass=0x909b9d
 q.flat(-.09,6.014,5.05,23.624,11.17,0xd8d1c3,M.GRAVEL)
 q.flat(6.037,5.931,-5.241,11.507,9.139,0xdbd6cc,M.GRAVEL)
 for(const [x,z,w,d,y] of [
  [4.72,-6.14,1.91,2.74,5.934],[9.31,-6.14,1.91,2.74,5.934],[9.31,3.18,1.91,2.74,6.015],
  [-7.261,-.003,2.066,.616,6.015],[-7.253,4.168,2.066,.616,6.015],[-7.281,8.222,2.066,.616,6.015]
 ]){
  const t=q.sub(x,z,0,y)
  t.box(0,.127,0,w+.151,.248,d+.131,frame,M.METAL,31)
  t.flat(0,.262,0,w,d,glass,M.GLASS)
  if(l){
   for(let u of [-1,1])t.box(u*w*.488,.272,0,.062,.075,d+.069,frame,M.METAL,31)
   const n=d>2?5:1
   for(let j=0;j<=n;j++)t.box(0,.272,d*(j/n-.5),w,.083,.084,frame,M.METAL,31)
  }
 }
 for(const [x,z] of [[-2.115,6.446],[4.983,3.286],[6.871,-1.384]]){
  const y=z<0?5.918:5.997
  q.box(x,y+.382,z,1.1,.751,.922,0xa49e91,M.METAL,31)
  q.box(x,y+.759,z,1.218,.108,1.001,0xc5bfb3,M.METAL,31)
  if(l)for(let j=0;j<6;j++)q.front(x,y+.152+j*.079,z+.467,.929,.049,0x65645d)
 }
}

const ninetySix=survey(49856,[0xe8cbb4,0xe1ceb6,0xb46541,.15,M.STUCCO,M.TILE],s=>{
 const {F,l,q,trim,color}=s,f=F[3]
 for(const x of [-4.286,4.276])factoryWindow(f,x,l,2.075,2.594,2.473)
 // A flush service door and inset, three-part high transom.
 f.box(.048,1.943,.072,1.274,3.765,.182,0xc9af96,M.STUCCO,29)
 f.front(.048,1.322,.173,1.077,2.301,0xb7ac98,M.PLANK)
 f.box(.048,.267,.183,1.061,.179,.054,0x898678,M.METAL)
 f.box(.048,2.526,.211,1.124,.23,.167,0x6e8377,M.METAL)
 f.box(.048,2.669,.273,1.263,.096,.317,0x758e82,M.METAL)
 casement(f,.048,3.216,.18,1.088,.984,1,1,0x6d7363,l,0x8a9e9d)
 for(const x of [-2.012,2.093])f.box(x,2.297,.053,.168,4.277,.151,tint(color,.973),M.STUCCO,29)
 if(l){
  f.box(-.317,1.198,.228,.054,.269,.047,bronze,M.METAL)
  f.box(.414,1.816,.201,.291,.051,.047,0x85795d,M.METAL)
  sconce(f,-.967,1.947,0,l)
  sconce(f,3.925,4.035,0,l)
  for(const x of [-2.014,2.093])f.box(x,4.379,.074,.289,.127,.249,trim,M.STUCCO)
 }
 // The L-shaped terrace is bounded by the original long windows.
 for(const [i,list] of [[0,[-5.249,-1.764,1.632,5.073]],[1,[-2.969,.281,3.096]],
  [2,[-4.029,-.531,4.109]],[4,[-11.08,-7.43,-3.606,1.094,4.761,8.712,11.54]],
  [5,[-9.469,-5.385,-1.661,2.042,5.992,9.169]]]){
  for(const x of list)factoryWindow(F[i],x,l,i>3?1.79:2.057,i>3?2.127:2.577,2.387)
 }
 panelDoor(F[2],1.739,.207,1.092,2.321,0x87958a,trim,l,3)
 casement(F[2],1.739,3.209,.042,1.185,1.023,2,1,0x656457,l)
 for(const [i,x] of [[4,-1.173],[5,-3.441]])panelDoor(F[i],x,.182,.921,2.266,0xb69e84,trim,l,0)
 // Flat gravel centre bounded by rounded terracotta ridge caps.
 skylights(q,l)
 for(const t of F){
  t.box(0,4.254,.045,t.w+.09,.08,.161,0xd7b797,M.STONE,29)
  if(l)t.box(0,4.31,.067,t.w+.155,.047,.224,trim,M.PLANK,29)
 }
 drains(s,[-1,1,-2,3,4,5,-6],.223,trim)
})

export const churchillEast=[sixtyTwo,eightySix,garage86,ninetyTwo,ninetySix]
