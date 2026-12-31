// El Camino Real to Madrono. The three neighbouring pairs of small units
// have different roof cuts, chimney positions and lengths of porch.
import {M,pi,tint,rng} from './palette.js'
import {sash,skirt} from './carpentry.js'
import {sconce,course} from './woodwork.js'
import {pots} from './garden.js'
import {survey,snow,pearl,bronze,windows,drains,shutters,attic,stack,panelDoor,garage,iron} from './palySouthShell.js'

function porch(f,posts,z,y,base,trim,l){
 const first=posts[0],last=posts.at(-1)
 f.box((last+first)*.5,y-.078,z,last-first+.221,.155,.15,trim,M.PLANK)
 for(let x of posts){
  const q=f.sub(x,z)
  q.box(0,(y+base)*.5,0,.126,y-base,.127,trim,M.PLANK)
  if(!l)continue
  q.box(0,base+.068,0,.16,.136,.164,tint(trim,.866),M.PLANK)
  q.box(0,y-.173,0,.171,.074,.174,trim,M.PLANK)
  for(const side of [-1,1]){
   if(side<0?x===first:x===last)continue
   q.beam([0,y-.564,0],[side*.424,y-.111,0],.08,.086,trim,M.PLANK)
  }
  q.beam([0,y-.664,0],[0,y-.067,-.591],.087,.083,trim,M.PLANK)
 }
}

function slatChair(f,x,z,a,y,l){
 if(!l)return
 const q=f.sub(x,z,a,y),c=0x414640
 q.box(0,.434,0,.592,.067,.536,c,M.PLANK,31)
 for(let k of [-1,1]){
  const u=.258*k
  q.beam([u,.004,-.249],[u,.935,-.321],.044,.046,c,M.PLANK)
  q.box(u,.314,.207,.045,.628,.051,c,M.PLANK)
  q.box(u,.623,-.043,.073,.049,.588,c,M.PLANK)
 }
 q.box(0,.915,-.313,.591,.087,.064,c,M.PLANK)
 if(l===2)for(let j=-2;j<=2;j++)q.beam([j*.095,.456,-.249],[j*.095,.891,-.31],.068,.034,c,M.PLANK)
}

// The El Camino offices wrap three sides of an open court. The projecting
// gables share a long low lintel but turn different ways into the court.
const offices=survey(49847,[0xd0c8b6,0xede8dc,0x82796c,.202],s=>{
 const {F,l,trim,base}=s,f=F[0]
 windows(s,[
  [0,1.387,1.63,1.382,2,-10.83,-7.343,-3.75,8.551],
  [0,1.388,1.133,1.38,1,-.801,3.184],
  [1,1.432,1.538,1.273,2,-10.397,-7.15,-2.91,3.818,7.61,10.82],
  [3,1.36,1.451,1.312,2,-1.871,1.72],
  [4,1.634,1.516,.941,2,-7.933,-4.21,.24,5.01,8.34],
  [6,1.418,2.093,1.208,3,.142],
  [7,1.42,1.326,1.312,2,-5.558,-2.091,3.275,5.427],
  [7,4.13,1.529,1.235,2,-1.636,2.944],
  [8,1.436,1.56,1.345,2,-5.711,-2.974,1.116,5.8],
  [9,1.489,1.478,1.209,2,-5.554,-1.986,1.137,5.643],
  [10,1.471,1.66,1.387,2,-2.946,.119,2.996],
  [11,1.384,1.548,1.321,2,-2.902,1.941],
  [12,1.554,1.129,1.104,1,.383],
  [14,1.536,2.023,1.178,2,-.723],
  [15,1.393,1.538,1.393,2,-8.968,-6.13,-2.607,2.25,5.116],
  [15,1.391,2.278,1.419,3,9.107]
 ],0,trim,0x9ea8a7)
 for(const x of [-9.02,8.46])attic(f,x,2.956,.309,.427,0x89867d,l)
 panelDoor(f,1.074,base,.994,2.024,0xaa8060,trim,l,0)
 sconce(f,.267,1.91,0,l)
 f.box(1.076,2.344,.276,2.977,.116,.757,trim,M.PLANK)
 if(l){
  for(const x of [-.29,2.456])f.box(x,1.246,.51,.112,2.13,.112,trim,M.PLANK)
  // Narrow fixed sidelight and recess for the small wall directory.
  f.front(1.825,1.311,.032,.294,1.762,0x758985,M.WINDOW)
  f.box(-.25,1.232,.081,.32,.405,.092,0x595b52,M.METAL)
  for(let i=0;i<3;i++)f.front(-.25,1.324-.089*i,.131,.272,.059,0xd5c5a2)
  for(const x of [-11.671,-10.016,7.64,9.454])f.box(x,1.392,.051,.051,1.414,.081,trim,M.PLANK)
 }
 drains(s,[-1,1,-4,5,-8,9,-10,11,-16])
},[[1,.417,0x726454],[8,-.796,0x847660],[11,-.666,0x76604a],[15,.098,0x947155]])

