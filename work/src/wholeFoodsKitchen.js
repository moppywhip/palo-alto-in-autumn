// Fresh departments inside the Homer entrance. The store page names the
// sandwich and cocina counters, Genji Sushi, coffee and custom cake service.
// Bread, seasonal pies and the coffee bar follow the early local walk-through.
import {M,pi,TAU,min,max,sin,cos,rng,tint,blend,round} from './palette.js'
import {pic,sign} from './atlas.js'
import {board,price,suspended,brand,letters,roundel,shelfCard,forest,ink,paper,silver,steel,grain,leaf,wood} from './wholeFoodsPrint.js'
import {cabinet,vitrine,scaleHead,backdrop} from './wholeFoodsCounters.js'
import {pack} from './wholeFoodsAisles.js'
import {stems} from './wholeFoodsHarvest.js'
const toast=0xc68849,baguette=0xc28c4a,cream=0xffeac1,wheat=0xddac5f,cocoa=0x62361f,
      pastry=0xf0c889,maroon=0x903d2a,parsley=0x448033,black=0x272623,creamTile=0xe5ddcb
function brioche(f,x,y,z,k,l,R){
 const c=tint(k%2?toast:baguette,R.b(.887,1.12))
 if(k===2){
  f.pole(x,z,y,.06,.05,0xc2975f,M.MATTE,.068,7)
  f.ball(x,y+.058,z,.068,c,M.MATTE,.046,.068,6)
  if(l===2)for(let i=-1;i<=1;i++)f.ball(x+.034*i,y+.094,z+R.b(-.012,.014),.009,0x663441,M.VINYL,.007,.007,4)
 }else{
  const f2=f.sub(x,z,R.b(-.438,.382))
  f2.ball(0,y+.035,0,.089,c,M.MATTE,.044,.049,7)
  if(l===2)for(let j=-1;j<=1;j++){
   f2.pipe([-.018+j*.035,y+.072,.021],[.014+j*.035,y+.074,-.019],.006,wheat,M.MATTE,.007,4,false)
  }
 }
}
export function cup(q,x,y,z,c,l,k=0){
 q.pole(x,z,y,.136,.037,c,M.MATTE,.046,9)
 q.pole(x,z,y+.129,.018,.048,k?paper:ink,M.MATTE,.044,9)
 if(l){
  q.pole(x,z,y+.038,.052,.042,0xd5af75,M.MATTE,.045,9,false)
  sign(q,x,y+.062,z+.045,.052,.052,brand())
 }
}
function brewed(q,l){
 const x=-.137,h=.993
 // Two group heads, a steam wand, draining grate and a line of cups for service.
 q.box(x,h+.035,0,1.042,.066,.507,0x303330,M.METAL)
 q.box(x,h+.169,.146,1.013,.247,.221,chrome,M.CHROME)
 q.box(x,h+.413,.012,1.08,.236,.547,0x404a45,M.METAL)
 q.box(x,h+.41,.272,1.016,.211,.042,0x303b36,M.METAL)
 q.box(x,h+.537,0,1.112,.041,.521,chrome,M.METAL)
 if(!l)return
 sign(q,x,h+.417,.299,.495,.112,'ESPRESSO',0xffedce,'Georgia',650,3)
 for(let s of [-1,1]){
  q.box(x+.522*s,h+.259,-.013,.082,.457,.48,steel,M.CHROME)
  q.pole(x+s*.197,-.137,h+.193,.141,.061,chrome,M.CHROME,.072,8)
  q.pipe([x+s*.213,h+.208,-.186],[x+s*.29,h+.191,-.359],.017,black,M.MATTE,.021,6)
  q.pipe([x+s*.409,h+.317,-.184],[x+s*.563,h+.158,-.24],.016,chrome,M.CHROME,.014,6)
  for(let i=0;i<4;i++){
   const u=x+s*(.073+i*.113)
   q.pole(u,.103,h+.563,.079,.043,creamTile,M.VINYL,.039,8)
   q.pole(u,.104,h+.643,.066,.041,creamTile,M.VINYL,.033,8)
  }
 }
 for(let i=0;i<9;i++)q.box(x,h+.079,-.03-i*.026,.837,.012,.009,silver,M.METAL)
 for(let j=0;j<2;j++){
  const u=x-.755-j*.311
  q.pole(u,0,h,.347,.114,0x373a35,M.METAL,.092,9)
  q.pole(u,0,h+.337,.23,.061,0x503623,M.MATTE,.141,10)
  q.pole(u,0,h+.368,.231,.081,0x6bff16,78,.144,10,false)
  q.pole(u,0,h+.592,.021,.151,black,M.MATTE,.149,10)
  q.box(u,h+.247,-.117,.152,.187,.154,chrome,M.METAL)
 }
 for(let i=0;i<5;i++){
  const X=x+.641+i*.132
  q.pole(X,.201,h,.374+.073*(i%2),.046,paper,M.MATTE,.058,8)
  if(l===2)for(let j=0;j<12;j++)q.pole(X,.201,h+.121+j*.018,.003,.058,0xd1cfc2,M.MATTE,.057,8,false)
 }
 for(let j=0;j<3;j++)cup(q,.804+j*.139,h,.443,paper,l)
}
const chrome=0xbfc3bd

