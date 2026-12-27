// No. 170, between Vizavoo and Sprout. Back-of-house remains closed.
import {Frame} from './mesh.js'
import {M,pi,sin,cos,rng,tint} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {iron,paper,bronze,silver,shell,pane,reveal} from './millwork.js'
import {glazing,glass,entry,displayCase,tablet} from './display.js'
import {pots} from './garden.js'
import {machine,server,coffeeX as X,coffeeZ as Z,coffeeFloor as F} from './coffee.js'
const W=7.62,L=-2.466,R=2.692,back=-21.822,leaf=1.016
const ivory=0xf2eee5,putty=0xe4d9c4,cream=0xf9f5e4,neon=0xc9e6ff,lamp=0xffedcc
const umber=0x7a503b,stool=0xe6b321,oak=0xcc9059,slat=0xb07b4f,onyx=0x2b2724
export const coffeeFrame=(b,y=F)=>new Frame(b,X,Z,pi,y)
export const in170=(x,z)=>x>X-R&&x<X-L&&z>Z+.26&&z<Z-back

function marquee(q,l){
 const metal=0x775532
 q.box(0,3.082,1.136,W+.064,.329,2.616,ivory,1)
 q.box(0,3.221,2.464,W+.081,.572,.1,metal,17)
 for(let d of [-1,1]){
  q.box(d*3.791,3.214,1.129,.071,.574,2.628,metal,17)
  q.box(d*3.737,2.901,1.129,.041,.031,2.604,lamp,20)
  q.box(d*3.513,3.429,1.129,.067,.334,2.604,0x484440,17)
 }
 q.box(0,2.901,2.389,W,.037,.049,lamp,M.GLOW)
 const text=pic('future-coffee',498,41,(c,w,h)=>{
  textFit(c,'YUMMY FUTURE COFFEE',w/2,h/2,w-12,h-3,'Sans',848,'#fffefd',3)
 })
 for(let j=l?2:0;j>=0;j--)q.front(0,3.226-j*.006,2.573-.028*j,5.558,.399,j?onyx:cream,j?21:22,text)
 if(l)for(let j=-3;j<4;j++){
  let x=.83*j
  q.pipe([x,3.521,2.467],[x,3.722,2.467],.012,bronze,17)
  q.pipe([x,3.722,2.467],[x,3.722,2.782],.012,bronze,17)
  q.box(x,3.713,2.742,.119,.048,.171,metal,17)
  q.box(x,3.682,2.739,.096,.013,.112,lightHoney,20)
 }
}
const lightHoney=0xffd397
function upper(q,l){
 // White parapet. All three bands return down the party walls.
 q.box(0,6.955,-.715,W,1.991,1.451,ivory,1)
 q.box(0,7.941,-.715,W+.063,.083,1.551,putty,17)
 for(let d of [-1,1]){
  const v=q.sub(d*3.801,0)
  v.box(-d*.549,5.256,-.399,1.114,2.437,.843,ivory,1)
  if(l){
   v.box(-d*.795,5.137,.026,.049,3.367,.026,putty,17)
   v.box(-d*.795,5.902,-.021,.01,3.862,.154,0xccbaa4)
   if(d<0)v.pole(-.222*d,.062,3.231,4.55,.026,silver,17)
  }
 }
 q.box(0,3.719,-.71,W,1.439,1.458,ivory,1)
 q.box(0,5.269,-.39,5.456,1.793,.102,onyx)
 for(let i=-1;i<2;i++){
  let v=reveal(q,i*1.799,1.79,4.42,6.038,.141,putty)
  pane(v,0,1.801,4.437,6.02,i?1:2,0xafafa7,M.WINDOW,l,-.032,i?0:5.166,.049,0x63707a)
 }
 q.box(0,4.423,-.024,5.431,.057,.174,silver,17)
}
function words(){
 return pic('future-hours',206,266,(c,w,h)=>{
  let i=0
  for(let [s,y,v] of [
   ['STORE HOURS',29,19],['8AM TO 10PM',59,19],['DAILY',87,17],
   ['CASHLESS',133,20],['WHY SLOW',173,24],['DOWN?',201,24],['COFFEE  •  MATCHA',246,13]
  ])textFit(c,s,w/2,y,w-5,v,'Sans',i++<3?600:780,'#fffdf0',4)
 })
}
function vestibule(f,l){
 const k=0x2b2727,h=2.882
 f.box(-3.574,1.526,-.465,.486,3.099,1.074,ivory,1)
 f.box(3.241,1.532,-.356,1.138,3.076,.764,ivory,1)
 f.box(0,.123,-.146,W,.077,.459,stone,14)
 f.box(0,2.971,-.239,W,.167,.728,ivory,1)
 const g=f.sub(0,-.268)
 // A separate office door at the left of the paired storefront doors.
 g.box(-2.217,1.4,-1.074,2.501,2.963,.136,0x31343a,1)
 entry(g,-2.767,.011,1.116,h,k,l,'170 A',false,2.457)
 g.box(-1.913,1.413,-.663,.619,2.871,1.143,ivory,1)
 for(let d of [-1,1]){
  let edge=d>0?R:1.673
  glazing(g,d*(edge+leaf+.034)/2,edge-leaf-.034,.213,h,1,k,l,0,0,.047,.314)
  g.box(d*(edge+leaf)/2,.202,.032,edge-leaf,.173,.069,k,17)
 }
 // Closer and fixed transom remain above the leaves.
 g.box(0,2.487,.022,2.054,.087,.121,k,17)
 g.box(0,.179,.036,2.024,.037,.181,silver,17)
 glass(g,0,2.033,2.49,h,0,.384)
 sign(g,0,2.683,.081,.386,.216,'170',paper,'Sans',660,5)
 for(let d of [-1,1]){
  const hinge=g.sub(d*leaf,0),v=hinge.sub(-d*leaf/2,0),first=f.b.vi
  glazing(v,0,leaf-.061,.169,2.426,1,k,l,0,0,.039,.305)
  v.box(0,.229,0,leaf-.044,.111,.066,k,17)
  for(let s of [-1,1]){
   let x=-d*(leaf*.5-.116)
   v.pole(x,.116*s,.972,.513,.019,k,17)
   for(let y of [1.013,1.449])v.pipe([x,y,0],[x,y,s*.112],.017,k,17)
  }
  v.box(0,1.107,-.092,.961,.039,.037,k,17)
  const [x,,z]=hinge.p(0,0,0)
  for(let j=first;j<f.b.vi;j++){
   f.b.v[j*5+3]=d*(4096+x);f.b.v[j*5+4]=4096+z
  }
 }
 if(!l)return
 let v=g.sub(2.114,.038)
 sign(v,0,1.385,0,.604,.841,words())
 g.box(1.709,2.366,-.132,.509,.174,.024,0x30302f,17)
 sign(g,1.709,2.356,-.114,.474,.173,'OPEN',neon,'Sans',660,3,true)
 g.box(2.851,1.912,.311,.127,.253,.099,silver,17)
 g.box(2.851,1.916,.369,.085,.144,.039,lightHoney,20)
}
const stone=0xcebcac


