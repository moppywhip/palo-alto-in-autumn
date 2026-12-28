// The dark stucco outside, folding grille, transoms and canopy sit on
// the street line. The bronze glazing is a room farther back.
import {M,pi,TAU,sin,cos,tint,rng} from './palette.js'
import {sign} from './atlas.js'
import {wall} from './eastMasonry.js'
import {iron,silver} from './millwork.js'
import {glazing,glass} from './display.js'
import {swingPair} from './doors.js'
import {strapLeaves} from './straps.js'
import {carvedFront} from './tasteTerra.js'
import {selection,smallCard,redNeon,cooking,menuBoard,recipes} from './tastePrints.js'
import {at423,taste,half,terrace,entryX,entryH,entryW,signstand,pots,partition,heaters,doorway} from './university423Plan.js'

const wallC=0x595a5c,frieze=0xe1c5a3,pearl=0xe8dcc5,khaki=0xb69875
const red=0xb31c25,bronze=0x43261d,dark=0x342824,black=0x232121
const shade=0x1d2223,white=0xfff5df,gold=0xffc64c,coral=0xe93418
const clay=M.LIMESTONE,plaster=M.STUCCO,ironwork=M.METAL,silk=M.FABRIC
const opening=3.209,top=3.153

// The top coping has a row of little downturned points. On the right
// jamb the dark metal address has a visible offset from its shadow.
function surround(f,l){
 const W=taste.half,Y=7.572
 for(let s of [-1,1]){
  const a=(opening+W)*s*.5
  f.box(a,1.517,-.188,W-opening,3.544,.376,wallC,plaster,15)
  f.box(a,.181,-.181,W-opening,.411,.429,tint(wallC,.881),clay,15)
 }
 wall(f,-W,W,3.274,3.532,wallC,plaster)
 f.box(0,3.22,-.03,opening*2,.187,.078,wallC,plaster)
 wall(f,-W,W,4.293,Y,wallC,plaster)
 for(let s of [-1,1])wall(f,s<0?-W:opening,s<0?-opening:W,3.532,4.293,wallC,plaster)
 // Two pairs on each side of the broad center mullions.
 const lo=3.532,h=4.228
 for(let s of [-1,1]){
  let p=f.sub(1.637*s,-.154)
  glazing(p,0,3.126,lo,h,4,khaki,l,0,0,.074,.644)
  p.front(0,(lo+h)/2,-.036,3.109,h-lo,0x423e38,M.GLASS)
  p.box(1.584*s,(lo+h)*.5,.044,.082,h-lo,.275,khaki,clay,13)
 }
 f.box(0,(lo+h)/2,-.061,.159,h-lo,.173,frieze,clay,13)
 for(let x of [-1.43,1.491])f.box(x,3.869,-.049,.151,.679,.196,frieze,clay,13)
 f.box(0,lo-.03,-.076,opening*2,.139,.279,frieze,clay)
 f.box(0,h+.061,-.014,opening*2,.155,.263,frieze,clay)
 f.box(0,Y-.016,-.063,W*2,.12,.249,frieze,clay)
 carvedFront(f,l)
 if(l)for(let i=0;i<9;i++){
  const x=(i-4)*.821
  const q=f.sub(x,.063,0,Y-.054)
  q.b.tri(q.p(-.083,0,.01),q.p(0,-.109,.009),q.p(.091,0,.009),frieze,clay)
  q.box(0,.018,.006,.146,.052,.015,frieze,clay,13)
 }
 sign(f,3.493,2.176,.009,.467,.199,'423',0x373534,'Sans',680,7)
 sign(f,3.484,2.194,.041,.47,.199,'423',0x262523,'Sans',680,7)
 if(!l)return
 // A drooping unlit string below the cornice and a pair of leads.
 for(let j=0;j<2;j++){
  let x=-3.292+3.272*j
  const at=t=>[x+t*3.272,4.339-.081*sin(pi*t),.246-.071*sin(pi*t)]
  for(let i=0;i<6;i++){
   const v=at(i/6)
   f.pipe(v,at((i+1)/6),.005,black,silk,.005,5)
   f.pole(v[0],v[2],v[1]-.084,.088,.018,black,ironwork,.017,5)
   f.ball(v[0],v[1]-.099,v[2],.026,pearl,M.GLASS,.037,.027,7)
  }
 }
 f.pipe([3.248,4.311,.244],[3.259,3.93,.107],.009,black,ironwork)
 f.pipe([3.259,3.93,.107],[3.308,3.937,.014],.011,black,ironwork)
}
function awning(f,l){
 const w=6.498,H=3.461,D=1.552,y=3.096,h=.583
 const cloth=f.p.bind(f)
 f.b.quad(cloth(-w/2,y,D),cloth(w/2,y,D),cloth(w/2,H,0),cloth(-w/2,H,0),red,silk)
 f.b.quad(cloth(-w/2,H-.013,0),cloth(w/2,H-.013,0),cloth(w/2,y-.013,D),cloth(-w/2,y-.013,D),0x8c1b27,silk)
 f.box(0,y-h/2,D,w,h,.016,0xa4161e,silk,63)
 f.pipe([-3.291,y,D],[3.292,y,D],.038,pearl,ironwork,.036,l===2?13:7)
 f.pipe([-3.249,H,.035],[3.258,H,.035],.056,red,silk,.063,10)
 for(let i=0;i<3;i++){
  const c=i?gold:0x922c0d,z=D+.016+i*.005,u=.006*(i-2),Y=y-h*.527+u
  sign(f,-.112-u,Y+.007,z,2.915,.535,'TASTE',c,'Fraunces',900,2,false,true)
  sign(f,-2.129-u,Y-.046,z,1.269,.354,'鄉味居',c,'Heiti TC',760,8,false,true)
  sign(f,2.123-u,Y-.082,z,1.672,.314,'家鄉味道',c,'Heiti TC',760,7,false,true)
 }
 if(!l)return
 for(let s of [-1,1]){
  const x=s*3.07
  f.box(x,H-.037,.074,.157,.135,.233,silver,ironwork)
  f.beam([x,H-.062,.022],[x-s*.272,H-.327,1.036],.046,.058,iron,ironwork)
  f.beam([x-s*.272,H-.327,1.036],[x,y,D],.043,.058,silver,ironwork)
  for(let i=0;i<7;i++){
   const u=i/7,v=(i+1)/7
   const A=t=>[s*(.11+2.998*t),3.45-.127*sin(t*pi),.287+.041*sin(t*pi)]
   f.pipe(A(u),A(v),.006,black,ironwork,.006,5)
  }
 }
}
export function redLamp(p,l){
 p.pole(0,0,.169,.489,.007,black,ironwork,.006,5)
 p.ball(0,0,0,.253,0xb12512,silk,.199,.258,l===2?16:10)
 for(let s of [-1,1]){
  p.pole(0,0,s*.177-.024,.051,.095,0xa37628,ironwork,.081,10)
  p.pole(0,0,s*.14-.019,.025,.195,0xc99a3d,ironwork,.191,16)
 }
 p.pole(0,0,-.317,.116,.076,gold,silk,.045,8)
 if(l!==2)return
 for(let j=0;j<12;j++){
  const a=TAU*j/12,q=p.sub(0,0,a)
  q.ball(0,0,.172,.067,coral,silk,.181,.091,8)
  p.pipe([.08*cos(a),-.362+.031*cos(j),.079*sin(a)],[.043*cos(a),-.225,.049*sin(a)],.008,gold,silk,.01,4)
 }
 p.disk(0,.001,.264,.075,.083,gold)
 sign(p,0,.003,.271,.112,.139,'福',0xaa150e,'Heiti TC',730)
}
function gate(f,l,s){
 const p=f.sub(3.111*s,-.245)
 p.box(0,1.559,.008,.166,3.156,.583,shade,ironwork)
 p.box(0,.074,.044,.205,.131,.592,black,ironwork)
 if(l)for(let j=0;j<7;j++){
  const q=p.sub(0,.317-.098*j)
  q.box(0,1.555,0,.239,3.061,.052,j%2?0x3d4146:0x252f37,ironwork)
  if(l===2){
   q.box(-.113*s,1.585,.031,.052,2.954,.033,0x282628,ironwork,13)
   q.box(.05*s,1.574,.028,.109,3,.018,0x474649,ironwork,1)
   for(let y of [.171,1.212,2.697])q.pole(-.137*s,0,y,.081,.013,silver,ironwork,.015,5)
  }
 }
 if(l){
  redLamp(f.sub(s*2.718,-.149,0,2.725),l)
  f.pole(s*2.928,-.679,2.773,.442,.018,iron,ironwork,.016,6)
  f.pole(s*2.928,-.679,2.743,.088,.061,iron,ironwork,.043,8)
  f.ball(s*2.928,2.694,-.679,.06,0xffce65,M.GLOW,.091,.058,8)
 }
}
function signboard(p,l){
 const uv=menuBoard()
 for(let s of [-1,1]){
  const q=p.sub(0,0,s>0?0:pi)
  q.beam([0,.066,.211],[0,1.126,.019],.044,.609,black,ironwork)
  q.b.quad(q.p(-.281,.103,.236),q.p(.281,.103,.236),
   q.p(.281,1.094,.054),q.p(-.281,1.094,.054),white,M.SIGN,[-q.v,.177,q.u],uv)
  for(let k of [-1,1])q.beam([k*.303,.011,.234],[k*.303,1.164,.011],.043,.049,iron,ironwork)
 }
 for(let k of [-1,1])p.pole(k*.297,0,1.123,.039,.029,0x786c55,ironwork,.026,7)
 if(l===2)p.box(.301,.676,.014,.022,.029,.193,silver,ironwork)
}
function threshold(f,l){
 const A=entryX-entryW/2,B=entryX+entryW/2,p=f.sub(0,-terrace)
 swingPair(doorway(f),l,null,entryW,entryH,bronze,0xb5a98d)
 for(let [a,b]of [[-half,A],[B,half]]){
  const x=(a+b)*.5,w=b-a
  p.box(x,.112,.001,w,.239,.111,bronze,M.PLANK)
  glazing(p,x,w-.173,.235,entryH+.08,b===A?4:1,bronze,l,0,0,.077,.452)
 }
 p.box(0,2.852,0,half*2,.616,.169,0x56362a,M.PLANK)
 p.box(0,2.672,.094,half*2,.051,.063,dark,M.PLANK)
 if(!l)return
 for(let i=0;i<4;i++){
  const q=p.sub(-half+(i+.5)*(half+A)*.25,-.081)
  q.box(0,1.353,.003,.824,1.994,.039,0xf1d8aa,M.FABRIC)
  sign(q,0,1.353,.029,.818,1.987,selection(i))
  q.front(0,1.349,-.021,.826,2.003,0x996e43,M.PLANK)
  const v=q.sub(0,-.026,pi)
  sign(v,0,1.649,.002,.644,.924,smallCard(i))
  q.pipe([-.405,2.344,.008],[.405,2.344,.008],.023,bronze,M.PLANK)
 }
 p.box(-.052,2.279,.082,.705,.259,.061,black,ironwork)
 sign(p,-.051,2.271,.119,.68,.237,redNeon(),white,'Sans',595,2,true)
 const right=p.sub(2.794,.095)
 for(let [i,y]of [1.746,1.329,.931].entries()){
  right.box(0,y,.001,.322,.324,.023,0xf4e9ce,M.FABRIC)
  sign(right,.011,y,.017,.266,.167,i<2?recipes():'VISA',0x433a35)
 }
 p.box(.054,2.831,.134,1.443,.167,.136,black,ironwork)
 p.box(.054,2.831,.205,1.27,.086,.019,0x853932,ironwork)
 if(l===2)for(let i=-9;i<=9;i++)p.box(.054+i*.066,2.831,.223,.009,.102,.019,silver,ironwork)
}

