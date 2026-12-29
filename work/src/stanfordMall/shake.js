import {M,pi,min,sin,cos,rng} from '../palette.js'
import {glazing} from '../display.js'
import {pic,sign,textFit} from '../atlas.js'
import {bush} from '../garden.js'
import {footprint} from './axis.js'
import {W,north,diag,quarryWalk,shackPoly,party,glassDoor,driveDoor} from './buildingWPlan.js'
import {wall,span,barrier,openPair,letters,rail,slab,canopy,boards,vents,soffitLamp,black,chrome,milk,glow} from './shopfront.js'
import {tables,bench,outdoor,beech,cup} from './table.js'

const lime=0x91bf4a,cedar=0xd0a16d,oil=0x28292c,malt=0xbc8448,copper=0x785839
const signs=0xf8f8ef,screen=0x2e3533,eat=0x232c23,cream=0xe2d1b1
const lights=0xffde89,glint=0xfff2b4,delhi=0xb9794c
// Public photos show the narrow white channel letters and a separate
// grass-green burger. Its rounded tubes hold up from between the two doors.
function burgerMark(q,u,y,z,l,h=1){
 const p=q.sub(u,z,0,y)
 const rod=(a,b,r=.024)=>p.pipe([a[0]*h,a[1]*h,0],[b[0]*h,b[1]*h,0],r*h,lime,M.GLOW,r*h,l===2?7:4,false)
 const stroke=(s,r)=>{for(let j=1;j<s.length;j++)rod(s[j-1],s[j],r)}
 let top=[[-.444,.132],[.444,.132]]
 for(let i=0;i<=12;i++){
  let a=i*pi/12
  top.push([.444*cos(a),.203+.27*sin(a)])
 }
 top.push([-.444,.132])
 stroke(top)
 stroke([[-.428,-.105],[-.424,-.202],[.424,-.202],[.428,-.105]])
 const bun=[[-.439,-.303],[.439,-.303],[.427,-.389],[.344,-.442],[-.344,-.442],[-.427,-.389],[-.439,-.303]]
 stroke(bun)
 for(let k=0;k<4;k++)stroke([[-.443+.221*k,-.034],[-.332+.221*k,.036],[-.222+.221*k,-.034]])
}
function panelMark(f,x,w,l){
 letters(f,x+.446,4.526,.083,w-.971,1.006,'SHAKE SHACK',signs,'"Avenir Next","Helvetica Neue",sans-serif',300,-1,true,.061)
 burgerMark(f,x-w*.43,4.529,.129,l,.803)
 // Two bent guide rails support the freestanding letters.
 if(l){
  for(let i=0;i<12;i++)f.box(x-w*.442+i*.884*w/11,4.147,.042,.03,.241,.061,0x555651,M.METAL)
  for(let y of [4.206,4.747])f.box(x,y,.032,w*.914,.022,.056,0x484e4f,M.METAL)
 }
}
const boardText=[
 ['SHAKES','Vanilla','Chocolate','Strawberry','Black & White','Salted Caramel','Coffee','CONCRETES','Golden State','Pie Oh My','Classic Shake','Floats','Cups & Cones'],
 ['DRINKS','Shack Lemonade','Fifty / Fifty','Iced Tea','Organic Juice','Orange Soda','Sparkling Water','BEER & WINE','ShackMeister','Pale Ale','Shack Red','House White','Craft Cider'],
 ['BURGERS','ShackBurger','SmokeShack','Shack Stack','Veggie Shack','Hamburger','Cheeseburger','CHICKEN','Chicken Shack','Chicken Bites','CRINKLE CUT','Fries','Cheese Fries']]
