// Registers, service, body care, hand carts and the quieter window seats.
// These are set up in their own coordinate frames so the register, belt
// and customer placements will follow the aisle if the layout is changed.
import {M,pi,TAU,sin,cos,round,max,min,tint,rng} from './palette.js'
import {pic,sign} from './atlas.js'
import {board,suspended,price,shelfCard,brand,letters,roundel,dot,motif,forest,leaf,ink,paper,grain,wood,gilt,silver,steel} from './wholeFoodsPrint.js'
import {cabinet} from './wholeFoodsCounters.js'
import {pack} from './wholeFoodsAisles.js'
import {apple,stems} from './wholeFoodsHarvest.js'
import {sushiTray,cup} from './wholeFoodsKitchen.js'
import {trolley} from './wholeFoodsShell.js'
const black=0x282826,chrome=0xbcbfb6,coal=0x343532,linen=0xe2ded4,oak=0x81512e,
 pine=0xc59963,bag=0xc69d60,gold=0xe4b467,white=0xf9f4e9,offWhite=0xdad6c6,
 tartan=0x893a29,slate=0x364e59,moss=0x154936,tea=0x517d67
// A paper sack with an open mouth and twisted handles on both sides.
function marketBag(f,y,l,groceries,k=0){
 const H=y+.339,w=.306,d=.172,c=k%2?0xbb8c56:bag
 if(!l){f.box(0,y+.173,0,w,.342,d,c,M.MATTE);return}
 f.box(0,y+.124,0,w-.022,.241,d-.021,tint(c,.684),M.MATTE)
 for(let j of [-1,1]){
  const g=f.sub(0,0,j<0?pi:0)
  g.box(0,y+.169,d*.5,w,.338,.007,c,M.MATTE)
  g.box(0,H-.018,d*.5-.01,w-.012,.029,.011,tint(c,.914),M.MATTE)
  g.box(0,y+.028,d*.5+.006,w,.042,.008,forest,M.MATTE)
  g.box(w*.5,y+.169,0,.009,.338,d,tint(c,.886),M.MATTE)
  sign(g,0,y+.193,d*.5+.008,.189,.189,brand())
  for(let s of [-1,1])g.pipe([s*.064,H-.038,.066],[s*.064,H+.065,.076],.007,bag,M.MATTE,.007,5)
  g.pipe([-.064,H+.065,.076],[.064,H+.065,.076],.008,bag,M.MATTE,.008,5)
 }
 if(groceries){
  if(k===1){
   pack(f,.077,H-.066,-.014,.091,.241,'milk',2,l)
   f.ball(-.07,H-.002,.004,.066,leaf,M.MATTE,.063,.056,7)
  }else{
   pack(f,-.066,H-.139,.002,.118,.255,2,k,l)
   pack(f,.08,H-.112,-.016,.086,.178,6,4,l)
  }
 }
}
function fruitOn(f,x,y,z,R,l){
 for(let j=0;j<4;j++){
  const r=R.b(.042,.053)
  apple(f,x+R.b(-.013,.008)+.098*(j%2),y+r*.917,z+R.b(-.009,.009)+.096*(j>>1),
   r,[0xbe4033,0xa5291e,0x83a63f,0xd94026][j],l,R)
 }
}
// An order in progress on a staffed lane. Some have an empty belt, others
// have two separate small orders split by the narrow plastic bar.
function order(f,y,k,l,R){
 if(k===2||!l)return
 if(k===1||k===4){
  pack(f.sub(-.452,.085,.558),0,y,0,.126,.206,'coffee',k,l)
  pack(f.sub(-.464,-.141,.197),0,y,0,.094,.229,'milk',k,l)
  pack(f.sub(-.673,.18,-.192),0,y,0,.102,.208,6,3,l)
  pack(f.sub(-.827,.209,-.49),0,y,0,.098,.203,6,2,l)
  fruitOn(f,-.807,y,-.143,R,l)
  f.box(-.993,y+.022,.061,.033,.046,.565,forest,M.VINYL)
  if(k===1)pack(f.sub(-1.123,-.109,.367),0,y,0,.153,.251,2,0,l)
  return
 }
 if(k===3){
  sushiTray(f,-.505,y,-.023,.26,.17,4,l)
  pack(f.sub(-.893,.131,.715),0,y,0,.11,.281,6,6,l)
  return
 }
 for(let [x,z,w,h,t,n]of [
  [-.463,.221,.169,.281,2,5],[-.588,-.071,.096,.161,3,4],[-.668,.234,.15,.235,0,6],
  [-.865,-.086,.101,.249,'milk',2],[-.845,.21,.153,.226,5,3],[-1.114,-.158,.087,.207,4,4],
  [-.463,-.221,.128,.158,8,6]
 ])pack(f.sub(x,z,R.b(-.653,.567)),0,y,0,w,h,t,n,l)
 fruitOn(f,-1.139,y,.058,R,l)
}
// Original in-world cashier screens and prompts. No interactive terminal
// states or real prices are implied by these drawings.
function screen(mode){
 return pic('whole.pos.'+mode,172,136,(c,W,H)=>{
  c.fillStyle='#e8eadb';c.fillRect(0,0,W,H)
  c.fillStyle='#146347';c.fillRect(0,0,W,29)
  letters(c,['CHECKOUT','SCAN AN ITEM','CUSTOMER SERVICE','PICKUP','THANK YOU'][mode],W/2,14,W-10,12,'#fff8d8','Sans',724,.9)
  if(mode===1||mode===4){
   roundel(c,W*.5,72,30)
   letters(c,mode===4?'PALO ALTO':'Ready to scan',W*.5,117,W-18,13,'#175542','Sans',657,1)
  }else{
   for(let j=0;j<6;j++){
    c.fillStyle=j%2?'#c3d2c6':'#d9e2d0'
    c.fillRect(2,32+13*j,W-5,12)
    c.fillStyle='#586760'
    c.fillRect(8,36+13*j,67-j*6,3)
    c.fillRect(141,36+13*j,21,4)
   }
   c.fillStyle='#16694b'
   c.fillRect(96,114,71,16)
   letters(c,mode===3?'PICKUP':'TOTAL',132,122,57,11,'#f7f4d7','Sans',713,1)
  }
 })
}
// The plate and its support can be used on either side of the lane.
function screenUnit(f,base,k,l,s=1){
 f.box(0,base+.024,0,.323*s,.041,.191*s,black,M.METAL)
 f.pole(0,0,base,.321*s,.037,steel,M.METAL,.038,7)
 const y=base+.351*s
 f.box(0,y,0,.398*s,.319*s,.084,ink,M.MATTE)
 f.front(0,y,.044,.35*s,.278*s,0x9fb2ac,M.GLOW)
 if(!l)return
 sign(f,0,y,.049,.348*s,.274*s,screen(k),0xe9fbe5,'Sans',650,1,true)
 f.front(.17*s,y-.138*s,.043,.014,.006,0x90cc8b,M.GLOW)
 f.box(0,y,-.048,.306*s,.209*s,.051,coal,M.METAL)
 if(l===2)for(let j=0;j<6;j++)f.box(.019,y+(.076-.015*j)*s,-.075,.208*s,.007,.008,black,M.METAL)
}
function cardReader(f,y,l){
 f.pole(0,0,y,.127,.023,steel,M.METAL,.024,7)
 f.box(0,y+.128,0,.127,.053,.188,black,M.METAL)
 f.flat(0,y+.156,-.029,.106,.101,0x72aba2,M.GLOW)
 if(!l)return
 f.flat(0,y+.159,-.041,.091,.018,white,M.MATTE)
 f.box(.061,y+.137,0,.009,.046,.186,ink,M.METAL)
 for(let i=-1;i<=1;i++)for(let j=0;j<3;j++)f.box(i*.028,y+.163,.032+j*.018,.022,.006,.011,
  j===2?[0xba3d2b,gilt,0x419347][i+1]:silver,M.MATTE)
}
function scanner(f,x,y,z,l){
 f.box(x,y+.021,z,.482,.04,.496,chrome,M.CHROME)
 f.flat(x,y+.046,z,.298,.261,0x193a38,M.GLASS)
 f.box(x,y+.129,z+.204,.368,.281,.126,coal,M.METAL)
 f.box(x,y+.123,z+.131,.286,.198,.024,0x1b282a,M.GLASS)
 f.flat(x,y+.051,z,.213,.005,0x99352c,M.GLOW)
 f.front(x,y+.164,z+.269,.119,.018,0x60877b,M.GLOW)
 if(l)for(let j=0;j<6;j++)f.box(x-.192,y+.045,z-.113+j*.029,.049,.011,.008,ink,M.METAL)
}
function receipt(f,y,l){
 f.box(0,y+.086,0,.16,.171,.194,coal,M.METAL)
 f.box(0,y+.176,0,.146,.014,.136,black,M.METAL)
 f.box(0,y+.186,.016,.126,.009,.013,ink,M.METAL)
 f.beam([0,y+.191,.016],[0,y+.267,-.019],.017,.105,paper,M.MATTE)
 if(l)f.pipe([.044,y+.201,.035],[.07,y+.201,.035],.008,0x7da774,M.GLOW,.008,5)
}

