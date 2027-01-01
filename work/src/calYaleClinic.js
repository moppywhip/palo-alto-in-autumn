// 2345 Yale. The blue-green tiled pier frames the inside corner of
// the yellow two-storey wing. The long driveway runs out to Cambridge.
import {M,pi,rng} from './palette.js'
import {tuft} from './garden.js'
import {grove,tilePiers} from './calYaleSouthVerge.js'
import {clinicDrop} from './calYaleSouthLines.js'
import {privateAisles,yaleCars} from './calYaleSouthParking.js'
import {sign} from './atlas.js'
import {glazing,room,entry} from './display.js'
import {site,apron,ash,solids} from './calAshPlan.js'
import {ink,sash,putty,units,service} from './calAshMasonry.js'
import {planter,panels,bench} from './calYaleDesk.js'
import {hedge,lip,lot,row,tarmac,bed} from './calYaleLots.js'

const buff=0xe6be66,pale=0xe9d295,green=0x96b7ab,teal=0x527875,bronze=0x464448
const side=0xd5af61,cream=0xf3e8cb,silver=0xb8bcb0,sea=0x394d55
const level=3.967,top=7.873
const x=-310.158,X=-290.213,z=-66.496,Z=-47.274,join=-51.398
const parcel=apron()
parcel.slab(-286.811,-251.84,-91.327,-47.947,0x746f69,M.ROAD,tarmac)
parcel.slab(-289.955,-286.8,-68.183,-47.947,0x746f69,M.ROAD,tarmac+.002)
parcel.slab(-290.932,-288.819,-67.288,-48.039,0xc9b698,M.CONCRETE,.159)
parcel.slab(-310.731,-309.726,-65.842,-48.216,0xc6b59d,M.CONCRETE,.15)
parcel.slab(-310.961,-304.756,-52.039,-48.277,0xc0b49c,M.CONCRETE,.159)
parcel.slab(-309.488,-305.167,-53.556,-50.818,0xcdc2aa,M.TRAVERTINE,.162)
parcel.slab(-305.244,-291.378,-48.363,-47.094,0xbfaa88,M.CONCRETE,.154)
parcel.put(ash(null),[-284.503,-92.618,-278.578,-92.577,-277.817,-91.321,
 -285.056,-91.321],.15,0xb9ad98,M.CONCRETE)
parcel.put(ash(null),[-266.813,-92.495,-261.641,-92.459,-261.249,-91.325,
 -267.298,-91.325],.149,0xafa28d,M.AGGREGATE)
