// 317–323 University Avenue. Reconstructed narrow front of Birge Clark's
// 1925 store, two inset terraces, and the office lobby beside the pottery
// studio. X is measured from the southwest boundary of the combined lot.
import {Frame} from './mesh.js'
import {M,pi,TAU,cos,sin,min,max,abs,round,rng,tint,hypot,atan2} from './palette.js'
import {sign,textFit,pic} from './atlas.js'
import {shell,archBand,reveal,course,shade,iron,silver,paper,bronze,pane} from './millwork.js'
import {glass,glazing,entry,room,counter,tablet,tracklights} from './display.js'
const A=7.612,B=7.761,W=A+B,left=210.4,front=-11.43,D=30.468,H=14.71,F=.161
const cream=0xefe4cf,lime=0xf8edda,stone=0xc4b193,ochre=0xba854e,gold=0xbd8952
const oak=0xc09868,cedar=0x69432e,cedar2=0x926348,pale=0xd9cbac,coal=0x302c2b
const navy=0x243449,black=0x222326,copper=0xa04132,carmine=0x943326,cerulean=0x296581,red=0xaf3136
const milk=0xfff5df,pink=0xd2a7a6,terra=0xa65f40,modern=0xe2d6c3,mullion=0x383a3a
export const barryFrame=(b,y=0)=>new Frame(b,left,front,0,y)
const clear=6.907
const displayOutline=[
 [.411,0],[.623,0],[1.525,-1.759],[2.627,-1.759],[2.627,-.615],
 [3.075,-.332],[4.923,-.332],[5.389,-.615],[5.389,-1.759],
 [6.496,-1.759],[7.166,0],[7.35,0]]
