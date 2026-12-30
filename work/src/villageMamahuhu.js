// Mamahuhu, suite 75. Side kiosks lead to the order counter and the
// open pass. The two runs of banquettes face across the central aisle.
import {M,pi,cos,sin,tint} from './palette.js'
import {sign} from './atlas.js'
import {register} from './shopTill.js'
import {envelope} from './villageRoom.js'
import {mamahuhu as room,pendant75} from './villageCoastalPlan.js'
import {jade} from './villageCoastalWalk.js'
import {claySquares} from './villageCoastalFloor.js'
import {gardenPaper,colorPrint,menu75} from './villageMamahuhuArt.js'

const white=0xf7ecdc,paint=0xfde9de,oak=0xdba269,rice=0xf9eed9,ink=0x272827,
 brass=0xe0aa41,flame=0xd96b51,wine=0x873029,green=0x125748,sea=0x10393d,
 steel=0xacaba1,silver=0xe7e2d2,charcoal=0x40433d,saffron=0xe49d39

function floor(f,l){
 envelope(f,room,(q,w,d,i)=>{
  if(i)q.flat(0,0,-d*.5,w,d,0xc17d61,M.STONE)
  else claySquares(q,l,w,d)
 },paint,wine,white,0xe6d1bf)
 if(!l)return
 for(let j=0;j<10;j++){
  f.box(-4.023+j*.894,2.681,-4.021,.114,.154,8.038,white,M.PLANK)
  if(l===2&&j<9)for(let k=1;k<=7;k++)f.box(-4.023+j*.894+k*.112,2.747,-4.021,.006,.011,8.038,0xd5bda5,M.PLANK,32)
 }
 f.box(0,2.526,-4.479,8.498,.236,.217,white,M.PLANK)
 f.box(0,2.526,-.089,8.498,.235,.197,white,M.PLANK)
 f.box(-.271,1.769,-4.486,.235,1.633,.226,white,M.PLANK)
 for(let j of [-3.331,3.311]){
  f.box(j,2.51,-3.441,.034,.028,6.649,0xe0ccbd,M.METAL)
  for(let z of [-1.112,-2.661,-4.154,-5.691]){
   const a=[j,2.511,z],b=[j+(j<0?-.093:.093),2.385,z]
   f.pipe(a,b,.041,white,M.METAL,.045,7)
   f.pole(b[0],z,2.362,.017,.039,0xffedd1,M.GLOW,.038,6)
  }
 }
}
function lamp(q,h,c,l){
 q.pole(0,0,h+.046,2.651-h,.007,ink,M.METAL,.008,5)
 q.pole(0,0,2.673,.041,.057,ink,M.METAL,.057,7)
 q.pole(0,0,h+.019,.122,.037,ink,M.METAL,.035,8)
 q.pole(0,0,h-.014,.066,.162,c,M.METAL,.166,l===2?19:10)
 q.ball(0,h-.067,0,.062,0xfff1cd,M.GLOW,.069,.062,8)
}
function bench(f,w,c,l){
 f.box(0,.26,0,w,.415,.215,white,M.PLANK)
 f.box(0,.436,.22,w,.064,.425,oak,M.MAPLE)
 f.box(0,.79,0,w,.813,.137,white,M.PLANK)
 f.box(0,.866,.102,w-.067,.196,.104,c,M.FABRIC)
 if(l<2)return
 const n=Math.round(w/.801)
 for(let j=0;j<n;j++){
  f.disk(w*((j+.5)/n-.5),.873,.157,.009,.009,tint(c,.723),M.FABRIC,7)
  if(j)f.box(w*(j/n-.5),.866,.154,.007,.196,.008,tint(c,.641),M.FABRIC)
 }
}
function diningTable(q,w,l){
 q.pole(0,0,.013,.025,.184,ink,M.METAL,.187,10)
 q.pole(0,0,.038,.671,.039,ink,M.METAL,.038,7)
 q.box(0,.735,0,w,.053,.693,rice,M.LIMESTONE)
 if(l===2)q.box(0,.706,0,w-.024,.018,.672,oak,M.PLANK)
}
function chair(q,l){
 // Mustard bent tubing under a curved plywood back.
 q.box(0,.434,0,.423,.052,.426,brass,M.PLANK)
 if(!l)q.box(0,.684,-.19,.366,.276,.063,brass,M.PLANK)
 else{
  for(let i=-4;i<4;i++){
   const p=(j,s,d)=>q.p(j*.046,.685+s*(.131-.024*(j/4)**6),-.204+.031*(j/4)**2+d)
   const u=s=>p(i,-1,s),v=s=>p(i+1,-1,s),w=s=>p(i+1,1,s),t=s=>p(i,1,s)
   q.b.quad(u(.011),v(.011),w(.011),t(.011),brass,M.PLANK)
   q.b.quad(v(-.011),u(-.011),t(-.011),w(-.011),brass,M.PLANK)
   q.b.quad(t(.011),w(.011),w(-.011),t(-.011),brass,M.METAL)
   q.b.quad(v(.011),u(.011),u(-.011),v(-.011),brass,M.METAL)
  }
 }
 for(let k of [-1,1]){
  q.pipe([k*.19,.011,-.232],[k*.192,.772,-.192],.018,brass,M.METAL,.017,6)
  q.pipe([k*.19,.013,.233],[k*.185,.435,.175],.016,brass,M.METAL,.016,6)
  if(l===2)q.ring(k*.136,.766,-.177,.042,.042,.011,brass,M.METAL,7)
 }
}
function celadon(q,l,i){
 const c=[0xbdd2a0,0x66a48b,0x92ae88,0xf8ebbf][i%4]
 const h=.103+i%3*.038
 q.pole(0,0,.005,h,.056,c,M.METAL,.078,9)
 q.pole(0,0,h+.004,.042,.078,c,M.METAL,.034,9)
 q.pole(0,0,h+.046,.013,.039,c,M.METAL,.038,8)
 if(l===2)for(let s of [-1,1])q.box(0,.061+s*.025,.069,.063,.013,.008,0x237065,M.MATTE)
}
function ricePlate(q,l){
 q.pole(0,0,.001,.024,.087,white,M.GLAZE,.128,14)
 q.pole(0,0,.026,.008,.128,green,M.GLAZE,.129,14)
 q.pole(0,0,.031,.004,.125,white,M.GLAZE,.125,14)
 q.ball(-.057,.039,-.006,.047,rice,M.STONE,.031,.089,9)
 for(let k of [-1,1])q.pipe([.162+.006*k,.009,.112],[.142+.006*k,.009,-.116],.004,oak,M.PLANK,.0025,5)
 q.pole(-.217,-.059,.002,.133,.035,0xcf7635,M.GLASS,.046,7)
 q.pole(-.217,-.059,.137,.008,.048,white,M.METAL,.049,7)
 if(l===2){
  for(let j=0;j<10;j++){
   const p=q.sub(.038,0,j*2.399)
   p.ball(.016,.047+j%3*.007,.051,.023,j%4===0?0x38622c:0xc9642f,M.MATTE,.019,.021,5)
  }
  q.pipe([-.219,.121,-.059],[-.229,.191,-.065],.004,white,M.METAL,.004,5)
 }
}
function ficus(q){
 q.pole(0,0,.506,.017,.237,0x3a281b,M.MATTE,.251,15)
 for(let i=0;i<17;i++){
  const p=q.sub(0,0,i*2.398)
  const a=.093+.042*sin(i*3),k=.645+.033*i,h=.124+.166*(i/16)**2
  const d=.232+.037*sin(i*1.594),col=tint(i%3===1?0x778d39:0x366433,.873+.219*cos(i*.658))
  p.pipe([0,.512,0],[0,k,a],.008,0x526333,M.MATTE,.005,5)
  const leaf=(j,s)=>{
   const t=j/7,R=.096*sin(pi*t)**.791*(1+.137*sin(15.21*t))+.003
   return p.p(R*s+.026*t*t*sin(i),k+h*t+.042*sin(t*pi)+R*s*s*.262,a+d*t)
  }
  for(let j=0;j<7;j++){
   for(let s of [-1,1]){
    const v=[leaf(j,0),leaf(j,s),leaf(j+1,s),leaf(j+1,0)]
    p.b.quad(...(s<0?v:v.reverse()),tint(col,s<0?.852:1.084),M.MATTE)
    p.b.quad(...v.reverse(),tint(col,.804),M.MATTE)
   }
   const rib=(r,u)=>{let [x,y,z]=leaf(r,0);return [x+u,y+.003,z]}
   p.b.quad(rib(j,.0016),rib(j,-.0016),rib(j+1,-.0016),rib(j+1,.0016),0xabb86a,M.MATTE)
  }
 }
}
function diningRoom(f,l){
 for(const [k,[x,z]] of pendant75.entries())lamp(f.sub(x,z),k===6?1.999:2.19,k===6?saffron:0x259747,l)
 f.pole(3.318,-1.039,2.211,.432,.008,ink,M.METAL,.009,6)
 f.pole(3.318,-1.039,2.108,.121,.159,ink,M.METAL,.047,15)
 f.pole(3.318,-1.039,2.099,.01,.151,0xffeab7,M.GLOW,.152,13)
 // The two lengths of upholstered back stop at the big window pier.
 for(const [x,w] of [[-1.123,3.176],[2.376,3.317]])bench(f.sub(x,-.182,pi),w,flame,l)
 for(const x of [-2.113,-.652,.918,2.52])diningTable(f.sub(x,-.819),.749,l)
 for(const [x,z,a] of [[-2.24,-1.315,-.084],[-.507,-1.353,.02],[.938,-1.382,-.117],[2.636,-1.257,.137]])chair(f.sub(x,z,a),l)
 const ledge=f.sub(3.987,-3.397,pi*.5)
 ledge.box(0,.942,-.044,3.27,.067,.492,oak,M.MAPLE)
 for(let x of [-1.123,-.06,1.047]){
  ledge.box(x,.7,.331,.397,.044,.399,white,M.PLANK)
  for(let j of [-1,1])for(let k of [-1,1])
   ledge.pipe([x+j*.214,.021,.313+k*.19],[x+j*.159,.697,.328+k*.161],.011,steel,M.METAL,.012,5)
 }
 for(let j=0;j<2;j++){
  const x=j?-.797:.797
  ledge.box(x,1.716,-.223,.978,1.043,.071,oak,M.PLANK)
  ledge.front(x,1.716,-.184,.943,1.009,0xffffff,M.SIGN,colorPrint(j))
 }
 const island=f.sub(.021,-4.494)
 island.box(0,.6,.001,3.954,1.203,.226,white,M.MATTE)
 island.box(0,1.215,.007,3.968,.052,.311,oak,M.MAPLE)
 bench(island.sub(0,.123),3.925,flame,l)
 bench(island.sub(-.932,-.107,pi),2.061,0xb04537,l)
 for(let x of [-1.593,-.556,.483,1.486]){
  diningTable(island.sub(x,.839),.805,l)
  chair(island.sub(x,1.344+.027*sin(x*7),pi+.088*cos(x*3)),l)
 }
 if(l)for(let s of [-1,1])ricePlate(island.sub(.483,.839+s*.143,s<0?pi:0,.762),l)
 island.box(1.081,.472,-.399,1.724,.939,.527,0x584e37,M.PLANK)
 island.box(1.08,.965,-.392,1.746,.057,.557,0xd1c0a0,M.LIMESTONE)
 for(let j=0;j<3;j++)island.pole(1.191+j*.165,-.439,.992,.124,.053,steel,M.CHROME,.057,8)
 for(let [j,x]of [-1.642,-.936,.275,.838,1.57].entries())celadon(island.sub(x,.026,0,1.241),l,j)
 const pot=f.sub(-2.221,-4.312)
 pot.pole(0,0,.019,.104,.18,ink,M.PLANK,.196,8)
 pot.pole(0,0,.124,.391,.19,white,M.MATTE,.257,12)
 if(l)ficus(pot)
}
function wallpaper(f,l){
 const c=0xffffff,paper=gardenPaper()
 // The waiting bench faces three touchscreens on the other wall.
 const bay=f.sub(-4.255,-2.701,-pi/2)
 bay.front(0,1.419,.019,3.155,1.642,c,M.SIGN,paper)
 for(let j=0;j<3;j++){
  const x=(j-1)*.938
  bay.box(x,1.356,.091,.491,.18,.152,ink,M.METAL)
  bay.box(x,1.373,.172,.69,.418,.069,ink,M.MATTE)
  bay.front(x,1.373,.213,.659,.382,0xdbebe4,M.LIT,menu75(j))
  bay.box(x+.226,1.121,.221,.136,.134,.047,charcoal,M.MATTE)
 }
 const nook=f.sub(2.845,-8.027)
 nook.box(0,1.113,.001,2.808,2.236,.063,wine,M.MATTE)
 nook.front(0,1.134,.036,2.36,2.232,c,M.SIGN,paper)
 nook.box(0,2.485,1.16,2.794,.557,2.337,wine,M.MATTE)
 for(let j of [-1,1]){
  const q=nook.sub(j*1.176,1.156,j*pi/2)
  q.box(0,1.206,-.097,2.344,2.412,.191,wine,M.MATTE)
  q.front(0,1.123,.003,2.324,2.184,c,M.SIGN,paper)
  q.box(0,.432,.228,2.154,.061,.461,oak,M.MAPLE)
  q.box(0,.827,.061,2.1,.25,.096,0xb64932,M.FABRIC)
  q.box(0,.963,.075,2.072,.021,.034,0xffe5ab,M.GLOW)
 }
 nook.box(0,.751,1.16,.939,.059,1.429,oak,M.MAPLE)
 nook.pole(0,1.16,.02,.714,.056,ink,M.METAL,.06,7)
 if(l<2)return
 const shirt=f.sub(-4.252,-5.26,-pi/2)
 for(let j=0;j<3;j++){
  const x=(j-1)*.488
  shirt.pole(x,.118,1.753,.092,.011,brass,M.METAL,.011,5)
  shirt.box(x,1.421,.115,.355,.624,.041,ink,M.FABRIC)
  for(let s of [-1,1])shirt.box(x+s*.188,1.61,.123,.079,.157,.059,ink,M.FABRIC)
  shirt.disk(x,1.483,.138,.105,.106,0xf4ac9f,M.FABRIC,13)
  for(let k of [-1,1]){
   shirt.beam([x,1.766,.116],[x+k*.194,1.677,.121],.018,.031,oak,M.PLANK)
   shirt.ring(x+k*.033,1.533,.145,.021,.026,.006,ink,M.MATTE,8)
   shirt.disk(x+k*.035,1.497,.145,.008,.011,ink,M.MATTE,7)
  }
  shirt.ring(x,1.472,.145,.066,.041,.006,ink,M.MATTE,13,pi,pi*2)
  sign(shirt,x,1.329,.147,.258,.039,'Mamahuhu',0xffadab,'Fraunces',700,0)
 }
}