function room(f,l){
 const floor=0xd0a17b
 f.box(-.297,-.042,-11.056,6.894,.082,21.77,0xecdcc8,M.TERRAZZO)
 f.box(1.774,.001,-11.911,1.991,.006,19.998,0xbe825e,M.MAPLE)
 f.box(-.067,3.137,-11.033,7.587,.391,21.927,ivory,1)
 f.box(2.833,1.502,-11.039,.281,3.04,22.051,0xf0dfc5,1)
 f.box(-3.573,1.591,-11.413,.159,3.212,22.552,onyx,1)
 f.box(0,1.59,back-.131,7.595,3.234,.275,0x423c3a,1)
 f.box(0,.057,back,6.633,.122,.156,0x645146,17)
 f.box(-.14,1.136,back+.037,1.09,2.211,.129,slate,17)
 f.box(-.19,1.14,back+.116,.925,2.101,.055,0x3c373a,M.MAPLE)
 f.box(-.534,1.112,back+.21,.161,.034,.124,silver,19)
 sign(f,-.154,2.437,back+.046,.357,.164,'EXIT',0xff6b4f,'Sans',661,1,true)
 f.box(-.287,2.792,-2.15,6.296,.24,4.082,cream,1)
 f.box(-1.744,1.406,-1.517,1.479,2.771,.341,ivory,1)
 // Vestibule wall and the side return showing the sign down the shop.
 f.box(-1.801,1.461,-2.669,1.527,2.937,2.092,0xf0eada,1)
 f.box(-2.366,1.467,-3.976,2.417,2.966,.635,0xede4d4,1)
 f.box(-1.202,1.467,-4.401,.307,2.951,.851,0xe7ddce,1)
 for(let i=0;i<18;i++){
  let z=-4.516-i*.984
  f.box(.053,2.919,z-.435,5.12,.07,.968,floor,M.MAPLE)
  f.box(.053,2.884,z-.444,5.196,.067,.041,0xf2dfbb,M.MAPLE)
  f.box(.053,2.85,z-.444,5.18,.008,.013,lamp,20)
 }
 for(let i=0;i<15;i++){
  let z=-.81-i*1.438,h=z< -4?2.804:2.644
  f.pole(.347,z,h,.049,.048,0x4c4639,17)
  f.pole(.347,z,h-.008,.014,.036,lamp,20)
  if(i%3===1)f.box(.95,h,z,.948,.018,.039,slate,17)
 }
 f.box(2.573,2.817,-11.27,.167,.046,20.928,lamp,20)
 f.box(2.655,.061,-11.616,.076,.137,20.39,slat,12)
 f.box(2.991,2.64,-.491,1.777,.233,.784,ivory,1)
 if(l){
  for(let i=0;i<6;i++)f.box(-1.029,1.96,-1.859-i*.312,.046,.022,.031,tint(oak,1.18))
  for(let i=0;i<15;i++)f.box(1.73,.0045,-2.981-i*1.21,1.87,.001,.011,0x935637,12)
  f.box(0,.006,-.764,1.968,.013,.977,0x665e52,M.FABRIC)
 }
}
const slate=0x47403b
function bamboo(f,s,l,n){
 f.box(0,.272,0,s,.508,.617,slat,M.MAPLE)
 f.box(0,.486,0,s+.041,.145,.658,oak,M.MAPLE)
 f.box(0,.547,0,s-.117,.054,.527,0x584439,M.SOIL)
 if(!l)return
 const r=rng(n)
 for(let j=0;j<8;j++){
  let x=r.b(-.4,.4)*s,z=r.b(-.183,.183),h=r.b(.211,1.557)
  let v=r.b(-.18,.182),c=r.pick([0x648638,0x527338,0x8a9c4d,0x3d6837])
  f.pipe([x,.569,z],[x+v,.569+h,z],.011,0x676b31,12,.0045,5)
  for(let k=1;k<=7;k++){
   let t=.43+k*.081,a=2.399*k+j
   let q=f.sub(x+v*t,z,a,.557+h*t)
   q.beam([0,0,0],[.126,.064,0],.007,.006,c,12)
   q.ball(.151,.077,0,.089,c,18,.016,.028,5)
   if(l===2)q.ball(.082,.062,.027,.073,tint(c,1.19),18,.013,.027,5)
  }
 }
}
const tables=[-3.192,-4.428,-5.764,-7.314,-8.641,-11.478,-12.776,-14.207,-16.972,-18.408,-20.066]
const laptop=[0,1,1,1,0,0,1,0,1,0,1]
const customers=[25,33,21,30,29,0,35,27,23,22,30]
const near=[0,0,24,27,0,29,0,33,25,0,28]
const stoolX=1.074
function refresh(q,i,l){
 const f=q.sub(.03,.194,pi*.468)
 f.pole(0,0,.719,.012,.083,0x654635,12)
 f.pole(0,0,.731,.121,.037,i%2?0xb1b670:0x925f4d,18,.045)
 f.pole(0,0,.846,.023,.047,cream,18)
 f.pole(0,0,.866,.085,.003,0x454544,18,.003,5)
 if(!l)return
 let v=q.sub(-.026,-.028,-pi/2)
 if(laptop[i]){
  v.box(0,.725,0,.292,.017,.213,0x8c8d8e,17)
  v.box(0,.734,-.018,.271,.012,.119,0x353635)
  v.box(0,.741,.063,.12,.003,.047,0x848488,17)
  v.box(0,.817,-.098,.291,.189,.014,i%2?0xbbbdc0:slate,17)
  v.front(0,.821,-.089,.274,.157,i%2?0x88bbee:0xdbdfdb,20)
  for(let d=0;d<6;d++)v.front(-.057,.764+d*.02,-.086,.106,.006,0x405264)
  v.sub(0,-.109,pi).disk(0,.816,0,.018,.018,cream,19)
 }else{
  v.pole(0,0,.713,.011,.073,0x333333,17)
  v.disk(0,.719,.038,.024,.006,ivory,17)
 }
}
function seating(f,l){
 for(let [y,a,b] of [[.471,-2.441,-9.29],[.471,-10.953,-14.859],[.455,-16.282,-20.93]]){
  let c=(a+b)/2
  f.box(2.353,.242,c,.648,.424,a-b,slat,M.MAPLE)
  f.box(2.379,y,c,.642,.089,a-b,0xca9059,M.FABRIC)
  f.box(2.613,.663,c,.133,.434,a-b,oak,M.FABRIC)
 }
 bamboo(f.sub(1.848,-1.163),1.478,l,917)
 bamboo(f.sub(1.743,-10.083),1.723,l,107)
 bamboo(f.sub(1.783,-15.596),1.727,l,411)
 for(let [i,z] of tables.entries()){
  const q=f.sub(1.679,z)
  q.pole(0,0,.009,.699,.087,slat,M.MAPLE,.097)
  q.pole(0,0,.015,.041,.236,slat,M.MAPLE)
  q.pole(0,0,.686,.039,.39,oak,M.MAPLE,.39,l===2?29:14)
  const v=f.sub(stoolX,z)
  v.box(0,.439,0,.347,.042,.342,i%3?oak:stool,M.MAPLE)
  for(let a of [-1,1])for(let d of [-1,1])v.beam([a*.186,.002,d*.171],[a*.12,.44,d*.117],.042,.031,stool,17)
  if(l===2){
   v.box(-.161,.583,0,.036,.245,.289,oak,M.MAPLE)
   v.box(-.167,.713,0,.036,.128,.304,slat,M.MAPLE)
   v.box(0,.183,0,.282,.025,.027,stool,17)
  }
  if(customers[i]||near[i])refresh(q,i,l)
 }
}


