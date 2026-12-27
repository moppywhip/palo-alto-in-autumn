// Cardinal Hotel, 1924. The side facing Ramona has an extra bay and
// a second entrance. The projecting Hamilton marquee is centered on #235.
import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,atan2,hypot,min,max,abs,round,ceil,floor,tint,blend,rng,M,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {iron,bronze,paper,silver,shell,course,reveal,pane,door,barnLamp,tiles,shade,blade,smallPrint} from './millwork.js'
import {glass,glazing,entry,room,tracklights,counter,tablet,displayCase} from './display.js'
import {chair,hoop} from './props.js'
import {pots,bush,tuft} from './garden.js'
import {arcade} from './ramona.js'
import {lime,wash,oak,aged,gild,panel,walls,sash,bracket,redTile,lantern,emblem,menu,cups,pendants,bottle,bottleRack} from './laneDetails.js'

const plaster=0xf4f1e9,pink=0xd8c5b6,ornament=0xece5d8,sill=0x927e6c
const sashColor=0x3e3733,wine=0x863334,red=0x923733,vermilion=0xb73b32,grey=0x786d62
const west=43.532,east=76.248,north=99.783,south=133.129,roof=13.249
const ham=b=>new Frame(b,west,south)
const ram=b=>new Frame(b,east,south,-pi/2)
const wH=east-west,wR=south-north
function cartouche(wide=false){
 return pic('cardinal-frieze-'+wide,wide?202:101,104,(g,W,H)=>{
  g.fillStyle='#c8b196';g.fillRect(0,0,W,H)
  for(let j=0;j<3;j++){
   g.strokeStyle=j===1?'#dec7ab':j===0?'#857364':'#fff3d6'
   g.lineWidth=j===1?5:2
   let pad=2+j*2;g.strokeRect(pad,pad,W-pad*2,H-pad*2)
  }
  function leaf(x,y,t,s){
   g.save();g.translate(x,y);g.rotate(t);g.scale(s,s)
   g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-14,-13,-7,-22,-1,-27);g.bezierCurveTo(13,-15,14,-11,0,0)
   g.fillStyle='#a48b76';g.fill()
   g.translate(-1,-3);g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-13,-18,-8,-22,-1,-28);g.bezierCurveTo(8,-19,12,-12,0,0)
   g.fillStyle='#e8d2b8';g.fill()
   g.strokeStyle='#fff6da';g.lineWidth=2.5;g.beginPath();g.moveTo(0,0);g.lineTo(-1,-18);g.stroke()
   g.restore()
  }
  g.translate(W/2,44)
  for(let d of [-1,1]){
   g.save();g.scale(d,1)
   if(wide){
    g.beginPath();g.moveTo(20,29);g.bezierCurveTo(96,61,101,-32,60,-20);g.bezierCurveTo(42,-14,42,14,57,15)
    g.strokeStyle='#8f7966';g.lineWidth=8;g.stroke()
    g.strokeStyle='#e7d6b9';g.lineWidth=5;g.stroke()
    for(let j=0;j<7;j++)leaf(64+17*cos(j*.783),4+19*sin(j*.783),j*.789,.627)
   }
   for(let j=0;j<6;j++)leaf(16+j*1.872,43-j*9,.844-j*.136,.575)
   g.restore()
  }
  g.beginPath();g.moveTo(-17,-8);g.lineTo(17,-8);g.lineTo(14,18);g.lineTo(0,29);g.lineTo(-13,17);g.closePath()
  g.fillStyle='#edd9c1';g.fill();g.strokeStyle='#947460';g.lineWidth=3;g.stroke()
  for(let j=0;j<8;j++)leaf(0,-8,j*pi/4,.537)
  g.strokeStyle='#fff3dc';g.lineWidth=3;g.beginPath();g.arc(0,-8,7,0,TAU);g.stroke()
 })
}
function plaque(q,x,y,w,h,l,metal=false){
 let c=metal?0xae8a58:ornament,m=metal?M.METAL:M.STONE
 q.box(x,y,.052,w,h,.109,c,m)
 if(l){
  q.front(x,y,.109,w-.041,h-.041,metal?0x978361:0xf2eadb,M.SIGN,cartouche(w>h*1.47))
  for(let s of [-1,1])q.box(x,y+s*(h*.5-.036),.082,w,.063,.061,tint(c,1.125),m)
  q.disk(x,y+.073,.12,.071,.084,tint(c,1.121),m,11)
 }
}
function cornice(f,w,l){
 course(f,0,4.766,.001,w,ornament,[[-.185,.091,.147],[-.094,.111,.249],[.195,.481,.135],[.423,.058,.177],[.53,.137,.235],[.629,.093,.334],[.713,.08,.286],[.788,.081,.365]])
 course(f,0,12.131,.001,w,plaster,[[-.057,.049,.065],[.028,.107,.145],[.259,.336,.096],[.445,.088,.203],[.591,.169,.306],[.704,.094,.397],[.824,.163,.291],[.964,.104,.394],[1.083,.148,.44]])
 f.box(0,13.257,.182,w+.048,.071,.615,sill,M.STONE)
 if(!l)return
 for(let i=0,n=round(w/.187);i<n;i++){
  let x=w*((i+.5)/n-.5)
  f.box(x,12.637,.205,.134,.189,.219,tint(ornament,.976),M.STONE,45)
 }
}
function balcony(f,l,w,y,d=.457,c=0x696159){
 let q=f.sub(0,d)
 for(let h of [0,.076,.701])q.box(0,y+h,0,w,.036,.044,c,M.METAL)
 for(let s of [-1,1])for(let h of [0,.701])q.box(s*(w/2-.019),y+h,-d/2,.032,.031,d,c,M.METAL)
 if(!l)return
 let n=round(w/.13)
 for(let j=0;j<=n;j++){
  let x=(j/n-.5)*(w-.025)
  q.box(x,y+.359,0,.022,.698,.023,c,M.METAL,13)
  q.box(x,y-.039,-d/2,.026,.052,d,c,M.METAL)
  if(l===2&&!(j%4))q.box(x,y+.471,0,.037,.127,.043,c,M.METAL)
 }
 for(let x of [-w*.44,0,w*.44])q.beam([x,y-.356,-d],[x,y-.033,-.071],.031,.041,c,M.METAL)
}
function fireEscape(f,l){
 const c=0xb5a796
 for(let y of [5.858,9.106])balcony(f,l,4.466,y,.936,c)
 // Suspended access ladder and the narrow roof ladder behind the rail.
 for(let s of [-1,1]){
  f.beam([-1.769+s*.255,5.751,1.019],[1.006+s*.255,9.108,1.019],.046,.056,c,M.METAL)
  f.box(-1.794+s*.225,11.381,.263,.048,4.573,.059,c,M.METAL)
 }
 for(let j=0;j<=14;j++){
  let k=j/14
  f.box(-1.769+k*2.777,5.751+3.355*k,1.021,.575,.034,.056,c,M.METAL)
  f.box(-1.791,9.089+j*.317,.262,.515,.039,.048,c,M.METAL)
 }
}
function rooms(f,l,w,ramona){
 let n=ramona?9:8,step=w/n
 let x=Array.from({length:n},(_,i)=>(i+.5)*step)
 let g=f.sub(w/2,0)
 cornice(g,w+.019,l)
 for(let [i,X] of x.entries()){
  let q=f.sub(X,0),end=i===0||i===n-1
  if(ramona&&i===1){
   let a=[[-1.126,.936],[1.126,.936]]
   for(let j=0;j<2;j++){
    let y=j?9.23:5.912
    let holes=a.map(([x,W])=>[x,W,y,y+2.496])
    walls(q,-step/2,step/2,j?8.997:4.552,j?roof:8.997,holes,plaster)
    for(let [x,W,y,Y] of holes)sash(q,l,x,W,y,Y,plaster,sashColor,1,y+1.268,.177,.059)
   }
   fireEscape(q,l)
   continue
  }
  let W=end?1.535:1.279,openings=[[0,W,end?5.878:6.236,8.507],[0,W,9.423,11.681]]
  walls(q,-step/2,step/2,4.529,8.994,[openings[0]],plaster)
  walls(q,-step/2,step/2,8.994,roof,[openings[1]],plaster)
  for(let [j,[x,W,b,t]] of openings.entries()){
   let tint=[0xb6a998,0x8c7f75,0x9e9485,0xc9bfa9,0xaca18e][(i*2+j)%5]
   let v=sash(q,l,0,W,b,t,plaster,sashColor,end?2:1,(b+t)/2,.176,.073,tint)
   if(end&&l){
    for(let k=1;k<=4;k++)v.box(0,b+(t-b)*k/5,.077,W,.025,.039,sashColor,M.METAL)
    for(let s of [-1,1])v.box(.25*s*W,(t+b)*.5,.077,.027,t-b,.041,sashColor,M.METAL)
   }
   if(l===2&&i%3===1&&j===1)v.front(0,t-.413,.043,W-.043,.782,0xc6baaa,M.FABRIC)
  }
  q.box(0,8.991,.043,W+.144,.926,.132,0x978576,M.STONE)
  plaque(q,0,8.993,W-.303,.722,l)
  for(let s of [-1,1]){
   let x=(W*.5+.183)*s
   q.box(x,8.833,.046,.324,6.113,.153,ornament,M.STONE)
   q.box(s*(W*.5+.065),8.813,.086,.082,6.087,.147,plaster,M.STONE)
   if(end){
    plaque(q,x+s*.268,10.961,.352,1.826,l)
    q.box(x+s*.274,9.76,.064,.291,.471,.241,ornament,M.STONE)
   }
  }
  q.box(0,11.869,.057,W+.702,.279,.178,ornament,M.STONE)
  if(end){
   plaque(q,0,12.34,step-.166,.321,l)
   balcony(q,l,2.638,5.754)
  }
 }
 if(!ramona){
  balcony(g,l,step+2.497,5.752)
  plaque(g,0,10.671,1.074,1.832,l)
  plaque(g,0,12.34,step*2.024,.327,l)
 }
}
function bladeSign(b,l){
 // The old "New" cap is absent in the recent photos.
 let q=new Frame(b,east,south,-pi*.25)
 let h=6.371,w=.529,y=8.988,c=0x70292b
 if(l){
  for(let Y of [5.962,8.37,11.996])q.box(0,Y,.236,.086,.131,.642,iron,M.METAL)
 }
 let art=pic('vertical-cardinal',64,680,(g,W,H)=>{
  g.strokeStyle='#e2d8bf';g.lineWidth=1.35
  g.strokeRect(3,3,W-6,H-6)
  for(let [j,a] of [...'CARDINALHOTEL'].entries())textFit(g,a,W/2,31+j*49+(j>7?22:0),43,42,'Narrow',780,'#fff0d5',1)
 })
 let v=q.sub(0,.75)
 v.box(0,y,0,w,h,.504,c,M.METAL)
 for(let j of [0,1,-1]){
  let t=v.sub(0,0,j*pi*.5)
  sign(t,0,y,.274,w-.017,h-.016,art,paper,'Sans',620,2,true)
 }
}


