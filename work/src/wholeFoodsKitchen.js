// Fresh departments inside the Homer entrance. The store page names the
// sandwich and cocina counters, Genji Sushi, coffee and custom cake service.
// Bread, seasonal pies and the coffee bar follow the early local walk-through.
import {M,pi,TAU,hex,min,max,sin,cos,rng,tint,blend,round} from './palette.js'
import {pic,sign} from './atlas.js'
import {board,price,suspended,brand,dot,letters,roundel,shelfCard,forest,ink,paper,silver,steel,grain,leaf,wood} from './wholeFoodsPrint.js'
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
 const h=r*R.b(.598,.847)
 q.pole(x,z,y,.01,r+.014,creamTile,M.VINYL,r+.014,14)
 q.pole(x,z,y+.01,h,r,c,M.MATTE,r,14)
 q.pole(x,z,y+h+.009,.022,r+.003,c===cocoa?0x522f22:paper,M.VINYL,r*.961,13)
 q.pole(x,z,y+h*.454,.014,r+.001,c===cocoa?0x402616:cream,M.MATTE,r+.002,11,false)
 if(!l)return
 const n=R.pick([8,10,12]),start=R()*TAU
 const garnish=c===cocoa?R.pick([cocoa,0xbf273a]):c===cream?R.pick([0x762e1a,0xc6b880]):R.pick([0x2b3450,0x9d2040])
 if(l===2&&n<12){
  for(let i=-2;i<=2;i++){
   const X=x+.043*i
   const len=Math.sqrt(max(.001,r*r*.811-(X-x)*(X-x)))
   q.pipe([X-.018,y+h+.032,z-len*.81],[X+.013,y+h+.033,z+len*.84],.003,garnish,M.VINYL,.004,4,false)
  }
 }else if(l===2){
  q.pole(x,z,y+h+.032,.005,r*.496,0xc08743,M.VINYL,r*.499,9)
  q.pole(x,z,y+h+.038,.003,r*.467,c===cream?0xbb3625:garnish,M.VINYL,r*.469,10)
 }
 for(let j=0;j<n;j++){
  const a=j*TAU/n+start,x1=x+cos(a)*r*.775,z1=z+sin(a)*r*.775
  if(l===2)q.ball(x1,y+h+.029,z1,.019,c===cocoa?0x82462e:paper,M.MATTE,.021,.019,5)
  if(j%3===0||l===2&&j%2===0)q.ball(x1,y+h+.045,z1,R.b(.012,.016),j%4?garnish:0x2b3450,M.VINYL,.014,.014,5)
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
    if(k===1&&j===5&&i===0||R()<.126)continue
    const x=span*((i+.5)/count-.5)+R.b(-.007,.008),Z=z-.131-t*.269+R.b(-.013,.009),Y=y+.015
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
function country(f,x,y,z,r,c,l,n,R){
 const g=f.sub(x+R.b(-.018,.019),z+R.b(-.022,.009),R.b(-.269,.271))
 const h=r*R.b(.542,.783)
 const D=r*R.b(.601,.821),color=tint(c,n===1?.872:n===2?.762:1.184)
 const p=(i,j)=>{
  const a=TAU*i/10,t=pi*j/8
  const d=cos(t)*(1+.042*cos(a*3))
  return g.p(r*d*cos(a),y+.062+h*sin(t),D*d*sin(a))
 }
 for(let j=0;j<4;j++)for(let i=0;i<10;i++){
  const A=p(i,j),B=p(i+1,j),C=p(i+1,j+1),E=p(i,j+1)
  const tone=tint(color,R.b(.957,1.111)*(j===0?.801:j===3?.923:1))
  if(j<3)g.b.quad(B,A,E,C,tone,M.MATTE)
  else g.b.tri(A,C,B,tone,M.MATTE)
  if(!j){
   const H=g.p(cos(TAU*i/10)*r*.891,y,sin(TAU*i/10)*D*.91)
   const J=g.p(cos(TAU*(i+1)/10)*r*.891,y,sin(TAU*(i+1)/10)*D*.91)
   g.b.quad(H,A,B,J,tint(color,.737),M.MATTE)
  }
 }
 if(l!==2)return
 if(n!==1)for(let j=-1;j<=1;j++){
  const X=.421*j
  const t=(a,b)=>[r*(X+a),y+.066+h*Math.sqrt(1-(X+a)**2-b*b),D*b]
  const A=t(-.122,.416),B=t(.007,.017),C=t(.132,-.393)
  g.pipe(A,B,.009,0xebc381,M.MATTE,.014,4,false)
  g.pipe(B,C,.014,0xf5d493,M.MATTE,.006,4,false)
 }
 if(n===1||n===3)for(let j=0;j<14;j++){
  const a=R()*TAU,d=R.b(.091,.802),X=cos(a)*d,Z=sin(a)*d
  const H=y+.063+h*Math.sqrt(1-d*d)
  const P=g.p(r*X-.008,H,D*Z-.004),Q=g.p(r*X+.008,H,D*Z+.003)
  const T=g.p(r*X+.003,H+.003,D*Z+.007)
  g.b.tri(P,T,Q,n===1?paper:0x533322,M.MATTE)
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
  if(l)q.box(x,y-.047,d*.253,zone-.126,.016,.028,0xe8ce91,M.GLOW)
  if(l)for(let j=0;j<9;j++){
   let u=x+zone*((j+.5)/9-.5)
   if(R()>.933)continue
   for(let t of [-.164,.217]){
    const n=(Math.floor(j/3)+i*2)%4
    if(t>0&&R()<.164)continue
    country(q,u,y+.037,t,R.b(.151,.186),tint(baguette,R.b(.817,1.172)),l,n,R)
   }
   if(j%2===0)shelfCard(q,u+(j===4?.141:0),y+.058,d*.508,i+j,false,.167,.078)
  }
 }
 for(let u of [-.5,0,.5])q.box(x+zone*u,1.054,0,.061,1.528,d+.033,pine,M.PLANK)
 for(let j of [-1,1]){
  const u=zone*.5+j*.331
  q.pole(u,.037,.349,.507,.239,wood,M.PLANK,.302,10)
  q.pole(u,.037,.821,.052,.319,grain,M.PLANK,.313,10)
  if(l)for(let a=0;a<10;a++){
   const v=q.sub(u,.037,TAU*a/10)
   v.pipe([.245,.383,0],[.298,.825,0],.009,oak,M.PLANK,.011,4)
  }
  if(!l)continue
  for(let i=0;i<11;i++){
   const t=q.sub(u,.037,TAU*i/11+R.b(-.088,.088)),h=R.b(1.181,1.511)
   const c=tint(baguette,R.b(.899,1.139))
   t.pipe([.041,.586,0],[.272,h,0],.06,c,M.MATTE,.054,7)
   t.ball(.271,h,0,.056,c,M.MATTE,.077,.058,5)
   const height=R.b(.933,1.105)
   const a=.041+.231*(height-.586)/(h-.586)
   t.pipe([.037,.601,0],[a,height,0],.069,0xe7c382,M.MATTE,.074,7,false)
   if(l===2){
    t.pipe([a-.013,height-.044,0],[a-.009,height-.026,0],.078,forest,M.MATTE,.078,7,false)
    for(let j=1;j<=3;j++){
     const t0=(h-height)*j/4+height
     const X=.093+.231*(t0-.586)/(h-.586)
     t.pipe([X-.009,t0-.011,.024],[X+.006,t0+.011,-.026],.007,0xefbe71,M.MATTE,.008,4,false)
    }
   }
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
// The same recipes reappear at the salad bar and behind the deli glass.
// Model larger morsels above a small print of the chopped ingredients,
// with a scooped-out near edge and a ladle or tongs resting in the pan.
const ingredients=[
 [0xffdf79,0xf0c248,0xf9bc31,0xbb7828],[0xcd8843,0x8f512d,0xdeaa63,0x734b2a],
 [0xf6eaca,0xd4cbad,0xf0ddb1,0x82975c],[0xce6f32,0xd98c46,0x914220,0xb5582f],
 [0xf4e4c2,0xffedca,0xd3bd97,0xeaeaeb],[0xee8e35,0xda642f,0xe25d21,0xe57739],
 [0x8f4324,0xa8532a,0x643b2b,0xa95121],[0x65402c,0x783523,0x953529,0xa8593e],
 [0x82b342,0x628c32,0x5c7624,0x81952f],[0x457236,0x426c28,0x3c5a29,0x254622],
 [0xd8a56d,0xeab578,0xe3c488,0xe7d7a3],[0xcd2e1b,0xeb4b28,0xb92717,0xff6521],
 [0x91ac56,0xb1be80,0x82a948,0x738c3f],[0x577834,0x466425,0x4f702f,0x334221],
 [0xbf3151,0xeae3c9,0xd73646,0xe4e0d7],[0xb99261,0xedbc6a,0x805332,0xd5a361],
 [0xad8256,0xcc9765,0xd3b88c,0xeab779],[0x372a27,0x251b1b,0x47382f,0x493429],
 [0xd9381a,0xe3841d,0x4e862a,0xe3d5b7],[0xaa632d,0x783318,0x824428,0xad673b],
 [0xcc3824,0xdc6431,0x58953c,0xe3dfc7],[0xa0ac45,0x7c8939,0x7b9038,0x435e25],
 [0xa6c15b,0xd4d781,0x5f9539,0xa6b441],[0xc99434,0xf4c24c,0xec9b29,0xd7a33a],
 [0x86a449,0xbd9c52,0xc5462f,0x546f30],[0xe4b755,0xb34532,0xae915d,0xb5bf56],
 [0x2c321a,0x8d863c,0x484327,0x3a2525],[0xf3c47b,0xab7f41,0x97a747,0xdd8030]
]
function recipe(k){
 const large=[1,2,3,6].includes(k),leafy=[9,13,22].includes(k),thin=[8,18,19].includes(k)
 const starchy=[4,15,16,24,27].includes(k),disk=[5,11,12,14].includes(k),sauce=k===21||k===23
 const speck=starchy?2.2:thin?11.6:leafy?13.9:large?16.5:7.21
 const colors=ingredients[k]
 return pic('whole.buffet.'+k,132,122,(c,w,h)=>{
  const R=rng(k*153+848)
  c.fillStyle=hex(tint(dishes[k][1],.74));c.fillRect(0,0,w,h)
  const count=starchy?2113:large?126:leafy?338:364
  for(let i=0;i<count;i++){
   const x=R.b(-3,w+6),y=R.b(-8,h+8),A=R()*pi
   const base=R.pick(colors)
   const r=R.b(.639,1.248)*speck,u=r*(thin?.249:leafy?.501:.756)
   dot(c,x,y+2,r,hex(tint(base,.664)),u,A)
   dot(c,x,y,r*.956,hex(tint(base,.943)),u*.947,A)
   dot(c,x-1.2,y-1.3,r*.773,hex(tint(base,1.093)),u*.688,A)
   if(disk&&k!==11)dot(c,x,y,r*.714,k===14?'#eee5d2':k===12?'#cbd7a7':'#f1a259',u*.704,A)
   else if(i%8===0||k===7||k===26)dot(c,x-.29*r,y-.39*u,r*.344,'#ffffff59',u*.164,A)
  }
  for(let j=0;j<(sauce?78:32);j++){
   dot(c,R()*w,R()*h,R.b(.7,2.7),R.pick(['#58743b','#693723','#cee789']),.68,R()*pi)
  }
  c.strokeStyle='rgba(45,27,7,.32)'
  c.lineWidth=3.18
  c.strokeRect(1.21,1.57,w-2.84,h-2.07)
 })
}
// Compact cut surface for individual leaves, beans and pieces of fruit.
function morsel(v,y,r,d,h,col,R,m=M.MATTE){
 const pts=[]
 for(let j=0;j<5;j++){
  const a=TAU*j/5+.29,t=R.b(.872,1.128)
  pts.push(v.p(cos(a)*t*r,y+h*R.b(.164,.457),sin(a)*t*d))
 }
 const A=v.p(-.114*r,y+h,0),B=v.p(.058*r,y-.014,.097*d)
 for(let j=0;j<5;j++){
  const P=pts[j],Q=pts[(j+1)%5]
  v.b.tri(A,Q,P,tint(col,R.b(.949,1.079)),m)
  v.b.tri(B,P,Q,tint(col,.821),m)
 }
}
function tossed(v,y,r,h,col,R){
 const a=v.p(-r*.901,y-.015,0),b=v.p(r*.811,y+h*.777,.017)
 const c=v.p(-.013,y+h,.007)
 const u=v.p(.006,y+h*.32,.861*r),t=v.p(-.014,y+h*.219,-.762*r)
 const K=v.p(r*.697,y+h*.492,-r*.421)
 v.b.tri(a,u,c,col,M.MATTE)
 v.b.tri(a,c,t,tint(col,.843),M.MATTE)
 v.b.tri(c,u,b,tint(col,.916),M.MATTE)
 v.b.tri(c,b,K,tint(col,.896),M.MATTE)
 v.b.tri(c,K,t,col,M.MATTE)
}
function tray(f,w,d,h,k,l,R){
 k%=dishes.length
 const c=dishes[k][1]
 f.box(0,h-.019,0,w-.014,.089,d-.029,0x575652,M.METAL)
 f.box(0,h+.021,0,w-.016,.019,d-.027,chrome,M.METAL,31)
 f.box(0,h+.033,0,w-.056,.019,d-.068,blend(c,0x473a22,.209),M.MATTE,15)
 if(!l){
  f.flat(0,h+.042,0,w-.056,d-.068,c,M.MATTE)
  return
 }
 const level=h+.043
 f.flat(0,level,0,w-.056,d-.068,0xf8f3e6,M.SIGN,recipe(k))
 if(l!==2)return
 const leafy=[9,13,22].includes(k),thin=k===8||k===18||k===19
 const disk=k===14||k===12||k===5
 let portions=leafy?68:k===3||k===6?14:thin?33:disk?22:31
 const side=R()>.5?1:-1
 for(let i=0;i<portions;i++){
  const x=R.b(-.353,.353)*w,z=R.b(-.317,.317)*d
  const v=f.sub(x,z,R.b(-1.537,1.465))
  let y=level+R.b(-.002,.008)
  const col=tint(R.pick(ingredients[k]),R.b(.894,1.11))
  if(z>.064&&x*side>.023&&R()<.751)continue
  if(leafy)tossed(v,y,R.b(.029,.061),R.b(.027,.071),col,R)
  else if(disk){
   const r=R.b(.024,.037)
   // Flat-cut circles for carrots, radishes and cucumber.
   const step=R.b(.004,.019),T=y+step
   v.pole(0,0,y-.01,step+.01,r,tint(c,.77),M.MATTE,r,7,false)
   const flesh=k===14?0xe8dccd:k===5?0xf1963d:0xc5d49d
   const q=r*(k===5?.809:.756)
   for(let j=0;j<7;j++){
    const a=TAU*j/7,b=a+TAU/7
    const B=v.p(cos(b)*q,T+.002,sin(b)*q),A=v.p(cos(a)*q,T+.002,sin(a)*q)
    v.b.tri(v.p(0,T+.004,0),B,A,tint(flesh,j%2?1:.937),M.MATTE)
    v.b.quad(A,B,v.p(cos(b)*r,T,sin(b)*r),v.p(cos(a)*r,T,sin(a)*r),c,M.MATTE)
   }
  }else if(thin||k===25||k===0){
   const a=k===0?.017:thin?.059:.029,r=k===0?.009:.011
   v.pipe([-a,y,-.009],[a,y+.014,.007],r,col,M.MATTE,r*.84,4,false)
   if(k===0)v.pipe([a,y+.014,.007],[a+.007,y+.002,.018],r*.84,col,M.MATTE,r*.71,4,false)
  }else if(k===2){
   for(let j=0;j<3;j++)morsel(v.sub((j-1)*.016,sin(j*2)*.012),y,.018,.02,R.b(.015,.044),col,R)
  }else if(k===3||k===6||k===1){
   morsel(v,y,.056,k===1?.029:.041,R.b(.021,.048),col,R)
  }else if(k===11||k===7||k===10||k===17||k===26){
   const r=k===11?.023:.016
   morsel(v,y,r,r*.766,r,col,R,M.VINYL)
   if(k===26||k===11&&R()>.61)v.pole(0,0,y+r*.919,.003,.004,k===11?parsley:0x251310,M.MATTE,.005,5)
  }else if(k===23||k===21||k===20){
   morsel(v,y,.012,.009,R.b(.012,.019),R.pick([parsley,col,maroon]),R)
  }else morsel(v,y,.032,.029,R.b(.012,.023),col,R)
 }
 const spoon=R()>.491,hand=f.sub(0,0,side<0?pi:0),reach=R.b(.132,.178)
 if(spoon){
  hand.ball(.016,level+.011,.012,.048,silver,M.CHROME,.014,.042,7)
  hand.pipe([.047,level+.021,.007],[w*.372,level+reach,-d*.213],.008,chrome,M.CHROME,.011,6)
 }else for(let j of [-1,1]){
  hand.pipe([.036+j*.027,level+.004,.014+j*.019],[w*.373+j*.009,level+reach,-d*.216],.008,silver,M.CHROME,.007,4,false)
  hand.ball(.033+j*.029,level+.007,.014+j*.019,.017,chrome,M.CHROME,.009,.022,5)
 }
 hand.pipe([w*.373,level+reach,-d*.216],[w*.431,level+reach+.047,-d*.307],.016,ink,M.METAL,.014,5)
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
   foodLabel(f,x,1.576,.476,k,l,hot)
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
function rollLabel(v){
 return pic('whole.roll.'+v,42,42,(ctx,w,h)=>{
  const R=rng(615+v*73)
  ctx.fillStyle=v%2===0?'#ead9b9':'#212720';ctx.fillRect(0,0,w,h)
  if(v%2===1)dot(ctx,21,21,18,'#efdfcc')
  for(let i=0;i<72;i++){
   const a=TAU*R(),r=Math.sqrt(R())*17
   dot(ctx,21+cos(a)*r,21+sin(a)*r,2.09,R.pick(['#fbf4e4','#e0cba5','#f7e5c7']),1.14,R()*pi)
  }
  if(v%2===0)dot(ctx,21,21,11,'#353d2f')
  dot(ctx,17,22,6,'#74a253',4,-.53)
  dot(ctx,23,18,6,v===1?'#af4033':'#e58053',5,.39)
  dot(ctx,25,24,5,'#c9d37e',4,.39)
  for(let j=0;j<4;j++)dot(ctx,26+j,30-j*4,1.97,'#d6a855',1.4,.32)
 })
}
function roll(g,y,v){
 const uv=rollLabel(v),r=.033
 const point=a=>g.p(cos(a)*r,y+.052,sin(a)*r)
 const map=a=>[uv[0]+(uv[2]-uv[0])*(.5+.497*cos(a)),uv[1]+(uv[3]-uv[1])*(.5-.497*sin(a))]
 g.pole(0,0,y,.052,r,v%2===0?0xeaddcc:0x233124,M.VINYL,r,8,false)
 for(let i=1;i<7;i++){
  const a=pi*i/4,t=a+pi/4
  g.b.tri(point(0),point(t),point(a),0xfdefde,M.SIGN,null,[...map(0),...map(t),...map(a)])
 }
}
function nigiri(g,y,v,R){
 const c=[0xe78a67,0xc13929,0xd68b4e,0xe99883][v]
 g.pole(0,0,y,.024,.031,0xede0c4,M.MATTE,.032,7,false)
 g.pole(0,0,y+.024,.009,.032,0xf4e3c9,M.MATTE,.024,7)
 const G=g.sub(.002,0,.317)
 const point=(t,u,h)=>G.p(t,y+h,u)
 // A tapered piece of fish drapes over the shaped rice.
 for(let i=-1;i<=1;i++){
  const x=i*.023
  let h=.034+(i===0?.005:0)
  const a=point(x-.012,-.021,h-(i<0?.018:0)),b=point(x+.012,-.023,h-(i>0?.018:0))
  const e=point(x-.012,.024,h-(i<0?.017:0)),d=point(x+.012,.021,h-(i>0?.015:0))
  G.b.quad(e,d,b,a,tint(c,i%2?1:.891),M.VINYL)
 }
 if(v===2)g.box(0,y+.04,0,.014,.004,.058,0x262719,M.MATTE,31)
 else g.pipe([-.021,y+.031,-.019],[.024,y+.036,.018],.002,0xfbd8b4,M.MATTE,.0024,4,false)
}
export function sushiTray(f,x,y,z,w,d,k,l){
 const set=f.sub(x,z,0,y)
 const R=rng(163+k*89+x*377)
 const v=k%4
 set.box(0,.024,0,w,.039,d,black,M.VINYL)
 if(!l)return
 for(let j of [-1,1])for(let n of [-1,0,1]){
  const X=w*.284*n-.009+R.b(-.004,.004),Z=d*.214*j+R.b(-.006,.006)
  const g=set.sub(X,Z,R.b(-.181,.272))
  const maki=v===1||v===3||j<0&&v===2
  if(l===2){
   if(maki)roll(g,.043,v===3&&j===1?0:v)
   else nigiri(g,.045,k%5===0?(n+1):v,R)
  }else{
   g.box(0,.067,0,.064,.043,.064,maki?0x303829:0xf1e8ce,M.MATTE)
   g.box(0,.093,0,.058,.012,.056,maki?cream:0xee855e,M.MATTE)
  }
 }
 if(l===2){
  morsel(set.sub(w*.415,-.015),.056,.014,.017,.021,0x6a9237,R)
  morsel(set.sub(w*.411,-.034),.06,.011,.024,.017,0xe99f89,R)
  for(let s of [-1,1]){
   const g=set.sub(0,0,s<0?pi:0)
   g.b.quad(g.p(-w*.491,.044,d*.498),g.p(w*.49,.044,d*.498),g.p(w*.46,.112,d*.431),g.p(-w*.46,.112,d*.431),0x62ff05,78)
   g.box(0,.112,d*.431,w*.919,.003,.004,silver,M.METAL)
  }
 }
 set.flat(0,.112,0,w*.918,d*.853,0x49ff00,78)
 const uv=pic('whole.genji.'+v,76,66,(c,W,H)=>{
  c.fillStyle='#fbefd5';c.fillRect(0,0,W,H)
  c.fillStyle='#82211d';c.fillRect(0,0,W,23)
  letters(c,'GENJI',38,12,58,14,'#fcf4dd','Georgia',692,.5)
  letters(c,['NIGIRI','MAKI','COMBO','ROLLS'][v],38,33,52,8,'#26281a','Narrow',746,1.3)
  c.fillStyle='#393633'
  for(let i=0;i<21;i++)c.fillRect(6+i*3,43,1+i%2,17)
 })
 set.flat(.066,.117,.029,.064,.057,paper,M.SIGN,uv)
}
function sushi(q,o,l){
 const {w,d}=o
 cabinet(q,w,d,.573,l,false)
 q.box(0,.773,0,w,.652,.177,ink,M.METAL)
 for(let s of [-1,1]){
  const f=q.sub(0,0,s<0?0:pi)
  const R=rng(5781+s)
  for(let i=0;i<3;i++){
   let y=.583+i*.22,z=.522-.171*i
   f.box(0,y,z-.041,w-.023,.039,.337,black,M.METAL)
   f.box(0,y,z+.126,w,.052,.053,chrome,M.METAL)
   for(let j=-6;j<=6;j++){
    if(!i&&j===3||R()<.114)continue
    const g=f.sub(j*.287+R.b(-.004,.004),z+R.b(-.056,.009),R.b(-.048,.083))
    sushiTray(g,0,y+.022,0,.263,.199,R.pick([0,1,2,3,5,6]),l)
    if(l&&j%2!==0)shelfCard(f,j*.287,y,z+.164,j+6,false,.174,.067)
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
 // Eight wedges. Some pans are part sold, others are just out of the
 // oven. Match cheese, pepperoni and vegetable toppings to their tags.
 const crust=0xc88740,r=.251,p=f.sub(x,z,R.b(-.29,.24),y)
 p.pole(0,0,0,.021,r+.024,chrome,M.CHROME,r+.027,20)
 p.pole(0,0,.02,.012,r+.027,silver,M.CHROME,r+.023,20,false)
 const variant=[2,3,0,2,1,3,2,1][k],slices=[6,5,7,4,8,2,6,7][k]
 const start=R()*TAU
 for(let j=0;j<slices;j++){
  const a=start+j*pi/4
  const shift=R()>.728?.012:.005
  const g=p.sub(cos(a)*shift,sin(a)*shift,a)
  const sh=r*R.b(.978,1.017)
  const coord=(u,t,h)=>g.p(sh*u*cos(t),h,sh*u*sin(t))
  const theta=.382
  const A=g.p(0,.022,0),C=g.p(0,.057,0)
  for(let i=0;i<3;i++){
   const a1=theta*(2*i/3-1),a2=theta*(2*(i+1)/3-1)
   const h=R.b(.064,.074)
   const L=coord(1,a1,.025),T=coord(1,a2,.025),U=coord(.991,a2,h),V=coord(.993,a1,h)
   const M0=coord(.88,a1,.064),M1=coord(.88,a2,.064)
   g.b.quad(L,V,U,T,tint(crust,R.b(.83,.968)),M.MATTE)
   g.b.quad(M0,M1,U,V,tint(crust,R.b(.936,1.257)),M.MATTE)
   g.b.tri(C,M1,M0,tint(0xf2c774,R.b(.931,1.083)),M.MATTE)
   if(!i||i===2){
    const P=i===0?L:T,Q=i===0?V:U
    g.b.quad(A,P,Q,C,0xd6aa68,M.MATTE)
   }
   if(l===2){
    const u=.695+(i%2)*.211,b=(a1+a2)*.5
    g.pole(u*sh*cos(b),u*sh*sin(b),.064,.003,.012,i%2?0x8d451a:0xc65428,M.MATTE,.011,5)
   }
  }
  if(l===2){
   for(let u=0;u<3;u++){
    const a=(u-1)*.194+R.b(-.047,.044),d=sh*(u===1?.412:.718),X=d*cos(a),Z=d*sin(a)
    if(variant===1)g.pole(X,Z,.064,.006,.026,0xb43119,M.VINYL,.024,7)
    else if(variant===2){
     const v=g.sub(X,Z,R()*pi)
     v.pipe([-.012,.068,.019],[.018,.069,-.004],.008,u===2?0xb34025:0x779b39,M.VINYL,.009,5)
     if(u===0)g.pole(X-.007,Z-.007,.067,.007,.013,0x2c231d,M.VINYL,.012,6)
    }else if(variant===3){
     g.pole(X,Z,.064,.012,.006,paper,M.MATTE,.007,5)
     g.pole(X,Z,.072,.006,.017,0xbb875d,M.MATTE,.012,6)
    }else{
     g.pole(X,Z,.064,.004,.019,cream,M.MATTE,.018,6)
     g.pole(X+.009,Z,.069,.004,.008,toast,M.MATTE,.007,5)
    }
   }
  }
 }
 if(slices<6&&l===2){
  const a=start+(slices+1)*pi/4,g=p.sub(0,0,a)
  g.b.tri(g.p(.046,.033,0),g.p(.218,.047,.085),g.p(.218,.047,-.085),chrome,M.CHROME)
  g.pipe([.18,.047,0],[.239,.123,0],.014,black,M.MATTE,.019,6)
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
