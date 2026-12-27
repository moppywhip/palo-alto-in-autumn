import {Frame} from './mesh.js'
import {pi,TAU,min,max,abs,round,ceil,floor,tint,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {iron} from './millwork.js'
import {pots,bush,tuft} from './garden.js'
import {lantern} from './laneDetails.js'

import {shingleHip} from './laneTwin.js'
import {gable} from './lanePerry.js'
import {woodenSash,paintedDoor,pickets,steps} from './laneCottage.js'

// The three houses just south of Lytton have different street elevations,
// porches and roof structures. Local X runs south down Kipling.
const white=0xf2ede6,chalk=0xe5e2dd,deep=0x393f49,porchGray=0x88898b,
 green=0x759187,moss=0x517466,cedar=0x6d5041,stone=0xb4afa7,clay=0x9b4939,
 powder=0xb5c3d9,dusk=0x4a5b74,navy=0x404d63,smoke=0x695e58,
 sky=0xa4c4dd,cornflower=0x6192b8,slate=0x4d494a

export function base(q,w,d,h,skin,m=M.CLAP,edge=white,plinth=.811){
 q.box(0,(h+plinth)/2,-d/2,w,h-plinth,d,skin,m)
 q.box(0,plinth/2+.071,-d/2,w+.022,plinth-.131,d+.028,tint(skin,.841),M.CLAP)
 q.box(0,plinth+.049,-d/2,w+.123,.116,d+.122,edge,M.PLANK)
 q.box(0,h-.108,-d/2,w+.126,.209,d+.116,edge,M.PLANK)
 for(let x of [-1,1])for(let z of [0,1])q.box(x*w/2,(h+plinth)/2,-z*d,.139,h-plinth,.144,edge,M.PLANK)
}
export function scallops(q,l,w,b,h,c){
 if(!l)return
 let R=rng(b*w)
 let N=round(w/(l===2?.183:.283)),step=w/N
 for(let j=0;j<floor(h/.133);j++){
  let y=b+.099+j*.131
  let v=(w/2-.069)*(1-(y-b)/h)
  if(v<.142)continue
  for(let i=-ceil(v/step);i<=ceil(v/step);i++){
   let x=(i+(j%2?.5:0))*step
   if(abs(x)+step*.5>v)continue
   q.disk(x,y,.039-.009*(j%2),step*.482,.058,tint(c,R.b(.796,1.163)),M.PLANK,l===2?8:5)
  }
 }
}
export function rail(q,l,w,b,t,c=white){
 for(let y of [b+.082,t])q.box(0,y,0,w,.091,.128,c,M.PLANK)
 if(l){
  let n=round(w/.131)
  for(let j=0;j<n;j++)q.box(((j+.5)/n-.5)*w,(b+t)/2,0,.056,t-b,.065,c,M.PLANK)
 }
}
export function pillar(q,l,b,t,c){
 q.pole(0,0,b,t-b,.138,c,M.PLANK,.107,12)
 q.box(0,b+.049,0,.339,.109,.339,c,M.PLANK)
 q.box(0,t-.082,0,.311,.157,.302,c,M.PLANK)
 if(l)for(let [h,r] of [[b+.161,.156],[t-.233,.146],[t-.171,.183]])q.pole(0,0,h,.059,r,c,M.PLANK,r,10)
}
export function spindle(v,l,w,h,c){
 v.box(0,h-.11,0,w,.227,.141,c,M.PLANK)
 v.box(0,h-.21,0,w+.12,.053,.214,tint(c,.879),M.PLANK)
 if(l===2){
  let n=round(w/.151)
  for(let i=0;i<n;i++)v.box(w*((i+.5)/n-.5),h-.141,.1,.064,.098,.128,c,M.PLANK)
 }
}
export function windows(q,l,spec,c=white){
 for(let [x,y,w,h,n,g] of spec)woodenSash(q,l,x,y,w,h,n,g,c)
}
function smith(b,r,l){
 let q=new Frame(b,438.631,-124.403,pi/2+.008)
 // Norris H. Smith house. The upper front wall sets back behind the
 // broad classical verandah and a fish-scale gable returns above it.
 let p=q.sub(0,-1.808)
 base(p,8.719,12.956,7.067,green,M.CLAP,white,.971)
 p.box(0,3.965,-6.487,8.903,.166,13.137,chalk,M.PLANK)
 p.box(0,6.706,.033,8.856,.127,.138,white,M.PLANK)
 shingleHip(p.sub(0,-6.542),l,9.312,13.893,7.142,2.911,slate,white,5.146)
 let v=p.sub(1.224,.338)
 gable(v,l,4.806,4.119,7.211,2.071,smoke,moss,white)
 scallops(v,l,4.443,7.328,1.841,green)
 v.box(0,7.794,.102,.944,.563,.145,0x4d675f,M.PLANK)
 for(let i=0;i<5;i++)v.box(0,7.592+.095*i,.197,.793,.032,.067,0x658179,M.PLANK)
 v.box(0,7.475,.169,1.128,.103,.386,0x595b54,M.PLANK)
 for(let x of [-.369,.369])v.beam([x,7.222,.036],[x,7.492,.319],.076,.091,0x514841,M.PLANK)
 let d=p.sub(1.217,.134)
 d.box(0,5.414,-.034,4.109,3.131,.158,green,M.CLAP)
 for(let x of [-2.026,2.025])d.box(x,5.464,.062,.139,3.139,.173,white,M.PLANK)
 spindle(d.sub(0,.084),l,4.239,7.046,white)
 woodenSash(d.sub(0,.069),l,0,4.514,2.073,1.842,2,0)
 windows(p,l,[[-2.772,4.531,1.126,1.841],[-2.789,1.274,1.357,1.941],[1.476,1.279,1.434,1.959]])
 paintedDoor(p.sub(-.372,.029,0,.967),l,1.137,2.419,0x863830,white,405,1.097)
 p.box(3.378,1.912,.091,.767,.429,.124,0xb18446,M.METAL)
 sign(p,3.388,1.913,.17,.539,.201,'405',white,'Fraunces',547,5)
 let m=q.sub(0,.026)
 m.box(0,.518,-.834,9.277,.887,2.017,chalk,M.CLAP)
 m.box(0,.965,-.824,9.457,.095,2.142,porchGray,M.PLANK)
 m.box(0,3.713,-.743,9.783,.202,2.56,white,M.PLANK)
 m.box(0,3.869,-.687,9.833,.159,2.638,chalk,M.PLANK)
 m.box(0,4.014,-.683,9.892,.138,2.717,white,M.PLANK)
 m.b.quad(m.p(-4.901,4.057,.671),m.p(4.901,4.057,.671),m.p(4.415,4.396,-1.936),m.p(-4.415,4.396,-1.936),smoke,M.ROOF)
 for(let s of [-1,1]){
  m.b.tri(m.p(s*4.898,4.058,.673),m.p(s*4.417,4.395,-1.935),m.p(s*4.919,4.061,-1.969),smoke,M.ROOF)
  let t=p.sub(s*4.366,-6.483,-s*pi/2)
  windows(t,l,[[-4.494,1.348,1.172,1.852],[-.809,1.428,1.332,1.689],[2.868,1.416,1.131,1.748],[-4.58,4.602,1.09,1.746],[-.669,4.592,1.324,1.758],[3.838,4.617,1.32,1.708]])
  rail(m.sub(s*4.451,-.936,pi/2),l,1.866,1.032,1.783)
 }
 for(let x of [-4.446,-2.249,-1.073,.547,2.496,4.427])pillar(m.sub(x,.012),l,.991,3.698,white)
 rail(m.sub(-2.725,.021),l,3.363,1.037,1.795)
 rail(m.sub(2.487,.021),l,3.856,1.037,1.795)
 steps(m.sub(-.277,.239),l,1.679,1.009,5,.247,porchGray,white)
 lantern(m,-.294,3.109,-.739,l,.36,deep)
 let a=p.sub(0,-12.989,pi)
 paintedDoor(a.sub(.412,0,0,.955),l,1.031,2.332,0x784439)
 steps(a.sub(.446,.277),l,1.389,.949,4,.272,smoke,white)
 windows(a,l,[[-2.857,1.446,1.317,1.757],[2.771,1.473,1.645,1.721,2],[-2.84,4.666,1.168,1.644],[.151,4.661,1.022,1.649],[2.766,4.675,1.161,1.634]])
 let edge=q.sub(-.157,3.211)
 pickets(edge,l,13.586,1.263,white,7)
 pickets(edge.sub(-6.786,-8.606,pi/2),l,17.219,1.253,white,8)
 for(let x of [-1.033,.728])edge.box(x,.856,.015,.167,1.419,.161,white,M.PLANK)
 q.box(-.058,.109,1.508,13.385,.106,3.291,0x788044,M.GRASS)
 q.box(-.251,.124,2.386,1.592,.095,2.284,0xbbb2a4,M.CONCRETE)
 if(l){
  let R=rng(405)
  for(let s of [-1,1])for(let i=0;i<5;i++){
   let x=s*(1.396+.966*i)
   bush(q,x,.176,1.267,.796,R.b(.781,1.253),R.pick([0x4e6135,0x525935,0x3d5126]),R,l)
   tuft(q,x,.187,2.017,.677,.489,0x687037,R)
  }
  p.box(-4.197,3.524,.216,.066,6.766,.104,white,M.METAL)
  p.box(4.169,3.507,.212,.065,6.758,.092,white,M.METAL)
 }
}

function diamond(q,l,x){
 let p=q.sub(x,.024)
 p.box(0,4.457,.019,.864,.638,.121,dusk,M.PLANK)
 p.front(0,4.457,.092,.689,.474,0x3a4043,M.GLASS)
 if(l)for(let s of [-1,1])for(let j=-1;j<=1;j++){
  const a=min(.342,.385+j*.344),b=max(-.342,-.385+j*.344)
  p.beam([a,4.457+s*(a-j*.344)*.608,.114],[b,4.457+s*(b-j*.344)*.608,.114],.021,.02,0x77889b,M.METAL)
 }
}
function holly(b,r,l){
 // 411. The open porch is recessed into the left half of a hipped
 // cottage. A hipped dormer has two diamond-lattice windows.
 let q=new Frame(b,440.062,-108.654,pi/2+.004)
 let a=q.sub(0,-1.929)
 base(a,10.459,13.509,3.626,powder,M.CLAP,chalk,.749)
 let v=q.sub(2.618,0)
 base(v,5.219,2.116,3.603,powder,M.CLAP,chalk,.753)
 v.box(0,1.97,-.998,5.263,3.288,1.991,powder,M.CLAP)
 shingleHip(q.sub(0,-7.657),l,11.291,16.119,3.729,2.702,0x665f5b,chalk,5.337)
 q.box(0,3.475,-.094,10.786,.273,.429,white,M.PLANK)
 spindle(q.sub(0,.291),l,11.241,3.599,white)
 let d=q.sub(-.086,-.512)
 d.box(0,4.435,-.858,2.318,.845,1.723,powder,M.CLAP)
 d.box(0,4.116,.027,2.452,.093,.169,dusk,M.PLANK)
 for(let s of [-1,1])diamond(d,l,.549*s)
 shingleHip(d.sub(0,-.696,pi/2),l,2.332,2.889,4.986,.491,0x655e58,chalk)
 spindle(d.sub(0,.407),l,2.706,4.912,chalk)
 q.box(-2.513,.474,-.857,5.277,.653,2.147,0x77797e,M.PLANK)
 q.box(-3.989,.903,.057,2.471,1.511,.307,powder,M.CLAP)
 q.box(-3.972,1.658,.093,2.656,.149,.474,dusk,M.PLANK)
 q.box(-5.082,.907,-.927,.241,1.533,2.052,powder,M.CLAP)
 q.box(-5.083,1.651,-.933,.301,.132,2.239,dusk,M.PLANK)
 q.box(-2.581,3.293,.063,5.424,.121,.486,dusk,M.PLANK)
 q.box(-2.485,3.204,-.918,5.409,.129,2.212,dusk,M.PLANK)
 for(let x of [-5.043,-2.731])pillar(q.sub(x,.068),l,1.651,3.224,dusk)
 paintedDoor(a.sub(-1.343,.021,0,.804),l,1.217,2.232,navy,dusk,0,.887)
 if(l){
  a.ring(-1.348,1.484,.235,.259,.272,.029,deep,M.PLANK,18,0,TAU)
  sign(a,-1.34,2.962,.265,.481,.127,'411',0xd0b474,'Fraunces',642,4)
 }
 woodenSash(a,l,-3.652,1.287,1.341,1.739,1,0,dusk)
 woodenSash(v.sub(0,.028),l,-.246,1.197,1.527,1.811,1,0,dusk)
 q.box(1.127,1.867,.097,.087,3.527,.138,white,M.METAL)
 steps(q.sub(-1.373,.191),l,2.411,.801,4,.287,0x939399,white)
 for(let s of [-1,1]){
  let p=q.sub(s*5.236,-8.375,-s*pi/2)
  windows(p,l,[[-5.264,1.361,1.119,1.637],[-2.752,1.336,1.129,1.629],[.089,1.31,1.384,1.667],[3.637,1.827,1.217,1.031],[5.44,1.837,1.003,1.007]],dusk)
  p.box(0,3.634,.38,14.851,.124,.121,white,M.METAL)
  p.box(-6.044,1.839,.082,.079,3.479,.112,white,M.METAL)
 }
 let back=q.sub(0,-15.462,pi)
 woodenSash(back,l,-3.917,2.107,.793,.989,1,0,dusk)
 woodenSash(back,l,-1.419,1.611,2.837,1.403,3,0,white)
 paintedDoor(back.sub(.884,0,0,.813),l,1.06,2.27,dusk,navy,0,1.254)
 back.box(.493,.492,.724,2.374,.663,1.471,powder,M.CLAP)
 steps(back.sub(.539,1.463),l,1.969,.839,4,.269,0xaaafb3,dusk)
 gable(back.sub(3.584,2.039),l,2.263,1.902,1.912,.458,smoke,powder,chalk)
 back.box(3.546,.288,.886,1.884,.29,2.264,0xbba485,M.CONCRETE)
 for(let s of [-1,1])back.box(3.577+s*1.057,1.048,1.841,.126,1.887,.113,chalk,M.PLANK)
 q.box(-.063,.101,2.296,11.35,.135,4.831,0x768341,M.GRASS)
 q.box(-1.339,.124,2.97,1.688,.101,3.782,0xc6baa6,M.CONCRETE)
 q.box(2.631,.133,2.176,6.279,.094,.827,0xbfb8a9,M.CONCRETE)
 if(l){
  let R=rng(411)
  for(let x of [-5.377,5.285])for(let j=0;j<8;j++)tuft(q,x+R.b(-.107,.129),.178,1.072+.444*j,.574,R.b(.357,.609),R.pick([0x607530,0x3c5a21]),R)
  for(let x of [-4.931,-4.011,-3.221,.50,1.486,2.562,3.427,4.433])bush(q,x,.162,.841,.647,R.b(.571,1.116),0x3e5923,R,l)
  for(let j=0;j<13;j++)tuft(q,4.299+R.b(-1.361,.691),.173,1.342+R.b(-.492,.641),.731,R.b(.439,.803),R.pick([0x486537,0x44582c]),R)
  for(let j=0;j<4;j++)pots(q,-4.844+j*.579,1.703,R,l,.673,0xdecfbb)
 }
}
function cornice(q,l,w,y,d,c){
 q.box(0,y,-d*.5,w,.144,d+.217,c,M.PLANK)
 q.box(0,y+.081,-d*.5,w+.129,.102,d+.392,tint(c,.928),M.PLANK)
 if(l)for(let i=-2;i<=2;i++){
  let x=w*i*.211
  q.beam([x,y-.346,-.171],[x,y-.08,.088],.114,.128,c,M.PLANK)
 }
}
function blueQueen(b,r,l){
 // 421/423. Front gable has two different scales of siding and an attic
 // light, opposite the long low return of the high porch.
 let q=new Frame(b,440.227,-95.701,pi/2+.008)
 let p=q.sub(0,-2.366)
 base(p,9.284,8.383,6.971,sky,M.CLAP,chalk,.879)
 let u=q.sub(-2.869,.051)
 base(u,4.677,4.711,7.167,sky,M.CLAP,white,.912)
 let s=q.sub(-.473,-10.296)
 base(s,8.839,3.882,3.782,sky,M.CLAP,white,.955)
 shingleHip(s.sub(.156,-1.715,pi/2),l,4.788,9.797,3.921,.931,smoke,white)
 gable(p.sub(-4.946,-4.037,pi/2),l,8.955,9.88,6.997,2.679,slate,sky,chalk)
 gable(u.sub(0,.397),l,5.059,5.116,7.188,1.907,slate,cornflower,white)
 scallops(u.sub(0,.398),l,4.797,7.259,1.65,cornflower)
 spindle(u.sub(0,.269),l,4.804,7.123,white)
 woodenSash(u.sub(0,.482),l,0,7.67,.671,.745,1,0,white)
 woodenSash(u,l,0,4.807,2.027,1.825,1,-6,white)
 woodenSash(u,l,0,1.407,2.094,1.972,1,-6,white)
 u.box(0,4.189,.018,4.846,.176,.203,white,M.PLANK)
 let k=q.sub(-.318,-1.067)
 k.box(0,5.369,-.515,1.251,2.621,1.121,sky,M.CLAP)
 woodenSash(k.sub(0,.089),l,.17,4.854,.707,1.674,1,-3)
 let d=q.sub(2.908,-2.199)
 d.box(0,5.559,-.273,2.659,3.136,.627,sky,M.CLAP)
 woodenSash(d.sub(0,.09),l,-.104,4.658,1.653,1.946,2,-3)
 if(l){
  // Open trellis rising above the roof over the right half of the porch.
  let u=d.sub(-1.673,.421)
  for(let t=-2;t<=2;t++)u.box(t*.168,5.774,0,.074,2.521,.089,chalk,M.PLANK)
  for(let i=0;i<9;i++)u.box(0,4.662+i*.263,.042,.991,.063,.093,white,M.PLANK)
 }
 let a=q.sub(1.871,1.143)
 a.box(0,.549,-1.733,6.268,.841,3.784,white,M.CLAP)
 a.box(0,.978,-1.723,6.339,.126,3.832,0x929397,M.PLANK)
 a.box(0,3.837,-1.614,6.686,.151,4.211,white,M.PLANK)
 shingleHip(a.sub(0,-1.706,pi/2),l,4.613,6.967,4.012,.812,slate,white)
 cornice(a.sub(0,.422),l,6.712,3.857,.574,white)
 for(let x of [-2.953,-1.407,.592,2.969])pillar(a.sub(x,.016),l,.958,3.845,white)
 rail(a.sub(1.767,.042),l,2.331,1.079,1.716)
 rail(a.sub(2.942,-1.683,pi/2),l,3.341,1.063,1.718)
 rail(a.sub(-2.177,.038),l,1.507,1.074,1.716)
 steps(a.sub(-.393,.192),l,1.9,1.033,5,.26,porchGray,white)
 paintedDoor(p.sub(1.426,.202,0,1.021),l,1.137,2.387,0x775344,white,421,.827)
 woodenSash(p,l,3.426,1.611,1.248,1.721,1,-3)
 lantern(a,-.396,3.275,-1.483,l,.38,deep)
 let z=q.sub(-.471,-14.236,pi)
 paintedDoor(z.sub(-1.255,0,0,.904),l,.99,2.396,dusk,white,423,.699)
 steps(z.sub(-1.277,.231),l,1.327,.899,4,.254,smoke,white)
 windows(z,l,[[-3.219,1.426,1.249,1.783],[1.317,1.453,1.177,1.626],[3.055,1.498,.98,1.566]])
 for(let a of [-1,1]){
  let v=p.sub(a*4.644,-4.024,-a*pi/2)
  windows(v,l,[[-2.766,1.427,1.008,1.614,1,-3],[0,1.512,1.141,1.669,1,-3],[2.638,1.442,1.243,1.714,1,-3],[-1.807,4.834,1.146,1.682],[1.834,4.817,1.227,1.752]])
  let g=v.sub(0,.362)
  for(let x of [-.552,.552])woodenSash(g,l,x,7.345,.527,.671)
  if(l)v.box(-3.732,3.683,.141,.096,6.854,.133,white,M.METAL)
 }
 let f=q.sub(0,5.401)
 q.box(-.016,.098,2.643,11.232,.127,5.444,0x6a793f,M.GRASS)
 q.box(1.479,.134,4.128,1.898,.083,3.448,0xad8f7c,M.BRICKWALK)
 for(let x of [-5.703,.515,2.516,5.607]){
  f.box(x,.638,0,.463,.995,.478,0x994d34,M.BRICK)
  f.box(x,1.161,.012,.514,.079,.518,0x744036,M.BRICK)
 }
 for(let [x,w] of [[-2.62,5.871],[4.028,2.584]]){
  f.box(x,.281,0,w,.264,.279,0x8c4229,M.BRICK)
  for(let y of [.463,.997])f.box(x,y,.024,w,.047,.038,iron,M.METAL)
  let N=round(w/.143)
  for(let j=0;j<=N;j++)f.box(x+w*(j/N-.5),.759,.034,.022,.726,.023,iron,M.METAL)
 }
 if(l){
  let R=rng(421)
  for(let s of [-1,1]){
   for(let j=0;j<(s<0?9:4);j++){
    let x=s<0?-5.30+j*.628:3.385+j*.544
    bush(q,x,.153,4.391,.524,R.b(.614,1.21),R.pick([0x3e5b25,0x596838,0x3e4c29]),R,l)
    tuft(q,x,.168,5.549,.408,R.b(.379,.631),0x5f7638,R)
   }
   pots(a,s*2.318,.283,R,l,1.044,0xd76569)
  }
  // The low cutleaf Japanese maple in front of the blue bay.
  let v=q.sub(-2.713,2.527)
  v.pole(0,0,.178,1.991,.082,0x604838,M.BARK,.048,6)
  for(let j=0;j<14;j++){
   let t=v.sub(0,0,j*2.393),x=R.b(.547,1.277),y=R.b(1.633,3.007)
   t.pipe([0,.856+R()*.824,0],[x,y,0],.034,0x534133,M.BARK,.018,5)
   bush(t,x,y-.107,0,R.b(.542,.916),R.b(.647,1.097),R.pick([0x943331,0x932828,0xa54b3f,0x79302f]),R,l)
  }
 }
}
export const kiplingNorth={57589:smith,57590:holly,57614:blueQueen}
export function kiplingNorthBlocks(g,r){
 let frame=(x,z,d)=>new Frame(null,x,z,pi/2+d)
 if(r[0]===57589){
  let q=frame(438.631,-124.403,.008)
  g.rect(q,0,-7.266,9.413,15.018)
  g.rect(q,-.345,.822,1.971,1.374)
  g.rect(q,.127,-15.381,1.813,1.573)
  g.rect(q,-.155,3.176,13.728,.156)
  g.rect(q,-6.932,-5.398,.134,17.375)
 }else if(r[0]===57590){
  let q=frame(440.062,-108.654,.004)
  g.rect(q,0,-7.581,10.503,15.801)
  g.rect(q,-1.375,.863,2.662,1.22)
  g.rect(q,.524,-16.854,2.457,2.862)
  g.rect(q,3.492,-16.383,2.314,2.034)
 }else if(r[0]===57614){
  let q=frame(440.227,-95.701,.008)
  g.poly(r[4])
  g.rect(q,1.512,1.92,2.311,1.693)
  g.rect(q,-2.855,.11,4.718,.474)
  g.rect(q,-2.619,5.432,6.534,.253)
  g.rect(q,4.029,5.432,3.361,.237)
  g.rect(q,.823,-14.813,1.537,1.491)
  g.post(q,-2.713,2.527,.196)
 }else return false
 return true
}
