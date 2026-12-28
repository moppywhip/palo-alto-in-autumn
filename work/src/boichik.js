// Boichik Bagels, Suite 115. Enter beside the section of original post
// between the two glass bays. The blue band turns back to the register.
import {M,pi,cos,sin,tint,rng} from './palette.js'
import {sign} from './atlas.js'
import {glass} from './display.js'
import {bakeryDoor,bakeryRoom,bakeryScreen,bakeryCabinet,bakeryShelves} from './bakeryTools.js'
import {boichik as suite,pendants115} from './bakeryPlan.js'
import {clippings,rosettes,lettering,windowLogo,priceCard,guideCard} from './boichikArt.js'
import {mixingPlace,workHeight,reach} from './cooking.js'
import {dish} from './cookware.js'
import {wireRack,bagel} from './boichikRack.js'
const silver=0xa6a6a0,steel=0x686963,night=0x172037,ink=0x29292b,white=0xfcf9f0,porcelain=0xf5f0e7,
 oak=0xb27042,blue=0x1649a3,timber=0x958e80,navy=0x283859,H=2.778
function tile(f,l){
 // Use one tile period in both planes so the rosettes stay the same size
 // behind the counter and under the glass. Short cuts end under the case.
 const uv=rosettes(),w=7.783/14,d=5.794/10
 for(let j=0;j<10;j++)for(let i=0;i<14;i++)
  f.flat((i-6.5)*w,.002,-(j+.5)*d,w,d,white,M.SIGN,uv)
 if(!l)return
 for(let i=0;i<11;i++)for(let j=0;j<2;j++)
  f.front(-3.889+(i+.5)*w,.648+(j+.5)*d,-5.967,w,d,white,M.SIGN,uv)
}
function stanchion(f,l,h,angle=0){
 f.pole(0,0,.009,.022,.131,silver,M.METAL,.127,12)
 f.pole(0,0,.031,.018,.128,steel,M.CHROME,.042,11)
 f.pole(0,0,.043,.967,.026,silver,M.CHROME,.026,10)
 f.pole(0,0,.908,.119,.036,ink,M.METAL,.036,9)
 if(!h||!l)return
 const p=f.sub(0,0,angle),w=h===1?.23:.287,t=h===1?.311:.392,y=1.123+t/2
 p.pole(0,0,1.014,.164,.021,ink,M.METAL,.02,8)
 p.box(0,y,0,w+.024,t+.029,.025,ink,M.METAL)
 for(let q of [p,p.sub(0,0,pi)])q.front(0,y,.014,w,t,0xffffff,M.SIGN,h===1?guideCard():priceCard())
}
function mug(f,x,y,z,l,c){
 f.pole(x,z,y,.097,.041,c,M.MATTE,.044,11)
 if(!l)return
 f.pole(x,z,y+.097,.001,.038,0x514d4d,M.MATTE,.037,11)
 f.ring(x+.041,y+.052,z,.015,.025,.008,c,M.MATTE,10,-1.87,1.87)
 f.disk(x,y+.051,z+.044,.033,.033,navy,M.MATTE,13)
 f.disk(x,y+.051,z+.045,.011,.011,c,M.MATTE,10)
}
function showcase(f,l){
 const x=2.928,z=-.258
 glass(f,x,1.764,.154,2.407,.013,.195)
 f.box(x,.108,0,1.783,.182,.049,0xc3c5c0,M.METAL)
 f.box(2.945,.432,-.457,1.817,.492,.791,night,M.FABRIC)
 f.box(3.247,1.483,-.731,1.224,1.653,.082,navy,M.FABRIC)
 if(!l)return
 const r=rng(110)
 for(let j=0;j<2;j++){
  const x=3.222+j*.308,t=1.32-j*.203,q=f.sub(x,-.585,r.b(-.131,.127))
  q.box(0,t,0,.354,.417,.071,0xebd9ae,M.FABRIC)
  q.box(0,t-.193,.002,.357,.036,.076,0xbfa982,M.FABRIC)
  q.front(0,t,.039,.311,.324,0xffffff,M.SIGN,windowLogo())
  for(let k of [-1,1]){
   q.beam([k*.107,t+.141,.042],[k*.067,t+.409,-.02],.024,.006,0xe5d7b5,M.FABRIC)
   q.box(k*.107,t+.137,.04,.021,.064,.008,0xcdba8f,M.FABRIC)
  }
  q.box(0,t+.408,-.02,.149,.028,.01,0xe5d7b5,M.FABRIC)
 }
 for(let i=0;i<5;i++){
  const x=2.204+i*.307
  mug(f,x,.684,-.203+r.b(-.047,.012),l,white)
  if(i===1||i===4)mug(f,x+.098,.684,-.367,l,porcelain)
 }
 for(let y of [.977,1.479,1.924])bagel(f,2.895,y,-.416,r,-1,l,2.39,-.124)
 for(let x of [2.348,2.588]){
  f.ball(x,.839,-.515,.111,navy,M.FABRIC,.106,.114,13)
  f.ball(x,.834,-.451,.103,navy,M.FABRIC,.021,.133,9)
  f.disk(x,.887,-.411,.017,.023,white,M.MATTE,9)
 }
}
function elevation(f,v,l){
 const iron=tint(timber,.556)
 bakeryDoor(f,suite,l,false)
 for(let x of [-3.818,-.014,3.818]){
  f.box(x,1.279,0,x<-.11||x>0?.153:.216,2.559,.239,timber,M.PLANK)
  if(l)for(let h of [.127,2.334]){
   f.disk(x,h,.123,.015,.015,iron,M.METAL,7)
   f.box(x,h,.126,.028,.011,.008,steel,M.METAL)
  }
 }
 glass(f,-1.94,3.62,.157,2.415,.012,.187)
 f.box(-1.94,.107,0,3.638,.171,.056,0xc3c3c0,M.METAL)
 for(let x of [-2.532,-1.29])f.box(x,1.308,0,.017,2.23,.049,silver,M.METAL)
 f.box(0,2.642,-.003,7.791,.471,.322,timber,M.PLANK,15)
 f.box(0,2.453,.137,7.768,.074,.089,iron,M.PLANK)
 showcase(f,l)
 // Blue queue outside and at the register. Keep the arcade centre free.
 const q=f.sub(0,0,0,-.012)
 stanchion(q.sub(-3.544,.884),l)
 stanchion(q.sub(-.229,.884),l,1,.106)
 q.box(-1.8865,.962,.884,3.309,.057,.006,blue,M.FABRIC)
 stanchion(f.sub(-3.724,-1.637),l)
 stanchion(f.sub(-1.659,-1.637),l,2,-.164)
 f.box(-2.692,.961,-1.637,2.063,.059,.006,blue,M.FABRIC)
 if(l){
  sign(f,-.014,1.603,.123,.189,.119,'115',0x2a2725,'Serif',640,4)
  f.box(-.875,1.161,-.023,.169,.222,.043,porcelain,M.MATTE)
  sign(f,-.875,1.16,.017,.153,.052,'PICKUP',navy,'Sans',711,5)
  f.box(-1.059,1.647,.008,.443,.266,.024,white,M.MATTE)
  f.front(-1.059,1.697,.024,.408,.074,0xffffff,M.SIGN,lettering())
  sign(f,-1.059,1.593,.023,.354,.046,'PALO  ALTO',navy,'Sans',692,7)
  f.box(1.071,2.522,.232,.134,.128,.215,0x343532,M.METAL)
  f.disk(1.071,2.509,.342,.058,.059,0xffedc5,M.GLOW,13)
  f.flat(1.001,.009,-.574,1.821,.904,0x484748,M.FABRIC)
 }
 const u=1.301
 q.box(u,2.457,v.d+.149,2.279,.304,.049,0x47382f,M.PLANK)
 q.box(u,2.457,v.d+.181,2.244,.292,.031,0xe4d9bd,M.PLANK)
 q.front(u,2.447,v.d+.202,1.814,.269,0xffffff,M.SIGN,lettering())
 q.box(u+1.407,2.461,v.d+.157,.474,.266,.051,iron,M.PLANK)
 sign(q,u+1.407,2.462,v.d+.187,.377,.206,'115',0xe3d2ae,'Serif',600,13)
 if(!l)return
 for(let k of [-1,1]){
  const x=u+k*.716,z=v.d+.315
  q.pipe([x,2.62,z-.086],[x,2.679,z+.204],.012,ink,M.METAL,.011,6)
  q.pipe([x,2.675,z+.201],[x,2.605,z+.169],.034,iron,M.METAL,.065,10)
  q.pipe([x,2.616,z+.175],[x,2.603,z+.168],.044,0xffd492,M.GLOW,.046,9)
 }
 const blade=q.sub(2.993,1.228,pi/2)
 blade.pole(0,0,2.471,.335,.014,ink,M.METAL)
 blade.pipe([0,2.389,-.021],[0,2.389,.019],.207,navy,M.MATTE,.207,29,false)
 for(let s of [-1,1]){
  const r=rng(114)
  const p=blade.sub(0,.021*s,s<0?pi:0)
  p.ring(0,2.389,0,.067,.071,.14,0x233864,M.MATTE,30,0,pi*2)
  for(let j=0;j<32;j++){
   const a=j*pi/16,D=r.b(.098,.182)
   p.disk(D*cos(a),2.389+D*sin(a),.003,.009,.008,porcelain,M.MATTE,6)
  }
 }
}
function press(f,l){
 if(!l)return
 const q=f.sub(-3.886,-1.882,-pi/2)
 for(let [i,[x,y,w,h]] of [
  [-1.007,2.161,.782,.404],[-.142,2.161,.818,.404],[.797,2.158,.919,.397],
  [-.776,1.664,.69,.429],[.004,1.653,.381,.536],[.709,1.651,.507,.362],
  [-1.046,.997,.741,.714],[-.236,1.148,.384,.283],[.127,.971,.25,.336],
  [.594,.997,.352,.668],[1.116,1.071,.42,.51]
 ].entries()){
  const z=.031+(i%4)*.002
  q.box(x,y,z/2,w+.041,h+.041,z,0x241f1a,M.PLANK)
  q.front(x,y,z+.001,w,h,0xfff8f2,M.MATTE)
  q.front(x,y,z+.003,w-.016,h-.017,0xffffff,M.SIGN,clippings(i))
 }
}
function oakBar(f,w,l){
 f.box(0,.511,0,w,.753,.738,oak,M.PLANK)
 f.box(0,.071,0,w-.057,.138,.713,white,M.MATTE)
 f.box(0,.912,0,w+.032,.067,.811,porcelain,M.LIMESTONE)
 f.box(0,.949,0,w+.025,.012,.805,0xf9f8f3,M.LIMESTONE)
 if(!l)return
 const n=Math.round(w/.192)
 for(let i=1;i<n;i++){
  const x=w*(i/n-.5)
  f.box(x,.079,.359,.004,.14,.005,silver,M.MATTE)
  for(let y of [.238,.662])f.box(x,y,.37,.003,.231,.002,tint(oak,.743),M.PLANK,1)
 }
}
function freezer(f,l){
 const z=-3.741,x=-3.427,q=f.sub(x,z)
 q.box(0,1.172,-.387,.838,2.338,.702,white,M.METAL,62)
 q.box(0,.226,-.019,.844,.446,.117,0xebe9df,M.METAL)
 q.box(0,2.212,-.021,.844,.249,.123,white,M.METAL)
 q.front(0,2.213,.046,.755,.167,0xffffff,M.LIT,lettering())
 q.front(0,1.256,-.701,.821,1.757,0xb7c6be,M.MATTE)
 for(let k of [-1,1]){
  q.box(k*.396,1.243,-.026,.061,1.699,.143,0xf3eede,M.METAL)
  q.box(k*.355,1.25,-.003,.028,1.643,.049,ink,M.METAL)
  q.box(k*.342,1.239,-.116,.018,1.617,.039,0xe8fff6,M.GLOW)
 }
 glass(q,0,.689,.435,2.055,.014,.24)
 q.box(.321,1.279,.073,.042,.513,.081,silver,M.METAL)
 for(let [i,y]of [.477,.872,1.306,1.738].entries()){
  q.box(0,y,-.337,.727,.04,.538,white,M.METAL)
  if(!l)continue
  for(let j=-5;j<=5;j++)q.box(j*.061,y+.023,-.302,.004,.011,.501,steel,M.METAL)
  const r=rng(i+631)
  for(let j=-1;j<=1;j++){
   if(i===1&&j<1||i===2&&j<0||i===3&&j===1)continue
   const q=f.sub(x+j*.211+r.b(-.027,.027),z+r.b(-.323,-.214),r.b(-.164,.167),y+.021)
   const wrap=[0xeadbc2,0xe1d6bf,0xd7bda5,0xd6c59a][i]
   q.box(0,.134,0,.136,.226,.121,wrap,M.MATTE)
   q.pole(0,0,.23,.061,.081,porcelain,M.FABRIC,.028,7)
   q.pole(0,0,.288,.022,.021,navy,M.MATTE,.017,7)
   q.pole(0,0,.304,.043,.016,wrap,M.MATTE,.06,7)
   q.box(0,.137,.083,.131,.13,.015,0xfaf5e8,M.MATTE)
   q.front(0,.137,.092,.118,.118,0xffffff,M.SIGN,windowLogo())
   for(let n=0;n<3;n++)q.pole(0,0,n*.073,.067,.085,0xc69851,M.MATTE,.089,11)
  }
  sign(q,0,y-.002,-.063,.273,.039,['PLAIN','SESAME','EVERYTHING','MIXED'][i],navy)
 }
 if(l)for(let j=0;j<6;j++){
  q.box(0,.067+j*.062,.042,.747,.035,.021,0x7e837e,M.METAL)
  q.box(0,.089+j*.062,.059,.738,.016,.026,white,M.METAL)
 }
}

