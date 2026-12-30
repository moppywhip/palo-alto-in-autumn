// Suite 77. The oak counter faces the long windows on Coastal Oak.
// Both sets of windows look into the same room.
import {M,pi,round,tint,rng,sin,cos} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {register} from './shopTill.js'
import {chalkMenu,bottleLabel} from './villagePeetsArt.js'
import {glass} from './display.js'
import {envelope} from './villageRoom.js'
import {peets as room,pendant77} from './villageCoastalPlan.js'
import {peetMark} from './villageCoastalWalk.js'
import {pinwheel} from './villageCoastalFloor.js'

const walnut=0x714129,oak=0x986039,honey=0xb07c46,braun=0x59331d,black=0x29211c,
 slate=0x393a35,white=0xfbefdb,cup=0xede2cd,taupe=0xa89074,ceramic=0xe3d4bc,
 steel=0xa9a49c,silver=0xcac7b7,bronze=0x986939,gold=0xedb959,dark=0x301e13

function panels(f,w,h,d,l,c=oak){
 f.box(0,h*.486,0,w,h*.968,d,c,M.PLANK)
 f.box(0,.042,0,w+.013,.081,d+.019,braun,M.PLANK)
 f.box(0,h-.034,0,w+.034,.066,d+.062,walnut,M.PLANK)
 if(l<2)return
 const n=Math.max(1,round(w/.669)),a=w/n
 for(let j=0;j<n;j++){
  const x=(j+.5-n*.5)*a
  f.front(x,h*.498,d*.5+.003,a-.066,h-.192,tint(c,.767),M.PLANK)
  f.box(x,h*.498,d*.5+.017,a-.097,h-.232,.024,c,M.PLANK,31)
  f.box(x,h*.498,d*.5+.033,a-.155,h-.299,.015,tint(c,1.05),M.PLANK,31)
 }
}
function coffee(q,l,tall=1){
 q.pole(0,0,.002,.146*tall,.038,cup,M.MATTE,.052,9)
 q.pole(0,0,.038*tall,.077*tall,.044,0xbe925b,M.MATTE,.05,9)
 q.pole(0,0,.145*tall,.018,.057,black,M.MATTE,.054,9)
 if(l===2)q.front(0,.079*tall,.049,.04,.047,0xffffff,M.SIGN,peetMark(true))
}
function tables(f,l){
 function table(q,cups){
  q.pole(0,0,.019,.022,.208,black,M.METAL,.173,8)
  q.pole(0,0,.041,.653,.036,black,M.METAL,.036,7)
  q.box(0,.729,0,.677,.071,.646,walnut,M.PLANK)
  q.flat(0,.769,0,.644,.615,honey,M.MAPLE)
  if(!l)return
  for(const k of [-1,1]){
   const seat=q.sub(k*(.518+.029*sin(q.z*3)),.047*sin(q.x*3+k),k*pi/2+.116*cos(q.z*3+k))
   seat.box(0,.443,0,.414,.045,.411,walnut,M.PLANK)
   for(let s of [-1,1]){
    seat.box(s*.166,.224,.175,.035,.441,.036,walnut,M.PLANK)
    seat.box(s*.166,.451,-.174,.036,.897,.041,walnut,M.PLANK)
   }
   for(let y of [.581,.72,.853])seat.box(0,y,-.168,.345,.067,.046,oak,M.PLANK)
   if(cups&&cups*k>0)coffee(q.sub(k*.166,.047,0,.771),l)
  }
 }
 for(let [j,z]of [-1.846,-3.458,-5.061].entries())table(f.sub(-6.857,z,pi/2+(j-1)*.058),j===1?-1:0)
 for(let [j,x]of [-2.837,-.753].entries())table(f.sub(x,-.817,j===0?-.085:.048),j===0?1:-1)
 if(l){
  const nook=f.sub(-6.858,-3.38,-.061,.769)
  nook.box(0,.009,0,.284,.016,.227,silver,M.METAL)
  for(let k=0;k<4;k++)nook.flat(0,.018, .067-k*.025,.243,.019,black,M.METAL)
  nook.beam([0,.008,.112],[0,.214,.154],.011,.284,silver,M.METAL)
  nook.disk(0,.136,.149,.017,.017,white,M.METAL,8)
  const pack=f.sub(-1.566,-.966,.037,.0)
  pack.box(0,.187,0,.14,.354,.29,0x4e634f,M.FABRIC)
  pack.box(0,.268,0,.148,.092,.306,0x635243,M.FABRIC)
 }
}
// Printed names are chosen from the packaged coffees also sold in the
// cafe. A paper seam and flattened foil fold catch light at the ends.
const roasts=['Major Dickason’s','Big Bang','House Blend','French Roast','Café Domingo']
const labels=['#855743','#307b82','#a66234','#685e79','#48765d']
function bag(q,i,l){
 const k=i%roasts.length,col=[0x64312b,0x286368,0x9c5325,0x6e5266,0x37704e][k]
 q.box(0,.103,0,.138,.197,.094,k%2?walnut:black,M.MATTE)
 q.box(0,.221,0,.151,.049,.037,col,M.FABRIC)
 if(l===2){
  q.box(0,.249,0,.153,.011,.053,taupe,M.METAL)
  q.front(0,.101,.049,.131,.179,0xffffff,M.SIGN,pic('77 • roast '+k,79,112,(c,w,h)=>{
   c.fillStyle='#241c19';c.fillRect(0,0,w,h)
   c.fillStyle=labels[k];c.fillRect(0,53,w,53)
   textFit(c,'Peet’s',39,23,66,24,'Fraunces',710,'#f5deb6',-2)
   textFit(c,'COFFEE',39,43,39,8,'Sans',720,'#e7bf84',7)
   textFit(c,roasts[k],39,73,73,19,'Fraunces',660,'#fff')
   textFit(c,'WHOLE BEAN',39,94,57,8,'Narrow',670,'#fbecd3',3)
  }))
 }
}
function shop(f,w,d,l,type=0){
 const high=type===1?1.329:2.039
 panels(f,w,.511,d,l)
 f.box(0,high*.5,-d*.377,w-.026,high,d*.167,walnut,M.PLANK)
 for(let k of [-1,1])f.box(k*(w/2-.024),high*.5,0,.05,high,d,braun,M.PLANK)
 const n=round((w-.183)/.167),bays=type===1?2:4,random=rng(w*1044)
 for(let j=0;j<=bays;j++){
  const y=.522+j*(high-.566)/bays
  f.box(0,y,.023,w,.045,d+.022,oak,M.PLANK)
  if(j===bays||!l)continue
  f.box(0,y+.284,-.076,w-.131,.018,.021,0xffcd8d,M.GLOW)
  for(let i=0;i<n;i++){
   if(random()<.081)continue
   const q=f.sub((i+(1-n)*.5)*(w-.107)/n,d*.5-random.b(.064,.113),random.b(-.116,.116),y+.024)
   if(j===1&&type===1){
    const c=[0xd83631,0x1c5655,0xefe1c4][i%3]
    q.pole(0,0,0,.151,.054,c,M.METAL,.065,9)
    q.pole(0,0,.152,.011,.067,ceramic,M.MATTE,.059,9)
    if(l===2)q.ring(.061,.087,0,.026,.04,.007,c,M.METAL,8,-pi/2,pi/2)
   }else bag(q,j*2+(i>>2)+(random()>.825?2:0),l)
   if(l===2&&i%3===1)q.front(0,-.018,.119,.092,.027,ceramic,M.MATTE)
  }
 }
}
function canister(p,i,l){
 p.pole(0,0,.002,.142,.046,i%2?0xe2d69b:0xe7e1bf,M.METAL,.046,7)
 p.pole(0,0,.144,.011,.048,bronze,M.CHROME,.048,7)
 if(l===2){
  p.front(0,.071,.046,.053,.071,0xffffff,M.SIGN,peetMark(true))
  p.pole(0,0,.017,.018,.047,i%3?0x637e49:0xc98235,M.MATTE,.048,7)
 }
}
function roundTable(q,l){
 // The box of red seasonal roasts sits on a taller black riser above
 // bags and tea tins. A lower basket faces the entry.
 q.pole(0,0,.003,.064,.449,black,M.METAL,.436,19)
 q.pole(0,0,.065,.738,.17,braun,M.PLANK,.176,12)
 q.pole(0,0,.787,.055,.521,honey,M.MAPLE,.521,23)
 q.pole(0,0,.714,.072,.448,walnut,M.PLANK,.471,18)
 q.box(.042,.946,.051,.565,.23,.352,slate,M.METAL)
 q.box(.042,1.069,.051,.617,.042,.451,black,M.METAL)
 q.box(0,1.411,-.063,.047,.664,.026,slate,M.METAL)
 q.box(0,1.636,-.066,.429,.313,.03,black,M.METAL)
 if(!l)return
 for(let a of [0,pi]){
  const p=q.sub(0,-.066,a)
  p.front(0,1.636,.021,.414,.297,0x852a23,M.MATTE)
  sign(p,0,1.638,.024,.371,.047,'PEET’S COFFEE',ceramic,'Sans',720,3)
  p.front(0,1.521,.023,.276,.006,0xe5c28a,M.METAL)
 }
 for(let j=0;j<4;j++){
  const p=q.sub((j-1.5)*.145+.039,.112, .024*cos(j*4),1.092)
  p.box(0,.105,0,.137,.211,.094,j===2?0x762426:0xab2430,M.METAL)
  p.box(0,.232,0,.14,.05,.048,0x901c27,M.FABRIC)
  p.front(0,.153,.049,.086,.093,0xffffff,M.SIGN,peetMark(true))
 }
 for(let j=0;j<13;j++){
  const p=q.sub(0,0,j*2*pi/13)
  if(j%3!==2)bag(p.sub(0,.359,.031*sin(j*2),.068),j,l)
  if(j%5===1)bag(p.sub(0,.403,0,.842),j,l)
  else canister(p.sub(0,.426,0,.842),j,l)
 }
 for(let i=0;i<3;i++)q.pole(0,0,.082+i*.052,.043,.465,0xb68855,M.PLANK,.462,19)
}
function stock(f,l){
 roundTable(f.sub(1.412,-2.719,1.641),l)
 shop(f.sub(7.343,-2.772,pi/2),4.406,.521,l)
 shop(f.sub(-7.223,-7.182,-pi/2),2.29,.739,l)
 shop(f.sub(3.954,-2.683),1.91,.706,l,1)
 shop(f.sub(5.816,-4.792),1.488,1.099,l,1)
 shop(f.sub(1.743,-.729,pi),1.709,.796,l,1)
 panels(f.sub(5.255,-.475,pi),2.758,.786,.604,l)
 panels(f.sub(-7.175,-.585),.786,1.047,.831,l)
 if(!l)return
 // Condiments by the corner window.
 const corner=f.sub(-7.177,-.585,-pi*.25,1.054)
 for(let j=-1;j<=1;j++){
  const u=corner.sub(j*.162,-.029)
  u.pole(0,0,0,.211,.066,steel,M.CHROME,.071,8)
  u.pole(0,0,.213,.037,.067,black,M.METAL,.062,7)
  u.box(0,.257,.046,.04,.015,.161,black,M.METAL)
  u.box(0,.099,.069,.058,.037,.013,white,M.METAL)
 }
 for(let j=0;j<13;j++)bag(f.sub(4.106+j*.166,-.365,j%5===3?0:pi,.798),j>>2,l)
 for(let j of [0,1,2]){
  const q=f.sub(1.534+j*.319,-.857,0,1.337)
  q.pole(0,0,0,.161,.068,steel,M.CHROME,.072,8)
  q.box(0,.18,.027,.157,.041,.162,black,M.METAL)
 }
 const rack=f.sub(3.95,-2.72)
 for(let s of [-1,1]){
  for(let k=0;k<3;k++)canister(rack.sub(s*(.456+.137*k),-.027,pi,1.33),k,l)
  const end=rack.sub(-s*.96,.046,s*pi/2)
  end.box(0,.956,0,.629,.741,.042,black,M.METAL)
  end.front(0,.956,.022,.582,.696,0x794830,M.MATTE)
  end.front(0,.956,.025,.458,.526,0xffffff,M.SIGN,peetMark(true))
 }
 rack.box(0,1.542,0,.744,.469,.031,black,M.PLANK)
 for(const a of [0,pi]){
  const q=rack.sub(0,0,a)
  q.front(0,1.542,.017,.709,.437,white,M.MATTE)
  sign(q,0,1.589,.021,.634,.121,'Small Batch',walnut,'Fraunces',580,0)
  sign(q,0,1.451,.023,.529,.062,'FRESH ROASTED',black,'Narrow',690,5)
 }
}