const twelve=survey(49846,[0xa7543f,snow,0x64554b,.291],s=>{
 const {F,l,trim,base}=s,f=F[4],g=F[6]
 sash(g,-.016,1.492,0,2.282,1.421,2,trim,l,2)
 attic(g,-.08,3.042,.486,.244,0x874438,l)
 shutters(g,-.016,1.492,2.282,1.421,0x46504a,l,.328)
 panelDoor(f,1.37,base,1,1.968,0x30493f,trim,l,3)
 sash(f,-.761,1.466,0,2.029,1.341,2,trim,l,1)
 porch(f,[-2.22,.518,2.204],1.179,2.42,base,trim,l)
 sconce(f,.526,1.956,0,l)
 windows(s,[
  [3,1.49,1.652,1.243,2,-5.51,-1.05,5.33],[3,1.831,.74,.704,1,1.071],
  [7,1.468,1.448,1.321,2,-5.387,-1.453,2.666,5.773],
  [9,1.566,1.643,1.186,2,-1.682,1.481],[10,1.467,2.469,1.381,3,-.04],
  [14,1.804,1.295,.626,2,.399],[15,1.754,1.325,.775,2,-1.145]
 ])
 garage(F[0],-1.899,4.036,2.115,0xe1dfd5,0xd6d3c1,l)
 stack(F[7],1.616,.047,5.141,.858,.599,0xbb6448,l)
 drains(s,[-5,7,-10,11,-15])
 if(l)pots(f,-2.086,.491,rng(1492),l,.768,0xf0d8a5,base)
},[[3,3.041,0x4f695f]])

const sixteen=survey(49845,[0xc0c5c5,snow,0x746658,.274,M.CLAP],s=>{
 const {F,l,trim,base}=s,f=F[0]
 sash(F[2],-.026,1.524,0,2.488,1.482,2,trim,l,2)
 attic(F[2],.068,3.079,.547,.249,trim,l,4)
 panelDoor(f,1.458,base,1.014,1.986,0xb03e2e,trim,l,2)
 sash(f,-.749,1.516,0,2.201,1.366,2,trim,l,2)
 porch(f,[-2.242,.456,2.202],1.053,2.479,base,trim,l)
 sconce(f,.596,1.912,0,l)
 for(let k=0;k<2;k++)slatChair(f,-1.519+k*.996,.654,k?.069:-.12,base,l)
 stack(F[9],4.147,.13,5.073,1.138,.587,0xa8543b,l)
 if(l){
  F[9].box(4.147,1.12,.185,1.426,2.142,.685,0xa15440,M.BRICK,31)
  F[9].box(4.147,2.228,.194,1.531,.083,.72,0xb66e55,M.BRICK)
 }
 course(F[2],0,0,F[2].w,base,2.506,s.color,l)
 windows(s,[
  [3,1.516,1.562,1.297,2,-6.587,-2.875,1.49,6.25],[3,1.866,.87,.654,1,-.691],
  [5,1.535,1.754,1.402,2,.174],[6,1.445,2.729,1.434,3,.934],
  [7,1.526,1.063,1.184,1,-1.516,1.403],[9,1.494,1.478,1.291,2,-5.77,-1.833,1.814],
  [9,1.886,.738,.656,1,-3.856,6.266]
 ])
 drains(s,[-1,3,-6,-7,-10])
},[[6,-1.891,0x864331]])