function light(f,k,l,small=false){
 const closed=k===2&&!small
 const y=small?1.993:2.499,w=small?.264:.41,h=small?.337:.533
 f.pole(0,0,.797,y-.81,.027,steel,M.METAL,.022,8)
 f.box(0,y,0,w+.036,h+.048,.304,black,M.METAL)
 for(let i=0;i<4;i++){
  const front=i%2===0
  const g=f.sub(0,0,pi*.5*i),z=front?.154:w*.5+.021,d=front?w:.272
  g.front(0,y,z,d,h,closed?0x61645a:0x267643,closed?M.METAL:M.GLOW)
  g.front(0,y-h*.401,z+.003,d,.041,closed?0x7a2921:0xe6b75f,closed?M.METAL:M.GLOW)
  if(l)sign(g,0,y+.024,z+.007,d*.823,h*.717,''+(k+1),closed?linen:white,'Sans',790,.8,!closed)
 }
 f.box(0,y+h*.5+.029,0,w+.052,.049,.336,chrome,M.METAL)
}
function candy(f,l,k){
 const R=rng(61385+k*372)
 f.box(0,.732,0,.339,1.227,.951,oak,M.PLANK)
 f.box(0,1.354,.017,.368,.061,.973,grain,M.PLANK)
 f.box(0,.869,.492,.361,.982,.031,moss,M.MATTE)
 if(!l)return
 sign(f,0,1.171,.516,.223,.207,brand())
 for(let s of [-1,1]){
  const g=f.sub(0,0,s>0?pi/2:-pi/2)
  for(let j=0;j<4;j++){
   const y=.422+.224*j
   g.box(0,y,.179,.875,.036,.115,black,M.METAL)
   const turn=R.pick([-1,0,1,2]),a=R.pick([0,1,2]),b=(a+R.pick([1,2]))%3
   for(let i=-3;i<=3;i++){
    if(i===1&&j===k||R()<.069)continue
    let t=i<turn?a:b
    pack(g,i*.117+R.b(-.007,.007),y+.025,R.b(.184,.213),.093,[.152,.194,.169][t],8,t,l)
    if(i===turn||i===-3)shelfCard(g,i*.117,y,.241,t+2,k===1&&j===1,.1,.044)
   }
  }
 }
}
function till(f,o,l,R){
 const {w,d,v}=o,h=.846
 cabinet(f,w,d,h,l)
 f.box(-.772,h+.018,.002,1.452,.032,.711,ink,M.MATTE)
 for(let s of [-1,1]){
  f.box(-.783,h+.058,s*.406,1.576,.087,.085,chrome,M.METAL)
  f.box(-.783,h+.093,s*.406,1.563,.036,.061,black,M.METAL)
 }
 f.box(-.832,h+.036,.007,1.156,.018,.653,0x2e2f2d,M.FABRIC)
 f.box(-.37,h+.044,.006,.007,.009,.656,steel,M.METAL)
 order(f,h+.046,v,l,R)
 candy(f.sub(-1.454,0),l,v)
 light(f.sub(.34,-.384,-pi*.5),v,l)
 scanner(f,.102,h,0,l)
 screenUnit(f.sub(.506,-.109,pi-.087),h+.033,0,l,.923)
 cardReader(f.sub(.449,.335,-.225),h+.043,l)
 // Register receipt, change tray and shelf for filling two bags side by side.
 receipt(f.sub(.681,.203),h+.041,l)
 f.box(.587,h+.018,.012,.466,.049,.836,chrome,M.METAL)
 f.box(1.211,h+.014,0,.781,.036,.855,pine,M.PLANK)
 f.box(1.612,h+.104,0,.079,.202,.906,grain,M.PLANK)
 f.box(1.22,h+.102,-.421,.813,.184,.058,grain,M.PLANK)
 for(let i=0;i<4;i++)f.box(.97+.165*i,h+.038,0,.017,.011,.751,steel,M.METAL)
 marketBag(f.sub(1.338,-.131,-.115),h+.043,l,v===0||v===1,v)
 if(v===1||v===3)marketBag(f.sub(.982,.072,.031),h+.043,l,true,1)
 if(v===2){
  const bar=f.sub(-.446,0,-pi*.5)
  bar.box(0,1.071,0,.524,.263,.06,tartan,M.MATTE)
  bar.box(0,.959,0,.524,.054,.267,oak,M.PLANK)
  if(l)sign(bar,0,1.082,.035,.437,.123,'CLOSED',white,'Sans',703,1.32)
 }
 if(v===2)suspended(f.sub(.744,0,-pi*.5),0,0,3.471,3.976,.7,'CHECKOUT','','crate',forest,l,5.912)
}
function self(f,o,l,R){
 const v=o.v
 cabinet(f,o.w,o.d,.802,l,false)
 for(let s of [-1,1]){
  f.box(s*.497,.841,.016,.503,.064,.692,chrome,M.CHROME)
  f.box(s*.497,.875,.017,.448,.013,.649,silver,M.METAL)
  f.box(s*.757,.893,.016,.057,.131,.695,black,M.METAL)
 }
 f.box(0,.932,-.039,.53,.26,.706,black,M.METAL)
 scanner(f.sub(0,.108,pi),0,1.008,0,l)
 screenUnit(f.sub(0,-.224),1.014,1,l,1.171)
 cardReader(f.sub(.244,.281,-.32),1.066,l)
 light(f.sub(-.414,-.336),v,l,true)
 if(v!==2){
  marketBag(f.sub(.533,.009),.884,l,v===0,v)
  if(v===0)pack(f,-.438,.884,.031,.174,.284,2,1,l)
  if(v===3)fruitOn(f,-.583,.889,.027,R,l)
 }
 f.box(0,.628,.439,.399,.209,.022,ink,M.METAL)
 f.box(0,.677,.466,.252,.032,.039,steel,M.METAL)
 f.box(-.134,.613,.458,.076,.031,.059,black,M.METAL)
 if(v===2)suspended(f.sub(-.217,1.438,-pi*.5),0,0,2.879,2.835,.573,'SELF CHECKOUT','','',forest,l,4.664)
}
function pickupBag(f,x,y,z,l,k){
 const w=.268+.014*(k%3),h=.299+.012*(k%5),d=.214,c=tint(bag,1+.119*sin(k*8.1))
 f.box(x,y+h*.5,z,w,h,d,c,M.MATTE)
 f.box(x,y+h+.006,z+.027,w-.016,.024,.136,tint(c,.911),M.MATTE)
 if(!l)return
 f.box(x,y+h-.007,z+.097,w-.013,.054,.046,tint(c,1.049),M.MATTE)
 f.front(x-.049,y+.164,z+d*.5+.003,.129,.087,white,M.MATTE)
 for(let i=0;i<4;i++)f.front(x-.065,y+.132+i*.017,z+d*.5+.005,.076-.004*i,.006,ink,M.MATTE)
 sign(f,x+.073,y+.113,z+d*.5+.003,.082,.082,brand())
 f.front(x,y+.027,z+d*.5+.003,w,.024,forest,M.MATTE)
}
function pantry(f,o,l,R){
 const {w,d}=o
 const a=f.sub(1.845,0),len=w-3.773
 a.box(0,1.126,0,len-.107,2.261,d-.059,steel,M.METAL)
 const u=(len-.18)/6
 for(let k=0;k<6;k++){
  let x=(k-2.5)*u
  a.box(x,1.147,d*.5-.039,u-.033,2.118,.086,black,M.METAL)
  a.front(x,1.155,d*.5+.006,u-.093,2.006,0x687c79,M.GLASS)
  a.box(x+u*.357,1.141,d*.5+.073,.043,.768,.106,chrome,M.METAL)
  a.front(x,2.089,d*.5+.019,u-.136,.059,0xc7dfc7,M.GLOW)
  if(l)sign(a,x,1.836,d*.5+.017,.23,.233,brand())
 }
 board(a,0,2.393,.132,len-.134,.367,'PALO ALTO    •    SINCE 1989','','',moss,l)
 const b=f.sub(-2.953,0)
 b.box(0,1.122,-.212,3.734,2.249,.463,ink,M.METAL)
 for(let j=0;j<5;j++){
  const y=.148+.415*j
  b.box(0,y,.047,3.666,.038,.786,silver,M.METAL)
  if(!l)continue
  for(let n=0;n<10;n++){
   let x=(n-4.5)*.355
   if(R()>.773)continue
   pickupBag(b,x,y+.019,R.b(.119,.248),l,j*10+n)
  }
 }
 for(let i=-1;i<=1;i++)b.box(i*1.836,1.096,.391,.043,2.167,.072,chrome,M.METAL)
 b.box(0,2.213,.177,3.729,.057,.493,steel,M.METAL)
 board(b,0,2.378,.117,3.674,.347,'ORDER PICKUP','','crate',forest,l)
}
function service(f,o,l){
 const {w,d,v}=o
 cabinet(f,w,d,.996,l)
 f.box(0,1.018,0,w+.019,.067,d+.021,0xdad4c6,M.CONCRETE)
 f.box(0,1.017,d*.5+.014,w,.065,.021,black,M.METAL)
 const title=v?'PICKUP':'CUSTOMER SERVICE'
 board(f,0,.601,d*.5+.037,v?2.136:3.279,.433,title,'','',forest,l)
 if(!v)suspended(f,0,0,3.128,4.521,.694,title,'','',moss,l,5.292)
 for(let i of v?[0]:[-1,1]){
  let q=f.sub(i*1.543,0)
  screenUnit(q.sub(0,-.066,pi-.167),1.058,v?3:2,l)
  cardReader(q.sub(-.273,.285,.157),1.054,l)
  receipt(q.sub(.389,.047),1.056,l)
  if(l){
   q.box(.431,1.067,.323,.301,.021,.229,ink,M.METAL)
   q.box(.424,1.081,.332,.27,.01,.194,paper,M.MATTE)
   q.pipe([.387,1.094,.346],[.498,1.096,.37],.009,0x2a3149,M.METAL,.009,5)
  }
 }
 if(v)pickupBag(f,-1.103,1.052,.071,l,6)
 else{
  marketBag(f.sub(2.658,-.217,.063),1.054,l,true,0)
  f.box(-2.721,1.17,-.134,.221,.232,.176,forest,M.MATTE)
  if(l)sign(f,-2.721,1.158,-.039,.146,.146,brand())
  for(let i=0;i<5;i++)f.box(-2.721+i*.001,1.282+.022*i,-.128-.017*i,.194,.198,.023,i%2?white:linen,M.MATTE)
 }
}

