// The 50-foot lots east of 525. From the sidewalk the broad hip and
// porch of 539, and the narrow projecting roof beside the date palm,
// conceal a second pair of houses and the old gabled garage.
import {Frame,segment,unit} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {sash,profile,spindles,lathe} from './carpentry.js'
import {course,sconce,downspout,transomDoor} from './woodwork.js'
import {skin,pair,pave,landing,border,cart,chimney} from './eastHomeParts.js'
import {drive} from './eastHomeModern.js'
import {highSash,newel,slopingRail,overheadPanels} from './eastHomeEmma.js'
import {flags} from './eastHomePorches.js'
import {ridgeHip} from './eastHomeCharles.js'
import {beamGable} from './eastHomeLucy.js'
import {parkKip} from './eastHomeKipling.js'
import {chair} from './props.js'
import {slats} from './eastHomeContemporary.js'
import {bush,tuft,pots} from './garden.js'

const h=pi/2,vellum=0xe7dac5,ivory=0xf3ece0,wheat=0xd3b281,light=0xd7cbba
const tan=0x8e7253,cedar=0x7d5a39,shale=0x625956,agate=0x817462,granite=0x9e907d
const canvas=0xa8bbae,glass=0x6f847e,wood=0x9b6541,fade=0xad9783,rust=0x975842
const umber=0x5d4836,sienna=0xa06444,red=0x844c35,cream=0xe7dfce,brown=0x604530
const panel=0x5a7575,navy=0x35464c,cast=0x443b31,fern=0x657239,leaf=0x4b622e,yew=0x3e542d
const moss=0x767e4d,plum=0x833b39,willow=0x6f7f46,mulch=0x765337,olive=0x889b4a
const rose=0xe89179,yellow=0xe3b960,green=0x344a33,slate=0x727679,concrete=0xb2a593
const putty=0xc8a887,clay=0x9f614d,iron=0x494039,walnut=0x6e492f,shingle=0x8a7665

