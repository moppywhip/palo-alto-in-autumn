// 138, Town & Country. The left counter serves the espresso bar, then
// the customer line turns past the chilled case to the pastry counter.
// Local +z looks through the doors to the table court.
import {M,TAU,pi,sin,cos,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {glass} from './display.js'
import {bakeryDoor,bakeryRoom,bakeryScreen,bakeryCabinet,bakeryShelves} from './bakeryTools.js'
import {manresa as suite,pendants138} from './bakeryPlan.js'
import {pastryPlace,workHeight} from './cooking.js'
import {tolix} from './bakeryStreet.js'
import {manresaType,manresaMark,packageLabel,printView,team} from './manresaArt.js'
import {displayTrays,levain,standLoaves,croissant} from './manresaPastry.js'
const H=3.025,white=0xf6f2e7,paper=0xfffaed,iron=0x2d2d2b,ink=0x222225,brass=0xd09756,
 brick=0xd74a24,navy=0x26313f,ash=0x787268,oak=0xa9612e,steel=0x91918d,silver=0xcacac5
function front(f,v,l){
 const dark=0x332f2d
 bakeryDoor(f,suite,l,true)
 const a=-4.234,b=1.849,w=(b-a)/3
 for(let i=0;i<=3;i++){
  const x=a+i*w
  f.box(x,1.176,-.035,.103,2.353,.179,dark,M.PLANK)
  if(!i)continue
  const u=x-w/2
  glass(f,u,w-.092,.558,2.314,-.013,.268)
  f.box(u,.264,-.023,w-.101,.531,.109,dark,M.PLANK)
  f.box(u,.532,-.027,w-.102,.084,.172,iron,M.PLANK)
  f.box(u,.318,-.091,w-.113,.561,.05,white,M.PLANK)
  if(!l)continue
  for(let j=0;j<18;j++)f.box(u-w*.443+j*(w-.235)/17,.336,-.118,.009,.517,.011,0xcfc5ae,M.PLANK)
  f.box(u,.604,-.116,w-.107,.038,.194,white,M.PLANK)
  f.box(u,.266,.038,w-.163,.381,.029,0x282624,M.PLANK)
  f.box(u,.564,.076,w-.123,.026,.038,ash,M.METAL)
 }
 f.box(4.069,1.172,-.048,.416,2.344,.159,0xa29583,M.PLANK)
 f.box(.002,2.752,-.015,8.573,.836,.244,0x927e6b,M.PLANK)
 f.box(-.985,2.326,-.039,6.563,.086,.222,dark,M.PLANK)
 f.box(2.879,2.437,-.058,1.961,.211,.173,iron,M.PLANK)
 f.flat(2.873,.008,-.821,1.932,1.38,0x383537,M.FABRIC)
 f.sub(2.873,-.821,pi).flat(0,.01,0,.782,.781,0xffffff,M.SIGN,manresaMark())
 const signX=-.942,beam=2.441,z=v.d
 // Pale rain-washed cap flush with the taller approach post.
 f.box(-.906,beam,z+.145,6.702,.296,.052,0x888377,M.PLANK)
 f.box(signX,beam,z+.174,3.205,.331,.059,0x3a3634,M.PLANK)
 f.box(signX,beam,z+.208,3.158,.307,.022,0xe9e1cb,M.PLANK)
 f.front(signX,beam,z+.221,2.922,.265,0xffffff,M.SIGN,manresaType())
 for(let i=0;i<3;i++){
  const x=.937+.165*(i-1)
  f.box(x,beam,z+.177,.155,.284,.046,0x3c3836,M.PLANK)
  sign(f,x,beam,z+.203,.126,.23,'138'[i],0xf0db94,'Serif',480)
  if(l)for(let t of [-1,1])f.disk(x,beam+.128*t,z+.203,.008,.007,steel,M.CHROME,7)
 }
 if(!l)return
 // Perpendicular shop marker on the joist.
 const u=f.sub(1.148,1.987,pi/2)
 u.box(0,2.284,0,.364,.366,.043,0xdec29f,M.PLANK)
 for(let s of [-1,1]){
  u.pole(s*.114,0,2.468,.373,.008,iron,M.METAL,.008,5)
  u.sub(0,s*.024,s<0?pi:0).front(0,2.286,0,.293,.291,0xffffff,M.SIGN,manresaMark())
 }
}
function surfaces(f,l){
 bakeryRoom(f,8.6,suite.depth,H,0x867769,white,0xe7dfd0)
 const r=rng(4003),dx=8.56/14,dz=7.803/13
 for(let i=0;i<14;i++)for(let j=0;j<13;j++){
  const x=(i-6.5)*dx,z=-(j+.5)*dz
  f.flat(x,.002,z,dx-.003,dz-.003,tint(0xb1a193,r.b(.959,1.049)),M.LIMESTONE)
 }
 f.box(0,2.821,-9.993,8.577,.721,12.257,white,M.MATTE)
 f.box(0,2.417,-4.69,8.554,.103,1.747,white,M.MATTE)
 f.box(0,2.387,-5.612,8.534,.187,.094,0xded6c7,M.METAL)
 for(let i=0;i<4;i++)f.box(i*2.189-3.262,2.978,-1.963,.136,.258,3.837,white,M.PLANK)
 if(l){
  const step=(8.544/4)
  for(let j=0;j<13;j++){
   const z=-.235-j*.293
   f.box(0,H-.015,z,8.536,.042,.289,tint(0xf9f6ec,r.b(.95,1.02)),M.PLANK,47)
   for(let i=-1;i<=1;i++)f.box(step*i,H-.041,z,.011,.014,.284,0xb7ac98,M.PLANK)
  }
  for(let i=-6;i<=6;i++)
   f.box(i*.643,2.457,-10.868,.018,.023,10.537,0xc6c3b7,M.METAL)
  for(let j=0;j<10;j++)
   f.box(0,2.458,-6.163-1.056*j,8.494,.022,.016,0xb1b3aa,M.METAL)
 }
}
function light(f,l){
 for(let z of pendants138){
  const x=-1.437,h=2.313
  f.pole(x,z,h+.132,H-h-.141,.009,0xb79878,M.METAL,.012,6)
  f.pole(x,z,H-.088,.05,.067,white,M.METAL,.067,11)
  f.pole(x,z,h,.163,.255,0x3a3531,M.METAL,.182,21,false)
  f.pole(x,z,h+.149,.024,.194,iron,M.METAL,.189,21)
  f.pole(x,z,h+.018,.105,.228,brass,M.GLAZE,.179,21,false)
  f.pole(x,z,h+.097,.019,.19,0xfcd38b,M.GLOW,.184,19)
  f.pole(x,z,h+.026,.075,.126,0xffe394,M.GLOW,.134,17)
  if(l)for(let k=0;k<3;k++){
   const p=f.sub(x,z,TAU*k/3-.287)
   p.beam([.26,h-.024,0],[.169,h+.136,0],.012,.023,brass,M.METAL)
  }
 }
 for(let x of [-3.441,-2.611,.819,2.604]){
  f.box(x,2.828,-1.94,.037,.029,3.666,white,M.METAL)
  for(let j=0;j<3;j++){
   const z=-.688-1.249*j
   f.pole(x,z,2.723,.119,.018,silver,M.METAL,.017,7)
   f.pipe([x,2.797,z],[x-.022,2.664,z+.023],.038,white,M.METAL,.047,9)
   f.pole(x-.022,z+.022,2.661,.013,.039,0xffebc4,M.GLOW,.038,9)
   if(l)f.box(x,2.906,z,.011,.169,.015,white,M.METAL)
  }
 }
 for(let i=0;i<8;i++){
  const x=(i-3.5)*1.054
  f.pole(x,-4.674,2.349,.021,.073,white,M.METAL,.074,12)
  f.pole(x,-4.674,2.346,.011,.06,0xffefcc,M.GLOW,.065,11)
 }
 for(let z of [-6.704,-9.123,-11.948])for(let x of [-2.328,.495,3.061]){
  f.box(x,2.429,z,1.257,.083,.251,white,M.METAL)
  f.box(x,2.381,z,1.153,.016,.199,0xffefda,M.GLOW)
 }
 f.sub(-4.182,-2.793,-pi/2).ring(0,2.46,0,.146,.087,.015,silver,M.METAL,13,pi,TAU)
 f.box(-4.224,2.439,-2.793,.081,.116,.166,silver,M.METAL)
 f.pipe([-4.182,2.462,-2.936],[-4.182,2.462,-2.649],.013,0xffebbb,M.GLOW,.013,9)
}
// Ribbed oak sits on a recessed steel toe and stops below the marble.
function flutes(q,w,l,d=.949){
 q.box(0,.063,0,w-.063,.121,d-.072,0x57524d,M.METAL)
 q.box(0,.516,0,w-.067,.823,d-.054,0x874620,M.PLANK)
 q.box(0,.94,0,w,.045,d,0xece7dd,M.LIMESTONE)
 if(!l)return
 const r=rng(w*131)
 for(let s of [0,-1,1]){
  const end=s!==0,W=end?d-.068:w-.062,n=Math.round(W/.038),p=q.sub(0,0,pi*s/2),z=(end?w:d)*.5-.032
  for(let j=0;j<n;j++){
   const x=W*((j+.5)/n-.5)
   p.box(x,.519,z+.013,W/n-.006,.803,.019,tint(0xb46a39,r.b(.829,1.163)),M.PLANK,1|4|8)
  }
 }
 q.box(0,.125,d*.5-.018,w-.052,.023,.024,steel,M.METAL)
}
function mosaics(q,w,l){
 const n=Math.round(w/.106),r=rng(w*313)
 q.front(0,1.552,0,w,1.434,0x3e4a50,M.MATTE)
 if(!l)return
 for(let i=0;i<n;i++)for(let j=0;j<5;j++){
  const x=w*((i+.5)/n-.5),y=.995+j*.282
  q.front(x,y,.0021+r()*.004,w/n-.004,.276,r.pick([0x20313d,0x202c3b,0x273340,0x2b3947,0x172633]),M.GLAZE)
 }
}
function bag(q,name,i,r){
 const x=.078,h=r.b(.199,.258),body=i===1?0x293442:i===2?0xd6572f:0xe5c39b
 q.box(0,h*.5,0,x*2,h,.091,body,M.MATTE)
 q.box(0,h+.004,-.003,x*1.998,.023,.097,tint(body,.785),M.MATTE)
 q.box(0,.015,.006,.166,.022,.103,tint(body,.861),M.MATTE)
 q.front(0,h*.499,.047,.132,h*.723,0xffffff,M.SIGN,packageLabel(name,i))
}
function merchandise(f,l){
 const q=f.sub(3.987,-3.806,pi/2),r=rng(8155)
 q.box(0,.964,-.247,2.267,1.911,.084,oak,M.PLANK)
 for(let k of [-1,1])q.box(k*1.161,.956,.003,.041,1.911,.565,oak,M.PLANK)
 for(let j=0;j<5;j++)q.box(0,.168+.413*j,0,2.313,.034,.523,oak,M.PLANK)
 if(!l)return
 const pantry=[['Granola',0],['Einkorn',2],['Waffle mix',1],['Almond',0],['Cookie mix',1]]
 for(let j=0;j<4;j++)for(let i=0;i<11;i++){
  const x=(i-5)*.2,y=.186+.413*j
  const idx=(Math.floor(i/4)+j*2)%5
  if(i===1&&j===2||i===7&&j===0)continue
  if(j===1&&i>5){
   for(let k of [0,1,2])q.pole(x,k*.111-.077,y,.185,.047,k===0?0x334835:0x6e7054,M.GLAZE,.046,10)
   for(let k of [0,1,2]){
    const p=q.sub(x,k*.111-.077)
    p.pole(0,0,y+.182,.058,.044,0x414e2c,M.GLAZE,.014,9)
    p.pole(0,0,y+.234,.077,.016,ink,M.METAL,.017,7)
    p.front(0,y+.103,.047,.067,.108,paper,M.MATTE)
    p.front(0,y+.117,.048,.061,.051,0xffffff,M.SIGN,manresaMark())
   }
   continue
  }
  const shelf=q.sub(x,.155-r()*.071,r.b(-.131,.117),y)
  bag(shelf,...pantry[idx],r)
  if(r()<.53)bag(q.sub(x+r.b(-.014,.014),-.107+r()*.069,r.b(-.144,.11),y),...pantry[idx],r)
  if(i%4===0){
   q.box(x,y-.035,.26,.134,.055,.014,paper,M.MATTE)
   sign(q,x,y-.034,.269,.119,.023,pantry[idx][0],iron,'Sans',560,1)
  }
 }
 // Delivery boxes on top do not obscure the white notice.
 for(let j=0;j<3;j++){
  const a=q.sub(.558+j*.079,-.047,j*.161,1.842+j*.084)
  a.box(0,.043,0,.459,.084,.306,0xe7c898,M.MATTE)
  a.front(0,.045,.154,.295,.051,0xffffff,M.SIGN,manresaType())
 }
 q.box(-.286,2.173,-.244,1.13,.319,.088,0x383739,M.PLANK)
 q.front(-.286,2.173,-.196,1.078,.27,paper,M.MATTE)
 sign(q,-.286,2.171,-.193,.982,.108,'PANTRY',navy,'Sans',631,12)
}

function espresso(q,l){
 const chrome=M.CHROME
 // Flat shelf over the group heads. The rounded rear faces the line.
 q.box(0,.192,0,1.139,.337,.528,ink,M.METAL)
 q.box(0,.413,.014,1.148,.033,.576,silver,chrome)
 q.box(0,.111,.263,1.136,.111,.119,silver,chrome)
 q.box(0,.243,.32,1.139,.126,.057,steel,M.METAL)
 q.box(0,.321,.323,1.133,.032,.068,ink,M.METAL)
 q.pipe([-.571,.351,.283],[.571,.351,.283],.082,silver,chrome,.082,l?16:8)
 q.pipe([-.571,.186,.27],[.571,.186,.27],.078,silver,chrome,.078,l?15:8)
 for(let j of [-1,1]){
  q.box(j*.491,.026,.021,.069,.049,.404,iron,M.METAL)
  q.box(j*.571,.235,.031,.017,.369,.571,steel,chrome)
  if(!l)continue
  q.pipe([j*.571,.151,-.093],[j*.588,.037,-.241],.011,silver,chrome,.012,8)
  q.box(j*.482,.069,-.302,.104,.041,.161,silver,chrome)
 }
 if(!l)return
 q.box(0,.186,.352,1.121,.035,.017,0xd9c092,M.METAL)
 for(let i=0;i<8;i++){
  const x=-.481+i*.135,z=.177,n=[10,9,11,8,3,6,7,6][i]
  const c=i<4?0xd94622:i===4?0xd3c2ad:navy
  const p=q.sub(x,z,.055*sin(i*1.671),.429)
  p.pole(0,0,0,.043,.046,c,M.MATTE,.052,12)
  for(let j=0;j<n;j++){
   const y=.032+j*.035
   p.pole(0,0,y,.032,.055,c,M.MATTE,.052,11)
   p.pole(0,0,y-.004,.005,.056,0xf6dec5,M.MATTE,.056,11)
  }
  const y=.031+n*.035
  p.pole(0,0,y,.054,.052,c,M.MATTE,.039,11)
  p.pole(0,0,y+.054,.005,.036,paper,M.MATTE,.035,11)
  if(i>4)p.front(0,y+.009,.055,.04,.04,0xffffff,M.SIGN,manresaMark())
 }
 for(let j=-1;j<=1;j++){
  q.box(j*.301,.333,-.25,.239,.084,.119,steel,M.CHROME)
  q.pole(j*.301,-.321,.173,.146,.053,silver,M.CHROME,.047,11)
  q.pipe([j*.301,.193,-.36],[j*.301-.057,.181,-.469],.019,ink,M.METAL,.014,7)
 }
}
function coffeePlant(q,k,l){
 const c=[0x9e5b31,0xc86e3e,0x984829][k]
 q.pole(0,0,0,.223,.108,c,M.MATTE,.146,10)
 q.pole(0,0,.215,.023,.151,tint(c,.78),M.MATTE,.153,10)
 q.pole(0,0,.238,.004,.14,0x463329,M.SOIL,.138,9)
 if(!l)return
 const r=rng(138+k)
 if(k===2){
  for(let j=0;j<4;j++){
   const u=q.sub(r.b(-.076,.067),r.b(-.089,.087))
   u.pole(0,0,.246,.497,.032,0x3c5847,M.MATTE,.017,6)
   for(let t=.287;t<.74;t+=.082)u.ball(.017*sin(t*6),t,.007,.042,0x305f40,M.MATTE,.073,.061,6)
  }
  return
 }
 for(let i=0;i<14;i++){
  const a=r.b(-.283,pi+.283),L=r.b(.094,.388),H=r.b(.103,.351)+(k?.183:0),dip=r.b(.167,k?.332:.752)
  const t=q.sub(0,0,a,.243)
  const rad=[0,.388,.824,1],alt=[0,H,H*.719,H-dip]
  for(let j=0;j<3;j++){
   const y=alt[j],Y=alt[j+1],x=L*rad[j],X=L*rad[j+1]
   const c=r.pick([0x406438,0x34461d,0x5a752e,0x2c5331]),w=k?.022:.049
   q.b.quad(t.p(x,y,-w),t.p(X,Y,-w*.539),t.p(X,Y+.011,w*.539),t.p(x,y+.007,w),c,M.MATTE)
   if(!k)t.ball(X,Y,0,.033,tint(c,1.05),M.MATTE,.043,.051,6)
  }
 }
}
function coffeeBack(f,l){
 const q=f.sub(-4.268,-2.447,-pi/2)
 mosaics(q,4.678,l)
 bakeryCabinet(q.sub(0,.347),4.572,.91,.71,steel,l)
 q.box(0,1.997,.174,4.633,.051,.341,oak,M.PLANK)
 q.front(0,2.431,.026,4.651,.844,0xf4eee3,M.MATTE)
 for(let k=0;k<3;k++)coffeePlant(q.sub([-1.517,.89,1.286][k],.181,0,2.023),k,l)
 if(!l)return
 const r=rng(515)
 // Shelf braces and the narrow end bay under the pass.
 for(let x of [-1.884,-.211,1.364,2.102])q.beam([x,1.806,.036],[x,1.97,.256],.017,.026,brass,M.METAL)
 for(let i=0;i<3;i++){
  const t=q.sub(1.684+i*.153,.211,0,2.023)
  t.box(0,.13,0,.141,.264,.127,paper,M.MATTE)
  t.front(0,.133,.066,.117,.172,0xffffff,M.SIGN,packageLabel('Oats',0))
 }
 for(let i=0;i<5;i++)bag(q.sub(-.886+.196*i,.193,r.b(-.094,.041),2.024),'Espresso',0,r)
 for(let i of [-1,1]){
  const u=q.sub((i===1?.429:-1.113),.067,i*.113,2.193)
  u.box(0,0,0,.395,.34,.023,0xe6d1b2,M.PLANK)
  u.front(0,0,.013,.373,.311,paper,M.MATTE)
  u.front(0,0,.014,.338,.25,0xffffff,M.SIGN,printView(i===1?1:0))
 }
 for(let x of [.854,1.597]){
  const m=q.sub(x,.429,0,.916)
  m.box(0,.154,0,.291,.307,.35,ink,M.METAL)
  m.box(0,.364,0,.307,.126,.332,steel,M.CHROME)
  m.pole(0,0,.426,.033,.063,ink,M.METAL,.067,10)
  m.pole(0,0,.457,.186,.061,0x5d4633,M.GLAZE,.132,11)
  m.pole(0,0,.641,.023,.14,ink,M.METAL,.141,11)
  m.front(0,.302,.18,.156,.103,0xa3c4c7,M.GLAZE)
  m.pole(0,.164,.117,.102,.031,silver,M.CHROME,.02,11)
  m.disk(0,.057,.181,.02,.021,brick,M.GLAZE,7)
  m.box(.169,.113,.152,.027,.189,.036,silver,M.CHROME)
 }
 for(let i=0;i<2;i++){
  const x=-.961+i*.286
  q.pole(x,.39,.92,.465,.127,steel,M.CHROME,.126,12)
  q.pole(x,.39,1.351,.087,.13,iron,M.METAL,.128,12)
  q.box(x,1.011,.524,.069,.121,.052,iron,M.METAL)
 }
 q.box(.192,1.196,.308,.471,.565,.395,iron,M.METAL)
 q.box(.099,1.635,.325,.498,.321,.065,0x242321,M.METAL)
 q.front(.099,1.633,.361,.452,.267,0x699db2,M.GLAZE)
 for(let j=0;j<5;j++)q.front(.008,1.715-j*.034,.363,.178-.012*j,.011,0x314751,M.MATTE)
 q.front(.192,1.324,.507,.351,.206,0x8caeb6,M.GLAZE)
 q.front(.192,1.324,.509,.29,.039,0x234245,M.MATTE)
 for(let i=0;i<6;i++)q.front(.073+i*.047,1.159,.509,.039,.044,silver,M.METAL)
 q.box(1.958,1.083,.409,.231,.333,.197,ink,M.METAL)
 for(let i=0;i<2;i++)bag(q.sub(-1.274-.196*i,.441,r.b(-.197,.087),.922),'Granola',2,r)
}
function coffee(f,l){
 // The counter runs perpendicular to the show window.
 const q=f.sub(-1.082,-2.854,-pi/2)
 flutes(q,4.339,l,.987)
 espresso(q.sub(-.764,-.049,0,.964),l)
 glass(q,-.982,1.783,.964,1.558,.401,.071)
 for(let x of [-1.882,-.093]){
  q.pole(x,.397,.97,.639,.014,steel,M.CHROME,.014,9)
  q.pole(x,.397,.967,.027,.038,silver,M.CHROME,.038,9)
 }
 const u=q.sub(.581,.263,-.017,.9625)
 u.box(0,.363,0,1.09,.667,.033,iron,M.PLANK)
 u.front(0,.36,.019,1.058,.636,0xffffff,M.SIGN,team())
 for(let i of [-1,1]){
  u.box(i*.413,.031,0,.064,.057,.313,0xc9a268,M.PLANK)
  u.box(i*.412,.339,-.031,.022,.532,.027,steel,M.METAL)
 }
 if(!l)return
 const holder=q.sub(-1.596,.115,0,.969)
 holder.box(0,.017,0,.279,.027,.206,oak,M.PLANK)
 for(let j=0;j<8;j++){
  const k=j*.013,s=holder.sub(.054-k,-.021+.009*sin(j*.416),0,.027)
  s.box(0,.225,0,.011,.448,.182,j%3===0?0xd2be9f:0xf2dfbe,M.MATTE)
 }
 holder.pole(-.196,-.013,0,.241,.068,white,M.GLAZE,.063,11)
 for(let j=0;j<9;j++)holder.pole(-.19+.031*cos(1.77*j),.039*sin(1.77*j),.153,.161+.007*j,.005,oak,M.MATTE,.006,6)
 q.pole(-1.326,.181,.966,.172,.049,paper,M.GLAZE,.061,11)
 q.pole(-1.326,.181,1.139,.039,.062,steel,M.CHROME,.021,9)
 q.pole(-1.326,.181,1.179,.021,.021,silver,M.CHROME,.011,6)
 q.box(1.582,.997,.138,.558,.069,.463,0x704f3c,M.PLANK)
 q.box(1.582,1.028,.138,.543,.023,.446,paper,M.MATTE)
 for(let x of [1.414,1.671]){
  q.pole(x,.148,1.039,.126,.044,0xf9e7ce,M.MATTE,.053,13)
  q.pole(x,.148,1.169,.026,.058,iron,M.METAL,.051,13)
  q.front(x,1.104,.201,.075,.073,0xffffff,M.SIGN,manresaMark())
 }
 q.box(1.565,1.227,-.118,.384,.368,.018,paper,M.MATTE)
 sign(q,1.565,1.336,-.106,.318,.044,'PICKUP',iron,'Sans',600,4)
}
function windowSeat(f,l){
 f.box(.011,.742,-.346,1.068,.044,.421,0xceb08a,M.PLANK)
 f.box(.008,.665,-.237,1.036,.123,.188,0xb88858,M.PLANK)
 for(let x of [-.386,.412])f.box(x,.321,-.216,.05,.653,.047,oak,M.PLANK)
 tolix(f.sub(.043,-.958),l)
 if(!l)return
 const q=f.sub(-.115,-.411,-.236,.765)
 q.pole(0,0,.001,.015,.084,steel,M.GLAZE,.108,14)
 q.pole(0,0,.016,.003,.107,white,M.MATTE,.107,14)
 croissant(q.sub(0,0,0,.02),l,rng(318))
 q.pole(.342,-.01,.005,.093,.049,white,M.GLAZE,.054,12)
 q.pole(.342,-.01,.098,.003,.046,0x674528,M.MATTE,.046,12)
 q.ball(.343,.102,-.013,.028,0xeecf9c,M.MATTE,.003,.034,11)
 q.box(-.232,.006,.023,.147,.011,.149,paper,M.MATTE)
 q.box(-.246,.017,.025,.011,.009,.136,silver,M.CHROME)
}

function chilled(f,l){
 const p=f.sub(-.003,-5.337)
 p.box(0,.158,0,1.141,.297,.779,ink,M.METAL)
 p.box(0,.304,.003,1.15,.046,.804,steel,M.CHROME)
 p.box(0,.756,-.368,1.079,.903,.088,iron,M.METAL)
 p.box(0,1.217,.008,1.164,.076,.802,silver,M.METAL)
 glass(p,0,1.118,.315,1.196,.381,.143)
 for(let i of [-1,1]){
  const q=p.sub(i*.56,0,i*pi/2)
  glass(q,0,.757,.316,1.206,0,.227)
  p.box(i*.552,.765,.389,.023,.849,.037,steel,M.CHROME)
  p.box(i*.493,.103,.373,.091,.052,.051,silver,M.CHROME)
 }
 if(!l)return
 const r=rng(3003)
 for(let j=0;j<3;j++){
  const y=.335+j*.295
  p.box(0,y,.005,1.084,.028,.656,0xedeee8,M.MATTE)
  p.box(0,y+.008,.339,1.093,.047,.017,steel,M.METAL)
  p.box(0,y+.247,.281,1.074,.012,.035,0xfff5ca,M.GLOW)
  const n=j===1?5:8
  for(let i=0;i<n;i++){
   if(i===1&&j===2)continue
   const x=((i+.5)/n-.5)*1.04,q=p.sub(x,.194-r()*.053,0,y+.016)
   if(j===0){
    const c=[0x89a741,0xffa334,0xbd552c][i%3]
    q.pole(0,0,0,.158,.043,c,M.GLAZE,.042,11)
    q.pole(0,0,.157,.033,.043,c,M.GLAZE,.019,11)
    q.pole(0,0,.186,.022,.021,silver,M.METAL,.021,9)
    q.front(0,.082,.043,.068,.087,paper,M.MATTE)
    sign(q,0,.083,.044,.053,.016,'JUICE',ink,'Sans',632)
   }else{
    const a=j===1?.092:.053
    q.pole(0,0,0,.091,a*.801,j===1?0xbeb09e:0xd49c71,M.MATTE,a,10)
    for(let k=0;k<9;k++){
     const u=k*2.43,t=r.b(.02,a*.76)
     const c=j===1?r.pick([0x7b9d3c,0x567437,0xb9ce78,0xcd865a]):r.pick([0xab3442,0x372a44,0xf4dbac])
     q.ball(t*sin(u),.099,t*cos(u),a*.278,c,M.MATTE,.023,a*.312,6)
    }
    q.pole(0,0,.123,.006,a,0xe7e1dc,M.GLAZE,a,10)
   }
  }
  p.front(-.317,y,.35,.311,.054,paper,M.MATTE)
  sign(p,-.317,y,.352,.287,.028,['Pressed juice','Caesar salad','Chia pudding'][j],ink,'Sans',641)
 }
 if(l===2)for(let i=0;i<19;i++)p.front(.3,.082+.009*i,.392,.302,.004,0x555451,M.METAL)
}
function pastry(f,l){
 const counter=f.sub(2.527,-5.469)
 flutes(counter,3.421,l,.948)
 f.box(.693,1.198,-5.436,.329,2.387,.879,white,M.MATTE)
 const casework=f.sub(1.834,-5.103)
 glass(casework,0,1.896,.961,1.599,0,.087)
 // The pastry glass has a flat polished top and steel corner clamps.
 casework.flat(0,1.601,-.403,1.913,.811,0x1a0000,78,[0,0,1,1])
 for(let i of [-1,1]){
  const u=casework.sub(i*.955,-.399,pi*i/2)
  glass(u,0,.808,.957,1.603,0,.15)
  casework.box(i*.953,1.291,-.003,.011,.654,.012,silver,M.METAL)
  casework.box(i*.953,1.608,-.398,.017,.024,.823,steel,M.CHROME)
  for(let k=0;k<2;k++)casework.box(i*.952,k?1.592:.973,0,.034,.047,.031,steel,M.CHROME)
 }
 casework.box(0,1.604,.004,1.904,.014,.012,0x808984,M.METAL)
 displayTrays(casework.sub(0,-.206,0,.962),l)
 const till=f.sub(3.259,-5.392,-.123,.966)
 bakeryScreen(till,l)
 till.box(0,.019,-.199,.37,.036,.274,iron,M.METAL)
 if(!l)return
 const tag=f.sub(3.745,-5.127,-.116,.965)
 tag.box(0,.134,0,.314,.263,.028,0xb18a61,M.PLANK)
 tag.front(0,.134,.015,.281,.239,0x263343,M.MATTE)
 for(let i=0;i<3;i++)
  sign(tag,0,.185-i*.048,.017,.242,.033,['HELLO','PALO','ALTO!'][i],white,'Sans',600,14)
 f.box(2.997,.987,-5.182,.208,.046,.179,silver,M.METAL)
 f.box(2.997,1.057,-5.182,.075,.108,.049,steel,M.METAL)
 f.box(2.997,1.127,-5.178,.206,.118,.052,paper,M.MATTE)
 f.front(2.997,1.128,-5.15,.191,.103,0xaccbd8,M.GLAZE)
 f.front(2.997,1.127,-5.147,.073,.018,0x39566e,M.MATTE)
 for(let i=0;i<3;i++){
  const p=f.sub(4.062-i*.01,-5.342,i*.041,.963+i*.11)
  p.box(0,.052,0,.298,.105,.279,paper,M.MATTE)
  p.front(0,.055,.141,.182,.049,0xffffff,M.SIGN,manresaType())
 }
}
function back(f,l){
 // The pass has a deep blue tiled rear wall. A second opening at the
 // right frames the white production room and the stack of sheet pans.
 f.box(-1.087,1.224,-7.971,6.318,2.434,.164,white,M.MATTE)
 f.box(3.974,1.219,-7.972,.629,2.437,.165,white,M.MATTE)
 f.box(2.873,2.325,-7.911,1.592,.24,.183,white,M.MATTE)
 f.box(-3.354,1.203,-5.233,1.803,2.394,.156,white,M.MATTE)
 mosaics(f.sub(-1.088,-7.876),6.324,l)
 mosaics(f.sub(3.985,-7.868),.591,l)
 bakeryCabinet(f.sub(1.026,-7.578),2.041,.896,.591,steel,l)
 bakeryCabinet(f.sub(-3.877,-6.469,-pi/2),2.025,.927,.633,steel,l)
 bakeryCabinet(f.sub(-.721,-6.958,pi/2),1.359,.852,.85,steel,l)
 const oven=f.sub(2.949,-12.038)
 oven.box(0,1.107,0,2.178,2.199,.946,steel,M.METAL)
 oven.box(0,2.303,-.079,2.309,.175,1.063,0x61615e,M.METAL)
 for(let y of [.497,1.07,1.645]){
  oven.box(-.143,y,.493,1.649,.527,.057,silver,M.METAL)
  oven.front(-.143,y,.524,1.494,.403,iron,M.GLAZE)
  oven.box(-.151,y+.163,.579,1.58,.044,.071,steel,M.CHROME)
  oven.front(.824,y,.475,.188,.216,ink,M.MATTE)
  oven.front(.821,y+.043,.478,.129,.068,0xc78044,M.GLOW)
 }
 bakeryCabinet(f.sub(-.851,-10.672),4.51,.891,1.32,steel,l)
 bakeryShelves(f.sub(.045,-14.289),l,6.455,21)
 const r=rng(7102)
 if(!l)return
 for(let i=0;i<12;i++){
  const p=f.sub(-2.429+.353*i,-10.072-r.b(.09,.601),r()*.552,.891)
  p.ball(0,.034,0,.105,0xf5dbac,M.MATTE,.065,.137,7)
 }
 // The bottom of the cylinder passes 43 mm above the marble.
 const [x,z,a]=pastryPlace,dough=f.sub(x,z,a,workHeight)
 f.box(-.73,(.852+workHeight)/2,-6.923,.811,workHeight-.852,1.145,0xe8dcce,M.LIMESTONE)
 dough.box(.523,.018,0,.313,.036,.328,0xc49867,M.PLANK)
 dough.ball(.512,.035,0,.144,0xfce6c2,M.MATTE,.008,.129,17)
 f.pole(-.502,-7.217,workHeight,.037,.061,silver,M.CHROME,.148,13)
 f.pole(-.502,-7.217,workHeight+.037,.064,.141,silver,M.CHROME,.164,13)
 f.pole(-.502,-7.217,workHeight+.101,.003,.157,0xf0dca4,M.MATTE,.159,13)
 const fire=f.sub(3.982,-7.726)
 fire.pole(0,0,.536,.406,.09,0xaa2e21,M.GLAZE,.092,12)
 fire.pole(0,0,.937,.042,.091,0xbb3022,M.METAL,.046,10)
 fire.pole(0,0,.962,.081,.024,steel,M.CHROME,.024,8)
 fire.box(.042,1.037,0,.184,.026,.04,iron,M.METAL)
 fire.box(0,1.809,-.114,.211,.252,.018,0x8f3429,M.MATTE)
 fire.pipe([-.112,.967,.019],[-.105,.444,.031],.011,iron,M.MATTE,.014,6)
 fire.front(0,.776,.095,.111,.159,paper,M.MATTE)
 fire.front(0,.776,.096,.093,.036,brick,M.MATTE)
 sign(fire,0,1.807,-.101,.176,.046,'FIRE',white,'Sans',650,4)
 for(let y of [.933,1.451,1.921]){
  f.box(.869,y,-7.571,2.51,.044,.531,0xb4743d,M.PLANK)
  for(let k of [-1,1])f.box(.866+k*1.161,y+.026,-7.334,.038,.043,.063,brass,M.METAL)
 }
 for(let k of [-1,1])f.pole(.867+1.163*k,-7.343,.925,1.544,.014,brass,M.METAL,.015,8)
 for(let i=0;i<8;i++){
  const c=i<2?0xea9054:0x44668c,w=.261,p=f.sub(.876+(i-3.5)*.296,-7.477)
  for(let layer=0;layer<2;layer++){
   const t=p.sub(0,-.014*layer,.024*sin(i*29)*layer,1.944+layer*.125)
   t.box(0,.061,0,w,.12,.282,c,M.MATTE)
   t.box(0,.11,0,w+.007,.026,.287,layer?0xe0c294:0xb78f59,M.MATTE)
   t.front(0,.064,.144,.193,.033,0xffffff,M.SIGN,manresaType())
  }
 }
 for(let i=0;i<6;i++){
  const x=.528+i*.262,z=-7.514+r.b(-.039,.071)
  if(i!==1)levain(f.sub(x,z,1.431+r()*.171,.959),l,r,i%2===0)
  if(i!==2){
   levain(f.sub(x-.13,z,.797+r()*.77,1.476),l,r,i%3===0)
   if(i<2||i>4)levain(f.sub(x-.13,z,1.521+r()*.39,1.562),l,r,true)
  }
 }
 standLoaves(f.sub(.062,-7.572,0,.959),l)
 for(let x of [-3.131,-2.382]){
  const t=f.sub(x,-7.509)
  t.box(0,1.13,0,.652,1.997,.546,steel,M.METAL)
  t.box(0,1.465,.291,.584,.791,.101,0x454648,M.METAL)
  t.front(0,1.473,.345,.542,.372,0x303236,M.GLAZE)
  t.box(0,.7,.287,.539,.634,.044,0xbabdbe,M.METAL)
  for(let j=0;j<4;j++)t.pole(.229,.321,1.061+.157*j,.064,.022,silver,M.CHROME,.021,6)
 }
}
export function manresaRoom(f,v,l){
 surfaces(f,l)
 front(f,v,l)
 light(f,l)
 coffeeBack(f,l)
 coffee(f,l)
 windowSeat(f,l)
 pastry(f,l)
 chilled(f,l)
 merchandise(f,l)
 back(f,l)
}
