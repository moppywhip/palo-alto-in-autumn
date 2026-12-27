import {Frame} from './mesh.js'
import {pi,min,max,round,ceil,tint,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {pane,door} from './millwork.js'
import {glazing,entry} from './display.js'
import {pots,bush,tuft} from './garden.js'
import {parkingBay} from './parking.js'

// 400 Hamilton. Four stacked roof levels, plus the raised service core.
// Coordinates here stay in the survey grid so the brickwork can step
// back independently on all four streets and along the parking lot.
const brick=0x974e3f,rust=0x8c4b3c,alternate=0x945441,peach=0xd79c6d,base=0xc2805b,
 tan=0xc38d68,paving=0xb49176,stone=0x938680,head=0xca977e,glassBand=0x343e42,
 spandrel=0x2e3a40,steel=0x393b3b,smoke=0x75888d,plum=0x714638,dull=0xa69274,
 limestone=0xa88a76,sand=0xd2b699,earth=0x704430,metal=0x3e403a,wood=0x965b3a,
 charcoal=0x3b3229,cream=0xe2daca,ash=0x9e9c94,soil=0x563e25,acorn=0x69792d
const north=(b,x,z)=>new Frame(b,x,z,pi)
const west=(b,x,z)=>new Frame(b,x,z,pi/2)
const east=(b,x,z)=>new Frame(b,x,z,-pi/2)
const south=(b,x,z)=>new Frame(b,x,z)
const wall=(b,x,X,z,Z,h,y=0,c=brick)=>new Frame(b,0,0).box((x+X)*.5,(y+h)*.5,(z+Z)*.5,X-x,h-y,Z-z,c,M.BRICK)
const level=[[.468,2.903],[4.254,6.33],[7.976,10.072],[11.796,14.276]]
function bandWindow(v,w,y,l,count=0){
 let [a,t]=level[y]
 let n=count||max(1,round(w/1.547))
 v.front(0,(a+t)*.5,.012,w+.074,t-a+.113,spandrel,M.METAL)
 pane(v,0,w,a,t,n,glassBand,23,l,.083,0,.047,y===3?0x7d95a1:y===1?0x645c56:0x6a7d84)
 v.box(0,a-.083,.035,w+.211,.102,.186,y===3?peach:tan,M.BRICK)
 if(l){
  let R=rng(round(v.x*33+v.z+y))
  for(let i=0;i<n;i++){
   let p=w/n,x=(i+.5)*p-w/2
   if(R()<.226)v.front(x,t-.227,.068,p-.061,.437,tint(steel,1.376),M.BLINDS)
   if(y===0&&i%3===1)v.box(x,.597,.078,p-.071,.189,.024,steel,M.METAL)
  }
 }
}
function edgeBand(v,w,y,l,style=brick,glass=true){
 let a=[3.274,6.712,10.391,14.562][y],h=[.832,.776,.827,.818][y]
 v.box(0,a,.023,w,h,.088,style,M.BRICK)
 if(y<3)v.box(0,a+h*.5+.356,.049,w+.041,.713,.123,peach,M.BRICK)
 v.box(0,a+h*.5-.007,.103,w+.025,.041,.063,y<3?base:sand,M.STONE)
 if(glass)bandWindow(v,w-1.832,y,l)
}
function openBeam(a,w,l,pitch=9.18,floors=3){
 let n=round(w/pitch),s=w/n
 let top=[0,3.767,7.246,10.913][floors]
 for(let j=0;j<=n;j++){
  let x=(j-n*.5)*s
  a.box(x,top*.5,-.451,1.019,top,.974,brick,M.BRICK)
  if(l)a.box(x,.171,-.437,1.087,.311,1.044,base,M.BRICK)
 }
 for(let j=0;j<floors;j++){
  let h=[3.273,6.701,10.468][j],H=j<2?.806:.865
  a.box(0,h,-.416,w+1.074,H,.962,alternate,M.BRICK)
  a.box(0,h-H*.5+.021,-.494,w+1.096,.078,.907,tan,M.BRICK)
  if(j+1<floors)a.box(0,h+.735,-.427,w+1.037,.688,.967,peach,M.BRICK)
  if(l&&j===0)for(let i=0;i<n;i++){
   let x=(i+.5-n*.5)*s
   for(let u of [-.183,.182])a.pole(x+u*s,-.463,h-H*.5-.052,.058,.133,0xffe2af,M.GLOW,.144,8)
  }
 }
}
function soffit(a,w,d,b=3.539,c=sand){
 a.box(0,b,-d*.5,w,.346,d,c,M.CONCRETE)
 let n=ceil(w/3.69)
 for(let j=0;j<n;j++){
  let x=w*((j+.5)/n-.5)
  a.pole(x,-d*.51,b-.224,.072,.192,steel,M.METAL,.191,9)
  a.pole(x,-d*.51,b-.237,.024,.147,0xffe4b9,M.GLOW,.15,8)
 }
}
function glassVacancy(q,l,x,z,w,DX){
 // The former bank hall is dark inside and has vacant glass frontage.
 let f=q.sub(x,z)
 glazing(f,0,w,.508,2.889,round(w/1.821),steel,l,0,0,.057,.594)
 f.box(0,.294,-.028,w+.122,.418,.211,brick,M.BRICK)
 f.box(0,.485,0,w+.144,.072,.329,peach,M.STONE)
 f.box(0,3.058,-.112,w+.119,.354,.429,brick,M.BRICK)
 if(l&&DX){
  let a=DX===1?-.109*w:.268*w
  f.box(a,1.973,-.142,1.291,.942,.049,0xf1eadb,M.PLANK)
  f.box(a,2.272,-.096,1.201,.252,.064,0x24544a,M.METAL)
  sign(f,a,2.277,-.037,.773,.141,'CBRE',0xf5f5ea,'Sans',691,4)
  sign(f,a,1.976,-.097,1.137,.123,'FOR LEASE',0x294435,'Sans',673,5)
  if(l===2)for(let j=0;j<4;j++)f.box(a,1.846-j*.074,-.071,.957,.009,.017,0xa29d83,M.METAL)
 }
}
function corner(b,l){
 let q=new Frame(b,0,0)
 // The opening wraps two sides and stops at the southern stair wall.
 let a=north(b,361.846,157.699)
 openBeam(a,9.546,l)
 openBeam(west(b,356.83,173.05),29.159,l,9.791)
 soffit(north(b,361.754,157.746),9.887,4.146)
 soffit(west(b,356.922,172.49),5.102,5.426)
 wall(b,361.828,367.641,161.746,187.936,10.867,3.137)
 wall(b,365.924,367.427,157.911,163.112,10.842,3.156)
 q.box(361.341,3.623,175.153,9.201,.394,25.617,0xb39274,M.CONCRETE)
 q.box(361.465,7.014,175.161,9.055,.541,25.598,0x996646,M.BRICK)
 q.box(363.92,10.778,174.994,4.233,.317,26.124,0xb4a998,M.GRAVEL)
 q.box(362.899,7.071,159.897,7.201,.507,5.137,alternate,M.BRICK)
 let u=west(b,361.804,174.779)
 for(let j of [1,2]){
  edgeBand(u,26.084,j,l,alternate,false)
  bandWindow(u.sub(-3.121,.006),17.094,j,l)
  bandWindow(u.sub(9.176,.01),4.397,j,l)
  edgeBand(north(b,364.361,161.726),5.087,j,l,brick)
 }
 for(let z of [166.881,176.692,187.414])q.box(359.175,9.093,z,5.447,3.626,.735,alternate,M.BRICK)
 for(let j of [0,1,2])edgeBand(south(b,362.065,187.949),10.405,j,l,brick,j===1)
 for(let x of [359.851,362.619])bandWindow(south(b,x,187.976),1.096,0,l,1)
 // Corner threshold and two long lit glass walls.
 q.box(373.213,.115,165.12,22.72,.109,19.594,0xbda487,M.STONE)
 q.box(373.118,3.166,165.286,22.64,.106,19.214,cream,M.STUCCO)
 wall(b,361.819,384.227,174.491,188.121,3.422)
 wall(b,383.61,384.243,155.636,174.737,3.384)
 wall(b,365.716,366.543,155.683,161.751,3.167)
 wall(b,361.788,364.036,161.612,162.324,3.118)
 wall(b,361.78,362.474,164.913,165.592,3.149)
 let f=north(b,375.01,155.61)
 glassVacancy(f, l,0,0,16.956,1)
 glassVacancy(north(b,364.892,161.789),l,0,0,1.802,0)
 glassVacancy(west(b,361.774,170.066),l,0,0,8.896,2)
 entry(west(b,361.906,163.636),0,.036,2.621,3.063,steel,l,'400',true,2.467)
 q.box(365.672,1.638,162.107,.622,3.025,.567,brick,M.BRICK)
 q.box(378.239,1.722,161.978,.81,3.208,.848,brick,M.BRICK)
 q.box(375.479,1.514,174.453,16.204,2.681,.263,0xb49074,M.PLANK)
 if(l){
  for(let z of [158.498,162.202,165.813,169.434,173.06]){
   q.box(374.679,3.044,z,15.924,.053,.11,0xbdb4a7,M.METAL)
   q.box(374.679,3.008,z,15.84,.026,.077,0xe6d5b9,M.MATTE)
  }
  for(let x of [366.01,372.688,378.829]){
   q.box(x,.252,169.589,.904,.142,.699,0x9d9489,M.METAL)
   q.box(x,.328,169.601,.668,.037,.41,0x716457,M.METAL)
  }
  for(let j=0;j<3;j++)q.box(368.863+j*2.632,1.091,171.139,1.781,1.81,.373,0x988271,M.PLANK)
 }
 // The western run ends at a mostly blind, short brick wall.
 for(let z of [177.591,181.151,184.743])bandWindow(west(b,361.798,z),1.265,0,l,1)
}
function eastBlock(b,l){
 let q=new Frame(b,0,0)
 wall(b,412.937,449.038,159.431,187.449,10.845)
 wall(b,413.112,449.217,156.398,159.774,7.039)
 wall(b,448.384,455.536,157.969,179.043,7.286)
 q.box(431.06,10.822,173.436,36.146,.222,27.983,0xbdb3a6,M.GRAVEL)
 q.box(431.153,7.049,157.912,36.178,.196,3.223,0xbab4ab,M.GRAVEL)
 for(let [z,h]of [[156.053,2],[159.409,3]]){
  let v=north(b,431.077,z)
  if(h===2){
   v.box(0,5.131,-.178,36.351,3.788,.407,brick,M.BRICK)
   v.box(0,6.978,-.182,36.386,.091,.529,tan,M.STONE)
  }
  for(let j=0;j<4;j++){
   let x=(j-1.5)*9.034,t=v.sub(x,.051)
   if(h===3)edgeBand(t,9.033,2,l)
   else{
    edgeBand(t,9.036,1,l)
    if(j!==2)edgeBand(t.sub(0,-.318),9.03,0,l)
    else{
     door(t,0,-.267,2.319,2.821,metal,l,'',true)
     for(let s of [-1,1])pane(t,2.673*s,2.729,.546,2.791,2,steel,23,l,-.259,0,.051,0x85796d)
    }
   }
  }
 }
 // Lower frame in front of the two-storey wing.
 let t=north(b,430.991,154.532)
 openBeam(t,36.056,l,9.013,1)
 soffit(t,36.623,2.019,3.096)
 for(let i=-2;i<=2;i++){
  t.box(9.004*i,1.608,-1.081,.938,3.073,2.114,brick,M.BRICK)
  if(l)t.box(9.004*i,2.122,.091,.427,.293,.083,cream,M.METAL)
 }
 for(let [z,w]of [[162.222,7.953],[170.362,7.819],[176.285,3.958]])for(let j of [0,1])
  edgeBand(east(b,455.571,z),w,j,l)
 for(let j of [0,1])edgeBand(north(b,452.27,157.921),6.302,j,l,brick,j!==0)
 edgeBand(east(b,449.061,173.419),27.633,2,l)
 for(let i=0;i<4;i++)for(let j=0;j<3;j++)edgeBand(south(b,417.576+i*9.006,187.494),9.002,j,l)
 q.box(452.692,7.372,168.613,5.791,.197,21.253,0x9a8272,M.ROOF)
 if(l){
  q.box(452.443,7.834,166.112,3.829,.858,14.317,0x857765,M.METAL)
  for(let j=-3;j<=3;j++)q.pole(452.446,166.198+j*1.784,8.256,.087,.683,steel,M.METAL,.67,10)
 }
}

function core(b,l){
 let q=new Frame(b,0,0)
 wall(b,366.432,413.072,155.471,187.828,15.177,3.161)
 wall(b,384.173,413.323,155.396,187.852,3.177)
 wall(b,363.71,367.19,166.233,187.813,15.088,10.888)
 wall(b,385.727,395.451,154.615,178.231,19.178)
 wall(b,385.493,402.638,167.189,181.951,19.064,15.127)
 q.box(389.918,15.188,171.629,46.503,.237,32.231,0xbbafa4,M.GRAVEL)
 q.box(394.169,19.009,174.619,16.271,.298,14.356,0xa8988c,M.GRAVEL)
 q.box(390.774,19.21,160.943,9.349,.163,12.344,0xb7ada5,M.GRAVEL)
 for(let j=1;j<=3;j++){
  for(let x of [375.816,404.213]){
   let v=north(b,x,x>400?155.368:155.44)
   edgeBand(v,17.698,j,l,alternate)
   if(l&&j<3)for(let k=0;k<9;k++)v.box(-7.084+k*1.764,level[j][0]-.161,.155,.033,.195,.173,metal,M.METAL)
  }
  edgeBand(south(b,388.241,187.879),48.816,j,l,brick,false)
  for(let x of [374.399,390.339,405.778])bandWindow(south(b,x,187.915),13.024,j,l)
 }
 edgeBand(east(b,413.119,171.572),31.674,3,l)
 edgeBand(west(b,366.406,160.667),9.316,3,l)
 edgeBand(west(b,363.683,177.154),20.936,3,l)
 edgeBand(north(b,365.316,166.219),2.781,3,l)
 bandWindow(north(b,404.279,155.369),14.774,0,l)
 for(let x of [376.096,390.961,405.322])bandWindow(south(b,x,187.911),10.802,0,l)
 // Set-back square lobby in the narrow lift core.
 let front=north(b,390.589,154.556)
 front.box(0,8.234,.012,9.787,16.436,.182,brick,M.BRICK)
 front.box(0,16.469,.036,9.822,.236,.234,tan,M.BRICK)
 front.box(0,19.14,.043,9.781,.161,.226,base,M.BRICK)
 for(let s of [-1,1]){
  front.box(s*3.739,8.242,.053,2.096,16.289,.236,alternate,M.BRICK)
  front.box(s*2.617,9.076,.112,.202,14.692,.264,tan,M.BRICK)
  front.box(s*4.671,9.099,.126,.123,14.731,.284,tan,M.BRICK)
  if(l)front.box(s*3.686,2.033,.226,.802,.452,.157,peach,M.STONE)
 }
 for(let [i,[a,t]]of level.entries()){
  if(i===0){
   door(front,0,.214,2.548,3.017,metal,l,'400',true,23,true,.268)
   for(let s of [-1,1])pane(front,s*1.814,1.034,.284,2.998,1,metal,23,l,.193,2.398)
  }else{
   pane(front,0,4.716,a,t,3,metal,23,l,.159,0,.047,smoke)
   front.box(0,a-.167,.087,4.85,.271,.275,peach,M.BRICK)
  }
 }
 front.box(0,3.361,.586,7.201,.363,1.386,rust,M.BRICK)
 front.box(0,3.603,.672,7.518,.133,1.465,tan,M.BRICK)
 sign(front,3.61,2.119,.339,1.403,.593,'400',0x302924,'Sans',706,5)
 front.box(-3.734,1.616,.227,.515,.527,.163,metal,M.METAL)
 if(l){
  for(let i=0;i<5;i++)front.box(-3.731,1.772-i*.067,.322,.399,.022,.026,cream,M.METAL)
  for(let s of [-1,1])front.pole(1.459*s,1.016,3.116,.081,.161,0xffe5b9,M.GLOW,.157,8)
  q.box(390.408,19.648,162.114,2.637,.802,2.665,ash,M.METAL)
  q.box(401.032,16.396,162.947,1.873,2.312,3.122,0xb4b1a5,M.METAL)
  for(let s of [-1,1])q.pole(401.043,162.861+s*.729,17.511,.133,.612,metal,M.METAL,.611,11)
  for(let j=0;j<8;j++)q.box(404.464,15.488,159.461+j*.851,2.317,.423,.164,ash,M.METAL)
 }
}
function rear(b,l){
 let q=new Frame(b,0,0)
 // Repeated open brick portals at the parking court.
 let v=south(b,402.884,195.733)
 openBeam(v,73.602,l,9.181,2)
 soffit(v,74.412,8.094,3.213)
 q.box(402.773,.111,191.761,74.649,.102,8.467,0xb69175,M.BRICKWALK)
 for(let i=0;i<=8;i++)q.box(366.291+i*9.165,6.651,191.558,.987,1.133,7.641,brick,M.BRICK)
 q.box(402.861,3.743,191.492,74.579,.729,7.65,0xa36c50,M.BRICK)
 q.box(403.067,7.705,187.675,74.498,.651,1.129,peach,M.BRICK)
 let e=east(b,439.843,191.972)
 openBeam(e,6.851,l,7,2)
 let u=west(b,366.004,191.767)
 openBeam(u,7.033,l,7,2)
 for(let x of [385.082,404.335,431.231])door(south(b,x,187.939),0,.062,2.053,2.781,metal,l,'',true)
 if(l){
  for(let x of [368.748,376.651,392.214,397.716,420.429,437.118]){
   let t=south(b,x,188.021)
   t.box(0,1.542,.024,1.112,1.186,.127,plum,M.PLANK)
   t.box(0,1.554,.114,.896,1.019,.107,rust,M.BRICK)
  }
  // Four recessed grille panels at the now-vacant ATM bay.
  let t=south(b,368.962,187.969)
  for(let i=0;i<4;i++){
   let x=i*1.119
   t.box(x,1.294,.174,1.061,2.203,.257,steel,M.METAL)
   for(let j=0;j<9;j++)t.box(x,.315+j*.243,.309,.928,.196,.057,0x6f7069,M.METAL)
  }
  for(let x of [383.79,389.403,398.43,412.81])pots(q,x,188.456,rng(x),l,1.273)
 }
}
const beds=[
 // x, z, width, depth, coping, floral
 [354.838,156.364,3.022,3.442,.636,1],[359.142,154.626,3.453,1.847,.533,1],
 [364.629,155.741,3.061,2.891,.723,0],[374.421,154.177,16.612,1.751,.726,0],
 [401.67,154.087,12.348,1.885,.737,0],
 [410.763,154.442,3.289,2.376,.569,1],[417.92,153.707,5.889,1.571,.593,1],
 [425.991,153.662,6.546,1.332,.544,0],[445.307,153.744,6.782,1.497,.54,1],
 [355.244,168.119,2.098,5.691,.679,0],[355.211,178.152,2.038,5.327,.651,0],
 [355.583,185.191,2.413,5.442,.637,1],[358.716,189.478,8.077,1.666,.432,1],
 [357.177,191.867,5.119,1.27,.457,1]
]
function landscape(b,l){
 let q=new Frame(b,0,0),R=rng(400)
 // The strips outside each entrance are brick, continuous with the walks.
 q.box(401.088,.088,154.891,95.827,.087,4.593,paving,M.BRICKWALK)
 q.box(357.637,.094,173.433,9.122,.088,34.261,paving,M.BRICKWALK)
 q.box(361.639,.086,159.861,10.139,.084,6.243,0xac836b,M.BRICKWALK)
 for(let [x,z,w,d,h,flowers]of beds){
  let f=w<d?q.sub(x,z,pi/2):q.sub(x,z)
  let W=max(w,d),D=min(w,d)
  f.box(0,h*.5+.061,0,W,h-.12,D,peach,M.BRICK)
  f.box(0,h,0,W+.059,.114,D+.063,tan,M.BRICK)
  f.box(0,h+.071,0,W-.233,.046,D-.234,soil,M.SOIL)
  let n=round(W/.982)
  for(let j=0;j<n;j++){
   let tx=W*((j+.5)/n-.5)
   bush(f,tx,h+.033,R.b(-.08,.08),min(.673,D*.396),R.b(.483,.872),R.pick([acorn,0x596522,0x889741,0x637735,0x667024]),R,l,flowers?0xe2c3ad:0)
   if(l===2&&D>1.393)tuft(f,tx+.331,h+.076,-.432,.313,.377,R.pick([acorn,0x7d722b,0xa08836]),R)
  }
 }
 // Recessed bays and painted landing next to the former ATM alcove.
 q.box(359.626,.102,195.659,13.598,.086,13.821,0x998c80,M.CONCRETE)
 q.box(370.872,.118,196.54,9.164,.049,1.886,0xa9937f,M.CONCRETE)
 for(let x of [358.561,362.875])parkingBay(b,[x,195.319,-pi/2,true,.145],l)
 if(l){
  for(let x of [359.856,364.164])q.flat(x,.162,195.303,.083,5.047,0x427dc9,M.WHITELINE)
  for(let j=0;j<9;j++)q.sub(360.723,193.307+j*.5,.277).flat(0,.169,0,1.671,.073,0x4c87be,M.WHITELINE)
 }
 // The paired stairs/rails on Waverley turn into the south lot.
 for(let z of [187.087,191.289]){
  q.pipe([354.216,.987,z],[357.481,.987,z],.046,metal,M.METAL,.046,7)
  for(let k=0;k<5;k++)q.pole(354.253+k*.776,z,.145,.833,.043,metal,M.METAL,.043,7)
 }
 for(let [x,z]of [[360.727,155.878],[354.827,160.602],[355.209,181.991],[353.142,190.133],[365.313,187.597]]){
  q.pole(x,z,.131,.682,.094,metal,M.METAL,.094,8)
  q.pole(x,z,.813,.112,.089,0xffd491,M.GLOW,.092,8)
  q.pole(x,z,.925,.076,.102,metal,M.METAL,.071,8)
 }
}
function hamilton400(b,r,l){
 core(b,l)
 corner(b,l)
 eastBlock(b,l)
 rear(b,l)
 landscape(b,l)
}
export const westBankHall={51730:hamilton400}
export function bankHallWalls(g,r){
 if(r[0]!==51730)return false
 let q=new Frame(null,0,0)
 function rect(x,X,z,Z){g.rect(q,(x+X)/2,(z+Z)/2,X-x,Z-z)}
 rect(361.762,366.673,161.619,188.098)
 rect(365.664,413.43,155.36,187.943)
 rect(385.713,395.517,154.371,155.907)
 rect(413.239,449.289,156.319,187.589)
 rect(448.551,455.635,157.808,179.135)
 for(let [x,z,w,d]of beds)g.rect(q,x,z,w+.08,d+.072)
 for(let i=0;i<4;i++)g.rect(q,356.827,158.47+i*9.712,1.073,1.075)
 for(let i=0;i<5;i++)g.rect(q,412.987+i*9.004,155.439,1.09,2.337)
 for(let i=0;i<=8;i++)g.rect(q,366.081+i*9.203,195.307,1.08,1)
 for(let x of [383.79,389.403,398.43,412.81])g.disc(x,188.456,.423)
 for(let z of [187.087,191.289])g.wall(354.216,z,357.481,z,.061)
 for(let [x,z]of [[360.727,155.878],[354.827,160.602],[355.209,181.991],[353.142,190.133],[365.313,187.597]])g.disc(x,z,.1)
 return true
}