export const laneCars=[
 [606.774,378.553,-h-.035,1,0xede6d8,.147],
 [615.095,383.146,-h+.041,2,0xa9a396,.147]
]
export function install540(data){
 const r=data.b.find(r=>r[0]===55823)
 if(!r)return
 // The extraction picked the centre of the canopy. Trunk returns
 // lie on the east shoulder of the double drive, clear of both cars.
 let t=data.t.find(t=>t[0]===613.5&&t[1]===393.5)
 if(t){
  t[0]=617.412
  t[1]=390.995
  t[8][2]=-39
 }
 t=data.t.find(t=>t[0]===623.58&&t[1]===410.04)
 if(t){
  t[0]=624.081
  t[1]=411.617
  t[2]=t[8][0]=7
  t[4]=4.412
  t[5]=.897
  t[9]='Phoenix canariensis'
 }
}
function address(q,l,n,x,y,z,colour=cast){
 q.box(x,y,z,.433,.219,.064,ivory,M.PLANK,31)
 if(l)sign(q,x,y,z+.038,.364,.153,String(n),colour,'Sans',657,2)
}
function lattice(q,l,w,H,c){
 q.box(0,.106+H/2,0,w,H,.064,umber,M.PLANK,31)
 if(l===2)for(let i=0,n=Math.floor(w/.139);i<n;i++){
  const x=w*((i+.5)/n-.5)
  q.box(x,.106+H*.5,.036,w/n*.527,H,.055,c,M.PLANK,21)
 }
 for(let y of [.141,.092+H])q.box(0,y,.062,w,.083,.049,c,M.PLANK,21)
}
function vent(q,l,w,H,c){
 q.box(0,0,.039,w+.147,H+.137,.103,c,M.PLANK,31)
 q.front(0,0,.097,w,H,umber)
 if(l)for(let j=0,n=Math.ceil(H/.079);j<n;j++)q.box(0,H*((j+.5)/n-.5),.109,w,H/n*.61,.056,tint(c,.852),M.PLANK,17)
}
function shelf(q,l,y,t,w,d,c,edge){
 const x=w*.5,D=t-y
 q.b.quad(q.p(-x,y,0),q.p(x,y,0),q.p(x,t,-d),q.p(-x,t,-d),c,M.ROOF,unit(0,d,D),[-x/2.46,0,x/2.46,d/2.52])
 q.b.quad(q.p(-x,y-.094,0),q.p(-x,t-.094,-d),q.p(x,t-.094,-d),q.p(x,y-.094,0),edge,M.PLANK,unit(0,-d,-D))
 q.box(0,y-.072,0,w+.076,.185,.107,edge,M.PLANK)
 for(let s of pair)q.beam([s*x,y-.039,0],[s*x,t-.054,-d],.139,.119,edge,M.PLANK)
 if(l)for(let i=0,n=Math.ceil(w/.582);i<n;i++){
  let x=w*((i+.5)/n-.5)
  q.beam([x,y-.155,.052],[x,t-.166,-d],.085,.095,tint(edge,.841),M.PLANK)
 }
}
function rear543(b,r,l,nav){
 const f=new Frame(b,605.483,367.335,.008),q=new Frame(b,0,0)
 if(nav){
  nav.rect(q,598.117,365.436,.735,24.557)
  nav.rect(f,-.203,1.477,2.048,.934,.032)
  nav.rect(f,-5.492,-5.492,.553,11.413)
  return
 }
 border(q.sub(598.126,365.393,h),l,24.362,.779,1.421,fern,0,5404,true)

 slats(q.sub(597.451,364.094,h),l,21.967,1.755,cedar,.193)
 slats(q.sub(604.991,353.233),l,14.854,1.822,cedar,.161)
 q.flat(605.281,.12,367.315,14.482,28.074,moss,M.MOSS)
 skin(f,.007,-4.677,10.374,9.354,.046,2.983,0xd2c7af)
 skin(f,-2.251,-10.067,5.694,2.034,.032,2.837,0xd2c7af)
 skin(f,-.218,.456,2.946,1.282,.041,3.015,0xc2b49e)
 profile(f.sub(-5.185,-4.516,h),[[-5.004,2.929],[0,4.973],[4.816,3.041]],10.388,agate,putty,ivory,l,M.CLAP,M.ROOF,.318)
 beamGable(f.sub(-.237,1.105),l,2.913,3.192,3.024,3.758,agate,ivory,putty,M.CLAP,.353,.241,3)
 shelf(f.sub(-2.285,-11.409,pi),l,2.887,3.457,6.01,3.157,agate,ivory)
 for(let k of pair){
  const u=3.443*k
  highSash(f,l,u,1.72,2.308,1.386,2,ivory,glass,.142)
  course(f,u,0,3.317,.178,2.827,0xd3cebc,l)
  const p=f.sub(-k*5.192,-4.551,k*h)
  vent(p.sub(0,.028,0,3.563),l,.742,.514,cream)
  for(let x of [-2.171,1.89])sash(p,x,1.598,.026,1.874,1.314,2,ivory,l,2,glass)
 }
 transomDoor(f.sub(-.352,1.099),.014,.421,red,ivory,l,4)
 address(f,l,543,.557,2.221,1.138)
 landing(f.sub(-.201,1.094),l,1.984,.841,.427,2,concrete)
 sconce(f,-1.103,2.012,1.128,l)
 pave(f.sub(-.312,1.391),1.318,6.146,.143,concrete)
 border(f.sub(-3.708,.742),l,2.358,1.338,.822,yew,yellow,5543)
 border(f.sub(3.325,.59),l,3.217,1.118,.989,fern,rose,4431)
 if(l)for(let k of pair)downspout(f,4.912*k,.071,2.91,cream,l)
}
function littleGarage(b,r,l,nav){
 const q=new Frame(b,601.171,382.561,-h-.004),g=new Frame(b,0,0)
 if(nav){parkKip(nav,laneCars[0]);return}
 g.flat(605.207,.142,387.511,13.893,3.544,granite,M.GRAVEL)
 g.flat(608.189,.142,381.374,8.405,9.813,concrete,M.CONCRETE)
 g.flat(608.195,.147,374.021,8.421,4.963,granite,M.GRAVEL)
 let R=rng(5391)
 if(l)for(let i=0;i<2;i++)bush(g,601.816+1.998*i,.144,374.107,.81,.654,fern,R,l)
 skin(q,0,.014,6.763,5.379,.077,2.289,0xb7b48e)
 profile(q.sub(0,2.71),[[-3.62,2.304],[0,3.786],[3.618,2.298]],5.359,shale,putty,ivory,l,M.CLAP,M.ROOF,.214)
 overheadPanels(q.sub(.016,2.706),l,5.427,1.998,0xd8ccb4,true,8,4)
 vent(q.sub(0,2.711,0,2.921),l,.711,.448,cream)
 if(l){
  sconce(q,-3.045,1.816,2.714,l)
  for(let k of pair){
   let p=q.sub(-3.388*k,-.131,k*h)
   sash(p,.571,1.461,.019,1.591,.757,2,cream,l,1,glass)
   downspout(q,k*3.206,2.758,2.281,cream,l)
  }
 }
}
// Returns at the front of 539 run in an almost horizontal band at
// 1.60 m in the scan. The right-hand stair breaks that band and
// leads up to the porch on the left of the low side projection.
function porch539(q,l){
 let m=-.232,y=.814
 q.box(m,.387,-1.039,8.71,.822,2.068,0xb3977b,M.CLAP,31)
 q.box(m,y-.043,-1.051,8.836,.112,2.191,wood,M.PLANK)
 lattice(q.sub(m,.021),l,8.711,.602,light)
 q.box(m,2.987,-.166,8.974,.217,.281,ivory,M.PLANK)
 q.box(m,3.017,-1.166,8.829,.127,2.32,tint(vellum,.86),M.PLANK)
 let us=[-4.441,-1.766,1.872,3.778]
 for(let x of us){
  let p=q.sub(x,-.164)
  p.box(0,1.065,0,.337,.565,.366,vellum,M.CLAP)
  p.box(0,1.336,0,.384,.094,.407,ivory,M.PLANK)
  lathe(p,0,0,1.377,1.486,.109,ivory,l)
  if(l>1)for(let s of pair){
   p.beam([0,2.59,0],[s*.334,2.917,0],.057,.101,cream,M.PLANK)
   p.box(.105*s,2.82,.016,.059,.167,.095,cream,M.PLANK)
  }
 }
 for(let i=0;i<2;i++){
  const u=us[i],U=us[i+1]
  spindles(q,(u+U)*.5,-.128,.793,U-u-.177,.77,cream,l,true)
  q.box((u+U)*.5,1.601,-.143,U-u-.052,.072,.141,umber,M.PLANK)
 }
 for(let [x,n,c]of [[-1.107,539,navy],[2.886,541,plum]]){
  const f=q.sub(x,-1.859)
  transomDoor(f,.012,y,c,ivory,l,3)
  sconce(f,.724,2.373,.037,l)
  address(f,l,n,0,2.675,.192,cast)
  if(l)f.flat(0,.835,.547,.818,.471,cedar,M.FABRIC)
 }
 for(let x of [-2.989,.974])highSash(q.sub(x,-1.855),l,0,1.91,x<0?1.421:1.667,1.293,2,ivory,glass,.153,.49)
 let p=q.sub(2.811,.019)
 landing(p,l,1.653,1.344,y,5,0xb7a893)
 for(let k of pair){
  slopingRail(p,l,k*.857,.033,y,.137,1.251,cream,.817)
  newel(p,l,k*.843,1.289,.135,1.023,ivory,.144)
 }
 if(l){
  let R=rng(5391)
  pots(q,-3.831,-.703,R,l,.851,yellow,.824)
  pots(q,1.533,-.525,R,l,.791,0xd16451,.824)
  chair(q.sub(.338,-1.158,-.43,.829),l,cedar)
 }
}
function homer539(b,r,l,nav){
 const f=new Frame(b,605.279,408.084,-.033)
 const q=new Frame(b,0,0),D=q.sub(611.751,386.42)
 if(nav){
  nav.rect(f,2.827,.652,1.879,1.376)
  nav.rect(f,-2.834,.824,4.527,1.47,.012)
  nav.rect(q,598.13,397.989,.895,30.863,.037)
  nav.rect(q,603.043,386.962,1.635,.936)
  return
 }
 skin(f,-.067,-8.425,9.921,13.147,.032,3.721,wheat)
 skin(f,-.029,-16.27,9.81,4.179,.023,3.268,0xd3b48c)
 skin(f,-5.345,-4.542,1.537,5.967,.026,3.334,wheat)
 skin(f,-5.228,-9.351,.922,3.134,.016,3.473,wheat)
 skin(f,5.235,-9.703,1.018,8.411,.057,3.65,wheat)
 // The continuous roof drops again over the porch, with a shallow
 // relief at the right side bay and a second apron over the back.
 ridgeHip(f.sub(-.07,-1.915),10.692,12.738,4.039,3.747,5.841,agate,ivory,l)
 shelf(f.sub(-.128,.366),l,3.186,4.061,9.844,3.089,agate,ivory)
 shelf(f.sub(-.086,-18.748,pi),l,3.282,3.753,10.379,4.783,agate,ivory)
 ridgeHip(f.sub(-6.311,-4.643,h),6.858,5.493,2.571,3.391,4.593,agate,ivory,l)
 ridgeHip(f.sub(-5.991,-9.277,h),3.432,3.171,1.487,3.543,4.127,agate,ivory,l)
 ridgeHip(f.sub(6.109,-9.62,-h),8.925,5.267,2.397,3.677,4.469,agate,ivory,l)
 porch539(f,l)
 course(f,-.013,-1.852,9.838,.333,3.116,wheat,l,.122)
 for(let [x,z,a,w,num]of [[-6.106,-4.536,h,5.899,2],[-5.688,-9.409,h,2.932,1],[5.738,-9.709,-h,8.299,3],[-.129,-18.371,pi,9.626,3]]){
  const p=f.sub(x,z,a)
  course(p,.032,.021,w,.221,3.159,wheat,l,.119)
  for(let j=0;j<num;j++)highSash(p,l,w*((j+.5)/num-.5),1.945,1.247,1.412,j===1?2:1,ivory,glass,.119,j%2?.373:.117)
  for(let k of pair)p.box(k*(w*.5-.061),1.687,.079,.11,3.203,.123,ivory,M.PLANK)
 }
 const corner=f.sub(-5.463,-.886,pi/4)
 corner.box(0,1.621,0,2.42,3.164,.147,wheat,M.CLAP)
 highSash(corner.sub(0,.079),l,0,1.943,1.317,1.382,2,ivory,glass,.127,.198)
 shelf(corner.sub(0,.117),l,3.156,3.721,2.441,1.492,agate,ivory)
 downspout(f,-4.538,-.021,3.161,ivory,l,.391)
 downspout(f,3.876,-.026,3.16,ivory,l,.398)
 // Short cap on the small opening which interrupts the main hip.
 profile(f.sub(-.307,-2.503),[[-1.067,4.021],[0,5.086],[1.041,4.015]],1.815,agate,wheat,ivory,l,M.CLAP,M.ROOF,.121)
 vent(f.sub(-.345,-2.49,0,4.446),l,.509,.332,ivory)
 for(let v of [-4.286,-3.068])highSash(f.sub(4.888,v,-h),l,0,1.899,.81,1.374,1,ivory,glass)
 f.flat(-1.297,.117,3.227,10.475,6.06,moss,M.MOSS)
 flags(f.sub(2.829,1.339),1.37,5.009,0xad9e86,540,l)
 border(f.sub(-2.828,.852),l,4.971,1.474,1.094,leaf,rose,53921)
 border(f.sub(.892,.516),l,1.457,1.041,.503,fern,yellow,53922)
 border(q.sub(598.014,397.116,h),l,31.809,.841,1.315,yew,0,5403,true)
 border(q.sub(600.926,412.824),l,4.912,1.147,.597,yew,0,5405)
 border(q.sub(605.838,412.977),l,2.639,1.21,.569,willow,rose,5406)
 slats(q.sub(597.451,394.413,h),l,38.495,1.755,cedar,.193)
 q.flat(605.281,.124,386.101,14.483,9.541,moss,M.MOSS)
 q.flat(611.749,.142,395.446,2.197,18.45,concrete,M.CONCRETE)
 pave(D,2.173,27.843,.149,0xb7a791,M.CONCRETE,9)
 pave(q.sub(609.617,407.948),2.406,6.318,.152,0xb7a791,M.CONCRETE,2)
 if(l){
  const R=rng(53957)
  cart(q.sub(603.091,386.785,-h+.012),l,0x295345)
  cart(q.sub(602.318,386.863,-h-.032),l,0x314d64)
  for(let i=0;i<15;i++)tuft(f,R.b(-5.772,1.798),.135,R.b(1.283,2.423),R.b(.258,.672),R.b(.342,.634),R.pick([moss,olive,yew]),R)
  pots(f,1.441,.854,R,l,.734,yellow)
 }
}


