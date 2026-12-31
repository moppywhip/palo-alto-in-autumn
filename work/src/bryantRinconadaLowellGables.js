// 300 Lowell. The street looks up at two very different gables. A long
// low dormer runs along Bryant. A higher, shorter gable sits over the
// garage on Lowell. A single-storey entrance links the two wings.
import {M,tint,rng,pi,sin,cos} from './palette.js'
import {E,N,S,W,both,rect,hipX,hipZ,gableZ,ridge,shed,chimney} from './bryantNeighborsRoof.js'
import {lights,porchLight,entry,number,drain,garage,column} from './bryantNeighborsTrim.js'
import {strip,slab,ribbon,loam,row,stoop} from './bryantNeighborsYard.js'
import {bunch,sedge} from './bryantNeighborsGrass.js'
import {parked} from './bryantApproachTile.js'
import {property} from './bryantRinconadaYard.js'
import {Frame} from './mesh.js'
import {seatRow} from './benches.js'
import {verge} from './bryantRinconadaLowell.js'

const trim=0xece9dd,green=0xa3aaa4,roof=0x4a4945,ink=0x413b34
const paint={color:green,trim,roof,material:M.SHAKE,skirt:.356,foundation:0x797261,stone:M.STONE}
const opening=197.497,entrance=1699.636
const garageX=202.459,frontZ=1698.936
const plan=[
 185.362,1698.247,185.362,1710.253,191.997,1710.253,191.997,1710.515,
 198.764,1710.515,198.764,1713.501,205.885,1713.501,205.885,1708.662,
 206.731,1708.126,206.731,1704.187,205.791,1703.566,205.791,frontZ,
 199.126,frontZ,199.126,entrance,196.215,entrance,196.215,1699.319,192.739,1699.319,192.739,1698.247]
const heights=[3.931,3.875,3.982,3.936,2.433,2.323,[2.323,5.523],3.667,3.579,3.785,
 5.562,5.537,5.527,3.936,3.912,4.326,4.023,3.875]
function silhouette(f,l){
 const front={...paint,inset:.418,spring:3.859}
 gableZ(f,l,front,184.946,1697.923,194.225,1710.563,3.712,6.943,1698.241,1710.255)
 // Extend a dormer wall only as far down as the original roof plane.
 for(const [x,X,a,lo,hi]of [[186.813,186.514,W,6.181,6.921],[192.495,192.751,E,6.169,6.912]]){
  const q=f.sub(x,1704.233,a)
  shed(f.sub(X,1704.233,a),l,paint,10.32,3.05,lo,hi)
  q.front(0,5.489,0,9.739,1.267,green,M.SHAKE)
  const d=Math.abs(189.603-x)
  for(const s of both){
   const z=4.859*s
   const A=q.p(z,4.872,0),B=q.p(z,6.085,0),C=q.p(z,6.768,-d)
   q.b.tri(...(s<0?[A,B,C]:[C,B,A]),green,M.SHAKE)
  }
  if(a===W){
   lights(q,l,-3.147,5.569,2.315,.757,3,-2,trim)
   lights(q,l,0,5.552,1.132,.735,1,2,trim)
   lights(q,l,3.037,5.583,2.561,.794,3,-2,trim)
   for(let z=-4.792;z<4.827;z+=.601)q.box(z,6.019,.197,.103,.116,.229,trim,M.PLANK)
  }
 }
 // Cross roof over the entrance. The short north slope is pitched
 // more gently above the oriel than it is over the front door.
 const cross={...paint,spring:3.259}
 hipX(f,l,cross,190.261,1698.591,201.517,1710.596,3.359,6.646,.612,.808)
 shed(f.sub(194.393,1698.921,N),l,paint,3.797,1.948,4.363,4.841)
 f.sub(194.442,1699.302,N).front(0,4.332,0,3.684,.179,green,M.SHAKE)
 shed(f.sub(193.708,1710.499,S),l,paint,4.483,2.599,4.111,4.827)
 const high={...paint,spring:5.472,inset:.499}
 ridge(f.sub(202.468,0),l,high,3.857,1698.827,1710.721,5.323,8.194,frontZ,null,0,1.795)
 shed(f.sub(202.206,1713.936,S),l,paint,8.156,4.146,2.262,4.225)
 hipZ(f,l,paint,202.742,1703.064,207.064,1708.955,3.508,4.751,1.754,1.831)
 shed(f.sub(202.527,1697.734,N),l,paint,7.287,1.947,2.911,3.996)
 chimney(f,l,191.829,1707.816,.707,1.021,7.266,0xbdb3a3,M.STUCCO,5.424)
 chimney(f,l,204.611,1704.639,.584,.774,8.384,0xb2a899,M.STUCCO,5.827)
 // Closing the upper wall spandrels ensures the upper windows have
 // backing, without plugging the open canopy over the side bay.
 f.sub(202.181,1710.166,S).front(0,4.541,0,7.18,2.072,green,M.SHAKE)
 f.sub(205.788,1706.02,E).front(0,4.713,0,4.957,1.66,green,M.SHAKE)
 f.sub(199.134,1705.266,W).front(0,4.486,0,10.001,2.141,green,M.SHAKE)
 for(const [x,z,y]of [[205.172,1702.419,6.052],[190.967,1706.067,6.374],
   [204.816,1707.166,6.319],[190.493,1703.154,6.577]]){
  f.pole(x,z,y,.457,.057,0x907d6b,M.METAL,.081,6,true)
  f.pole(x,z,y+.454,.086,.151,0x595553,M.METAL,.117,6,true)
 }
}
function bay(q,l,w,h,y,d,upper=false){
 const a=w/2,b=w*.273,dy=y+h/2
 const p=[[-a,0],[-b,d],[b,d],[a,0]]
 for(let i=0;i<3;i++){
  const [u,v]=p[i],[x,z]=p[i+1]
  const box=q.sub((u+x)/2,(v+z)/2,Math.atan2(z-v,x-u))
  const width=Math.hypot(u-x,v-z)
  box.box(0,y,-.047,width,h+.346,.105,trim,M.PLANK,31)
  if(upper)box.box(0,y-h*.5-.499,-.043,width,.737,.096,trim,M.PLANK,31)
  lights(box,l,0,y,width-.222,h,i===1?2:1,upper?-2:1,trim)
  box.box(0,dy+.178,.039,width+.059,.167,.192,trim,M.PLANK)
  box.box(0,dy-h-.186,.041,width+.064,.099,.225,trim,M.PLANK)
 }
 hipX(q,l,paint,-a-.166,-.129,a+.166,d+.214,dy+.263,dy+.763,.829,.829)
}

