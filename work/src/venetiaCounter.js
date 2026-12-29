import {M,pi,TAU,sin,cos,tint} from './palette.js'
import {bow,bankX,at417,bouquets,cafeBack} from './venetiaPlan.js'
import {espresso} from './venetiaSeats.js'
import {mark} from './venetiaFront.js'
import {priceBoard} from './venetiaPrints.js'
import {sign} from './atlas.js'

const oak=0x965332,walnut=0x67351d,espressoBrown=0x493022,cedar=0x945331,brass=0xbd905d,aluminum=0xb9b4a8
const red=0x95302d,mustard=0xd88e34,black=0x272523,ivory=0xf3e7d4
const steel=M.METAL,chrome=M.CHROME,wood=M.MAPLE,china=M.GLAZE
export function orchid(q,l,petal=0){
 const moss=0x3f5320,green=0x3b6836
 q.pole(0,0,0,.144,.109,0x494735,steel,.121,9)
 q.pole(0,0,.105,.173,.114,0x768878,china,.142,12)
 q.pole(0,0,.263,.027,.145,0x54685b,china,.143,12)
 q.pole(0,0,.288,.006,.132,espressoBrown,M.SOIL,.132,10)
 for(let i=0;i<7;i++){
  const v=q.sub(0,0,i*2.415)
  let point=(s,t)=>v.p(.307*t,.284+.178*sin(2.995*t)+.054*t,s*.052*sin(pi*t))
  for(let j=0;j<4;j++){
   const a=j/4,b=(j+1)/4
   v.b.quad(point(1,a),point(1,b),point(-1,b),point(-1,a),i%2?moss:green,china)
  }
 }
 for(let h=0;h<2;h++){
  const v=q.sub(0,0,h*2.229-.117),u=.703+.046*h
  v.pole(0,0,.276,.526,.008,0x392614,wood,.006,5)
  let p=[0,.273,0]
  for(let j=1;j<=8;j++){
   const d=j*.125,x=.238*d*d,y=.29+u*sin(2.049*d),n=[x,y,0]
   v.pipe(p,n,.005,moss,steel,.004,5,false)
   if(j>=4){
    const t=v.sub(x,.018*(j%2),j%2?-.144:.677,y)
    t.ball(0,.012,0,.021,0xf6ad45,china,.028,.022,5)
    if(l===2)for(let k=0;k<5;k++){
     const a=TAU*k/5
     t.ball(.028*cos(a),.03*sin(a),-.014,.028,petal?tint(petal,1-k*.025):k%2?0xb31288:0x92198b,0,.021,.018,5)
    }
   }
   p=n
  }
 }
}
function pastry(q,i){
 const cream=0xf9deb7,cacao=0x55251a,rust=0xa24b1b
 q.flat(0,.002,0,.122,.112,0xefdece,M.FABRIC)
 switch(i%6){
 case 0:
 case 1:{
  const color=i%2?cream:cacao
  for(let j=0;j<3;j++)q.box(0,.014+j*.023,0,.087,.023,.069,j===1?0xf3be88:color,M.FABRIC,31)
  q.flat(0,.074,0,.086,.067,i%2?0x8f5125:0x732f22,M.FABRIC)
  q.ball(.014,.077,0,.013,0xa32124,china,.016,.013,5)
  break
 }
 case 2:
 case 3:
  q.pole(0,0,.003,.027,.042,rust,M.FABRIC,.047,8)
  q.pole(0,0,.023,.008,.039,cream,china,.042,9)
  for(let j=0;j<5;j++){
   let a=j*2.399,b=.014+j*.004
   q.ball(b*cos(a),.036,b*sin(a),.011,i%2?0x862017:0x313344,china,.013,.011,4)
  }
  break
 default:{
  // Five overlapping folds follow the crescent of each cornetto.
  const p=j=>[.012*j,.024-.00068*j*j,.00191*j*j]
  const size=j=>.029-.00153*j*j
  for(let j=-4;j<4;j++){
   const color=j%2?0xad5822:i%2?0xe5a65f:0xc3712a
   q.pipe(p(j),p(j+1),size(j),color,M.FABRIC,size(j+1)+.004,9,false)
  }
  q.pipe([-.024,.049,.004],[.013,.056,-.005],.003,0xeaa960,M.FABRIC,.003,4)
 }
 }
}
function pastries(f,l){
 const sweets=['Sacher','Tiramisù','Mirtilli','Fragola','Cornetto','Brioche']
 for(let j=0;j<10;j++){
  const d=5.548+.247*j,x=bankX(d),a=pi/2+.115*cos((d-4.288)/5.318*pi)
  const v=f.sub(x,-d,a)
  if(j%3===0){
   for(let x of [-.402,-.057])v.box(.115,1.123,x,.012,.331,.018,aluminum,chrome)
   v.box(.115,1.273,-.223,.013,.015,.374,aluminum,chrome)
  }
  if(l!==2)continue
  for(let h of [0,1]){
   const q=v.sub(0,-.236,0,.964+h*.151)
   q.box(0,.004,0,.232,.016,.256,ivory,china)
   const i=(j+(1-h)*3)%6
   for(let k=0;k<2;k++){
    if(j%4===2&&h!==0&&k===1)continue
    pastry(q.sub((k-.5)*.073,.064-.119*k+.011*sin(j*3.1),.104*sin(j*5.43+k),.013),i)
   }
   q.box(-.047,.028,.144,.105,.037,.006,0x412824,M.PLANK)
   sign(q,-.047,.028,.148,.097,.019,sweets[i],0xffe5b7,'Sans',600)
  }
 }
}
function curved(f,l){
 const p=f.p.bind(f)
 // Veneered bow with a lower presentation case set between two raised
 // counter ends. Continuous toe kick, inset chrome rail and fittings.
 for(let i=0;i<bow.length-1;i++){
  let [x,d]=bow[i],[X,D]=bow[i+1]
  let low=d<3.359||d>9.819,clear=d>5.34&&d<7.99
  const h=low?.939:clear?.96:1.114
  const end=low?2.697:.795
  const wrap=(a,b,c,m,lip=0)=>{
   f.b.quad(p(x-lip,a,-d),p(X-lip,a,-D),p(X-lip,b,-D),p(x-lip,b,-d),c,m)
  }
  const shelf=(a,b,x0,x1,c,m)=>{
   f.b.quad(p(x0,a,-d),p(x1,a,-D),p(b,a,-D),p(b,a,-d),c,m)
  }
  wrap(0,.121,0x2e2827,steel)
  wrap(.121,h-.041,tint(oak,1+.036*sin(.113*i)),wood)
  wrap(h-.041,h,tint(cedar,1.046),wood,.018)
  shelf(h,end,x-.018,X-.018,low||clear?0xc6a383:oak,low?M.LIMESTONE:wood)
  if(clear){
   wrap(h,1.284,0x370000,78,-.019)
   shelf(1.284,.622,x+.019,X+.019,0x380000,78)
   wrap(1.273,1.29,aluminum,chrome,-.014)
   f.pipe([.607,1.281,-d],[.607,1.281,-D],.016,aluminum,chrome,.016,6,false)
   f.pipe([x+.024,1.273,-d],[X+.024,1.273,-D],.005,warm,M.GLOW,.005,5,false)
   wrap(1.09,1.101,aluminum,chrome,-.018)
   wrap(h+.011,h+.029,ivory,M.GLOW,-.033)
   f.box(.581,1.097,-(d+D)*.5,.071,.277,D-d,0x553e31,steel,13)
  }
  if(l===2&&d>3.5&&d<9.79){
   f.pipe([x-.121,.166,-d],[X-.121,.166,-D],.017,0xaf8055,chrome,.017,7,false)
   if(i%3===0)f.pipe([x-.121,.166,-d],[x+.009,.166,-d],.013,brass,chrome,.014,5)
  }
 }
 f.box(.582,.526,-6.713,.423,1.047,6.701,walnut,wood,12)
 f.box(2.417,.489,-7.417,.604,.991,8.864,cedar,wood,15)
 f.box(2.397,.963,-7.411,.666,.052,8.887,0xb69977,M.LIMESTONE)
 f.box(1.739,.462,-3.134,1.774,.919,.484,oak,wood,9)
 f.box(1.738,.915,-3.13,1.807,.051,.481,0xbb9878,M.LIMESTONE,7)
 for(let i of [5.3516,8.0106]){
  let t=bankX(i)
  f.box((t+.618)*.5,1.143,-i,.618-t,.273,.039,0xa19380,chrome)
 }
 if(l)pastries(f,l)
}
function espressoMachine(q,l){
 const garnet=0x7c2922
 q.box(0,.061,0,1.23,.095,.49,black,steel)
 q.box(0,.289,-.086,1.197,.478,.34,0x5d5a54,chrome)
 q.box(0,.45,.051,1.239,.164,.333,black,chrome)
 q.box(0,.543,-.009,1.272,.039,.502,aluminum,chrome)
 q.box(0,.372,.223,1.204,.064,.035,0xc1bcbc,chrome)
 for(let s of [-1,1]){
  q.box(s*.592,.235,.029,.076,.341,.434,garnet,china)
  q.pipe([s*.501,.346,.209],[s*.499,.223,.32],.011,aluminum,chrome,.011,6)
  q.pipe([s*.493,.223,.33],[s*.522,.115,.354],.01,aluminum,chrome,.011,6)
 }
 if(l!==2)return
 for(let j=-1;j<=1;j++){
  const f=q.sub(j*.338,.169)
  f.pole(0,0,.244,.076,.071,aluminum,chrome,.073,10)
  f.pole(0,0,.317,.043,.073,0xb7ac96,chrome,.082,10)
  f.pipe([0,.276,.034],[.11,.276,.173],.018,black,steel,.024,6)
  f.pole(0,0,.21,.042,.014,aluminum,chrome,.014,7)
  for(let i=-2;i<=2;i++)f.front(.037*i,.429,.057,.027,.029,i?black:ivory,i?steel:M.GLOW)
  f.disk(-.141,.473,.058,.042,.042,ivory,china)
  f.ring(-.141,.473,.06,.039,.039,.006,aluminum,chrome,9,0,TAU)
  espresso(f.sub(0,.001,.26,.112),l,j)
 }
 for(let j=0;j<8;j++)for(let i=0;i<2;i++){
  const x=(j-3.5)*.14
  q.pole(x,-.097,.568+i*.062,.062,.046,ivory,china,.037,9)
  q.ring(x+.048,.595+i*.062,-.093,.012,.012,.007,ivory,china,6,-1.81,1.67)
  q.pole(x,.083,.57+i*.077,.077,.053,bone,china,.048,9)
 }
}
const bone=0xf5ebdb,warm=0xffe6bd
function grinder(q,l){
 q.box(0,.154,0,.203,.302,.265,red,steel)
 q.box(0,.304,.043,.202,.156,.284,black,chrome)
 q.pole(0,0,.386,.069,.071,black,steel,.077,8)
 q.pole(0,0,.443,.207,.084,espressoBrown,china,.109,10)
 q.pole(0,0,.65,.036,.122,black,steel,.117,9)
 q.pole(0,.15,.153,.118,.028,silver,chrome,.038,9)
 q.pipe([-.069,.458,.049],[-.108,.635,.033],.004,ivory,chrome,.005,4)
 q.disk(.024,.319,.19,.048,.048,ivory,M.GLOW)
}
const silver=0xb6b3af

