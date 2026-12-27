// 203 and 205. Black and white tile and steel mixing line at Scoop.
// Oklava has a railed seating platform on the right of the entry and a
// clear aisle on the left, pendant lights and a glazed pastry counter.
import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,rng,tint,M} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
import {iron,silver,paper,bronze} from './millwork.js'
import {tablet,displayCase} from './display.js'
import {bush} from './garden.js'

const steel=0xb7b9b4,copper=0x984e31,honey=0xc68238,malt=0x985529,syrup=0x603d27,cone=0xd7a462
const almond=0xebe2d1,plaster=0xf1ede1,stone=0xada598,leaf=0x47692c,vanilla=0xf9eac9,sun=0xffc261
const gray=0x4c4944,red=0xaa3a24,teal=0x388a91,chocolate=0x62332a,berry=0xc84b67,lemon=0xefb925
const chalk=0x232425,rim=0x555044,light=0xffe9b9,olive=0x99a134,oil=0x936337,slate=0x464746
const F=.162
const world=(b,x=0,z=0,a=0)=>new Frame(b,x,z,a,F)
const flavors=['Vanilla bean','Caramel','Dark chocolate','Cookies & cream','Mint chip','Coffee','Strawberry','Lemon sorbet']
const cream=[0xffefc9,0xd79b52,0x79422e,0xe1d6c4,0xc8dfb3,0xba8c6b,0xe7a2a1,0xf0cf5e]
function flavorBoard(){
 return pic('Scoop chalk board',384,228,(g,w,h)=>{
  const r=rng(203)
  g.fillStyle='#292e2c';g.fillRect(0,0,w,h)
  for(let j=0;j<3000;j++){
   g.fillStyle='rgba(230,240,220,'+r.b(.031,.191)+')'
   g.fillRect(r()*w,r()*h,r.b(1,3),r.b(.5,1.3))
  }
  textFit(g,'Today’s flavors',192,34,310,47,'Script',400,'#f6cb84',1)
  for(let j=0;j<8;j++){
   let x=98+188*(j%2),y=87+32*(j>>1)
   textFit(g,flavors[j],x,y,146,19,'Fraunces',506,j===3||j===6?'#fdc0b0':'#f7f1df',1,true)
   g.beginPath();g.arc(x-83,y,3,0,TAU);g.fillStyle='#b8d7cc';g.fill()
  }
  for(let y of [65,206]){g.fillStyle='#9bc4af';g.fillRect(21,y,342,1.7)}
 })
}
function churn(q,l,k){
 // A stand mixer, bent wire whisk, bowl, stand and polished feed line.
 q.box(0,.942,0,.417,.473,.157,steel,M.METAL)
 q.box(0,.797,.117,.436,.054,.346,iron,M.METAL)
 q.box(0,1.051,.019,.218,.511,.173,red,M.METAL)
 q.ball(0,1.34,.147,.125,red,M.METAL,.101,.228,10)
 q.box(0,1.337,.131,.241,.141,.312,red,M.METAL)
 q.pole(0,.236,1.116,.213,.026,steel,M.CHROME)
 q.pole(0,.211,.829,.112,.078,steel,M.CHROME,.152,13)
 q.pole(0,.211,.934,.169,.152,steel,M.CHROME,.161,13)
 q.pole(0,.211,1.092,.018,.171,silver,M.CHROME,.17,13)
 q.pole(0,.211,1.111,.003,.147,cream[k%8],M.MATTE,.145,11)
 if(l===2){
  q.ring(.148,1.033,.261,.073,.053,.009,steel,M.CHROME,13,-pi*.63,pi*.44)
  for(let d of [-1,0,1]){
   q.pipe([0,1.19,.24],[.057*d,1.096,.23],.006,steel,M.CHROME)
   q.box(.124*d,1.339,.331,.013,.016,.061,iron,M.METAL)
  }
  q.box(0,1.339,.369,.146,.024,.015,steel,M.CHROME)
  q.pole(0,-.136,.811,1.136,.047,steel,M.CHROME)
  q.pipe([0,1.897,-.136],[0,1.753,.278],.028,silver,M.CHROME)
  q.pole(0,.278,1.426,.334,.027,steel,M.METAL)
 }
}
function iceBox(f,l){
 let q=f.sub(19.11,-15.678,pi/2)
 q.box(0,.392,0,2.936,.777,.921,iron,M.METAL)
 q.box(0,.386,.458,2.913,.542,.037,0xa9aeac,M.METAL)
 q.box(0,.694,.462,2.921,.051,.057,steel,M.CHROME)
 for(let k=0;k<4;k++){
  q.box(.713*(k-1.5),.382,.482,.698,.521,.03,k%2===0?teal:almond,M.MATTE)
  q.disk(.713*(k-1.5),.381,.504,.141,.141,k%2===0?paper:teal,M.FABRIC,12)
  sign(q,.713*(k-1.5),.395,.508,.229,.109,'scoop',k%2===0?teal:paper,'Script',400)
 }
 displayCase(q,0,-.015,2.956,.585,.912,.783,l,steel)
 q.front(0,1.08,.453,2.918,.539,0x590100,78)
 for(let a of [-1,1])q.sub(1.471*a,0,-a*pi/2).front(0,1.089,0,.906,.588,0x480100,78)
 q.box(0,.986,.038,2.876,.223,.853,steel,M.METAL)
 const r=rng(1599)
 for(let i=0;i<8;i++){
  let p=q.sub((i%4-1.5)*.691,(i<4?.234:-.124))
  p.box(0,1.1,0,.664,.104,.334,0xecf0e6,M.METAL)
  p.box(0,1.154,0,.632,.017,.305,cream[i])
  if(l===2)for(let j=0;j<7;j++){
   p.ball((j-3)*.091,1.158,0,.069,tint(cream[i],r.b(.878,1.077)),M.MATTE,r.b(.034,.083),.137,7)
   if(i===3||i===4)for(let t=0;t<3;t++)p.box((j-3)*.091,.199+1,r.b(-.11,.111),.028,.048,.027,chocolate)
  }
  if(l){
   p.box(.177,1.185,.091,.007,.093,.008,iron)
   p.box(.178,1.238,.091,.216,.067,.009,vanilla)
   sign(p,.178,1.237,.097,.196,.052,flavors[i],chocolate,'Narrow',704)
  }
 }
 q.box(0,1.348,.329,2.771,.017,.037,0xfff4c3,M.GLOW)
 if(l)for(let j=0;j<8;j++){
  let x=-1.232+j*.348
  q.pole(x,-.061,1.377,.292,.046,cone,M.MATTE,.093,8)
  for(let k=0;k<(l===2?5:1);k++)q.pole(x,-.061,1.512+k*.039,.023,.083,honey,M.MATTE,.073,10)
  q.pole(x,-.061,1.661,.005,.08,0x865736,M.MATTE,.08,8)
 }
 tablet(q,1.272,.238,1.372,l,1)
}
function scoop(b,l){
 let f=world(b)
 const x=18.664,z=-17.547
 f.box(x,3.091,z,3.466,.093,12.398,0xf7f1e5,M.STUCCO)
 f.box(x,1.532,-21.071,3.441,3.094,.233,almond,M.TILE)
 f.flat(x,.002,z,3.444,11.989,0x756b60,M.AGGREGATE)
 // Alternating full-size tiles continue up the base of the wall.
 const dq=.3372
 for(let k=0;k<29;k++)for(let j=0;j<10;j++){
  let u=(j-4.5)*dq,T=-11.619-k*dq,c=(k+j)%2===0?chalk:plaster
  f.flat(x+u,.005,T,dq-.005,dq-.005,c,M.AGGREGATE)
  if(j<4)for(let s of [-1,1])f.box(x+1.647*s,(j+.5)*dq,T,.046,dq-.005,dq-.005,c,M.AGGREGATE)
 }
 for(let j=0;j<8;j++){
  f.pole(x-.208,-12.059-j*1.213,2.957,.101,.126,iron,M.METAL,.091,9)
  f.pole(x-.208,-12.059-j*1.213,2.952,.021,.103,0xfff3db,M.GLOW,.096,9)
 }
 f.box(x,2.152,-20.917,2.376,1.451,.132,iron,M.METAL)
 f.front(x,2.131,-20.846,2.23,1.338,0xffffff,M.SIGN,flavorBoard())
 // Menu above the cold case is readable while queuing.
 let h=f.sub(20.237,-15.841,pi/2)
 h.box(0,2.119,0,2.524,1.408,.074,syrup,M.PLANK)
 h.front(0,2.119,.041,2.417,1.335,0xffffff,M.SIGN,flavorBoard())
 iceBox(f,l)
 f.box(19.719,.364,-18.89,.938,.752,3.481,almond,M.METAL)
 f.box(19.742,.793,-18.89,.982,.062,3.579,steel,M.METAL)
 for(let i=0;i<4;i++)churn(f.sub(19.717,-20.141+i*.737,pi/2),l,i+3)
 const counter=f.sub(19.315,-12.673,pi/2)
 counter.box(0,.481,0,2.284,.917,.881,cream[3],M.AGGREGATE)
 counter.box(0,.938,0,2.302,.087,.91,almond,M.AGGREGATE)
 counter.box(0,.714,.446,2.298,.086,.045,teal,M.METAL)
 tablet(counter,.311,.144,.991,l)
 for(let s of [-1,1]){
  let p=counter.sub(s*.829,.145)
  p.pole(0,0,.989,.182,.069,paper,0,.078,10)
  for(let j=0;j<(l===2?7:2);j++){
   p.pole(0,0,1.16+.019*j,.01,.077,j%2?berry:teal,M.METAL,.084,10)
   p.pole(0,0,1.17+.019*j,.011,.077,white,0,.083,9)
  }
 }
 if(!l)return
 let w=f.sub(17.068,-16.552,-pi/2)
 for(let j=0;j<3;j++){
  let x=-2.616+j*2.078
  w.box(x,1.931,.022,1.097,1.36,.045,iron,M.PLANK)
  w.front(x,1.931,.048,1.033,1.309,[teal,berry,honey][j])
  w.b.tri(w.p(x,1.52,.051),w.p(x+.184,1.981,.051),w.p(x-.184,1.981,.051),cone)
  for(let i=0;i<2;i++)w.disk(x-.082+i*.164,2.031+i*.143,.052+i*.003,.155,.15,cream[j*2+i])
  sign(w,x,1.429,.063,.871,.136,['Scoop','Made here','Small batches'][j],paper,'Script',400)
 }
}
const white=0xfff8e9