function hotLine(f,l){
 // Keep the opening clear all the way through to the back line. The
 // stainless doors and pickup hatch are separate parts of this partition.
 const q=f.sub(0,-8.014)
 q.box(-2.105,2.509,.07,4.28,.492,.255,wine,M.MATTE)
 q.box(-3.727,1.127,.101,1.054,2.314,.193,sea,M.METAL)
 q.box(-2.493,.571,.102,1.589,1.161,.194,sea,M.METAL)
 q.box(-2.493,2.066,.104,1.589,.493,.193,sea,M.METAL)
 q.box(-1.634,1.128,.103,.26,2.3,.197,sea,M.METAL)
 q.box(-.001,1.134,.087,.331,2.307,.204,sea,M.METAL)
 q.box(-2.435,1.166,.108,1.685,.047,.558,steel,M.CHROME)
 q.box(-2.435,1.487,.081,1.685,.024,.409,silver,M.CHROME)
 // Roll the two upper corners of the pass into the dark enamel wall.
 for(let s of [-1,1]){
  const x=-2.493+s*.795
  const a=t=>q.p(x-.203*s*(1-sin(t)),1.618+.204*cos(t),.202)
  for(let k=0;k<8;k++){
   const p=a(k*pi/16),r=a((k+1)*pi/16)
   q.b.tri(q.p(x,1.823,.202),s<0?r:p,s<0?p:r,sea,M.METAL)
  }
 }
 for(let j=0;j<2;j++){
  const x=-1.197+j*.69
  q.box(x,1.107,.061,.676,2.221,.133,steel,M.METAL)
  q.box(x,1.471,.138,.287,.456,.029,ink,M.METAL)
  q.box(x,1.472,.158,.231,.411,.019,0x7a8a8b,M.GLASS)
  q.box(x+(j?-.297:.297),1.091,.174,.099,.322,.041,charcoal,M.METAL)
 }
 q.box(.776,1.296,.21,1.476,2.599,.245,0x481f1c,M.PLANK)
 q.box(.754,1.133,.353,1.053,2.263,.046,wine,M.PLANK)
 q.box(1.169,1.126,.387,.043,.36,.051,steel,M.METAL)
 q.box(-3.191,.467,.371,2.117,.914,.714,0x7b8381,M.METAL)
 q.box(-3.165,.952,.342,2.167,.071,.773,silver,M.METAL)
 for(let j=0;j<3;j++){
  const t=q.sub(-3.962+j*.299,.434)
  t.pole(0,0,.989,.082,.103,charcoal,M.METAL)
  t.box(0,1.223,-.011,.203,.387,.187,j===0?0x7f301c:0x5b4530,M.GLASS)
  t.box(0,1.434,-.031,.229,.063,.241,steel,M.METAL)
  t.box(0,1.133,.119,.042,.096,.131,ink,M.METAL)
 }
 for(let j=0;j<3;j++){
  const x=-3.577+1.276*j
  q.box(x,2.387,1.495,1.199,.665,.064,ink,M.METAL)
  q.front(x,2.386,1.534,1.163,.631,0xc8e3e5,M.LIT,menu75(j))
  q.box(x,2.706,1.455,.058,.081,.063,ink,M.METAL)
 }
 if(!l)return
 const h=f.sub(-2.107,-10.899)
 h.box(0,1.233,-2.502,4.241,2.61,.045,steel,M.METAL)
 h.box(0,.441,-2.191,4.246,.896,.727,charcoal,M.METAL)
 h.box(0,.92,-2.177,4.188,.067,.836,silver,M.METAL)
 h.box(0,2.082,-1.912,4.154,.422,1.196,steel,M.METAL)
 h.box(0,2.216,-1.311,4.178,.137,.046,silver,M.CHROME)
 for(let j=0;j<4;j++){
  const x=(j-1.5)*.901
  h.pole(x,-2.009,.944,.147,.187,ink,M.METAL,.283,10)
  h.pole(x,-2.009,1.094,.022,.278,steel,M.METAL,.297,9)
  h.box(x,2.487,-1.751,.033,.015,.782,0xfff5d9,M.GLOW)
 }
 for(let s of [-1,1]){
  h.box(1.711*s,.438,.049,.811,.877,3.715,0x979d9a,M.METAL)
  for(let j of [1,2,3])h.box(1.761*s,j*.481+.455,.067,.698,.041,3.781,silver,M.CHROME)
 }
 if(l===2){
  for(let j=0;j<6;j++){
   const x=-2.946+j*.203,height=j%3+1
   for(let k=0;k<height;k++)q.pole(x,.087,1.497+.06*k,.069,.058,white,M.METAL,.089,8)
  }
  q.box(-3.737,1.834,.379,1.041,.051,.521,steel,M.METAL)
  for(let j=0;j<6;j++)q.pole(-4.109+j*.131,.459,1.86,.274+j%3*.039,.059,white,M.PLANK,.043,8)
  for(let j=0;j<7;j++)q.box(-1.819,1.217+j*.022,.363,.352,.019,.22,j%2?saffron:sea,M.METAL)
  for(let j=0;j<4;j++)q.pole(-3.072+j*.119,.445,.987,.208,.042,oak,M.MATTE,.057,8)
  for(let j=0;j<3;j++){
   const p=f.sub(-4.162,-6.721,-pi/2)
   p.box(0,.948+j*.341,.07,.887,.032,.176,oak,M.PLANK)
   for(let k=-1;k<2;k++)p.pole(k*.214,.088,.966+j*.341,.161,.06,j?white:green,M.METAL,.056,8)
  }
  const trays=q.sub(-2.798,.158)
  trays.box(.02,1.224,0,.604,.069,.316,0x514536,M.METAL)
  trays.box(.027,1.265,0,.586,.019,.301,steel,M.CHROME)
  for(let i=0;i<4;i++)trays.pole((i-1.5)*.122,.074,1.282,.076,.037,i===3?0x9e3521:white,M.METAL,.063,7)
  for(let x of [-3.947,-3.641,-3.346]){
   q.front(x,1.167,.637,.139,.034,white,M.MATTE)
   q.pole(x,.653,1.006,.107,.035,silver,M.CHROME,.046,7)
  }
 }
}
function counter(f,l){
 const x=-.275,z=-6.507,r=.367,lo=-4.254,w=x-lo
 f.box(x-w*.5,.469,z-.091,w,.931,.909,green,M.METAL)
 f.box(x-w*.5,.965,z-.063,w,.058,.951,white,M.LIMESTONE)
 jade(f.sub(x-w*.5,z+r),w,.927,l,true)
 f.box(x+.061,.465,z-.293,.614,.924,.599,green,M.METAL)
 f.box(x+.063,.963,z-.293,.671,.051,.632,white,M.LIMESTONE)
 f.box(x+.003,.463,z-.262,r*2,.926,.518,green,M.METAL)
 const n=l===2?9:5
 for(let j=0;j<n;j++){
  const p=(a,y,R)=>f.p(x+R*sin(a),y,z+R*cos(a))
  const a=j*pi/(2*n),b=(j+1)*pi/(2*n)
  f.b.quad(p(a,.012,r),p(b,.012,r),p(b,.936,r),p(a,.936,r),green,M.METAL)
  f.b.quad(p(a,.937,r+.037),p(b,.937,r+.037),p(b,.995,r+.037),p(a,.995,r+.037),white,M.LIMESTONE)
  f.b.tri(f.p(x,.995,z),p(a,.995,r+.037),p(b,.995,r+.037),white,M.LIMESTONE)
  if(l===2){
   const q=f.sub(x+r*sin(a),z+r*cos(a),-a)
   q.box(0,.47,.003,.004,.918,.004,0xd2be96,M.METAL)
   for(let k=1;k<4;k++)
    f.b.quad(p(a,.23*k,r+.002),p(b,.23*k,r+.002),p(b,.23*k+.004,r+.002),p(a,.23*k+.004,r+.002),0xd2be96,M.METAL)
  }
 }
 if(!l)return
 const counter=f.sub(0,-6.434,0,.996)
 for(let x of [-3.16,-1.328])register(counter.sub(x,0),l,'Mamahuhu',green,['Rice plate','Chow mein','Lazi chicken','Egg rolls','Mapo tofu','Milk tea'],.231)
 counter.pole(-2.216,.032,0,.103,.197,oak,M.PLANK,.238,10)
 for(let i=0;i<11;i++){
  const q=counter.sub(-2.216,.032,i*2.399)
  q.box(0,.133,.129,.065,.072,.052,i%3===0?wine:white,M.FABRIC)
 }
}
export function huhuStock(f,l){
 floor(f,l)
 diningRoom(f,l)
 wallpaper(f,l)
 hotLine(f,l)
 counter(f,l)
}