function heater(q,l){
 const steel=0x938d84
 q.pole(0,0,.002,.056,.247,iron,ironwork,.244,12)
 q.pole(0,0,.05,.652,.239,steel,ironwork,.211,14)
 q.pole(0,0,.685,.052,.225,silver,ironwork,.224,10)
 q.pole(0,0,.724,1.55,.067,0x4c4741,ironwork,.068,10)
 q.pole(0,0,2.215,.149,.076,steel,ironwork,.119,12)
 q.pole(0,0,2.392,.048,.312,steel,ironwork,.071,15)
 if(l===2){
  q.box(0,.563,.216,.149,.128,.022,black,ironwork)
  q.disk(-.022,.581,.231,.022,.026,0xbc4723,ironwork)
  q.disk(.04,.581,.232,.018,.023,silver,ironwork)
  for(let i=0;i<8;i++){
   let a=i*TAU/8
   q.pipe([.195*cos(a),.729,.195*sin(a)],[.09*cos(a),2.322,.091*sin(a)],.007,steel,ironwork,.007,4)
  }
  for(let j=0;j<19;j++){
   const y=.778+.083*j,r=.195-.0058*j
   q.pole(0,0,y,.008,r,silver,ironwork,r,10,false)
  }
 }
}
function screen(f,l){
 // Edge-lit etched screen between two pots by the outer tables.
 const v=partition(f),black=0x252022
 v.box(0,.082,0,.876,.174,.327,black,ironwork)
 v.box(0,1.943,0,.848,.135,.155,bronze,M.PLANK)
 glass(v,0,.769,.139,1.887,.002,.209)
 for(let s of [-1,1]){
  const x=.401*s
  v.box(x,.992,0,.051,1.792,.119,black,ironwork)
  v.box(x,1.021,.062,.024,1.718,.005,0xd55fac,M.GLOW)
  if(l===2)for(let j=0;j<21;j++)v.disk(x,.224+j*.079,.068,.012,.012,white,M.GLOW,6)
 }
 if(l===2){
  const r=rng(42312)
  for(let i=0;i<4;i++){
   let x=r.b(-.275,.254),z=.011+.003*i,t=r.b(-.118,.11)
   for(let j=0;j<7;j++){
    let y=.217+.231*j,X=x+t*.179
    v.pipe([x,y,z],[X,y+.219,z],.006,0xcad1cc,M.CHROME,.009,5)
    if(i===3||j%2){
     let a=(x<0?1:-1)*r.b(.092,.151)
     for(let k=1;k<=3;k++){
      let u=x+a*k*.321,h=y+.073*k
      v.b.tri(v.p(x,y+.029,z),v.p(u,h,z),v.p(u,h-.023,z),0xa3a290,M.CHROME)
     }
    }
    x=X
   }
  }
 }
}
function plant(p,l,k){
 const pine=k?0x6c3f23:0x345a27
 p.pole(0,0,.013,.396,.163,pine,M.GLAZE,.209,12)
 p.pole(0,0,.373,.072,.212,tint(pine,1.204),M.GLAZE,.226,13)
 p.pole(0,0,.445,.023,.209,0x423028,M.SOIL,.191,11)
 const r=rng(k*2+423)
 for(let j=0;j<(l===2?5:2);j++){
  let a=TAU*j/5
  strapLeaves(p,.044*cos(a),.446,.049*sin(a),r.b(.194,.273),r.b(.361,.623),r.pick([0x2c5024,0x45692e,0x386029]),r)
 }
}
function covered(f,l){
 const stone=0x81756c,pink=0xd5b3a4
 f.box(0,3.15,-terrace*.5,half*2,.159,terrace+.131,pink,plaster)
 f.flat(0,-.004,-terrace*.5,half*2,terrace,0x4c423c,clay)
 for(let s of [-1,1]){
  let q=f.sub(s*half,-terrace/2,s*pi/2)
  q.front(0,1.573,0,terrace,3.179,pink,plaster)
  q.box(0,.084,.022,terrace-.012,.175,.062,bronze,M.PLANK,21)
  gate(f,l,s)
 }
 if(!l)return
 let r=rng(19933)
 for(let i=0;i<16;i++)for(let j=0;j<8;j++){
  let p=f.sub((i-7.5)*.447,-(j+.5)*terrace/8)
  p.flat(0,.0005,0,.443,terrace/8-.005,tint(stone,r.b(.901,1.111)),M.TERRAZZO,[r(),r(),1.31,1.475])
 }
 for(let i=0;i<3;i++)for(let x of [-2.236,-.044,2.264]){
  const z=-.722-1.546*i
  f.pole(x,z,3.047,.038,.074,white,ironwork,.075,9)
  f.pole(x,z,3.039,.009,.058,0xffe6bb,M.GLOW,.059,10)
 }
 for(let j=0;j<3;j++){
  const q=f.sub(-half,-1.507-.858*j,-pi/2)
  q.box(0,1.914,.037,.731,.991,.076,0x4a3023,M.PLANK)
  q.box(0,1.914,.073,.691,.944,.017,0xffead3,M.GLOW)
  sign(q,0,1.915,.091,.638,.888,smallCard(j))
 }
 const det=f.sub(half,-2.302,pi/2)
 det.box(.019,1.618,.056,1.249,.79,.122,bronze,M.PLANK)
 sign(det,.016,1.621,.124,1.185,.743,recipes())
 const q=det.sub(.194,.221,-.16,2.453)
 q.box(0,0,0,1.406,.819,.121,black,ironwork)
 sign(q,0,.014,.063,1.339,.746,cooking(),white,'Sans',680,2,true)
 q.disk(.597,-.381,.067,.009,.009,coral,M.GLOW)
 for(let [x,d]of heaters)heater(f.sub(x,-d),l)
 for(let [i,[x,d]]of pots.entries())plant(f.sub(x,-d),l,i)
 screen(f,l)
 signboard(signstand(f),l)
}
export function tasteFront(b,l){
 const f=at423(b)
 surround(f,l)
 awning(f,l)
 threshold(f,l)
 covered(f,l)
}