// Continuous scrolled border over four courses of glazed coloured squares.
const border=()=>pic('323 ceramic frieze',224,46,(g,w,h)=>{
 g.fillStyle='#f8ead1';g.fillRect(0,0,w,h)
 g.strokeStyle='#152e4e';g.lineWidth=7;g.lineCap='round'
 for(let s of [1,-1]){
  g.save();g.translate(w/2,0);g.scale(s,1)
  g.beginPath();g.moveTo(0,38);g.bezierCurveTo(24,34,30,6,66,6)
  g.bezierCurveTo(101,5,106,38,79,36);g.bezierCurveTo(65,33,65,22,77,22);g.stroke()
  g.beginPath();g.moveTo(112,38);g.bezierCurveTo(84,38,118,1,88,3);g.stroke()
  g.fillStyle='#326c7e';g.beginPath();g.ellipse(48,29,11,6,-.47,0,TAU);g.fill()
  g.restore()
 }
 g.fillStyle='#a25d27';g.beginPath();g.arc(111,20,7,0,TAU);g.fill()
})
function tileCourse(u,w,l,i){
 let pattern=[0x2a8180,0xe4a343,0x577595,0xa35d42,0xd3be6f,0x738e73,0xe8debf,0x5599a6]
 u.box(0,.441,-.071,w+.006,.561,.172,pale,M.STUCCO)
 const n=max(2,round(w/.118)),strip=max(1,round(w/.383))
 u.box(0,.201,.017,w+.002,.034,.035,navy,M.STONE)
 if(l){
  const R=rng(i+149)
  for(let j=0;j<n;j++)for(let k=0;k<4;k++){
   let t=w/n
   u.front(t*(j+.5)-w/2,.272+.105*k,.026,t-.004,.102,R.pick(pattern),M.LIMESTONE)
  }
  for(let j=0;j<strip;j++)u.front((j+.5)*w/strip-w/2,.708,.028,w/strip,.071,0xffffff,M.SIGN,border())
  for(let y of [.53,.644])u.box(0,y,.014,w,.021,.029,navy,M.LIMESTONE)
 }
 u.box(0,.766,-.042,w+.037,.065,.227,0x684a32,M.METAL)
 u.box(0,.791,.041,w+.022,.024,.058,bronze,M.CHROME)
}
function shopWindows(g,l){
 const t=2.993
 for(let i=0;i<displayOutline.length-1;i++){
  let [x,z]=displayOutline[i],[X,Z]=displayOutline[i+1]
  let u=g.sub((x+X)/2,(z+Z)/2,atan2(Z-z,X-x)),w=hypot(X-x,Z-z)
  if(i===2||i===8){
   entry(u,0,0,w,t,cedar,l,'',false,2.472,F,true)
   u.box(0,.31,.061,w,.265,.063,cedar,M.PLANK)
   if(i===2)sign(u,0,2.693,.092,.431,.201,'323',paper,'Fraunces',626,1)
   continue
  }
  tileCourse(u,w,l,i)
  glass(u,0,w,.819,t,-.009,.373)
  u.box(-w/2,1.839,-.013,.052,2.209,.054,bronze,M.METAL)
  u.box(w/2,1.839,-.013,.053,2.209,.054,bronze,M.METAL)
  u.box(0,2.931,-.035,w+.028,.132,.136,cedar,M.PLANK)
 }
 for(let s of [-1,1]){
  let x=B/2+s*(B-.411)*.5
  g.box(x,1.711,-.177,.411,3.422,.362,cream,M.STUCCO)
  g.box(x,.218,.016,.473,.437,.108,pale,M.STONE)
  course(g,x,2.951,0,.491,lime,[[-.115,.071,.134],[0,.096,.149],[.084,.057,.19],[.136,.048,.238]])
 }
 g.box(B/2,3.287,-.211,B,.617,.449,0xe3c8ac,M.STUCCO)
 g.box(B/2,3.011,-.843,clear,.098,1.867,0xe1d2ba,M.STUCCO)
 g.box(B/2,F-.024,-.904,clear,.043,1.862,terra,M.TILE)
 for(let i=0;i<6;i++){
  g.pole(.69+i*1.251,-.294,2.932,.041,.093,bronze,M.METAL)
  g.pole(.69+i*1.251,-.294,2.903,.031,.057,ecruLight,M.GLOW)
 }
 shade(g,B/2,3.408,B-.653,.026,.861,black,l,'','Sans',0,.239,.251)
 const name=pic('323 Brandy lettering',512,43,(c,w,h)=>textFit(c,'BRANDY MELVILLE',w/2,h/2,485,39,'Fraunces',557,'#fff',8))
 sign(g,B/2,3.073,.903,2.437,.197,name,cream)
 for(let x of [.379,B-.379])g.pipe([x,3.359,0],[x,3.12,.883],.016,bronze,M.METAL)
}
const ecruLight=0xffdb9e
// Each opening has a real semicircular head. Window mullions terminate
// against the intrados, with the plaster spandrel filled separately.
function arch(q,l){
 const r=.349,y=5.162,n=l===2?18:9,a=3.659,t=5.945
 const p=i=>[r*sin(pi*(i/n-.5)),y+r*cos(pi*(i/n-.5))]
 pane(q,0,2*r,a,y,2,cream,23,l,-.101,4.341,.039,0xd9b990)
 for(let i=0;i<n;i++){
  const [x,h]=p(i),[X,H]=p(i+1)
  q.b.quad(q.p(x,h,.031),q.p(X,H,.031),q.p(X,t,.031),q.p(x,t,.031),cream,M.STUCCO)
  q.b.tri(q.p(0,y,-.101),q.p(X,H,-.101),q.p(x,h,-.101),0x917d69,M.GLASS)
  q.b.quad(q.p(x,h,.031),q.p(x,h,-.116),q.p(X,H,-.116),q.p(X,H,.031),pale,M.STONE)
 }
 q.box(0,5.334,-.076,.049,.369,.058,lime,M.STONE)
 q.box(0,4.796,-.071,.69,.033,.061,cream,M.STONE)
 archBand(q,0,y,.069,2*r,.349,.098,lime,M.STUCCO,l,19)
 if(l)archBand(q,0,y,.097,2*r+.066,.382,.031,0xefd9b7,M.STONE,l,16)
}
function filigree(p,l,i){
 let n=i===3?3:2
 for(let s of [-1,1]){
  p.box(s*.444,.399,0,.034,.779,.036,iron,M.METAL)
  p.pole(s*.444,0,.752,.05,.031,black,M.STONE)
 }
 if(!l)return
 for(let j=1;j<=n;j++)p.box((j/(n+1)-.5)*.808,.393,0,.014,.746,.014,iron,M.METAL)
 if(l<2||i!==0&&i!==3&&i!==6)return
 for(let d of [-1,1])for(let s of [-1,1]){
  const pos=k=>{
   const a=(1.217+k*.103)*TAU,r=.267-k*.021
   return [s*(.226+cos(a)*r),.394+d*(.169+sin(a)*r),.014]
  }
  for(let k=0;k<9;k++)p.beam(pos(k),pos(k+1),.014,.014,black,M.METAL)
 }
 p.disk(0,.407,.024,.066,.093,bronze,M.METAL,8)
}
function loggia(g,l){
 let w=.921,x0=B/2-3*w
 course(g,B/2,3.55,0,B+.055,cream,[[-.17,.092,.158],[-.108,.022,.258],[-.063,.067,.366],[.01,.079,.467],[.053,.027,.522]])
 g.box(B/2,3.628,-.144,B,.119,.628,lime,M.STONE)
 for(let s of [-1,1]){
  g.box(B/2+s*(B-.787)*.5,4.798,-.103,.793,2.349,.298,cream,M.STUCCO)
  g.box(B/2+s*(B-.413)*.5,4.713,.038,.416,2.312,.153,lime,M.STUCCO)
  course(g,B/2+s*(B-.402)*.5,5.739,.096,.493,cream,[[-.059,.062,.049],[0,.077,.077],[.079,.043,.125]])
  g.box(B/2+s*(B-.09)*.5,4.012,.281,.039,.822,.487,iron,M.METAL)
 }
 for(let i=0;i<7;i++){
  let x=x0+i*w
  arch(g.sub(x,0),l)
  filigree(g.sub(x,.483,0,3.617),l,i)
  if(i===6)continue
  let v=g.sub(x+w/2,0)
  v.box(0,4.752,-.067,w-.689,2.33,.197,cream,M.STUCCO)
  v.box(0,5.157,.032,.247,.089,.145,lime,M.STONE)
  v.box(0,5.082,.041,.182,.063,.095,pale,M.STONE)
 }
 for(let y of [3.666,4.337,4.381])g.box(B/2,y,.481,B-.089,.026,.036,iron,M.METAL)
 for(let d of [-1,1]){
  let a=B/2+d*3.51
  for(let j=0;j<5;j++)g.box(a+(j-2)*.109,3.99,.483,.021,.742,.026,iron,M.METAL)
 }
}