const plates=(b,fn)=>{
 for(let j=0;j<3;j++)fn(world(b,23.092,-12.576-j*1.441),j)
}
function seat(q,l){
 const straw=0xc7a379
 q.pole(0,0,.508,.096,.204,straw,M.PLANK,.211,14)
 q.pole(0,0,.581,.027,.189,almond,M.FABRIC,.181,12)
 if(!l)return
 for(let s of [-1,1]){
  q.beam([s*.138,.523,.141],[s*.17,.115,.187],.032,.034,straw,M.PLANK)
  q.beam([s*.141,.514,-.132],[s*.167,.114,-.193],.033,.035,straw,M.PLANK)
  q.pipe([s*.14,.594,-.14],[s*.19,.954,-.188],.023,straw,M.PLANK)
  q.pipe([s*.024,.598,-.213],[s*.168,.851,-.2],.015,straw,M.PLANK)
 }
 const p=a=>[.19*cos(a),.951+.141*sin(a),-.182-.031*sin(a)]
 for(let i=0;i<10;i++)q.pipe(p(pi*i/10),p(pi*(i+1)/10),.019,straw,M.PLANK,.02,6)
}
function bentwood(b,l){
 let f=world(b)
 f.box(22.973,.051,-13.788,2.518,.128,4.709,0x8d704e,M.MAPLE)
 const brass=0xb79a59
 let rail=f.sub(21.771,-13.753,pi/2)
 // Wrought-iron rectangles, each one inset in the larger rail.
 for(let j=0;j<=9;j++){
  let x=-2.146+.473*j
  rail.box(x,.566,0,.032,.951,.044,iron,M.METAL)
  if(j===9||!l)continue
  for(let d of [-1,1]){
   rail.box(x+.236+d*.156,.567,0,.017,.609,.019,iron,M.METAL)
   rail.box(x+.236,.566+d*.303,0,.325,.019,.023,iron,M.METAL)
  }
 }
 rail.box(0,1.043,0,4.367,.049,.061,iron,M.METAL)
 rail.box(0,1.074,0,4.424,.026,.077,brass,M.METAL)
 plates(b,(q,i)=>{
  q.box(0,.861,0,1.016,.042,.537,almond,M.AGGREGATE)
  q.box(0,.822,0,.947,.066,.509,iron,M.METAL)
  q.pole(0,0,.133,.717,.036,iron,M.METAL)
  q.pole(0,0,.116,.036,.217,iron,M.METAL,.2,9)
  for(let n of [-1,1]){
   const p=q.sub(n*.227,n*.491,n===1?pi:0)
   seat(p,l)
   if(!l)continue
   const cup=p.sub(.094,.536)
   cup.pole(0,0,.885,.016,.091,paper,0,.095,11)
   cup.pole(0,0,.899,.068,.041,0xe3debb,0,.047,10)
   cup.pole(0,0,.967,.004,.041,0x673414,0,.04,9)
   cup.ring(.043,.941,.016,.022,.018,.006,0xf7eecd,0,11,-pi/2,pi/2)
   const dish=p.sub(-.157,.451)
   dish.pole(0,0,.884,.017,.104,almond,0,.121,14)
   if(i!==2)dish.box(.003,.936,.012,.084,.065,.102,honey)
   if(l===2&&i!==2)for(let j=0;j<3;j++)dish.box(0,.942+j*.011,0,.087,.004,.096,j===0?olive:cone)
  }
 })
}
function baklava(q,l){
 const r=rng(205)
 q.box(0,.37,0,3.4,.77,1.189,syrup,M.MAPLE)
 q.box(0,.748,0,3.445,.079,1.237,steel,M.METAL)
 for(let i=0;i<10;i++)q.box(.339*(i-4.5),.421,.592,.308,.582,.039,oil,M.PLANK)
 displayCase(q,0,.079,3.432,.746,1.034,.786,l,iron)
 q.front(0,1.142,.603,3.417,.709,0x410100,78)
 for(let x of [-1.713,1.713])q.sub(x,.07,x<0?pi/2:-pi/2).front(0,1.15,0,1.034,.727,0x3b0100,78)
 for(let n=0;n<2;n++){
  let y=.838+n*.338
  q.box(0,y-.062,.048,3.364,.027,1.036,steel,M.METAL)
  q.box(0,y+.247,.451,3.319,.01,.021,light,M.GLOW)
  for(let j=0;j<7;j++){
   let p=q.sub((j-3)*.468,.124)
   p.box(0,y-.031,.017,.445,.032,.78,white,M.AGGREGATE)
   for(let k=0;k<(l===2?5:2);k++)for(let m=-1;m<=1;m++){
    let t=p.sub(m*.133,.293-.146*k,(m%2?1:-1)*.116)
    let c=[malt,0xcc8c3b,olive,honey,cone,0xb7722c,almond][(j+n*2)%7]
    if((j+n)%3===2)t.pole(0,0,y-.016,.091,.063,c,M.MATTE,.051,7)
    else t.box(0,y+.019,.004,.113,.071,.101,tint(c,r.b(.917,1.066)))
    if(l===2){
     t.box(0,y+.063,0,.101,.017,.092,tint(c,1.16))
     for(let a of [-.02,.012])t.box(a,y+.081,r.b(-.04,.04),.022,.019,.032,j%2?olive:0x719135)
    }
   }
   if(l){
    p.box(0,y+.01,.431,.289,.074,.014,chalk)
    sign(p,0,y+.01,.44,.266,.046,['Walnut','Fıstık','Pistachio','Börek','Kadayif','Rose','Lokum'][(j+n*2)%7],paper,'Sans',620)
   }
  }
 }
}
function blackboard(){
 return pic('205 pastries',432,172,(g,w,h)=>{
  g.fillStyle='#f8e9d3';g.fillRect(0,0,w,h)
  for(let i=0;i<3;i++){
   let x=72+144*i
   textFit(g,['KAHVALTI','BAKLAVA','KAHVE'][i],x,24,127,19,'Narrow',710,'#3c3122',3)
   for(let j=0;j<4;j++){
    let line=[['Breakfast','Menemen','Toast','Börek'],['Pistachio','Walnut','Chocolate','Kadayif'],['Turkish coffee','Latte','Cappuccino','Black tea']][i][j]
    textFit(g,line,x,56+j*28,106,15,'Narrow',516,'#43382b',1)
   }
  }
 })
}
function oklava(b,l){
 const f=world(b),x=22.31,len=12.252,z=-17.571
 f.flat(x,.002,z,3.885,len,0xb8ac98,M.LIMESTONE)
 // Charcoal acoustic ceiling with inset spots, a lower plaster soffit
 // over the service line and three rows of warm lamps.
 f.box(x,3.108,z,3.888,.124,len,chalk,M.FABRIC)
 if(l)for(let i=0;i<19;i++)for(let j=0;j<6;j++){
  let u=x+(j-2.5)*.631,v=-11.842-i*.629
  f.box(u,3.036,v,.627,.024,.627,[chalk,slate,gray,0x635d53][(i*17+j*(i+3))%4],M.FABRIC)
  if(j%3===1&&i%3===1)f.pole(u,v,3.014,.019,.072,light,M.GLOW,.074,11)
 }
 f.box(23.061,2.712,-18.884,2.319,.453,5.849,paper,M.STUCCO)
 f.box(23.098,2.466,-18.673,2.07,.051,5.117,oil,M.PLANK)
 f.box(x,1.559,-22.417,3.796,3.11,.169,almond,M.STUCCO)
 f.box(21.227,1.141,-22.303,.886,2.308,.134,wood,M.PLANK)
 f.disk(21.217,1.703,-22.219,.115,.111,paper)
 sign(f,21.217,1.711,-22.207,.186,.1,'WC',iron,'Narrow',652)
 const wall=f.sub(20.521,z,-pi/2)
 for(let i=0;i<8;i++){
  let x=5.303-i*1.465
  wall.box(x,.49,.014,1.45,.917,.058,0x242624,M.METAL)
  if(l)for(let t=0;t<9;t++)wall.box(x+(t-4)*.154,.541,.051,.034,.831,.056,iron,M.PLANK)
  wall.box(x,.973,.038,1.452,.048,.088,gray,M.METAL)
  if(i>4)continue
  wall.box(x,1.726,.042,.688,.928,.051,wood,M.PLANK)
  wall.front(x,1.726,.071,.624,.862,0xeee1c1)
  wall.disk(x,1.779,.077,.205,.205,[teal,honey,red,leaf,copper][i],M.MATTE)
  sign(wall,x,1.452,.078,.481,.077,['Istanbul','Ankara','Bursa','İzmir','Konya'][i],iron,'Serif',650)
  wall.pipe([x,2.48,0],[x,2.56,.197],.016,iron,M.METAL)
  wall.pole(x,.191,2.388,.167,.036,copper,M.METAL)
  wall.ball(x,2.343,.193,.055,0xffc272,M.GLOW,.077,.054,9)
 }
 bentwood(b,l)
 const panel=f.sub(24.205,-13.777,pi/2)
 panel.box(0,1.497,.026,4.263,2.969,.082,almond,M.BRICK)
 let r=rng(751)
 for(let i=-1;i<=1;i++){
  let t=panel.sub(i*1.353,.076)
  t.box(0,1.56,0,.963,1.697,.066,rim,M.METAL)
  t.front(0,1.566,.035,.888,1.623,silver,M.CHROME)
  for(let k=0;k<8;k++)t.box(0,.926+k*.187,.05,.837,.016,.031,0x8c8175,M.METAL)
  if(l){
   t.box(0,2.746,.041,1.058,.161,.155,iron,M.STUCCO)
   for(let j=0;j<13;j++){
    const xx=r.b(-.534,.534),len=r.b(.128,.642)
    t.pipe([xx,2.732,.162],[xx,2.718-len,.149],.008,leaf)
    for(let k=0;k<5;k++)t.ball(xx+(k%2?.02:-.02),2.722-len*(k/5),.156,.043,tint(leaf,r.b(.699,1.117)),M.MATTE,.065,.048,5)
   }
  }
  let y=i===1?2.279:2.576
  t.pole(0,.918,y,.548,.013,iron,M.METAL)
  t.pole(0,.918,y-.139,.135,.155,i<0?0x38676a:steel,M.METAL,.049,11)
  t.ball(0,y-.143,.921,.099,0xffd183,M.GLOW,.071,.099,9)
 }
 baklava(f.sub(22.832,-18.037,pi/2),l)
 tablet(f,22.623,-19.398,1.544,l)
 f.box(23.008,.49,-21.121,2.201,.975,.841,stone,M.PLANK)
 f.box(23.008,1.016,-21.121,2.277,.079,.92,white,M.AGGREGATE)
 const counter=f.sub(23.909,-18.128,pi/2)
 counter.box(0,2.108,0,3.711,1.061,.089,chocolate,M.METAL)
 counter.front(0,2.104,.047,3.664,.972,0xffffff,M.LIT,blackboard())
 for(let k=0;k<3;k++){
  let p=f.sub(22.468+.673*k,-21.127)
  p.box(0,1.343,-.047,.484,.571,.35,k===0?black:steel,M.METAL)
  p.box(0,1.523,.143,.448,.194,.293,steel,M.METAL)
  p.pole(0,.23,1.268,.2,.022,iron,M.CHROME)
  p.pole(0,.23,1.096,.167,.076,white,M.METAL)
  if(l===2)for(let j=0;j<4;j++)p.disk(-.148+.101*j,1.56,.297,.021,.021,j===3?red:iron)
 }
}
const wood=0x613719,black=0x252729
export function confections(b,l){scoop(b,l);oklava(b,l)}
export function sweetsWalls(g){
 const f=world(null)
 g.rect(f,19.457,-14.623,1.644,6.228,.066)
 g.rect(f,19.773,-19.022,1.069,3.861,.069)
 g.rect(f,18.665,-22.196,3.491,2.507,.048)
 g.rect(f,22.992,-14.047,2.523,5.111,.064)
 g.rect(f,23.189,-18.079,2.075,3.556,.084)
 g.rect(f,23.068,-21.703,2.623,2.427,.09)
 g.rect(f,22.127,-22.907,3.449,1.219,.062)
 g.rect(f,20.52,-16.857,.161,10.824,.035)
 for(let [x,z] of [[18.085,-14.723],[18.636,-18.546],[21.739,-17.536]])g.disc(x,z,.216)
}
export function counterGuests(fn){
 const f=world(null)
 fn(f,19.911,-15.036,3.036,1,33,.961,teal)
 fn(f,18.085,-14.723,.097,4,27,.956)
 fn(f,18.636,-18.546,.664,1,26)
 const seatF=world(null,0,0)
 plates(null,(q,j)=>{
  for(let d of [-1,1])if(j===1||d===-1){
   const v=q.sub(.227*d,.491*d,0,.116)
   fn(v,0,0,-pi*.5*d,0,[25,22,27,34,21,31][j*2+(d===1)],.993)
  }
 })
 fn(f,21.739,-17.536,-.282,4,24)
 fn(f,23.751,-18.794,3.431,2,20,.91,0x24649b)
}


