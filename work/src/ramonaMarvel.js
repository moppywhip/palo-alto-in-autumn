// Marvel Cake, 250 University Avenue, suite 107. The counter terminates
// in the left window. The little round tables look west onto Ramona.
import {M,pi,TAU,sin,cos,rng,tint} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {glass,tablet} from './display.js'
import {paper,silver,iron} from './millwork.js'
import {swing} from './doors.js'
import {head,can,ceiling,body,wall,stile,awningTile} from './ramonaFront.js'
import {bonnet} from './ramonaDep.js'
import {cartouche,trays,dessert} from './ramonaTreats.js'
import {marvel as s,seating,cakes} from './ramonaSidePlan.js'

const ivory=0xf7ebd8,gold=0xc69c60,polish=0xdebc85,bronze=0x886342
const cove=0xe6d5bd,slate=0x303137,sea=0x357c79,berry=0xb23838
const coffeeMenu=()=>pic('107 coffee board',244,310,(g,w,h)=>{
 g.fillStyle='#faf2df';g.fillRect(0,0,w,h)
 g.strokeStyle='#ac8852';g.strokeRect(7,6,230,298)
 textFit(g,'Marvel Cake',w/2,35,192,26,'Fraunces',540,'#654b35',3)
 g.fillStyle='#d7b474';g.fillRect(45,56,154,2)
 const list=['COFFEE','Espresso','Cappuccino','Caffè Latte','Americano','Mocha','TEA','Earl Grey','Green Tea']
 for(let i=0;i<9;i++){
  const a=i===0||i===6
  textFit(g,list[i],w/2,76+i*26,182,a?14:16,a?'Sans':'Fraunces',a?630:510,a?'#aa7844':'#6f533a',a?9:1)
 }
})
const welcome=()=>pic('107 hours',134,137,(g,w,h)=>{
 g.fillStyle='#f1dab4';g.fillRect(0,0,w,h)
 textFit(g,'MARVEL CAKE',67,24,113,18,'Fraunces',650,'#705339',6)
 g.fillStyle='#9a8052';g.fillRect(22,43,90,2)
 textFit(g,'Patisserie',67,62,106,16,'Fraunces',560,'#684d35',1,true)
 textFit(g,'&  Café',67,85,94,14,'Fraunces',560,'#684d35',1,true)
 textFit(g,'PALO ALTO',67,114,105,12,'Sans',600,'#72562e',8)
})
function mat(f,l){
 f.flat(s.door,-.036,.419,1.757,.737,0x654430,M.FABRIC)
 const q=f.sub(s.door,.419)
 for(let k of [-1,1]){
  q.flat(0,-.035,k*.317,1.671,.012,slate)
  q.flat(k*.816,-.0356,0,.013,.633,slate)
 }
 if(l){
  q.flat(0,-.034,-.079,.761,.353,0xc0a573,M.SIGN,cartouche())
  q.flat(0,-.034,.184,1.028,.128,0xc89563,M.SIGN,wordmark())
 }
}
const wordmark=()=>pic('107 raised letters',618,86,(g,w,h)=>{
 textFit(g,'MARVEL CAKE',w/2,h/2,w-13,h-10,'Fraunces',640,'#fff',5)
})
// Low clipped box in a black pot, framing the outer chairs.
function topiary(f,l){
 f.pole(0,0,0,.391,.153,0x493f37,M.IRON,.188,12)
 f.pole(0,0,.383,.033,.194,0x645647,M.METAL,.194,14)
 f.pole(0,0,.414,.007,.181,0x3e291a,M.SOIL,.181,12)
 f.ball(0,.629,0,.242,0x456c31,M.MOSS,.274,.24,l===2?13:8)
 if(l===2){
  const R=rng(1007)
  for(let i=0;i<66;i++){
   const u=i*2.399,h=R.b(-.98,1),d=.221*Math.sqrt(1-h*h)
   f.ball(d*cos(u),.632+h*.255,d*sin(u),.03,tint(0x547937,R.b(.78,1.19)),M.MOSS,.037,.032,4)
  }
 }
}
export function sweetDoor(f,m,l,w){
 const bar=2.36,spring=2.756,q=m.sub(0,0,0,s.y),j=s.door,r=s.opening/2
 head(m,l,w,spring,.706,paper,.066,ivory,4.04)
 bonnet(f,w+.026,l,0x242531,.615,.632,2.845)
 swing(q.sub(j,0),l,null,s.opening,bar,paper,silver,1)
 glass(q,j,s.opening,bar+.049,spring-s.y,.004,.264)
 for(let a of [-1,1]){
  const left=a<0
  const W=w/2-a*j-r,x=j+a*(r+W/2)
  const v=q.sub(x,0)
  glass(v,0,W,left?.903:.287,spring-s.y,.003,.209)
  if(left){
   v.box(0,.592,0,W-.027,.649,.137,paper,M.MATTE)
   sign(v,0,.622,.072,.807,.401,cartouche(),bronze)
  }
  awningTile(v,W-.032,.251,l,sea)
  stile(q,l,a*(w/2-.039),.045,spring-s.y,.081,paper)
  stile(q,l,j+a*r,bar+.014,spring-s.y+.668,.078,paper)
  q.box(j+a*r,bar+.035,.014,.085,.075,.144,paper,M.METAL)
  if(l&&!left){
   sign(v,.143,1.922,.015,.744,.341,cartouche(),0xf8edda)
   sign(v,-.348,1.609,.018,.242,.246,welcome())
   v.disk(-.36,1.353,.024,.092,.092,paper,M.MATTE)
   sign(v,-.36,1.355,.027,.132,.103,'107',0x725634)
   v.box(-.439,.472,.017,.156,.153,.017,0x284593,M.METAL)
  }
 }
 q.box(0,spring-s.y,0,w,.067,.125,paper,M.METAL)
 q.flat(j,0,.092,s.opening,.246,0xbdb39d,M.TRAVERTINE)
 f.box(j,.134,-.101,s.opening,.052,.236,0xb59066,M.TRAVERTINE)
 // Slightly proud cast lettering, including the shadow against plaster.
 const marks=wordmark()
 for(let d of l?[0,.018,.033,.052,.069,.087]:[.051])sign(f,0,3.781+.182*d,d+.016,3.024,.341,marks,d>.068?0x987441:0x593a27)
 if(l){
  sign(f,0,2.936,.656,.259,.259,cartouche(false),polish)
  q.flat(j,.008,-.546,1.088,.863,0x684837,M.FABRIC)
  for(let x of [-.683,.662])can(q,x,.616,3.385,l,.064)
  mat(f.sub(0,0,0,s.y),l)
 }
 for(let a of [-1,1])topiary(f.sub(1.911*a,.291,0,.119),l)
}
export function sweetWindow(f,q,l,w){
 head(q,l,w,2.756,.674,paper,.079,ivory,4.085)
 const v=q.sub(0,0,0,s.y)
 bonnet(f,w+.036,l,0x282631,.636,.748,2.756)
 awningTile(v,w,.344,l,sea)
 glass(v,0,w-.058,.361,2.59,.003,.183)
 for(let a of [-1,1])stile(v,l,a*(w/2-.041),.347,2.607,.088,paper)
 v.box(0,2.593,0,w,.074,.139,paper,M.METAL)
 v.box(0,.359,-.073,w+.071,.061,.262,paper,M.TRAVERTINE)
 if(l)sign(v,0,1.736,.021,.943,.447,cartouche(),paper)
}
// The metal chairs outside have perforated backs. The salon chairs
// have the same near-oval frame, upholstered in a pale blue-grey.
const cane=()=>pic('107 rattan',149,164,(g,w,h)=>{
 g.translate(74,83)
 g.beginPath();g.ellipse(0,0,73,82,0,0,TAU);g.clip()
 g.fillStyle='#d4ba88'
 for(let i=-8;i<=8;i++)for(let j=-8;j<=8;j++){
  g.beginPath()
  g.ellipse(i*10+(j%2)*5,j*10,3.9,3.5,0,0,TAU);g.fill()
 }
})
function saloon(q,l,terrace){
 const c=terrace?slate:gold,d=terrace?0x393533:0x819497,h=.779
 q.ball(0,.429,0,.239,d,M.FABRIC,.065,.232,8)
 q.pole(0,0,.372,.039,.223,c,M.METAL,.228,10)
 for(let k of [-1,1]){
  q.pipe([k*.173,.004,.169],[k*.119,.421,.144],.016,c,M.METAL,.021,6)
  q.pipe([k*.167,.004,-.173],[k*.132,.613,-.201],.016,c,M.METAL,.023,6)
  if(l===2){
   q.pipe([k*.154,.182,-.161],[k*.148,.182,.141],.011,c,M.METAL,.011,5)
   for(let z of [.144,-.159])q.pole(k*.159,z,.121,.047,.019,polish,M.METAL,.019,6)
  }
 }
 if(terrace){
  q.disk(0,h,-.213,.199,.223,d,M.FABRIC,13)
  if(l===2)for(let z of [-.216,-.21])q.front(0,h,z,.393,.444,0xe4cc92,M.SIGN,cane())
 }else q.ball(0,h,-.214,.192,d,M.FABRIC,.213,.041,11)
 for(let z of [-.227,-.195])q.ring(0,h,z,.182,.203,.031,c,M.METAL,18,0,TAU)
 if(l===2){
  const p=i=>[.202*sin(i*TAU/18),h+.226*cos(i*TAU/18),-.211]
  for(let i=0;i<18;i++)q.pipe(p(i),p(i+1),.021,c,M.METAL,.021,5,false)
  q.ring(0,h,-.188,.167,.187,.009,polish,M.METAL,18,0,TAU)
 }
}
function roses(q,l,j){
 const R=rng(76+j)
 q.pole(0,0,0,.102,.054,gold,M.CHROME,.066,11)
 q.pole(0,0,.099,.01,.068,polish,M.METAL,.068,12)
 if(l<2)return
 for(let i=0;i<12;i++){
  const a=i*2.399,d=.093*Math.sqrt(i/12),h=.192-d*.392
  const x=d*sin(a),z=d*cos(a)
  q.pipe([x*.4,.101,z*.4],[x,h,z],.004,0x435427,M.MATTE)
  q.ball(x*.716,h-.026,z*.74,.033,0x556330,M.FABRIC,.017,.025,5)
  q.ball(x,h,z,.026,R.pick([berry,0xe47065,0xf9bfa1,0x992823]),M.FABRIC,.034,.028,5)
 }
}
function cafeTable(v,l,j){
 const terrace=j>=3,c=terrace?slate:gold,m=terrace?M.METAL:M.CHROME
 const h=.751
 v.pole(0,0,0,.036,.221,c,m,.218,13)
 v.pole(0,0,.032,.109,.186,c,m,.047,12)
 v.pole(0,0,.138,.561,.034,c,m,.034,10)
 v.pole(0,0,.694,.047,.333,c,m,.337,16)
 v.pole(0,0,.739,.012,.331,terrace?0x4b4540:paper,terrace?M.METAL:M.TRAVERTINE,.331,18)
 if(!l)return
 const q=v.sub(0,0,0,h)
 roses(q.sub(terrace?.015:.086,.062),l,j)
 if(!terrace){
  q.box(.187,.01,-.089,.127,.016,.143,gold,M.CHROME)
  q.pole(.187,-.089,.013,.318,.008,gold,M.CHROME)
  q.pole(.187,-.089,.304,.101,.086,polish,M.CHROME,.053,12)
  q.pole(.187,-.089,.295,.012,.079,0xffeaab,M.GLOW,.071,10)
 }
 if(j===0&&l===2||j===1||j===3){
  const u=q.sub(-.066,-.159,.284)
  u.pole(0,0,0,.012,.071,paper,M.TRAVERTINE,.091,12)
  u.pole(0,0,.012,.074,.038,ivory,M.MATTE,.062,12)
  u.pole(0,0,.085,.003,.052,0xbc8047,M.MATTE,.052,12)
  u.ball(.007,.088,0,.016,0xffefe1,M.MATTE,.003,.027,5)
  u.ring(.061,.054,0,.022,.018,.006,paper,M.MATTE,8,-pi*.52,pi*.52)
  dessert(q.sub(-.119,.026,-.479),l)
 }
}