function baskets(f,o,l){
 const {w,d,v}=o
 f.box(0,.097,0,w-.052,.102,d-.039,chrome,M.METAL)
 f.box(0,.153,0,w-.036,.062,d-.015,black,M.METAL)
 for(let s of [-1,1])for(let x of [-1,1])f.pole(s*(w*.5-.042),x*(d*.5-.051),.091,.433,.016,chrome,M.METAL,.017,6)
 const a=f.sub(0,0,v?-.069:.082)
 for(let s of [-1,1]){
  const n=6+(s>0?4:0)+(v?2:0),x=s*.264
  const b=a.sub(x,0)
  const H=.18+(n-1)*.048
  b.box(0,(.18+H)/2,0,.411,H-.175,.275,moss,M.MATTE)
  for(let j=0;j<n;j++)b.box(0,.181+j*.048,0,.453,.033,.305,j%2===0?forest:tea,M.VINYL, j===n-1?63:31)
  b.box(0,H+.033,0,.447,.026,.308,forest,M.MATTE)
  b.box(0,H+.048,0,.41,.017,.258,0x0e3125,M.MATTE)
  for(let j of [-1,1]){
   const g=b.sub(0,0,j>0?pi:0)
   g.box(0,H+.134,.149,.457,.188,.022,tea,M.VINYL)
   g.box(.218,H+.138,0,.021,.179,.295,forest,M.VINYL)
   g.box(0,H+.238,.157,.475,.026,.037,forest,M.VINYL)
   g.box(.229,H+.236,0,.027,.027,.306,forest,M.VINYL)
   if(!l)continue
   for(let h of [-1,1])for(let i=0;i<5;i++){
    g.front(h*(.074+i*.032),H+.141,.161,.015,.119,ink,M.MATTE)
   }
   sign(g,0,H+.141,.163,.116,.116,brand())
   g.pipe([-.212,H+.261,.093],[.212,H+.261,.093],.012,ink,M.MATTE,.012,6)
   for(let p of [-1,1])g.pipe([p*.216,H+.261,.093],[p*.216,H+.185,0],.009,ink,M.METAL,.01,5)
  }
 }
 if(l){
  for(let s of [-1,1])f.pipe([s*w*.402,.101,-.226],[s*w*.402,1.119,-.223],.014,steel,M.METAL,.016,6)
  board(f,0,.999,-.217,w-.125,.237,'BASKETS','','crate',moss,l)
 }
}
function cart(f,o,l){
 const v=o.v
 trolley(f,l,true)
 if(!l||!v)return
 pack(f.sub(.286,.072,.269),0,.514,0,.137,.305,2,v,l)
 pack(f.sub(.3,-.061,.634),0,.516,0,.135,.224,0,3,l)
 if(v>1){
  pack(f.sub(.096,-.006,-.863),0,.516,0,.161,.276,5,3,l)
  pack(f.sub(-.066,-.071,.181),0,.517,0,.094,.253,6,v,l)
  pack(f.sub(-.166,.096,.431),0,.517,0,.086,.196,7,1,l)
  pack(f.sub(-.132,.097,.126),0,.767,0,.091,.204,6,2,l)
 }
 if(v>2){
  let g=f.sub(.204,-.111,-.292)
  for(let j=0;j<3;j++){
   const x=.052*j
   g.pipe([x-.108,.714,.024],[x,.992,-.016],.036,0xc99650,M.MATTE,.041,7)
   g.ball(x,.99,-.015,.042,0xd6ad66,M.MATTE,.053,.041,6)
  }
 }
}
function soap(f,o,l,R){
 const {w,d}=o
 cabinet(f,w,d,.672,l)
 f.box(0,.699,0,w+.027,.079,d+.029,oak,M.PLANK)
 f.box(0,.732,0,w-.043,.017,d-.032,grain,M.PLANK)
 f.box(0,.893,0,w-.214,.332,.447,wood,M.PLANK)
 f.box(0,1.068,0,w-.165,.048,.492,pine,M.PLANK)
 const bars=[0xe0c885,0xd6876e,0xa191b3,0x8fa468,0xf1dfaf,0xb97e66]
 const hues=['HONEY','ROSE','LAVENDER','MINT','OAT','CITRUS']
 for(let j of [-1,1]){
  const g=f.sub(0,0,j===1?0:pi)
  for(let n=0;n<6;n++){
   const x=(n-2.5)*.409
   g.box(x,.763,.4,.391,.051,.32,oak,M.PLANK)
   g.box(x,.821,.555,.4,.11,.032,wood,M.PLANK)
   if(!l)continue
   for(let b of [-1,0,1])for(let a=0;a<3;a++){
    const h=round(R.b(1.038,3.691))
    for(let i=0;i<h;i++){
     const c=tint(bars[n],R.b(.924,1.059))
     let x1=x+.118*b+R.b(-.004,.004)
     let z=.279+a*.102+R.b(-.006,.005)
     g.sub(x1,z,R.b(-.077,.089)).box(0,.806+.041*i,0,.106,.04,.083,c,M.MATTE,31)
    }
   }
   sign(g,x,.82,.576,.344,.053,hues[n],white,'Narrow',773,1)
   for(let i=-1;i<=1;i++)pack(g,x+i*.116,1.096,.128,.094,.194,14,(n+3)%8,l)
  }
  board(g,0,.391,d*.5+.052,1.497,.327,'HANDMADE SOAP','','rose',0x624759,l)
 }
 if(l){
  for(let s of [-1,1])f.pole(s*.602,0,1.09,.618,.017,oak,M.PLANK,.017,6)
  for(let s of [-1,1])board(f.sub(0,0,s===1?pi:0),0,1.623,.042,1.765,.486,'WHOLE BODY','Soap by the bar','rose',0x624759,l)
 }
}
function rest(f,x,y,z,l,R,k){
 const q=f.sub(x,z,R.b(-.306,.252))
 cup(q,.19,y,-.094,k===2?white:paper,l,k%2)
 if(!l)return
 if(k===0||k===4){
  sushiTray(q,-.033,y,0,.261,.178,k,l)
  for(let i=0;i<2;i++)q.pipe([-.066,y+.014,.109+.012*i],[.154,y+.016,.125+.014*i],.004,pine,M.PLANK,.005,5)
  return
 }
 q.box(-.111,y+.006,.028,.309,.009,.233,white,M.MATTE)
 q.pole(-.078,.069,y+.019,.069,.112,linen,M.MATTE,.132,10)
 q.pole(-.078,.069,y+.087,.013,.136,paper,M.MATTE,.127,12)
 q.pole(-.078,.069,y+.099,.011,.119,0x708343,M.MATTE,.118,11)
 for(let j=0;j<8;j++){
  let a=j*TAU/8,x=cos(a)*.084-.078,z=sin(a)*.072+.069
  q.ball(x,y+.109,z,.027,[0xad3523,0xd4b263,0x809348][j%3],M.MATTE,.019,.022,5)
 }
 q.pipe([-.201,y+.124,.048],[-.307,y+.079,.106],.009,white,M.MATTE,.012,5)
}
function water(f,o,l){
 const {w,d}=o
 cabinet(f,w,d,.882,l,false)
 for(let j=-1;j<=1;j++){
  const g=f.sub(j*.777,0)
  g.box(0,1.386,-.229,.674,1.029,.211,steel,M.METAL)
  g.box(0,1.713,-.034,.652,.369,.517,chrome,M.METAL)
  g.box(0,.926,.072,.578,.062,.409,black,M.METAL)
  g.pole(0,.106,1.41,.164,.031,steel,M.METAL,.046,7)
  g.box(0,1.571,.238,.618,.056,.016,black,M.METAL)
  g.box(.139,1.562,.252,.123,.024,.012,0x86b4a4,M.GLOW)
  g.box(0,1.721,.222,.611,.217,.038,0x336f71,M.MATTE)
  if(!l)continue
  sign(g,0,1.721,.247,.543,.094,'WATER',white,'Sans',720,1)
  for(let y=0;y<8;y++)g.box(0,.958,-.094+.044*y,.518,.01,.023,steel,M.METAL)
 }
}
function windowSeat(f,o,l,R){
 const {w,d}=o,h=1.038,n=round(w/1.211),len=w/n
 f.box(0,h-.041,0,w,.083,d,grain,M.PLANK)
 f.box(0,h-.081,.009,w-.033,.108,d-.024,oak,M.PLANK)
 f.box(0,.609,-.197,w-.102,.734,.167,wood,M.PLANK)
 f.box(0,.224,-.191,w-.142,.121,.148,tint(oak,.796),M.PLANK)
 f.pipe([-w*.491,.291,.146],[w*.491,.291,.146],.027,ink,M.METAL,.027,8)
 for(let j=0;j<=n;j++){
  const x=(j/n-.5)*(w-.099)
  f.box(x,.488,0,.057,.968,d-.08,wood,M.PLANK)
  f.pipe([x,.313,.148],[x,.153,.219],.024,ink,M.METAL,.024,6)
 }
 if(n>4){
  for(let j of [0,1,5])rest(f,-3.763+1.211*j,h,.018,l,R,j)
 }else rest(f,-.023,h,.016,l,R,4)
 if(l)for(let s of [-1,1]){
  let g=f.sub(s*(w*.5-.238),-.131)
  g.box(0,h+.083,0,.246,.158,.112,steel,M.METAL)
  g.box(0,h+.169,0,.214,.018,.073,black,M.METAL)
  g.box(0,h+.19,0,.144,.056,.051,paper,M.MATTE)
  sign(g,0,h+.078,.059,.098,.098,brand())
 }
}
function chair(f,h,l,high){
 let c=high?oak:pine
 for(let i of [-1,1])for(let s of [-1,1]){
  f.pipe([i*.177,.016,s*.183],[i*.149,h-.016,s*.149],.019,coal,M.METAL,.017,6)
  if(i>0)f.pipe([i*.17,.227,s*.167],[-i*.168,.227,s*.167],.011,ink,M.METAL,.011,6)
 }
 f.box(0,h-.039,0,.416,.066,.382,c,M.PLANK)
 f.box(0,h-.004,.006,.398,.024,.371,pine,M.PLANK)
 for(let s of [-1,1]){
  f.pipe([s*.164,.229,-.171],[s*.164,.229,.171],.012,coal,M.METAL,.012,6)
  f.pipe([s*.147,h-.091,-.148],[s*.171,h+(high?.166:.395),-.219],.018,ink,M.METAL,.017,6)
 }
 f.box(0,h+(high?.111:.333),-.218,.403,.123,.052,c,M.PLANK)
 if(!high)f.box(0,h+.194,-.193,.397,.067,.042,oak,M.PLANK)
}
function table(f,o,l,R){
 const h=.752
 f.box(0,h-.027,0,o.w,.059,o.d,pine,M.PLANK)
 f.box(0,h-.083,0,o.w-.089,.082,o.d-.091,oak,M.PLANK)
 for(let s of [-1,1]){
  f.pole(.326*s,0,.019,h-.116,.036,ink,M.METAL,.033,8)
  f.pole(.326*s,0,.011,.043,.189,coal,M.METAL,.158,8)
 }
 rest(f.sub(0,0,pi),-.083,h+.004,.176,l,R,0)
 rest(f,.133,h+.004,.17,l,R,2)
}
export function checkout(f,o,l){
 const R=rng(o.x*641.32+o.z*9.11)
 switch(o.kind){
  case 'till':till(f,o,l,R);break
  case 'self':self(f,o,l,R);break
  case 'desk':service(f,o,l);break
  case 'locker':pantry(f,o,l,R);break
  case 'basket':baskets(f,o,l);break
  case 'cart':cart(f,o,l);break
  case 'soap':soap(f,o,l,R);break
  case 'water':water(f,o,l);break
  case 'stool':chair(f,.753,l,true);break
  case 'chair':chair(f,.447,l,false);break
  case 'table':table(f,o,l,R);break
  case 'window':windowSeat(f,o,l,R);break
  default:throw Error('unknown checkout fixture '+o.kind)
 }
}