function breakPier(q,w,l){
 q.box(0,2.341,-.11,w,4.538,.322,pink,M.STONE)
 q.box(0,.446,.025,w+.064,.622,.166,tint(pink,.791),M.STONE)
 for(let y of [4.017,4.323,4.523])q.box(0,y,.119,w+.149,.108,.217,ornament,M.STONE)
 if(l){
  for(let j=0;j<3;j++)plaque(q,0,1.296+j*1.052,w-.118,.977,l)
  for(let j=0;j<6;j++)q.box((j-2.5)*(w-.114)/6,4.183,.139,.037,.209,.077,tint(ornament,.856),M.STONE)
 }
}
function transom(q,w,l,c=0x554640){
 q.box(0,3.322,0,w,.186,.12,c,M.PLANK)
 q.box(0,4.507,-.034,w,.18,.161,c,M.PLANK)
 let n=round(w/.896)
 for(let k=0;k<n;k++){
  let x=w*((k+.5)/n-.5),deco=k===1||k===n-2
  if(deco){
   let glass=pic('cardinal-side-lite',41,76,(g,W,H)=>{
    g.fillStyle='#c3b48e';g.fillRect(0,0,W,H)
    g.strokeStyle='#4b4741';g.lineWidth=1.85;g.strokeRect(4,4,W-8,H-8)
    for(let y of [19,38,57]){
     g.fillStyle=y===38?'#728c82':'#93785f'
     g.beginPath();g.moveTo(20,y-10);g.lineTo(29,y);g.lineTo(20,y+10);g.lineTo(11,y);g.closePath()
     g.fill();g.stroke()
    }
   })
   q.front(x,3.919,-.028,w/n,1.137,paper,M.SIGN,glass)
  }else pane(q,x,w/n,3.387,4.448,1,c,23,l,-.055)
  q.box(x-w/n*.5,3.912,.028,.056,1.096,.103,c,M.PLANK)
  if(l===2&&k%3===0)q.pole(x-w/n*.5,.071,3.399,1.038,.032,gild,M.METAL,.031,7)
 }
}
function spiral(q,x,z,l){
 let v=q.sub(x,z)
 let H=3.236,r=.228
 v.pole(0,0,.149,.384,.335,pink,M.STONE,.289,12)
 v.pole(0,0,.425,H-.331,r,ornament,M.STONE,r-.009,13)
 if(l===2){
  for(let k=0;k<5;k++)for(let j=0;j<32;j++){
   let p=i=>{let a=k*TAU/5+i*TAU/24;return [r*cos(a),.441+2.868*i/32,r*sin(a)]}
   v.pipe(p(j),p(j+1),.036,0xf2d6bd,M.STONE,.036,5)
  }
 }
 for(let i=0;i<3;i++)v.pole(0,0,3.181+i*.104,.105,.227+i*.036,pink,M.STONE,.277+i*.039,11)
 v.box(0,3.561,0,.711,.19,.685,ornament,M.STONE)
}
function hotelEntrance(q,w,l,main){
 let d=main?2.211:1.339,c=0x58483b
 for(let s of [-1,1])breakPier(q.sub(s*(w*.5-.413),0),.827,l)
 let inner=w-1.654
 let v=reveal(q,0,inner,.161,3.757,d,ornament,M.STONE)
 q.box(0,4.101,-.083,inner,.876,.281,ornament,M.STONE)
 q.flat(0,.165,-d*.5,inner,d,0x93755c,M.TILE)
 q.flat(0,.171,-d*.258,inner*.792,d*.478,0x4e473e,M.FABRIC)
 if(main)for(let s of [-1,1])spiral(q,s*(inner/2-.286),-.33,l)
 if(l){
  room(v,inner+.129,3.81,4.139,0xb69873,0xbe9c70,0xe6ceab)
  let W=main?1.975:1.818
  entry(v,0,0,W,3.711,c,l,main?'235':'',true,2.629)
  for(let s of [-1,1]){
   let x=s*(inner+W)*.25
   glazing(v,x,(inner-W)*.5,.169,3.71,1,c,l,0,2.617)
   v.box(x,.731,.046,(inner-W)/2,.081,.088,c,M.PLANK)
  }
  counter(v.sub(.107,-2.15),inner-.367,1.234,.676,0x73442b,0xd4c0a6)
  v.box(0,1.719,-2.219,.618,.327,.058,iron,M.METAL)
  q.pole(0,-d/2,2.917,.267,.249,0xffd79e,M.GLOW,.326,13)
  q.pole(0,-d/2,3.182,.552,.019,gild,M.METAL)
 }else pane(v,0,inner,.156,3.766,3,c,56,0)
 let ext=main?2.476:1.186,W=w-.34
 q.box(0,3.918,ext/2,W,.479,ext,0x7a664d,M.METAL)
 q.box(0,3.682,ext/2,W+.126,.071,ext+.109,0x80664b,M.METAL)
 q.box(0,4.207,ext/2,W+.121,.087,ext+.166,0x8f7453,M.METAL)
 let fronts=[[q.sub(0,ext),W],...[-1,1].map(s=>[q.sub(s*(W/2),ext/2,-s*pi/2),ext])]
 for(let [i,[t,L]] of fronts.entries()){
  let n=round(L/.537)
  for(let k=0;k<n;k++)plaque(t,(k+.5-n/2)*L/n,3.956,L/n-.015,.418,l,true)
  if(i&&!main){
   t.box(0,4.064,.179,L,.443,.154,0x692725,M.METAL)
   sign(t,0,4.072,.261,L-.052,.256,'HOTEL',0xffe0b8,'Narrow',770,6,true)
  }
 }
 q.box(0,3.324,.094,inner-.232,.357,.217,0x382c24,M.METAL)
 sign(q,0,3.326,.207,inner-.391,.245,'CARDINAL HOTEL',0xeabd85,'Fraunces',590,7,true)
 q.disk(0,4.033,ext+.136,.382,.411,0x684833,M.METAL,23)
 q.ring(0,4.033,ext+.151,.336,.368,.034,gild,M.METAL,25,0,TAU)
 sign(q,0,4.075,ext+.166,.507,.398,'C',0xe2b962,'Fraunces',680,2)
 if(l)for(let s of [-1,1]){
  q.pipe([s*W*.346,4.269,ext-.084],[s*W*.346,4.967,0],.021,gild,M.METAL)
  q.pole(s*W*.217,ext*.65,3.621,.031,.069,0xffdb99,M.GLOW,.077,8)
 }
}
function osteria(q,w,l,end){
 let cloth=0x7d2f31,c=0x45372b,W=(w-4.078)*.5,D=3.22
 // Corner is recessed on both streets. Each adjoining canopy wraps
 // to the stone pier, where the checker band changes direction.
 let flip=end?1:-1
 let center=flip*(-w/2+.37+D*.5)
 let side=q.sub(center,0)
 let v=side.sub(0,-2.193)
 if(end){
  door(v,0,.087,D,3.13,c,l,'247',true,50,true,.467)
  side.box(0,.13,-1.072,D,.1,2.295,0x937460,M.STONE)
 }else{
  pane(v,0,D,.735,3.271,2,c,50,l)
  v.box(0,.438,-.091,D,.652,.194,plaster,M.STONE)
 }
 let a=side.sub(flip*(D*.5-.015),-1.111,flip*pi/2)
 pane(a,0,2.221,.778,3.235,2,c,50,l)
 a.box(0,.44,-.08,2.218,.682,.195,plaster,M.STONE)
 side.box(0,3.217,-.996,D,.181,2.231,aged,M.PLANK)
 let n=end?2:3
 let span=2*W-.289
 for(let j=0;j<n;j++){
  let x=flip*(-w/2+.531+D+(j+.5)*span/n),g=q.sub(x,0),L=span/n
  g.box(0,.369,-.097,L,.539,.22,ornament,M.STONE)
  g.box(0,.649,.012,L,.114,.211,c,M.PLANK)
  if(l){
   room(g,L,3.45,4.123,0xad7854,0x7a583e,0xb88562)
   glazing(g,0,L,.687,3.213,2,c,l,-.084)
   for(let s of [-1,1])g.box(s*(L*.5-.017),1.929,-.019,.081,2.581,.142,c,M.PLANK)
   let bottom=1.126+.166*sin(j+2)
   g.front(0,(3.253+bottom)*.5,-.122,L-.084,3.253-bottom,end?0xd6c9ab:0xbea88c,M.FABRIC)
   g.box(0,bottom,-.102,L-.086,.035,.029,sill,M.METAL)
   pendants(g,l,0,-1.995,2.214,3.172,L*.622,2,0x8e5736)
   for(let k of [-1,1]){
    let p=g.sub(k*.836,-.872,0,.163)
    p.box(0,.723,0,.88,.079,.64,paper,M.FABRIC)
    p.pole(0,0,0,.699,.044,c,M.METAL)
    bottle(p,l,.211,.769,0,0x442a22)
    chair(p.sub(0,-.612),l,aged)
   }
  }else pane(g,0,L,.716,3.151,2,c,50,0)
 }
 let x0=flip*(w/2-.406)
 breakPier(q.sub(x0,0),.812,l)
 q.box(0,3.74,-.101,w,1.781,.164,c,M.PLANK)
 let B=4.606,E=1.172,H=3.114
 // Deep red fascia and checked cloth trim.
 q.box(0,(B+H)/2,E,w,B-H,.061,cloth,M.FABRIC)
 q.box(0,B-.057,E/2,w,.107,E+.011,cloth,M.FABRIC)
 for(let s of [-1,1])q.box(s*(w/2-.019),(B+H)/2,E/2,.047,B-H,E,cloth,M.FABRIC)
 let line=pic('cardinal-checker',128,25,(g,W,H)=>{
  g.fillStyle='#f0ded0';g.fillRect(0,0,W,H)
  g.fillStyle='#43362f'
  for(let k=0;k<12;k++)g.fillRect(k*W/12,2+k%2*10.5,W/12+.019,10.5)
 })
 for(let j=0,n=round(w/1.067);j<n;j++)q.front(w*((j+.5)/n-.5),3.244,E+.035,w/n,.189,paper,M.SIGN,line)
 let logo=emblem('osteria',214,78,[['O S T E R I A',107,29,202,33,'Fraunces',520,0],['T O S C A N A',107,59,159,13,'Sans',570,10]])
 sign(q,flip*(-w/2+2.822),3.853,E+.047,3.217,.752,logo,paper)
 sign(q,flip*.9,1.83,.031,1.721,.601,logo,paper)
 if(l)menu(q,flip*(D-w/2+.68),1.377,.024,.34,.559,'Osteria',l,aged)
}
function hotelCorner(b,l){
 let f=new Frame(b,east,south)
 f.box(-.379,1.643,-.373,.763,3.233,.748,pink,M.STONE)
 for(let q of [f.sub(-.376,0),f.sub(0,-.377,-pi/2)]){
  for(let j=0;j<3;j++)plaque(q,0,.667+j*.967,.69,.864,l)
  q.box(0,.172,.049,.801,.203,.108,sill,M.STONE)
 }
 f.box(.578,3.868,.58,1.239,1.491,1.223,0x7b292b,M.FABRIC)
}