// Short roof-mounted goal. The metal frame projects clear of the
// garage gutter and the upper bay projects out over its own apron.
function basket(q,l){
 const lead=0x403e39,rim=0xb64c29
 const y=3.16
 for(const s of both){
  const x=.198*s
  q.beam([x,3.392,.462],[x,3.954,1.471],.042,.049,lead,M.METAL)
  q.beam([x,3.75,1.102],[x,3.208,1.487],.049,.052,lead,M.METAL)
  q.box(x,3.527,1.492,.052,.802,.041,lead,M.IRON)
  q.box(.635*s,3.389,1.553,.039,.684,.06,trim,M.MATTE)
  q.box(0,3.389+.329*s,1.553,1.274,.038,.058,trim,M.MATTE)
  q.box(.266*s,3.338,1.565,.021,.358,.018,trim,M.MATTE)
  q.box(0,3.338+.176*s,1.565,.546,.021,.016,trim,M.MATTE)
 }
 q.box(0,3.383,1.524,1.276,.656,.026,0x8d9893,M.GLASS,3)
 q.box(0,y,1.654,.162,.068,.192,rim,M.METAL)
 const n=l?12:7
 const point=(j,r,h)=>[r*cos(j*2*pi/n),h,1.946+r*sin(j*2*pi/n)]
 for(let i=0;i<n;i++){
  const a=point(i,.219,y)
  q.pipe(a,point(i+1,.219,y),.013,rim,M.METAL,.013,5,false)
  if(l)for(const s of both)q.pipe(a,point(i+s,.144,2.809),.004,trim,M.FABRIC,.003,3,false)
 }
}