function tart(q,x,y,z,r,l,R,berry=false){
 q.pole(x,z,y,.009,r+.012,silver,M.METAL,r+.012,l===2?14:8)
 q.pole(x,z,y+.008,.037,r*.83,toast,M.MATTE,r,l===2?14:8)
 q.pole(x,z,y+.038,.009,r*.869,berry?0x823634:0xb95122,M.VINYL,r*.849,l===2?14:8)
 if(l===2){
  const n=r>.1?14:8
  for(let j=0;j<n;j++){
   const a=TAU*j/n
   q.ball(x+cos(a)*r*.916,y+.045,z+sin(a)*r*.916,.207*r,pastry,M.MATTE,.011,.197*r,4)
  }
 }
}
function cake(q,x,y,z,r,c,l,R){
 const h=r*.777
 q.pole(x,z,y,.01,r+.014,creamTile,M.VINYL,r+.014,14)
 q.pole(x,z,y+.01,h,r,c,M.MATTE,r,14)
 q.pole(x,z,y+h+.009,.022,r+.003,c===cocoa?0x522f22:paper,M.VINYL,r*.961,13)
 q.pole(x,z,y+h*.454,.014,r+.001,c===cocoa?0x402616:cream,M.MATTE,r+.002,11,false)
 if(!l)return
 for(let j=0;j<11;j++){
  const a=j*TAU/11,x1=x+cos(a)*r*.775,z1=z+sin(a)*r*.775
  if(l===2)q.ball(x1,y+h+.029,z1,.019,c===cocoa?0x82462e:paper,M.MATTE,.021,.019,5)
  if(j%3===0||l===2&&j%2===0)q.ball(x1,y+h+.045,z1,.014,j%4?0xbb3524:0x2b3450,M.VINYL,.014,.014,5)
 }
}
function bakery(q,w,d,l,R){
 vitrine(q,w,d,l,1.416,.489)
 if(!l)return
 const rows=['BERRY CHANTILLY','CHOCOLATE','CHEESECAKE','FRUIT TART','MUFFINS','PASTRIES']
 for(let k=0;k<3;k++){
  const y=.571+k*.276,z=.312-k*.052
  q.box(0,y,z-.277,w-.064,.029,.596,silver,M.METAL)
  q.box(0,y+.009,z+.022,w-.074,.067,.026,ink,M.METAL)
  for(let j=0;j<6;j++){
   const g=q.sub((j-2.5)*w/6,0),span=w/6
   if(k===0)price(g,0,y+.102,z+.024,.249,.149,rows[j],['26.99','24.99','7.99','4.99','3.49','2.99'][j],'ea',maroon,l,false)
   else shelfCard(g,-.117,y+.013,z+.039,j,k===2&&j===4,.162,.064)
   const count=j<3?3:4
   for(let i=0;i<count;i++)for(let t=0;t<2;t++){
    if(k===1&&j===5&&i===0||R()<.084)continue
    const x=span*((i+.5)/count-.5),Z=z-.131-t*.269,Y=y+.015
    if(j<3)cake(g,x,Y,Z,R.b(.101,.124),j===1?cocoa:j===2?cream:creamTile,l,R)
    else if(j===3)tart(g,x,Y,Z,.082,l,R,k!==2)
    else brioche(g,x,Y,Z,j===4?2:1,l,R)
   }
  }
 }
 scaleHead(q.sub(1.395,-.254),l,1.41)
}
function pumpkinPies(q,o,l,R){
 // The circular wooden sampling table from the local tour. Three pie
 // layers, two lower shelves and an upper tray with a few cut portions.
 q.pole(0,0,.064,.821,.648,0x89532f,M.PLANK,.663,14)
 for(let k=0;k<3;k++){
  const h=.818+k*.112,r=[.855,.568,.302][k]
  q.pole(0,0,h,.112,r,wood,M.PLANK,r+.001,18)
  q.pole(0,0,h+.078,.041,r+.022,grain,M.PLANK,r+.019,18)
  let n=[15,9,4][k]
  if(l)for(let i=0;i<n;i++){
   if(R()<.069)continue
   const a=TAU*(i+k*.561)/n,f=q.sub((r-.134)*cos(a),(r-.134)*sin(a),a-pi/2)
   tart(f,0,h+.119,0,.113,l,R)
   f.pole(0,0,h+.119,.085,.123,0x58ff00,78,.123,12,false)
   f.pole(0,0,h+.205,.004,.123,0x44ff00,78,.123,12)
   f.flat(0,h+.213,0,.057,.124,paper,M.MATTE)
   if(l===2){
    f.flat(0,h+.215,0,.043,.043,0xffffff,M.SIGN,brand())
    f.flat(0,h+.215,-.047,.043,.007,maroon,M.MATTE)
   }
  }
 }
 q.pole(0,0,.931,.778,.021,ink,M.METAL)
 for(let s of [-1,1]){
  const f=q.sub(0,0,s<0?pi:0)
  price(f,0,1.685,.021,.631,.354,'PUMPKIN PIE','12.99','ea',0xad5727,l,false)
 }
}
function loaf(f,x,y,z,r,c,l){
 f.ball(x,y+.083,z,r,c,M.MATTE,.105,.138,8)
 if(l===2)for(let j=-2;j<=2;j++){
  const v=f.sub(x+.061*j,z,-.136)
  v.pipe([-.029,y+.167,-.067],[.011,y+.194,.029],.011,0xf4daa7,M.MATTE,.008,4,false)
 }
}
function bakedWall(q,o,l,R){
 const {w,d}=o,zone=w*.706,x=-(w-zone)/2
 q.box(0,.186,0,w-.079,.354,d-.043,oak,M.PLANK)
 q.box(0,1.071,-d*.399,w,2.128,.104,0x68402c,M.PLANK)
 board(q,0,2.051,-.267,w-.023,.352,'BAKED BREAD','Country loaves & baguettes','bread',0x795239,l)
 for(let i=0;i<4;i++){
  const y=.409+i*.361
  q.box(x,y,0,zone,.073,d,pine,M.PLANK)
  q.box(x,y+.068,d*.471,zone,.091,.062,oak,M.PLANK)
  if(l)for(let j=0;j<9;j++){
   let u=x+zone*((j+.5)/9-.5)
   if(R()>.933)continue
   for(let t of [-.164,.217])loaf(q,u,y+.037,t,R.b(.152,.196),tint(baguette,R.b(.766,1.19)),l)
   if(j%2===0)shelfCard(q,u,y+.058,d*.508,i+j,false,.167,.078)
  }
 }
 for(let u of [-.5,0,.5])q.box(x+zone*u,1.054,0,.061,1.528,d+.033,pine,M.PLANK)
 for(let j of [-1,1]){
  const u=zone*.5+j*.331
  q.pole(u,.037,.349,.507,.239,wood,M.PLANK,.302,10)
  q.pole(u,.037,.821,.052,.319,grain,M.PLANK,.313,10)
  if(!l)continue
  for(let i=0;i<11;i++){
   const t=q.sub(u,.037,R()*TAU),h=R.b(1.181,1.511)
   const c=tint(baguette,R.b(.899,1.139))
   t.pipe([.041,.586,0],[.272,h,0],.06,c,M.MATTE,.054,7)
   t.ball(.271,h,0,.056,c,M.MATTE,.077,.058,5)
   t.pipe([.037,.601,0],[.159,.996,0],.081,0xe7c382,M.MATTE,.081,6,false)
  }
 }
}
const pine=0xb6895d,oak=0x774a30

