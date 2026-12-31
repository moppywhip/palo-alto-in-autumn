// 445 Sherman Avenue. A narrow open court accepts daylight through
// the lobby. Draw its west and east walls behind the two sets of doors.
import {M,pi,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {glass} from './display.js'
import {cal} from './calBirchPlan.js'
import {site,panel,sash,conduit,serviceDoor,ventilator} from './calBirchJoinery.js'
import {calTreeGrate} from './calBirchGardens.js'
import {bush} from './garden.js'
import {ring} from './willowApproachCraft.js'
import {yard} from './calGrantSouthPaving.js'

const iron=0x464441,light=0x595450,shade=0x323436,ivory=0xe2dfd3,silver=0xb8b8b0
const paint=0xd2ccc3,gravel=0xafa799,steel=0x636564,oak=0x93704d
const W=29.644,D=36.721,H=7.137,walk=.153
const ribbon=[0x4b5659,0x666a62,0x53564e,0x535f5c,0x3c464b]
const court={west:-78.817,east:-74.853,z:122.146,Z:143.849}
const office=f=>f.sub(-75.902,116.36,pi-.00121)
const paving=[
 [[-91.117,115.387,-60.202,115.437,-60.202,117.804,-91.124,117.79],walk,0xa49681,M.CONCRETE],
 [[-91.176,117.793,-60.286,117.812,-60.278,149.394,-61.19,149.394,-61.128,152.42,-83.642,152.512,
 -83.591,160.226,-91.213,160.214],.135,0x847669,M.GRAVEL]
]
function bank(q,l,n,w,y,Y,key){
 const dx=w/n
 q.front(0,(y+Y)*.5,.011,w+.119,Y-y+.135,steel,M.METAL)
 for(let i=0;i<n;i++){
  const x=(i+.5)*dx-w/2,code=(i+key)%7
  q.front(x,(y+Y)/2,.026,dx-.051,Y-y-.018,ribbon[(i+key)%5],M.WINDOW)
  if(code!==2&&code!==5){
   const len=(Y-y)*[.82,.87,.21,.427,.728,.722,.913][code]
   q.front(x,Y-len/2,.031,dx-.078,len-.022,code%2?0x968e7d:0xaea596,M.BLINDS)
  }
  if(l===2)glass(q,x,dx-.055,y+.027,Y-.04,.042,.527)
 }
 for(let j=0;j<=n;j++){
  const x=j*dx-w/2
  q.box(x,(y+Y)/2,.078,j===0||j===n?.073:.052,Y-y,.073,ivory,M.METAL,13)
 }
 for(let h of [y,Y])q.box(0,h,.063,w+.113,.063,.128,ivory,M.METAL,51)
 if(l){
  q.box(0,y-.068,.089,w+.226,.059,.233,silver,M.METAL,51)
  q.box(0,Y+.068,.044,w+.196,.056,.146,steel,M.METAL,51)
 }
}
function lamp(q,l,x){
 q.box(x,2.461,.093,.191,.729,.116,iron,M.METAL,63)
 q.box(x,2.462,.158,.124,.677,.082,0xf7ead0,M.GLOW,63)
 if(!l)return
 for(let y of [2.112,2.807])q.box(x,y,.152,.162,.039,.131,silver,M.METAL,63)
}
function street(p,l){
 for(let s of [-1,1]){
  const a=s*2.308,b=s*W*.5
  panel(p,Math.min(a,b),Math.max(a,b),.091,3.219,0,iron)
  bank(p.sub(s*9.232,.009),l,7,8.581,1.079,2.884,s<0?21:8)
  for(let x of [3.461,14.121])lamp(p,l,x*s)
  if(l){
   const lines=[2.364,4.771,13.579,14.783]
   for(let j of [0,2]){
    const x=s*(lines[j]+lines[j+1])/2
    for(let y of [.402,1.196,2.059,2.961])p.front(x,y,.004,lines[j+1]-lines[j],.019,0x696660,M.METAL)
   }
   p.box(s*9.14,.237,.029,8.668,.074,.181,shade,M.STONE,51)
  }
 }
 panel(p,-2.308,2.308,2.892,3.219,0,iron)
 p.box(0,3.776,-.012,W+.103,1.114,.411,light,M.STUCCO,47)
 p.box(0,3.255,.091,W+.091,.117,.237,shade,M.METAL,47)
 panel(p,-W/2,W/2,4.309,H+.015,0,iron)
 bank(p.sub(0,.011),l,22,26.726,4.53,6.132,11)
 p.box(0,6.67,.068,W+.151,.228,.263,shade,M.METAL,47)
 p.box(0,7.064,.061,W+.158,.126,.25,light,M.METAL,63)
 sign(p,.027,3.424,.206,3.177,.339,'445 SHERMAN',shade,'Serif',710,6)
 sign(p,0,3.451,.236,3.177,.339,'445 SHERMAN',0xe1cca0,'Serif',680,6)
 sash(p.sub(0,-.068),l,[-2.331,-.967,0,.967,2.331],{base:walk,head:2.911,
  sill:.176,transom:2.668,frame:silver,doors:[1,2],width:.069,coating:.416,kick:.148,clear:true})
 if(!l)return
 // Thin horizontal etching and a red pull-side disc on the entrance.
 for(let s of [-1,1])for(let j=0;j<9;j++)p.front(s*1.633,1.147+.038*j,-.044,1.267,.012,silver,M.MATTE)
 p.disk(-.501,2.41,-.012,.128,.127,0xa83429,M.METAL,12)
 p.front(-.501,2.411,-.007,.181,.034,ivory,M.MATTE)
 p.box(4.511,1.341,.074,.221,.322,.082,silver,M.METAL,31)
 p.front(4.512,1.348,.118,.135,.231,shade,M.METAL)
}
function lobby(p,l){
 p.flat(0,.161,-2.94,5.479,5.976,0x8e826f,M.CUT_STONE)
 p.box(0,2.995,-2.897,5.57,.131,5.932,0xbbb1a6,M.STUCCO,47)
 for(let s of [-1,1]){
  const q=p.sub(2.449*s,-2.908,s*pi/2)
  q.front(0,1.537,0,5.923,2.841,paint,M.STUCCO)
  q.front(.266,1.416,.005,4.549,2.521,oak,M.PLANK)
  q.front(.266,.214,.017,4.54,.099,iron,M.METAL)
  if(!l)continue
  for(let j=0;j<3;j++){
   const x=1.211*j-1.099
   q.front(x,1.769,.021,.891,.769,shade,M.METAL)
   q.front(x,1.783,.024,.748,.651,ivory,M.MATTE)
   q.front(x,1.762,.027,.611,.463,[0x7d8967,0x53687a,0x734e33][j],M.MATTE)
   q.pole(x,.47,2.893,.048,.091,0xffe2b8,M.GLOW,.093,8)
  }
 }
 p.flat(.017,.164,-.634,2.391,1.11,0x403b37,M.FABRIC)
 p.front(-1.818,1.562,-5.741,1.31,2.87,paint,M.STUCCO)
 sash(p.sub(.689,-5.732),l,[-1.858,-.927,.063,1.706],{base:.16,sill:.211,
  head:2.892,transom:2.423,frame:shade,width:.083,doors:[1],coating:.243,clear:true})
}

function atrium(f,l){
 const {west,east,z,Z}=court,open=east-west,X=(west+east)*.5,d=Z-z,v=(Z+z)*.5
 const q=f.sub(X,v)
 q.flat(0,.168,0,open,d+.328,0x999586,M.CUT_STONE)
 for(let s of [-1,1]){
  const wall=q.sub(s*open/2,0,s*pi/2)
  wall.front(0,3.545,0,d+.114,7.14,0xa59886,M.STUCCO)
  for(let y of [.874,4.381])bank(wall,l,15,d-.923,y,y+1.892,s<0?6:7)
  wall.box(0,3.692,.176,d,.212,.366,steel,M.METAL,51)
 }
 const back=q.sub(0,d/2,pi)
 back.front(0,3.602,0,open,7.146,light,M.STUCCO)
 bank(back,l,3,open-.61,4.513,6.202,5)
 serviceDoor(back,l,-.424,.158,1.083,2.434,tint(iron,1.226),true)
 q.front(0,4.947,-d/2,open+.011,4.359,light,M.STUCCO)
 bank(q.sub(0,-d/2),l,3,open-.528,4.49,6.16,4)
 if(!l)return
 const r=rng(59749)
 for(let j=0;j<3;j++){
  const y=.173,t=q.sub((j%2?.613:-.754),-5.671+j*6.662,.021+j*.07,y)
  t.pole(0,0,0,.463,.321,iron,M.METAL,.436,8)
  t.pole(0,0,.458,.033,.406,0x534536,M.SOIL,.406,8)
  t.pipe([0,.47,0],[.047,2.062,.011],.089,oak,M.MATTE,.036,6)
  for(let s of [-1,1]){
   t.pipe([.04,1.273,0],[s*.354,1.953,s*.262],.048,oak,M.MATTE,.022,6)
   t.ball(s*.285,2.102,s*.224,.542,r.pick([0x7d8735,0x698532,0xb28724]),M.LEAF,.532,.654,8)
  }
  const seat=q.sub(j%2?1.317:-1.327,-3.504+j*6.668,j%2?pi/2:-pi/2,y)
  for(let x of [-.531,.531])seat.box(x,.229,0,.094,.469,.461,steel,M.METAL,15)
  for(let k=-2;k<=2;k++)seat.box(0,.456,k*.096,1.429,.063,.088,oak,M.PLANK)
 }
}

function cap(f,l,p){
 const {west,east,z,Z}=court
 const x=-90.749,X=-61.047,v=116.328,V=153.102
 const edge=ring(f,[x,v,X,v,X,V,x,V])
 const opening=ring(f,[west,z,west,Z,east,Z,east,z])
 f.b.poly([edge,opening],H,gravel,M.ROOF)
 for(let s of [-1,1]){
  p.box(W*.5*s,H-.042,-D*.5,.091,.189,D+.044,steel,M.METAL,31)
  p.box(0,H-.023,s===1?.003:-D,W-.064,.145,.086,steel,M.METAL,31)
 }
 if(!l)return
 // Individual units and mounts follow the long outer shoulders, with
 // the two rows facing away from the opening in the centre.
 for(let [u,b,h]of [
  [-88.293,118.039,.863],[-81.111,118.361,.875],[-76.653,119.593,.487],
  [-65.124,119.93,.731],[-85.6,125.668,.717],[-64.936,127.151,1.013],
  [-85.694,131.933,.813],[-61.972,132.339,.982],[-89.727,134.179,.693],
  [-68.056,135.112,.678],[-89.613,137.808,.633],[-64.879,138.908,.648],
  [-64.931,141.561,.633],[-62.677,146.951,1.04],[-84.997,143.991,.803],
  [-89.641,146.495,.69],[-78.556,147.548,.673]
 ])ventilator(f,l,u,H,b,1.126,1.249,h,0xb8afa0)
 for(let j=0;j<9;j++){
  const u=-89.924+j*3.49
  f.flat(u,7.142,119.092,.029,5.331,0x9a9586,M.MATTE)
  f.flat(u,7.143,148.501,.029,9.117,0x989382,M.MATTE)
 }
}
function rear(p,l){
 const back=p.sub(0,-D,pi)
 back.front(0,H/2,0,W,H,iron,M.STUCCO)
 back.box(0,3.603,.196,W+.032,.492,.496,light,M.STUCCO,47)
 bank(back,l,21,26.911,4.269,5.895,4)
 bank(back.sub(7.396,0),l,9,12.047,.968,2.531,2)
 const door=back.sub(-3.515,.172)
 door.front(0,1.462,-.143,3.437,2.79,0x343e3f,M.WINDOW)
 sash(door,l,[-1.491,-.517,.517,1.491],{base:.14,sill:.247,transom:2.253,
  head:2.795,doors:[1],frame:silver,coating:.343,clear:true})
 door.box(0,2.961,.543,3.659,.256,1.586,silver,M.METAL)
 lamp(door,l,2.002)
 const shed=back.sub(-11.093,5.831)
 shed.box(0,1.326,-2.966,7.442,2.521,5.913,0x817970,M.STUCCO,15)
 shed.box(0,2.573,-2.947,7.479,.147,6.01,0xb6b1a3,M.METAL,31)
 for(let j of [-1,1])serviceDoor(shed,l,j*1.342,.139,1.268,2.172,steel)
 conduit(shed.sub(3.713,-2.813,-pi/2),l,.782,1.042,2.518)
 for(let s of [-1,1]){
  const side=p.sub(s*W/2,-D/2,-s*pi/2)
  side.front(0,H/2,0,D+.079,H,light,M.STUCCO)
  for(let y of [.472,3.617,6.752])side.box(0,y,.013,D,.039,.056,steel,M.METAL,51)
  if(l)for(let i=0;i<5;i++)side.pole(-16.761+i*8.371,.057,.093,H-.179,.046,steel,M.METAL,.046,7)
 }
}
function listing(p,l,g){
 const board=p.sub(-3.353,.519)
 if(g){g.rect(board,0,0,1.206,.156);return}
 board.box(0,1.486,0,1.087,1.067,.057,ivory,M.METAL)
 for(let s of [-1,1])board.box(.568*s,1.108,0,.043,1.884,.059,steel,M.METAL,31)
 board.front(-.252,1.49,.038,.54,1.021,0x5e433b,M.MATTE)
 sign(board,-.249,1.761,.044,.331,.139,'For',ivory,'Sans',630,2)
 sign(board,-.246,1.591,.044,.448,.119,'Lease',ivory,'Sans',630,2)
 if(l)for(let i=0;i<6;i++)board.front(.223,1.839-i*.099,.042,i%2?.412:.332,.024,steel,M.MATTE)
}
function features(f,l,g){
 const p=office(f)
 listing(p,l,g)
 if(g){
  g.rect(p,0,-D/2,W,D)
  g.rect(f,-87.026,156.013,7.45,5.856)
  for(let s of [-1,1])g.rect(p,s*9.217,.469,8.051,.587)
  return
 }
 street(p,l)
 rear(p,l)
 lobby(p,l)
 atrium(f,l)
 cap(f,l,p)
 for(let [x,z]of [[-88.89,113.63],[-82.57,113.678],[-69.692,113.602],[-63.94,113.654]])calTreeGrate(f.sub(x,z,0,.14),l,1.052,.267)
 const r=rng(445)
 for(let j of [-1,1]){
  const bed=p.sub(j*9.217,.469)
  bed.box(0,.199,0,8.051,.111,.587,0x746553,M.SOIL,31)
  for(let k=0;k<11;k++){
   const x=-3.681+k*.74
   bush(bed,x,.239,r.b(-.117,.145),.332,r.b(.257,.439),r.pick([0x635823,0x5c672d,0x666838]),r,l?1:0)
  }
 }
}
const garden=yard(paving,features)
export const workroom=site(59749,(b,r,l)=>garden.draw(cal(b),l),garden.block,garden.grade,garden.extent)