function mold(v,w,h,c=gold,r=.017){
 for(let s of [-1,1]){
  v.box(0,s*h/2,0,w+r,r,.025,c,M.METAL)
  v.box(s*w/2,0,0,r,h,.025,c,M.METAL)
 }
}
function register(v,l){
 for(let i of [-1,1]){
  const q=v.sub(.179*i,0,-.17*i)
  tablet(q,0,.037,0,l,i>0?0:2)
  if(i>0){
   q.box(0,.191,-.021,.217,.064,.036,slate,M.METAL)
   sign(q,0,.068,.026,.108,.046,cartouche(),polish)
  }
 }
 v.box(.536,.084,-.078,.237,.157,.262,slate,M.METAL)
 v.box(.545,.157,-.041,.158,.012,.197,iron,M.METAL)
 v.box(.545,.199,-.046,.081,.083,.004,paper,M.MATTE)
}
function ribbonBox(f,c){
 f.box(0,.063,0,.221,.121,.203,c,M.MATTE)
 f.box(0,.115,0,.231,.034,.214,tint(c,.922),M.MATTE)
 for(let a of [0,pi/2]){
  const v=f.sub(0,0,a)
  v.box(0,.132,0,.024,.009,.238,gold,M.FABRIC)
  if(a===0)for(let s of [-1,1])v.ring(s*.029,.152,.003,.032,.014,.009,gold,M.METAL,8,0,TAU)
 }
 sign(f,0,.055,.103,.119,.064,cartouche(),gold)
}
function pastryBar(f,l){
 // Square bead molding and gilt inlay on the counter. The glass case
 // has clear sides so the first tray can be seen from the court.
 const q=f.sub(-.99,-3.384,-pi/2)
 body(q,0,0,0,6.124,.896,.922,ivory,l,paper)
 q.box(0,.061,.409,6.138,.083,.053,bronze,M.METAL)
 q.box(0,.851,.458,6.138,.029,.018,gold,M.METAL)
 for(let j=0;j<4;j++){
  let x=(j-1.5)*1.521
  mold(q.sub(x,.451,0,.468),1.448,.666)
  if(l){
   mold(q.sub(x,.455,0,.467),1.374,.584,cove,.032)
   if(j===1||j===3)sign(q,x,.468,.479,.711,.341,cartouche(),0xb18a51)
  }
 }
 const x=-.902,w=4.154,h=.491
 const u=q.sub(x,0,0,.922)
 for(let a of [-1,1]){
  const p=u.sub(a*w*.5,0,a*pi/2)
  glass(p,0,.792,0,h,0,.123)
  p.box(0,h,.002,.805,.014,.019,polish,M.METAL)
  p.box(.397,h/2,.005,.018,h,.021,gold,M.METAL)
 }
 glass(u,0,w,0,h,.387,.129)
 u.flat(0,h,0,w,.777,24<<16,78)
 u.box(0,h,.394,w,.012,.018,polish,M.METAL)
 u.box(0,.011,.389,w,.021,.026,gold,M.METAL)
 u.box(0,h,-.396,w,.016,.027,gold,M.METAL)
 if(!l)return
 trays(q,l)
 register(q.sub(1.786,0,0,.923),l)
 for(let i=0;i<2;i++)for(let j=0;j<2-i;j++)ribbonBox(q.sub(2.528+i*.245,.185,.081*cos(i+j),.924+.144*j),i?0xf3d2c8:ivory)
 q.pole(.467,-.192,.922,.393,.011,gold,M.METAL)
 q.pole(.467,-.192,1.288,.129,.111,gold,M.CHROME,.062,12)
 q.pole(.467,-.192,1.275,.018,.099,0xffdaa1,M.GLOW,.098,10)
}
function brewer(v,l){
 v.box(0,.248,.051,1.162,.458,.378,0x62594c,M.METAL)
 v.box(0,.303,.131,1.215,.092,.427,iron,M.METAL)
 v.box(0,.41,.161,1.253,.113,.431,silver,M.CHROME)
 v.box(0,.044,.282,1.211,.064,.351,silver,M.METAL)
 for(let k of [-1,0,1]){
  const q=v.sub(k*.397,.341)
  q.pole(0,0,.266,.077,.056,iron,M.CHROME,.094,9)
  q.pole(.019,.017,.233,.04,.013,silver,M.CHROME)
  q.pipe([-.011,.281,.022],[-.099,.285,.168],.015,iron,M.METAL,.022,6)
  q.pole(0,0,.099,.069,.037,ivory,M.MATTE,.056,10)
  if(l===2){
   q.front(0,.419,.04,.119,.04,0xa8dde2,M.GLOW)
   for(let i=0;i<4;i++)q.pole(-.079,.009,.472+.035*i,.085,.054,ivory,M.MATTE,.046,7)
  }
 }
 for(let s of [-1,1]){
  const p=v.sub(s*.863,.095)
  p.box(0,.169,0,.273,.338,.292,iron,M.METAL)
  p.pole(0,0,.324,.063,.069,silver,M.METAL,.097,10)
  p.pole(0,0,.387,.238,.072,0x5b3826,M.METAL,.139,10)
  p.pole(0,0,.62,.022,.142,iron,M.METAL,.144,10)
  p.box(0,.263,.171,.066,.117,.091,silver,M.CHROME)
 }
}
function marbleWall(v,l){
 v.box(0,1.691,-.137,6.258,3.714,.241,cove,M.MATTE)
 body(v,0,-.104,0,6.167,.371,.916,paper,l,ivory)
 if(!l)return
 for(let x of [-3.037,-1.269,.903,2.366,3.056]){
  v.box(x,1.749,.098,.138,1.661,.337,paper,M.MATTE)
  v.front(x,1.757,.269,.058,1.54,cove)
 }
 for(let h of [1.712,2.164,2.543]){
  v.box(0,h,.093,6.073,.045,.306,paper,M.MATTE)
  v.box(0,h+.002,.252,6.09,.019,.014,gold,M.METAL)
  v.box(0,h-.032,.19,6.061,.011,.015,0xffd698,M.GLOW)
 }
 // Trays, latte cups, gift packs, syrups and twin grinders.
 for(let i=0;i<9;i++){
  qBottles(v.sub(-2.851+.164*i,.129,0,1.738),i)
 }
 for(let i=0;i<5;i++)ribbonBox(v.sub(-2.729+i*.285,.111,0,2.187),i%2?0xf5d7ba:ivory)
 for(let i=0;i<3;i++){
  const q=v.sub(-2.686+i*.504,.147,0,.926)
  q.pole(0,0,0,.181,.176,paper,M.TRAVERTINE,.173,13)
  q.pole(0,0,.17,.02,.18,polish,M.METAL,.179,12)
  q.pole(0,0,.191,.063,.027,gold,M.CHROME)
 }
 brewer(v.sub(-.136,.027,0,.928),l)
 for(let i=0;i<3;i++)for(let j=0;j<4;j++)for(let k=0;k<3;k++){
  let x=-1.018+.141*(i+j*3),d=.068+.063*(j%2)
  v.pole(x,d,1.74+.051*k,.081,.045,paper,M.MATTE,.061,8)
  if(l>1)v.pole(x,d,1.812+.051*k,.011,.061,polish,M.METAL,.061,8)
 }
 for(let i=0;i<7;i++)qBottles(v.sub(1.086+i*.164,.087,0,2.189),4+i)
 sign(v,1.634,1.329,.144,.623,.737,coffeeMenu())
 sign(v,1.677,1.922,.118,.935,.268,'PÂTISSERIE',bronze,'Fraunces',560,8)
 for(let i=0;i<2;i++)v.box(2.747,.963+i*.403,.117,.479,.387,.317,silver,M.METAL)
 for(let i=0;i<4;i++){
  const u=v.sub(-2.208+i*1.494,.022)
  u.box(0,3.028,0,1.464,.895,.149,ivory,M.MATTE)
  if(l===2)mold(u.sub(0,.081,0,3.015),1.331,.767,cove,.031)
 }
}
function qBottles(q,i){
 const c=[0x994125,0xd3a159,0x746641,0xa98e69,0xe0c597][i%5]
 q.pole(0,0,0,.178,.053,c,M.METAL,.054,7)
 q.pole(0,0,.177,.063,.054,c,M.METAL,.021,7)
 q.pole(0,0,.234,.048,.022,gold,M.METAL,.023,7)
 q.front(0,.108,.054,.062,.083,paper)
}
function chandelier(f,l){
 f.pole(0,0,.697,.629,.014,gold,M.CHROME)
 f.pole(0,0,1.28,.03,.142,polish,M.METAL,.169,12)
 f.ball(0,.666,0,.096,polish,M.METAL,.192,.092)
 f.ball(0,.505,0,.034,gold,M.CHROME,.054,.033)
 for(let i=0;i<5;i++){
  const q=f.sub(0,0,i*TAU/5)
  q.pipe([0,.642,0],[.251,.504,0],.013,gold,M.CHROME,.016,5)
  q.pipe([.251,.504,0],[.368,.666,0],.016,gold,M.CHROME,.015,5)
  q.pole(.368,0,.622,.059,.037,polish,M.CHROME,.077,8)
  q.pole(.368,0,.675,.212,.103,0xffd895,M.GLOW,.061,9)
  if(l===2)q.ball(.261,.449,0,.019,ivory,M.CHROME,.072,.017,6)
 }
}
export function sweetRoom(b,l){
 const f=cakes(b),d=6.333,h=3.626
 // Continuous pale floor right up to the glass, under a lower ceiling.
 ceiling(f.sub(-.135,-3.405),l,4.546,d,h,0xd8c6b1,0xf8ead0,M.TRAVERTINE)
 const v=f.sub(-.132,-6.57)
 wall(v,h,4.54,0xf3e0ce)
 v.box(0,1.138,.063,4.488,.062,.102,ivory,M.TRAVERTINE)
 // A narrow back service door and a framed panel above the chair rail.
 v.box(-1.617,1.16,.123,.952,2.319,.137,0x8b6752,M.PLANK)
 v.box(-1.62,1.162,.201,.872,2.236,.063,0x674634,M.PLANK)
 v.box(-1.608,1.749,.239,.538,.564,.047,0x544332,M.WINDOW)
 v.box(-1.377,.882,.258,.279,.043,.058,gold,M.METAL)
 v.box(-1.54,2.77,.047,.722,.476,.053,cove,M.MATTE)
 for(let i=0;i<6;i++)v.front(-1.541,2.583+i*.073,.075,.667,.021,slate)
 if(l){
  mold(v.sub(.512,.049,0,2.172),2.229,1.557,cove,.066)
  sign(v,.511,2.207,.081,1.319,.665,cartouche(),0xac793f)
  for(let i=0;i<3;i++)mold(v.sub(-.616+i*1.031,.043,0,.606),.902,.721,cove,.029)
 }
 marbleWall(f.sub(-2.381,-3.382,-pi/2),l)
 pastryBar(f,l)
 seating(f,(p,j)=>cafeTable(p,l,j),(p,j)=>saloon(p,l,j>=3))
 if(!l)return
 chandelier(f.sub(.443,-4.893,0,2.341),l)
 for(let s of [-1,1]){
  const u=f.sub(-.133+s*2.158,-3.396)
  u.box(0,h-.091,0,.198,.173,6.267,cove,M.MATTE)
  u.box(-s*.067,h-.184,0,.227,.027,6.273,ivory,M.MATTE)
 }
 for(let i=0;i<4;i++)for(let x of [-1.366,.045,1.319])can(f,x,.899+i*1.386,h,l,i%2?.072:.056)
 f.box(-.415,h-.033,-6.122,.753,.079,.312,cove,M.METAL)
 if(l===2)for(let i=0;i<8;i++)f.flat(-.419,h-.074,-6.237+i*.036,.682,.013,0x806f5e)
}