function package417(q,l,c,h,label){
 q.box(0,h*.5,0,.118,h,.081,c,M.FABRIC)
 q.box(0,h+.016,-.029,.121,.056,.017,tint(c,.87),M.FABRIC)
 q.front(0,h*.504,.043,.096,h*.571,ivory,M.FABRIC)
 q.front(0,h*.661,.045,.071,.014,red)
 if(l===2){
  sign(q,0,h*.511,.046,.084,.028,'Venetia',walnut,'Fraunces',700,1)
  sign(q,0,h*.335,.046,.077,.019,label,black,'Sans',600,1)
 }
}
function till(q,l){
 q.box(0,.173,0,.343,.249,.204,black,steel)
 q.box(0,.343,0,.425,.241,.055,0x343337,steel)
 q.front(0,.34,.034,.379,.211,0x162429,M.GLOW)
 for(let i=-3;i<=3;i++)q.front(-.076,.34+i*.026,.037,.183-.02*(i%3),.012,0xb2b5ac,M.GLOW)
 q.front(.138,.311,.037,.077,.089,0x5a7c5a,M.GLOW)
 q.box(0,.043,.054,.411,.08,.344,0x272829,steel)
 if(l===2)for(let i=0;i<4;i++)q.box(.042,.093,.111+.026*i,.289,.016,.018,silver,steel)
}
export function redLamp(q,l){
 const wineRed=0x89352a
 q.box(0,.052,-.019,.077,.141,.074,wineRed,steel)
 let p=[0,.082,.023]
 for(let i=1;i<=7;i++){
  const a=i*pi/7,n=[0,.084+.076*sin(a),.162-.136*cos(a)]
  q.pipe(p,n,.012,wineRed,steel,.011,5)
  p=n
 }
 q.pole(0,.298,.01,.082,.051,wineRed,steel,.038,8)
 q.pole(0,.298,-.081,.1,.143,wineRed,steel,.046,10)
 q.pole(0,.298,-.086,.011,.141,0xffe9c2,M.GLOW,.142,9)
 q.ball(0,-.094,.298,.036,0xffe7be,M.GLOW,.026,.037,6)
}
function cabinet(f,l){
 const q=f.sub(2.711,-7.123,pi/2)
 q.box(0,2.746,.163,8.679,1.246,.371,walnut,wood)
 const N=14,U=8.515/N
 for(let i=0;i<N;i++){
  const x=(i-(N-1)/2)*U,c=tint(oak,1+.086*cos(i*8.21))
  q.box(x,2.724,.359,U-.011,1.064,.052,c,wood,13)
  if(l===2){
   const s=i%2?-1:1
   q.pipe([x+s*.246,2.263,.398],[x+s*.246,2.372,.398],.008,brass,chrome,.009,5)
  }
 }
 q.box(0,2.149,.363,8.644,.104,.122,cedar,wood)
 q.box(0,3.324,.36,8.817,.119,.134,cedar,wood)
 q.box(0,2.104,.356,8.601,.017,.108,0xffd195,M.GLOW)
 q.box(0,2.093,.296,8.575,.029,.023,0xffdeaa,M.GLOW)
 if(l)for(let d of bouquets)redLamp(f.sub(2.294,-d,pi/2,3.277),l)
 const mask=q.sub(.68,.051,0,1.756)
 mask.ball(0,0,.047,.112,0x815132,china,.144,.077,9)
 mask.pipe([0,.036,.087],[0,-.064,.206],.052,brass,chrome,.033,8)
 for(let s of [-1,1]){
  mask.disk(s*.053,.026,.119,.036,.014,0x24241d,0,7)
  mask.ring(s*.053,.027,.122,.04,.02,.009,brass,steel)
  for(let j=0;j<4;j++)mask.pipe([s*.057,.087,.043],[s*(.142-.035*j),.16+.048*sin(j),.036],.022,0x926936,chrome,.011,7)
 }
}
export function cafeCounter(b,l){
 const f=at417(b)
 curved(f,l)
 cabinet(f,l)
 const q=f.sub(2.386,-6.124,pi/2,.991)
 espressoMachine(q,l)
 grinder(f.sub(.251,-4.392,pi/2,1.114),l)
 grinder(f.sub(1.195,-3.261,0,.946),l)
 // The dual espresso groups sit on the back counter facing the baristas.
 espressoMachine(f.sub(2.386,-7.462,pi/2,.991),l)
 till(f.sub(.389,-9.141,pi/2,1.114),l)
 priceBoard(f,1.916,1.792,-11.721,.838,1.416)
 mark(f,1.697,3.255,-cafeBack+.012,1.531,l)
 f.box(1.762,.964,-11.589,2.133,.122,.409,cedar,wood,61)
 const p=f.sub(2.524,-3.174,0,.943)
 p.box(0,.147,0,.027,.289,.029,black,steel)
 p.box(0,.297,0,.241,.032,.221,black,steel)
 orchid(p.sub(0,0,.162,.314),l)
 if(!l)return
 for(let i=0;i<5;i++){
  const v=f.sub(.813+.167*i,-3.017,.041*(i-2),.946)
  package417(v,l,[0xb64327,0x3c372d,0xa37730,0xbb4d21,0x682638][i],.196+(i%2)*.038,i%2?'DOLCE':'CAFFÈ')
 }
 for(let i=0;i<5;i++){
  const v=f.sub(1.714+.146*i,-3.078,.17*sin(i),.947)
  v.pole(0,0,0,.175,.046,i%2?0x428580:0x283e48,china,.046,7)
  v.pole(0,0,.175,.049,.046,0x387273,china,.021,7)
  v.pole(0,0,.224,.076,.02,0x3e8189,china,.018,7)
  v.pole(0,0,.299,.015,.021,silver,steel,.021,7)
  v.front(0,.123,.047,.068,.083,i%2?0xadddd7:ivory,M.FABRIC)
  v.front(0,.128,.049,.056,.022,0xc85130,M.FABRIC)
 }
 for(let j=0;j<3;j++)for(let i=0;i<5-j;i++){
  const x=.281+.135*j
  f.pole(x,-4.931,1.111+i*.053,.067,.05,ivory,china,.061,8)
 }
 for(let j=0;j<6;j++){
  const v=f.sub(2.31,-8.553-.161*j,pi/2,.991)
  package417(v,l,j%2?red:mustard,.19,j%2?'TÈ':'CAFFÈ')
 }
 for(let x of [.72,1.223])espresso(f.sub(x,-10.079,.735,.947),l,2)
}