const twenty=survey(49843,[0xb7a795,snow,0x695d4f,.316],s=>{
 const {F,l,trim,base}=s,f=F[0],bay=F[2].sub(.055,.24)
 // Three-sided projecting bay with narrow opening lights on the returns.
 bay.box(0,1.457,-.13,2.721,2.687,.27,s.color,M.STUCCO,29)
 sash(bay,0,1.571,.022,2.323,1.461,2,trim,l,2)
 shutters(bay,0,1.571,2.323,1.461,0x435e4e,l,.341)
 bay.box(0,2.612,-.052,2.88,.109,.459,trim,M.PLANK,31)
 if(l)bay.box(0,.718,.06,2.803,.082,.167,trim,M.PLANK,31)
 panelDoor(f,1.472,base,.992,2.031,0xede6d5,trim,l,2)
 sash(f,-.756,1.561,0,2.347,1.436,2,trim,l,2)
 porch(f,[-2.202,2.187],1.203,2.742,base,trim,l)
 f.box(0,2.871,1.183,4.786,.172,.231,trim,M.PLANK)
 sconce(f,.694,2.083,0,l)
 stack(F[9],2.996,.136,5.167,1.047,.661,0xa55a42,l)
 windows(s,[
  [3,1.536,1.558,1.366,2,-6.626,-3.176,.442,3.344,6.893],
  [5,1.557,1.433,1.345,2,-.215],[6,1.58,2.75,1.424,3,.756],
  [7,1.438,1.631,1.175,2,-1.548,1.338],[9,1.521,1.622,1.317,2,-4.946,-1.749,5.549],
  [9,1.848,.881,.724,1,.864]
 ])
 drains(s,[-1,3,-4,7,-8])
},[[6,-2.021,0x657260]])

const twentyFour=survey(49836,[0x9aa7b2,0xf4f2ea,0x76695a,.326],s=>{
 const {F,l,trim,base}=s,f=F[0]
 sash(f,-2.436,1.579,0,2.37,1.398,2,trim,l,1)
 sash(f,2.463,1.578,0,1.937,1.371,2,trim,l,1)
 panelDoor(f,-.164,base,.987,2.043,0xe1ad38,trim,l,0)
 sconce(f,.632,2.017,0,l)
 skirt(f,-1.75,5.556,2.799,1.658,-.074,.352,s.shingles,trim,l)
 porch(f,[-4.321,-1.222,.816],1.394,2.721,base,trim,l)
 if(l){
  f.box(-1.743,2.591,1.395,5.383,.047,.082,tint(trim,.829),M.PLANK)
  for(let j=0;j<7;j++){
   const x=-4.271+j*.817
   f.beam([x,2.669,1.511],[x,3.019,.012],.087,.048,trim,M.PLANK)
  }
  f.box(-.174,1.505,.163,.299,.057,.038,0xaf834b,M.METAL)
  f.box(.657,1.399,.091,.334,.226,.149,0x495951,M.METAL)
  f.box(.657,1.529,.092,.378,.047,.192,0x37433e,M.METAL)
  pots(f,-3.932,.615,rng(2466),l,.953,0xeab4a3,base)
 }
 stack(F[7],4.003,.145,5.341,.983,.619,pearl,l,M.STUCCO)
 windows(s,[
  [1,1.591,1.769,1.443,2,-6.339,-2.623,1.494,5.114],
  [3,1.592,1.343,1.419,2,.183],[4,1.573,2.373,1.432,2,-1.204],
  [5,1.593,1.277,1.392,1,-1.55,1.228],[7,1.543,1.602,1.317,2,-5.787,.832],
  [7,1.838,.794,.756,1,-1.045]
 ])
 drains(s,[-1,1,-2,5,-6])
},[[4,1.882,0x9c713f],[7,-3.636,0x566578]])