function eave(g,l){
 const w=B+.158
 g.box(B/2,5.979,.061,B,.182,.552,cedar,M.PLANK)
 g.box(B/2,5.9,.134,w,.049,.413,carmine,M.PLANK)
 g.box(B/2,5.953,.325,w,.034,.075,cerulean,M.PLANK)
 g.box(B/2,6.067,.182,w,.058,.759,cedar,M.PLANK)
 g.box(B/2,6.034,.537,w,.039,.082,carmine,M.PLANK)
 for(let i=0;i<13;i++){
  let x=.281+i*.597
  g.box(x,5.921,.277,.111,.213,.418,cedar,M.PLANK)
  if(l)g.box(x,5.958,.489,.074,.089,.014,ochre,M.PLANK)
 }
 let point=(x,t)=>[x,6.098+t*1.006,.576-2.459*t]
 let v=(x,t)=>g.p(...point(x,t))
 g.b.quad(v(-.063,0),v(B+.063,0),v(B+.063,1),v(-.063,1),terra,M.TILE)
 g.pipe(point(-.064,1),point(B+.064,1),.121,0x954735,M.TILE)
 for(let x of [0,B]){
  let a=g.p(x,5.96,-1.942),b=v(x,1),c=v(x,.223)
  if(x)g.b.tri(a,c,b,pale,M.STUCCO)
  else g.b.tri(a,b,c,pale,M.STUCCO)
 }
 let r=rng(66191)
 if(l)for(let i=0;i<36;i++){
  let x=.031+i*.22,n=l===2?6:1
  for(let j=0;j<n;j++)g.pipe(point(x,j/n),point(x,(j+1)/n),.107,tint(terra,r.b(.796,1.133)),M.STONE,.084,l===2?10:6)
  if(l===2)g.disk(x,6.081,.623,.073,.049,0x492d29,M.STONE,9)
 }
}
function officeWindows(f,x,w,b,t,l,cols,rows,low=false){
 let p=reveal(f,x,w,b,t,.141,modern,M.STONE)
 for(let j=0;j<cols;j++){
  let v=p.sub(((j+.5)/cols-.5)*w,0)
  let c=j%2?0xcdcdc2:0xcfba9e
  if(low)c=0xe8d9c0
  v.front(0,(b+t)/2,-.026,w/cols,t-b,l?c:0x665d52,l?23:M.GLASS,[0,0,1,1])
 }
 p.box(0,b+.271,0,w,.513,.03,0x42494c,M.GLASS)
 for(let i=0;i<=cols;i++){
  let u=w*(i/cols-.5)
  p.box(u,(b+t)/2,.041,.075,t-b,.142,mullion,M.METAL)
  if(l===2)p.box(u,(b+t)/2,.122,.034,t-b,.022,0x535355,M.METAL)
 }
 for(let j=0;j<=rows;j++){
  let h=b+.529+j/rows*(t-b-.529)
  p.box(0,h,.012,w,.043,.097,iron,M.METAL)
 }
 if(l)p.box(0,t-.072,.017,w,.057,.079,modern,M.METAL)
}
function office(f,l){
 const wall=(v,a,b,h,t,d=-.125)=>v.box((a+b)/2,(h+t)/2,d,b-a,t-h,.244,modern,M.LIMESTONE)
 // Behind the eave two terraces follow the step in the 2020 roof points.
 let h=10.53,offset=6.018,y=4.366
 const v=f.sub(0,-offset)
 v.box(W/2,10.351,-.388,W,8.734,.32,modern,M.LIMESTONE)
 for(let u of [.291,W-.291])v.box(u,10.851,-.136,.634,7.661,.284,modern,M.LIMESTONE)
 v.box(W/2,14.527,-.147,W,.081,.297,mullion,M.METAL)
 v.box(W/2,H,.331,W+.554,.144,1.275,0x82796b,M.METAL)
 v.box(W/2,H-.133,.391,W+.422,.123,1.005,gold,M.PLANK)
 officeWindows(v,W*.5,W-1.23,7.154,14.514,l,6,11)
 if(l){
  for(let i=0;i<4;i++){
   let x=2.432+i*3.431
   v.box(x,12.411,.263,.133,4.358,.243,0x454545,M.METAL)
   if(l===2)v.box(x,12.421,.387,.062,4.286,.048,silver,M.METAL)
  }
 }
 // The office block begins inboard of University. Its tall return is
 // visible from Florence beyond the one-storey restaurants.
 const side=f.sub(W,-offset,-pi/2)
 const depth=D-offset
 side.box(depth/2,H*.5,-.213,depth,H,.119,modern,M.LIMESTONE)
 side.box(depth/2,14.258,-.124,depth,.777,.289,modern,M.LIMESTONE)
 side.box(depth/2,4.906,-.128,depth,9.852,.256,modern,M.LIMESTONE)
 for(let j=1;j<=3;j++)side.box(.271+j*5.771,11.862,-.136,1.427,4.063,.271,modern,M.LIMESTONE)
 side.box(.494,11.862,-.136,1.003,4.063,.271,modern,M.LIMESTONE)
 side.box(23.543,11.862,-.136,1.798,4.063,.271,modern,M.LIMESTONE)
 side.box(depth/2,H,0,depth+.129,.129,.347,mullion,M.METAL)
 for(let j=0;j<4;j++){
  let x=3.167+j*5.771
  officeWindows(side,x,4.356,9.832,13.891,l,3,4)
  if(l)wall(side,x-2.441,x-2.409,5.743,H,-.094)
 }
 // Brick-coloured screens at the terrace and two steel skylights.
 f.box((W+A)/2,6.859,-3.867,B,.324,4.971,stone,M.STONE)
 f.box((W+A)/2,6.256,-3.961,B,1.103,4.217,cream,M.STUCCO)
 f.box((W+A)/2,5.961,-.884,B,.236,1.868,cream,M.STUCCO)
 f.box(A*.5,h-.135,-2.887,A,.262,6.338,modern,M.STONE)
 f.box(A*.5,h,-2.899,A,.081,6.338,mullion,M.METAL)
 f.box(A-.197,8.522,-3.019,.179,3.947,6.055,modern,M.LIMESTONE)
 f.box(A-.058,8.522,-1.346,.359,3.947,2.697,modern,M.LIMESTONE)
 f.box(A-.058,8.522,-5.832,.359,3.947,.397,modern,M.LIMESTONE)
 f.box(A-.058,10.125,-3.943,.362,.418,3.513,modern,M.LIMESTONE)
 let e=f.sub(W,-2.043,-pi/2)
 e.box(1.997,6.604,-.113,3.997,1.913,.226,cream,M.STUCCO)
 for(let s of [e,f.sub(A+.081,-2.339,-pi*.5)]){
  if(s!==e)officeWindows(s,1.831,2.934,7.155,9.932,l,2,4)
  for(let i=0;i<6;i++)s.box(.128+i*.69,7.521,0,.044,.991,.042,iron,M.METAL)
  s.box(1.83,8.004,0,3.659,.043,.059,iron,M.METAL)
 }
 for(let i=0;i<2;i++){
  f.box(W-2.149-3.292*i,7.21,-3.931,1.975,.34,.801,0x75604b,M.PLANK)
  if(l)for(let j=0;j<5;j++)f.ball(W-2.86-3.292*i+j*.35,7.399,-3.926,.34,0x687235,M.SHRUB,.408,.46,7)
 }
 let a=.792,b=6.778
 wall(f,0,a,0,h)
 wall(f,b,A,0,h)
 wall(f,a,b,y,5.793)
 wall(f,a,b,8.907,h)
 wall(f,a,b,5.793,8.907,-.34)
 officeWindows(f,3.785,b-a,5.793,8.907,l,3,4,true)
 f.box(3.785,5.097,.022,b-a,1.417,.107,0x393738,M.METAL)
 for(let j=0;j<9&&l;j++)f.front(a+.654*j,5.074,.078,.012,1.377,0x635b57)
 for(let y of [4.751,5.136,5.495])f.box(3.785,y,.079,b-a,.011,.004,0x6d6965,M.METAL)
 if(l)for(let j=0;j<7;j++){
  let y=1.344*(j+1)
  for(let [x,d]of [[a/2,a],[A-(A-b)*.5,A-b]])f.front(x,y,.003,d,.012,0xb4a996)
 }
}


