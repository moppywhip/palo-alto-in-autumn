// White pickets turn the Yale corner. The long rear shed is tucked
// under a much steeper pyramid, with an east chimney and a single,
// narrow gable over the front pair of sash windows.
import {M,pi,rng,tint} from './palette.js'
import {site,apron,solids,wall,bollard} from './calAshPlan.js'
import {cottageDoor,sash,postLight,hip} from './calOxfordNorthJoinery.js'
import {downpipe} from './calAshMasonry.js'
import {gable} from './calYaleSouthRakes.js'
import {facet,skirt} from './willowApproachCraft.js'
import {fence} from './calCollegeWestYards.js'
import {vehicles,fence as boards} from './calYaleEastBlockDetail.js'
import {hedge} from './calYaleLots.js'
import {bush,pots,tuft} from './garden.js'

const china=0xeeeadd,wallPaint=0xe2dcc7,porchPaint=0xb9c4ba,dark=0x3f3b37
const slate=0x504b48,lavender=0xb5acbd,mail=0x373d43,green=0x5a7036
const stone=0x988476,metal=0x8e8e88
const car=vehicles([-323.114,-23.666,pi/2-.009,1,17])
const porch=apron(),entry=-335.847
const high=.919,front=-12.698,back=-14.197,step=.277,sill=.148
porch.slab(-338.438,-333.913,back+.021,front,porchPaint,M.PLANK,high)
porch.slab(entry-.681,entry+.681,front+step*4-.007,-9.729,0xb5a995,M.CONCRETE,sill)
porch.slab(-334.104,-327.711,-11.976,-10.403,0x80674f,M.SOIL,.126)
porch.slab(-338.831,-336.71,-12.831,-10.378,0xa18668,M.SOIL,.136)
porch.slab(-329.693,-327.569,-25.448,-12.172,0x818b44,M.GRASS,.128)
porch.slab(-342.109,-339.297,-26.851,-10.408,0x7f8d46,M.GRASS,.132)
for(let j=0;j<4;j++){
 const start=front+j*step,h=high-(j+1)*(high-sill)/5
 porch.slab(entry-.726+j*.008,entry+.726-j*.008,start+.001,start+step+.002,
   tint(porchPaint,.913+.08*(j%2)),M.PLANK,h)
}
function banister(f,l,g,a,b,z,Z,h,H){
 if(g)return wall(g,f,a,z,b,Z,.051)
 const w=Math.hypot(b-a,Z-z),n=Math.max(3,Math.round(w/.162))
 const rail=(y,width)=>f.beam([a,h+y,z],[b,H+y,Z],width,width,china,M.PLANK)
 rail(.836,.087)
 rail(.16,.066)
 if(l)for(let i=1;i<n;i++){
  const t=i/n,x=a+(b-a)*t,v=z+(Z-z)*t,y=h+(H-h)*t
  f.box(x,y+.498,v,.045,.654,.052,china,M.PLANK,13)
 }
}
function railings(f,l,g){
 for(let [a,b,z,Z] of [[-338.308,entry-.751,front,front],[entry+.751,-334.098,front,front],
  [-338.373,-338.376,-14.063,front]]){
  banister(f,l,g,a,b,z,Z,high,high)
 }
 for(let s of [-1,1]){
  const a=entry+s*.735,Z=front+4*step-.049
  banister(f,l,g,a,a,front,Z,high,sill+.159)
  if(!g)for(let [z,h]of [[front,high],[Z,sill+.159]]){
   f.box(a,h+.398,z,.118,1.019,.118,china,M.PLANK)
   if(l)f.box(a,h+.913,z,.149,.062,.149,china,M.PLANK)
  }
 }
 if(g)return
 for(let x of [-338.298,-334.162]){
  f.box(x,2.195,-12.706,.116,2.573,.116,china,M.PLANK,13)
  for(let y of [1.071,3.222])f.box(x,y,-12.708,.147,.218,.149,china,M.PLANK,29)
  if(l){
   f.box(x,3.347,-12.705,.262,.075,.257,china,M.PLANK,63)
   f.beam([x,2.918,-12.693],[x+(x<entry?.469:-.469),3.417,-12.655],.063,.087,china,M.PLANK)
  }
 }
 const deck=f.sub(-336.206,front)
 if(l)for(let x=-2.066;x<=-1.052;x+=.137)deck.box(x,.463,.019,.089,.711,.107,porchPaint,M.PLANK,13)
 deck.box(0,.872,.023,4.551,.112,.121,china,M.PLANK,29)
 if(l){
  for(let j=0;j<4;j++){
   const h=high-(j+1)*(high-sill)/5
   f.box(entry,h-.018,front+(j+1)*step,1.493-j*.015,.042,.084,china,M.PLANK,29)
  }
  const R=rng(1421)
  pots(f,-337.971,-13.461,R,l,.704,0xbe9684,high+.004)
 }
}
function chimney(f,l){
 const q=f.sub(-332.436,-18.68)
 q.box(0,5.472,0,.436,2.523,.759,0xa56954,M.BRICK,13)
 q.box(0,6.732,0,.526,.126,.853,0x814e40,M.BRICK,31)
 for(let z of [-.277,.274])q.box(-.024,6.899,z,.282,.231,.078,dark,M.METAL,13)
 q.box(0,7.029,.011,.485,.082,.792,dark,M.METAL,63)
 if(l)q.box(0,6.637,0,.488,.079,.812,0xba8065,M.BRICK,29)
}
function trim(q,l,x,y,w,h,drop){
 sash(q,l,x,y,w,h,1,drop,china)
 q.box(x,y+h*.5+.131,.084,w+.316,.089,.199,china,M.PLANK,61)
 q.box(x,y-h*.5-.177,.073,w+.078,.122,.143,0xd2cfbf,M.PLANK,29)
 if(l)for(let s of [-1,1])q.box(x+s*.481*w,y+h*.5+.058,.133,.071,.11,.115,china,M.PLANK,13)
}
function bay(f,l){
 const q=f.sub(-332.543,-12.217)
 q.box(0,2.156,-1.808,3.416,4.257,3.616,wallPaint,M.CLAP,15)
 q.box(0,.41,-1.82,3.519,.778,3.753,0xa99981,M.STUCCO,31)
 gable(q,l,3.416,4.435,4.312,5.535,{c:slate,side:wallPaint,trim:china,back:false,
  over:.193,rake:.239,base:4.223})
 q.box(0,4.234,.041,3.754,.121,.267,china,M.PLANK,61)
 q.box(0,4.098,.039,3.588,.093,.246,0xd6d3c0,M.PLANK,61)
 q.box(0,.834,.042,3.575,.133,.247,china,M.PLANK,61)
 for(let s of [-1,1]){
  const edge=q.sub(s*1.709,-1.049,-s*pi/2)
  trim(q,l,.619*s,2.478,.902,1.982,s>0?.393:.196)
  q.box(s*1.653,2.521,.031,.141,3.261,.112,china,M.PLANK,13)
  if(s===1)trim(edge,l,-.038,2.473,.778,1.938,.786)
 }
 if(l){
  q.box(0,4.856,.107,.086,.967,.087,china,M.PLANK,29)
  for(let i=-4;i<=4;i++)q.box(.369*i,4.994-Math.abs(i)*.157,.014,.087,.292,.086,china,M.PLANK,13)
  for(let i=-8;i<=8;i++)q.box(.194*i,4.008,.09,.097,.126,.176,china,M.PLANK,29)
 }
}
function house(f,l){
 const east=f.sub(-330.51,-18.167,-pi/2)
 f.box(-334.717,2.161,-18.224,8.414,4.269,8.063,wallPaint,M.CLAP,15)
 f.box(-334.723,.417,-18.231,8.496,.73,8.147,0xb7aa96,M.STUCCO,31)
 f.box(-334.712,4.123,-18.21,8.565,.194,8.225,china,M.PLANK,15)
 hip(f.sub(-334.736,-18.124),l,9.184,9.324,4.404,7.127,slate,china,.139)
 const west=f.sub(-338.925,-18.187,pi/2)
 for(let [x,w,d]of [[-2.39,.771,.903],[1.943,1.031,.147]])trim(east,l,x,2.47,w,1.957,d)
 for(let x of [-2.559,.056,2.401])trim(west,l,x,2.388,.839,1.813,.557)
 downpipe(east,l,-3.547,4.286,.136,china)
 const rear=[-339.276,-21.521,-330.148,-21.51,-330.173,-25.862,-332.66,-25.866,
  -332.703,-27.472,-339.32,-27.412]
 const roof=(x,z)=>4.772+(z+21.51)*.281
 facet(f,rear,roof,slate,M.SHAKE,.143,china)
 skirt(f,rear,roof,.203,china)
 f.box(-335.895,1.555,-24.05,6.027,3.067,6.276,wallPaint,M.CLAP,15)
 f.box(-331.933,1.746,-23.324,2.845,3.436,4.347,wallPaint,M.CLAP,15)
 for(let [x,X,z] of [[-338.913,-332.883,-27.182],[-332.85,-330.51,-25.494]]){
  const face=f.sub((x+X)/2,z,pi)
  face.front(0,2.823,.038,X-x,2*(roof(0,z)-2.823)-.136,wallPaint,M.CLAP)
  if(X-x>3)cottageDoor(face,l,-1.392,.239,0x7c7b6c,.924,china)
  sash(face,l,X-x>3?1.108:0,1.852,1.421,1.537,2,.644,china)
 }
 for(let [x,z,Z,s] of [[-330.51,-25.497,-22.171,1],[-338.909,-27.18,-22.021,-1]]){
  const P=(t,h)=>f.p(x+s*.006,h,t)
  const a=s>0?Z:z,b=s>0?z:Z
  f.b.quad(P(a,2.812),P(b,2.812),P(b,roof(0,b)-.065),P(a,roof(0,a)-.065),wallPaint,M.CLAP)
 }
 trim(east,l,5.454,2.251,.964,1.702,.664)
 const entryWall=f.sub(entry,-14.192)
 cottageDoor(entryWall,l,0,high,0x525b56,1.02,china)
 postLight(entryWall,l,.831,2.688)
 trim(entryWall,l,-1.694,2.384,.941,1.607,.522)
 entryWall.box(-.788,1.623,.123,.376,.286,.147,mail,M.METAL)
 entryWall.box(-.788,1.782,.147,.421,.047,.172,dark,M.METAL)
 const plane=[-338.88,-14.878,-334.163,-14.829,-334.132,-12.44,-338.865,-12.412]
 const cap=(x,z)=>3.719-(z+12.454)*.322
 facet(f,plane,cap,slate,M.SHAKE,.097,china)
 skirt(f,plane,cap,.178,china)
 f.box(-336.477,3.497,-12.555,4.679,.131,.152,china,M.PLANK,47)
 chimney(f,l)
 bay(f,l)
}
function pickets(f,l,g){
 for(let [a,b]of [[[-341.366,-10.453],[entry-.951,-10.439]],
  [[entry+.949,-10.43],[-327.617,-10.399]],[[-327.586,-10.51],[-327.654,-28.662]]])
  fence(f,l,g,a,b,china,.974,true)
 boards(f,l,g,-329.866,-28.619,-338.716,-28.681,1.821,0x978d7c,.135,.016)
 boards(f,l,g,-341.754,-10.637,-341.835,-31.174,1.658,0x847457,.153,.028)
 hedge(f,g,l,-327.175,-11.173,-327.179,-15.531,.458,.787,.125)
 hedge(f,g,l,-327.819,-16.946,-327.84,-21.632,.711,.812,.122)
 hedge(f,g,l,-327.237,-23.147,-327.327,-28.637,.633,.946,.118)
 hedge(f,g,l,-340.834,-11.016,-338.948,-11.139,.916,1.007,.126)
 // At the catch basin only the aluminium back of the curb sign
 // is legible. Keep the face weathered and clear of invented text.
 const x=-328.313,z=-7.3
 if(g){bollard(g,f,x,z,.05);return}
 const a=f.sub(x,z,pi/2-.184)
 a.pole(0,0,.103,2.399,.03,metal,M.METAL,.032,6)
 a.box(0,2.247,.034,.325,.489,.034,0xb3b1a6,M.METAL)
 if(l){
  a.front(0,2.247,.056,.306,.471,0xece5d6,M.MATTE)
  for(let y of [2.073,2.368])a.front(0,y,.059,.249,.041,0x678175,M.MATTE)
 }
 const R=rng(611)
 for(let i=0;i<7;i++)bush(f,-334.325+i*.972,.117,-10.983+R.b(-.133,.159),R.b(.227,.426),
   R.b(.285,.764),green,R,l?1:0,i%3===0?lavender:0)
 if(l){
  for(let j=0;j<9;j++)tuft(f,-334.227+j*.717,.118,-10.084,.317,.284,0x8d954a,R)
  for(let j=0;j<4;j++)tuft(f,-331.756+j*.254,.126,-7.462,.457,.419,0x878049,R)
  f.flat(-335.92,sill+.008,-10.439,1.191,.022,stone,M.CONCRETE)
 }
}
function corner(f,l,g){
 if(g){
  solids(g,f,[[-338.924,-330.51,-22.241,-14.19],[-334.251,-330.833,-15.4,-12.214],
   [-338.907,-332.876,-27.185,-22.047],[-333.347,-330.511,-25.49,-22.023]])
  car.block(g)
 }else house(f,l)
 railings(f,l,g)
 pickets(f,l,g)
}
export const yalePickets={...site(44357,corner,(f,g)=>corner(f,0,g),porch),extra:car.add}