function fourlight(f,l,w,y,c,frame){
 const p=f.sub(0,.019)
 p.box(0,y/2,.044,w+.158,y+.193,.125,frame,M.PLANK)
 p.box(0,y/2,.145,w,y,.097,c,M.PLANK,29)
 p.front(0,.677,.212,w-.159,1.054,tint(c,.826),M.PLANK)
 p.front(0,1.594,.219,w-.172,.592,glass,M.WINDOW,[0,0,1,1])
 p.box(0,1.589,.235,.057,.59,.032,c,M.PLANK)
 p.box(0,1.589,.236,w-.174,.049,.031,c,M.PLANK)
 if(l){
  p.box(.339,.958,.241,.064,.212,.037,cast,M.METAL)
  p.ball(.331,.978,.289,.046,fade,M.CHROME)
  p.box(0,.086,.184,w+.112,.069,.232,frame,M.PLANK)
  p.front(0,1.119,.221,.293,.047,cast)
  p.box(0,1.306,.269,w-.175,.071,.096,tint(c,1.07),M.PLANK)
  for(let k of pair)p.box(k*.163,.657,.216,.286,.739,.019,tint(c,.921),M.PLANK,21)
 }
}
function cornerPost(p,l,c){
 p.box(0,.633,0,.423,1.174,.436,c,M.BRICK)
 p.box(0,1.237,0,.511,.145,.527,light,M.STONE)
 p.pole(0,0,1.298,1.301,.237,ivory,M.PLANK,.146,4)
 p.box(0,2.577,0,.304,.119,.317,ivory,M.PLANK)
 if(!l)return
 p.box(0,1.349,0,.416,.083,.393,ivory,M.PLANK)
 p.box(0,2.476,0,.318,.036,.327,ivory,M.PLANK)
 p.box(0,2.378,0,.257,.042,.258,tint(c,.866),M.PLANK)
}
function rear563(b,r,l,nav){
 const f=new Frame(b,620.643,375.981,.004),q=new Frame(b,0,0)
 if(nav){
  parkKip(nav,laneCars[1])
  nav.rect(q,612.806,365.758,.126,25.303)
  nav.rect(f,2.817,.641,2.132,1.441)
  nav.rect(f,-3.197,1.188,2.531,2.063)
  nav.rect(f,-6.88,-7.61,.818,24.615)
  return
 }
 q.flat(620.216,.122,371.994,15.141,37.452,moss,M.MOSS)
 q.flat(614.308,.137,367.347,2.597,17.679,concrete,M.GRAVEL)
 slats(q.sub(612.838,366.209,h),l,25.317,1.734,cedar,.18)
 // A steep transverse ridge with a central room in the roof and a
 // much lower L-shaped wing returning to the rear parcel fence.
 skin(f,-.011,-3.143,9.755,6.341,.073,3.436,canvas)
 skin(f,.811,-8.54,11.383,5.123,.05,2.996,0xd4c5a9)
 skin(f,-.332,-4.583,9.348,5.422,3.101,5.523,canvas)
 profile(f.sub(-4.817,-4.668,h),[[-2.575,5.743],[0,7.609],[2.976,5.489]],9.16,shale,canvas,ivory,l,M.CLAP,M.ROOF,.345)
 profile(f.sub(-.154,-1.856),[[-2.694,5.547],[0,7.378],[2.673,5.56]],2.721,shale,canvas,ivory,l,M.CLAP,M.ROOF,.197)
 for(let j of pair){
  let p=f.sub(-4.832*j,-4.61,h*j)
  highSash(p,l,.181,4.667,2.688,1.419,3,cream,glass,.117,.221)
  vent(p.sub(.046,.061,0,6.218),l,.742,.408,cream)
 }
 highSash(f.sub(-.116,-1.806),l,0,4.716,2.574,1.257,3,cream,glass,.139,.194)
 vent(f.sub(-.151,-1.824,0,6.179),l,.647,.459,cream)
 course(f.sub(0,-1.837),-.119,.061,5.043,3.697,5.489,canvas,l)
 shelf(f.sub(.004,.393),l,3.431,3.779,10.426,2.374,agate,ivory)
 shelf(f.sub(.792,-11.431,pi),l,2.951,4.829,11.963,4.495,agate,ivory)
 shelf(f.sub(5.668,-5.651),l,4.051,4.816,2.267,1.785,agate,ivory)
 skin(f,5.637,-6.429,1.768,1.522,2.723,4.095,canvas)
 for(let v of [-4.722,4.681])downspout(f,v,.077,3.441,ivory,l,.308)
 for(let x of [-3.085,.286])highSash(f,l,x,1.973,2.342,1.478,3,cream,glass,.178,.631)
 course(f,0,.044,9.677,.338,3.081,canvas,l,.136)
 landing(f.sub(2.853,.11),l,2.033,1.199,.694,4,concrete)
 fourlight(f.sub(2.921,.029,0,.611),l,.984,2.057,plum,ivory)
 sconce(f,2.164,2.292,.111,l)
 address(f,l,563,3.597,2.32,.117)
 pave(f.sub(2.854,1.167),1.457,5.54,.144,warmstone)
 border(f.sub(-3.244,1.104),l,2.862,1.733,1.04,fern,rose,5631)
 border(f.sub(.397,.907),l,2.565,1.481,.671,leaf,0,5632)
 border(f.sub(-6.913,-7.756,h),l,22.826,.869,1.49,leaf,0,5633,true)
 if(l){
  let R=rng(5634)
  cart(f.sub(-5.683,-1.784),l,0x395648)
  cart(f.sub(-5.66,-2.515),l,0x41433f)
  pots(f,3.86,1.319,R,l,.983,yellow)
 }
}
const warmstone=0xafa48d
function homer559(b,r,l,nav){
 const f=new Frame(b,622.959,405.585,-.012)
 const q=new Frame(b,0,0)
 if(nav){
  nav.rect(f,-1.136,.493,1.777,.953,.058)
  nav.rect(f,-3.179,.871,1.028,1.458)
  nav.rect(f,3.481,2.234,.81,2.853,.022)
  nav.rect(f,4.622,-8.618,.103,33.191,.04)
  nav.rect(q,618.742,400.962,1.048,4.133)
  nav.rect(f,-4.221,-13.236,1.001,1.629,.021)
  nav.rect(q,617.788,407.336,1.677,1.245)
  return
 }
 const edge=0xe7d1ac,body=0x9f9771,lightcoat=0xbaac8a,roof=0x70655a
 skin(f,-.061,-10.039,7.446,16.977,.031,2.911,body)
 skin(f,-1.283,-18.451,4.987,1.362,.042,2.962,body)
 skin(f,1.942,-.818,3.404,3.885,.052,2.942,lightcoat)
 skin(f,-1.769,-1.911,3.944,.216,.124,2.973,body)
 skin(f,3.143,-6.361,.918,7.432,.032,2.841,body)
 profile(f.sub(-.123,-2.831),[[-4.018,2.917],[.047,5.241],[3.861,2.891]],14.139,roof,body,edge,l,M.CLAP,M.ROOF,.316)
 profile(f.sub(-1.331,-15.692),[[-2.758,2.909],[.014,4.611],[2.746,2.929]],3.433,roof,body,edge,l,M.CLAP,M.ROOF,.249)
 // The gable over the entry faces the driveway. Only the short
 // projection in front of the right-hand room faces the street.
 beamGable(f.sub(-3.698,-2.553,h),l,5.151,7.336,2.995,5.273,roof,edge,body,M.CLAP,.391,.37,5)
 profile(f.sub(1.941,1.157),[[-1.832,2.865],[0,4.478],[1.883,2.863]],3.153,roof,lightcoat,edge,l,M.SHAKE,M.ROOF,.28)
 f.box(1.941,4.303,1.329,.14,.156,.495,edge,M.PLANK)
 vent(f.sub(1.937,1.174,0,3.375),l,.643,.344,ivory)
 vent(f.sub(-3.713,-2.574,h,3.967),l,.849,.448,ivory)
 highSash(f.sub(1.949,1.123),l,0,1.697,2.239,1.45,3,ivory,glass,.168,.287)
 course(f.sub(1.924,1.119),.006,.028,3.373,.356,2.671,lightcoat,l,.13)
 for(let p of [f.sub(-3.789,-10.352,h),f.sub(3.678,-9.696,-h)]){
  course(p,0,.014,15.442,.322,2.727,body,l,.128)
  for(let [x,w]of [[-5.788,1.849],[-2.574,1.53],[1.417,1.421],[4.386,2.042]]){
   if(p.x<620&&x< -2&&x> -4)continue
   highSash(p,l,x,1.594,w,1.274,2,ivory,glass,.127,.227)
  }
  for(let s of pair)downspout(p,7.461*s,.037,2.894,edge,l)
 }
 let side=f.sub(-3.751,-13.224,h)
 beamGable(side,l,3.841,3.456,2.765,4.114,roof,edge,body,M.SHAKE,.29,.31,3)
 fourlight(side.sub(-.193,.049,0,.491),l,.918,2.021,panel,ivory)
 landing(side.sub(-.169,.054),l,1.583,1.029,.489,3,concrete)
 sconce(side,.616,2.136,.124,l)
 address(side,l,561,.586,1.674,.127)
 chimney(f.sub(-2.532,-9.272),l,.722,.728,3.912,5.682,rust)
 // Shaded timber porch and the low step at the walk.
 f.box(-1.757,.239,-.815,3.956,.379,1.811,stoneTrim,M.STONE)
 f.box(-1.753,.441,-.794,4.043,.084,1.924,light,M.CONCRETE)
 f.box(-1.69,2.666,-.024,4.197,.228,.223,body,M.CLAP)
 f.box(-1.731,2.821,-.823,4.112,.171,2.114,edge,M.PLANK)
 f.box(-1.791,2.873,-.008,4.07,.069,.272,ivory,M.PLANK)
 f.box(-3.641,2.688,-.84,.176,.216,1.667,body,M.PLANK)
 fourlight(f.sub(-1.161,-1.532,0,.456),l,.923,2.008,red,ivory)
 highSash(f.sub(-2.662,-1.551),l,0,1.652,1.338,1.277,2,ivory,glass)
 sconce(f,-.323,1.997,-1.491,l)
 for(let x of [-3.563,.057])cornerPost(f.sub(x,.007),l,rust)
 address(f,l,559,.082,.938,.265)
 landing(f.sub(-1.14,.169),l,1.693,.694,.492,2,concrete)
 spindles(f,-2.743,.041,.456,1.356,.737,ivory,l,false)
 spindles(f.sub(-3.574,-.832,h),0,0,.451,1.453,.732,ivory,l,false)
 f.box(-2.723,1.19,.047,1.369,.083,.12,red,M.PLANK)
 // Shared driveway, the right-hand fence behind the palm,
 // and a curving walk from the sidewalk.
 q.flat(620.217,.128,402.019,15.139,23.562,tint(moss,.923),M.MOSS)
 pave(q.sub(614.608,375.861),3.639,38.39,.149,concrete,M.CONCRETE,12)
 let path=[[621.944,406.143],[621.17,408.314],[620.235,410.145],[618.634,411.583],[615.543,412.917]]
 for(let j=1;j<path.length;j++){
  let p=segment(b,...path[j-1],...path[j])
  p.flat(0,.138+j*.003,0,p.len+.241,1.191,tint(0xb9ab98,.97+j*.017),M.CONCRETE)
 }
 flags(q.sub(619.701,408.269),1.126,5.963,stoneTrim,559,l)
 pave(q.sub(624.998,380.984),1.154,7.782,.141,warmstone)
 q.flat(620.34,.137,383.385,8.683,1.203,warmstone,M.GRAVEL)
 slats(q.sub(627.699,393.491,h),l,40.315,1.827,cedar,.154)
 border(q.sub(618.891,400.558,h),l,4.211,.944,.816,yew,0,5590)
 border(q.sub(617.743,407.37),l,1.971,1.464,1.149,plantTrim,0,5591)
 border(q.sub(626.592,407.927,h),l,2.495,.819,1.478,leaf,rose,5592)
 border(q.sub(622.32,412.968),l,1.901,.831,.631,leaf,yellow,5593)
 border(q.sub(626.727,411.46,h),l,3.211,.956,1.153,fern,0,5594,true)
 border(q.sub(619.58,406.311),l,1.289,.951,.737,plantTrim,rose,5595)
 border(q.sub(622.272,407.268),l,.841,.995,.634,yew,0,5596)
 border(q.sub(627.031,379.386,h),l,6.298,.913,1.017,leaf,0,5639)
 if(l){
  let R=rng(7559)
  pots(f,-2.206,-.663,R,l,.738,yellow,.485)
  pots(f,-2.689,.332,R,l,1.099,rose,.146)
  for(let i=0;i<19;i++)tuft(q,R.b(622.264,626.894),.132,R.b(407.818,413.713),R.b(.271,.653),R.b(.178,.462),R.pick([moss,olive,leaf]),R)
  bush(q,624.436,.167,407.302,.679,.781,yew,R,l,rose)
 }
}
const stoneTrim=0xb3a48d,plantTrim=0x566d38
export const quietLane={55824:homer539,55825:littleGarage,55827:rear543,55823:homer559,55826:rear563}