// 317 is the narrow left entrance to the offices upstairs. 321 opens
// directly into the studio. Both sit behind the same suspended canopy.
function studioFront(f,l){
 let a=.792,b=6.778,V=f.sub(3.785,0),w=b-a
 let p=reveal(f,3.785,w,F,4.367,.369,modern,M.LIMESTONE)
 const front=p.sub(-w/2,0)
 for(let [x,address] of [[.941,317],[5.123,321]]){
  let a=x-1.132/2,b=x+1.132/2
  const signFace=front.sub(x,0)
  glass(signFace,0,1.132,F,3.01,0,.471)
  sign(signFace,0,2.807,.01,.432,.219,String(address),0xffffff,'Sans',615,2)
  signFace.box(0,.194,.011,1.134,.056,.145,silver,M.STONE)
  signFace.pole(.417,.092,.888,1.579,.018,pewter,M.METAL)
  if(l)for(let v of [.911,2.423])signFace.pipe([.417,v,0],[.417,v,.091],.016,pewter,M.CHROME)
  for(let u of [a,b]){
   front.box(u,1.57,0,.017,2.814,.038,pewter,M.METAL)
   if(l)front.box(u,3.008,.009,.115,.082,.084,silver,M.METAL)
  }
 }
 for(let [a,b,n] of [[0,.376,1],[1.507,4.557,2],[5.689,w,1]]){
  glazing(front,(a+b)/2,b-a,F,3.036,n,mullion,l,0,0,.017,.327)
 }
 glazing(front,w/2,w,3.055,4.326,4,mullion,l,0,0,.031,.367)
 V.box(0,3.661,.523,6.167,.125,1.804,pewter,M.METAL)
 V.box(0,3.644,.554,6.144,.111,1.769,0x737873,M.METAL)
 V.box(0,3.671,1.431,6.194,.112,.037,silver,M.METAL)
 if(l)for(let i=0;i<5;i++){
  let x=(i-2)*1.298
  V.pole(x,.985,3.579,.028,.061,black,M.METAL)
  V.pole(x,.985,3.569,.016,.047,0xffe7cc,M.GLOW)
  V.box(x,3.717,.512,.035,.092,1.782,pewter,M.METAL)
 }
 let n=pic('321 studio',391,136,(g,w,h)=>{
  textFit(g,'Color Me Mine',195,54,386,92,'Script',400,'#fff')
  textFit(g,'POTTERY PAINTING',193,112,329,26,'Sans',735,'#fff',5)
 })
 for(let j=0;j<(l===2?5:1);j++)f.front(5.61,4.442,.095+.016*j,2.24,.732,j<4&&l===2?silver:paper,j<4&&l===2?M.SIGN:M.LIT,n)
 if(l){
  f.box(1.022,3.147,.05,.141,.092,.19,white,M.STONE)
  f.pipe([.997,3.112,.11],[1.113,3.042,.193],.057,pewter,M.METAL,.058,9)
  f.disk(.593,1.079,.016,.116,.115,pewter,M.METAL,12)
 }
}
const pewter=0x9d9d98,white=0xeeeae6
const glaze=[0x439aa0,red,0xe8aa2f,0xb3c94a,0xd79688,0x709984,0x315692]
function ceramics(p,n,l,painted=false){
 const shape=n%4,c=painted?glaze[n%7]:n%3===0?0xe4d6c0:0xf5ebe1
 if(shape===1){
  p.pole(0,0,0,.122,.058,c,M.STONE,.068,9)
  p.pole(0,0,.123,.003,.057,0xaa9d90,M.STONE,.058,9)
  if(l===2){
   for(let i=0;i<5;i++){
    let a=k=>[.054+sin(pi*k/5)*.053,.067+cos(pi*k/5)*.034,0]
    p.beam(a(i),a(i+1),.013,.012,c,M.STONE)
   }
  }
 }else if(shape===3){
  p.pole(0,0,0,.126,.049,c,M.STONE,.077,9)
  p.pole(0,0,.121,.045,.08,c,M.STONE,.034,9)
  p.pole(0,0,.165,.068,.034,c,M.STONE,.036,9)
  if(l===2)p.pole(0,0,.231,.005,.025,bronze,M.STONE)
 }else{
  p.pole(0,0,0,.067,.062,c,M.STONE,.097,9)
  p.pole(0,0,.066,.008,.097,c,M.STONE,.097,9)
  if(l===2)p.pole(0,0,.074,.002,.087,tint(c,.716),M.STONE,.086,9)
 }
}
function paintTable(q,i,l){
 const h=.932
 q.box(0,h-.029,0,1.658,.072,.698,milk,M.STONE)
 for(let d of [-1,1])for(let s of [-1,1]){
  let x=s*.679
  q.pole(x,d*.288,F,h-F-.046,.021,silver,M.METAL)
  let t=q.sub(x*.67,d*.585,d===1?pi:0)
  t.pole(0,0,F,.419,.029,silver,M.METAL)
  t.box(0,.606,0,.424,.06,.383,glaze[i%4],M.STONE)
  t.box(0,.894,-.174,.416,.434,.051,glaze[i%4],M.STONE)
 }
 if(!l)return
 for(let s of [-1,1]){
  q.box(s*.478,h+.017,0,.576,.009,.466,glaze[(i+(s<0?1:0))%7],M.FABRIC)
  ceramics(q.sub(s*.491,.045,0,h+.023),i+(s<0?2:0),l,true)
 }
 q.pole(0,0,h,.127,.074,0x848779,M.METAL)
 if(l===2)for(let j=0;j<9;j++){
  q.pipe([.033*sin(j),h+.081,.041*cos(j)],[.093*sin(j),h+.246+.085*cos(j),.071*cos(j)],.008,bamboo,M.PLANK)
  q.pole(.09*sin(j),.071*cos(j),h+.235+.085*cos(j),.056,.014,glaze[j%7],M.STONE,.003)
 }
 for(let j=0;j<6;j++)q.pole(-.176+.068*j,.221,h,.058,.031,glaze[j],M.STONE)
}
const bamboo=0xeab275
function studio(f,l){
 let p=f.sub(3.788,-.367)
 room(p,6.028,4.186,15.462,cream,modern,white)
 p.box(-1.431,2.149,-6.004,.099,4.091,11.911,0xe5dfd5,M.STUCCO)
 p.box(-2.267,2.093,-5.901,1.583,4.047,.204,walnut,M.PLANK)
 p.box(-2.262,1.356,-5.779,1.089,2.327,.063,pewter,M.METAL)
 p.box(-2.262,1.356,-5.742,.014,2.306,.018,iron,M.METAL)
 if(l){
  for(let j=0;j<4;j++){
   p.pole(-2.177,-.897-1.379*j,4.086,.108,.079,ecruLight,M.GLOW)
  }
  sign(p,-2.247,2.781,-5.783,.745,.326,'317',paper,'Sans',548,3)
 }
 // Paint wall on the left, unglazed bisque pieces on the right.
 let t=p.sub(-1.325,-2.104,-pi*.5)
 t.box(0,1.435,-.067,3.411,2.556,.286,0x4b7094,M.STONE)
 for(let j=0;j<6;j++){
  let h=.885+j*.272
  t.box(0,h,.126,3.369,.041,.214,paper,M.STONE)
  if(l)for(let k=0;k<19;k++){
   let u=-1.53+.17*k
   t.pole(u,.177,h+.024,.182,.063,glaze[(j+Math.floor(k/4))%7],M.MATTE,.064,7)
   if(l===2)t.pole(u,.177,h+.206,.029,.051,paper,M.MATTE,.05,7)
  }
 }
 if(l)sign(t,0,2.496,.082,1.579,.182,'GLAZE COLORS',paper,'Sans',642,3)
 for(let i=0;i<3;i++){
  let v=p.sub(2.727,-2.042-3.763*i,pi/2)
  v.box(0,1.55,-.054,3.339,2.719,.266,0xd2b795,M.PLANK)
  for(let k=0;k<6;k++){
   let y=.483+k*.383
   v.box(0,y,.18,3.383,.043,.329,white,M.STONE)
   if(l)for(let j=0;j<(l===1?5:11);j++){
    ceramics(v.sub(-1.465+j*(l===1?.725:.293),.202,.188*cos(j),y+.023),j+i+3*k,k<4?1:l,i===0&&k===3)
   }
  }
 }
 for(let k=0;k<5;k++){
  tracklights(p,.822,-1.483-k*2.179,4.078,3.633,4,l)
  paintTable(p.sub(.74,-2.149-2.076*k),k,l)
 }
 let d=p.sub(.72,-12.93)
 counter(d,3.571,1.114,.907,0x3b8e9a,modern)
 tablet(d,-.649,.081,1.116,l)
 sign(d,0,.659,.458,1.854,.302,'Color Me Mine',paper,'Script',400,0)
}
const walnut=0x765238