function roomFinish(f,l){
 envelope(f,room,(q,w,d)=>pinwheel(q,l,w,d),0xeadcc7,0xbeb7a8,0xf2e6d1,walnut)
 // Deep cross beam between the counter area and the higher ceiling.
 f.box(-.82,2.556,-5.359,13.56,.387,.253,walnut,M.PLANK)
 f.box(4.684,2.611,-4.36,.298,.269,8.583,oak,M.PLANK)
 for(const [j,x] of pendant77.entries()){
  f.pole(x,-5.901,2.411,.343,.011,dark,M.METAL,.009,6)
  f.pole(x,-5.901,2.38,.066,.036,bronze,M.METAL,.031,7)
  f.pole(x,-5.901,2.194,.194,.108,j===0||j===4?black:0xffdb90,j===0||j===4?M.METAL:M.GLOW,.038,7)
  f.pole(x,-5.901,2.179,.014,.11,bronze,M.METAL,.109,7)
  f.pole(x,-5.901,2.16,.022,.051,white,M.GLOW,.058,7)
 }
 if(!l)return
 for(let x of [-4.967,-.677,3.712,6.336])for(let z of [-1.13,-3.766]){
  f.pole(x,z,2.737,.014,.081,bronze,M.METAL,.084,8)
  f.pole(x,z,2.729,.01,.065,0xfff0d8,M.GLOW,.066,8)
 }
 for(let x of [-5.943,-1.745,2.189,5.679])f.pole(x,-7.318,2.722,.02,.078,0xfff8df,M.GLOW,.081,8)
}
function cakeShelf(q,l){
 const random=rng(32671)
 q.box(0,.49,-.152,1.6,.944,.569,black,M.METAL)
 q.box(0,.086,.144,1.602,.157,.462,slate,M.METAL)
 q.box(0,1.014,-.032,1.634,.086,.831,white,M.LIMESTONE)
 q.box(0,1.48,-.308,1.594,.859,.064,steel,M.METAL)
 q.box(0,1.878,-.008,1.636,.048,.696,slate,M.METAL)
 for(const s of [-1,1]){
  q.box(s*.786,.489,.12,.046,.851,.626,slate,M.METAL)
  q.box(s*.793,1.478,.306,.022,.85,.022,steel,M.METAL)
  glass(q.sub(s*.798,0,s*pi/2),0,.609,1.069,1.876,0,.093)
 }
 for(let k=0;k<3;k++){
  const y=1.091+k*.253,z=.123-k*.032
  q.box(0,y,0,1.59,.028,.639,steel,M.CHROME)
  q.box(0,y+.231,-.231,1.5,.023,.022,0xffdb9c,M.GLOW)
  if(!l)continue
  for(let j=0;j<4;j++){
   const t=q.sub((j-1.5)*.38,z,random.b(-.029,.029),y+.022)
   t.box(0,.019,-.067,.353,.032,.357,white,M.MATTE)
   for(let i=0;i<(l===2?4:2);i++){
    if(i&&random()<.213)continue
    const x=(i%2-.5)*.159+random.b(-.009,.009),d=.022-(i>>1)*.151
    if((j+k)%3===0){
     t.pole(x,d,.038,.058,.043,0x754127,M.FABRIC,.058,7)
     t.ball(x,.1,d,.059,j%2?0x924820:0xbd763b,M.MATTE,.039,.062,6)
     if(l===2)for(let k=0;k<5;k++)t.ball(x+.032*sin(k*1.269),.132,d+.03*cos(k*1.269),.009,0x53301f,M.MATTE,.007,.009,4)
    }else if((j+k)%3===1){
     t.box(x,.064,d,.12,.056,.119,0x9b5425,M.MATTE)
     t.box(x,.095,d,.116,.019,.111,j===1?0xfcdd96:0x5d331d,M.MATTE)
    }else{
     t.ball(x,.059,d,.075,0xc28548,M.MATTE,.041,.055,6)
     if(l===2)for(let s of [-1,0,1])t.ball(x+s*.027,.071,d,.024,s?0xd5984a:0xf1b56a,M.MATTE,.04,.059-s*s*.009,6)
    }
   }
   t.box(0,.01,.208,.118,.064,.009,black,M.METAL)
   if(l===2)t.front(0,.018,.215,.087,.014,cup,M.MATTE)
  }
 }
 glass(q,0,1.583,1.043,1.875,.319,.126)
 // Blue fridge under display glass with a projecting open lower lip.
 for(let r=0;r<2;r++){
  const y=.176+.365*r,z=.261-r*.101
  q.box(0,y-.026,z-.065,1.572,.049,.432,black,M.METAL)
  q.box(0,y+.046,z+.097,1.554,.136,.029,black,M.PLANK)
  q.box(0,y+.314,.153,1.46,.02,.034,0x818ae8,M.GLOW)
  q.box(0,y+.172,.075,1.536,.286,.024,0x485981,M.GLOW)
  if(!l)continue
  for(let i=0;i<12;i++){
   if(random()<.143)continue
   const k=r?[3,3,3,4,4,4,1,2,2,0,5,5][i]:[5,5,0,2,2,1,0,0,3,4,1,1][i]
   const x=(i-5.5)*.122,c=[0x674035,0x9a2e43,0xa89f5b,0x7790b3,0x829ca7,0xc39066][k]
   const h=k===3?.224:k===4?.209:k===1?.159:.179
   q.pole(x,z,.013+y,h,.047,c,M.METAL,.046,8)
   q.pole(x,z,.011+y+h,.034,.046,c,M.METAL,.022,8)
   q.pole(x,z,.046+y+h,.017,.026,k===4||k===3?white:black,M.METAL,.026,7)
   q.front(x,y+.143,z+.048,.077,.089,0xffffff,M.SIGN,bottleLabel(k))
   if(l===2&&i%2===1)q.front(x,y+.072,z+.113,.073,.03,cup,M.MATTE)
  }
 }
 if(l<2)return
 for(let i=-13;i<=13;i++)q.box(.051*i,.081,.378,.017,.102,.01,0x161a1b,M.METAL)
 // Three short baskets clip onto the lip of the cold case, leaving
 // the vent clear underneath. A few of the packets lean over the rim.
 for(let j=0;j<3;j++){
  const rack=q.sub(-.046+j*.296,.418,0,.188)
  rack.box(0,.003,0,.276,.011,.116,black,M.METAL)
  for(let s of [-1,1])rack.box(s*.134,.046,0,.008,.09,.116,slate,M.METAL)
  for(let y of [.029,.084])rack.box(0,y,.061,.275,.012,.009,black,M.METAL)
  for(let k=-2;k<=2;k++)rack.box(.056*k,.044,.061,.007,.086,.007,slate,M.METAL)
  for(let i=0;i<3;i++){
   const t=rack.sub((i-1)*.083,random.b(-.019,.017),random.b(-.285,.282))
   const h=random.b(.129,.166)
   t.box(0,h*.5,0,.071,h,.046,ceramic,M.FABRIC)
   t.box(0,h,.004,.075,.018,.023,cup,M.FABRIC)
   t.box(0,h*.621,.024,.058,.051,.004,[0x2f774e,0xa17645,0x5b4936][j],M.MATTE)
  }
 }
}
function grinder(q,l){
 q.box(0,.183,0,.221,.366,.32,black,M.METAL)
 q.box(0,.343,.127,.235,.138,.183,steel,M.METAL)
 q.box(0,.253,.191,.084,.046,.061,black,M.METAL)
 q.box(0,.021,.143,.236,.039,.299,silver,M.CHROME)
 q.pole(0,0,.367,.109,.065,walnut,M.METAL,.108,9)
 q.pole(0,0,.476,.221,.108,dark,M.MATTE,.118,9)
 q.pole(0,0,.697,.033,.123,black,M.METAL,.124,9)
 if(l===2)q.pole(0,0,.689,.018,.122,silver,M.CHROME,.122,9)
}
function espresso(q,l){
 q.box(0,.177,-.054,1.078,.343,.563,steel,M.METAL)
 q.box(0,.347,-.014,1.102,.239,.609,slate,M.METAL)
 q.box(0,.467,-.014,1.119,.064,.63,silver,M.CHROME)
 q.box(0,.088,.124,1.047,.168,.286,black,M.METAL)
 q.box(0,.029,.154,1.085,.054,.321,steel,M.CHROME)
 for(let j of [-1,0,1]){
  const t=q.sub(j*.328,.209)
  t.pole(0,0,.164,.109,.063,steel,M.CHROME,.061,8)
  t.pipe([0,.18,.008],[.118,.163,.119],.014,black,M.METAL,.02,5)
  t.box(0,.366,.084,.173,.053,.022,black,M.METAL)
  if(l===2)for(let k=-2;k<=2;k++)t.disk(k*.027,.369,.097,.009,.009,k===1?gold:white,M.GLOW,6)
 }
 for(let j=0;j<5;j++){
  for(let k=0;k<(l===2?3:1);k++)q.pole((j-2)*.163,.046,.5+k*.057,.089,.042,cup,M.MATTE,.055,8)
 }
}
function service(f,l){
 panels(f.sub(-3.816,-5.727),1.579,.955,.943,l)
 panels(f.sub(-4.533,-6.774,-pi/2),1.074,.874,.104,l)
 panels(f.sub(3.107,-5.939),7.139,1.014,.987,l)
 panels(f.sub(7.181,-7.161,pi/2),2.812,1.027,.899,l)
 cakeShelf(f.sub(-1.316,-5.89),l)
 panels(f.sub(-2.565,-5.956),.86,1.012,.963,l)
 f.box(-.466,1.192,-5.949,.039,.383,.924,steel,M.METAL)
 f.box(-2.138,1.192,-5.949,.043,.362,.918,steel,M.METAL)
 const rear=f.sub(0,-8.306)
 panels(rear.sub(3.205,0),6.796,.968,.702,l)
 panels(rear.sub(-2.247,0),2.593,.981,.688,l)
 panels(rear.sub(-4.761,.291),2.461,1.059,1.147,l)
 // A pass-through and warmer below the wood-framed menu boards.
 rear.box(-.415,.988,-.133,1.214,1.963,.066,slate,M.METAL)
 rear.box(-.43,1.066,.143,1.356,.072,.614,steel,M.CHROME)
 rear.box(-.439,1.589,-.065,1.129,.047,.189,steel,M.METAL)
 rear.box(-.446,1.921,-.052,1.288,.094,.175,steel,M.METAL)
 rear.box(-.443,1.862,-.003,1.191,.038,.033,0xf7f0d1,M.GLOW)
 for(let j of [-1,1])rear.box(-.449+j*.604,1.47,-.117,.074,.861,.413,silver,M.METAL)
 rear.box(-.151,2.593,-.148,8.037,.259,.432,walnut,M.PLANK)
 // Tiled wash at the preparation wall, behind the blackboards.
 if(l){
  rear.front(.034,1.754,-.306,11.927,1.537,0xe5dfd1,M.METAL)
  for(let j=0;j<11;j++)rear.front(.034,1.012+j*.144,-.303,11.887,.005,0xbab7ad,M.MATTE)
  for(let j=-38;j<40;j++)rear.front(j*.147,1.747,-.301,.005,1.511,0xbab7ad,M.MATTE)
  for(let j=0;j<8;j++){
   const x=-5.556+j%4*.437,y=1.292+(j>>2)*.488
   rear.box(x,y,.087,.427,.479,.197,tint(oak,j%2?1.004:.934),M.PLANK)
   rear.disk(x,y+.033,.188,.157,.156,black,M.MATTE,12)
   rear.box(x,y-.157,.212,.102,.038,.042,taupe,M.METAL)
  }
 }
 for(let j of [0,1]){
  const a=rear.sub(j?2.055:-2.657,-.198),w=j?3.512:2.817
  a.box(0,2.101,0,w+.093,.915,.11,walnut,M.PLANK)
  a.front(0,2.101,.061,w,.831,0xffffff,M.SIGN,chalkMenu(j))
  for(let k of [-1,1])a.box(k*w*.264,2.615,.078,.45,.057,.188,bronze,M.METAL)
 }
 if(!l)return
 // Accessible register on the left, beside the lower pickup counter.
 f.box(-2.833,.796,-5.422,.159,.157,.011,0x172e5d,M.METAL)
 f.front(-2.833,.796,-5.414,.14,.14,white,M.SIGN,pic('77 • accessible',56,56,c=>{
  c.fillStyle='#20365a'
  c.fillRect(0,0,56,56)
  c.strokeStyle=c.fillStyle='#ffeedb'
  c.beginPath();c.arc(22,9,5,0,2*pi);c.fill()
  c.lineWidth=4;c.lineCap='round'
  c.beginPath();c.arc(22,36,13,.341,4.24);c.stroke()
  c.beginPath();c.moveTo(23,16);c.lineTo(25,29);c.lineTo(37,29);c.lineTo(44,42);c.lineTo(49,40)
  c.moveTo(25,21);c.lineTo(36,21);c.stroke()
 }))
 for(const x of [-2.713,.379]){
  register(f.sub(x,-5.873,0,1.015),l,'Peet’s Coffee',braun,['House Blend','Americano','Latte','Cold brew','Matcha','Cappuccino'],.284)
  const basket=f.sub(x<0?-2.307:.927,-5.668,0,1.017)
  basket.box(0,.018,0,.309,.029,.236,black,M.METAL)
  for(let side of [-1,1])basket.box(0,.059,side*.103,.307,.047,.012,black,M.METAL)
  for(let i=0;i<6;i++){
   const p=basket.sub((i%3-1)*.089,.027-(i>>1)*.087,.099*cos(i*3))
   p.box(0,.104,0,.071,.149,.034,[0xa1321f,0xc48d27,0x286774,0x66482b][(x<0?i:i+1)%4],M.MATTE)
   p.box(0,.114,.02,.059,.047,.008,cup,M.MATTE)
  }
 }
 espresso(f.sub(3.792,-5.896,pi,1.019),l)
 for(let j of [-1,1])grinder(f.sub(3.799+j*.916,-5.876,pi,1.02),l)
 for(let i=0;i<3;i++)grinder(rear.sub(-5.419+i*.486,.538,0,1.066),l)
 for(let j=0;j<4;j++){
  const q=rear.sub(.697+j*.64,.041,.0,.974)
  q.box(0,.235,-.076,.423,.471,.323,slate,M.METAL)
  q.pole(0,.152,.008,.31,.137,steel,M.CHROME,.137,10)
  q.box(0,.364,.151,.313,.119,.262,black,M.METAL)
  q.box(0,.365,.287,.228,.055,.013,taupe,M.PLANK)
 }
 for(let [i,x] of [-4.111,-3.656,-3.444].entries())coffee(f.sub(x,-5.704+sin(i*7)*.126,.19*cos(i*4),.962),l,1+.11*sin(i*4))
 const glassLine=f.sub(3.816,-5.44)
 glass(glassLine,0,2.489,1.019,1.753,0,.102)
 for(let x of [-1.246,1.246])glassLine.box(x,1.372,.004,.014,.709,.019,steel,M.METAL)
 glassLine.box(0,1.75,0,2.503,.009,.019,steel,M.METAL)
 const bins=rear.sub(5.347,-.031)
 for(let j=0;j<2;j++)for(let i=-2;i<=2;i++){
  const x=i*.394,y=1.339+j*.471
  bins.box(x,y,0,.382,.464,.531,walnut,M.PLANK)
  bins.box(x,y,.269,.316,.352,.034,dark,M.PLANK)
  bins.box(x,y+.02,.299,.314,.074,.022,bronze,M.METAL)
  bins.box(x,y-.128,.304,.152,.023,.031,silver,M.CHROME)
 }
 for(let x of [1.66,5.76]){
  const q=f.sub(x,-5.96,0,1.021)
  q.box(0,.039,0,.827,.078,.488,black,M.METAL)
  for(let j=0;j<5;j++){
   const h=.19+j%3*.046
   q.pole((j-2)*.15,0,.078,h,.053,white,M.MATTE,.041,8)
   q.pole((j-2)*.15,0,.078+h,.024,.053,cup,M.MATTE,.056,8)
  }
 }
}
export function peetsStock(f,l){
 roomFinish(f,l)
 service(f,l)
 tables(f,l)
 stock(f,l)
}