function streetSide(f,l){
 const west=f.sub(189.623,1698.231,N)
 shed(west.sub(0,1.24),l,paint,7.763,1.468,3.326,4.077)
 // Two separate bays below the smaller gable.
 for(const s of both){
  bay(west.sub(2.034*s,0),l,2.574,1.733,2.104,1.039)
  if(l)west.box(s*2.034,1.046,.693,1.491,.142,.674,ink,M.PLANK,15)
 }
 lights(west,l,0,4.737,2.338,1.641,2,-2,trim)
 west.box(0,3.773,.116,7.912,.142,.237,trim,M.PLANK)
 west.box(0,5.871,.061,2.427,.068,.096,trim,M.PLANK)
 const q=f.sub(garageX,frontZ-.007,N)
 garage(q,l,5.334,2.343,0xe7e5db,trim,5)
 basket(q,l)
 if(l)for(let i=-7;i<=7;i++)q.box(i*.436,2.755,.936,.052,.171,.535,trim,M.PLANK)
 for(const s of both){
  column(q,l,s*2.933,.141,.141,2.927,.181,trim)
  porchLight(q,l,s*2.919,2.081,ink)
  q.box(s*3.27,3.876,.047,.127,3.087,.13,trim,M.PLANK)
 }
 bay(q.sub(0,.021),l,3.277,1.488,4.874,.764,true)
 q.box(0,6.389,.063,4.208,.101,.129,trim,M.PLANK)
 for(const s of both){
  q.beam([s*3.778,5.296,-.098],[s*2.861,5.327,-.101],.069,.181,trim,M.PLANK)
  q.beam([s*3.118,4.961,-.087],[s*3.592,5.342,-.097],.079,.083,trim,M.PLANK)
 }
 const hall=f.sub(opening,entrance-.009,N)
 entry(hall,l,.352,0x52352a,trim,1.043,2.312)
 porchLight(hall,l,.968,2.173,ink)
 lights(hall,l,-.809,1.478,.281,2.098,1,3,trim)
 lights(hall,l,.811,1.478,.281,2.098,1,3,trim)
 number(hall,l,0,2.971,'300',ink)
 for(const s of both){
  column(hall,l,s*1.218,.876,.35,3.219,.138,trim)
  hall.box(s*1.216,3.117,.472,.148,.103,1.18,trim,M.PLANK)
 }
 hall.box(0,3.187,.892,2.628,.227,.185,trim,M.PLANK)
 const parlor=f.sub(194.535,1699.313,N)
 lights(parlor,l,0,2.035,2.694,1.802,3,1,trim)
 parlor.box(0,3.744,.054,3.201,.099,.117,trim,M.PLANK)
 if(l)for(const s of both){
  parlor.box(s*1.544,2.27,.053,.083,3.887,.132,trim,M.PLANK)
  parlor.box(s*.974,3.519,.055,.056,1.122,.136,trim,M.PLANK)
 }
}
function sideYard(f,l){
 const side=f.sub(185.352,1704.104,W)
 bay(side.sub(-3.644,0),l,3.155,1.621,1.928,.544)
 lights(side,l,2.824,1.956,3.584,1.827,4,-2,trim)
 drain(side,l,-5.566,3.787,trim)
 drain(side,l,5.77,3.786,trim)
 const porch=f.sub(184.859,1701.773,W)
 gableZ(porch,l,{...paint,inset:.122,color:trim},-.79,-.606,.79,.584,2.602,3.17,null,.482)
 for(const s of both){
  porch.box(s*.582,2.274,.033,.102,.74,.132,trim,M.PLANK)
  porch.beam([s*.599,2.133,.032],[s*.599,2.524,.412],.071,.069,trim,M.PLANK)
 }
 entry(side.sub(-.471,0),l,.228,0xc5d0ca,trim,1.154,2.17,4)
 const far=f.sub(205.798,1700.935,E)
 lights(far,l,0,4.431,2.086,1.624,3,3,trim)
 lights(far,l,-.016,1.93,1.996,1.317,2,2,trim)
 lights(f.sub(206.738,1706.19,E),l,0,1.938,3.314,1.574,3,3,trim)
 const rear=f.sub(189.607,1710.261)
 lights(rear,l,0,4.754,2.111,1.689,2,-3,trim)
 for(const s of both)lights(rear,l,s*1.78,2.091,2.207,1.626,2,1,trim)
 const garden=f.sub(195.377,1710.519)
 entry(garden,l,.213,0xbab9ab,trim,1.216,2.367,3)
 lights(garden,l,1.818,1.976,1.531,1.707,2,3,trim)
 lights(f.sub(202.209,1713.513),l,0,1.373,4.491,1.236,4,2,trim)
 lights(f.sub(202.401,1710.177),l,0,4.871,2.821,1.51,3,1,trim)
 for(const [x,z,w,h,d,t]of [[191.092,1702.681,1.194,6.711,.987,.192],[199.061,1707.335,1.041,5.807,2.06,-.729]]){
  const q=f.sub(x,z)
  q.b.quad(q.p(-w/2,h+t*w/2,-d/2),q.p(-w/2,h+t*w/2,d/2),q.p(w/2,h-t*w/2,d/2),q.p(w/2,h-t*w/2,-d/2),0x637a81,M.GLASS)
  for(const s of both){
   q.box(s*w/2,h-s*t*w/2,0,.088,.187,d+.115,trim,M.METAL)
   q.beam([-w/2,h+t*w/2,s*d/2],[w/2,h-t*w/2,s*d/2],.188,.077,trim,M.METAL)
  }
 }
}