function melville(g,l){
 // Tall open well between the two reconstructed mezzanines.
 g.box(B/2,.109,-8.891,B-.218,.109,14.296,0xc19768,M.MAPLE)
 g.box(4.001,.434,-1.243,2.742,.676,1.257,0x996b44,M.MAPLE)
 g.box(4.024,.789,-1.224,2.744,.053,1.217,bamboo,M.MAPLE)
 g.box(3.968,.787,-.467,1.931,.054,.365,bamboo,M.MAPLE)
 g.box(B/2,5.824,-8.951,B,.116,14.466,lime,M.STUCCO)
 g.box(B/2,3.521,-2.305,B,.206,4.349,white,M.STUCCO)
 g.box(5.325,3.521,-13.779,4.793,.206,5.029,white,M.STUCCO)
 g.box(1.519,3.521,-15.384,2.871,.206,1.821,white,M.STUCCO)
 g.box(B/2,2.945,-16.176,B,5.859,.145,pale,M.STUCCO)
 for(let x of [.206,B-.216]){
  g.box(x,2.976,-8.447,.312,5.834,15.744,cream,M.STUCCO)
  g.box(x,1.056,-8.432,.412,1.81,15.416,0xb69066,M.PLANK)
 }
 for(let z of [-4.44,-11.308]){
  const a=z===-4.44?.427:4.428,n=round((B-a-.375)/.164)
  for(let y of [3.641,4.522])g.box((B+a-.371)*.5,y,z,B-a-.371,.061,.062,cedar,M.PLANK)
  for(let i=0;i<=n;i++)g.box(a+(B-a-.371)*i/n,4.072,z,.023,.871,.021,black,M.METAL)
 }
 // The dogleg returns from a low platform on the left to the gallery on
 // the right, with two vertically aligned arched openings at its far end.
 const platform=0xb9a79a
 g.box(1.041,.694,-12.535,1.437,1.087,2.455,cedar2,M.PLANK)
 g.box(2.932,.659,-12.425,2.39,1.269,2.205,platform,M.STUCCO)
 g.box(4.752,1.798,-12.425,.472,3.289,2.237,platform,M.STUCCO)
 g.box(6.904,1.798,-12.425,1.464,3.289,2.237,platform,M.STUCCO)
 g.box(5.588,3.253,-12.422,1.34,.418,2.224,platform,M.STUCCO)
 g.box(5.583,1.474,-13.169,1.659,2.611,.207,0xf3d6ac,M.STUCCO)
 g.box(5.583,1.696,-12.784,1.657,2.772,.103,0xf0d4a5,M.GLOW)
 archBand(g,5.587,2.47,-11.265,1.189,.594,.207,platform,M.STUCCO,l,14)
 for(let s of [-1,1])for(let i=0;i<11;i++){
  let a=(i+.5)*.594/11,y=Math.sqrt(.594**2-a*a)+2.47
  g.box(5.587+s*a,(y+3.2)/2,-11.984,.055,3.2-y,1.351,platform,M.STUCCO)
 }
 g.box(5.59,4.663,-14.52,3.623,2.341,.205,0xb96640,M.STUCCO)
 g.box(5.589,4.267,-14.403,1.011,1.414,.076,0xfde1b8,M.STUCCO)
 g.disk(5.589,4.97,-14.366,.504,.5,0xfde1b8,M.STUCCO,16)
 g.box(2.066,4.693,-15.311,3.469,2.332,.207,terra,M.STUCCO)
 for(let j=0;j<6;j++)g.box(1.007,1.191-j*.171,-11.329+j*.267,1.321,.178,.308,cedar,M.PLANK)
 for(let j=0;j<13;j++){
  let x=1.837+j*.211,y=1.303+j*.183
  g.box(x,(y+.2)*.5,-12.419,.223,y-.2,2.16,platform,M.STUCCO)
  g.box(x,y,-12.419,.245,.046,2.268,cedar,M.PLANK)
  g.pole(x,-11.314,y,.959,.017,black,M.METAL)
 }
 g.beam([1.831,2.264,-11.319],[4.42,4.492,-11.319],.063,.067,cedar,M.PLANK)
 if(l){
  // Warm downlights over the windows, vintage photos and a rear stair.
  for(let j=0;j<2;j++)tracklights(g,B/2,-1.844-j*1.595,3.308,6.572,8,l)
  for(let j=0;j<7;j++)g.box(B/2,5.488,-4.811-j*.979,B-.555,.135,.132,pewter,M.METAL)
  for(let d of [-1,1]){
   let x=B/2+d*2.269
   g.pipe([x,5.31,-4.373],[x,5.313,-14.069],.159,white,M.STONE,.148,12)
   for(let j=0;j<3;j++){
    let q=g.sub(B/2+d*1.542,-5.447-j*2.346)
    q.pole(0,0,4.333,.993,.014,iron,M.METAL)
    q.pole(0,0,4.05,.337,.094,milk,M.STONE,.111,9)
    q.pole(0,0,4.036,.028,.092,ecruLight,M.GLOW)
   }
  }
 }
}
export function clark323(b,r,l){
 const f=barryFrame(b),g=f.sub(A,0),rec=r.slice()
 rec[4]=[left,-17.448,left+W,-17.448,left+W,front-D,left,front-D]
 shell(b,rec,l,modern,M.LIMESTONE,'NE')
 office(f,l)
 studioFront(f,l)
 studio(f,l)
 shopWindows(g,l)
 loggia(g,l)
 eave(g,l)
 melville(g,l)
 outfits(g,l)
}