const carriage=[
 survey(65430,[0xbcb6a5,pearl,0x776a5d,.181],s=>{
  panelDoor(s.F[0],.46,.184,.991,1.964,0x787266,s.trim,s.l,0)
  sash(s.F[1],-.41,1.52,0,1.107,.737,2,s.trim,s.l)
 }),
 survey(49844,[0xb3bdc3,pearl,0x736658,.19,M.CLAP],s=>{
  garage(s.F[0],.014,4.726,2.162,0xaab9c5,pearl,s.l)
  windows(s,[[1,1.624,1.243,.746,2,-1.385,1.193],[2,1.612,1.713,.711,2,.143]])
  drains(s,[-1,1])
 },[[3,.96,0x879ca8]]),
 survey(49835,[0xabb3ba,snow,0x786b5d,.172],s=>{
  garage(s.F[0],.018,4.817,2.101,0xdee1de,snow,s.l)
  attic(s.F[0],.197,2.979,.451,.217,pearl,s.l,4)
  windows(s,[[4,1.51,1.664,.872,2,-2.139,.971],[5,1.44,1.038,.777,1,-1.255]])
  drains(s,[-1,1,-5])
 },[[2,-.084,0xafb8bc]])
]

// Madrono has a recessed, split-level external gallery. The rear units
// stack over a row of garages opening onto the shared drive to the south.
function gallery(s){
 const {F,l,trim,base,color}=s,f=F[9],paint=0x9e775b,walnut=0x6a4b39
 for(const [x,y] of [[-3.276,1.89],[-3.276,4.443],[3.448,base],[3.448,3.156]]){
  panelDoor(f,x,y,.926,2.012,0x73564a,paint,l,3)
  sconce(f,x+(x>0?-.746:.803),y+1.805,0,l)
 }
 for(const y of [2.57,5.121])sash(f,-1.544,y+.457,0,1.079,1.202,1,paint,l,1)
 for(const y of [1.572,4.417])sash(f,1.879,y,0,1.249,1.413,1,paint,l,1)
 for(const [x,w,y,d] of [[-2.917,3.012,1.89,2.135],[-2.917,3.012,4.443,2.135],[2.827,3.192,3.156,1.358]]){
  f.box(x,y-.117,d*.5,w,.229,d,color,M.STUCCO)
  f.box(x,y-.054,d,w,.104,.1,paint,M.PLANK)
  f.box(x,y-.195,d,w,.072,.088,trim,M.PLANK)
  iron(f,x,d-.067,y,w,l,false)
 }
 f.box(-2.831,1.325,2.059,3.168,2.581,.178,color,M.STUCCO)
 f.box(-2.829,2.633,2.063,3.231,.087,.218,trim,M.STONE)
 for(const [x,z,h] of [[-3.989,2.052,7.015],[-1.489,2.052,7.121],[1.251,1.282,5.863],[4.284,1.279,5.955]]){
  f.box(x,h*.5,z,.121,h,.129,paint,M.PLANK)
  f.box(x,h-.243,z,.187,.111,.185,tint(paint,1.083),M.PLANK)
 }
 for(const y of [1.89,4.443]){
  const rise=y>3?1.287:y-base
  const n=9
  for(let j=0;j<n;j++){
   const x=-1.411+(j+.5)*2.642/n
   f.box(x,y-(j+1)*rise/n-.075,.822,2.642/n+.003,.148,1.111,walnut,M.PLANK)
   if(l)f.box(x+.066,y-(j+1)*rise/n+.008,.822,.203,.035,1.194,tint(walnut,1.276),M.PLANK)
  }
  for(const z of [.286,1.341]){
   f.beam([-1.411,y-.196,z],[1.231,y-rise-.196,z],.178,.088,paint,M.PLANK)
   iron(f,-.09,z,y,2.642,l,false,-rise)
  }
  iron(f.sub(-1.41,1.75,pi/2),0,0,y,.739,l,false)
 }
 // Timber screens flank the recessed stair.
 for(const x of [-.867,.841]){
  f.box(x,3.009,.174,.096,5.762,.097,paint,M.PLANK)
  if(l)for(let j=0;j<5;j++)f.box(x,1.099+j*.983,.177,.135,.096,.114,walnut,M.PLANK)
 }
}

