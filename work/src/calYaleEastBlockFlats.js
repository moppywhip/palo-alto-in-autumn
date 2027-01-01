// 2255–2263 Yale. A detached wall keeps the patios apart from
// the parking court behind 576 Cambridge. The numbers, two sets
// of raised ornaments and brick verge face the narrow Yale walk.
import {M,pi,cos,sin,tint,rng} from './palette.js'
import {sign} from './atlas.js'
import {apron,site,ash,solids} from './calAshPlan.js'
import {pane,downpipe,service,units} from './calAshMasonry.js'
import {hedge} from './calYaleLots.js'
import {bush,tuft} from './garden.js'
import {fence,vehicles,pavers} from './calYaleEastBlockDetail.js'
import {yaleLines} from './calYaleEastBlockLines.js'

const clay=0xc8bda8,stone=0xc8c3b6,white=0xe8e2d5,grey=0x555c60,iron=0x282c2d
const ground=apron(),f=ash(null)
const parking=vehicles([-313.586,-140.391,-pi/2-.006,0,5],[-313.547,-181.396,-pi/2,3,4])
// The older rectangular lot ends at the line across the rear entrance.
// Follow the slight grade break up to the screened parking platform.
ground.slab(-310.056,-292.009,-151.91,-145.936,0x777674,M.ROAD,.149)
ground.slab(-310.748,-310.274,-188.795,-154.073,0x927861,M.GRAVEL,.153)
ground.slab(-310.109,-292.677,-145.963,-142.774,0x79634c,M.SOIL,.161)
ground.slab(-310.261,-286.941,-142.823,-140.302,stone,M.CONCRETE,.158)
ground.slab(-310.208,-309.363,-140.536,-130.777,0x816f63,M.GRAVEL,.164)
ground.slab(-310.253,-306.416,-130.926,-128.264,0x927152,M.SOIL,.174)
ground.slab(-306.635,-287.187,-131.659,-128.93,0xc2b59c,M.CONCRETE,.171)
ground.put(f,[-310.273,-128.916,-286.873,-128.922,-286.791,-120.036,
 -310.418,-120.092,-310.304,-125.855],.151,0xbfb8a7,M.CONCRETE)

