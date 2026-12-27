// Three individual tenancies in a single 50-foot building, between the
// lower bank wing and the blue tile cornice. The parklets have their own file.
import {Frame} from './mesh.js'
import {M,pi,TAU,sin,cos,rng,tint} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {iron,paper,reveal,bronze,silver} from './millwork.js'
import {counter,tracklights,glazing,entry,room,tablet} from './display.js'
import {bush} from './garden.js'
import {chair} from './props.js'

const start=115.88,second=120.847,third=126.968,end=131.12,Z=-11.43
const A=second-start,B=third-second,C=end-third,D=.16
const ivory=0xeee5d5,ash=0xf0e9dc,oat=0xd9ceb6,green=0x496d32,charcoal=0x2f2f32,ink=0x20232b
const granite=0x8d8678,oak=0xab6d3d,brick=0xc3865d,walnut=0x644132,honey=0xd6af64
const tungsten=0xffdfa6,bone=0xbda58c,navy=0x293a4d,clay=0xaf5947,marble=0xf6f2e4
export const oren=(b,y=0)=>new Frame(b,start,Z,0,y)

const branch=()=>pic('olive261',331,154,(c,w,h)=>{
 c.fillStyle='#1c2120';c.beginPath();c.ellipse(172,87,155,64,0,0,TAU);c.fill()
 c.fillStyle='#f9f6ee';c.beginPath();c.ellipse(172,84,154,64,0,0,TAU);c.fill()
 c.strokeStyle='#34783e';c.lineWidth=3.5
 c.beginPath();c.moveTo(136,146);c.quadraticCurveTo(67,127,34,6);c.stroke()
 for(let [x,y,a,s]of [[40,36,.43,.64],[44,42,-1.92,.91],[93,119,-2.37,.99],[107,126,-1.12,1.13],[73,88,-1.66,.61],[55,79,-2.87,1.06],[77,95,-3.21,.83]]){
  c.save();c.translate(x,y);c.rotate(a);c.scale(s,s)
  c.fillStyle='#4d9339';c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(22,-20,46,-3);c.quadraticCurveTo(26,9,0,0);c.fill()
  c.fillStyle='#8dbb44';c.beginPath();c.moveTo(1,0);c.lineTo(45,-3);c.quadraticCurveTo(20,15,1,0);c.fill()
  c.restore()
 }
 for(let [x,y] of [[55,61],[43,84],[71,115],[90,76]]){
  c.fillStyle='#2b8037';c.beginPath();c.ellipse(x,y,10,13,-.45,0,TAU);c.fill()
  c.fillStyle='#96bd5f';c.beginPath();c.ellipse(x+2,y-6,3,5,-.45,0,TAU);c.fill()
 }
 textFit(c,"OREN’S",182,55,133,28,'Narrow',800,'#202020',-3,true)
 textFit(c,'HUMMUS',191,91,178,35,'Narrow',800,'#201d1b',-4,true)
 textFit(c,'SHOP',193,123,111,12,'Sans',615,'#3c342d',24)
})
const boards=(n=0)=>pic('menu261-'+n,340,208,(g,w,h)=>{
 g.save();g.scale(w/360,h/220)
 const rows=[
  ['HUMMUS','SPECIALS','MEZZE',['CLASSIC','EGGPLANT','BEEF','CHICKEN','MUSHROOM','FAVA BEAN'],['BABA GANOUJ','FALAFEL','PICKLES','TAHINI','LABNE','WARM PITA'],['SALAD','HOUSE','LEMONADE','+','COFFEE']],
  ['PITA','LUNCH','SALADS',['FALAFEL','BEEF','CHICKEN','SABICH','LAMB','KEBAB'],['CHOPPED','GREEK','QUINOA','BEETS','CABBAGE','CARROTS'],['HUMMUS','WARM','PITA','+','PICKLES']],
  ['DRINKS','COFFEE','SWEETS',['LEMONADE','MINT TEA','GINGER','PEACH','ICED TEA','JUICE'],['MALABI','RUGELACH','BAKLAVA','CHOCOLATE','HALVA','SILAN'],['TURKISH','ESPRESSO','LATTE','+','MOCHA']]
 ][n]
 g.fillStyle='#292c2b';g.fillRect(0,0,360,220)
 g.fillStyle=['#9a995a','#b07344','#658f88'][n];g.fillRect(136,0,91,37)
 textFit(g,rows[0],65,20,114,22,'Narrow',622,'#ddd5ae',8)
 textFit(g,rows[1],182,18,81,18,'Narrow',520,'#fff6e1',4)
 textFit(g,rows[2],292,19,103,22,'Narrow',610,'#e8dfd3',13)
 for(let [i,label] of rows[3].entries()){
  textFit(g,label,61,51+i*29,107,12,'Sans',600,'#f7e8d6',6)
  textFit(g,rows[4][i],293,51+i*29,102,12,'Sans',600,'#f7e8d6',6)
  for(let x of [21,246]){
   g.fillStyle='#9a9a8a';g.fillRect(x,61+i*29,76,1.5);g.fillRect(x,66+i*29,58,.9)
  }
 }
 for(let [i,str]of rows[5].entries())textFit(g,str,182,69+i*28,79,15,'Narrow',406,'#e8e3a3',4)
 for(let x of [131,232]){g.fillStyle='#8a8578';g.fillRect(x,1,2,219)}
 g.restore()
})
function lamp(q,y,l){
 q.pole(0,0,y,.861,.012,iron,M.METAL)
 q.pole(0,0,y,.135,.204,ink,M.METAL,.056,16)
 q.pole(0,0,y-.011,.016,.191,tungsten,M.GLOW,.195,16)
}
function crystal(q,l){
 // Long pendant drops, with a ring of small flame-shaped candle bulbs.
 q.pole(0,0,-.352,1.332,.018,bronze,M.CHROME)
 q.ball(0,-.174,0,.135,ivory,M.CHROME,.231,.135,9)
 for(let j=0;j<10;j++){
  const f=q.sub(0,0,TAU*j/10)
  f.pipe([0,-.249,0],[.224,-.324,0],.018,silver,M.CHROME)
  f.pipe([.224,-.324,0],[.36,-.169,0],.021,silver,M.CHROME)
  f.pipe([.362,-.151,0],[.383,.005,0],.016,honey,M.CHROME)
  f.pole(.383,0,-.026,.041,.041,ivory,M.CHROME,.061,7)
  f.pole(.383,0,0,.106,.021,paper,M.STONE,.021,6)
  f.ball(.383,.119,0,.025,tungsten,M.GLOW,.052,.024,6)
  if(l<2)continue
  for(let i=0;i<6;i++){
   let t=i/6,u=.36*(1-t),v=-.067+.589*t*t
   f.ball(u,v,0,.027,silver,M.CHROME,.042,.024,5)
   if(i<3){
    let h=-.319-(3-i)*.026
    f.pole(.111+i*.081,0,h-.079,.12,.006,0xe7d9c3,M.CHROME,.035,6)
   }
  }
 }
 q.pole(0,0,-.58,.271,.011,silver,M.CHROME,.092,8)
}
export function lunch261(b,table,guest){
 for(let j=0;j<3;j++){
  let v=oren(b,D).sub(3.97,-1.767-j*1.79)
  table?.(v,j)
  for(let s of [-1,1])guest(v.sub(0,s*.565,s===1?pi:0),j,s)
 }
 for(let j=0;j<4;j++)for(let s of [-1,1]){
  let p=oren(b,D).sub(1.212+s*.724,-2.418-j*.753,s*pi/2)
  guest(p,j+3,s)
 }
}
function plate(f,j,l){
 f.box(0,.729,0,.782,.077,.742,ivory,M.LIMESTONE)
 f.pole(0,0,.009,.693,.047,iron,M.METAL)
 f.pole(0,0,.002,.042,.225,bronze,M.METAL,.151)
 if(l!==2)return
 f.pole(0,0,.77,.048,.104,ash,M.STONE,.139,12)
 f.pole(0,0,.816,.009,.124,0xf1d388,M.FABRIC,.12,12)
 f.pole(0,0,.824,.006,.069,0xde9a36,M.METAL,.065,10)
 for(let i=0;i<6;i++)f.ball(.05*cos(i),.836,.05*sin(i),.016,i%2?green:0xe5b15f,M.FABRIC,.012,.019,5)
 for(let s of [-1,1]){
  f.pole(.241*s,.235*s,.767,.119,.037,0x8eafab,M.CHROME,.042,7)
  f.pole(.043,.219*s,.77,.041,.079,walnut,M.PLANK,.108,8)
  for(let i=0;i<3;i++)f.ball(i*.04+.006,.828,.215*s,.032,0xe4b174,M.FABRIC,.036,.071,6)
 }
}
function hummus(q,l){
 const m=A*.5
 q.box(m,5.106,-.131,A,4.858,.247,ivory,M.STUCCO)
 q.box(m,7.532,-.088,A,.112,.244,oat,M.STUCCO)
 q.box(.341,1.447,-.136,.685,2.891,.303,ivory,M.STUCCO)
 q.box(A-.106,1.527,-.118,.237,3.05,.239,oat,M.STUCCO)
 q.box(.341,.794,-.083,.684,1.589,.171,tint(oat,.789),M.STONE)
 q.box(3.211,.481,-.27,3.075,.846,.544,0x866446,M.BRICK)
 q.box(3.211,.94,-.077,3.078,.102,.275,walnut,M.PLANK)
 if(l)for(let i=0;i<3;i++)q.box(3.22,.294+i*.215,.005,3.081,.014,.057,0x795339,M.PLANK)
 const r=reveal(q,2.715,4.099,D,2.841,.378,iron)
 entry(r,-1.503,0,1.056,2.841,charcoal,l,'261',false,2.392)
 glazing(r,.526,3.032,.955,2.825,3,iron,l,0,2.633,.06,.435)
 sign(q,m+.102,5.402,.031,2.945,1.32,branch(),paper)
 q.disk(m+.187,5.381,.014,1.422,.576,charcoal,M.METAL,39)
 q.box(.324,1.783,.047,.567,.721,.113,charcoal,M.METAL)
 q.front(.323,1.785,.11,.472,.642,marble,M.STONE)
 if(l)sign(q,.321,1.781,.116,.425,.354,boards())
 q.box(.332,2.527,.032,.333,.381,.063,0xb51923,M.METAL)
 sign(q,.336,2.532,.075,.33,.363,'illy',paper,'Script',400)
 // Nearly full-width black fabric drop awning, sloped on three steel stays.
 const low=2.794,high=4.589,left=.685,right=A-.017
 const P=(x,y,z)=>q.p(x,y,z)
 q.b.quad(P(left,low,1.178),P(right,low,1.178),P(right,high,0),P(left,high,0),charcoal,M.FABRIC)
 q.b.quad(P(right,low-.007,1.178),P(left,low-.007,1.178),P(left,high-.007,0),P(right,high-.007,0),ink,M.FABRIC)
 q.box((left+right)/2,low-.046,1.179,right-left,.187,.039,ink,M.FABRIC)
 for(let x of [left,(left+right)*.5,right]){
  q.pipe([x,high,.007],[x,low,1.18],.023,ink,M.METAL)
  q.pipe([x,low,.007],[x,low,1.18],.019,iron,M.METAL)
 }
 room(q.sub(m,0),A-.208,3.988,15.742,0xd4c7b3,bone,0x544f43,D,.303)
 const bar=q.sub(1.57,-6.013)
 counter(bar,2.91,1.195,.845,oak,marble)
 const wood=q.sub(m,-5.817,pi/2)
 wood.box(0,.13,0,10.854,.073,A-.253,0xbba282,M.MAPLE)
 const dinner=q.sub(1.212,-3.555,pi/2,D)
 dinner.box(0,.719,0,3.141,.073,1.022,0xc98a4b,M.MAPLE)
 dinner.box(0,.666,0,3.149,.062,1.023,iron,M.METAL)
 for(let s of [-1,1])for(let d of [-1,1])dinner.box(s*1.354,.351,d*.39,.065,.703,.072,iron,M.METAL)
 for(let j=0;j<4;j++){
  let x=1.133-j*.753
  for(let s of [-1,1]){
   dinner.box(x,.77,.336*s,.129,.024,.192,paper,M.FABRIC)
   dinner.box(x-.019,.789,.338*s,.018,.011,.177,silver,M.CHROME)
   dinner.pole(x+.173,.214*s,.762,.118,.037,silver,M.CHROME,.041,9)
  }
  for(let d of [-1,1]){
   dinner.pole(x,.054*d,.754,.081,.046,d>0?green:clay,M.CHROME,.041,8)
   dinner.pole(x,.054*d,.83,.017,.046,silver,M.METAL,.044,9)
  }
 }
 // Oval sign hung across the sidewalk on a short wrought-iron bracket.
 let blade=q.sub(.53,.739,pi/2)
 blade.pipe([-.719,3.3,0],[.749,3.3,0],.026,iron,M.METAL)
 for(let d of [-1,1]){
  blade.pole(d*.311,0,2.957,.344,.009,bronze,M.METAL)
  let v=blade.sub(0,.029*d,d<0?pi:0)
  v.disk(0,2.783,.003,.531,.236,ash,M.METAL,30)
  v.front(0,2.823,.018,1.108,.521,marble,M.SIGN,branch())
 }
 blade.box(0,2.787,0,.936,.259,.047,bronze,M.METAL)
 if(l)for(let s of [left,right]){
  q.b.tri(q.p(s,low,.018),q.p(s,high,.018),q.p(s,low,1.178),charcoal,M.FABRIC)
  const inside=s+(s===left?.005:-.005)
  q.b.tri(q.p(inside,low,.018),q.p(inside,low,1.178),q.p(inside,high,.018),charcoal,M.FABRIC)
  q.pipe([s,low,.017],[s,low,1.178],.01,tungsten,M.GLOW)
 }
 q.box(4.463,1.196,-6.831,.798,2.074,1.596,ink,M.METAL)
 q.box(4.004,2.217,-6.831,.118,.212,1.555,marble,M.GLOW)
 let cold=q.sub(4.005,-6.831,pi/2)
 for(let j=0;j<5;j++){
  let y=.48+j*.333
  cold.box(0,y,.024,1.493,.028,.219,ash,M.METAL)
  if(l===2)for(let i=0;i<12;i++){
   let x=.113*(i-5.5)
   cold.pole(x,.057,y+.014,.197,.039,[green,honey,ivory,clay,walnut][j],M.CHROME,.041,7)
   cold.pole(x,.057,y+.211,.034,.013,paper,M.METAL)
   cold.front(x,y+.117,.101,.071,.074,ash,M.FABRIC)
  }
 }
 q.box(m,2.03,-11.016,A-.19,3.932,.159,brick,M.BRICK)
 sign(q,m,2.932,-10.91,2.214,1.016,branch(),paper,'Sans',600,0,true)
 if(!l)return
 for(let j=0;j<3;j++){
  const v=q.sub(.125,-1.739-1.864*j,-pi/2)
  v.box(0,2.465,.035,1.723,1.426,.09,oak,M.MAPLE)
  v.front(0,2.465,.089,1.634,1.353,paper,M.SIGN,boards(j%3))
  for(let s of [-1,1]){
   v.pipe([.527*s,3.184,0],[.527*s,3.144,.29],.019,iron,M.METAL)
   v.pole(.527*s,.29,3.104,.053,.059,iron,M.METAL,.046,8)
   v.pole(.527*s,.29,3.086,.027,.049,tungsten,M.GLOW)
  }
 }
 crystal(q.sub(2.384,-2.501,0,2.969),l)
 for(let j=0;j<4;j++)lamp(q.sub(3.905,-2.384-j*2.124),3.001,l)
 tablet(bar,.92,.067,1.222,l)
 bar.box(-.957,1.59,.026,.711,.777,.573,charcoal,M.METAL)
 for(let i=0;i<4;i++)bar.pole(i*.122-1.167,.098,1.975,.262,.05,0xab6942,M.METAL,.054,8)
 for(let i=0;i<8;i++)bar.pole(.308,.108,1.219+.044*i,.041,.099,marble,M.STONE,.111,9)
 q.box(1.181,3.354,-7.186,1.556,1.346,.793,silver,M.METAL)
 q.box(1.181,2.788,-7.186,2.048,.651,1.619,silver,M.CHROME)
 for(let i=0;i<3;i++){
  let y=1.209+.201*i
  bar.box(-.163,y,.082,.689,.031,.484,silver,M.METAL)
  for(let a of [-1,1])bar.box(-.163+.328*a,y+.106,.29,.015,.21,.017,silver,M.METAL)
  for(let j=0;j<3;j++)bar.ball(-.354+j*.179,y+.058,.09,.081,honey,M.FABRIC,.047,.103,8)
 }
 bar.box(-.163,1.831,.084,.705,.029,.502,tungsten,M.GLOW)
 for(let k=0;k<2;k++){
  let y=k===0?3.60:3.29,x=3.993,z=-5.974-k*2.21
  q.pole(x,z,y-.714,.996,.01,silver,M.CHROME)
  q.box(x,y-.78,z,.762,.394,.038,0x282826,M.PLANK)
  sign(q,x,y-.734,z+.027,.519,.106,k%2?'PICK UP':'TO GO',ash,'Narrow',520,4)
  sign(q,x,y-.861,z+.027,.665,.103,k%2?'HERE':'ORDER HERE',ivory,'Narrow',520,4)
 }
 for(let j=0;j<2;j++){
  let v=q.sub(A-.126,-1.936-j*2.593,pi/2)
  v.box(0,1.739,0,1.823,1.301,.099,walnut,M.PLANK)
  v.front(0,1.74,.061,1.726,1.206,paper,M.SIGN,j===1?boards(2):branch())
 }
 for(let x of [left,right])for(let i=0;i<15;i++)q.ball(x,low-.025,.06+i*.079,.016,tungsten,M.GLOW)

 lunch261(q.b,(v,j)=>plate(v,j,l),v=>chair(v,l,walnut))
}