function back(f,l){
 bakeryCabinet(f.sub(-1.463,-5.669),2.914,.886,.467,silver,l)
 bakeryShelves(f.sub(-1.619,-5.914),l,2.361,11,1.73)
 bakeryCabinet(f.sub(3.521,-6.59,pi/2),4.133,workHeight,.577,0xa29e94,l)
 f.box(-.831,1.422,-6.031,6.119,2.836,.107,white,M.STUCCO)
 f.box(2.717,2.477,-6.024,1.118,.557,.134,porcelain,M.MATTE)
 f.box(3.604,1.414,-6.028,.591,2.795,.143,porcelain,M.MATTE)
 f.box(1.567,1.319,-9.164,.162,2.62,6.375,0xcfc5b4,M.MATTE)
 f.box(2.696,1.353,-12.131,2.386,2.763,.109,0xc5c3b9,M.STUCCO)
 f.box(-3.492,1.384,-5.137,.823,2.74,1.705,white,M.MATTE)
 for(let x of [2.264,3.283])f.box(x,1.107,-5.949,.07,2.227,.071,steel,M.METAL)
 if(!l)return
 // Scallion spread in the small metal bowl just beyond the doorway.
 const [x,z,a]=mixingPlace,p=f.sub(x,z,a,workHeight)
 dish(p,l,reach,0,.002,.274,silver)
 p.pole(reach,0,.052,.027,.086,porcelain,M.MATTE,.114,18)
 const random=rng(11531)
 for(let i=0;i<21;i++){
  const u=p.sub(reach,0,random()*2*pi,.08)
  u.box(random.b(.014,.108),0,0,.006,.003,.013,i%3?0x598e36:0x9bac48,M.MATTE)
 }
 // Equipment on the way into the bake room.
 const oven=f.sub(2.74,-11.802)
 oven.box(0,1.037,0,1.584,2.074,.662,silver,M.METAL)
 for(let j=0;j<4;j++){
  let y=.434+j*.407
  oven.box(0,y,.352,1.513,.354,.059,0x7e7d78,M.METAL)
  oven.box(0,y,.385,1.214,.243,.029,night,M.METAL)
  oven.front(0,y,.404,1.131,.094,j===2?0xfea34f:0x48352b,j===2?M.GLOW:M.MATTE)
  oven.box(0,y+.125,.442,1.363,.029,.076,silver,M.CHROME)
 }
 for(let j=0;j<3;j++){
  let q=f.sub(2.878,-7.563-j*1.199)
  q.box(0,H-.076,0,.361,.047,.979,silver,M.METAL)
  q.box(0,H-.103,0,.319,.019,.896,0xfff3dc,M.GLOW)
 }
 for(let j=0;j<2;j++){
  const q=f.sub(-1.29+j*.279,-5.633)
  q.pole(0,0,.889,.142,.11,ink,M.METAL,.112,9)
  q.pole(0,0,1.016,.372,.123,silver,M.CHROME,.129,12)
  q.pole(0,0,1.383,.035,.128,ink,M.METAL,.126,9)
  q.pole(0,.123,1.068,.063,.017,ink,M.METAL,.015,7)
 }
 for(let i=0;i<4;i++){
  f.pole(-.739+i*.137,-5.542,.887,.297-.043*i,.044,white,M.MATTE,.058,10)
  for(let k=0;k<7;k++)f.pole(-.739+i*.137,-5.542,1.148-.043*i-.026*k,.006,.059,0xccc5b2,M.MATTE,.059,8)
 }
 f.box(-2.667,1.316,-5.924,.237,.384,.039,0xe5b45e,M.PLANK)
 f.front(-2.667,1.32,-5.899,.197,.346,white,M.MATTE)
 f.box(-2.667,1.496,-5.886,.07,.055,.048,steel,M.CHROME)
 // Slicer, bag of rolls and side order equipment.
 const slicer=f.sub(.039,-5.693)
 slicer.box(0,.982,0,.569,.172,.431,steel,M.METAL)
 slicer.box(.071,1.128,0,.287,.279,.397,silver,M.CHROME)
 slicer.box(-.082,1.281,0,.37,.211,.365,white,M.METAL)
 slicer.box(-.102,1.262,.193,.214,.107,.031,ink,M.METAL)
 slicer.front(-.105,1.236,.212,.188,.019,silver,M.METAL)
 for(let i=0;i<6;i++){
  const x=3.247+(i%2)*.138,z=-1.239-Math.floor(i/2)*.216
  f.pole(x,z,.959,.137,.052,0xb6966f,M.MATTE,.057,7)
  f.pole(x,z,1.097,.012,.057,white,M.MATTE,.059,8)
 }
}
function dispatch(f,l){
 const q=f.sub(3.866,-2.829,pi/2)
 q.front(0,1.252,.009,3.818,1.156,0xede9dd,M.MATTE)
 if(!l)return
 for(let j=-3;j<=3;j++)q.front(j*3.802/7,1.475,.018,3.802/7,.553,0xffffff,M.SIGN,rosettes())
 bakeryShelves(q,l,3.375,12,1.734)
 q.box(-.728,1.076,.245,.437,.211,.324,0xbcb8a9,M.METAL)
 q.box(-.728,1.201,.192,.413,.054,.216,white,M.MATTE)
 for(let j=0;j<5;j++){
  const h=.396+j*.091,x=.687+.198*j
  q.box(x,1.034,.266,.193,.132,.148,0x76685a,M.PLANK)
  q.box(x,.973+h/2,.265,.164,h,.085,0xd5b083,M.PLANK)
  q.front(x,1.253,.313,.129,.121,0xffffff,M.SIGN,windowLogo())
 }
 const station=f.sub(2.907,-2.421,pi/2)
 for(let i=0;i<3;i++){
  const d=[.953,.514,-.416][i]
  const t=station.sub(d,0,(i-1)*.097,.955)
  if(i===2){
   t.box(0,.081,0,.247,.158,.171,steel,M.METAL)
   for(let j=0;j<4;j++)t.box(.006*j,.193,.001*j,.182,.127,.011,white,M.MATTE)
   continue
  }
  t.box(0,.138,0,.223,.273,.144,0xc99f6f,M.FABRIC)
  t.box(0,.27,0,.225,.021,.111,0x937650,M.FABRIC)
  t.box(0,.29,0,.201,.024,.06,0xe9c690,M.MATTE)
  t.front(0,.17,.073,.156,.159,0xffffff,M.SIGN,windowLogo())
  t.front(-.011,.053,.074,.087,.047,white,M.MATTE)
  sign(t,-.012,.055,.075,.051,.029,String(25+i),ink)
 }
 // The upright papers and little fridge notes at the register.
 const coupons=f.sub(-3.041,-4.873,-pi/2)
 for(let [i,[d,h]]of [[-.357,1.943],[-.278,1.516],[.169,1.724],[.112,1.203]].entries()){
  coupons.box(d,h,.028,.273,.332,.043,tint(silver,.734),M.PLANK)
  coupons.front(d,h,.052,.267,.324,porcelain,M.MATTE)
  coupons.front(d,h,.054,.24,.296,0xffffff,M.SIGN,i%2?priceCard():clippings(8+i%3))
 }
 for(let [j,[x,y]]of [[-2.841,2.049],[-2.847,1.629],[-2.656,2.425]].entries()){
  const q=f.sub(x,-4.495)
  q.box(0,y,0,.297,.362,.024,0xa19689,M.MATTE)
  q.front(0,y,.013,.286,.35,0xffffff,M.SIGN,j===1?clippings(10):priceCard())
  q.disk(-.07,y+.168,.017,.012,.011,0xb34b44,M.METAL,6)
 }
}
function till(f,l){
 oakBar(f.sub(.219,-4.224),6.364,l)
 oakBar(f.sub(2.934,-2.474,pi/2),2.612,l)
 bakeryScreen(f.sub(-1.943,-4.088,.131,.955),l)
 // Printed rack stands clear of the queue at the left end.
 f.box(-2.862,1.328,-4.679,.465,2.668,.237,0xf9f3eb,M.MATTE)
 f.front(-2.759,1.19,-4.555,.174,.229,0xffffff,M.SIGN,windowLogo())
 if(!l)return
 f.box(-2.672,1.021,-4.009,.221,.127,.119,0xe5cba7,M.PLANK)
 for(let j=0;j<3;j++){
  const x=-2.745+j*.074
  f.box(x,1.085,-4.022,.07,.197,.02,white,M.MATTE)
  f.front(x,1.141,-4.009,.066,.052,0xffffff,M.SIGN,windowLogo())
 }
 for(let j=0;j<3;j++)mug(f,-2.434,1.049+j*.096,-4.152,l,porcelain)
 f.box(-2.424,1.003,-4.148,.174,.091,.171,0xe1c49b,M.PLANK)
 const r=rng(11536)
 for(let id=0;id<3;id++){
  const q=f.sub(1.079+id*.307,-4.119,r.b(-.092,.063))
  q.box(0,1.094,0,.244,.285,.126,0xd6ac72,M.FABRIC)
  q.box(0,1.242,0,.244,.027,.133,0xc59f6c,M.MATTE)
  q.front(0,1.114,.065,.165,.177,0xffffff,M.SIGN,windowLogo())
 }
 f.box(.194,.981,-4.139,.997,.067,.339,0xb9a68e,M.PLANK)
 for(let j=0;j<8;j++){
  const x=-.182+.215*(j%4),z=-4.236+.149*Math.floor(j/4)
  if(j>4)continue
  f.pole(x,z,1.016,.091,.068,porcelain,M.MATTE,.073,10)
  f.pole(x,z,1.107,.014,.076,white,M.MATTE,.078,11)
  f.box(x,1.073,z+.072,.081,.049,.007,navy,M.MATTE)
  sign(f,x,1.073,z+.078,.077,.024,['LOX','PLAIN','TUNA','EGG','CHIVE'][j],white)
 }
 f.box(-.834,1.041,-4.051,.492,.156,.242,0xb49672,M.PLANK)
 for(let j=0;j<16;j++){
  const x=-.843+r.b(-.191,.182),z=-4.034+r.b(-.078,.075)
  const h=r.b(.031,.117)
  f.box(x,1.11+h/2,z,.086,h,.014,r.pick([white,0xe5a589,0xd9bc8b]),M.FABRIC)
 }
 const tips=f.sub(-1.481,-3.978)
 mug(tips,0,.955,.001,l,porcelain)
 tips.box(0,1.12,0,.107,.132,.013,white,M.MATTE)
 sign(tips,0,1.136,.008,.087,.035,'TIPS',ink,'Serif',670)
 for(let j=-1;j<2;j++){
  const q=f.sub(-1.228,-4.057+j*.114,j*.123,.955)
  q.pole(0,0,0,.084,.046,0xecc68a,M.MATTE,.047,11)
  q.pole(0,0,.084,.013,.049,navy,M.GLAZE,.049,11)
  q.front(0,.043,.049,.068,.043,0xffffff,M.SIGN,lettering())
 }
}
function lamps(f,l){
 for(let x of pendants115){
  const z=-3.721,y=2.162
  f.pole(x,z,y,.115,.208,ink,M.METAL,.155,12)
  f.pole(x,z,y+.113,.067,.157,ink,M.METAL,.061,12)
  f.pole(x,z,y+.171,.06,.051,ink,M.METAL,.051,12)
  f.pole(x,z,y+.217,H-y-.22,.009,ink,M.METAL,.008,5)
  f.pole(x,z,H-.039,.038,.069,ink,M.METAL,.071,11)
  f.pole(x,z,y-.004,.005,.196,0xffde94,M.GLOW,.196,12)
 }
 for(let x of [-2.968,2.927]){
  f.box(x,H-.041,-1.634,.031,.046,2.792,ink,M.METAL)
  if(l)for(let i=0;i<3;i++){
   const z=-.629-i*1.07
   f.pole(x,z,H-.167,.126,.054,ink,M.METAL,.053,9)
   f.pole(x,z,H-.169,.006,.044,0xffebc7,M.GLOW,.044,9)
  }
 }
 f.box(.161,H-.057,-5.045,3.879,.073,.194,white,M.METAL)
 f.box(.161,H-.096,-5.045,3.704,.013,.145,0xffefda,M.GLOW)
}
export function boichikRoom(f,v,l){
 bakeryRoom(f,v.w,suite.depth,H,0xe1dacc,porcelain,white)
 tile(f,l)
 elevation(f,v,l)
 press(f,l)
 freezer(f,l)
 back(f,l)
 till(f,l)
 wireRack(f.sub(1.278,-5.63,-.048),l)
 dispatch(f,l)
 lamps(f,l)
}