bed(parcel,-310.952,-309.114,-65.528,-52.712)
bed(parcel,-310.631,-309.375,-48.658,-47.453)
bed(parcel,-309.371,-305.171,-49.082,-47.163)
bed(parcel,-287.711,-286.356,-91.495,-69.037)
bed(parcel,-285.968,-284.353,-91.381,-83.957)
bed(parcel,-270.258,-267.926,-75.237,-55.902)
bed(parcel,-261.524,-251.786,-65.764,-48.105)
bed(parcel,-261.233,-257.248,-91.42,-78.624)
bed(parcel,-272.396,-249.855,-48.102,-45.801)
const bays=lot(
 row(-286.011,-52.383,0,-3.026,pi,[[8,8],[0,13],[3,5],[6,0],0]),
 row(-274.671,-52.172,0,-3.209,0,[[1,1],0,[3,11],0,[10,1],0,[8,17],[1,4],0,[0,9]]),
 row(-283.771,-70.897,0,-3.139,pi,[0,[2,12],0,[8,1]]),
 row(-254.704,-68.993,0,-3.352,0,[[1,2],0,[3,3],0,[8,4],[1,6],[6,14]],5.013),
 row(-264.754,-65.994,0,-3.239,-2.541,[[3,5],0,0,[1,4]],4.918)
)
function landscape(f,l,g){
 clinicDrop(f,l,g)
 grove(f,l,g)
 privateAisles(f,l,g)
 const strips=[
  [-309.468,-64.922,-309.501,-52.991,.827,.836],
  [-310.144,-48.352,-309.618,-47.916,.793,.712],
  [-308.801,-48.301,-305.611,-48.259,1.083,.579],
  [-287.037,-90.274,-287.019,-69.859,1.079,1.06],
  [-285.39,-87.74,-285.353,-90.53,1.043,.963],
  [-269.115,-74.706,-269.132,-56.489,1.146,.966],
  [-256.795,-63.964,-256.773,-49.451,2.373,.988],
  [-260.298,-89.958,-260.213,-79.862,1.364,.768],
  [-271.864,-46.939,-251.054,-46.973,1.199,.91]
 ]
 for(let [x,z,X,Z,w,h]of strips)hedge(f,g,l,x,z,X,Z,w,h)
 for(let edge of [[-310.971,-65.534,-310.944,-52.726],[-309.384,-47.151,-305.123,-47.107],
  [-286.36,-91.499,-286.338,-69.068],[-270.257,-75.28,-270.26,-55.948],
  [-267.909,-75.209,-267.934,-55.894],[-261.526,-65.75,-261.473,-48.355],
  [-272.394,-48.103,-250.388,-48.146],[-285.876,-83.948,-284.322,-83.965]])lip(f,g,l,...edge)
 if(g)return bays.block(g)
 bays.mark(f,l)
 if(l){
  const R=rng(2345)
  for(let i=0;i<32;i++)tuft(f,-310.593+R.b(-.084,.116),.178,-65.265+.391*i,.839,R.b(.513,.912),R.pick([0x839444,0x6e8036,0xa0a039]),R)
 }
}
function strip(q,l,x,w,n,b,t,z=0,offset=0){
 const r=q.sub(x,z),h=t-b,p=w/n,c=0x555959
 r.box(0,(b+t)*.5,-.063,w+.112,h+.11,.145,bronze,M.METAL,31)
 for(let i=0;i<n;i++){
  const u=p*((i+.5)-n/2),blind=(i+offset)%5
  r.front(u,(b+t)*.5,.011,p-.082,h,blind<2?0x586266:0x475961,M.WINDOW)
  r.box(u+p*.5,(b+t)*.5,.034,.073,h,.127,c,M.METAL,13)
  if(l&&blind>1){
   const H=h*(blind===2?.886:blind===3?.403:.568)
   r.front(u,t-H*.5,.026,p-.107,H,0xc3bfa7,M.BLINDS)
  }
 }
 r.box(-w/2,(b+t)/2,.03,.083,h,.126,c,M.METAL,13)
 r.box(0,b,.066,w+.22,.11,.26,pale,M.STONE,45)
 if(l)r.box(0,t-.435,.039,w+.024,.048,.101,bronze,M.METAL,45)
}
function directory(q,l){
 q.box(0,1.763,.043,1.257,1.476,.122,0xe0d6b8,M.METAL,63)
 q.front(0,2.299,.109,1.204,.333,0xddd9bd,M.MATTE)
 sign(q,0,2.312,.118,1.075,.218,'2345 YALE',ink,'Sans',690,3)
 if(!l)return
 sign(q,0,1.937,.116,1.066,.136,'ANN HO  D.D.S.',ink,'Sans',560,2)
 q.front(0,1.829,.111,1.136,.012,teal,M.METAL)
 for(let i=0;i<3;i++)q.front(0,1.738-.118*i,.112,.881-(i%2)*.133,.039,sash,M.MATTE)
 q.front(0,1.215,.111,1.209,.293,0x364349,M.MATTE)
 sign(q,0,1.267,.116,1.093,.116,'PARKING IN REAR',cream,'Sans',650,2)
 sign(q,0,1.137,.116,1.136,.091,'ENTRANCE ON CAMBRIDGE AVE',cream,'Sans',580,1)
}
function lobby(q,l){
 // Columns are measured from the glass plane. A single flight, handrail,
 // low seats and the steel stile of a door can be seen from the street.
 q.box(0,5.714,-.128,4.931,4.123,.275,buff,M.STUCCO,31)
 strip(q,l,0,3.793,3,4.694,7.189,.099,7)
 if(!l){q.front(0,1.931,.011,4.837,3.518,sea,M.WINDOW);return}
 const v=q.sub(0,-.066)
 room(v,4.859,3.701,6.133,0xe2dbbe,0xb39d82,putty)
 glazing(q,-1.962,.911,.222,3.65,1,bronze,l,-.016,2.487,.064,.557)
 entry(q,-.447,0,1.972,3.641,bronze,l,'2345',true,2.471,.167)
 glazing(q,1.516,1.814,.202,3.651,2,bronze,l,-.021,2.461,.071,.571)
 q.box(0,3.669,.388,5.201,.178,1.243,buff,M.STUCCO,63)
 q.box(0,3.757,1.008,5.248,.147,.091,pale,M.STONE,47)
 for(let x of [-1.706,.031,1.767])q.box(x,3.571,.608,.258,.05,.254,0xffeac3,M.GLOW,47)
 for(let i=0;i<18;i++){
  const z=-1.318-i*.251,h=.334+.193*i
  v.box(1.291,h,z,1.445,.063,.269,bronze,M.METAL,63)
  if(i%4===0)v.pole(.572,z,h,.978,.021,sash,M.METAL,.021,5,false)
 }
 for(let y of [.358,.643,.902,1.269])v.pipe([.559,y,-1.209],[.559,y+3.296,-5.504],.022,bronze,M.METAL,.022,5,false)
 v.front(-.039,1.699,-6.107,4.495,2.888,0x809eaf,M.MATTE)
 bench(v.sub(-1.889,-3.769,-pi/2),l,0x9f713b)
 panels(v,l,0,-1.361,1.944,2,3.459)
 planter(v.sub(-1.771,-1.355),l,0x956a4c)
}
function frontage(q,l){
 const end=13.577,a=.941,x=(a+end)/2,w=end-a,p=w/5,shade=0xb59c77
 q.box(x,3.614,-1.218,w,7.194,.192,buff,M.STUCCO,13)
 q.box(.467,3.568,-.612,.947,7.122,1.374,green,M.TILE,15)
 for(let y of [0,3.674]){
  strip(q,l,x,w-.077,10,.872+y,3.317+y,-.583,y?4:7)
  for(let i=0;i<=5;i++){
   const u=a+i*p
   q.box(u,2.153+y,-.779,.239,2.949,.833,0xf0c968,M.STUCCO,15)
   if(l)q.box(u,3.331+y,-.748,.296,.141,.873,pale,M.STUCCO,47)
  }
 }
 q.box(7.172,3.854,-.522,13.091,1.221,1.349,buff,M.STUCCO,63)
 q.box(3.142,4.177,.345,4.754,.693,.719,side,M.STUCCO,63)
 q.box(3.142,3.233,-.156,4.856,.182,1.798,pale,M.STUCCO,63)
 q.box(7.422,7.573,.087,15.077,.761,1.181,buff,M.STUCCO,63)
 q.box(7.422,7.92,.612,15.211,.177,.271,pale,M.STUCCO,63)
 if(!l)return
 q.front(7.399,7.769,.685,15.072,.054,shade,M.STUCCO)
 q.front(7.258,4.334,.168,12.773,.048,pale,M.STUCCO)
 for(let i=0;i<=4;i++){
  const u=a+i*p
  q.box(u,3.81,.215,.307,1.102,.152,buff,M.STUCCO,13)
  q.box(u,4.303,.216,.372,.103,.216,pale,M.STUCCO,47)
 }
 q.box(3.072,5.011,.646,4.74,.057,.083,bronze,M.METAL,63)
 for(let i=0;i<4;i++)q.box(.733+1.563*i,4.71,.652,.044,.566,.046,bronze,M.METAL,15)
 for(let i=0;i<3;i++)q.front(1.518+1.563*i,4.692,.652,1.498,.518,0x57615f,M.GLASS)
 q.box(7.173,.441,-.681,12.898,.838,1.186,side,M.STUCCO,31)
}
function draw(f,l){
 // A two-tone main bar, a shallow bay to the south, and a recessed
 // second entrance return to the east-facing parking row.
 const W=X-x,D=join-z
 const core=f.sub((X+x)*.5,(z+join)*.5)
 core.box(0,top/2-.013,0,W,top+.026,D,buff,M.STUCCO,6)
 core.box(0,top-.411,0,W+.037,.831,D+.048,buff,M.STUCCO,47)
 core.flat(0,top+.005,0,W,D,0xbab3a2,M.ROOF)
 core.box(0,top-.061,0,W+.157,.214,D+.163,cream,M.METAL,15)
 core.box(0,level,-.877,W+.051,.134,D-1.846,side,M.STUCCO,7)
 const q=f.sub(x,z,pi/2)
 frontage(q,l)
 // The building entry and the far edge of the open stair are tucked
 // around the green corner pier, looking out toward California.
 lobby(f.sub(-307.026,join-1.061),l)
 f.box(-290.782,3.597,join-.569,1.203,7.205,1.126,buff,M.STUCCO,15)
 q.box(14.326,3.57,-.819,1.497,7.178,1.856,green,M.TILE,15)
 q.box(14.326,7.189,-.913,1.519,.192,1.999,teal,M.METAL,47)
 directory(q.sub(14.324,.117),l)
 tilePiers(q,l)
 q.box(13.739,.693,.145,.089,1.072,.13,0x6b8477,M.METAL,31)
 q.pipe([13.744,.712,.143],[13.744,.719,.422],.046,0x96a398,M.METAL)
 const wing=f.sub(-305.098,Z)
 wing.box(6.776,3.988,-2.099,13.573,8.015,4.36,side,M.STUCCO,31)
 wing.box(6.797,7.998,-2.093,13.746,.183,4.505,cream,M.METAL,31)
 const sideWall=f.sub(X,join,-pi/2)
 for(let y of [0,3.706]){
  strip(wing,l,6.855,11.463,7,.934+y,3.233+y,.101,7)
  strip(wing.sub(-.034,-2.168,pi/2),l,0,3.063,2,.941+y,3.296+y,.083,2)
  strip(sideWall,l,4.941,7.431,5,.927+y,3.349+y,.03,6)
  strip(sideWall,l,12.893,3.524,3,.929+y,3.317+y,.029,1)
  strip(f.sub(-298.062,z,pi),l,1.073,9.375,6,.957+y,3.297+y,.023,3)
 }
 service(sideWall,l,9.825,.084,teal,1.262)
 units(f,l,7.833,[[-305.011,-59.163,1.883,1.632,.989],[-299.326,-58.716,1.543,1.99,1.23],
  [-298.71,-55.951,1.652,1.866,1.179],[-304.533,-55.153,1.554,1.894,.86]])
 landscape(f,l)
}
function walls(f,g){
 solids(g,f,[[x+.943,X,z,join-1.061],[x-.121,x+1.693,z+13.566,join],
  [x-.106,x+1.164,z,z+1.019],[-305.079,-291.412,join-1.133,Z],[-291.457,X,join-1.061,join]])
 landscape(f,0,g)
}
export const yale2345={...site(44344,draw,walls,parcel),extra(w){bays.add(w);yaleCars.add(w)}}