const madrono=survey(49834,[0xe3cda6,0xc8ad86,0x897056,.316],s=>{
 const {F,l,color,trim}=s,f=F[0],a=F[11],rose=0xb38369
 const leaf=0x284538
 // A tall smooth chimney splits the short corner balcony from the awning.
 stack(f,-3.244,.19,7.368,1.229,.799,color,l,M.STUCCO,.092,0)
 f.box(-3.24,7.427,.19,1.348,.122,.839,tint(color,.885),M.STONE,31)
 stack(F[7],-.56,.168,8.716,1.019,.743,color,l,M.STUCCO,.112,0)
 for(const y of [1.632,4.514]){
  sash(f,1.135,y,0,3.487,1.438,3,rose,l,2)
  sash(f,4.812,y,0,.91,1.359,1,rose,l,1)
  sash(f,-4.827,y,0,1.151,1.71,1,rose,l,1)
 }
 shutters(f,1.135,4.514,3.487,1.438,0xc19170,l,.321)
 f.box(.581,2.882,.078,6.507,.181,.222,trim,M.PLANK)
 skirt(f,.526,6.041,2.355,1.664,.015,.536,leaf,leaf,l,M.FABRIC)
 f.box(.526,2.251,1.622,6.045,.179,.091,leaf,M.FABRIC)
 if(l){
  for(let j=0;j<20;j++){
   const x=-2.49+.3018*(j+.5)
   f.beam([x,2.363,1.666],[x,2.902,.011],.013,.019,tint(leaf,1.239),M.FABRIC)
   f.disk(x,2.171,1.673,.151,.071,leaf,M.FABRIC,9)
  }
  for(let x of [-2.295,3.354])f.beam([x,1.934,.029],[x,2.259,1.556],.043,.043,bronze,M.METAL)
 }
 f.box(-4.886,3.067,.516,1.968,.173,1.072,rose,M.PLANK)
 iron(f,-4.885,1.024,3.155,1.946,l,true)
 iron(f.sub(-3.919,.51,pi/2),0,0,3.155,1.029,l,true)
 course(a,0,0,a.w,.34,5.622,color,l,.189)
 a.box(.566,3.06,.621,5.905,.193,1.24,rose,M.PLANK)
 iron(a,.566,1.197,3.155,5.871,l,true)
 iron(a.sub(-2.318,.585,pi/2),0,0,3.155,1.175,l,true)
 for(const x of [-2.13,-.578,1.019,2.573])a.beam([x,2.246,.014],[x,2.995,1.131],.099,.119,trim,M.PLANK)
 for(const y of [1.589,4.497])sash(a,.464,y,.034,3.102,1.893,3,rose,l,2)
 // Broad dark frame around the original metal casements.
 for(let j=0;j<3;j++){
  garage(F[6],(j-1)*3.245,2.976,1.969,0xe4d9c5,trim,l)
  for(const y of [3.536,5.935])sash(F[6],(j-1)*3.23,y,0,j===1?2.711:1.678,1.324,j===1?3:2,0x837264,l,2)
 }
 for(const x of [-4.955,-1.617,1.617,4.955])F[6].box(x,2.237,.176,.237,.297,.398,trim,M.PLANK)
 for(const x of [1.494,-1.868])for(const y of [3.406,5.91])sash(F[7],x,y,0,1.083,1.336,1,0x857362,l,1)
 windows(s,[
  [1,1.548,1.954,1.537,2,-1.844,1.923],[1,4.492,1.941,1.482,2,-1.844,1.923],
  [2,1.571,1.217,1.391,1,-1.221,1.221],[2,4.508,1.217,1.391,1,-1.221,1.221],
  [3,1.701,1.668,1.354,2,.066],[3,4.718,1.561,1.364,2,.066],
  [4,3.589,1.221,1.037,1,.119],[4,6.011,1.221,1.037,1,.119],
  [5,3.536,1.659,1.31,2,-2.28,1.419],[5,5.976,1.654,1.31,2,-2.28,1.419]
 ],1,rose)
 gallery(s)
 if(l){
  F[7].box(-2.489,1.257,.086,.549,1.813,.183,0x81877b,M.METAL)
  for(let j=0;j<4;j++)F[7].disk(-2.493,.758+.329*j,.182,.088,.088,0xb2ad9f,M.METAL,8)
  for(const x of [-3.766,-1.831,2.121])pots(F[9],x,x<0?1.536:1.113,rng(131+x*245),l,.814,x<0?0xf4d99d:0xc75e4c,x<0?4.444:3.157)
 }
 drains(s,[1,-6,-7,7,8],.402,rose)
})

export const churchillWest=[offices,twelve,sixteen,twenty,twentyFour,madrono,...carriage]