const tulip=()=>pic('263 in progress',316,218,(c,w,h)=>{
 c.fillStyle='#173247';c.fillRect(0,0,w,h)
 // Eight-fold border and a tulip with its curling leaves. The graphics
 // on the temporary paper are our own design for the model.
 for(let i=0;i<16;i++)for(let y of [12,h-12]){
  const x=(i+.5)*w/16
  for(let a of [0,pi*.25]){
   c.save();c.translate(x,y);c.rotate(a);c.fillStyle=i%2?'#d1a363':'#398586';c.fillRect(-6,-6,12,12);c.restore()
  }
  c.fillStyle='#254056';c.beginPath();c.arc(x,y,4,0,TAU);c.fill()
 }
 const x=w*.5
 for(let d of [-1,1]){
  c.save();c.translate(x,72);c.scale(d,1)
  c.fillStyle='#d87d52';c.beginPath();c.moveTo(-1,0);c.lineTo(-1,-39);c.lineTo(9,-25);c.lineTo(22,-36);c.bezierCurveTo(18,-8,20,1,-1,0);c.fill()
  c.fillStyle='#549d97';c.beginPath();c.moveTo(0,12);c.quadraticCurveTo(10,-3,38,-8);c.quadraticCurveTo(18,10,0,12);c.fill();c.restore()
 }
 textFit(c,'TASTE OF ANATOLIA',x,111,272,25,'Fraunces',470,'#ffeaca',4)
 textFit(c,'TURKISH COFFEE   &   SWEETS',x,143,217,12,'Sans',545,'#f9c07f',13)
 textFit(c,'COMING SOON',x,179,200,16,'Sans',730,'#f8f0db',22)
})
function fitout(q,l){
 const w=B/2
 q.box(w,5.186,-.203,B,4.621,.351,0xe6d8bb,M.STUCCO)
 q.box(w,7.509,-.181,B+.08,.186,.494,ash,M.STUCCO)
 q.box(w,7.449,-.037,B+.077,.067,.323,granite,M.METAL)
 q.box(2.388,.517,-.369,3.411,.964,.345,tint(oat,.862),M.STUCCO)
 if(l)for(let j=0;j<44;j++){
  const x=(j+.5)*B/44
  q.box(x,5.259,-.006,.054,4.106,.047,tint(oat,j%2?.903:.958),M.PLANK)
 }
 // The former pizza storefront had a deep frame around its offset door,
 // a high sill at the service counter, and a shallow horizontal canopy.
 for(let s of [-1,1])q.box(w+s*(w-.345),1.463,-.284,.69,2.951,.568,0xb68468,M.STUCCO)
 const g=reveal(q,2.378,3.437,.976,2.972,.32,ash)
 glazing(g,0,3.42,.972,2.921,3,bronze,l,0,2.468,.056,.462)
 q.box(2.381,1.021,-.142,3.498,.092,.388,granite,M.STONE)
 const door=reveal(q,4.779,1.382,.16,2.972,.813,oak,M.PLANK)
 entry(door,0,0,1.36,2.968,bronze,l,'263',false,2.378)
 q.box(w,3.022,.277,B+.184,.139,1.342,0x985345,M.METAL)
 q.box(w,2.929,.928,B+.172,.104,.062,0x733c37,M.METAL)
 q.box(w,1.682,-1.523,B,3.449,.112,0x735e4b,M.PLANK)
 for(let i=0;i<6;i++){
  let x=.929+i*.575
  q.box(x,1.776,-.397-.026*(i%2),.581,1.59, .012,tint(0xc4a789,.83+(i%3)*.053),M.FABRIC)
  if(l)for(let s of [-1,1])q.box(x+.217*s,2.492,-.382,.119,.052,.031,oat,M.FABRIC)
 }
 g.front(0,1.758,.059,2.164,1.48,marble,M.SIGN,tulip())
 door.front(0,1.343,-.08,1.289,2.221,0xa58969,M.PLANK)
 door.front(0,1.742,.069,.421,.55,ash,M.FABRIC)
 if(l){
  for(let j=0;j<17;j++)door.front(-.033,1.969-.029*j,.076,.242+.082*sin(j*4),.009,ink)
  for(let s of [-1,1]){
   let v=q.sub(w+2.06*s,.152)
   v.box(0,3.745,-.105,.203,.192,.128,bone,M.METAL)
   v.pipe([0,3.741,-.112],[0,3.695,.254],.024,iron,M.METAL)
   v.pole(0,.254,3.602,.13,.162,bronze,M.METAL,.09,13)
  }
 }
}
const mark=()=>pic('sempre267',372,79,(g,w,h)=>{
 textFit(g,'ora sempre',w*.5,35,353,64,'Sans',416,'#fff',1)
})
function gallery(q,l){
 const p=q.sub(C*.5,0)
 p.box(0,5.284,-.164,C,4.515,.322,ash,M.STUCCO)
 p.box(0,7.558,-.127,C,.181,.397,ivory,M.STONE)
 p.box(0,3.131,-.006,C,.207,.22,ash,M.STUCCO)
 for(let d of [-1,1])p.box((C*.5-.185)*d,1.525,-.459,.373,3.058,.91,ash,M.STUCCO)
 const g=reveal(p,0,C-.749,.162,3.041,.881,ash)
 for(let k=3;k>=0;k--)sign(p,.003*k,4.779-.007*k,.109-.03*k,3.159,.579,mark(),k?0x635445:ink)
 entry(g,.667,0,1.207,3.018,bronze,l,'267',false,2.536)
 glazing(g,-.823,1.755,.232,3.045,1,bronze,l,0,2.536)
 glazing(g,1.486,.427,.232,3.045,1,bronze,l,0,2.536)
 room(p,C-.419,3.092,11.88,ash,0xd7cbc3,paper,D,.404)
 for(let k=0;k<3;k++){
  let x=-1.341+.477*k
  let h=1.027+.247*cos(k*4.363)
  p.pole(x,-1.511,.146,h,.181,marble,M.LIMESTONE,.182,14)
  p.pole(x,-1.511,h+.153,.033,.186,honey,M.METAL,.183,14)
  if(l)for(let i=0;i<3;i++){
   let t=x+.096*(i-1)
   p.pole(t,-1.492,h+.172,.151,.035,[0xbc9381,marble,walnut][i],M.CHROME,.039,10)
   p.pole(t,-1.492,h+.315,.039,.041,honey,M.METAL,.041,10)
  }
 }
 if(!l)return
 tracklights(p,0,-1.273,3.014,C-.943,5,l,bronze)
 for(let d of [-1,1]){
  const v=p.sub(d*(C*.5-.221),-4.815,d*pi/2)
  v.box(0,1.709,.051,4.153,2.189,.081,0xc4ac92,M.MAPLE)
  for(let i=0;i<5;i++){
   const y=.673+.439*i
   v.box(0,y,.225,3.752,.039,.339,marble,M.STONE)
   v.box(0,y-.036,.275,3.77,.024,.052,0xffecc8,M.GLOW)
   if(l===2)for(let k=0;k<14;k++){
    let x=(k-6.5)*.257,h=.124+.068*sin(23*i+2*k)
    v.pole(x,.237,y+.023,h,.061,[0x916b6e,0xffece7,0x7f8c94,marble][(i+Math.floor(k/4))%4],M.CHROME,.061,8)
    v.pole(x,.237,y+h+.019,.037,.062,honey,M.METAL,.062,8)
   }
  }
 }
 counter(p.sub(0,-7.062),2.148,1.053,.749,marble,0xd6c7a7,M.LIMESTONE)
 sign(p,0,1.984,-12.209,3.004,.533,mark(),navy)
 let R=rng(267)
 for(let s of [-1,1]){
  const x=s*(C*.5-.313)
  p.pole(x,-.279,.147,.499,.189,marble,M.LIMESTONE,.24,9)
  bush(p,x,.601,-.279,.262,1.137,0x335333,R,l)
  for(let j=0;j<7;j++)bush(p,x,1.562+.201*j,-.21,.157,.254,0x487045,R,l,0xfce5db)
 }
 for(let j=0;j<17;j++)bush(p,-1.686+j*.212,2.896,-.22,.159,.33,0x356438,R,l,j%3?0:paper)
}
export function shops261(b,r,l){
 const q=oren(b),depth=30.464,W=end-start,R=123.13-start
 // A shallow, shared ridge appears behind the three flat parapets.
 const peak=7.215,pitch=5.902
 for(let d of [-1,1]){
  let x=d<0?0:W
  let a=q.p(x,pitch,-.173),c=q.p(x,pitch,-depth)
  let t=q.p(R,peak,-.173),u=q.p(R,peak,-depth)
  if(d>0)b.quad(t,a,c,u,granite,M.ROOF)
  else b.quad(a,t,u,c,granite,M.ROOF)
  q.box(x-d*.031,3.317,-depth*.5,.132,6.634,depth,ivory,M.STUCCO)
  q.box(x-d*.036,6.671,-depth*.5,.183,.111,depth+.017,granite,M.STONE)
 }
 q.pipe([R,peak,-.095],[R,peak,-depth],.066,granite,M.METAL)
 let back=q.sub(W,-depth,pi)
 back.box(W/2,3.514,-.099,W,7.026,.214,ivory,M.STUCCO)
 back.box(W/2,7.156,-.067,W,.288,.197,tint(ivory,.884),M.STONE)
 for(let [i,x] of [2.29,6.472,11.991].entries()){
  back.box(x,1.294,.042,1.377,2.351,.144,bronze,M.METAL)
  back.box(x,1.3,.109,1.235,2.276,.087,[0x695e53,charcoal,navy][i],M.METAL)
  if(l){
   sign(back,x,2.004,.161,.428,.195,[267,263,261][i]+'',paper)
   back.box(x,2.689,.186,1.836,.093,.604,silver,M.METAL)
   back.pole(x,.154,2.622,.061,.131,tungsten,M.GLOW)
   back.pole(x+1.031,.136,.159,6.86,.053,silver,M.METAL)
   back.box(x-.451,1.135,.199,.157,.038,.055,silver,M.CHROME)
  }
 }
 // Equipment stands follow the four highest pads over the service run.
 for(let [x,d] of [[5.96,2.283],[9.166,4.284],[7.879,9.159],[7.709,20.699],[6.811,22.724]]){
  q.box(x,7.292,-d,1.133,1.56,1.056,0x969283,M.METAL)
  q.box(x,8.063,-d,1.239,.092,1.117,tint(oat,.828),M.METAL)
  q.pole(x,-d,8.111,.066,.387,iron,M.METAL,.417,10)
 }
 hummus(q,l)
 fitout(q.sub(A,0),l)
 gallery(q.sub(A+B,0),l)
}
