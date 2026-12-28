// Cowper southwest of Channing. In 3DEP the long, almost level
// porch at 918 sits in front of a steep hip. The low gable next
// door is over a second, lower porch and garage drive.
import {Frame,unit} from './mesh.js'
import {M,pi,rng,sin,cos,tint} from './palette.js'
import {sign} from './atlas.js'
import {sash,spindles,lathe,profile} from './carpentry.js'
import {course,sconce,downspout,transomDoor} from './woodwork.js'
import {skin,pair,pave,border,cart,chimney,landing,dentils,molding,scallops} from './eastHomeParts.js'
import {chair} from './props.js'
import {slats} from './eastHomeContemporary.js'
import {ridgeHip} from './eastHomeCharles.js'
import {parkKip} from './eastHomeKipling.js'
import {highSash,cutBay,basement,newel,slopingRail,overheadPanels} from './eastHomeEmma.js'
import {bush,tuft,pots,gardenTree} from './garden.js'

const h=pi*.5,stucco=0xc1ad8f,fog=0xadbbaf,white=0xf3efe2,roof=0x837d70,deep=0x475448
const russet=0x985937,denim=0x62858b,gold=0xa7875c,leather=0x705232,copper=0x805234
const sand=0xb09c85,earth=0x785842,grass=0x788049,leaf=0x5e752f,laurel=0x425831
const glass=0x728582,slate=0x656059,panel=0x263949,ivory=0xf3ebd9,black=0x2e2926
const cream=0xeed8b7,granite=0x867c6a,shade=0x766452,picket=0xece3d2,brass=0xaa8862
const redwood=0x945b3b,moss=0x5a6d46,brick=0x935e48,cedar=0x835f45,dark=0x4d453d
const ink=0x403832,rose=0xcc725b,limestone=0xc6b18d,stone=0x998778,ivy=0x384830
export const porchCars=[
 [495.121,599.638,pi+.024,1,0x383737,.147],
 [485.126,614.999,-.176,2,0x91999e,.143]
]
// Small irregular patches of paving set in sand beside the steps.
// Vertices are shared between cells so that the grout is continuous.
export function flags(p,w,d,c,k,l,y=.146){
 p.flat(0,y-.006,d/2,w,d,tint(c,.674),M.GRAVEL)
 if(!l)return
 const R=rng(k)
 const nx=Math.max(2,Math.round(w/.49)),nz=Math.max(2,Math.round(d/.435))
 let P=[]
 for(let j=0;j<=nz;j++){
  let r=[]
  for(let i=0;i<=nx;i++)r.push([w*((i+(i&&i<nx?R.b(-.314,.36):0))/nx-.5),d*((j+(j&&j<nz?R.b(-.277,.269):0))/nz)])
  P.push(r)
 }
 for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
  const A=P[j][i],B=P[j+1][i],C=P[j+1][i+1],D=P[j][i+1]
  const point=([u,v])=>p.p(.955*u+w*.045*((i+.5)/nx-.5),y,.955*v+d*.045*(j+.5)/nz)
  const col=R.pick([tint(c,.959),tint(c,1.118),tint(c,.86),tint(c,1.045)])
  if(R()>.746){
   p.b.tri(point(A),point(B),point(C),col,M.STONE,[0,1,0])
   p.b.tri(point(A),point(C),point(D),tint(col,1.087),M.STONE,[0,1,0])
  }else p.b.quad(point(A),point(B),point(C),point(D),col,M.STONE,[0,1,0])
 }
}
function plaque(f,l,x,y,z,num,c=ivory){
 if(!l)return
 f.box(x,y,z,.447,.217,.071,c,M.PLANK)
 sign(f,x,y,z+.041,.348,.131,num,ink,'Fraunces',625,3)
}
function solarRack(q,l,x,A,B,w,n){
 q.beam([x,...A],[x,...B],.097,w+.064,0x606364,M.METAL)
 let dx=w/n
 for(let i=0;i<n;i++){
  let u=x+dx*(i+.5)-w/2
  q.beam([u,A[0]+.054,A[1]],[u,B[0]+.055,B[1]],.045,dx-.025,panel,M.METAL)
  if(l===2){
   for(let j=1;j<6;j++){
    let y=A[0]+(B[0]-A[0])*j/6,z=A[1]+(B[1]-A[1])*j/6
    q.box(u,y+.084,z,dx-.034,.011,.009,0x71808b,M.METAL)
   }
  }
 }
}
function garageWing(q,l){
 const back=q.sub(-2.818,-8.934)
 skin(back,.019,-4.767,10.003,9.574,.061,4.963,fog)
 skin(back,3.813,-1.093,3.202,2.235,.096,5.491,fog)
 ridgeHip(back.sub(-.064,.366),10.765,10.588,4.583,4.84,8.462,roof,white,l)
 const garage=back.sub(-3.337,.056)
 overheadPanels(garage,l,2.847,2.47,deep,true,5)
 highSash(garage,l,.091,3.608,1.883,.889,3,white,glass,.177,.226)
 sconce(garage,-1.532,2.332,.029,l)
 garage.box(0,2.968,.185,3.377,.126,.452,white,M.PLANK)
 garage.box(0,3.066,.181,3.413,.098,.547,roof,M.ROOF)
 downspout(garage,-1.625,.06,4.692,white,l,.331)
 const side=back.sub(-4.987,-4.676,h)
 for(let x of [-3.098,.288,3.414]){
  highSash(side,l,x,1.693,1.566,1.199,2,white)
  highSash(side,l,x,3.834,1.611,.891,2,white)
 }
 const end=q.sub(-2.954,-18.506,pi)
 transomDoor(end.sub(.409,0),0,.86,redwood,white,l,3)
 for(let s of pair){
  sash(end,s*3.062,2.207,.081,2.187,1.649,2,white,l,2)
  sash(end,s*2.765,3.973,.069,1.91,.949,2,white,l,2)
 }
 end.box(.413,.847,1.668,7.73,.114,3.411,redwood,M.PLANK)
 end.box(.414,.45,1.791,7.592,.749,3.093,tint(redwood,.769),M.PLANK)
 landing(end.sub(-1.477,3.378),l,1.578,1.618,.924,5,redwood)
 if(l){
  for(let j=-4;j<5;j++)end.box(.469,.906,1.616+j*.34,7.578,.013,.024,0x65412a,M.PLANK)
  chair(end.sub(2.306,1.629,-.509,.918),l,black,ink)
  pots(end,3.213,2.519,rng(91217),l,1.247,rose,.925)
 }
}
function hip912(q,l){
 // One integrated main hip and two much shorter perpendicular
 // gables intersect above the stair and the side passage.
 ridgeHip(q.sub(-.214,-1.459),10.234,14.417,5.023,4.123,7.493,roof,white,l)
 skin(q,-.117,-8.994,8.845,12.562,.074,4.072,fog)
 skin(q,-1.953,-4.667,4.667,6.345,.063,4.282,fog)
 skin(q,-2.534,-3.319,3.556,4.19,.071,4.176,fog)
 const front=q.sub(-2.537,-1.185)
 profile(front,[[-2.366,4.237],[0,5.927],[2.282,4.232]],6.472,roof,deep,ivory,l,M.SHAKE,M.ROOF,.477)
 front.box(0,4.176,.053,4.442,.141,.307,white,M.PLANK)
 front.box(0,4.078,.086,4.331,.097,.319,ivory,M.PLANK)
 front.box(0,4.831,.099,1.527,.512,.171,white,M.PLANK)
 front.front(0,4.833,.196,1.317,.354,0x504c40,M.PLANK)
 if(l){
  for(let j=0;j<5;j++)front.box(0,4.706+j*.067,.221,1.343,.036,.061,ivory,M.PLANK)
  for(let x of [-.634,0,.634])front.box(x,4.847,.246,.048,.396,.043,white,M.PLANK)
 }
 const bay=front.sub(.021,.47)
 const P=[[-1.584,-.483],[-.881,.046],[.891,.046],[1.618,-.505]]
 const walls=cutBay(bay,l,P,M.CLAP,.861,3.791,fog)
 for(let [i,w]of walls.entries()){
  let count=i===1?2:1
  sash(w,0,2.525,.012,w.len-.223,1.811,count,white,l,3)
  w.box(0,1.556,.063,w.len+.09,.115,.127,ivory,M.PLANK)
  w.box(0,3.614,.067,w.len+.101,.146,.157,ivory,M.PLANK)
 }
 bay.beam([0,3.792,.156],[0,4.052,-.643],.086,3.442,roof,M.ROOF)
 bay.box(0,3.751,.157,3.467,.081,.141,white,M.PLANK)
 // Photovoltaic panels were installed after the remodel.
 solarRack(front.sub(0,-2.68,h),l,.029,[4.466,2.205],[5.802,.319],3.299,4)
 const dorm=q.sub(-3.121,-9.044,h)
 profile(dorm,[[-1.785,5.6],[0,6.812],[1.746,5.602]],3.733,roof,fog,white,l,M.CLAP,M.ROOF,.23)
 skin(dorm,0,-1.848,3.168,3.712,4.596,5.574,fog)
 highSash(dorm,l,0,5.273,2.083,.905,3,white)
 const east=q.sub(4.316,-7.579,-h)
 for(let x of [-2.417,1.052,4.082])highSash(east,l,x,2.584,1.448,1.484,2,ivory,glass,.082,.243)
 for(let x of [-4.511,4.207])downspout(east,x,.043,4.105,white,l,.592)
 const side=q.sub(-4.541,-5.122,h)
 for(let x of [-1.986,1.002])highSash(side,l,x,2.474,1.753,1.688,2,white)
 downspout(front,-1.771,.071,4.203,deep,l,.312)
}
function proscenium(q,l){
 const f=q.sub(1.725,-.099)
 skin(f,0,-1.124,5.051,2.441,.067,.993,granite,M.STONE)
 skin(f,0,-2.926,5.021,1.118,.081,3.991,fog)
 f.box(0,.986,-1.111,5.053,.15,2.532,redwood,M.PLANK)
 // The leading edge of the shed drops below the gable on the
 // driveway side. Leave the horizontal strip of transom lights.
 f.beam([0,3.888,.483],[0,4.697,-2.852],.154,5.897,roof,M.ROOF)
 f.box(0,3.774,.419,5.933,.172,.186,ivory,M.PLANK)
 f.box(0,3.655,.278,5.817,.122,.158,white,M.PLANK)
 for(let s of pair){
  f.box(s*2.407,3.447,-1.204,.242,.259,3.028,ivory,M.PLANK)
  f.box(s*2.397,2.234,-.051,.21,2.316,.254,ivory,M.PLANK)
  f.box(s*2.394,1.376,-.061,.397,.707,.402,deep,M.PLANK)
  f.box(s*2.394,1.763,-.063,.437,.132,.437,white,M.PLANK)
  f.box(s*2.394,3.303,-.056,.372,.159,.364,white,M.PLANK)
  f.beam([s*2.397,3.007,-.036],[s*1.799,3.483,-.036],.193,.133,white,M.PLANK)
 }
 f.box(0,3.566,.043,4.932,.228,.257,ivory,M.PLANK)
 for(let i=-4;i<=4;i++)f.box(i*.579,3.67,.167,.112,.11,.433,white,M.PLANK)
 const d=f.sub(-.27,-2.347)
 transomDoor(d,0,1.069,russet,ivory,l)
 for(let s of pair){
  sash(d,1.543*s,2.376,.044,1.095,1.648,1,white,l,3)
  sconce(d,.733*s,2.58,.072,l)
 }
 plaque(f,l,-2.397,2.644,.119,'912')
 if(l){
  course(d,.175,0,4.879,1.136,3.521,fog,l,.185)
  chair(f.sub(1.627,-1.277,-.74,1.093),l,redwood,metalTone)
  pots(f,1.669,-.312,rng(9121),l,.816,rose,1.063)
 }
 for(let s of pair){
  const x=-.337+s*1.142
  spindles(f,(x+s*2.395)/2,-.037,1.016,Math.abs(x-s*2.347),.792,ivory,l,false)
  newel(f,l,x,.035,.958,1.866,white,.181)
  newel(f,l,x,1.73,.119,1.073,white,.157)
  slopingRail(f.sub(0,.068),l,x,.046,1.077,.186,1.648,deep,.786)
 }
 landing(f.sub(-.336,.142),l,2.353,1.749,1.056,6,redwood)
}
const metalTone=0x444545
function flagstone912(b,r,l,nav){
 const q=new Frame(b,499.344,592.966,-h+.0185)
 if(nav){
  nav.rect(q,1.382,.946,2.439,1.778,.058)
  nav.rect(q,-3.327,-19.957,7.663,3.472,.083)
  nav.rect(q,-1.47,-22.516,1.627,1.678,.062)
  parkKip(nav,porchCars[0])
  return
 }
 garageWing(q,l)
 hip912(q,l)
 proscenium(q,l)
 chimney(q.sub(-1.485,-12.984),l,.657,.851,4.776,8.494)
 const drive=q.sub(-6.254,-8.877)
 pave(drive,2.944,12.467,.147,0xb4ad9b,M.CONCRETE,6)
 for(let s of pair)drive.flat(s*1.454,.151,6.107,.112,12.602,brick,M.BRICKWALK)
 q.flat(-1.768,.131,1.496,6.486,3.591,earth,M.SOIL)
 flags(q.sub(1.411,1.611),1.716,2.061,0xba9a76,912,l)
 flags(q.sub(-1.727,2.073,-h),1.328,5.323,0xb99b79,9128,l,.148)
 flags(q.sub(-.436,-21.852,pi),5.328,3.514,0xbbab89,91215,l,.143)
 const R=rng(912)
 border(q.sub(3.629,.707),l,2.647,1.83,1.323,laurel,0,912111)
 border(q.sub(-2.539,.383),l,3.307,1.536,.882,leaf,0,912109)
 border(q.sub(-3.294,-4.183,h),l,3.207,.995,.841,leaf,0,912108)
 if(l){
  gardenTree(q,3.558,1.521,3.355,1.463,0x9d4e2d,91212,l)
  for(let i=0;i<18;i++){
   let x=R.b(-4.05,-.313)
   tuft(q,x,.137,1.079+R.b(-.12,.196),R.b(.198,.431),R.b(.178,.476),R.pick([moss,leaf,laurel]),R)
  }
  pots(q,-.192,.14,R,l,1.02,rose)
  pots(q,-.356,1.756,R,l,.76,0xf1deb2)
  cart(q.sub(-7.902,-7.832,-.051),l,0x384e54)
 }
}