// Small white café chairs on the sidewalk rather than full shade canopies.
export function outdoor205(b,act){
 for(let i of [0,1]){
  let x=i?23.086:20.048,z=i?-8.88:-9.023
  const q=new Frame(b,x,z,i?-pi*.49:pi*.517,.153)
  act(q,i)
 }
}
export function cafe205(b,l){
 if(!l)return
 const frame=0xe1dfd4
 outdoor205(b,(q,i)=>{
  q.pole(0,0,.71,.046,.343,white,M.METAL,.344,18)
  q.pole(0,0,.01,.719,.048,gray,M.METAL,.041,8)
  q.pole(0,0,.011,.047,.221,gray,M.METAL,.168,9)
  for(let d of [-1,1]){
   const t=q.sub(0,d*.632,d===1?pi:0)
   for(let x of [-.175,.175]){
    t.pipe([x,.026,.191],[x,.452,-.114],.019,frame,M.METAL)
    t.pipe([x,.026,-.176],[x,.452,.176],.021,frame,M.METAL)
    t.pipe([x,.45,-.14],[x,.773,-.218],.018,frame,M.METAL)
    t.pipe([x,.646,-.187],[x,.604,.198],.019,frame,M.METAL)
   }
   t.pole(0,0,.411,.055,.209,white,M.MATTE,.211,12)
   t.box(0,.76,-.212,.357,.213,.041,0xebe6dd,M.METAL)
   const c=t.sub(0,-.214)
   c.disk(0,.853,0,.18,.124,0xebe6dd,M.METAL,16)
   c.ring(0,.853,.016,.18,.124,.014,frame,M.METAL,12)
   if(l===2)for(let j=-2;j<=2;j++)t.box(j*.062,.779,-.186,.007,.173,.012,0xbfbcb4,M.METAL)
   if(i===0&&d<0)continue
   const mug=t.sub(-.034,.431)
   mug.pole(0,0,.758,.016,.092,frame,M.METAL,.095,10)
   mug.pole(0,0,.774,.097,.034,teal,M.METAL,.046,10)
   mug.pole(0,0,.871,.005,.043,syrup,M.METAL,.041,9)
   t.box(.135,.762,.473,.089,.013,.108,paper)
  }
 })
}