function barberPole(q,x,l){
 let v=q.sub(x,.557),c=0xb4ada1
 v.box(0,3.203,-.29,.114,.11,.633,iron,M.METAL)
 v.pole(0,0,2.984,.282,.041,c,M.CHROME)
 v.ball(0,2.939,0,.136,paper,M.GLOW,.153,.14,9)
 v.pole(0,0,2.038,.783,.125,paper,M.MATTE,.124,11)
 if(l){
  for(let s of [-1,1]){
   for(let j=0;j<26;j++){
    let P=(k,v0)=>v.p(.127*cos(s*pi*.5+k*.537+v0),2.049+.029*k,.127*sin(s*pi*.5+k*.537+v0))
    v.b.quad(P(j,0),P(j,.983),P(j+1,.983),P(j+1,0),s===1?0xb53634:0x31577b,M.METAL)
   }
  }
 }
 for(let y of [1.963,2.771])v.pole(0,0,y,.095,.153,c,M.CHROME,.159,12)
}
function barber(q,w,l){
 let c=0x4d3931
 transom(q,w,l)
 shade(q,0,3.403,w,.009,1.272,wine,l,'CARDINAL BARBER SHOP','Narrow',0,.424,.276)
 let D=1.569,X=-w/2+D/2+.16,W=w-D-.342,x=(D-.018)*.5
 let v=reveal(q,X,D,.148,3.253,.747,c,M.PLANK)
 door(v,0,.041,D-.076,3.266,c,l,'552',false,56,true,.342)
 q.box(x,.381,-.009,W,.481,.161,ornament,M.STONE)
 q.box(x,.631,.013,W,.099,.207,c,M.PLANK)
 if(l){
  let g=q.sub(x,-.087)
  room(g,W,3.278,5.32,0xc6ac8d,0x6d5747,0xd5c2ab)
  glazing(g,0,W,.671,3.249,3,c,l)
  for(let k=-1;k<=1;k++){
   let t=g.sub(k*W*.32,-1.583,.171*k)
   t.pole(0,0,.179,.111,.322,silver,M.CHROME,.281,10)
   t.pole(0,0,.241,.392,.089,silver,M.CHROME)
   t.box(0,.747,0,.534,.112,.581,0x5f342a,M.FABRIC)
   t.box(0,1.068,-.271,.522,.554,.171,0x61362c,M.FABRIC)
   t.box(0,1.441,-.283,.221,.18,.145,0x4e322f,M.FABRIC)
   for(let s of [-1,1])t.box(s*.299,.932,0,.074,.147,.596,silver,M.CHROME)
   g.box(k*W*.318,1.832,-2.667,.776,1.407,.227,c,M.PLANK)
   g.front(k*W*.318,1.835,-2.547,.663,1.261,0x97acb7,M.CHROME)
   g.box(k*W*.318,1.038,-2.604,.996,.165,.546,c,M.PLANK)
   for(let j=-1;j<=1;j++)bottle(g,l,k*W*.318+j*.144,1.144,-2.437,0x759384,.039,.186)
  }
  tracklights(g,0,-1.366,3.057,W-.495,4,l)
  sign(g,0,2.168,.064,W*.781,.279,'CARDINAL BARBER SHOP',paper,'Fraunces',560,5)
  sign(g,0,1.891,.065,1.092,.132,'PALO ALTO',paper,'Sans',580,11)
 }else pane(q,x,W,.671,3.249,3,c,56,0)
 barberPole(q,X,l)
 for(let x of [-w/2+.076,w/2-.076])q.box(x,1.711,0,.154,3.161,.166,c,M.PLANK)
}
function maxine(q,w,l){
 let c=0x513324,D=1.353,W=(w-D)*.5-.176
 transom(q,w,l)
 shade(q,0,3.406,w,.01,1.272,0x9b3e36,l,'BISTRO MAXINE','Fraunces',0,.425,.276)
 if(l){
  room(q,w-.188,3.262,5.794,0xc79764,0x8e6744,0xd6b18b)
  entry(q,0,-.113,D,3.239,c,l,'548',false,2.46)
  pendants(q,l,.015,-1.214,2.309,3.254,w*.799,5,0x924433)
  for(let s of [-1,1]){
   let x=s*(D+W)/2
   glazing(q,x,W,.637,3.234,2,c,l,-.056,2.518)
   q.box(x,.364,0,W,.514,.151,plaster,M.STONE)
   q.box(x,.627,.042,W,.09,.197,aged,M.PLANK)
   let v=q.sub(x,-.819,0,.156)
   v.pole(0,0,.648,.063,.377,paper,M.STONE,.384,13)
   v.pole(0,0,0,.647,.073,aged,M.METAL)
   for(let k of [-1,1])chair(v.sub(k*.578,0,k*pi/2),l,oak,aged)
   cups(v,l,-.131,.711,.127)
   bottle(v,l,.08,.723,-.044,0x403e2f,.038,.285)
   sign(q,x,1.785,.023,W*.751,.311,'Bistro Maxine',paper,'Script',540,3)
  }
  bottleRack(q,l,-1.439,-4.841,1.655,1.004,4,c)
  counter(q.sub(1.055,-4.127),2.113,1.143,.646,oak,0xd5c09b)
  menu(q,-.826,1.511,.141,.324,.426,'Crêpes',l,c)
 }else pane(q,0,w-.156,.63,3.25,3,c,50,0)
 for(let x of [-w/2+.076,w/2-.076])q.box(x,1.711,0,.154,3.161,.166,c,M.PLANK)
}
function optometry(q,w,l){
 let c=0x574436
 transom(q,w,l)
 shade(q,0,3.31,w-.199,.01,1.261,0x965048,l,'','Sans',0,.451,.291)
 sign(q,-.597,2.596,1.296,w*.566,.229,'LEE OPTOMETRICS',paper,'Fraunces',570,4)
 let W=w-1.671,D=1.347
 let x=-(w-D)*.5+.182,r=reveal(q,x,D,.133,3.299,.712,aged,M.PLANK)
 door(r,0,.041,D-.05,3.289,c,l,'231',false,56,true,.821)
 let f=q.sub(.682,-.083)
 q.box(.682,.353,0,W,.443,.125,ornament,M.STONE)
 q.box(.682,.65,0,W,.119,.194,c,M.PLANK)
 if(l){
  room(f,W,3.278,5.421,0xa99d82,0xbea88d,0xe6d1b7)
  glazing(f,0,W,.631,3.235,1,c,l)
  tracklights(f,0,-1.218,3.081,W-.523,3,l)
  counter(f.sub(-.104,-1.084),W-.277,.974,.618,c,0xd5bf91)
  f.ring(0,1.572,-.839,.692,.702,.127,gild,M.METAL,24,0,TAU)
  for(let k=-3;k<=3;k++){
   let t=f.sub(k*.391,-.966),y=1.164+.061*cos(k)
   t.box(0,y-.094,0,.259,.179,.161,0xe5d7c0,M.STONE)
   for(let s of [-1,1])t.ring(s*.063,y+.063,.052,.046,.046,.012,c,M.METAL,10,0,TAU)
   t.box(0,y+.076,.051,.197,.015,.02,c,M.PLANK)
  }
 }else pane(f,0,W,.626,3.248,1,c,56,0)
}
function qualia(q,w,l){
 let c=0x52483c,W=(w-1.668)/2
 transom(q,w,l)
 let v=reveal(q,0,1.576,.139,3.259,.634,aged,M.PLANK)
 door(v,0,.03,1.561,3.269,c,l,'229',false,56)
 let logo=emblem('qualia',188,65,[['QUALIA',94,21,156,31,'Fraunces',510,4],['C O N T E M P O R A R Y  A R T',94,52,183,13,'Sans',500,3]])
 for(let s of [-1,1]){
  let g=q.sub(s*(W+1.561)/2,-.089)
  g.box(0,.317,0,W,.337,.123,plaster,M.STONE)
  g.box(0,.514,.012,W,.088,.175,c,M.PLANK)
  if(l){
   room(g,W,3.271,5.061,0xe8dfd1,0xa5907c,0xece2d3)
   glazing(g,0,W,.552,3.261,1,c,l)
   let a=g.sub(-.071,-2.32)
   a.box(0,1.681,0,1.886,1.997,.086,c,M.PLANK)
   a.front(0,1.683,.047,1.735,1.874,s===1?0xba8267:0xa1b9b8,M.FABRIC)
   for(let k=-3;k<=3;k++){
    let x=k*.202,y=1.552+.296*sin(k)
    a.disk(x,y,.066+k*.002,.195,.402,k%2?0x895540:0xe7bda3,M.FABRIC,13)
   }
   tracklights(g,0,-1.536,3.041,W-.634,4,l)
   g.front(0,2.678,-.034,W,1.136,0xaec4bd,M.FABRIC)
   if(s===-1)sign(g,0,1.838,.026,W*.672,.571,logo,paper)
  }else pane(g,0,W,.547,3.232,1,c,56,0)
 }
}
function stores(b,l){
 let f=ham(b),R=ram(b)
 let middle=6.038,left=(wH-middle)/2
 qualia(f.sub(3.844,0),7.688,l)
 optometry(f.sub((7.688+left)*.5,0),left-7.688,l)
 hotelEntrance(f.sub(wH/2,0),middle,l,true)
 osteria(f.sub(wH-left/2,0),left,l,false)
 let widthR=14.019,sideEntry=4.416,northR=wR-widthR-sideEntry
 osteria(R.sub(widthR*.5,0),widthR,l,true)
 hotelEntrance(R.sub(widthR+sideEntry*.5,0),sideEntry,l,false)
 barber(R.sub(widthR+sideEntry+3.264,0),6.528,l)
 let rest=northR-6.528-.694
 maxine(R.sub(wR-.694-rest*.5,0),rest,l)
 breakPier(R.sub(wR-.347,0),.694,l)
}
function back(b,l){
 let w=wR,f=new Frame(b,west,north,pi/2)
 f.front(w*.5,roof*.5,0,w,roof,plaster,M.STUCCO)
 new Frame(b,east,north,pi).front(wH*.5,roof*.5,0,wH,roof,plaster,M.STUCCO)
 let q=f.sub(w*.5,.024)
 cornice(q,w,l)
 let lettering=pic('card-side',58,401,(g,W,H)=>{
  for(let [i,k] of [...'HOTEL'].entries())textFit(g,k,W/2,37+i*79,55,66,'Narrow',770,'#873f33')
 })
 let t=new Frame(b,east,north-.03,pi)
 sign(t,.937,10.442,.02,1.24,4.569,lettering,0xc78273)
 sign(t,8.511,11.784,.027,10.553,1.213,'Cardinal',0x713534,'Script',520,4)
 if(!l)return
 for(let j=0;j<9;j++){
  let a=f.sub((j+.5)*w/9,.043)
  for(let k=0;k<2;k++){
   let y=k?9.463:6.302
   pane(a,0,1.267,y,y+2.315,j===8?2:1,sashColor,23,l,0,y+1.166)
  }
  if(j===7)fireEscape(a,l)
  if(j===8){
   balcony(a,l,2.144,5.856)
   plaque(a,0,8.963,1.242,.732,l)
  }
  if(j%3===1)door(a,0,.038,1.158,2.691,sashColor,l)
 }
 let mid=new Frame(b,(east+west)*.5,(south+north)*.5)
 for(let x of [-11.221,8.371])for(let j=0;j<4;j++){
  let z=-11.51+6.36*j
  mid.box(x,roof+.476,z,1.677,.87,1.892,0xa9a199,M.METAL)
  mid.box(x,roof+.941,z,1.78,.076,2.049,0xdad0bf,M.METAL)
  mid.pole(x+.1,z,roof+.977,.077,.522,0x615d55,M.METAL,.526,10)
 }
 mid.box(4.685,roof+.973,5.98,4.971,2.196,4.366,0xcaac91,M.STUCCO)
 mid.box(4.685,roof+2.172,5.98,5.072,.234,4.456,sill,M.STONE)
}
export function cardinal(b,r,l){
 new Frame(b).flat((west+east)/2,roof,(north+south)/2,wH,wR,0xa3907f,M.GRAVEL)
 rooms(ham(b),l,wH,false)
 rooms(ram(b),l,wR,true)
 back(b,l)
 stores(b,l)
 hotelCorner(b,l)
 bladeSign(b,l)
}
export function cardinalWalls(g){
 g.poly([east,north,west,north,west,south,56.477,south,56.477,132.361,57.767,132.361,57.767,130.936,
 61.983,130.936,61.983,south,72.528,south,72.528,130.888,74.076,130.888,74.076,129.554,east,129.554,
 east,118.148,74.951,118.148,74.951,115.548,east,115.548],.086)
 g.rect(new Frame(null),75.873,132.758,.793,.791)
 return true
}