// A single ellipsoid in the coarse canopy extract spans the row
// between 918 and 926. The aerial shows separate narrow crowns.
// Individual crowns and stems replace that aggregate.
const stems=[
 [490.672,618.027,11.703,.641],[492.541,618.136,12.314,.886],
 [494.312,618.148,13.709,.804],[496.155,618.073,12.538,.909],
 [497.635,618.019,13.659,.758],[499.132,617.959,11.703,.801],
 [500.79,618.092,12.033,.881],[502.019,618.103,13.954,.762]
]
export function installEvergreens(data){
 const tree=data.t.findIndex(t=>t[0]===493.58&&t[1]===617.54)
 if(tree>=0)data.t.splice(tree,1)
}
export function cypress(q,l,y,w,seed){
 const R=rng(seed),base=R.b(.23,.46),color=R.pick([0x293d2f,0x243e35,0x324b37,0x2e4733])
 q.pole(0,0,.089,y*.779,.127,bark,M.BARK,.043,7)
 // Short, darker interior branch tips behind the outer sprays.
 const bands=l===2?25:l?16:9
 for(let j=0;j<bands;j++){
  const t=j/bands,u=(j+1)/bands
  let r=w*(.981-.435*t-.379*t*t)
  let top=w*(.98-.435*u-.379*u*u)
  let low=base+(y-base)*t,d=(y-base)/bands
  q.pole(0,0,low-.046,d+.085,.665*r,tint(color,1.108),M.MOSS,.671*top,7)
  const n=l===2?18:l===1?11:7
  for(let i=0;i<n;i++){
   const a=(i+.533*(j%2))*2*pi/n,k=R.b(.528,.796)*r
   const norm=unit(cos(a),.377+u*.286,sin(a))
   const c=tint(color,R.b(.791,1.16)+.107*t)
   const z=k*sin(a),x=k*cos(a)
   const pos=q.p(x,low+d*R.b(.408,.642),z)
   const ht=d*R.b(1.201,1.881)
   q.b.spray(pos,a-h+R.b(-.62,.62),R.b(.061,.233),r*R.b(.527,.887),ht,R.b(-.484,.468),c,M.PINE,norm,.816+.094*t,i%2)
   if(l===2&&j<21){
    if(j<9&&!(i%5))q.pipe([0,low-.253,0],[x,low+d*.673,z],.029,0x553d24,M.BARK,.009,4)
    q.b.spray(q.p(x*1.221,low+d*.521,z*1.221),a-h+.421,-.127,.398*r,d*.743,Math.sin(a+j*.421)*.484,tint(c,1.18),M.PINE,norm,.875,i%2)
   }
  }
 }
}
const bark=0x65472e
function porch918(q,l){
 const f=q.sub(0,.36)
 f.box(0,.543,-1.209,7.577,.95,2.558,granite,M.STUCCO)
 f.box(0,1.03,-1.207,7.607,.146,2.587,deep,M.PLANK)
 f.beam([0,3.804,.496],[0,4.249,-2.717],.147,8.432,slate,M.ROOF)
 f.box(0,3.74,.489,8.488,.172,.143,ivory,M.PLANK)
 f.box(0,3.754,-1.067,8.257,.101,3.063,ivory,M.PLANK)
 molding(f,l,0,3.561,.173,8.115,white)
 f.box(0,3.403,.087,8.189,.238,.272,picket,M.PLANK)
 dentils(f,l,0,3.493,.314,8.118,ivory,.213)
 const posts=[-3.552,-2.428,-.096,3.543]
 for(let x of posts){
  f.box(x,1.346,.019,.327,.631,.321,denim,M.PLANK)
  f.box(x,1.707,.017,.377,.108,.381,ivory,M.PLANK)
  lathe(f,x,.018,1.75,1.52,.132,white,l)
  f.box(x,3.218,.019,.368,.169,.373,ivory,M.PLANK)
  if(l){
   f.box(x,1.366,.183,.231,.428,.023,ivory,M.PLANK)
   f.box(x,1.366,.198,.166,.363,.018,denim,M.PLANK)
   f.box(x,3.283,.019,.423,.082,.411,white,M.PLANK)
   for(let s of pair){
    let r=x+s*.092
    if(r< -3.638||r>3.631)continue
    f.beam([r,2.933,.093],[r+.357*s,3.299,.093],.089,.166,white,M.PLANK)
    f.box(r+.146*s,3.223,.093,.316,.172,.111,white,M.PLANK)
    f.disk(r+.145*s,3.176,.17,.064,.064,denim,M.PLANK,10)
    f.disk(r+.145*s,3.176,.177,.033,.033,ivory,M.PLANK,8)
   }
  }
 }
 for(let s of pair){
  f.box(3.558*s,3.577,-1.017,.179,.221,2.182,ivory,M.PLANK)
  spindles(f.sub(s*3.56,-1.011,s*h),0,0,1.132,2.101,.61,ivory,l,false)
 }
 for(let i of [0,2]){
  let x=posts[i],w=posts[i+1]-x
  spindles(f,x+w/2,0,1.068,w-.19,.696,white,l,l===2)
 }
 const stair=f.sub(-1.266,.098)
 landing(stair,l,2.195,1.798,1.106,6,0x716b62)
 for(let s of pair){
  let x=s*1.071
  newel(stair,l,x,1.681,.118,1.1,white,.163)
  slopingRail(stair,l,x,.041,1.098,.176,1.67,denim,.769)
  stair.ball(x,1.192,1.681,.071,white,M.PLANK,.103,.074,7)
 }
 const door=f.sub(-1.352,-2.348)
 transomDoor(door,0,1.106,copper,ivory,l,3)
 door.box(0,3.457,.097,1.367,.274,.158,white,M.PLANK)
 door.front(0,3.449,.187,1.03,.184,0x4c615a,M.WINDOW)
 plaque(f,l,-1.332,3.436,.272,'918',cream)
 for(let s of pair)sconce(door,.868*s,2.574,.126,l)
 highSash(f.sub(-2.972,-2.314),l,0,2.484,.782,1.536,1,white,glass)
 const bay=f.sub(1.661,-1.694)
 const P=[[-1.783,-.658],[-.875,0],[.875,0],[1.718,-.659]]
 const facets=cutBay(bay,l,P,M.CLAP,1.087,3.784,denim)
 for(let [i,p]of facets.entries()){
  p.box(0,1.536,.051,p.len+.068,.149,.172,ivory,M.PLANK)
  highSash(p,l,0,2.474,p.len-.247,1.728,i===1?2:1,white,glass,.096,i?.275:0)
  p.box(0,3.459,.052,p.len+.063,.118,.166,ivory,M.PLANK)
 }
 if(l){
  chair(f.sub(2.776,-.931,-.473,1.14),l,redwood,ink)
  const R=rng(9181)
  pots(f,1.493,-.658,R,l,.872,0xd7a079,1.138)
  pots(f,-2.731,-.414,R,l,.747,rose,1.142)
  f.ball(-1.26,3.324,-1.178,.112,0xeddba4,M.GLOW,.128,.112,8)
  f.pole(-1.26,-1.178,3.424,.31,.024,brass,M.METAL)
 }
}
function blueVictorian(q,l){
 skin(q,.085,-6.715,7.242,9.302,.062,6.877,denim)
 skin(q,-.029,-13.396,6.876,5.612,.063,6.462,denim)
 skin(q,-.065,-1.858,7.301,.62,3.897,6.804,denim)
 const front=q.sub(-.052,-1.523)
 front.box(0,4.048,.051,7.341,.133,.213,cream,M.PLANK)
 front.box(0,6.536,.061,7.442,.192,.251,white,M.PLANK)
 for(let s of pair){
  highSash(front,l,2.082*s,5.333,1.879,1.808,2,white,0x667b7a,.073,.328)
  molding(front,l,2.082*s,6.386,.037,2.156,cream)
  front.box(s*3.546,5.318,.034,.157,2.331,.129,white,M.PLANK)
 }
 if(l){
  scallops(front,l,0,4.145,.058,1.559,2.21,tint(denim,1.094),.15,.153)
  for(let s of pair)front.box(s*.816,5.266,.083,.079,2.238,.099,ivory,M.PLANK)
  front.ring(0,6.072,.083,.524,.336,.056,white,M.PLANK,14)
  front.box(0,6.057,.109,1.281,.058,.069,white,M.PLANK)
  for(let j=0;j<7;j++){
   let a=pi*j/6
   front.beam([0,6.081,.09],[.506*cos(a),6.092+.311*sin(a),.092],.033,.058,white,M.PLANK)
  }
 }
 ridgeHip(q.sub(-.052,-1.124),8.457,11.271,2.751,6.903,10.428,0x8b8171,white,l)
 q.box(.032,6.754,-6.391,8.293,.147,10.216,ivory,M.PLANK)
 for(let s of pair){
  const side=q.sub(s<0?-3.536:3.698,-6.783,-s*h)
  basement(side,l,0,9.158,.021,.918)
  side.box(0,4.147,.026,9.386,.133,.163,ivory,M.PLANK)
  for(let x of [-3.329,-.886,2.467]){
   highSash(side,l,x,5.476,1.136,1.633,1,ivory)
   if(s>0||x< -2.54)highSash(side,l,x,2.484,1.125,1.653,1,white)
  }
  downspout(side,-4.447,.057,6.855,white,l,.493)
 }
 // South service wing beside the narrow driveway.
 const wing=q.sub(-6.513,-6.803,h)
 skin(wing,0,-1.554,4.83,3.115,.062,3.518,denim)
 wing.box(0,3.464,-1.462,5.163,.132,3.173,white,M.PLANK)
 wing.beam([0,3.521,.219],[0,3.846,-3.439],.134,5.275,slate,M.ROOF)
 for(let x of [-1.281,1.231])sash(wing,x,2.41,.05,1.228,1.101,2,white,l,1)
 const laundry=wing.sub(2.423,-1.434,-h)
 highSash(laundry,l,0,2.285,1.389,1.141,2,ivory,glass,.122,.677)
 laundry.box(0,3.347,.082,2.976,.093,.17,white,M.PLANK)
 for(let x of [-1.229,1.327])laundry.box(x,1.775,.064,.165,3.118,.136,white,M.PLANK)
 downspout(laundry,-1.261,.135,3.536,white,l,.088)
 const end=q.sub(-.068,-16.195,pi)
 for(let x of [-1.997,1.958]){
  highSash(end,l,x,5.355,2.253,1.513,3,white)
  highSash(end,l,x,2.439,1.551,1.566,2,white)
 }
 transomDoor(end.sub(.018,.021),0,.769,cedar,ivory,l)
 landing(end.sub(0,.087),l,1.47,1.432,.796,5,granite)
 end.box(0,6.509,-2.392,7.933,.176,6.211,slate,M.ROOF)
 end.box(0,6.711,.577,7.925,.473,.15,denim,M.CLAP)
 end.box(0,6.962,.589,8.066,.072,.183,white,M.PLANK)
 for(let s of pair){
  end.box(s*3.882,6.742,-2.443,.126,.503,6.166,denim,M.CLAP)
  end.box(s*3.881,7.036,-2.466,.157,.082,6.197,white,M.PLANK)
 }
 chimney(q.sub(2.737,-9.161),l,.666,.94,5.514,8.703)
}
function cowper918(b,r,l,nav){
 const q=new Frame(b,499.421,608.765,-h+.014)
 if(nav){
  nav.rect(q,-1.266,1.457,2.366,1.926,.034)
  nav.rect(q,-2.256,-.54,3.041,1.969,.05)
  nav.rect(q,0,-16.824,1.565,1.638,.059)
  for(let [x,z]of stems)nav.disc(x,z,.188)
  nav.rect(new Frame(null,496.342,618.052),0,0,11.841,.134,.033)
  return
 }
 blueVictorian(q,l)
 porch918(q,l)
 for(let [x,z,y,w]of stems)cypress(new Frame(b,x,z),l,y,w,x+z*.746)
 slats(new Frame(b,496.127,618.09),l,12.837,1.552,0x8f7556,.089)
 // The last turn opens up just beyond the kitchen extension.
 const drive=new Frame(b,491.241,616.556,-h+.005)
 pave(drive.sub(0,-5.397),2.417,17.244,.139,0xa69177,M.CONCRETE,7)
 pave(new Frame(b,479.277,615.026,-h),4.829,10.785,.143,0xaa9982,M.CONCRETE,5)
 flags(q.sub(-1.269,2.197),1.729,1.535,0xae9781,918,l,.148)
 q.flat(1.877,.128,1.844,5.326,3.583,grass,M.GRASS)
 q.flat(-4.421,.127,1.797,3.855,3.203,earth,M.SOIL)
 border(q.sub(2.093,.994),l,4.127,.891,.637,leaf,0,918111)
 border(q.sub(-3.387,.961),l,1.481,1.133,.749,ivy,0,918149)
 border(q.sub(4.976,-5.711,h),l,14.368,1.143,1.683,laurel,0,918130,true)
 if(l){
  const R=rng(918)
  for(let j=0;j<27;j++){
   const x=R.b(-5.851,-2.675),z=R.b(.748,3.113)
   if(j%5)tuft(q,x,.132,z,R.b(.231,.391),R.b(.136,.413),R.pick([0x65583c,0x5b7339,0x7d823e]),R)
   else bush(q,x,.136,z,.257,.307,moss,R,1,R.pick([rose,0xd6a28d,0xebd7b4]))
  }
  pots(q,-2.612,1.553,R,l,.838,rose)
 }
}
function garage918(b,r,l,nav){
 const q=new Frame(b,479.552,614.987,-h+.008)
 if(nav){
  parkKip(nav,porchCars[1])
  return
 }
 skin(q,.011,-3.549,5.277,7.111,.063,2.548,denim)
 profile(q,[[-2.919,2.536],[.019,3.573],[2.917,2.499]],7.23,slate,denim,white,l,M.CLAP)
 overheadPanels(q,l,4.782,2.123,white,true,7)
 q.box(0,2.489,.121,5.567,.157,.199,white,M.PLANK)
 if(l){
  slats(q.sub(-2.763,2.677,-h),l,5.876,1.526,leather,.112)
  sconce(q,2.497,2.184,.168,l)
  q.box(2.631,1.489,.224,.164,.332,.174,black,M.METAL)
  for(let j=0;j<12;j++){
   const u=pi*j/6,v=u+pi/6
   q.pipe([2.641+.109*sin(u),1.065+.243*cos(u),.321],[2.641+.109*sin(v),1.065+.243*cos(v),.321],.017,black,M.METAL,.017,5)
  }
  cart(q.sub(3.418,-1.216,.13),l,0x4e5e44)
 }
}
export const channingPorches={50720:flagstone912,50719:cowper918,50751:garage918}