function northDrive(f,l,g){
 hedge(f,g,l,-308.905,-146.151,-293.455,-146.108,.783,.917,.153)
 hedge(f,g,l,-309.714,-147.024,-309.743,-145.359,.622,1.212,.154)
 for(let [z,Z]of [[-188.931,-186.209],[-154.846,-153.942]])
  hedge(f,g,l,-310.63,z,-310.66,Z,.494,.532,.142)
 fence(f,l,g,-309.001,-142.995,-287.042,-142.967,1.567,0x6b6053)
 if(g)return g.rect(f,-309.449,-144.312,1.121,1.147,.061)
 const q=f.sub(-309.449,-144.312,pi/2,.158),R=rng(5992)
 q.box(0,.659,0,1.141,1.307,1.106,0x838b66,M.METAL,31)
 q.box(0,1.306,0,1.199,.042,1.162,0x919876,M.METAL)
 q.box(.03,.053,-.009,1.193,.143,1.171,0x78755f,M.CONCRETE,31)
 if(!l)return
 for(let s of [-1,1])q.front(s*.277,.678,.56,.546,1.143,0xa3a687,M.METAL)
 q.box(-.037,.73,.584,.048,.181,.043,iron,M.METAL)
 q.front(.205,.879,.578,.148,.062,white,M.MATTE)
 for(let j=0;j<8;j++)q.front(-.287,.891+j*.039,.575,.32,.015,0x787859,M.MATTE)
 for(let j=0;j<22;j++){
  const z=-185.628+j*1.424
  tuft(f,-310.616,.152,z,.414,.369+R.b(-.106,.114),R.pick([0x918549,0x81923d,0x65713d]),R)
  if(j%2)bush(f,-310.564,.141,z+.363,.248,.358,0x799345,R,1)
 }
 for(let i=0;i<5;i++)tuft(f,-309.83+i*.196,.152,-143.409,.378,.387,0x81923d,R)
}
function cactus(f,l,x,z,h,c,R){
 const q=f.sub(x,z,R.b(-2,2),.157),d=R.b(.076,.107),n=l===2?9:6
 q.pole(0,0,.013,h,d,c,M.MATTE,d*.87,n,'end')
 q.ball(0,h,0,d*.864,c,M.MATTE,.092,d*.861,6)
 if(!l)return
 for(let i=0;i<6;i++){
  const t=i*pi/3,X=cos(t)*d,Z=sin(t)*d
  q.pipe([X,.131,Z],[X*.884,h-.033,Z*.884],.015,0xbac063,M.MATTE,.014,4,false)
 }
 if(h<1.74)return
 const loop=h*.561,a=[.193,loop+.136,0],b=[.253,loop+.297,0]
 q.pipe([0,loop,0],a,.078,c,M.MATTE,.079,7)
 q.pipe([a[0]-.038,a[1]-.039,0],b,.079,c,M.MATTE,.078,7)
 q.pole(b[0],0,b[1]-.032,h*.208,.078,c,M.MATTE,.074,7)
 q.ball(.253,b[1]+h*.206,0,.074,c,M.MATTE,.076,.075,6)
}
function west(f,l,g){
 fence(f,l,g,-309.463,-142.996,-309.474,-140.48,.952,iron,.17,.009)
 fence(f,l,g,-309.531,-131.407,-309.569,-130.217,1.522)
 fence(f,l,g,-309.493,-130.226,-306.595,-128.865,1.496)
 if(g)return g.rect(f,-308.166,-129.739,3.624,2.148,.047)
 const q=f.sub(-309.485,-140.482,pi/2)
 pavers(f,l,-312.325,-137.431,.309,16.227,.003)
 q.box(-.317,.627,.108,.072,.977,.084,iron,M.METAL,15)
 for(let i=0;i<5;i++)sign(q,.345,2.031-i*.113,.019,.324,.093,String(2255+i*2),0x453d39,'Sans',579,5)
 for(let x of [1.432,7.324])for(let s of [-1,1]){
  for(let [u,v]of [[x+.451*s,1.629],[x,1.629+.626*s]]){
   q.front(u,v,.015,.218,.224,0x867a68,M.MATTE)
   q.box(u-.018,v-.017,.021,.196,.2,.053,0xd5cab8,M.STUCCO)
  }
 }
 const R=rng(2255)
 for(let [x,z,h]of [[-309.728,-129.926,2.508],[-309.311,-129.723,1.753],[-309.453,-130.316,1.301],[-309.961,-129.497,2.981],
  [-309.582,-129.322,1.921],[-309.115,-129.026,2.267],[-309.34,-129.267,1.064],[-309.621,-128.823,1.18],[-309.92,-128.947,.799],[-308.628,-128.846,1.624]])
  cactus(f,l,x,z,h,R.pick([0x879345,0x738646,0x969c43]),R)
 if(!l)return
 for(let j=0;j<3;j++)bush(f,-309.786,.139,-134.703+j*1.164,.406,.735+j*.342,0x536635,R,1)
 for(let i=0;i<7;i++)tuft(f,-309.83+.419*i,.144,-128.532,.466,.438,0x806d35,R)
 if(l===2)for(let i=0;i<69;i++){
  const x=-310.017+R.b(-.114,.225),z=R.b(-140.131,-131.396)
  f.ball(x,.167,z,R.b(.026,.073),R.pick([0xa99b86,0x898474,0x706259]),M.GRAVEL,.026,.047,5)
 }
}
function rack(f,l,x,z){
 const q=f.sub(x,z,pi/2)
 for(let s of [-1,1])q.pole(s*.381,0,.144,.59,.032,iron,M.METAL,.032,6,false)
 const point=t=>[.381*cos(t),.731+.338*sin(t),0]
 for(let j=0;j<8;j++)q.pipe(point(j*pi/8),point((j+1)*pi/8),.032,iron,M.METAL,.032,6,false)
 if(l)for(let s of [-1,1])q.pole(s*.381,0,.146,.039,.101,grey,M.METAL,.097,7)
}
function court(f,l,g){
 if(g){
  g.rect(f,-296.831,-128.984,19.681,.182,.049)
  g.rect(f,-287.013,-128.393,.21,6.171,.042)
  for(let x of [-290.157,-287.898])g.rect(f,x,-127.548,.073,.824,.048)
  return
 }
 f.box(-296.831,1.143,-128.984,19.681,2.202,.182,grey,M.STUCCO,15)
 f.box(-296.841,2.248,-128.986,19.697,.068,.232,0x778286,M.METAL)
 f.box(-287.013,1.136,-128.393,.21,2.185,6.171,0x656765,M.STUCCO,31)
 f.box(-287.006,2.234,-128.391,.244,.051,6.194,0x888784,M.METAL)
 for(let x of [-290.157,-287.898])rack(f,l,x,-127.548)
 if(!l)return
 const q=f.sub(-306.482,-128.892)
 for(let j=0;j<6;j++){
  const x=1.338+2.662*j
  q.box(x,1.747,.012,.345,.481,.043,0xdccdbb,M.METAL,29)
  q.front(x,1.747,.037,.321,.454,0x9d3739,M.MATTE)
  sign(q,x,1.863,.043,.288,.064,'PRIVATE',white,'Narrow',758)
  sign(q,x,1.789,.043,.284,.06,'PARKING',white,'Narrow',763)
  q.front(x,1.728,.042,.278,.017,white,M.MATTE)
  for(let d=0;d<3;d++)q.front(x,1.662-.037*d,.042,.239-d*.017,.012,white,M.MATTE)
  q.box(x,.213,.796,1.658,.145,.153,0xb0a89c,M.CONCRETE,31)
  if(l===2)for(let s of [-1,1])q.pole(x+.598*s,.796,.283,.011,.023,iron,M.METAL,.023,6,'end')
 }
 for(let j=0;j<7;j++)q.flat(j*2.662,.156,2.485,.065,4.793,0xddd8c8,M.MATTE)
 for(let j=0;j<5;j++)f.flat(-308.153+j*4.646,.154,-124.482,.023,8.537,0x8d8577,M.MATTE)
 for(let z of [-126.174,-122.181])f.flat(-298.55,.155,z,23.36,.02,0x8e877d,M.MATTE)
}
function draw(f,l){
 f.box(-298.619,1.38,-135.911,21.732,2.676,9.142,clay,M.STUCCO,15)
 f.box(-298.783,2.802,-135.88,23.46,.244,10.189,stone,M.STUCCO)
 f.box(-298.783,2.94,-135.885,23.532,.059,10.232,white,M.METAL,31)
 f.flat(-298.768,2.974,-135.866,23.291,10.017,0xafa899,M.ROOF)
 const side=f.sub(-287.753,-140.482,pi),inside=f.sub(-309.485,-131.34)
 for(let j=0;j<5;j++){
  const x=2.177+j*4.346
  service(side,l,x-1.123,.016,j%2?0x474744:0x505756,.953,2.05)
  pane(side,l,x+.918,1.447,.031,1.979,1.24,white,0x6b7775,1,2,j%3===1)
  pane(inside,l,x,1.584,.022,2.128,1.241,white,0x546b6b,1,2,j%2===0)
  if(l){
   inside.box(x+1.579,1.187,1.081,.119,2.116,2.198,0xa79881,M.STUCCO,31)
   side.box(x-1.85,1.929,.136,.171,.255,.124,iron,M.METAL,31)
   side.front(x-1.85,1.926,.201,.122,.18,0xffdb8d,M.GLOW)
   downpipe(side,l,x+2.049,2.742,.095,grey)
  }
 }
 if(l){
  units(f,l,2.979,[[-303.413,-135.331,.639,.874,.282],[-292.157,-134.732,.744,.914,.329]])
  for(let j=0;j<5;j++){
   const u=-306.6+j*4.346
   f.pole(u,-139.13,2.97,.279,.068,grey,M.METAL,.067,7)
   f.pole(u,-139.13,3.23,.078,.12,stone,M.METAL,.056,7)
  }
 }
 northDrive(f,l)
 west(f,l)
 court(f,l)
 yaleLines(f,l)
}
function blocks(f,g){
 solids(g,f,[[-309.485,-287.753,-140.482,-131.34],[-287.855,-287.564,-142.948,-130.995]])
 northDrive(f,0,g)
 west(f,0,g)
 court(f,0,g)
 yaleLines(f,0,g)
 parking.block(g)
}
export const flats={...site(44452,draw,blocks,ground),extra:parking.add}