// The little green cabinet and white two-seat bench face Bryant,
// both in the grass strip between the pedestrian path and the road.
const cabinetX=176.755,cabinetZ=1700.122
const benchX=177.062,benchZ=1701.484
function library(f,l){
 const q=f.sub(cabinetX,cabinetZ,W)
 const jade=0x44684c,rim=0x789475
 q.box(0,.502,0,.136,.826,.128,jade,M.PLANK,31)
 q.box(0,.138,0,.197,.073,.188,0x625d51,M.STONE,31)
 q.box(0,.902,0,.596,.056,.33,rim,M.PLANK)
 q.box(0,1.1,-.133,.594,.38,.067,0x324c38,M.PLANK)
 for(const s of both){
  q.box(s*.277,1.112,.007,.042,.39,.278,jade,M.PLANK)
  q.box(s*.249,1.102,.154,.044,.352,.036,rim,M.PLANK,15)
  q.box(0,1.102+s*.163,.155,.537,.04,.033,rim,M.PLANK,31)
 }
 if(l){
  const tones=[0x923c32,0x546f7a,0xca9847,0x7f723a,0xb86d46,0x61848a,0xd9b875,0x7a5361,0xc4935c]
  for(let i=0;i<tones.length;i++){
   const u=.047*(i-4),h=.186+.022*((5*i)%4)
   q.box(u,.942+h/2,.042,.042,h,.148,tones[i],M.PLANK,31)
   q.front(u,.925+h,.119,.037,.012,trim,M.PLANK)
  }
  q.box(.223,1.104,.189,.028,.061,.032,ink,M.METAL)
  q.box(0,1.104,.13,.477,.009,.016,0x665f46,M.PLANK,15)
 }else q.front(0,1.104,.131,.477,.288,0x85928a,M.GLASS)
 // The peak is parallel to the kerb. Thin painted boards keep
 // this cabinet visually distinct from a miniature house roof.
 for(const s of both){
  for(const t of both)
   q.beam([t*.274,1.294,s*.169],[t*.274,1.439,0],.048,.046,jade,M.PLANK)
  q.b.tri(q.p(s*.283,1.264,-s*.17),q.p(s*.283,1.46,0),q.p(s*.283,1.264,s*.17),jade,M.PLANK)
  const a=[-.344,1.283,s*.23],b=[.344,1.283,s*.23]
  const p=[-.344,1.471,0],r=[.344,1.471,0]
  q.b.quad(...(s>0?[a,b,r,p]:[b,a,p,r]).map(u=>q.p(...u)),rim,M.PLANK)
  q.box(0,1.267,s*.231,.702,.045,.028,jade,M.PLANK)
  if(l)for(const t of both)
   q.beam([t*.343,1.261,s*.231],[t*.343,1.455,0],.039,.028,jade,M.PLANK)
 }
 q.box(0,1.473,0,.712,.039,.045,0x587f57,M.METAL)
 const seat=f.sub(benchX,benchZ,W)
 const chalk=0xe8e4d9
 for(const s of both){
  for(const v of [-.237,.236]){
   const y=v>0?.806:1.058
   seat.box(.584*s,(y+.135)/2,v,.057,y-.135,.065,chalk,M.PLANK,31)
  }
  seat.box(s*.582,.828,.019,.075,.051,.609,chalk,M.PLANK)
  seat.box(s*.573,.525,0,.057,.102,.546,chalk,M.PLANK)
  seat.box(0,.531,s*.221,1.128,.092,.033,chalk,M.PLANK,15)
  seat.box(s*.267,.619,.005,.519,.076,.407,s<0?0x8e9f89:0xa4b3b0,M.FABRIC)
  seat.box(s*.267,.811,-.162,.444,.327,.073,s<0?0xc2cabb:0xa3b8b7,M.FABRIC)
 }
 for(const y of [.977,1.058])seat.box(0,y,-.23,1.169,.067,.062,chalk,M.PLANK)
 if(l){
  for(let j=-5;j<=5;j++)seat.box(j*.098,.793,-.234,.076,.307,.042,chalk,M.PLANK,15)
  for(let j=-3;j<=3;j++)seat.box(0,.572,j*.081,1.161,.032,.069,chalk,M.PLANK)
 }else seat.box(0,.568,0,1.182,.039,.49,chalk,M.PLANK)
}
const pool=rect(181.72,1705.51,184.001,1717.301)
const concrete=0xc6b9a2
const grounds=[
 strip(179.074,1693.253,211.191,1711.699,loam,M.SOIL,.119),
 strip(179.064,1711.7,210.231,1723.733,0x597336,M.GRASS,.118),
 {...strip(199.744,1693.166,204.954,frontZ+.035,concrete,M.CONCRETE,.146),crossing:[202.349,1690.516,N,5.21]},
 strip(196.771,1693.175,198.239,entrance,0xb7a591,M.STONE,.146),
 ...stoop(opening,entrance,N,2.606,1.094,.352,1.711,.307,0x867260,M.BRICKWALK,.146),
 ribbon(1.189,[179.016,1700.177,180.61,1700.156,182.773,1701.221,184.016,1703.569,185.519,1703.588],concrete,M.STONE,.148),
 strip(176.451,1699.739,177.572,1702.238,0x865b44,M.BRICKWALK,.14),
 verge(true,1695.21,1699.733),verge(true,1702.242,1723.795),
 strip(185.286,1710.317,198.761,1715.971,0xbca991,M.AGGREGATE,.148),
 slab(pool,0x78a7ad,M.CREEK_WATER,.137)
]
const fences=[
 [179.856,1701.056,179.854,1723.794,1.858,'cedar',0x825f47,.178],
 [179.896,1701.093,181.928,1701.093,1.88,'cedar',0x7f634d,.164],
 [185.392,1700.761,183.607,1700.761,1.721,'cedar',0x9ba399,.151],
 [183.603,1700.762,183.601,1702.187,1.726,'cedar',0xa5afa5,.138],
 [211.069,1693.884,211.069,1711.478,1.814,'hedge',0x446036,.701],
 [210.147,1711.557,210.147,1723.652,1.833,'cedar',0x865b44,.157],
 [205.551,1693.824,205.599,1698.81,1.881,'clipped',0x3d592f,.987],
 [205.839,1698.892,210.729,1698.881,1.961,'clipped',0x395933,.615]
]
const beds=[
 ...row(179.571,1701.314,179.543,1711.345,11,.452,.761,0x405739),
 ...row(179.548,1712.625,179.559,1723.34,14,.436,.643,0x4e6c3e),
 ...row(181.062,1717.951,185.586,1718.448,6,.634,.813,0x877446),
 ...row(185.784,1722.92,207.518,1722.857,14,1.061,1.605,0x557645),
 ...row(180.254,1693.673,185.394,1693.773,7,.481,.453,0x537347,0xf7dcbe),
 ...row(182.877,1696.782,192.746,1696.299,9,.53,.632,0x78885a),
 ...row(192.782,1697.188,196.091,1697.237,4,.566,.911,0x677942,0xe9b9b6),
 ...row(196.321,1694.898,196.271,1697.768,3,.367,.471,0x5b6f35),
 ...row(198.938,1694.374,198.892,1697.401,4,.502,.447,0x556d3f),

 ...row(206.327,1693.896,210.691,1693.829,5,.56,.711,0x527330),
 ...row(179.454,1695.351,179.476,1699.493,5,.457,.667,0x536b33),
 ...row(180.619,1696.802,181.95,1699.628,3,.489,.758,0x753f35,0xeeaa85),
 [183.538,1694.739,.448,.768,0x978c63],[185.689,1695.653,.644,.632,0x87894e],
 [187.967,1694.247,.698,.694,0x4d6134],[192.157,1694.771,.443,.521,0x788242],
 [194.519,1696.734,.535,.561,0x827541],[179.625,1699.346,.417,.592,0x4a6337],
 [176.93,1695.817,.428,.453,0x506331],[176.966,1697.032,.435,.411,0x526530],
 [176.899,1704.116,.486,.518,0x667744],[176.941,1705.373,.407,.395,0x45582d]
]
function garden(f,l){
 // Red brick bands divide each of the two concrete parking spaces.
 for(const x of [199.868,202.381,204.838])f.flat(x,.149,1696.076,.196,5.683,0x965640,M.BRICKWALK)
 for(const z of [1693.386,1695.947,1698.438])for(const x of [201.122,203.606])
  f.flat(x,.15,z,2.309,.191,0x965840,M.BRICKWALK)
 const R=rng(63651)
 for(const z of [1696.584,1698.147,1698.831,1699.227,1702.658,1703.087,1704.692,
  1705.946,1706.454,1707.268,1708.224,1710.731,1711.462,1713.208,1713.876,1715.607,1717.271,1720.236,1722.541]){
  bunch(f,l,176.967+R.b(-.107,.063),z,R.b(.262,.421),R.b(.227,.536),tint(0x7a843c,R.b(.781,1.22)))
 }
 for(const [x,z]of [[176.917,1703.352],[176.844,1697.464],[179.468,1697.857],[185.67,1694.184]])
  f.ball(x,.211,z,.371,tint(0x70614e,R.b(.741,1.132)),M.STONE,.31,.39,l===2?7:5)
 for(const [x,z]of [[181.734,1694.775],[182.701,1697.283],[184.18,1695.115],
  [185.63,1696.659],[190.711,1695.694],[193.016,1697.053],[195.381,1694.862]]){
  bunch(f,l,x,z,.491,.517,0xa09968)
  if(l)sedge(f,x+.314,z+.159,.476,.618,0xcbac6f,R)
 }
 // Ivy sweeps over the fence and ends just above the sidewalk edge.
 if(l)for(let z=1701.217;z<1723.661;z+=.318){
  const h=R.b(.247,.817)
  f.b.spray(f.p(179.763,2.073-h*.38,z),W,-.167,.624,h,R.b(-.382,.435),tint(0x416b33,R.b(.694,1.147)),M.SHRUB,[-.836,.504,0])
  f.b.spray(f.p(179.839,2.061,z),W,-1.406,.517,.451,0,tint(0x507437,R.b(.711,1.286)),M.SHRUB,[0,1,0])
 }
 // Square coping and smaller stepping pavers along the east margin.
 f.b.poly([rect(181.432,1705.221,184.296,1717.593),pool],.161,0xe2d9bf,M.STONE)
 if(l)for(let i=0;i<3;i++)for(let j=0;j<29;j++)
  f.flat(184.45+.317*i,.145,1705.318+.441*j,.275,.342,((i+j)%2)?0xc3b7a4:0xada087,M.STONE)
 const shade=f.sub(189.417,1713.554)
 shade.pole(0,0,.147,2.532,.038,0x785439,M.PLANK,.044,7,true)
 for(let i=0;i<12;i++){
  const u=pi*i/6,v=u+pi/6,c=tint(0xf1e3c8,i%2?.928:1)
  const a=shade.p(1.446*cos(u),2.148,1.446*sin(u)),b=shade.p(1.446*cos(v),2.148,1.446*sin(v)),p=shade.p(0,2.728,0)
  shade.b.tri(a,p,b,c,M.FABRIC)
  shade.b.tri(b,p,a,tint(c,.789),M.FABRIC)
 }
 shade.pole(0,0,.742,.096,.733,0xbfae93,M.PLANK,.73,12,true)
}
const car=parked([201.032,1695.862,W+.016,0,0x393c40,.146])
export const libraryGables=property({
 id:63651,plan,top:heights,siding:paint,extent:[176.38,1690.491,211.544,1723.804],
 grounds,fences,beds,extra:car.extra,
 posts:[[cabinetX,cabinetZ,.259],[176.918,1703.361,.282],[189.417,1713.554,.636]],
 barriers(g){
  car.barriers(g)
  g.poly(pool)
  g.wall(benchX,benchZ-.495,benchX,benchZ+.495,.285)
  seatRow(g,new Frame(null,benchX,benchZ,W,.14),'Lowell little library',2,.534,.517)
  for(const s of g.seatRows.slice(-2))s.walkBehind=true
  for(const x of [187.589,191.657])g.wall(x-.88,1697.358,x+.88,1697.358,.132)
 },
 build(f,l){
  silhouette(f,l)
  streetSide(f,l)
  sideYard(f,l)
  library(f,l)
  garden(f,l)
 }
})