function menus(){
 return pic('future-hanging',471,231,(c,w,h)=>{
  c.fillStyle='#efeddd';c.fillRect(0,0,w,h)
  for(let i=0;i<3;i++){
   let x=79+i*155
   textFit(c,['COFFEE','MATCHA','TEA'][i],x,24,106,19,'Sans',760,'#222c33',1)
   for(let [j,t] of [['Espresso','Long black','Cappuccino','Flat white','Latte','Mocha','Cold brew'],['Ceremonial','Strawberry','Black sesame','Lavender','Oat matcha','Pistachio','Honey'],['Jasmine','Hojicha','Thai iced tea','Genmaicha','Oolong','Black tea','Lemon tea']][i].entries()){
    textFit(c,t,x,54+23*j,114,14,'Sans',490,'#5b483c')
   }
  }
 })
}
function counter(f,l){
 const v=f.sub(-1.383,-7.884,-pi/2)
 v.box(-.37,.389,0,5.725,.779,.834,slat,M.MAPLE)
 v.box(-.526,.229,.408,1.471,.446,.077,0xb5b8b5,17)
 v.box(-1.749,.937,0,2.997,.367,.838,oak,M.MAPLE)
 v.box(2.424,.964,0,.076,.446,.839,oak,M.MAPLE)
 v.box(-1.755,1.114,0,3.091,.042,.878,cream,M.STONE)
 v.box(2.424,1.165,0,.076,.056,.881,cream,M.STONE)
 v.box(.999,.724,0,2.779,.091,.885,slate,17)
 tablet(v,-2.279,.176,1.138,l)
 tablet(v,-1.883,.196,1.138,l,1)
 v.box(-2.61,1.251,.174,.137,.205,.076,onyx,17)
 sign(v,-2.61,1.279,.22,.118,.078,'ORDER',lightHoney,'Sans',650,1,true)
 if(l===2){
  for(let i=-15;i<=15;i++)v.box(.205*i,.379,.421,.004,.636,.005,0x835535)
  for(let x of [-1.331,-1.006,-.717])v.pole(x,0,1.138,.277,.087,0x594233,M.MAPLE,.107)
 }
 displayCase(v,1.076,0,2.646,.847,.789,.779,l,slate)
 glass(v,1.076,2.61,.791,1.613,.395,.177)
 if(l)for(let k=0;k<2;k++){
  let h=.808+.372*k
  for(let j=0;j<6;j++){
   let x=-.021+j*.439
   if(k){
    v.pole(x,.208,h,.024,.139,cream,M.STONE,.138,12)
    v.ball(x,h+.087,.208,.114,j%2?0xb67639:0xe5ac57,18,.056,.085,8)
    if(l===2){
     v.pole(x,-.115,h,.091,.078,0xd59d54,18,.101)
     v.pole(x,-.115,h+.091,.019,.108,0xffebd1)
     v.ball(x,h+.113,-.129,.031,0xbf3f2a)
    }
   }else for(let i=0;i<4;i++){
    let u=x-.143+.092*i
    v.pole(u,.178,h,.199,.041,[0xe1ba7e,0xbb953a,0x67804c,0x9fafb9,0xd7564a,0xb4bec7][j],17)
    v.pole(u,.178,h+.066,.079,.042,0xf8eedb,17)
    v.pole(u,.178,h+.193,.031,.028,slate,17)
   }
  }
 }
 // Shorter counter at the packing station. The cup is lowered to its
 // hidden shelf behind the glass case.
 f.box(-1.045,.556,-10.771,.117,1.113,.765,slat,M.MAPLE)
 f.box(-1.084,1.193,-10.799,.189,.188,.797,cream,14)
 f.box(-1.833,.453,-10.987,.711,.943,.293,slate,17)
 f.box(-1.862,.887,-11.038,.68,.062,.194,silver,17)
 f.box(-1.679,1.086,-10.815,.366,.398,.064,onyx,17)
 for(let x of [-1.087,1.216]){
  v.box(x,2.592,-1.084,1.556,.679,.097,paper,17)
  v.front(x,2.592,-1.032,1.489,.642,paper,21,menus())
 }
 v.box(.204,2.481,.131,6.072,.164,.217,paper,M.GLOW)
 for(let s of [-1,1])for(let dy of [-.141,.141])v.pipe([-2.984,2.481+dy,.13+s*.14],[3.34,2.481+dy,.13+s*.14],.008,iron,17)
 if(l)for(let j=-5;j<=5;j++){
  let x=j*.615+.136
  v.pole(x,.071,2.521,.481,.008,onyx,17)
  for(let d of [-1,1])v.box(x,2.486,.136+d*.147,.013,.293,.011,iron,17)
  v.box(x,2.344,.136,.019,.019,.287,iron,17)
 }
 let kitchen=f.sub(-2.997,-8.121,-pi/2)
 kitchen.box(0,.478,0,6.35,.949,.639,slate,17)
 kitchen.box(0,.952,0,6.35,.032,.737,silver,19)
 for(let x of [-2.14,-1.445,.749,1.351]){
  kitchen.pole(x,0,.958,.396,.169,0x504b41,17,.134)
  kitchen.pole(x,0,1.347,.038,.128,silver,19)
 }
 // The small colored wordmark faces the queue just before the register.
 const g=f.sub(-1.023,-2.816,-pi/2)
 sign(g,-.441,1.824,.011,.978,.276,'YUMMY',0x237055,'Sans',900,1,false,true)
 sign(g,.554,1.824,.011,1.096,.276,'FUTURE',0xc85a21,'Sans',900,1,false,true)
 g.box(.391,.538,.182,1.438,1.036,.34,0x998e82,M.METAL)
 for(let i of [-1,1]){
  let q=g.sub(.419+.319*i,.099)
  q.box(0,1.301,.131,.431,.316,.029,onyx,17)
  q.front(0,1.324,.149,.378,.224,paper,22,menus())
  q.box(0,1.115,.113,.052,.156,.047,silver,19)
 }
 f.box(-1.877,1.478,-17.879,2.873,3.011,.336,0xb6835f,M.MAPLE)
 f.box(-1.814,.549,-16.178,2.431,1.097,3.217,0x55504a,17)
 f.box(-1.797,1.064,-16.183,2.563,.129,3.241,0xb78156,M.MAPLE)
 f.box(-2.163,1.549,-17.049,1.692,.918,.881,0x463f3a,17)
 f.box(-2.117,1.849,-16.534,1.641,.269,.221,slate,17)
 f.box(-2.123,1.735,-16.422,1.567,.016,.04,lamp,20)
 f.box(-1.509,1.37,-19.884,2.106,2.742,4.041,0x584b43,1)
 pots(f,2.246,-21.177,rng(170),l,.831,0,0)
}
export function yummy(b,r,l){
 shell(b,r,l,putty,1,'S')
 const f=coffeeFrame(b,0),q=coffeeFrame(b)
 upper(f,l);vestibule(f,l);marquee(f,l)
 room(q,l);seating(q,l);counter(q,l)
 if(l)machine(q,l)
 else q.box(-1.835,.614,-12.791,1.984,1.227,3.459,slate,17)
}
export function walls170(g){
 const f=coffeeFrame(null)
 const rect=(x,z,w,d,r=.058)=>g.rect(f,x,z,w,d,r)
 // Closed sides and the separate office.
 rect(-2.965,-2.346,1.718,4.702)
 rect(-1.61,-2.771,1.218,2.969)
 rect(-1.474,-3.115,1.502,1.547)
 rect(-2.452,-7.962,2.985,6.446)
 rect(-2.342,-12.846,3.199,3.452)
 rect(-2.11,-16.122,3.062,3.338)
 rect(-2.162,-19.745,3.489,4.21)
 rect(0,-29.934,W,16.271)
 rect(3.227,-10.951,1.079,21.975)
 rect(-1.62,-.253,1.199,.149)
 rect(1.92,-.253,1.812,.149)
 for(let d of [-1,1])rect(d*leaf,.249,.159,1.189,.057)
 rect(1.848,-1.163,1.551,.744)
 rect(1.743,-10.083,1.788,.704)
 rect(1.783,-15.596,1.779,.718)
 rect(2.246,-21.177,.579,.611)
 for(let z of tables)rect(1.797,z,1.937,.802)
 for(let [z,w] of [[-6.081,7.119],[-12.896,4.05],[-18.592,4.33]])rect(1.903,z,1.921,w)
 rect(2.422,-6.023,.797,7.283)
 rect(2.422,-12.898,.798,3.998)
 rect(2.422,-18.602,.779,4.648)
}
export function queue170(at){
 let f=coffeeFrame(null)
 for(let i=0;i<tables.length;i++){
  const z=tables[i]
  if(customers[i])at(f,2.316,z,pi+.04,0,customers[i])
  if(near[i])at(f,stoolX,z,.071,0,near[i])
 }
 at(f,-2.146,-5.901,.038,1,47)
 at(f,-2.234,-8.518,.266,2,44)
 at(f,-.471,-5.543,3.237,1,28)
 at(f,-.496,-9.044,2.802,3,31)
 at(f,-.221,-3.129,3.052,3,26)
 at(f,X-server[0],Z-server[1],-pi/2,6,45)
}