function menuPrint(j){
 return pic('ssc.shake.food.'+j,128,336,(g,w,h)=>{
  const k=j>>1
  if(!(j%2)){
   g.fillStyle='#252925';g.fillRect(0,0,w,h)
   for(let [i,s]of boardText[k].entries()){
    const title=s===s.toUpperCase(),t=19+i*22.67
    if(title){
     textFit(g,s,53,t,91,12,'Sans',700,'#fdf7ce',3)
     g.fillStyle='#9abe42';g.fillRect(8,t+8,w-17,1.4)
    }else{
     textFit(g,s,w*.462,t,90,9,'Sans',500,'#eee8d2')
     g.fillStyle='#8b9c63';g.fillRect(w-15,t-3,8,4)
    }
   }
   textFit(g,'STANFORD',64,h-15,85,7,'Sans',650,'#9bc84c',11)
   return
  }
  const s=k===0
  g.fillStyle=s?'#e6ecce':'#fbe0ac';g.fillRect(0,0,w,h)
  g.fillStyle=s?'#c7af91':'#4b8da3';g.fillRect(0,166,w,170)
  textFit(g,s?'VEGGIE':'SMOKE',w/2,34,w*.85,15,'Sans',750,'#658529')
  textFit(g,'Shack',w/2,56,w*.88,17,'Sans',900,'#342b21')
  g.fillStyle='#ce8134';g.beginPath();g.ellipse(64,101,47,26,0,0,Math.PI*2);g.fill()
  for(let [i,c]of ['#ffa338','#5b811b','#cb5028','#ffe170','#69392a','#ce7831'].entries()){
   g.fillStyle=c;g.fillRect(17,99+8*i,94,8.1)
  }
  textFit(g,s?'LOCAL':'HOT',w/2,205,w*.81,19,'Sans',750,'#fffae3')
  textFit(g,s?'Concretes':'Chicken',w/2,233,w*.88,17,'Sans',800,'#ffe9b9')
  g.fillStyle='#e5cc98';g.fillRect(24,278,80,19)
  g.fillStyle='#f6e8c9';g.beginPath();g.ellipse(61,275,30,18,-.376,0,Math.PI*2);g.fill()
 })
}
function kioskFace(){
 return pic('ssc.shake.till',116,92,(g,w,h)=>{
  g.fillStyle='#e5ded0';g.fillRect(0,0,w,h)
  g.fillStyle='#537934';g.fillRect(0,0,w,h*.235)
  textFit(g,'ORDER HERE',w/2,h*.12,w*.72,9,'Sans',600,'#ffffff',4)
  for(let j=0;j<3;j++)for(let i=0;i<4;i++){
   let x=7+i*27,y=29+j*20
   g.fillStyle='#faf3e6';g.fillRect(x,y,21,15)
   g.fillStyle=['#d6a158','#adbea8','#ad5c26','#c37d31'][(i+j)%4]
   g.beginPath();g.ellipse(x+10,y+6,8,4,0,0,Math.PI*2);g.fill()
   g.fillStyle='#353431';g.fillRect(x+3,y+12,15,1.1)
  }
 })
}
function kiosks(f,l){
 const q=f.sub(party-.11,-3.53,pi*.5)
 boards(q,-3.466,3.447,.034,4.069,.082,l,cedar,0,M.MAPLE,.148)
 q.box(0,.842,.187,6.725,.08,.411,0x967247,M.PLANK)
 q.box(0,.163,.097,6.884,.308,.177,black,M.METAL)
 q.box(0,3.849,.11,6.912,.142,.289,delhi,M.MAPLE)
 for(let j=0;j<5;j++){
  const x=(j-2)*1.334,r=q.sub(x,0)
  r.box(0,2.409,.102,.968,2.208,.123,j%2?cream:screen,M.MATTE)
  r.front(0,2.409,.167,.938,2.143,0xf8efda,M.SIGN,menuPrint(j),1.12)
  r.box(0,1.087,.28,.129,.441,.111,black,M.METAL)
  r.box(0,1.24,.303,.43,.328,.091,black,M.MATTE)
  r.front(0,1.245,.352,.382,.268,0xf1fff4,M.LIT,kioskFace())
  if(!l)continue
  for(let s of [-1,1]){
   r.box(.31*s,3.633,.076,.031,.212,.041,black,M.METAL)
   r.pipe([.318*s,3.781,.09],[.318*s,3.781,.515],.017,charcoal,M.METAL)
   r.pipe([.318*s,3.788,.471],[.318*s,3.675,.404],.068,oil,M.METAL,.085,7)
   r.pipe([.318*s,3.675,.404],[.318*s,3.666,.396],.069,glow,M.GLOW)
  }
  r.box(.043,.932,.298,.243,.149,.123,black,M.METAL)
  r.front(.043,.937,.362,.158,.054,0x82bc6b,M.GLOW)
  if(l===2)for(let k=0;k<6;k++)r.box(.052+(k%3-1)*.038,.892-Math.floor(k/3)*.023,.363,.032,.017,.013,chrome,M.MATTE)
 }
}
const charcoal=0x26282a
function pickup(f,l){
 const q=f.sub(18.169,-7.153)
 q.box(0,.46,-.157,5.179,.917,.815,0x3d3e36,M.GLAZE)
 q.box(0,.927,-.111,5.23,.096,.991,0xd1ccc2,M.TERRAZZO)
 q.box(0,.29,.262,5.132,.577,.036,0x262925,M.GLAZE)
 q.box(0,2.742,.091,5.198,.357,1.143,cedar,M.MAPLE)
 q.box(0,2.708,.675,5.235,.21,.047,copper,M.METAL)
 letters(q,0,2.707,.707,4.963,.187,'FROZEN CUSTARD • FRIES • SHAKES • CONES',milk,'Sans',450,7,true,.021,false)
 q.box(0,3.59,-.269,5.199,1.352,.229,oil,M.METAL)
 q.box(.01,1.74,-2.618,5.029,3.756,.21,cream,M.BRICK)
 q.box(-.16,.666,-2.203,4.393,1.33,.629,0xaaa79e,M.METAL)
 q.box(.31,1.711,-2.243,3.383,.728,.27,chrome,M.METAL)
 sign(q,.31,1.72,-2.102,1.373,.133,'PICK UP',0x639134,'Sans',650,8)
 q.pole(-1.016,.008,.979,.222,.061,oil,M.METAL)
 q.box(-1.016,1.26,.065,.42,.256,.071,black,M.METAL)
 q.front(-1.016,1.26,.109,.37,.196,0x8fba6a,M.LIT,kioskFace())
 if(l){
  for(let i=0;i<6;i++)q.box(0,.056+.142*i,.287,5.137,.007,.012,0x61504a,M.METAL)
  for(let i=-2;i<=2;i++){
   const X=i*.742
   q.box(X,1.512,-2.067,.359,.268,.136,i%2===0?cedar:charcoal,M.METAL)
   q.front(X,1.522,-1.989,.224,.097,i%2===0?0x9dc149:glow,M.GLOW)
   for(let j=0;j<3;j++)cup(q.sub(-.132,0,0,1.327),X+j*.127,-1.937)
   soffitLamp(q,X,2.562,.22,l,chrome)
  }
  for(let i=0;i<4;i++){
   const a=.46+i*.424
   q.box(a,1.118,0,.294,.291,.179,0xbe9364,M.MATTE)
   q.box(a,1.259,0,.303,.046,.097,0x936d3e,M.MATTE)
   burgerMark(q,a,1.145,.091,1,.078)
  }
 }
 const d=f.sub(15.56,-10.581,pi*.5)
 d.box(0,1.557,.014,6.994,3.112,.254,0xac7b51,M.MAPLE)
 library(d,l)
 boards(d,-3.449,3.447,.101,2.681,.09,l,cedar,.16,M.PLANK,.121)
 d.box(1.242,.472,.482,2.682,.944,.793,0x353534,M.METAL)
 d.box(1.242,.975,.481,2.711,.083,.902,0xb3aaa0,M.STONE)
 d.box(1.177,1.556,.348,1.566,1.102,.504,aluminium,M.METAL)
 d.box(1.177,1.361,.581,1.452,.57,.157,oil,M.METAL)
 d.box(1.177,1.79,.658,1.546,.328,.191,chrome,M.METAL)
 d.disk(1.173,1.787,.757,.151,.153,0xac231f,M.METAL,16)
 d.box(1.177,1.052,.747,1.532,.068,.281,0x868383,M.METAL)
 if(l)for(let i=0;i<7;i++){
  const u=.607+i*.188
  d.box(u,1.561,.742,.124,.133,.11,[0x8f1d1b,0x1f4354,0x5d832f,0x683d29][i%4],M.METAL)
  d.pole(u,.751,1.417,.116,.021,black,M.METAL)
  d.box(u,1.317,.718,.031,.235,.021,chrome,M.CHROME)
 }
 d.box(-.676,1.257,.298,1.137,2.514,.241,oil,M.METAL)
 d.box(-.676,1.191,.422,.945,2.379,.066,copper,M.MAPLE)
 d.pole(-1.057,.544,.867,.314,.018,chrome,M.CHROME)
}
const aluminium=0xb2b2a9
function library(d,l){
 // Pickup shelves are tucked against the return by the drinks. Printed
 // chits, paper bags and the overhead blade are separate from the till.
 let f=d.sub(-2.181,.129)
 f.box(0,1.473,.079,1.734,2.918,.088,0x433f32,M.STONE)
 for(let k=0;k<14;k++)f.box(0,.229+k*.18,.141,1.719,.162,.032,0x534f42,M.MAPLE)
 f.box(0,2.367,.361,1.811,.479,.511,0x232924,M.METAL)
 f.box(0,2.678,.334,1.898,.075,.641,cedar,M.MAPLE)
 sign(f,0,2.368,.618,1.632,.168,'ONLINE PICK-UP',milk,'Sans',500,3,true,true)
 for(let i=0;i<3;i++){
  const p=f.sub(0,0,0,.908+i*.414)
  p.box(0,-.047,.369,1.721,.069,.532,cedar,M.MAPLE)
  p.box(0,-.055,.644,1.714,.047,.036,malt,M.MAPLE)
  for(let u of [-.74,.74])p.box(u,-.078,.405,.041,.088,.478,oil,M.METAL)
  if(l<2)continue
  for(let j=0;j<4;j++){
   if((i*5+j*3)%8<4)continue
   let q=p.sub(-.558+.378*j,.417,.072*(i-j))
   q.box(0,.152,0,.219,.326,.185,0xd5b179,M.MATTE,31)
   q.box(0,.295,0,.217,.076,.113,0xba9a64,M.MATTE)
   q.box(0,.329,0,.221,.018,.079,0xdec08d,M.MATTE)
   q.front(.012,.246,.093,.079,.122,milk,M.MATTE)
   for(let t=0;t<4;t++)q.front(.012,.203+t*.023,.094,.051-.006*t,.006,0x414039)
   burgerMark(q,0,.121,.094,1,.131)
  }
 }
 f.box(0,.412,.331,1.766,.819,.537,0x1f2722,M.METAL)
 if(l)for(let j=0;j<5;j++)f.front(0,.181+j*.117,.604,1.593,.019,0x494b40)
}
function ceiling(f,l){
 // Real truss runs, clipped against the glass prow. Every bottom
 // flange is painted Shack green. The pendants drop below that plane.
 slab(f,shackPoly,4.092,.237,oil,M.METAL,oil,0x352a21)
 if(!l)return
 const pitch=1.345,green=0x79a938
 for(const s of [-1,1]){
  const theta=s*.773,c=cos(theta),v=sin(theta),hub=f.sub(12.193,-4.114,theta)
  const path=[[.276,-.062],[20.696,-.062],[20.696,-7.108],[15.57,-7.108],[15.57,-13.873]].map(([x,z])=>[(x-12.193)*c+(z+4.114)*v,(z+4.114)*c-(x-12.193)*v])
  for(let i=-10;i<11;i++){
   const r=(i+.5)*pitch,ends=[]
   for(let j=0;j<path.length;j++){
    const [x,z]=path[j],[X,Z]=path[(j+1)%path.length]
    if((z>r)===(Z>r))continue
    ends.push(x+(X-x)*(r-z)/(Z-z))
   }
   ends.sort((a,b)=>a-b)
   for(let k=0;k<ends.length;k+=2){
    let a=ends[k],b=ends[k+1]
    if(b-a<.108)continue
    hub.box((a+b)*.5,3.857+s*.004,r,b-a,.463,.123,0xb67d46,M.MAPLE)
    hub.box((a+b)*.5,3.602+s*.004,r,b-a,.061,.135,green,M.METAL)
    if(l===2)for(let t=a+.249;t<b-.147;t+=.461){
     hub.pole(t,r,3.529,.047,.024,0x41372a,M.METAL,.018,5,false)
     hub.ball(t,3.526,r,.018,glint,M.GLOW,.024,.019,5)
    }
   }
  }
 }
 for(let [x,z,p]of [[5.541,-2.251,.558],[11.155,-2.131,.98],[16.728,-3.282,1.293],[12.215,-7.379,.928]]){
  const t=f.sub(x,z,.773)
  for(let i=0;i<4;i++){
   const q=t.sub(0,0,i*pi/2)
   q.box(0,3.271,p,2*p+.082,.117,.089,oil,M.METAL)
   q.box(0,3.203,p,2*p+.078,.048,.082,0xffeac3,M.GLOW)
   q.box(.147,3.441,p,.033,.307,.029,oil,M.METAL)
  }
 }
}
// Outside the glass are the two split awnings with their square steel
// frames and timber soffits. Both thresholds remain open.
function face(f,l,front){
 const D=front?glassDoor:driveDoor,h=3.872,H=6.221
 const L=front?party:18.5
 const start=front?2.392:2.571,end=front?16.414:14.553
 if(front)boards(f,.043,start,0,h,.181,l,cedar,0,M.MAPLE,.176)
 else boards(f,end,L-.037,0,h,.19,l,cedar,.008,M.MAPLE,.161)
 if(front)boards(f,end,L-.052,0,h,.193,l,cedar,0,M.MAPLE,.183)
 else boards(f,0,start,0,h,.181,l,cedar,0,M.MAPLE,.167)
 wall(f,.012,L-.018,h,H-h,0x27272b,M.BRICK,.232)
 rail(f,0,L,H-.037,.283,.086,0x393834,-.094)
 for(let [a,b]of [[start,D-1.236],[D+1.177,end]]){
  glazing(f,(a+b)/2,b-a,.067,h,Math.round((b-a)/1.43),l?0x524a3e:charcoal,l,-.047,2.47,.056,.291)
  rail(f,a,b,.061,.169,.123,0x292a2a,-.056)
 }
 openPair(f,D,-.035,2.354,h,0x383431,l)
 for(let x of [start,end])f.box(x,h/2,-.047,.102,h,.174,oil,M.METAL)
 for(let x of [D-1.214,D+1.214])f.box(x,1.313,-.047,.068,2.625,.19,oil,M.METAL)
 wall(f,D+1.204,D+2.003,0,h,cedar,M.PLANK,.138,.034)
 if(l)boards(f,D+1.207,D+1.999,.031,h-.127,.041,l,cedar,.074,M.MAPLE,.131)
 const [a,b,d]=front?[5.536,20.274,4.091]:[2.474,15.419,2.609]
 if(l){
  // Vertical castellated timber at the doors. Thin mortar beds in
  // the dark screen read obliquely from the two pedestrian approaches.
  for(let j=1;j<18;j++)f.front(L*.5,h+j*.129,.004,L-.054,.012,0x424341,M.MATTE)
  for(let x=(front?end+.05:.126);x<(front?L:start);x+=.319)f.box(x,h*.5,.039,.083,h,.103,cedar,M.MAPLE,15)
  if(front){
   f.box(D,2.765,.043,1.368,.323,.061,0x5b8d3d,M.METAL)
   sign(f,D,2.769,.082,1.211,.157,'ORDER HERE',signs,'Sans',550,4,true)
  }else{
   f.front(D,2.796,.064,1.166,.288,0x659136)
   sign(f,D,2.798,.069,1.109,.138,'PICK UP HERE',signs,'Sans',560,3,true)
  }
 }
 panelMark(f.sub(0,front?d-.04:d-.128),front?15.504:10.56,front?9.282:8.121,l)
 canopy(f,a,b,d,3.949,signs,cedar,l,{h:.188,n:front?7:6,slats:true})
 for(let x of front?[5.61,10.008,15.15,20.193]:[2.55,6.78,11.066,15.354]){
  f.box(x,1.941,d-.073,.089,3.909,.101,0xe8e7db,M.METAL)
  f.box(x,.085,d-.074,.168,.17,.166,0xb6afa3,M.CONCRETE,31)
  if(l)f.box(x,3.929,d*.5,.12,.232,d+.048,signs,M.METAL)
 }
 if(front){
  // The narrow inset under the west leaf shelters the porch seats.
  f.box(5.576,3.644,2.053,.096,.176,4.049,signs,M.METAL)
  f.box(20.215,3.647,2.02,.103,.183,3.899,signs,M.METAL)
 }
}
const porch=[
 [7.176,1.814,0,1.257,[23,31,28]],[9.126,1.827,0,.749],
 [14.089,1.958,0,.733,[26,33]],[16.402,1.842,0,1.264,[31,21,0,26]],
 [18.453,1.891,0,.861]
]
const deck=[
 [4.123,1.232,pi/2,.735,[25,30]],[11.858,1.236,pi/2,.674],[14.036,1.246,pi/2,.686,[26,22]]]