// Two low mannequins on the original island, garment rails either side
// of the doorways, and a worn pine table stacked with folded denim.
const cotton=[0x23242e,0xe3dbd4,0x7391a6,0x974442,0x879486,0xb79871,0x455074,0xbeb4aa]
const print=(i)=>pic('collar '+i,180,54,(g,w,h)=>{
 let text=['PALO ALTO','PACIFIC','CALIFORNIA'][i%3]
 for(let j=0;j<text.length;j++){
  let t=j/(text.length-1),a=(t-.5)
  g.save();g.translate(15+t*150,22+a*a*68);g.rotate(a*.592)
  textFit(g,text[j],0,0,18,23,'Fraunces',751,'#edf0e2',0)
  g.restore()
 }
})
function outline(f,rings,n){
 for(let i=0;i<rings.length-1;i++){
  let [y,w,d,c]=rings[i],[h,v,t]=rings[i+1]
  for(let k=0;k<n;k++){
   const p=(j,r,a,b)=>f.p(a*sin(j*TAU/n),r,b*cos(j*TAU/n))
   f.b.quad(p(k,y,w,d),p(k+1,y,w,d),p(k+1,h,v,t),p(k,h,v,t),c,M.FABRIC)
  }
 }
}
function top(f,c,i,full,l){
 let cuffs=tint(c,.723)
 if(full){
  const col=i===1?pale:0x394a60
  if(i===1){
   outline(f,[[.081,.251,.147,col],[.242,.226,.131,col],[.49,.139,.09,col]],18)
   for(let j=0;j<15;j++){
    let a=j*TAU/15
    f.beam([sin(a)*.242,.087,cos(a)*.142],[sin(a)*.137,.474,cos(a)*.091],.029,.022,tint(col,.886),M.FABRIC)
   }
   f.pole(0,0,.079,.026,.189,black,M.STONE)
   f.pole(0,0,0,.093,.027,bronze,M.CHROME)
  }else{
   for(let s of [-1,1]){
    f.pipe([.108*s,.039,0],[.079*s,.436,0],.101,col,M.FABRIC,.079,10)
    f.pipe([.116*s,.018,0],[.114*s,.081,0],.106,0x485c77,M.FABRIC,.104,10)
    f.beam([s*.193,.081,.029],[s*.151,.416,.027],.009,.008,tint(col,1.4),M.FABRIC)
   }
   outline(f,[[.362,.166,.116,col],[.504,.141,.105,col]],14)
   f.box(0,.419,.098,.028,.024,.022,gold,M.METAL)
  }
 }
 const y=full?.489:0
 let q=f.sub(0,0,0,y)
 outline(q,[[0,.169,.103,cuffs],[.025,.166,.108,c],[.174,.153,.104,c],[.307,.188,.13,c],[.46,.203,.09,c],[.509,.092,.072,cuffs],[.534,.081,.062,cuffs]],l===2?15:9)
 if(full){
  q.pole(0,0,.504,.109,.071,0xc6a374,M.PLANK,.063,11)
  q.pole(0,0,.608,.044,.034,gold,M.CHROME,.023,9)
  if(i===1)for(let j=0;j<6;j++){
   q.front(0,.204+.048*j,.131,.292,.013,j%2?0xbb8f92:milk,M.FABRIC)
  }
 }else{
  q.pipe([0,.576,0],[0,.646,0],.012,silver,M.CHROME,.012,6)
  for(let s of [-1,1])q.beam([0,.565,0],[s*.191,.445,0],.02,.021,cedar,M.PLANK)
 }
 for(let s of [-1,1]){
  let h=i===1?.194:-.036
  q.pipe([s*.167,.422,0],[s*.269,h,.054],.082,c,M.FABRIC,.049,8)
  q.pipe([s*.268,h,.054],[s*.259,h+.052,.054],.053,cuffs,M.FABRIC,.054,7)
 }
 if(full&&i!==1)q.front(0,.324,.133,.267,.099,0xf1d7bd,M.SIGN,print(i))
 else if(l===2){
  for(let j=0;j<4;j++)q.disk(0,.265+j*.045,.132,.006,.006,bronze,M.STONE,6)
 }
}
function outfits(g,l){
 let R=rng(4321)
 for(let [i,x]of [3.417,4.568].entries()){
  let t=g.sub(x,-.851,i?.141:-.227,.817)
  t.box(0,.021,0,.473,.042,.431,cedar,M.PLANK)
  top(t.sub(0,0,0,.041),i?pink:navy,i,true,l)
 }
 g.box(4.105,.852,-.607,.34,.092,.23,navy,M.FABRIC)
 g.box(4.075,.941,-.634,.34,.092,.24,0x889ab0,M.FABRIC)
 g.box(4.087,1.031,-.615,.34,.083,.23,0x43546d,M.FABRIC)
 const c=g.sub(3.959,-5.326)
 c.box(0,1.016,0,2.359,.097,1.127,oak,M.PLANK)
 for(let s of [-1,1])for(let d of [-1,1])c.box(s*1.048,.566,d*.403,.103,.803,.101,cedar,M.PLANK)
 if(!l)return
 for(let j=0;j<5;j++)for(let s of [-1,1]){
  const n=R.b(1.3,5.1)|0
  for(let i=0;i<n;i++){
   const t=c.sub(-.911+j*.459,s*.26,R.b(-.084,.089))
   const col=R.pick(cotton)
   t.box(0,1.118+i*.104,0,.373,.103,.406,col,M.FABRIC)
   t.box(.103,1.116+i*.104,.204,.062,.019,.014,pale,M.FABRIC)
   if(l===2)t.box(-.043,1.113+i*.104,.201,.232,.011,.017,tint(col,.739),M.FABRIC)
  }
 }
 for(let j=0;j<2;j++)for(let d of [-1,1]){
  let a=g.sub(d<0?.828:B-.843,-3.887-j*3.416,d*pi*.5)
  a.pipe([-1.468,1.784,0],[1.468,1.784,0],.028,black,M.METAL)
  a.box(0,2.174,0,2.937,.065,.436,cedar,M.PLANK)
  for(let s of [-1,1])a.pole(1.442*s,0,F,2.011,.031,black,M.METAL)
  let n=l===1?6:11
  for(let i=0;i<n;i++){
   let t=a.sub((i/(n-1)-.5)*2.469,.027,1.164+.097*sin(i),1.157)
   let color=cotton[(j*3+Math.floor(i*.731)+(d<0?2:0))%8]
   if(l===1||j>0){
    t.box(0,.269,0,.496,.542,.134,color,M.FABRIC)
    t.pole(0,0,.518,.091,.041,black,M.METAL)
   }else top(t,color,i%3,false,2)
  }
  for(let i=0;i<5;i++){
   a.box((i-2)*.542,2.287,-.049,.368,.171,.319,R.pick(cotton),M.FABRIC)
   a.box((i-2)*.542,2.425,-.048,.359,.105,.32,R.pick(cotton),M.FABRIC)
  }
 }
 const v=g.sub(3.619,-9.546)
 counter(v,3.416,1.143,.928,cedar2,oak)
 tablet(v,.873,.024,1.147,l)
 sign(v,0,.717,.474,2.648,.256,'BRANDY MELVILLE',milk,'Fraunces',657,2)
}

