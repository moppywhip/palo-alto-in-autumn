// David Solnick's four CityLofts at 455 Forest. The asymmetric roof
// rises to the east. Setbacks, deck levels and solar arrays follow
// the orthophoto and the measured 3DEP roof edges.
import {Frame} from './mesh.js'
import {M,pi,rng,tint,round} from './palette.js'
import {sign} from './atlas.js'
import {slider,rail,touchpad,boxDoor} from './eastHomeModern.js'
import {pair,skin,pave,border} from './eastHomeParts.js'
import {slats} from './eastHomeContemporary.js'
import {pots} from './garden.js'
import {chair} from './props.js'
const h=pi*.5
const amber=0xb87743,cedar=0x925d36,cream=0xefe7d2,bone=0xd9ccb7,blue=0x5e7577
const hearth=0x51483b,iron=0x414442,chrome=0xbab5a9,ash=0x868376,plaster=0xe0d7c2
const pitch=x=>10.307+(x-444.122)*.0929
function shed(f,l,x,X,z,Z){
 // Coplanar slope, insulated core and a dark standing seam along
 // each end. Normals are explicit at the folded metal returns.
 const A=(u,v,r=0)=>f.p(u,pitch(u)+r,v)
 const blueGray=0x918e83
 f.b.quad(A(x,Z),A(X,Z),A(X,z),A(x,z),0xe3ddd1,M.METAL,[-.0925,.996,0])
 f.b.quad(A(x,z,-.248),A(X,z,-.248),A(X,Z,-.248),A(x,Z,-.248),bone,M.STUCCO,[.0925,-.996,0])
 for(let v of [z,Z]){
  f.b.quad(A(x,v,-.249),A(X,v,-.249),A(X,v),A(x,v),ash,M.METAL,[0,0,v===z?-1:1])
  if(l)f.beam([x,pitch(x)-.026,v],[X,pitch(X)-.026,v],.068,.115,blueGray,M.METAL)
 }
 for(let u of [x,X]){
  f.box(u,pitch(u)-.129,(z+Z)*.5,.077,.267,Z-z+.061,blueGray,M.METAL)
 }
}
function solar(f,l,x,z,n){
 let w=1.666,d=1.091
 for(let j=0;j<n;j++){
  let a=z+j*d
  f.beam([x-.5*w,pitch(x-.5*w)+.112,a],[x+.5*w,pitch(x+.5*w)+.112,a],.077,d-.039,0x333c44,M.METAL)
  if(!l)continue
  f.beam([x-.5*w,pitch(x-.5*w)+.169,a],[x+.5*w,pitch(x+.5*w)+.169,a],.022,d-.042,0x263642,M.GLASS)
  for(let k of [-.5,0,.5])f.box(x+k*w,pitch(x+k*w)+.169,a,.029,.067,d-.035,chrome,M.METAL,31)
 }
}
function boards(q,l,w,b,t,c,vertical=true){
 q.front(0,(b+t)*.5,.013,w,t-b,tint(c,.719),M.PLANK)
 if(!l)return
 const n=round((vertical?w:t-b)/(l===2?.134:.284))
 for(let j=0;j<n;j++){
  let x=vertical?w*((j+.5)/n-.5):0
  let y=vertical?(b+t)/2:b+(j+.5)*(t-b)/n
  let color=tint(c,.884+(j*13%17)*.0147)
  q.box(x,y,.042,vertical?w/n-.016:w,vertical?t-b:(t-b)/n-.015,.051,color,M.PLANK,29)
 }
}
function roll(q,l,w,t){
 q.box(0,t*.5+.052,.037,w+.199,t+.048,.151,iron,M.METAL)
 const count=5,H=(t-.416)/count
 for(let j=0;j<count;j++){
  let y=.194+H*(j+.5)
  q.box(0,y,.126,w,H-.026,.059,tint(amber,.92+j*.029),M.PLANK,29)
  if(j===count-1)for(let i=0;i<5;i++){
   let x=(i-2)*w/5
   q.box(x,y,.162,w*.186,H*.834,.036,hearth,M.METAL)
   q.front(x,y,.183,w*.173,H*.748,0x7d9394,M.WINDOW,[0,0,1,1])
  }
  if(l>1&&j<count-1)for(let s of pair)q.front(0,y+H*.163*s,.164,w-.024,.009,0x835338)
 }
 q.box(0,t-.042,.131,w,.335,.113,chrome,M.METAL)
 if(l)for(let j=0;j<3;j++)q.front(0,t-.11+.079*j,.19,w-.132,.022,hearth)
}
function entryCourt(q,l,addr){
 // Deep-set stained wood door flanked by a single glass sidelight.
 q.box(0,1.813,-.014,4.596,3.373,.098,bone,M.STUCCO,29)
 boards(q.sub(-1.557,.068),l,1.258,.111,3.422,cedar)
 q.box(.268,1.534,.124,2.177,2.686,.151,iron,M.METAL)
 boxDoor(q.sub(.632,.155,0,.391),l,amber,false)
 slider(q,l,-.341,1.492,.197,.789,2.197,1,chrome,.208)
 slider(q,l,.143,2.648,.199,1.884,.344,1,chrome,.086)
 touchpad(q.sub(1.491,.126),l)
 q.box(.346,.254,.723,2.757,.245,1.232,0xbab1a4,M.CONCRETE)
 q.box(.346,.175,1.521,3.009,.127,.406,0xb3a899,M.CONCRETE)
 q.flat(.534,.382,.718,.934,.672,0x765739,M.FABRIC)
 q.box(-1.546,1.768,.181,.914,.627,.088,0x483a2b,M.METAL)
 sign(q,-1.55,1.809,.231,.72,.292,addr,cream,'Sans',532,3)
 q.front(-1.547,1.564,.229,.579,.025,0xb9a284)
 for(let x of [-.891,1.477]){
  q.box(x,2.274,.168,.086,.494,.087,iron,M.METAL)
  q.box(x,2.26,.228,.118,.288,.08,0xffeab7,M.GLOW)
 }
 q.box(.319,2.983,1.133,2.736,.103,2.266,iron,M.METAL)
 q.box(.32,2.911,1.139,2.624,.053,2.111,0xc9b690,M.PLANK)
 for(let s of pair){
  let x=.318+1.224*s
  q.pipe([x,3.543,.042],[x,2.997,2.113],.026,iron,M.METAL,.021,6)
  q.box(x,3.053,.186,.069,.157,.129,chrome,M.METAL)
 }
 if(l)pots(q,-1.621,.712,rng(q.x+.882),l,.931,0xeca16e,.148)
}
function penthouse(q,l,w,lo,hi){
 // A full-width glass wall beneath a rising shed with fixed high
 // lights to match the slanted soffit.
 const a=6.687,t=9.659,n=round(w/1.35)
 slider(q,l,0,(a+t)/2,.036,w-.113,t-a,n,iron,.151,0x879693)
 for(let i=0;i<n;i++){
  let x=w*(i/n-.5),X=x+w/n
  let y=lo+(hi-lo)*i/n-.229,Y=y+(hi-lo)/n
  if(y>t+.048&&Y>t+.048){
   q.b.quad(q.p(x,t+.021,.034),q.p(X,t+.021,.034),q.p(X,Y,.034),q.p(x,y,.034),0x7c8a8a,M.WINDOW,[-q.v,0,q.u],[0,0,1,1])
   if(l)q.box(x,(t+y)*.5,.073,.067,y-t,.094,iron,M.METAL,29)
  }
 }
 q.beam([-w/2,lo-.245,.078],[w/2,hi-.245,.078],.11,.116,iron,M.METAL)
}
function east(q,l,w,k){
 const R=rng(k)
 skin(q,0,-.505,w,1.022,.137,10.961,plaster,M.STUCCO)
 // The face turns at each of the internal units. The recessed west
 // returns are shorter than the main exposed window wall.
 for(let x of [w*-.231,w*.244]){
  for(let j=0;j<2;j++){
   let y=1.871+j*3.096
   slider(q,l,x,y,.052,w*.225,j===0?1.437:2.081,3,iron,R.b(.09,.821),0x9b9995)
  }
  slider(q,l,x,8.53,.046,w*.347,2.956,4,iron,R.b(.057,.289))
  if(l)for(let i=0;i<5;i++)q.box(x,10.171+i*.123,.141,w*.343,.037,.16,ash,M.METAL,31)
 }
 q.box(0,5.514,.064,w*.099,10.764,.164,0x9b9c94,M.STUCCO,29)
 for(let v of [3.411,6.448])q.box(0,v,.113,w,.071,.133,cream,M.STUCCO,17)
}
function west(q,l,w,k){
 const R=rng(k)
 skin(q,0,-.542,w,1.103,.111,9.309,0xc3b8a6,M.STUCCO)
 for(let i=0;i<3;i++){
  const x=w*((i+.5)/3-.5)
  for(let j=0;j<3;j++){
   const y=1.963+2.947*j,n=(i===1||j===0)?1:3
   slider(q,l,x,y,.061,n===1?1.114:3.777,n===1?1.329:2.237,n,iron,R.b(.101,.899))
  }
  if(l&&i===1)boards(q.sub(x+1.734,.031),l,1.196,.219,9.199,amber)
 }
}
function south(f,l){
 const g=f.sub(451.739,272.013)
 roll(g,l,5.156,2.839)
 g.box(0,3.096,-.063,5.811,.652,.243,cream,M.STUCCO)
 for(let s of pair){
  g.box(s*2.789,1.742,-1.436,.325,3.29,3.089,cream,M.STUCCO)
  g.box(s*2.762,1.952,.144,.126,.598,.127,iron,M.METAL)
  g.box(s*2.768,1.964,.202,.101,.412,.083,0xffdf96,M.GLOW)
 }
 // Lower enclosed suite and forward balcony on the left. The wood
 // screen serves as a buffer between the long driveway and the walk.
 entryCourt(f.sub(446.273,269.883),l,'455')
 f.box(448.625,1.792,270.591,.293,3.317,3.351,cream,M.STUCCO)
 f.box(443.915,1.746,270.826,.324,3.203,2.686,plaster,M.STUCCO)
 f.box(449.152,3.348,270.704,10.645,.286,2.883,0xb9b2a4,M.CONCRETE)
 f.flat(451.71,.149,274.654,5.492,5.421,0xb5ad9e,M.CONCRETE)
 for(let x of [448.992,450.648,452.644,454.441])f.flat(x,.154,274.731,.022,5.218,0x827a6d)
 pave(f.sub(446.653,271.434),2.653,1.964,.146,0xc4baaa)
 // The lower roofs appear as two distinct shadows under the large
 // high deck. A timber-clad return continues up to the shed fascia.
 f.box(448.083,3.591,269.51,9.809,.189,2.513,cream,M.STUCCO)
 f.box(446.811,6.586,269.133,5.217,.204,3.059,ash,M.CONCRETE)
 f.box(451.257,6.544,269.102,3.759,.207,3.127,ash,M.CONCRETE)
 f.box(451.897,6.46,269.283,.111,.249,2.919,iron,M.METAL)
 f.box(450.211,6.618,270.643,5.949,.136,.118,cream,M.STUCCO)
 f.b.quad(f.p(444.812,9.685,266.644),f.p(454.682,9.685,266.644),f.p(454.682,pitch(454.682)-.222,266.644),f.p(444.812,pitch(444.812)-.222,266.644),plaster,M.STUCCO,[0,0,1])
 f.box(450.164,9.527,268.944,5.919,.193,3.773,chrome,M.METAL)
 for(let s of pair)f.box(450.168+s*2.851,8.177,270.69,.117,2.553,.137,iron,M.METAL,29)
 rail(f.sub(446.602,270.674),l,4.738,3.692,1.063,iron,7)
 rail(f.sub(450.16,270.627),l,5.821,6.664,1.164,iron,7)
 for(let s of pair)rail(f.sub(450.163+s*2.865,268.839,-h),l,3.537,6.673,1.157,iron,7)
 rail(f.sub(444.298,269.205,-h),l,2.933,3.687,1.071,iron,7)
 slats(f.sub(448.973,269.237,h),l,2.652,6.472,cedar,.127,3.632)
 boards(f.sub(445.51,266.679),l,2.894,6.212,10.282,amber,true)
 slider(f,l,450.719,8.189,266.759,6.826,2.852,5,iron,.198)
 for(let x of [446.614,451.986])slider(f,l,x,5.132,268.015,4.146,2.237,3,iron,.309)
 skin(f,449.183,266.437,10.479,3.099,.114,6.412,cream,M.STUCCO)
 skin(f,449.531,265.719,10.377,1.812,6.448,9.81,buff,M.STUCCO)
 f.box(449.248,6.524,268.177,10.891,.083,.648,cream,M.METAL)
 f.box(449.242,3.336,269.831,10.987,.136,.658,ash,M.METAL)
 if(l){
  const R=rng(455)
  for(let [x,z,y] of [[444.821,269.684,3.693],[452.121,269.58,6.652]]){
   pots(f,x,z,R,l,1.171,0,y)
  }
  for(let x of [448.31,449.929])chair(f.sub(x,269.239,x>449?.424:-.281,x>449?6.654:6.692),l,0x8c6944,iron)
  border(f.sub(444.194,271.985),l,1.613,.689,.954,0x577343,0xd98d52,4554)
  border(f.sub(455.671,266.352,h),l,9.998,1.582,.946,0x40542f,0xb99e61,4555,true)
 }
}
const buff=0xbfb299
function inner(q,l){
 // Upper timber court and connecting passage over the motor entrance.
 skin(q,0,-.627,10.371,1.239,.077,7.511,cream,M.STUCCO)
 roll(q.sub(1.779,.119),l,4.802,2.82)
 entryCourt(q.sub(-2.851,.069),l,'455')
 slider(q,l,-1.337,5.003,.073,6.842,2.288,4,iron,.212)
 for(let x of [2.634,3.51,4.397])q.box(x,4.244,.067,.119,6.448,.163,cedar,M.PLANK)
}
export function forest455(b,r,l,nav){
 const f=new Frame(b)
 if(nav){
  nav.rect(f,448.678,270.638,.283,3.241,.024)
  nav.rect(f,455.714,266.357,1.541,9.929,.024)
  return
 }
 skin(f,449.631,257.148,10.175,17.894,.094,9.792,plaster,M.STUCCO)
 skin(f,449.421,226.717,10.347,19.756,.093,9.786,plaster,M.STUCCO)
 for(let [a,b] of [[220.269,235.114],[248.019,265.932]]){
  east(f.sub(454.733,(a+b)/2,-h),l,b-a,455+a)
  west(f.sub(444.414,(a+b)/2,h),l,b-a,455+b)
 }
 // Projecting left roof extension on the south wing and the returns.
 for(let [A,B,a,b] of [[444.133,455.528,258.113,267.013],[446.881,455.551,246.976,258.057],[446.837,455.59,220.974,236.039],[446.879,452.582,216.117,220.924]])shed(f,l,A,B,a,b)
 for(let [x,z,n] of [[451.218,260.11,6],[453.274,260.126,6],[449.176,251.694,5],[451.212,251.684,5],[453.258,251.687,5],[451.241,223.261,5],[453.272,223.281,5],[449.187,229.85,5],[451.23,229.862,5],[453.261,229.872,5]])solar(f,l,x,z,n)
 for(let [z,d] of [[227.642,23.489],[251.798,12.333]]){
  f.box(445.714,9.314,z,3.193,.218,d,0xc6bdae,M.METAL)
  f.box(447.094,9.772,z,.149,1.098,d-.725,plaster,M.STUCCO)
 }
 skin(f,452.937,218.841,2.038,3.648,.079,6.368,blue,M.STUCCO)
 penthouse(f.sub(449.617,216.722,pi),l,5.172,pitch(452.192),pitch(447.147))
 penthouse(f.sub(451.01,235.991),l,7.861,pitch(447.142),pitch(454.903))
 penthouse(f.sub(451.01,247.226,pi),l,7.861,pitch(454.903),pitch(447.142))
 for(let x of [446.864,452.257])slider(f.sub(x,216.654,pi),l,0,5.128,.041,4.275,2.056,3,iron,.412)
 roll(f.sub(451.863,216.632,pi),l,5.181,2.86)
 entryCourt(f.sub(446.644,216.645,pi),l,'455')
 skin(f,449.398,238.212,9.993,2.512,.087,7.546,bone,M.STUCCO)
 skin(f,449.325,245.218,10.141,2.551,.116,7.533,plaster,M.STUCCO)
 f.box(448.717,7.631,241.575,9.293,.279,5.406,chrome,M.METAL)
 f.box(448.718,4.418,241.551,8.924,.219,4.604,ash,M.METAL)
 for(let s of pair){
  const q=f.sub(448.751+4.521*s,241.59,-s*h)
  slider(q,l,0,6.012,.083,4.535,2.877,4,iron,.644)
  for(let v of [-2,2])q.box(v,2.241,.033,.212,4.286,.162,ash,M.METAL)
 }
 inner(f.sub(449.111,239.463),l)
 inner(f.sub(449.166,243.907,pi),l)
 south(f,l)
}
