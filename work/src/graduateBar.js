// Lou & Herbert's. Wide, two-storey volume to the back of the hotel,
// dark green plaster around the pointed hearth and the low bottle room.
import {M,pi,TAU,sin,cos,rng,tint} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {glazing} from './display.js'
import {cocktail} from './university473Tables.js'
import {lobby,coffee,windows,cafeBar,backbar,back,rearLights,cafeChandeliers} from './graduatePlan.js'
import {walnut,oak,umber,copper,brass,cream,linen,wax,iron,fire488,frameArt,vase,cup488} from './graduateCraft.js'
import {card488,cotto488,coffeeRug} from './graduatePrint.js'

const moss=0x546f4f,jade=0x506948,ivory=0xf6ebdb,steel=0x8a8e89,p=pi*.5,pair=[-1,1]
function chandelier(q,l){
 const h=2.887
 q.pole(0,0,h,1.841,.017,iron,M.METAL,.019,7)
 q.pole(0,0,h-.101,.119,.097,brass,M.METAL,.088,7)
 q.pole(0,0,h-.083,.128,.438,0x95703f,M.METAL,.438,16,false)
 for(let j=0;j<8;j++){
  const a=TAU*j/8,x=.407*cos(a),z=.407*sin(a)
  if(j%2)q.pipe([x,h,z],[0,h+.449,0],.013,copper,M.METAL,.018,6)
  q.pole(x,z,h+.043,.043,.059,brass,M.METAL,.067,7)
  q.pole(x,z,h+.08,.089,.035,0xefe2cb,M.STUCCO,.034,7)
  q.ball(x,h+.218,z,.028,wax,M.GLOW,.059,.028,7)
  if(l===2)q.ball(x,h-.013,z,.054,0x7e603d,M.METAL,.049,.044,6)
 }
}
function hearth(q,l){
 const green=0x5b724f
 q.box(0,1.468,.083,2.604,2.926,.183,green,M.STUCCO)
 q.box(0,3.676,.079,2.607,1.514,.152,ivory,M.STUCCO)
 // Pointed brick fire surround built from shallow, tapering courses.
 for(let i=0;i<24;i++){
  const d=.063,x=(i+.5)/24,r=(1-x*x)**.666,w=.714*r,y=.023+i*d
  q.front(0,y+d*.5,.194,w*2,d+.004,0xddbe82,M.STONE)
  q.front(0,y+d*.5,.201,w*2,d-.012,i%3===0?0xb77552:0xac6345,M.PLANK)
  for(let s of pair){
   q.box(s*(w+.011),y+.03,.199,.035,d+.004,.05,0x5b4d27,M.STUCCO)
   if(i%3===1)q.front(s*w*.397,y+.031,.205,.004,d-.018,0x77492d,M.STONE)
  }
 }
 fire488(q.sub(0,.198),l,.967,.691)
 q.box(0,1.864,.237,2.281,.076,.202,walnut,M.PLANK)
 q.box(0,1.916,.283,2.471,.058,.281,0x703e1e,M.PLANK)
 for(let s of pair){
  q.box(s*.877,1.775,.219,.193,.201,.186,walnut,M.MAPLE)
  q.box(s*.877,1.665,.214,.149,.049,.143,walnut,M.MAPLE)
  vase(q,s*.939,1.95,.26,.324,l)
  if(l){
   vase(q,s*.661,1.946,.311,.281,l)
   const R=rng(1930+s)
   for(let j=0;j<(l===2?29:11);j++){
    const x=s*(.904+R.b(-.239,.224)),z=R.b(.185,.461),y=R.b(2.237,2.681)
    q.pipe([s*.939,2.241,.264],[x,y,z],.006,0x536334,M.FABRIC,.003,4)
    q.ball(x,y,z,.051,R.pick([0x637237,0x4b6b2e,0x789a53,0x475924]),M.FABRIC,.068,.039,5)
   }
  }
  q.box(s*1.246,2.58,.087,.171,.637,.207,0x467979,M.GLAZE)
  for(let i of pair){
   const x=s*1.24+i*.091
   q.pipe([x,2.511,.14],[x,2.601,.388],.014,brass,M.METAL,.014,7)
   q.pole(x,.382,2.604,.171,.019,brass,M.METAL,.025,6)
   q.pole(x,.382,2.71,.193,.087,0xffdea4,M.GLOW,.064,9)
  }
 }
 const arc=q.sub(2.615,.069)
 for(let i=0;i<=8;i++){
  const x=i*.196-.784,y=2.288+.509*(1-Math.abs(x)*1.267),r=.118-.016*(i%2)
  arc.disk(x,y,.021,r,r,0x9b6237,M.GLAZE,12)
  arc.disk(x,y,.025,r-.015,r-.015,0xeb9243,M.GLAZE,12)
  arc.disk(x,y,.028,r-.033,r-.033,i%3===0?0xb15c21:0xeac076,M.GLAZE,10)
  if(l)arc.disk(x,y,.031,.044,.044,i%2?0x663920:0xb04224,M.GLAZE,9)
 }
 q.arch(0,2.084,.178,1.661,1.587,walnut,M.PLANK)
 q.arch(0,2.128,.193,1.573,1.473,0xd3a272,M.STUCCO)
 q.front(0,2.834,.218,1.393,1.428,0xffe4c1,M.SIGN,card488(1))
}
function bottles(q,l){
 const R=rng(q.x*8)
 for(let j=0;j<4;j++){
  const y=1.157+j*.339
  q.box(0,y,.126,1.233,.038,.27,copper,M.METAL)
  for(let s of pair)q.box(s*.599,y+.158,.215,.018,.353,.021,brass,M.METAL)
  if(!l)continue
  for(let i=-5;i<=5;i++){
   if(R()<.136)continue
   const x=i*.105+R.b(-.011,.011),z=R.b(.118,.197),h=R.b(.169,.297),c=R.pick([0x845633,0x304829,0x7c411d,0x42553e,0x533328,0x8d4e2c,0x29463a])
   const r=R.b(.028,.047)
   q.pole(x,z,y+.018,h*.656,r,c,M.GLAZE,r,7)
   q.pole(x,z,y+.017+h*.651,h*.126,r,c,M.GLAZE,.014,7)
   q.pole(x,z,y+.017+h*.77,h*.238,.014,c,M.GLAZE,.014,7)
   if(l===2){
    q.pole(x,z,y+.017+h,.024,.017,R.pick([iron,brass,linen,copper]),M.METAL,.017,6)
    q.pole(x,z,y+.055,h*.306,r+.002,R.pick([cream,linen,0x9e2c21,0xac9645]),M.FABRIC,r+.002,7,false)
   }
  }
 }
}
function menu488(){
 return pic('488 menu',223,357,(g,w,h)=>{
  g.fillStyle='#e4ddcb';g.fillRect(0,0,w,h)
  g.strokeStyle='#91623c';g.lineWidth=2;g.strokeRect(12,9,w-24,h-18)
  textFit(g,'Lou & Herbert’s',w/2,48,187,43,'Fraunces',762,'#51311e',0,true)
  textFit(g,'CAFÉ   •   BAR',w/2,79,148,17,'Sans',684,'#61452b',4)
  for(let [i,label]of ['Avocado Toast','Graduate Breakfast','Hot Iron Waffles','Espresso','Romero Hall','The Marguerite Martini'].entries()){
   const y=121+i*38
   textFit(g,label,w/2,y,157,18,'Fraunces',613,'#613e2a',2)
   g.fillStyle='#856545';g.fillRect(44,y+16,w-88,2)
  }
 })
}
function bar(q,l){
 q.box(0,.498,0,4.761,.996,.596,0x482819,M.PLANK)
 q.box(0,.088,.106,4.859,.14,.453,umber,M.MAPLE)
 q.box(0,1.004,.029,4.936,.086,.788,0x70442c,M.TRAVERTINE)
 q.box(0,.966,.399,4.894,.039,.047,brass,M.METAL)
 q.pipe([-2.391,.233,.437],[2.392,.233,.437],.025,brass,M.METAL,.025,8)
 for(let i=0;i<=8;i++){
  const x=(i-4)*.556
  q.box(x,.516,.309,.086,.82,.056,0x764622,M.MAPLE)
  if(i%2===0)q.pipe([x,.133,.314],[x,.227,.438],.019,brass,M.METAL,.017,6)
 }
 const s=q.sub(0,-2.328)
 const R=rng(1929)
 s.front(0,1.612,-.036,6.286,2.966,0xecd1ab,M.STUCCO)
 // Irregular oxblood ceramic running bond and a short tiled splash.
 if(l)for(let j=0;j<14;j++)for(let i=-11;i<=11;i++){
  const x=(i+.5*(j%2))*.267
  s.front(x,.884+j*.137,-.029,.26,.131,tint(0x7d362b,R.b(.797,1.347)),M.GLAZE)
 }
 for(let d of pair){
  bottles(s.sub(d*1.677,.016),l)
  s.box(d*1.129,.543,.322,2.304,1.033,.663,tint(steel,1+.084*d),M.METAL)
 }
 s.box(0,1.073,.297,5.107,.068,.736,0x9b8e82,M.METAL)
 for(let t of pair){
  s.box(t*.747,1.98,.048,.144,1.017,.139,oak,M.MAPLE)
  s.box(0,1.98+t*.473,.042,1.389,.135,.121,oak,M.MAPLE)
  if(l)for(let j=0;j<=17;j++){
   s.front(t*.741,1.517+j*.053,.122,.113,.032,0x663919,M.PLANK)
   s.front((j-8.5)*.076,1.98+t*.468,.109,.045,.103,0x79421e,M.PLANK)
  }
 }
 s.box(0,1.98,.011,1.344,.791,.077,0x1b1a18,M.METAL)
 s.front(0,1.98,.054,1.296,.747,0x1d1715,M.STONE)
 if(!l)return
 s.box(-1.528,1.342,.416,.878,.472,.471,0x666058,M.METAL)
 s.box(-1.532,1.469,.631,.899,.194,.113,steel,M.CHROME)
 for(let i=-1;i<=1;i++){
  s.pole(-1.531+i*.234,.651,1.311,.041,.064,iron,M.METAL,.054,9)
  cup488(s,-1.532+i*.231,1.108,.524,l)
 }
 for(let i=0;i<6;i++){
  const x=(i-2.5)*.743
  if(i===1||i===4)continue
  if(i===0||i===3)cocktail(q.sub(x,.224),l,i,1.047)
  else cup488(q,x,1.052,.193,l)
  q.pole(x+.201,.013,1.048,.117,.048,0x963021,M.GLAZE,.051,10)
  q.pole(x+.201,.013,1.153,.016,.038,0xffbe67,M.GLOW,.042,9)
 }
 q.box(-2.101,1.23,-.118,.259,.338,.054,0x583521,M.MAPLE)
 q.front(-2.101,1.239,-.086,.235,.305,0xffeed3,M.SIGN,menu488())
 vase(q,2.149,1.052,-.079,.416,l,true)
 s.box(.968,1.22,.54,.273,.226,.225,0x322d28,M.METAL)
 s.front(.968,1.237,.665,.234,.146,0x805f3c,M.GLOW)
}
function rearWindow(b,l,x,w,h){
 const q=lobby(b,x,back-.123,pi)
 glazing(q,0,w,.743,h,3,cream,l,0,h-.411,.038,.273)
 for(let i=0;i<3;i++){
  const a=(i-1)*w/3
  q.front(a,(h+.739)*.5,.029,w/3-.049,h-.781,w<1.5?0xffdda2:0xe3cda9,w<1.5?M.GLOW:M.FABRIC)
  if(l)for(let s of pair)q.box(a+s*.07,.739+(h-.748)*.5,.045,.011,h-.761,.015,0xe1d4b0,M.FABRIC)
 }
 if(w<1.5)return
 q.box(0,h-.052,.073,w+.187,.329,.254,0xdec8a3,M.FABRIC)
 for(let i=-1;i<=1;i++){
  const x=i*(w-.068)/3,r=(w-.068)/6
  for(let j=0;j<5;j++)q.ring(x,h-.201-j*.058,.227+j*.002,r,r*.52,.026,j%2?0xe2cda6:0xb29270,M.FABRIC,12,pi,TAU)
 }
}
export function herberts(b,l){
 const f=lobby(b),u=475.367,v=488.116,w=v-u,d=back-23.804
 const mid=(u+v)*.5,Z=23.804+d*.5
 const tiles=cotto488()
 for(let i=0;i<12;i++)for(let j=0;j<6;j++)
  f.flat(u+(i+.5)*w/12,-.001,23.804+(j+.5)*d/6,w/12,d/6,0xfff2df,M.SIGN,tiles)
 f.flat(480.234,.007,25.506,3.629,2.778,0xf7ddbd,M.SIGN,coffeeRug())
 f.box(mid,4.973,Z,w,.286,d,ivory,M.STUCCO)
 // Fireplace and the arch just inside the ground-floor bar.
 for(let [x,X]of [[475.363,481.906],[483.617,488.173]]){
  f.box((x+X)/2,1.306,23.811,X-x,2.66,.178,moss,M.STUCCO)
  f.box((x+X)/2,3.735,23.801,X-x,2.228,.147,ivory,M.STUCCO)
  f.box((x+X)/2,1.334,23.696,X-x,2.745,.107,off,M.STUCCO)
 }
 f.box(482.764,3.589,23.787,1.748,2.541,.237,ivory,M.STUCCO)
 const entry=lobby(b,482.754,23.654,pi)
 for(let s of pair){
  entry.box(s*.811,1.217,-.094,.123,2.438,.289,linen,M.STUCCO)
  for(let [i,w]of [.129,.261,.443].entries())entry.box(s*(.876-w*.5),2.083+.107*i,-.117,w,.137,.304,ivory,M.STUCCO)
 }
 entry.front(0,2.724,.038,1.997,.444,0x654027,M.MAPLE)
 sign(entry,0,2.74,.043,1.817,.287,'Lou & Herbert’s',0xffdd92,'Fraunces',680,1,true,true)
 hearth(coffee(b),l)
 for(let [x,a]of [[u,-p],[v,p]]){
  f.box(x,1.326,Z,.18,2.664,d,moss,M.STUCCO)
  f.box(x,3.744,Z,.16,2.251,d,ivory,M.STUCCO)
 }
 for(let [i,x]of windows.entries())rearWindow(b,l,x,i===2?1.201:2.114,i===2?2.236:2.962)
 const gaps=[[475.34,476.477],[478.586,479.934],[482.032,485.952],[487.134,488.194]]
 for(let [x,X]of gaps){
  f.box((x+X)*.5,1.381,30.411,X-x,2.776,.251,moss,M.STUCCO)
  f.box((x+X)*.5,3.787,30.413,X-x,2.127,.238,ivory,M.STUCCO)
 }
 f.box(mid,.347,30.402,w,.728,.246,jade,M.STUCCO)
 f.box(mid,3.927,30.406,w,1.921,.257,ivory,M.STUCCO)
 f.box(486.286,3.789,27.174,3.778,2.036,6.669,off,M.STUCCO)
 for(let x of [475.683,478.842,482.109,484.431]){
  f.box(x,4.471,Z,.267,.644,d,walnut,M.PLANK)
  for(let s of pair){
   const z=Z+s*(d*.5-.462)
   f.box(x,4.141,z,.254,.181,.838,oak,M.MAPLE)
   f.box(x,3.989,z+s*.101,.211,.15,.608,walnut,M.PLANK)
   f.box(x,3.897,z+s*.197,.187,.111,.473,walnut,M.MAPLE)
  }
 }
 for(let j=0;j<11;j++)f.box(479.907,4.714,24.05+j*.599,9.073,.341,.166,ivory,M.STUCCO)
 f.box(484.436,3.797,Z,.241,2.172,d,ivory,M.STUCCO)
 f.box(484.448,2.865,Z,.286,.246,d,walnut,M.MAPLE)
 const west=lobby(b,475.487,27.615,-p)
 for(let [i,x]of [-1.783,-.996,-.261,.517,1.194].entries()){
  frameArt(west,x,1.754+.289*(i%3),.043,.553+i%2*.066,.751,i+4,l)
 }
 for(let x of cafeChandeliers)chandelier(lobby(b,x,27.14),l)
 bar(backbar(b),l)
 for(let z of rearLights){
  const v=lobby(b,cafeBar,z)
  v.pole(0,0,2.24,.574,.011,iron,M.METAL,.011,6)
  v.pole(0,0,1.982,.368,.133,0xffdaa7,M.GLOW,.133,6)
  for(let y of [1.961,2.333])v.pole(0,0,y,.04,.16,brass,M.METAL,.159,6)
 }
}
const off=0xe1d7c7
