// 548 Emerson. A curved soffit, an inlaid counter with radiused ends,
// an arcade of back-bar mirrors and a long line of votive-lit two tops.
import {pi,TAU,M,tint,sin,cos,rng} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {paper,silver,iron} from './millwork.js'
import {backbar} from './sovereign.js'
import {sports,mirrorCenters,sconces,counters548,counterStart,counterEnd} from './emerson548Plan.js'
const black=0x241f1d,burgundy=0x592419,mahogany=0x6e3020,lacquer=0x723720,walnut=0x451e15,
 aged=0xc29050,sepia=0xa97641,white=0xe6dbbb,amber=0xffc16c
const W=sports.half,D=sports.depth,C=(counterEnd+counterStart)/2,L=counterEnd-counterStart

function vaulted(q,l){
 // The visible underside springs from two plaster shelves, with a fine
 // bead along the inner edge. The surface normals follow the vault.
 for(const s of [-1,1]){
  q.box(s*2.326,3.349,-D/2-.158,2.128,.303,D-.316,0xdfc993,M.STUCCO)
  q.box(s*1.294,3.261,-D/2-.158,.16,.168,D-.316,0xba9564,M.PLANK)
  for(let j=0;j<3;j++)q.box(s*(1.412-j*.078),3.174+j*.061,-D/2-.158,.073,.079,D-.316,0xead5ab,1)
 }
 const n=l?20:8,x=i=>1.256*(i/n*2-1),h=i=>3.944-.432*x(i)**2
 const point=(i,z)=>q.p(x(i),h(i),z||-.317)
 const b=q.b
 b.space((n+1)*2,n*6)
 for(let i=0;i<=n;i++){
  const t=-.864*x(i),s=1/Math.hypot(t,1),normal=[q.u*t*s,-s,q.v*t*s]
  const j=b.vert(point(i,-D),normal,0xbfb299,M.STUCCO,x(i)/2.4,0)
  b.vert(point(i,0),normal,0xbfb299,M.STUCCO,x(i)/2.4,D/2.4)
  if(i){b.idx(j-2,j,j+1);b.idx(j-2,j+1,j-1)}
  // A soft center seam in the plaster follows the curve.
  if(l===2&&i===n/2)q.box(x(i),h(i)-.003,-D/2-.158,.017,.017,D-.316,0xb4a590,1)
 }
 if(!l)return
 for(let z of [2.01,4.95,7.821,10.725,13.733])for(let s of [-1,1]){
  q.pole(2.172*s,-z,3.169,.034,.118,aged,17,.116,12)
  q.pole(2.172*s,-z,3.164,.007,.085,s===1?0xffd391:amber,20,.084,10)
 }
}
function upholstered(q,high,l){
 const h=high?.77:.455,wood=high?0x6c2217:0x40201a
 q.box(0,h-.044,0,.442,.091,.435,wood,M.PLANK)
 q.box(0,h+.004,.008,.419,.063,.409,high?0x4d2925:0x746454,M.FABRIC)
 for(let s of [-1,1]){
  q.beam([s*.186,.003,.203],[s*.174,h-.046,.171],.033,.038,wood,12)
  q.beam([s*.194,.003,-.194],[s*.186,h+.419,-.249],.037,.041,wood,12)
  if(l){
   q.box(.185*s,h*.428,-.003,.031,.027,.412,wood,12)
   if(high)q.box(s*.221,h+.221,.033,.05,.045,.438,wood,12)
   if(high)q.box(s*.215,h+.115,.203,.04,.222,.039,wood,12)
  }
 }
 q.box(0,h*.349,.191,.385,.036,.034,high?aged:wood,high?17:12)
 q.box(0,h+.415,-.245,.396,.063,.043,wood,12)
 for(let i=-1;i<=1;i++)q.beam([i*.052,h,-.19],[i*.097,h+.449,-.241],.032,.024,wood,12)
 if(l)q.ring(0,h+.403,-.25,.169,.081,.036,wood,12,10)
}
function pint(q,x,y,z,k){
 const liquor=k%3===0?0x80431b:k%3===1?0xac6421:0xc77a30
 q.pole(x,z,y,.013,.034,silver,19,.036,12)
 q.pole(x,z,y+.013,.104,.033,liquor,M.GLAZE,.045,12)
 q.pole(x,z,y+.117,.009,.045,white,M.FABRIC,.045,12)
 q.pole(x,z,y+.126,.017,.045,0x9b9383,19,.047,12,false)
}
function twoTop(q,i,L,R,l){
 q.box(0,.035,0,.492,.044,.516,iron,17)
 q.pole(0,0,.044,.684,.059,black,M.METAL)
 q.box(0,.731,0,.794,.078,1.035,walnut,M.PLANK)
 q.box(0,.762,0,.787,.027,1.029,lacquer,M.STAINED)
 for(const s of [-1,1]){
  upholstered(q.sub(s*.609,0,pi*s/2),false,l)
  if(!l)continue
  const c=q.sub(s*.211,-s*.021,-s*.024)
  c.flat(0,.778,0,.291,.442,0xbc965c,M.FABRIC)
  if(L||R){
   pint(c,-s*.044,.779,s*.298,i+s+1)
   c.pole(.004,0,.781,.01,.122,white,M.GLAZE,.136,12)
   c.pole(.004,0,.792,.014,.102,0x703629,M.GLAZE,.096,10)
   for(let j=0;j<5;j++)c.ball(.055*cos(j*1.272),.819,.053*sin(j*1.272),.032,j%2?0xcf8a38:0x84702b,1,.024,.03,5)
  }else c.box(s*.016,.786,s*.113,.173,.014,.079,0xd9cead,M.FABRIC)
 }
 if(!l)return
 q.pole(.021,.04,.776,.069,.046,0x9f2316,M.GLAZE,.05,9)
 q.pole(.021,.04,.845,.006,.043,amber,M.GLOW,.043)
 q.ball(.021,.866,.04,.009,0xffd273,M.GLOW,.021,.009,5)
 q.pole(.009,-.409,.777,.121,.041,0x3c291d,M.PLANK,.022)
 q.pole(.009,-.409,.899,.047,.02,silver,M.METAL,.028)
}
// A small original play on the televisions. The stands, jerseys and yard
// marks are drawn in a perspective local to the broadcast camera.
function screen(q,w,l,n){
 q.box(0,0,0,w+.057,w*.565+.061,.089,0x151417,17)
 if(!l)return
 const uv=pic('548 field '+n,350,198,(p,x,y)=>{
  p.fillStyle='#426938';p.fillRect(0,0,x,y)
  for(let i=-5;i<=5;i++){
   p.fillStyle=i%2?'#597c43':'#517542';p.strokeStyle='#a2b094';p.lineWidth=1.6
   p.beginPath();p.moveTo(175+i*42,22);p.lineTo(175+i*58,202)
   p.lineTo(175+(i+1)*58,202);p.lineTo(175+(i+1)*42,22);p.fill();p.stroke()
  }
  const R=rng(548+n)
  p.fillStyle='#302f34';p.fillRect(0,0,350,27)
  for(let j=0;j<497;j++){p.fillStyle=R.pick(['#842a26','#cdc1a0','#552a20','#514643']);p.fillRect(R()*350,R()*22,3,2)}
  for(let k=0;k<22;k++){
   const x=160+(k%2?1:-1)*(10+R()**2*122),y=42+(k>>1)*11+R()*9
   p.fillStyle='#25371d';p.fillRect(x-4,y,13,2)
   p.fillStyle=k%2?'#8e251f':'#ece7d8';p.fillRect(x-3,y-9,7,6)
   p.fillStyle=k%2?'#efdbce':'#214160';p.fillRect(x-3,y-3,6,3)
   p.fillStyle='#f5ebd6';p.fillRect(x-2,y-13,5,4)
  }
  p.fillStyle='#132335';p.fillRect(52,166,246,21)
  p.fillStyle='#7f2321';p.fillRect(56,168,62,17)
  textFit(p,'HOME   14      AWAY   10       3rd     7:42',173,176,212,10,'Sans',695)
 })
 q.front(0,0,.047,w,w*.565,0xd7d5c8,M.LIT,uv)
}

