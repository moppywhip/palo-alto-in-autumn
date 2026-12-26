// Looking up and down Emerson. All frames face the street, in metres relative
// to University. The individual bays follow the parcel boundaries and setback.
import {Frame,edge,segment} from './mesh.js'
import {pi,TAU,cos,sin,hypot,max,min,abs,round,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,smallPrint,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed} from './garden.js'
import {upperWindow} from './shop.js'
import {cafe} from './props.js'
const brass=0xe2bd74,red=0x9b3927,linen=0xffeed4,stone=0xe1d5bd,clay=0xb06942
const covers=[0x905039,0x345566,0x8d4d32,0xc9a263,0x587570,0xe8d6ba,0x5d2e23,0x574043,0x7a914e,0x849790,0x937847,0xb14a2a,0xa58d62,0x706741,0x87301c]
function artBooks(q,x,y,z,w,n,r,l){
 if(l<1)return
 let f=q.sub(x,z)
 f.box(0,y+.133,-.17,w,.31,.228,0x69442e,M.PLANK)
 if(l<2)return
 let t=-w*.5
 while(t<w*.5-.018){
  let cw=r.b(.027,.071),d=r.b(.134,.233),h=r.b(.161,.295),c=r.pick(covers)
  f.box(t+cw*.5,y+h/2,-d/2+r.b(-.035,.008),cw-.003,h,d,c,M.PLANK,29)
  if(r()>.34)f.front(t+cw*.5,y+h*.77,.014,cw*.65,.01,0xecc383)
  t+=cw
 }
}
function bookPoster(i){
 return pic('windowbook'+i,99,146,(g,w,h)=>{
  const cn=['The Bay','POETRY','FOLIO','ATLAS','GARDENS','Redwoods','SIERRA','California','DESIGN','Colors','THE SEA','DRAWINGS','CINEMA','PACIFIC','HOME','BIRDS','RAILWAYS']
  let c=['#a34f37','#394451','#276060','#ac7729','#815942','#57736b','#be8446','#383729'][i%8]
  g.fillStyle=c;g.fillRect(0,0,w,h);g.fillStyle='#e8c184';g.fillRect(4,0,2,h)
  g.strokeStyle='#e1bd72';g.lineWidth=2;g.strokeRect(10,6,84,134)
  textFit(g,cn[i%cn.length],52,27,74,25,i%3?'Fraunces':'Narrow',650,'#f7ddb0',2)
  g.beginPath();g.ellipse(51,77,26,32,0,0,TAU);g.fillStyle='#d9b36d';g.fill();g.save();g.clip()
  let R=rng(i+3)
  g.beginPath();g.arc(57,65,13,0,TAU);g.fillStyle='#ffebb4';g.fill()
  for(let j=0;j<3;j++){
   g.beginPath();g.moveTo(0,115)
   for(let x=0;x<107;x+=8)g.lineTo(x,68+12*j+R.b(-8,9))
   g.lineTo(108,116);g.closePath();g.fillStyle=['#c1663f','#534336','#262d2a'][j];g.fill()
  }g.restore()
  textFit(g,'PALO ALTO',52,125,67,9,'Sans',490,'#ffe2a1',7)
 })
}
function bookshop(b,rec,l){
 shell(b,rec,l,0x3c4842,M.STUCCO,'E')
 const green=0x21453b,forest=0x1c352d,bronze=0xcfa757
 const q=new Frame(b,-9.505,83.32,-pi/2),w=6.97
 q.box(0,5.685,-.043,w,2.655,.105,green,M.STUCCO)
 q.box(0,4.527,-.046,w,.121,.226,forest,M.METAL)
 course(q,0,6.914,.013,w,green,[[0,.159,.153],[-.141,.064,.103,.79],[.126,.085,.189,1.043]])
 q.box(0,5.209,.025,5.672,.427,.128,bronze,M.METAL)
 q.front(0,5.215,.093,5.584,.358,0x1b2921,M.STUCCO)
 q.front(0,6.038,.015,4.294,.071,forest)
 for(let d of [-1,1]){
  let piece=q.sub(d*3.273,.012)
  piece.box(0,3.525,.027,.411,6.981,.134,green,M.STUCCO)
  piece.front(0,3.654,.104,.18,6.394,bronze,M.STUCCO)
  piece.front(0,3.654,.109,.113,6.323,green,M.STUCCO)
  q.front(d*1.869,6.008,.032,.316,.334,bronze,M.METAL)
  q.front(d*1.869,6.008,.046,.21,.231,green)
  let a=piece.sub(0,0,0,7.067)
  // Small seated roof ornaments behind the egg and dart cornice.
  a.box(0,0,0,.394,.152,.337,0x575b47,M.STONE)
  a.ball(0,.204,0,.128,0x3c4532,M.STONE,.14,.15)
  if(l){
   a.ball(0,.368,.061,.119,0x404937,M.STONE,.162,.108)
   a.ball(0,.479,.134,.097,0x606650,M.STONE,.103,.104)
   a.ball(0,.433,.214,.068,0x7f7d60,M.STONE,.045,.044)
   for(let j of [-1,1]){
    a.ball(.066*j,.548,.121,.034,0x4a493a,M.STONE,.053,.036)
    a.pole(.068*j,.133,.045,.244,.039,0x6e7058,M.STONE,.031,6)
   }
  }
 }
 if(l)for(let j=-29;j<30;j++){
  q.ball(j*.103,6.848,.114,.027,brass,M.METAL,.042,.026,5)
  if(l===2)q.front(.051+j*.103,6.852,.117,.014,.068,bronze)
 }
 q.front(0,3.584,.012,6.151,1.702,0x383b33,M.GLASS)
 if(l)for(let j=0;j<44;j++)q.front(0,2.862+j*.033,.016,6.139,.011,0x475049,M.METAL)
 for(let d of [-1,1])q.box(d*1.039,3.608,.029,.052,1.732,.091,forest,M.METAL,29)
 let logo=pic('bells-gold',642,113,(g,w,h)=>{
  textFit(g,'BELL’S  BOOKS',w/2,56,591,79,'Narrow',516,'#ffe0a3',16)
  for(let s of [-1,1])for(let i=0;i<4;i++){
   g.fillStyle='#a8853d';g.fillRect(322+s*269-22,40+i*13,44,4)
  }
 })
 q.front(0,3.662,.08,5.634,.971,0xffdc88,M.SIGN,logo)
 q.box(0,2.711,-.061,6.212,.295,.341,0x171d17,M.METAL)
 sign(q,0,2.728,.114,5.888,.165,'536 EMERSON    •    NEW  &  USED    •    BOUGHT  &  SOLD    •    SINCE 1935',brass,'Fraunces',553,4,false,true)
 q.box(0,2.522,-.031,6.283,.046,.319,bronze,M.METAL)
 let alcove=reveal(q,0,1.509,.158,2.555,1.202,0x595244,M.STONE)
 alcove.front(0,1.35,-.015,1.524,2.444,0x34281e,M.PLANK)
 door(alcove,0,.035,1.25,2.507,0x584233,l,536,false,52,true,.364)
 smallPrint(alcove,.218,.119,.249,.326,1.749,'BELL’S',iron,[0xebd7b7,0x353221],l)
 for(let d of [-1,1]){
  let a=q.sub(d*1.918,0),R=rng(591+d)
  a.box(0,.415,-.268,2.352,.546,.673,0x335043,M.STONE)
  a.box(0,.689,-.346,2.391,.091,.879,0x577161,M.STONE)
  a.front(0,1.617,-.685,2.317,1.836,0xc4ad8d,52,[.142,0,.821,.87])
  a.sub(d*1.161,-.344,d*pi/2).front(0,1.578,0,.722,1.843,0x805532,M.PLANK)
  let end=a.sub(-d*1.167,-.415,-d*pi/2)
  for(let j=0;j<=2;j++)end.box(-.317+j*.394,1.601,0,.044,1.816,.038,bronze,M.METAL,29)
  a.front(0,2.365,-.046,2.313,.33,0x64594a,M.GLASS)
  for(let j=0;j<=2;j++)a.box(-1.141+j*1.141,1.617,.015,.036,1.847,.057,bronze,M.METAL)
  a.box(0,2.196,0,2.317,.041,.06,bronze,M.METAL)
  if(l){
   for(let j=0;j<3;j++){
    a.box(0,.916+j*.425,-.316,2.29,.039,.503,0x604530,M.PLANK,31)
    if(l===2)artBooks(a,0,.937+j*.425,-.434,2.27,28,R,l)
    for(let k=0;k<7;k++){
     let x=-.969+k*.322,y=1.088+j*.425
     let g=a.sub(x,-.192+R()*.052,R.b(-.15,.16))
     let w=R.b(.145,.233),h=w*1.394
     g.box(0,y-.144+h/2,0,w,h,.037,R.pick(covers),M.PLANK,31)
     g.front(0,y-.144+h/2,.021,w,h,0xffffff,M.SIGN,bookPoster(round(R()*16)))
     if(k%3!==1)g.front(0,y-.122,.027,.097,.028,0xfdf0d4)
    }
   }
   if(d<0){
    sign(a,-.395,1.802,-.036,.659,.646,'A',0xffdb54,'Fraunces',700)
    sign(a,.176,1.547,-.045,.614,.627,'B',0xc83526,'Fraunces',700)
   }
   for(let i=0;i<3;i++){
    const n=a.sub(-.646+i*.669,-.327)
    n.pole(0,0,2.276,.255,.013,iron,M.METAL)
    n.pole(0,0,2.191,.122,.106,0xd6af62,M.METAL,.039,8)
    n.ball(0,2.182,0,.063,0xffda8d,M.GLOW)
   }
  }
 }
}
function nail(b,rec,l){
 const w=7.132,grey=0x484644,burgundy=0x572934
 shell(b,rec,l,grey,M.CLAP,'E')
 const q=new Frame(b,-9.253,91.469,-pi/2)
 q.front(0,3.872,-.187,w,7.744,grey,M.CLAP)
 course(q,0,7.36,-.069,w,grey,[[0,.194,.183],[.158,.143,.469],[.292,.121,.546,1.276],[.381,.081,.653],[-.312,.034,.23,1.343]],M.PLANK)
 if(l)for(let j=-8;j<=8;j++)q.box(j*.423,7.353,.228,.082,.279,.284,0x837b6c,M.PLANK)
 for(let d of [-1,1]){
  const f=q.sub(1.721*d,-.041)
  f.box(0,5.439,.185,2.004,2.516,.776,grey,M.CLAP)
  for(let s of [-1,1]){
   let v=f.sub(s*1.214,.189,s<0?1.043:-1.043)
   v.box(0,5.497,0,.957,2.626,.079,grey,M.PLANK)
   pane(v,0,.649,4.829,6.349,1,0xd4c2ab,M.WINDOW,l,.07,5.934,.044)
   v.box(0,6.882,.014,1.13,.141,.36,0x272627,M.ROOF)
   v.box(0,4.293,.051,.96,.14,.165,0x3d3433,M.PLANK)
  }
  pane(f,0,1.642,4.8,6.348,1,0x91867a,M.WINDOW,l,.58,5.921,.068)
  if(l)for(let k=-5;k<=5;k++)f.front(.137*k,6.131,.63,.013,.372,0xc8b390)
  f.box(0,4.764,.624,1.964,.111,.176,tint(grey,1.4),M.PLANK)
  for(let y of [4.239,6.734,6.937])f.box(0,y,.535,2.126,.126,.423,0x332f2a,M.PLANK)
 }
 q.box(0,3.977,.033,w,.454,.388,grey,M.CLAP)
 const r=reveal(q,-.712,1.174,.166,2.927,.436,grey,M.PLANK)
 door(r,-.016,0,1.142,2.785,burgundy,l,540,false,56,true,.437)
 for(let [x,d] of [[-2.386,2.051],[1.59,3.365]]){
  pane(q,x,d,.514,2.646,2,burgundy,56,l,-.026,0,.081,0xe4dddd)
  q.box(x,.343,-.061,d,.411,.189,0x56584c,M.PLANK)
  q.box(x,2.93,-.014,d,.483,.156,0xb29d91,M.GLASS)
  if(l)for(let j=0;j<13;j++)q.front(x,2.722+j*.033,.082,d,.011,0x4d4f45)
 }
 q.box(0,3.564,.011,w,.759,.183,0xe3ddce,M.PLANK)
 sign(q,0,3.55,.11,5.703,.471,'KITCHEN  NAIL  BAR',0x503729,'Sans',491,8,false,true)
 for(let x of [-3.452,-1.33,-.089,3.384])q.box(x,1.661,0,.182,3.154,.186,burgundy,M.PLANK)
}
function tea(b,rec,l){
 shell(b,rec,l,stone,M.STUCCO,'E')
 const w=7.467,dark=0x302822,f=new Frame(b,-9.211,99.136,-pi/2)
 f.front(0,4.943,-.129,w,5.602,0xebdfc9,M.STUCCO)
 let t=reveal(f,0,7.009,.162,3.141,.477,dark,M.PLANK)
 for(let s of [-1,1]){
  f.box(s*3.528,3.907,.005,.436,7.683,.333,stone,M.STUCCO)
  course(f,s*3.538,6.476,.02,.437,stone,[[0,.128,.315],[.141,.128,.385,.866],[.344,.215,.42],[.609,.346,.531],[.88,.188,.692,1.12],[1.181,.486,.588,1.075]])
  f.box(s*2.279,.43,-.034,2.158,.681,.238,0x3f3832,M.PLANK)
  pane(f,s*2.227,2.125,.766,2.698,3,dark,57,l,.005,0,.068)
  if(l)smallPrint(f,s*2.362,.125,.636,.872,1.599,s>0?'Hot Pot':'Tea',dark,[0xebd2ae,0x944519],l)
 }
 door(t,0,0,1.913,2.714,0x875532,l,544,true,57,true,.324)
 f.box(0,2.791,.055,6.76,.184,.493,0xa19078,M.STUCCO)
 for(let j=-10;j<=10;j++)f.disk(.319*j,2.801,.309,.16,.109,paper,M.STUCCO,10)
 f.front(0,2.895,.312,6.719,.161,paper,M.STUCCO)
 for(let j=-1;j<=1;j++){
  let x=j*2.239
  f.box(x,3.565,-.064,2.038,.776,.121,0xceb798,M.STUCCO)
  f.box(x,5.233,-.044,1.996,1.927,.138,dark,M.PLANK)
  let v=f.sub(x,.054)
  pane(v,0,1.875,4.373,6.07,3,dark,23,l,.006,0,.062,0x8e9793)
  if(l)for(let k=-1;k<=1;k++){
   for(let s of [-1,1]){
    let a=k*.625
    v.box(a+s*.188,5.211,.051,.023,1.705,.03,dark,M.METAL,29)
    for(let y of [.453,.594]){
     v.front(a,5.226+y*s,.092,.557,.028,dark)
     if(l===2)v.front(a,5.226+y*s,.094,.029,.24,dark)
    }
   }
  }
 }
 f.front(0,6.653,0,6.664,.424,dark,M.PLANK)
 if(l)for(let j=-6;j<=6;j++){
  f.box(j*.472,6.966,.302,.184,.161,.817,dark,M.PLANK)
  if(j%5===0)f.box(j*.472,6.882,.259,.197,.184,.921,dark,M.PLANK)
 }
 // Curved blue-green pan tiles and projecting brackets of the Mandarin Cafe.
 tiles(f,0,7.122,.003,6.879,.891,.478,0x385c59,l)
 for(let d of [-1,1])for(let k=0;k<4;k++)f.box(d*1.107,6.328+k*.133,.155+k*.046,.101+k*.03,.147,.369+k*.151,dark,M.PLANK)
 sign(f,0,3.563,.089,4.56,.419,'HE&C  TEA + POT',0x332c24,'Sans',611,6,false,true)
 for(let k of [-1,1]){
  let x=k*2.846
  f.pole(x,.352,2.523,.653,.011,iron,M.METAL)
  f.ball(x,2.545,.351,.155,0xd33426,M.FABRIC,.226,.154,11)
  f.pole(x,.353,2.245,.079,.047,brass,M.METAL)
 }
}
function schmidtSign(){
 return pic('Schmidt-building',646,132,(c,w,h)=>{
  c.beginPath()
  for(let i=0;i<=w;i+=2)c.lineTo(i,11+49*((i-w/2)/(w/2))**2)
  c.lineTo(w,h);c.lineTo(0,h);c.closePath();c.fillStyle='#fef8e6';c.fill();c.strokeStyle='#504b45';c.lineWidth=6;c.stroke()
  textFit(c,'1922',w/2,38,114,29,'Fraunces',663,'#393531',6)
  textFit(c,'Schmidt   Building',w/2,89,507,52,'Fraunces',648,'#393531',6)
  c.fillStyle='#846c4d'
  for(let x of [51,w-51]){c.beginPath();c.arc(x,92,7,0,TAU);c.fill()}
  c.fillStyle='rgba(101,93,80,0.27)'
  for(let x=2;x<w;x+=5)c.fillRect(x,6+49*((x-w/2)/(w/2))**2,1.1,h-64)
  for(let y=1;y<h;y+=5)c.fillRect(0,y,w,.6)
 })
}
function thai(b,rec,l){
 let salmon=0xdd9979,pale=0xf9dfc6,green=0x154938
 shell(b,rec,l,salmon,M.STUCCO,'W')
 const f=new Frame(b,9.179,95.206,pi/2),w=15.327
 // Scrolled parapet above the 1922 mosaic plaque. The middles of the
 // scrolls are tangential to the long central arch.
 const curve=x=>{
  x=abs(x)
  if(x<4.076)return 6.854-.041*x*x
  if(x<5.452)return 5.426+.542*Math.sqrt(max(0,1-((x-4.076)/1.376)**2))
  if(x<6.721)return 5.418+.386*Math.sqrt(max(0,1-((x-6.086)/.635)**2))
  return 5.72-.109*sin(((x-6.722)/.941)*pi)
 }
 for(let j=0;j<68;j++){
  let x=(j/68-.5)*w,X=x+w/68,y=curve(x),Y=curve(X)
  b.quad(f.p(x,4.068,0),f.p(X,4.068,0),f.p(X,Y,0),f.p(x,y,0),salmon,M.STUCCO)
  b.quad(f.p(X,4.07,-.19),f.p(x,4.07,-.19),f.p(x,y,-.19),f.p(X,Y,-.19),salmon,M.STUCCO)
  f.beam([x,y,-.082],[X,Y,-.082],.086,.353,pale,M.STONE)
 }
 f.front(0,5.442,.038,7.104,1.471,0xffffff,M.SIGN,schmidtSign())
 course(f,0,4.202,.019,w,pale,[[.156,.093,.257],[0,.262,.168],[-.137,.092,.224,.837],[-.232,.102,.148,.977]])
 for(let [x,W]of [[-5.691,3.848],[-1.31,4.84],[4.402,6.192]]){
  const v=f.sub(x,0),str=x<-3
  let col=str?0x774039:green
  for(let s of [-1,1]){
   v.box((W-.26)*s*.5,2.009,-.016,.271,4.022,.345,0xf0e0d0,M.STUCCO)
   v.box((W-.256)*s*.5,.652,.047,.315,1.191,.334,0x3e5a49,M.SLATE)
  }
  let k=reveal(v,0,W-.301,.153,3.948,.79,0x423727,M.PLANK)
  if(str||x>0){
   door(k,.013,0,1.266,3.212,0x302924,l,str?541:543,false,57,true,.344)
   for(let s of [-1,1])pane(v,s*(W+.898)/4,(W-1.976)*.5,.343,3.347,2,iron,str?56:57,l,-.169,2.661)
  }else pane(v,0,W-.412,.618,3.456,3,iron,57,l,-.14)
  shade(v,0,3.873,.99*W,.053,1.293,col,l,'','Sans',0,.693,.28)
  v.front(0,2.833,1.347,.99*W,.043,0xed8876)
  if(!str){
   const sr=v.sub(x<0?1.542:-2.015,1.391)
   for(let k=0;k<3;k++)sr.ring(0,3.047,.003*k,.361-k*.072,.385-k*.072,.035,linen,0,l?20:9,0,pi*(1.914-.071*k))
   sign(v,x<0?-.435:.403,3.034,1.389,W*.687,.551,x<0?'THAIPHOON':'Thaiphoon',x<0?0x8fdcc2:paper,x<0?'Sans':'Script',x<0?744:400,1,true,true)
   if(x>0)sign(v,1.163,2.798,1.388,2.453,.17,'Thai Cuisine',linen,'Script',400)
  }
  if(l>1)for(let j=0;j<W*4;j++)v.ball((j/(W*4)-.49)*W,2.684,1.323,.022,0xffebb3,M.GLOW,.034,.022,5)
 }
 for(let x of [-5.421,-2.806,-.42,2.174,4.749])barnLamp(f,x,4.539,.112,l)
 for(let x of [-3.531,1.17,7.226])pots(f,x,.433,rng(18+x),l,.908,0xf8ddcc)
}
export const emerson={59681:fraser,59682:macs,59683:wasson,59680:bookshop,59679:nail,59678:tea,59403:thai}
// The Fraser Building, including the narrow brick spandrels, blue diamond
// insets and recessed corner entrance beneath the second storey.
function fraser(b,rec,l){
 const wall=0xccb58d,trim=0xf0e2c6,dark=0x403c35,blue=0x425771
 shell(b,rec,l,wall,M.STUCCO,'SE')
 let f=new Frame(b,-16.635,11.809,pi),e=segment(b,-9.08,65.26,-9.35,11.77)
 const dia=(q,x,y,k=.213)=>{
  q.b.quad(q.p(x-k,y,.144),q.p(x,y-k,.144),q.p(x+k,y,.144),q.p(x,y+k,.144),trim,M.STONE)
  q.b.quad(q.p(x-k*.649,y,.152),q.p(x,y-k*.649,.152),q.p(x+k*.649,y,.152),q.p(x,y+k*.649,.152),blue,M.STUCCO)
 }
 const ornament=(q,w,n)=>{
  q.front(0,7.623,-.219,w,5.502,wall,M.BRICK)
  q.box(0,5.147,-.341,w,.883,.756,0xceba97,M.STUCCO)
  const pitch=(w-.583)/n
  for(let i=0;i<n;i++){
   let x=(i-(n-1)*.5)*pitch,p=q.sub(x,0)
   p.box(0,7.487,-.129,.386,3.421,.369,0xeddaba,M.BRICK)
   for(let s of [-1,1]){
    p.box(s*pitch*.5,7.469,-.033,.528,3.43,.247,0xe0c6a4,M.BRICK)
    let glass=p.sub(s*pitch*.25,-.15)
    pane(glass,0,pitch*.5-.503,5.903,8.674,1,dark,23,l,.004,7.564,.056,0x657b8f)
    if(l>1)glass.front(0,8.144,.079,pitch*.5-.534,.014,0xc4b595)
    if(l)p.box(s*pitch*.232,5.821,.007,pitch*.46,.112,.261,trim,M.STONE,31)
   }
   p.box(0,9.186,-.047,pitch,.964,.238,0xe2cfa9,M.BRICK)
   p.box(0,9.383,.075,pitch-.374,.263,.027,0xb69c7b,M.BRICK)
   p.box(0,9.383,.096,pitch-.598,.177,.028,0xd9c697,M.BRICK)
   p.box(0,9.969,-.025,pitch,1.097,.211,0xe9d5b2,M.BRICK)
   for(let j of [-1,1]){
    dia(p,j*(pitch*.5-.397),8.859,.165)
    dia(p,j*(pitch*.5-.163),9.351,.164)
    dia(p,j*pitch*.293,9.954,.143)
   }
   dia(p,0,8.838,.16)
   dia(p,0,9.973,.142)
   if(l){
    for(let k=-4;k<=4;k++)p.box(.106*pitch*k,10.204,.168,.156,.151,.386,trim,M.STUCCO,61)
    for(let k=-3;k<=3;k++)p.box(.132*pitch*k,5.394,.121,.399,.132,.121,trim,M.STONE,61)
   }
  }
  course(q,0,10.401,0,w+.19,trim,[[-.589,.091,.139,.78],[-.25,.137,.227],[0,.246,.519],[.196,.121,.577]])
  course(q,0,5.627,0,w+.076,trim,[[-.36,.112,.192,.771],[-.184,.094,.207],[.012,.227,.234],[.156,.082,.287]],M.STONE)
  for(let s of [-1,1])q.box(s*(w/2-.244),7.628,.018,.498,5.238,.211,0xe2caa8,M.BRICK)
 }
 ornament(f,14.59,3);ornament(e,e.len,12)
 // Chamfered entries behind three broad square stone piers. Along Emerson
 // the storefront gives way to the office lobby and concrete service bays.
 let porch=f.sub(-3.323,.013)
 porch.flat(0,.152,-1.433,7.876,3.159,0xa8a192,M.SLATE)
 porch.box(0,4.841,-1.432,8.304,.273,3.477,0xd0bb98,M.STUCCO)
 pane(f,-3.287,7.997,.274,4.722,5,iron,56,l,-2.932,3.202,.043)
 door(f,-3.025,-2.841,2.363,3.197,dark,l,180,true,16)
 let front=f.sub(3.967,0)
 front.box(0,2.392,-.184,6.638,4.765,.379,wall,M.STUCCO)
 front.box(0,.738,.021,6.771,1.219,.033,0xb09f84,M.STONE)
 sign(front,-.047,3.756,.027,5.87,1.057,'west elm',0x1d2223,'Sans',520,1,false,true)
 for(let x of [-1.791,-.542,.644,1.806])barnLamp(front,x,4.407,.038,l,0xa89b7e)
 for(let i=0;i<12;i++){
  let a=e.sub(e.len/2-2.229-4.458*i,0)
  if(i===0){
   pane(a,-1.019,2.359,.217,4.732,2,dark,56,l,-2.478,3.033)
  }else if(i===6||i===10){
   let s=reveal(a,0,3.853,.169,4.706,1.115,wall,M.STUCCO)
   s.front(0,2.522,-.021,3.877,4.631,0x493c2d,M.PLANK)
   door(s,.415,0,2.12,3.416,dark,l,i===6?'500':'510',true,23,true)
   pane(s,-1.289,1.12,.369,3.388,1,dark,M.WINDOW,l,.015,2.339,.054)
   pane(s,0,3.801,3.473,4.699,3,dark,M.WINDOW,l)
   canopy(a,0,3.809,3.888,0,.697,0x494337,l,.123)
  }else if(i===3||i===9||i===11){
   a.box(0,2.403,-.13,4.463,4.804,.296,wall,M.STUCCO)
   a.box(0,.61,.018,4.462,.936,.104,0xa8967d,M.STONE)
   if(i===3)sign(a,0,3.091,.074,3.366,.725,'west elm',iron,'Sans',506,1,false,true)
   if(i===9)for(let k=-9;k<=9;k++)a.front(0,1.786+.042*k,.066,2.588,.031,0x625749,M.METAL)
  }else {
   let s=reveal(a,0,3.786,.293,4.717,.542,wall,M.STONE)
   pane(s,0,3.781,.37,4.663,i<6?2:3,dark,i<6?56:23,l,.006,3.102,.05,i<6?0xd0c5b0:0xabacaa)
   a.box(0,.237,-.177,4.063,.232,.459,0x8e7d66,M.STONE)
   if(l&&i<6){
    // A linen shade, side table and floor vase in the shop windows.
    let X=i%2?.884:-.906
    s.pole(X,.216,.421,1.993,.016,0xb98149,M.METAL)
    s.pole(X,.216,1.872,.546,.357,0xffeacc,M.FABRIC,.274,13)
    s.pole(-X,.201,.372,.65,.176,0x814a2c,M.PLANK,.249,10)
    s.pole(-X,.201,1.006,.048,.377,0xd6af6b,M.PLANK,.377,12)
    s.ball(-X,1.268,.202,.179,0x899a99,M.CHROME,.262,.173,10)
   }
  }
  a.box(-1.996,2.47,-.153,.611,4.929,.571,wall,M.STUCCO)
  a.box(-1.996,.419,-.138,.682,.616,.643,0xab9a7c,M.STONE)
  a.box(-1.996,4.584,-.15,.736,.195,.673,trim,M.STONE)
  if(l&&i%2)barnLamp(a,1.851,4.341,.088,l,0x574c3f)
 }
 for(let x of [-6.859,-3.226,.547]){
  let v=f.sub(x,-.331)
  v.box(0,2.462,0,.919,4.81,.908,wall,M.STUCCO)
  for(let [y,h,d] of [[.485,.74,1.04],[.936,.111,1.102],[4.139,.108,1.071],[4.299,.176,1.173],[4.559,.444,1.264]])v.box(0,y,0,d,h,d,wall,M.STONE)
 }
}
function macs(b,rec,l){
 let sand=0xd5bf97,blue=0x579794,tomato=0x8e3026
 shell(b,rec,l,sand,M.STUCCO,'E')
 let q=new Frame(b,-9.33,75.019,-pi/2)
 q.front(0,4.754,0,4.356,3.19,sand,M.STUCCO)
 q.box(0,6.361,-.042,4.389,.116,.205,0xa87953,M.STONE)
 q.box(0,4.24,.072,4.517,1.547,.219,blue,M.METAL)
 q.box(0,3.49,.145,4.517,.081,.343,0x274439,M.METAL)
 q.box(0,4.977,.145,4.517,.069,.343,0xdddfc8,M.METAL)
 let lab=pic('macs-letter',382,128,(g,w,h)=>{
  textFit(g,'mac’s',184,68,w*.94,88,'Sans',848,'#f9e6bf',2)
  textFit(g,'mac’s',179,63,w*.94,88,'Sans',810,'#692420',2)
 })
 q.front(.355,4.234,.196,3.405,1.279,paper,M.SIGN,lab)
 q.disk(-1.781,4.347,.211,.528,.623,brass,M.METAL,25)
 q.disk(-1.781,4.347,.224,.44,.521,0x803324,M.METAL,25)
 sign(q,-1.785,4.349,.242,.689,.57,'M',paper,'Fraunces',700)
 shade(q,0,3.336,4.415,.017,1.081,tomato,l,'MAC’S       534      MAC’S','Sans',0,.527,.332)
 let a=reveal(q,0,4.089,.153,3.513,.642,0x413527,M.PLANK)
 pane(q,.688,2.526,.519,3.405,2,0x482e26,52,l,-.066,2.638,.056,0xd1b894)
 q.box(.699,.291,-.036,2.69,.397,.152,0x272a22,M.PLANK)
 door(a,-1.26,.038,1.291,2.976,iron,l,534,false,52)
 if(l){
  for(let s of [-1,1])q.box(2.093*s,1.899,-.021,.179,3.82,.203,0xe1ca9a,M.STUCCO)
  for(let j=0;j<3;j++)for(let i=0;i<8;i++){
   let x=-.404+i*.307,y=.781+j*.401
   q.box(x,y,.021,.254,.33,.114,0x997153,M.PLANK)
   q.front(x,y,.082,.223,.319,0xffeed4,M.SIGN,bookPoster(i+3*j))
  }
  q.box(.629,2.061,.065,1.564,.408,.041,0x241f19,M.METAL)
  sign(q,.629,2.069,.091,1.43,.347,'NEWS • GIFTS',0xe97c4e,'Narrow',585,8,true)
 }
 // The service passage occupies the narrow gap to the bookshop.
 const g=q.sub(-3.49,-.465)
 g.box(0,1.144,0,2.638,.105,.091,iron,M.METAL)
 g.box(0,2.378,0,2.638,.105,.091,iron,M.METAL)
 for(let i=-11;i<=11;i++)g.box(i*.113,1.249,0,.025,2.289,.038,iron,M.METAL,29)
 g.box(0,1.539,.023,.531,.246,.021,0xebe7dc)
 sign(g,0,1.551,.036,.49,.132,'PRIVATE',0x85402c,'Narrow',700,6)
}
function wasson(b,rec,l){
 const pale=0xe3d7b5,grey=0x333d3b,w=6.997
 shell(b,rec,l,pale,M.STUCCO,'E')
 const q=new Frame(b,-9.36,69.076,-pi/2)
 q.front(0,6.787,-.247,w,5.768,pale,M.STUCCO)
 course(q,0,9.508,-.047,w,pale,[[0,.308,.256],[.191,.163,.442,.726],[-.266,.116,.281,.815]])
 for(let d of [-1,1]){
  q.box(d*3.277,4.927,-.057,.406,9.454,.252,pale,M.STUCCO)
  const a=q.sub(2.34*d,0)
  a.disk(0,8.787,-.049,.197,.201,0x443b29)
  if(l)for(let i=0;i<9;i++)a.front(.127*cos(i*.698),8.79+.127*sin(i*.698),-.02,.045,.05,brass)
 }
 q.box(0,8.783,-.056,2.776,.444,.121,cream,M.STONE)
 sign(q,0,8.793,.021,2.482,.24,'WASSON BLDG.',0x604531,'Fraunces',650,4,true)
 pane(q,0,5.951,6.114,7.977,5,grey,23,l,-.087,7.365,.086,0x87928d)
 q.box(0,6.066,.012,6.09,.177,.344,grey,M.STONE)
 q.box(0,5.322,-.152,w,.993,.246,pale,M.STUCCO)
 pane(q,0,5.967,3.965,4.786,5,grey,16,l,-.146,0,.074,0x53554e)
 for(let x of [-3.048,1.442,3.117])q.box(x,2.12,0,.231,4.03,.168,grey,M.PLANK)
 let sub=reveal(q,0,6.202,.161,3.973,.551,grey,M.PLANK)
 door(sub,2.299,.036,1.381,3.378,grey,l,532,false,23)
 door(sub,.759,.036,1.282,3.378,0x724b36,l,530,false,56,true)
 pane(q,-1.433,2.975,.513,3.171,2,grey,56,l,.011,2.618)
 q.box(-1.443,.364,.038,3.119,.405,.175,0xb49a78,M.STONE)
 q.box(-.842,3.514,.066,4.636,.712,.203,grey,M.METAL)
 sign(q,-.84,3.519,.176,2.456,.486,'BARE',linen,'Sans',423,22)
 if(l)blade(q,-2.623,3.582,.132,.993,.717,.759,0x232828,'bare',linen,l,'Fraunces')
}