const dishes=[
 ['MAC & CHEESE',0xe2ae46],['ROASTED POTATOES',0xc28a46],['CAULIFLOWER',0xebe0c6],['CHICKEN',0xb85b30],
 ['RICE',0xd5ba94],['CARROTS',0xc45928],['MEATLOAF',0x91452d],['BEANS',0x6b3e2b],
 ['GREEN BEANS',0x759746],['SPINACH',0x366534],['CHICKPEAS',0xe3c18e],['TOMATOES',0xbd3224],
 ['CUCUMBER',0x92ad67],['BABY KALE',0x556d3b],['RADISHES',0xc4484b],['QUINOA',0xbd9869],
 ['BROWN RICE',0xc3a271],['BLACK BEANS',0x452a24],['FAJITA VEG',0xbc4934],['CARNITAS',0x8d4428],
 ['PICO DE GALLO',0xc24529],['GUACAMOLE',0x82934c],['LETTUCE',0x83a250],['QUESO',0xeaac4e],
 ['TABBOULEH',0x628549],['PASTA SALAD',0xd9af72],['OLIVES',0x425631],['COUSCOUS',0xe9b258]
]
function tray(f,w,d,h,k,l,R){
 const [name,c]=dishes[k%dishes.length]
 f.box(0,h-.019,0,w-.014,.089,d-.029,0x575652,M.METAL)
 f.box(0,h+.021,0,w-.016,.019,d-.027,chrome,M.METAL,31)
 f.box(0,h+.033,0,w-.056,.019,d-.068,blend(c,0x473a22,.209),M.MATTE,31)
 if(!l)return
 if(l===2){
  for(let i=0;i<18;i++){
   const x=R.b(-.37,.37)*w,z=R.b(-.344,.344)*d,y=h+R.b(.046,.064)
   const v=f.sub(x,z,R.b(-1.296,1.352))
   if(k===3||k===6)v.ball(0,y,0,.061,tint(c,R.b(.729,1.234)),M.VINYL,.024,.034,5)
   else v.box(0,y,0,R.b(.019,.057),R.b(.009,.029),R.b(.021,.072),tint(c,R.b(.631,1.316)),M.MATTE,31)
  }
  for(let j of [-1,1])f.pipe([.036,h+.047,.014],[w*.383+j*.0165,h+.182,-d*.216],.008,silver,M.CHROME,.006,4,false)
  f.pipe([w*.383,h+.182,-d*.216],[w*.431,h+.221,-d*.307],.016,ink,M.METAL,.014,5)
 }
}
function foodLabel(f,x,y,z,k,l,hot){
 const c=hot?0x803d2a:forest
 f.box(x,y,z,.347,.133,.018,c,M.MATTE)
 if(!l)return
 sign(f,x,y+.014,z+.012,.327,.059,dishes[k%dishes.length][0],paper,'Narrow',710,.5)
 f.front(x,y-.029,z+.012,.256,.007,0xead5b4,M.MATTE)
}
function salad(q,o,l,R){
 let {w,d,v}=o,hot=v===0,h=.892
 cabinet(q,w,d,h,l)
 q.box(0,.868,0,w+.019,.06,d+.038,oak,M.PLANK)
 q.box(0,.901,0,w-.081,.055,d-.047,ink,M.METAL)
 const n=round(w/.519),dx=w/n
 for(let s of [-1,1]){
  const f=q.sub(0,0,s===1?0:pi)
  for(let i=0;i<n;i++){
   const k=(hot?0:8)+(i+3*(s>0?1:0))%8
   let x=dx*(i+.5-n*.5)
   tray(f.sub(x,d*.228),dx,d*.392,.937,k,l,R)
   if(i%2===1)foodLabel(f,x,1.576,.476,k,l,hot)
  }
  // Sloped clear guard with hand clearance, warming lamps and rail.
  f.box(0,1.58,.406,w,.112,.082,wire,M.METAL)
  f.box(0,1.418,.574,w,.041,.053,steel,M.METAL)
  const z=.569
  f.b.quad(f.p(-w*.5,1.404,z),f.p(w*.5,1.404,z),f.p(w*.5,1.71,.352),f.p(-w*.5,1.71,.352),0x7aff00,78)
  f.box(0,1.656,.306,w,.047,.127,steel,M.METAL)
  f.box(0,1.624,.315,w-.206,.021,.062,hot?0xffca88:0xf4f4dc,M.GLOW)
  f.box(0,1.727,.334,w,.075,.109,wire,M.METAL)
  for(let i=0;i<=3;i++){
   const x=(i/3-.5)*(w-.124)
   f.pole(x,.262,h,.796,.023,silver,M.METAL,.022,6)
   f.pipe([x,1.721,.321],[x,1.417,.579],.016,silver,M.METAL,.013,5)
  }
 }
 q.box(0,1.731,0,w-.033,.048,.645,silver,M.METAL)
 for(let i=0;i<5;i++){
  const f=q.sub(w*(i/5-.4),0)
  const c=i%3===0?paper:0xcda871
  if(i%2===0){
   f.box(0,1.824,0,.327,.132,.342,c,M.MATTE)
   if(l===2)for(let y=0;y<7;y++)f.box(0,1.769+y*.021,0,.341,.007,.346,tint(c,.856),M.MATTE)
  }else{
   f.pole(0,0,1.767,.223,.094,c,M.MATTE,.136,8)
   f.pole(0,0,1.986,.017,.144,tint(c,1.075),M.MATTE,.144,8)
  }
 }
 suspended(q.sub(.209*w,0,-pi/2),0,0,2.988,2.339,.609,hot?'HOT BAR':'SALAD BAR','Help yourself','',hot?0x8a3f2c:forest,l,4.47)
}
const wire=0x505147
function soup(q,o,l){
 const {w,d}=o
 cabinet(q,w,d,.914,l)
 for(let u of [-1,1])for(let s of [-1,1]){
  const f=q.sub(.269*u,.27*s)
  f.pole(0,0,.913,.066,.211,ink,M.METAL,.211,12)
  f.pole(0,0,.977,.052,.202,chrome,M.CHROME,.177,12)
  f.pole(0,0,1.021,.042,.178,silver,M.CHROME,.149,12)
  f.pole(0,0,1.062,.061,.031,black,M.METAL,.037,7)
  f.pipe([.152,1.016,0],[.236,1.191,-.049],.012,ink,M.METAL,.019,5)
 }
 q.pole(0,0,.922,.874,.022,steel,M.METAL)
 for(let s of [-1,1])board(q.sub(0,0,s>0?pi:0),0,1.666,.063,.749,.317,'SOUP','Hot today','',0x904021,l)
}
export function sushiTray(f,x,y,z,w,d,k,l){
 const sea=k%2===1
 f.box(x,y+.024,z,w,.039,d,black,M.VINYL)
 if(l){
  for(let j of [-1,1])for(let n of [-1,0,1]){
   let X=x+w*.291*n,Z=z+d*.214*j
   let c=sea?0x303829:0xf1e8ce
   f.box(X,y+.067,Z,.064,.043,.064,c,M.MATTE)
   f.box(X,y+.093,Z,.058,.012,.056,sea?cream:0xee855e,M.MATTE)
   if(l===2&&sea)f.box(X,y+.104,Z,.031,.009,.026,k%3?0x76944c:0xc35e34,M.MATTE)
  }
  f.flat(x,y+.116,z,w-.013,d-.013,0x55ff00,78)
  f.flat(x+.063,y+.12,z+.036,.063,.056,paper,M.MATTE)
  f.flat(x+.063,y+.122,z+.052,.056,.017,maroon,M.MATTE)
 }
}
function sushi(q,o,l){
 const {w,d}=o
 cabinet(q,w,d,.573,l,false)
 q.box(0,.773,0,w,.652,.177,ink,M.METAL)
 for(let s of [-1,1]){
  const f=q.sub(0,0,s<0?0:pi)
  for(let i=0;i<3;i++){
   let y=.583+i*.22,z=.522-.171*i
   f.box(0,y,z-.041,w-.023,.039,.337,black,M.METAL)
   f.box(0,y,z+.126,w,.052,.053,chrome,M.METAL)
   for(let j=-6;j<=6;j++){
    if(!i&&j===3)continue
    sushiTray(f,j*.287,y+.022,z,.263,.199,j+i+7,l)
    if(l&&j%2===1)shelfCard(f,j*.287,y,z+.164,j+6,false,.174,.067)
   }
  }
  f.box(0,1.168,.116,w,.043,.33,ink,M.METAL)
  f.box(0,1.145,.256,w-.071,.022,.058,0xfff1d3,M.GLOW)
 }
 for(let x of [-1,0,1])q.box(x*(w/2-.036),1.568,0,.064,1.426,.06,steel,M.METAL)
 for(let s of [-1,1])board(q.sub(0,0,s<0?0:pi),0,2.043,.076,w-.021,.523,'GENJI SUSHI','Rolls • Nigiri • Sashimi','fish',0x393831,l)
}