function counter(q,l){
 // Twin pale strips are inset into the polished top, following the long
 // run between the ends. Keep the service aisle free behind the taps.
 const a=q.sub(-1.307,-C,-pi/2)
 a.box(0,.515,0,L-.404,1.025,.614,walnut,M.PLANK)
 a.box(0,1.033,-.057,L,.128,.913,mahogany,M.PLANK)
 a.box(0,1.093,-.057,L-.022,.018,.893,0x60301f,M.STAINED)
 a.box(0,.101,.286,L-.324,.181,.112,burgundy,M.PLANK)
 for(let s of [-1,1]){
  a.box(0,1.103,s*.134-.083,L-.074,.004,.037,0xe2bf83,M.STAINED)
  a.box(0,.994,.356,L+.004,.084,.109,walnut,M.PLANK)
  const p=a.sub(s*(L/2-.369),-.647)
  p.box(0,.533,0,.639,1.026,1.348,walnut,M.PLANK)
  p.box(0,1.052,-.171,.733,.102,1.21,lacquer,M.STAINED)
  p.pole(0,-.783,1.004,.099,.367,lacquer,M.STAINED,.367,18)
 }
 if(!l)return
 a.pipe([-L/2+.12,.209,.564],[L/2-.12,.209,.564],.033,sepia,19)
 for(let j=0;j<11;j++){
  const x=(L-.684)*(.1*j-.5)
  a.pipe([x,.017,.564],[x,.224,.564],.029,aged,17)
  a.pipe([x,.212,.557],[x,.212,.254],.029,aged,17)
 }
 for(let j=0;j<117;j++)a.box((j-58)*.083,.565,.318,.059,.817,.037,tint(mahogany,.931+.112*sin(j*7)),M.PLANK,29)
 // A double fountain with individual brass taps, badges and drip trays.
 for(let k of [-2.081,2.48]){
  let t=a.sub(k,-.244)
  t.box(0,1.113,-.139,1.165,.027,.249,silver,M.CHROME)
  for(let s of [-1,1])t.pole(s*.396,0,1.106,.399,.072,aged,19,.064,11)
  t.pipe([-.495,1.499,0],[.495,1.499,0],.076,aged,19,.076,10)
  for(let j=-3;j<=3;j++){
   const x=j*.128,cap=[0xc37823,0x254453,0xa13323,0xe2c983,0x21191b,0xa45029,0xc6a058][j+3]
   t.pipe([x,1.507,0],[x,1.482,-.151],.022,aged,19)
   t.pole(x,-.143,1.418,.127,.017,aged,19)
   t.pole(x,-.143,1.544,.214+.033*sin(k+j*2),.018,cap,M.GLAZE,.033,8)
   t.disk(x,1.688+.033*sin(k+j*2),-.107,.023,.03,white,18,9)
  }
 }
 for(const x of [-3.492,-1.039,.599,3.676]){
  a.box(x,1.192,-.169,.239,.178,.177,black,M.METAL)
  for(let j=-1;j<=1;j++)a.box(x+j*.026,1.273,-.169,.033,.111,.126,paper,M.FABRIC)
 }
 const wall=q.sub(-3.222,-C,-pi/2)
 wall.box(0,.498,.199,L+.303,1.009,.451,walnut,12)
 wall.box(0,1.003,.227,L+.395,.087,.521,mahogany,M.STAINED)
 for(let d of mirrorCenters){
  const u=wall.sub(d-C,.081)
  u.arch(0,1.031,0,2.339,2.101,0x754028,M.PLANK,16)
  u.arch(0,1.059,.016,2.113,1.969,0x716052,M.GLASS,16)
  u.ring(0,1.963,.032,1.072,1.083,.098,walnut,M.PLANK,18)
  u.ring(0,1.963,.039,1.047,1.061,.021,aged,M.METAL,18)
  for(let s of [-1,1])u.box(s*1.122,1.527,.014,.097,.945,.092,walnut,12)
  backbar(u.sub(0,.064),2.061,1.054,2,l,548+d)
  const v=u.sub(1.237,.173)
  v.box(0,2.192,0,.109,.501,.122,sepia,17)
  v.pole(0,.136,2.273,.238,.071,0xffb350,M.GLOW,.144,10)
  v.pole(0,.136,2.499,.027,.143,sepia,19,.141,10)
  v.ball(0,2.211,.131,.046,aged,17,.078,.044,6)
 }
 for(const [d,j]of [[3.193,1],[13.961,2]]){
  screen(q.sub(-2.682,-d,d<5?-1.047:-2.047,2.621),1.362,l,j)
 }
}
function walls(q,l){
 q.box(0,-.077,-D*.5,2*W,.158,D+.023,0x987050,M.TRAVERTINE)
 q.box(0,2.107,-D-.037,2*W+.144,4.551,.148,0xb6986c,M.STUCCO)
 q.box(0,3.582,-.338,2*W,1.128,.102,0xc6ad83,M.STUCCO)
 q.box(0,4.106,-.138,2*W,.564,.194,0xe4d6b6,M.STUCCO)
 for(let s of [-1,1]){
  const side=q.sub(s*(W-.061),-D*.5,s*pi/2)
  side.box(0,1.709,0,D,3.647,.152,0xc5a677,1)
  side.box(0,.529,.106,D,1.126,.066,0xa28252,1)
  side.box(0,.093,.117,D,.169,.141,walnut,12)
  side.box(0,1.102,.13,D,.129,.11,walnut,12)
  side.box(0,1.179,.174,D,.047,.154,mahogany,12)
 }
 const rear=q.sub(0,-D+.083)
 rear.box(.336,1.147,0,1.618,2.379,.123,0x3d2920,12)
 rear.box(.337,1.144,.046,1.439,2.273,.049,0x252726,M.GLASS)
 for(let s of [-1,1]){
  rear.box(.334+s*.351,1.112,.091,.679,2.207,.056,0x483932,12)
  rear.front(.334+s*.351,1.511,.127,.568,1.143,0x64533b,M.GLASS)
  rear.box(.337+s*.379,.98,.166,.507,.041,.095,aged,17)
 }
 rear.box(.337,2.482,.097,.428,.171,.115,0x2f3d2b,17)
 sign(rear,.337,2.479,.159,.331,.126,'EXIT',0x97e986,'Sans',786,3,true)
 for(let i=0;i<8;i++)rear.box(.218,3.022+i*.048,.035,.639,.027,.091,black,17)
 q.box(2.598,1.504,-14.957,1.63,3.162,1.489,0xb29467,1)
 q.box(2.614,1.136,-14.186,1.105,2.283,.09,0x543122,M.PLANK)
 q.box(2.619,1.113,-14.124,.94,2.141,.091,0x6c4c38,M.PLANK)
 q.box(2.349,.986,-14.032,.16,.039,.157,aged,M.CHROME)
 q.box(-2.207,.587,-14.855,2.132,1.188,1.673,walnut,M.PLANK)
 q.box(-2.199,1.184,-14.853,2.213,.096,1.748,mahogany,M.STAINED)
 for(let [x,y] of [[-2.619,2.318],[-1.352,2.076]])rear.box(x,y,.09,.872,1.17,.17,mahogany,M.PLANK)
 if(!l)return
 for(let d of sconces){
  let f=q.sub(3.098,-d,pi/2)
  f.box(0,2.172,0,.293,.741,.094,sepia,17)
  f.box(0,2.171,.076,.218,.646,.128,0xffdb92,20)
  for(let s of [-1,1])f.box(0,2.171+s*.323,.076,.247,.038,.166,aged,17)
  f.pole(0,.121,1.189,.171,.084,0x634b25,M.CHROME,.109,8)
  for(let j=0;j<8;j++){
   const x=.121*sin(j*2.244),z=.119+.107*cos(j*2.244),y=1.442+.059*cos(j)
   f.pipe([0,1.303,.116],[x,y,z],.008,0x424b26)
   f.ball(x,y,z,.069,j%2?0xa21c22:0x721619,M.FABRIC,.055,.067,5)
  }
 }
 for(let d of [4.133,5.12,7.581,8.571,11.531,12.522]){
  const v=q.sub(3.132,-d,pi/2)
  v.box(0,2.204,0,.707,1.059,.066,walnut,M.PLANK)
  v.front(0,2.204,.036,.616,.969,aged,M.METAL)
  v.front(0,2.204,.04,.592,.948,0x8c826e,M.GLASS)
 }
}
export function bar548(q,l){
 walls(q,l)
 vaulted(q,l)
 counter(q,l)
 counters548(q,(f,i,a,b)=>twoTop(f,i,a,b,l),(s,i,k)=>{
  upholstered(s,true,l)
  if(k&&l)pint(s,0,1.106,.573,i)
 })
 // High table by the window. Leave the view up Emerson clear from the bar.
 q.box(-1.83,1.023,-1.126,1.233,.091,.807,lacquer,M.STAINED)
 for(const s of [-1,1]){
  q.pole(-1.83+s*.382,-1.126,0,.997,.067,black,M.METAL)
  q.box(-1.83+s*.382,.033,-1.126,.384,.056,.62,black,M.METAL)
  upholstered(q.sub(-1.83+s*.859,-1.12,s*pi/2),true,l)
 }
 q.box(-3.004,.668,-2.534,.491,1.361,1.135,walnut,M.PLANK)
 q.box(-3.016,1.359,-2.531,.578,.073,1.168,mahogany,M.STAINED)
 if(l){
  pint(q,-1.835,1.071,-1.082,1)
  q.box(2.387,.008,-1.514,1.539,.012,1.282,black,M.FABRIC)
  q.box(-3.012,1.651,-2.485,.246,.532,.634,iron,M.METAL)
  for(let j=0;j<9;j++)q.box(-2.911,1.78,-2.686+j*.054,.145,.422,.027,paper,15)
  sign(q,2.424,2.308,.01,.347,.092,'548',white,'Sans',651,9)
 }
}