const stools=[
 [7.443,-1.236,0,1.264,[21,30,0,32],1],[9.066,-1.236,0,1.253,[],1],
 [14.491,-1.236,0,.74,[22,27],1],[15.671,-1.236,0,.74,[],1],
 [16.947,-1.236,0,.749,[23,31],1],
 [12.324,-6.124,pi*.5,1.248,[0,21,24,31]]
]
const alongNorth=[
 [2.893,-1.202,0,.699,[30,23],1],[4.124,-1.202,0,.681,[],1],
 [5.428,-1.202,0,.714,[22,27],1],[11.196,-1.224,0,.718,[26,0],1]
]
const benches=[[0,8.269,3.541],[0,15.765,3.785],[1,4.141,3.734],[1,11.291,1.73]]
const sills=[[0,glassDoor,party],[1,driveDoor,18.5]]
function furniture(b,l,plan){
 const F=W(b),N=north(b)
 for(let [n,x,w]of benches){
  const q=(n?N:F).sub(x,-.581,pi)
  if(plan)plan.nav.push(g=>g.rect(q,0,-.03,w,.567))
  else bench(q,w,l,0xd6a877,0x5a5958)
 }
 tables(F,l,plan,stools,beech)
 tables(N,l,plan,alongNorth,beech)
 tables(quarryWalk(b),l,plan,porch,outdoor)
 tables(north(b,.15),l,plan,deck,outdoor)
}
function draw(b,k,l){
 const f=W(b),n=north(b)
 slab(f,shackPoly,-.019,.019,0xbda997,M.TERRAZZO)
 ceiling(f,l)
 face(f,l,true);face(n,l,false)
 f.box(.243,3.102,-.086,.314,6.233,.227,oil,M.METAL)
 wall(f,party-.194,party,-.023,6.239,oil,M.METAL,.229,.021)
 wall(n,0,.177,-.021,6.247,oil,M.METAL,.226)
 // Off the public floor the hood and kitchen meet the shared service wall.
 let q=f.sub(party,0,pi*.5)
 wall(q,-20.508,0,-.019,7.51,0x603e34,M.STUCCO,.238,.098)
 let a=n.sub(0,0,-pi*.5)
 wall(a,0,1.348,0,7.564,0x525253,M.BRICK,.2)
 a=n.sub(0,1.34)
 wall(a,-14.88,0,0,7.552,0x393838,M.BRICK,.241)
 boards(a,-11.637,-.1,.022,3.992,.068,l,cedar,.058,M.MAPLE,.158)
 if(l){
  for(let x=-14.742;x<0;x+=1.594)a.box(x,5.78,.021,.021,3.463,.034,0x242425,M.METAL)
  // Living edge of the utility return.
  const r=rng(22902)
  for(let i=0;i<19;i++){
   bush(a,r.b(-14.1,-11.99),r.b(.094,3.343),.211,.513,.863,r.pick([0x57682d,0x37532a,0x71873d]),r,l)
  }
  a.box(-10.08,1.082,.161,1.817,2.144,.073,0x363636,M.METAL)
  burgerMark(a,-10.08,1.204,.275,l,1.042)
  sign(a,-10.08,.408,.202,1.419,.129,'SHAKE SHACK',milk,'Sans',400,1)
 }
 slab(f,shackPoly,5.409,.236,0xb5ab96,M.ROOF)
 const roof=f.sub(0,0,0,5.644)
 vents(roof,10.888,-4.11,2.842,2.38,l)
 vents(roof,17.492,-7.408,2.627,3.051,l)
 if(!l){
  f.box(17.954,1.012,-7.36,5.755,2.021,.823,cedar,M.MAPLE)
  f.box(15.581,1.744,-10.814,.457,3.489,7.159,cedar,M.MAPLE)
  return
 }
 furniture(b,l)
 kiosks(f,l);pickup(f,l)
 if(l===2){
  // Narrow floor seams and green mats visible through the propped doors.
  for(let [i,u]of sills){
   const q=i?n:f
   q.flat(u,.005,-.794,2.528,1.318,0x53524b,M.FABRIC)
   q.flat(u,.006,-.712,2.472,.021,0x9daf74)
   q.flat(u,.006,-.789,2.472,.032,0x9daf74)
  }
  for(let x=4.45;x<20.67;x+=2.12){
   const length=Math.min(13.2,x*.873)
   f.flat(x,.003,-length*.5,.007,length,0x978771,M.STONE)
  }
 }
}
export function shake(plan){
 plan.add(...diag(11.98,-4.73),19.4,draw)
 furniture(null,0,plan)
 const f=W(null),n=north(null)
 plan.nav.push(g=>{
  for(let [i,door,L]of sills){
   const q=i?n:f
   span(g,q,0,door-1.11);span(g,q,door+1.11,L)
   for(let s of [-1,1])span(g,q,door+s*1.06-.055,door+s*1.06+.055,.556,1.104)
   const v=i?2.536:4.018
   for(let x of i?[2.55,6.78,11.066,15.354]:[5.61,10.008,15.15,20.193])g.post(q,x,v,.084)
  }
  span(g,n,-14.88,0,1.34,.224)
  span(g,n,-14.289,-11.907,1.704,.533)
  span(g,n,-11.12,-9.029,1.536,.195)
  g.rect(n,0,.633,.23,1.351)
  // Rear prep areas and equipment islands stay behind the service counter.
  g.poly(footprint(f,[[15.426,-6.714],[15.44,-14.6],[20.84,-20.485],[20.84,-6.7]]))
  g.rect(f,20.509,-3.559,.603,6.638)
  g.rect(f,15.156,-12.761,.613,1.689)
  g.rect(f,14.956,-9.343,.687,2.795)
  barrier(g,f,[[party,0],[party,-20.515]],.118)
 })
 for(let [x,z,a,k,col]of [
  [18.737,-3.417,-.054,24],[18.852,-5.192,.053,28],[17.645,-4.96,.379,36],
  [15.946,-5.383,-1.478,27],[13.524,-9.508,-.06,38],[7.793,-4.862,-1.698,39],
  [6.347,3.312,-.719,36],[10.937,5.43,-.366,34]
 ])plan.stand(f.sub(x,z,a),k,col)
 for(let [x,z]of [[11.764,2.1],[10,-4],[7.27,-5.582],[17.972,-3.961],[17.139,-7.38],[13.14,-11.81]])plan.light(...diag(x,z),5.928,1.162)
}