const stations={
 coffee:['WFM COFFEE BAR','Espresso & brewed coffee','bean',0x553e32,
 ['Espresso','Americano','Latte','Cappuccino','Cold brew','Mocha','Tea','Chai']],
 pastry:['BAKERY','Cakes & pastries','bread',0x804330,
 ['Berry Chantilly','Chocolate cake','Cheesecake','Fruit tarts','Custom cakes','Cookies','Muffins','Scones']],
 sandwich:['MARKET SANDWICH','Made to order','bread',0x486733,
 ['Turkey','Roast beef','Ham','Vegetables','Cheddar','Swiss','Sourdough','Wheat']],
 cocina:['MARKET COCINA','Tacos & burritos','slice',0x974126,
 ['Tacos','Burritos','Bowls','Quesadillas','Rice','Beans','Salsa','Guacamole']],
 pizza:['PIZZA','By the slice','slice',0x9b462e,
 ['Cheese','Pepperoni','Mushroom','Vegetable','Whole pie','Single slice','Baked fresh','Hot today']],
 deli:['PREPARED FOODS','Deli counter','crate',forest,
 ['Chicken','Sandwiches','Pasta','Salads','Deli meats','Cheeses','Sides','Olives']]
}
function menu(q,x,k){
 const [title,sub,icon,c,items]=stations[k],d=.771
 q.box(x,1.766,.047,1.316,d,.067,grain,M.PLANK)
 const uv=pic('whole.menu.'+k,270,158,(c,w,h)=>{
  c.fillStyle='#202a25';c.fillRect(0,0,w,h)
  c.fillStyle='#d6ccaa';c.fillRect(10,41,250,1.4)
  letters(c,title,w/2,23,w-31,23,'#fcf5ce','Narrow',772,3.4)
  for(let j=0;j<8;j++)letters(c,items[j],72+125*(j>>2),59+j%4*25,110,14,'#eeebda','Sans',638,.7)
 })
 sign(q,x,1.766,.086,1.277,d-.048,uv)
}
function oven(q,x,l,k){
 const f=q.sub(x,.249),pizza=k==='pizza'
 f.box(0,1.407,0,1.299,1.063,.392,chrome,M.METAL)
 for(let j of [0,1]){
  let y=1.151+j*.505
  f.box(0,y,.207,1.187,.443,.044,steel,M.METAL)
  f.box(-.046,y,.235,.991,.302,.017,black,M.GLASS)
  f.box(-.036,y-.103,.253,.922,.024,.021,0xf5984c,M.GLOW)
  f.box(-.048,y+.173,.284,.884,.035,.081,chrome,M.CHROME)
  f.box(.504,y,.236,.107,.343,.081,black,M.METAL)
  if(l)for(let i=0;i<3;i++)f.disk(.503,y+.088-i*.086,.282,.027,.027,i===2?0x86ca71:chrome,i===2?M.GLOW:M.CHROME,8)
 }
 f.box(0,2.157,.026,1.548,.26,.571,steel,M.METAL)
 f.box(0,1.991,.076,1.551,.104,.656,silver,M.METAL)
 if(l)for(let i=0;i<9;i++)f.box((i-4)*.142,1.937,0,.078,.029,.415,ink,M.METAL)
}
function equipment(q,w,k,l,R){
 const back=q.sub(0,-1.823)
 const [title,sub,icon,c]=stations[k]
 backdrop(back,w,3.246,title,sub,icon,c,l)
 cabinet(back.sub(0,.197),w-.022,.386,.895,l,false)
 if(!l)return
 menu(back,-w*.233,k)
 if(k==='pizza'||k==='pastry'||k==='sandwich')oven(back,w*.242,l,k)
 else{
  const u=back.sub(w*.256,0)
  for(let j=0;j<3;j++){
   const y=1.001+j*.419
   u.box(0,y,.17,w*.384,.043,.298,steel,M.METAL)
   for(let n=-4;n<=4;n++){
    let x=n*w*.039
    if(k==='coffee')pack(u,x,y+.025,.199,w*.038,.291,'coffee',(n+j+4)%8,l)
    else{
     u.pole(x,.161,y+.021,.179,.054,R.pick([paper,maroon,forest,giltColor]),M.MATTE,.061,7)
     u.pole(x,.161,y+.197,.027,.063,chrome,M.METAL,.064,7)
     u.front(x,y+.111,.225,.083,.071,paper,M.MATTE)
    }
   }
  }
 }
 const f=back.sub(-w*.232,.194)
 f.box(0,.96,.02,1.51,.028,.34,grain,M.PLANK)
 f.box(-.395,1.064,0,.331,.173,.262,black,M.METAL)
 f.front(-.395,1.088,.136,.283,.117,0x788d86,M.GLOW)
 f.box(.223,.985,0,.394,.013,.192,paper,M.MATTE)
 if(k==='coffee')for(let i=-2;i<=2;i++)cup(f,.295+i*.125,.99,.025,paper,l)
 else for(let i=-2;i<=2;i++)f.pole(.299+i*.123,.016,.993,.274,.047,i%2?0xd4b143:maroon,M.VINYL,.018,7)
}
const giltColor=0xe8b546
function pizza(f,x,y,z,k,l,R){
 const crust=0xc88740,r=.251
 f.pole(x,z,y,.021,r+.024,chrome,M.CHROME,r+.027,16)
 f.pole(x,z,y+.022,.031,r,crust,M.MATTE,r,18)
 f.pole(x,z,y+.054,.016,r*.9,0xc74728,M.MATTE,r*.89,18)
 f.pole(x,z,y+.069,.011,r*.842,0xf1cc87,M.MATTE,r*.855,16)
 if(l===2){
  for(let j=0;j<15;j++){
   let a=TAU*j/15,d=r*(j%2?.396:.719),X=x+d*cos(a),Z=z+d*sin(a)
   f.pole(X,Z,y+.078,.009,k%2?.028:.022,k%2?0xb83018:0x8ba658,M.VINYL,k%2?.026:.019,7)
  }
  for(let j=0;j<8;j++){
   const a=TAU*j/8+.232
   f.pipe([x,y+.086,z],[x+r*.883*cos(a),y+.086,z+r*.883*sin(a)],.003,0x794029,M.MATTE,.004,4,false)
  }
 }
}
function counter(q,o,l,R){
 const {w,d,v}=o
 equipment(q,w,v,l,R)
 if(v==='coffee'){
  cabinet(q,w,d,.989,l)
  if(l){
   brewed(q,l)
   q.box(-1.712,1.184,-.209,.397,.345,.086,ink,M.METAL)
   q.front(-1.712,1.188,-.161,.344,.272,0x768c8a,M.GLOW)
   q.box(-1.768,1.042,.344,.171,.094,.217,black,M.METAL)
   q.flat(-1.768,1.093,.344,.134,.167,0x81a995,M.GLOW)
   for(let i=0;i<4;i++)pack(q,-2.017+i*.177,.993,.043,.156,.318,'coffee',i,2)
   const f=q.sub(1.719,.035)
   f.pole(0,0,.983,.023,.36,grain,M.PLANK,.359,11)
   for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++)brioche(f,j*.176,1.008,k*.139,1,l,R)
   f.pole(0,0,1.01,.139,.347,0x61ff00,78,.315,12,false)
   f.pole(0,0,1.149,.118,.315,0x61ff00,78,.046,12,false)
   f.pole(0,0,1.258,.069,.029,chrome,M.METAL,.046,8)
  }
  board(q,0,.624,d*.5+.056,1.571,.402,'WFM COFFEE BAR','','bean',forest,l)
  suspended(q,0,0,2.924,2.66,.621,'COFFEE','Espresso • Tea','bean',forest,l,4.329)
  return
 }
 if(v==='pastry'){bakery(q,w,d,l,R);return}
 if(v==='pizza'){
  vitrine(q,w,d,l,1.445,.647)
  for(let j=0;j<2;j++){
   const y=.747+.304*j
   q.box(0,y,0,w-.097,.036,.815,ink,M.METAL)
   for(let i=-3;i<=3;i++){
    if(i===0&&j===0)continue
    if(l)pizza(q,i*.591,y+.022,.031,i+3+j,l,R)
    if(j===1&&i%2===0)price(q,i*.591,1.202,.391,.341,.181,['CHEESE','PEPPERONI','VEGGIE'][(i+2)/2],'3.99','ea',maroon,l,false)
   }
  }
  return
 }
 const deli=v==='deli'
 vitrine(q,w,d,l,deli?1.378:1.284,deli?.698:.726)
 const count=deli?7:8,span=(w-.091)/count
 for(let i=0;i<count;i++){
  let x=span*(i+.5-count*.5),k=(deli?24:v==='sandwich'?8:16)+i%(deli?4:8)
  tray(q.sub(x,.196),span,.477,.824,k,l,R)
  tray(q.sub(x,-.267),span,.427,.824,k+1,l,R)
  foodLabel(q,x,1.113,.473,k,l,!deli)
 }
 if(deli)scaleHead(q.sub(w*.313,-.256),l,1.378)
 else if(v==='sandwich'){
  for(let i=0;i<6;i++)loaf(q,.701+i*.168,1.307,-.274,.109,tint(toast,R.b(.877,1.181)),l)
 }
}
export function kitchen(q,o,l){
 const R=rng(o.x*379.33+o.z*119+529)
 if(o.kind==='counter')counter(q,o,l,R)
 else if(o.kind==='pie')pumpkinPies(q,o,l,R)
 else if(o.kind==='bread')bakedWall(q,o,l,R)
 else if(o.kind==='sushi')sushi(q,o,l)
 else if(o.kind==='steam')salad(q,o,l,R)
 else soup(q,o,l)
}
