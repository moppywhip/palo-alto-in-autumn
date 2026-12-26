// Individual elevations of the first block east of Emerson. The 2018
// historic evaluation of 233/235 also documents the film archive at 227.
import {Frame,segment} from './mesh.js'
import {pi,TAU,cos,sin,max,min,abs,round,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,smallPrint,canopy,silver,iron,paper,bronze} from './millwork.js'
import {poster} from './theatre.js'
import {bush,pots,bed} from './garden.js'
import {upperWindow} from './shop.js'
const plaster=0xefe7dc,jamb=0x3c3936,oak=0x9e653d,copper=0xbe7545,brick=0xa45740,moss=0x878135
const shades=[0x97ad88,0xce6e51,0x765667,0xbb4b4d,0x477574,0xdba552,0x986977,0x487795]
function archive(b,rec,l){
 shell(b,rec,l,plaster,M.STUCCO,'N')
 const w=7.62,q=new Frame(b,58.69,-11.49)
 const grey=0x383634,glaze=0x3e4243
 q.box(0,5.337,0,w,1.738,.19,plaster,M.STUCCO)
 for(let s of [-1,1]){
  q.box(s*3.483,3.114,.016,.643,6.113,.243,plaster,M.STUCCO)
  q.box(s*3.477,6.17,.034,.667,.177,.305,paper,M.STONE)
  q.box(s*3.482,.323,.089,.696,.421,.233,0xb1aaa0,M.STONE)
  q.box(s*2.799,5.392,.165,.195,.104,.195,0x494641,M.METAL)
  q.box(s*2.799,5.405,.271,.178,.096,.047,0xf4e4c4,M.GLOW)
 }
 course(q,0,4.637,.013,w,paper,[[-.12,.211,.175],[.023,.091,.301,.89],[.154,.197,.382],[.286,.081,.457,.88],[.347,.077,.566],[1.432,.1,.185]])
 if(l)for(let j=-27;j<=27;j++)q.box(j*.133,4.542,.207,.061,.115,.161,0xfff8ea,M.STUCCO,61)
 for(let j=-6;j<=6;j++)q.box(j*.512,4.786,.397,.207,.061,.105,plaster,M.STUCCO)
 // Deeply recessed oak display doors flanked by film posters under the transom.
 let back=reveal(q,0,2.783,.158,3.215,1.106,grey,M.PLANK)
 back.front(0,1.67,0,2.79,3.121,0x252424,M.PLANK)
 door(back,0,.032,1.826,2.659,oak,l,'',true,23,true,.596)
 if(l)for(let s of [-1,1]){
  for(let y of [1.403,1.928])back.box(.442*s,y,.148,.826,.041,.059,oak,M.PLANK)
  back.box(.442*s,1.543,.134,.042,1.624,.06,oak,M.PLANK)
 }
 q.box(0,3.191,-.366,6.399,.218,1.714,grey,M.PLANK)
 for(let [x,width]of [[-2.289,1.698],[0,2.817],[2.289,1.698]])pane(q,x,width,3.368,4.319,1,grey,16,l,.021,0,.082,0x444541)
 for(let s of [-1,1]){
  let a=q.sub(s*2.278,-.007)
  a.box(0,.437,-.082,1.747,.657,.396,0x5e5a51,M.STONE)
  a.front(0,1.904,.018,1.782,2.347,0x1f1f1d,M.GLASS)
  a.front(0,1.939,.036,1.432,2.14,0xeadaae,M.POSTER,poster(s>0?1:0))
  for(let h of [-1,1]){
   a.box(h*.884,1.781,.071,.107,3.368,.207,grey,M.METAL)
   a.box(h*.737,1.938,.071,.035,2.18,.065,0x967a4a,M.METAL)
   a.box(0,1.94+h*1.084,.062,1.472,.035,.065,0xaf9357,M.METAL)
  }
  if(l===2){
   for(let j=0;j<5;j++)a.front(0,.222+j*.111,.119,1.617,.013,0x272728)
   a.box(0,2.999,.148,1.25,.021,.038,0xffdeaa,M.GLOW)
  }
 }
}
function mills(b,rec,l){
 shell(b,rec,l,brick,M.BRICK,'NE')
 let q=new Frame(b,70.12,-11.46)
 // Rough brickwork with a double stepped cornice, recessed wood beam
 // supported on individual corbels and segmental brick arches.
 q.front(0,4.677,0,15.24,2.906,brick,M.BRICK)
 for(let [x,w]of [[-7.367,.506],[0,1.132],[7.312,.616]])q.box(x,1.692,-.091,w,3.371,.212,brick,M.BRICK)
 course(q,0,5.029,0,15.25,brick,[[.031,.222,.099,.793],[.667,.823,.205],[1.087,.116,.233,.848],[1.145,.069,.263,1.19]],M.BRICK)
 q.box(0,5.575,.204,14.742,.284,.18,0x675040,M.PLANK)
 for(let j=-3;j<=3;j++)q.box(j*2.174,5.576,.251,.138,.394,.292,0x452f23,M.PLANK)
 for(let s of [-1,1]){
  let v=q.sub(s*3.843,0)
  archBand(v,0,3.226,.044,6.611,.74,.371,0xd39a78,M.BRICK,l,59,brick)
  v.box(0,3.16,.123,6.599,.499,.353,0xefe9db,M.PLANK)
  for(let y of [2.884,3.419])v.box(0,y,.185,6.664,.064,.348,paper,M.PLANK)
  v.box(0,2.797,.145,6.313,.128,.265,tint(paper,.864),M.PLANK)
  if(s<0){
   sign(v,0,3.665,.076,3.929,.447,'THE TAP ROOM',paper,'Fraunces',740,9,false,true)
   sign(v,0,3.147,.307,3.694,.238,'PALO ALTO BREWING CO.',0x332820,'Narrow',620,9,false,true)
   let a=reveal(v,0,1.543,.161,2.743,.838,brick,M.BRICK)
   a.front(0,1.444,0,1.562,2.617,0x766352,M.PLANK)
   door(a,0,.012,1.142,2.7,0xe8dfc9,l,233,false,53,true,.789)
   for(let d of [-1,1]){
    let v1=v.sub(d*1.952,0)
    v1.box(0,.626,-.145,2.359,1.251,.299,brick,M.BRICK)
    v1.box(0,1.227,.022,2.442,.107,.234,paper,M.STONE)
    pane(v1,0,2.362,1.283,2.751,6,plaster,53,l,-.083,1.969,.081)
    if(l){
     for(let i=-2;i<=2;i++)for(let j=0;j<2;j++){
      let c=shades[(j*3+i+(d>0?3:6))%8]
      v1.front((-i+.5)*.393*d,1.618+j*.732,-.069,.304,.603,tint(c,.828),M.GLASS)
      v1.front((-i+.5)*.393*d,1.618+j*.732,-.057,.229,.481,c,M.GLASS)
     }
     for(let j=-3;j<4;j++)v1.box(j*.394,2.012,.005,.047,1.456,.09,plaster,M.PLANK,29)
     smallPrint(v1,-d*.761,.113,.422,.591,1.835,'On Tap',jamb,[0x2a342f,0xf3dec2],l)
    }
   }
  }else{
   sign(v,0,3.169,.307,3.11,.346,'MILLS FLORIST',iron,'Sans',680,1,false,true)
   let a=reveal(v,0,5.955,.15,2.793,.269,paper,M.PLANK,.026)
   const yellow=0x938632
   a.box(0,1.447,-.041,5.987,2.642,.093,yellow,M.PLANK)
   for(let j=-2;j<=2;j++){
    let x=j*1.174
    a.box(x,1.427,.049,.085,2.526,.066,moss,M.PLANK)
    if(abs(j)>1)continue
    for(let y of [1.274,1.786]){
     pane(a,x,1.07,y-.146,y+.146,3,moss,16,l,.038,y,.03,0x5e5940)
     a.front(x,y,.12,1.148,.027,yellow,M.PLANK)
    }
   }
   for(let i=0;i<=5;i++)a.box(0,.185+i*.501,.042,5.887,.052,.124,0x807326,M.PLANK,29)
   tiles(v,0,2.556,.004,6.016,.428,.241,0xae4f32,l)
   if(l)for(let s of [-1,1]){
    v.pole(s*2.819,.163,.143,.77,.049,iron,M.METAL,.049,7)
    v.pole(s*2.819,.163,.821,.085,.051,0xe3b544)
   }
  }
 }
 let a=new Frame(b,77.74,-26.66,-pi/2)
 a.front(0,3.066,0,30.406,6.132,0x975d40,M.BRICK,null,[.74,.79,1,1])
 a.box(0,6.08,0,30.423,.16,.271,0x986b53,M.BRICK)
 let v=a.sub(-12.895,.013)
 v.front(0,2.872,.012,4.623,5.732,brick,M.BRICK)
 v.front(0,1.583,.038,1.824,2.928,plaster,M.STONE)
 v.front(0,1.489,.062,1.553,2.673,0x664532,M.PLANK)
 v.front(0,2.077,.078,1.24,1.014,0x2c3639,M.GLASS)
 archBand(v,0,3.159,.091,2.578,.412,.351,0xb98461,M.BRICK,l,24,brick)
 tiles(v,0,2.913,.065,2.015,.499,.219,0x9d4e32,l)
 v.box(0,3.37,.146,1.807,.244,.141,0x795336,M.PLANK)
 sign(v,0,3.383,.221,1.53,.186,'MILLS FLORIST',paper,'Fraunces',560,3)
 for(let i=0;i<3;i++){
  const x=-7.026+i*4.36
  archBand(a,x,3.953,.046,1.846,.266,.244,0xad7758,M.BRICK,l,19,0x934a30)
  a.arch(x,2.42,.023,1.835,1.807,cream,M.STONE)
  a.box(x,3.19,.046,1.505,1.297,.08,0x25201c,M.PLANK)
  if(l){
   for(let j=-4;j<=4;j++)a.box(x+.163*j,3.225,.116,.024,1.334,.031,iron,M.METAL)
   for(let y of [2.614,3.658])a.box(x,y,.14,1.544,.042,.041,iron,M.METAL)
   a.pole(x,.252,3.388,.748,.014,iron)
   a.pole(x,.252,3.073,.344,.093,0xf2d694,M.GLOW,.127,5)
   a.pole(x,.252,3.413,.154,.163,iron,M.METAL,.021,5)
  }
  a.box(x,2.427,.056,1.866,.136,.287,plaster,M.STONE)
 }
 const r=a.sub(10.965,0)
 r.box(0,2.472,.021,8.087,4.746,.049,paper,M.STUCCO)
 pane(r,0,7.875,3.196,4.761,5,paper,16,l,.073,0,.138,0x5e5955)
 for(let d of [-1,1]){
  pane(r,2.453*d,1.926,.586,2.958,2,plaster,23,l,.075,0,.106)
  r.box(2.453*d,1.743,.152,1.755,2.188,.058,0x784031,M.PLANK)
 }
 r.front(0,1.512,.047,1.994,2.731,0x302b25,M.PLANK)
 door(r,0,.061,1.309,2.817,paper,l,'',false,23,true,.648)
}
export const theatreRow={1001:araki,1002:storefront219,1004:archive,1005:mills}
// The long frameless window at 219 and the much narrower restaurant at
// 209 share a single 75-foot parcel. 219 is between tenancies in this scene.
function storefront219(b,rec,l){
 const concrete=0xdfd6c7,slate=0x58514b
 shell(b,rec,l,concrete,M.STUCCO,'N')
 let q=new Frame(b,39.01,-11.47),w=16.54
 const rw=14.785
 for(let s of [-1,1]){
  let x=s*7.833
  q.box(x,2.993,-.082,.874,6.169,.311,concrete,M.STUCCO)
  q.box(x,.427,.014,.899,.574,.232,slate,M.STONE)
 }
 q.box(0,5.052,-.084,w,2.187,.321,concrete,M.STUCCO)
 q.box(0,6.151,.005,w+.014,.104,.211,tint(concrete,.807),M.METAL)
 let a=reveal(q,0,rw,.155,3.977,.455,0xc6baa9,M.STONE,.034)
 q.box(0,3.884,-.021,14.913,.181,.058,0x383736,M.METAL)
 q.front(0,4.996,.079,7.92,1.889,0xe5ddcf,M.STUCCO)
 q.box(0,4.033,.099,14.982,.108,.168,0xbaafa0,M.METAL)
 sign(q,0,4.352,.132,1.045,.266,'219',0x443d35,'Sans',452,12,false,true)
 // The showroom is real depth. Panels on the flanks have partly frosted
 // lower panes. Clear bays in the middle give a view past the counters.
 let dark=0x423d37,stone=0xb2a38e
 let u=q.sub(0,-.49)
 u.box(0,1.907,-6.34,15.244,4,.27,dark,M.PLANK)
 u.box(0,3.799,-3.129,14.923,.095,6.402,0x494743,M.METAL)
 u.flat(0,.17,-2.929,rw,6.613,0x998e7e,M.SLATE)
 for(let s of [-1,1]){
  u.box(s*7.383,1.923,-3.12,.125,3.89,6.331,0xbcb7ab,M.STUCCO)
  u.box(s*3.599,.587,-3.721,3.307,.864,.964,0xe2d7c3,M.PLANK)
  u.box(s*3.599,1.054,-3.721,3.476,.119,1.056,paper,M.STONE)
  if(l)for(let k=0;k<3;k++){
   u.box(s*(2+k*1.605),3.701,-3.43,.054,.035,5.475,0xb3a9a1,M.METAL)
   u.box(s*(2+k*1.605),3.67,-3.43,.024,.042,4.868,0xfff2d9,M.GLOW)
  }
  if(l)for(let j=0;j<4;j++)u.box(s*3.675,1.101+.515*j,-5.983,5.263,.089,.393,0xa79e94,M.STONE)
  u.box(s*5.711,.907,-1.239,1.976,1.436,.334,0xc4b7a1,M.STONE)
  let p=q.sub(s*4.318,-.24)
  p.box(0,.358,-.163,6.063,.386,.508,slate,M.STONE)
  p.front(0,1.197,.084,6.043,1.287,0x757774,M.GLASS)
  p.front(0,3.436,.085,6.043,.756,0x767169,M.GLASS)
  for(let j=-2;j<=2;j++){
   let x=1.5*j
   p.box(x,2.172,.075,.019,3.391,.034,iron,M.METAL)
   p.box(x,2.172,.097,.008,3.391,.014,0xbebcbc,M.CHROME)
   for(let y of [.599,3.766])p.box(x,y,.106,.143,.076,.045,0x9a9e9b,M.CHROME)
  }
  p.front(0,1.843,.106,6.043,.021,0xaea9a4)
  // Printed cut vinyl with the muted diagonal pattern of the vacant bays.
  p.front(0,1.125,.124,5.925,.978,0xeae3d4,M.SIGN,pic('vinyl',494,86,(g,w,h)=>{
   g.fillStyle='#7c817d';g.fillRect(0,0,w,h);g.fillStyle='#898e8b'
   for(let x=-62;x<w+12;x+=19){
    g.beginPath();g.moveTo(x,0);g.lineTo(x+12,0);g.lineTo(x+61,h);g.lineTo(x+49,h);g.closePath();g.fill()
   }
  }))
  for(let k=0;k<4;k++)p.box(1.51*(k-1.5),.33,.113,1.499,.345,.083,0x675f59,M.STONE)
  if(l)p.box(0,.537,.141,6.073,.039,.167,0x96958f,M.CHROME)
 }
 door(q,0,-.166,2.513,3.789,silver,l,219,true,16)
 q.front(0,3.146,-.114,2.387,1.282,0x66645c,M.GLASS)
 for(let i=-1;i<=1;i+=2)q.box(i*1.248,2.095,-.045,.037,3.606,.054,silver,M.CHROME)
 for(let x of [-4.327,5.639]){
  let f=q.sub(x,-.087)
  f.box(0,2.41,0,1.077,.825,.04,paper,M.MATTE)
  f.box(0,2.637,.022,1.079,.386,.012,0x275356,M.METAL)
  sign(f,0,2.647,.042,.922,.218,'FOR LEASE',paper,'Narrow',673,4)
  sign(f,0,2.276,.042,.847,.136,'RETAIL SPACE',0x284847,'Sans',681,5)
  f.front(0,2.104,.046,.664,.035,0x768582)
  if(l)for(let i of [-1,1])f.pole(.421*i,0,2.789,1,.006,silver)
 }
 // STEAM, 209. Dark lacquer, stained ash battens, a narrow red-lined canopy.
 let s=new Frame(b,27.57,-11.463),cedar=0x774633
 w=6.34
 s.box(0,4.76,-.048,w,2.611,.213,0xbbac95,M.STUCCO)
 for(let side of [-1,1])s.box(side*2.973,1.893,-.137,.394,3.784,.349,0xb6a288,M.STUCCO)
 let c=reveal(s,0,5.558,.159,3.651,.556,cedar,M.PLANK)
 pane(s,-.772,3.81,.386,3.326,3,cedar,57,l,-.072,2.628,.085)
 pane(s,2.388,.721,.416,3.326,1,cedar,57,l,-.068,2.628,.081)
 s.box(-.767,.273,-.066,3.986,.307,.182,0x544735,M.STONE)
 s.box(2.464,.266,-.041,.655,.317,.201,0x544735,M.STONE)
 door(c,1.62,0,1.389,3.323,cedar,l,209,false,57,true,.39)
 s.box(0,3.873,.051,5.894,1.162,.218,0x403631,M.PLANK)
 if(l)for(let i=-28;i<=28;i++)s.box(i*.1035,3.895,.138,.067,1.069,.061,0x6e4736,M.PLANK)
 canopy(s,0,3.206,5.966,.039,1.06,0x453630,l)
 s.box(0,3.214,1.142,5.951,.061,.022,0xb84629)
 sign(s,.475,3.968,.185,3.425,.501,'STEAM',0xfff6e9,'Sans',406,24,true,true)
 sign(s,.475,3.542,.187,2.647,.161,'DIM SUM   •   PALO ALTO',0xf0ece0,'Sans',578,10)
 for(let j=-1;j<=1;j++)if(l)for(let i=0;i<9;i++){
  let a=i/8,b=(i+1)/8,x=-1.671+j*.185,k=a=>x+.067*sin(6.28*a)
  s.pipe([k(a),3.572+a*.644,.199],[k(b),3.572+b*.644,.199],.023,0xec6940,M.GLOW,.022,5)
 }
 smallPrint(s,2.486,.057,.476,.67,1.683,'Dim Sum',jamb,[0xf4eba1,0x644032],l)
 for(let x of [-2.12,-1.021,.142]){
  let v=s.sub(x,.042)
  v.front(0,.806,0,.888,.656,cedar,M.PLANK)
  if(l===2)for(let k=-3;k<=3;k++)v.front(k*.122,.798,.019,.019,.627,iron)
  if(l)v.pole(0,.091,.571,.436,.167,0x974432,M.STUCCO,.182,14)
 }
}
function araki(b,rec,l){
 shell(b,rec,l,0xddc8a9,M.STUCCO,'NW')
 let s=new Frame(b,12.08,-11.48),w=5.84
 const charcoal=0x352e2b,linen=0xe8ded0,walnut=0x814929
 s.box(0,4.663,-.057,w,3.226,.195,0xe1c69f,M.STUCCO)
 let e=new Frame(b,9.16,-18.91,pi/2)
 e.front(0,3.15,-.019,14.881,6.3,0xe1c69f,M.STUCCO)
 for(let q of [s,e]){
  let width=q===s?w:14.88
  course(q,0,5.852,.007,width,plaster,[[0,.115,.083,.83],[.213,.344,.069],[.393,.112,.168,1.04]])
  q.box(0,3.621,.021,width,.932,.136,charcoal,M.PLANK)
 }
 for(let u of [-2.796,2.742])s.box(u,1.576,-.036,.367,3.137,.341,charcoal,M.PLANK)
 let q=reveal(s,0,w-.547,.161,3.227,.774,walnut,M.PLANK)
 pane(s,.747,3.603,.516,3.119,3,charcoal,57,l,-.033,2.598,.074)
 door(q,-1.821,0,1.426,3.13,walnut,l,201,false,57,false,.518)
 s.box(.746,.338,0,3.817,.393,.138,charcoal,M.PLANK)
 s.front(0,3.826,.102,5.825,1.389,0x252322,M.METAL)
 sign(s,.25,4.02,.197,3.211,.611,'ARAKI',paper,'Fraunces',431,24,true,true)
 sign(s,.25,3.433,.197,1.866,.209,'S U S H I',0xdbb694,'Sans',540,20)
 s.disk(-1.933,3.938,.188,.337,.337,0xb13227)
 sign(s,-1.93,3.94,.201,.427,.398,'A',0xffe6ac,'Fraunces',652,2)
 for(let x of [-2.103,-.649,.919,2.237])barnLamp(s,x,4.787,.026,l)
 if(l){
  for(let j=0;j<4;j++){
   let x=-2.37+j*.362
   s.box(x,2.665,-.07,.345,.705,.014,0x293341,M.FABRIC)
   s.disk(x,2.647,-.054,.087,.097,0xebd4a4)
  }
  for(let j=0;j<32;j++)s.box(-1+j*.114,.694,.058,.041,.899,.055,walnut,M.PLANK)
  smallPrint(s,1.824,.046,.573,.774,1.473,'Sushi',charcoal,[0xfce3c0,0x502e22],l)
 }
 for(let i=0;i<4;i++){
  let x=-5.716+i*3.456
  e.box(x,.564,.026,3.269,.845,.198,charcoal,M.PLANK)
  pane(e,x,3.052,1.008,3.136,3,charcoal,57,l,.035,2.656,.065)
  if(l){
   let j=0
   for(;j<15;j++)e.box(x-1.466+j*.207,1.216,.128,.046,.563,.046,walnut,M.PLANK)
   if(i)shade(e,x,3.59,3.373,.081,.735,0x252829,l,'','Sans',0,.426,.174)
  }
 }
 sign(e,-5.025,3.636,.152,3.742,.504,'ARAKI SUSHI',paper,'Fraunces',370,12)
 e.box(6.881,1.69,.067,.788,3.103,.191,0xb2a58f,M.STONE)
 blade(e,-6.621,3.538,.142,1.278,.846,.846,0x982420,'Araki',paper,l,'Fraunces',false,true)
 scoop(b,l)
 oklava(b,l)
}
function scoop(b,l){
 let q=new Frame(b,17.021,-11.48)
 q.box(0,4.623,0,4.038,3.313,.051,0xe3cea9,M.STUCCO)
 for(let x of [-1.88,1.91])q.box(x,1.562,0,.262,3.115,.196,plaster,M.STUCCO)
 course(q,0,5.852,.007,4.053,plaster,[[0,.115,.083,.83],[.213,.344,.069],[.393,.112,.168]])
 let sky=0x4bbeb7,ink=0x43291e
 let r=reveal(q,0,3.51,.155,3.08,.443,plaster,M.STONE)
 pane(q,-.688,2.008,.5,2.996,2,paper,54,l,-.058,2.492,.068)
 door(r,1.008,.061,1.343,2.979,sky,l,203,false,54)
 q.box(-.736,.332,0,2.149,.337,.149,sky,M.STUCCO)
 q.box(0,3.747,.074,3.919,1.137,.201,paper,M.STUCCO)
 q.box(0,3.081,.087,3.939,.248,.241,sky,M.METAL)
 if(l)for(let j=0;j<23;j++)for(let k=0;k<2;k++)q.front(-1.866+j*.17,3.006+k*.118,.211,.172,.119,(j+k)%2?paper:iron)
 let logo=pic('scoop-flavor',396,163,(c,w,h)=>{
  textFit(c,'Scoop',191,66,304,109,'Script',400,'#449f9a',0)
  textFit(c,'MICROCREAMERY',194,135,285,24,'Sans',823,'#44281c',16)
  for(let j=0;j<4;j++){c.fillStyle=['#a44c46','#d39940','#48938a','#ed7c74'][j];c.beginPath();c.arc(322+j*13,37-13*(j%2),4.9,0,TAU);c.fill()}
 })
 q.front(0,3.735,.181,3.071,1.172,0xffffff,M.LIT,logo)
 if(l){
  q.box(-.692,.744,.029,1.996,.367,.037,0x33766c)
  sign(q,-.688,.745,.055,1.786,.203,'MADE HERE DAILY',paper,'Narrow',691,9)
  let n=q.sub(-1.189,0)
  n.disk(0,1.779,.013,.243,.241,0xff8376,M.STUCCO)
  n.disk(.167,1.901,.015,.15,.141,0xe9c68e,M.STUCCO)
  n.b.tri(n.p(0,1.164,.03),n.p(.223,1.7,.03),n.p(-.234,1.698,.03),0xf4ae5a,M.PLANK)
  smallPrint(q,-.146,.055,.479,.698,1.719,'Flavors',ink,[0x332d28,0xf6ebc3],l)
 }
}
function oklava(b,l){
 let q=new Frame(b,21.721,-11.478),c=0x2d302d
 q.box(0,4.723,-.029,5.366,3.121,.111,0xe0c69f,M.STUCCO)
 course(q,0,5.852,.007,5.366,plaster,[[0,.115,.083,.83],[.213,.344,.069],[.393,.112,.168]])
 for(let x of [-2.492,2.487])q.box(x,1.639,0,.383,3.304,.185,0xcbbb9e,M.STONE)
 let r=reveal(q,0,4.627,.159,3.275,.395,c,M.PLANK)
 pane(q,.66,3.167,.325,3.246,2,c,51,l,-.024,2.671,.052)
 door(r,-1.603,.043,1.266,3.201,c,l,205,false,51,true)
 q.box(.637,.253,.036,3.368,.169,.111,c,M.METAL)
 shade(q,0,3.664,5.326,.068,1.47,0x242824,l,'Oklava','Fraunces',0xeae0ca,.478,.338)
 let v=q.sub(1.695,.028)
 v.disk(0,1.96,.011,.288,.296,0xf2d4a1)
 sign(v,0,1.969,.03,.561,.148,'Oklava',0x674029,'Fraunces',677,1)
 sign(q,-.581,4.221,.11,2.992,.812,'Oklava',0x342623,'Fraunces',733,1,false,true)
 sign(q,1.448,4.109,.114,1.009,.341,'CAFÉ',0x5b3d2f,'Sans',513,7)
 if(!l)return
 for(let x of [-1.623,1.202])barnLamp(q,x,4.793,.025,l)
 q.box(.607,.76,.006,3.002,.184,.22,0x895936,M.PLANK)
 for(let i=0;i<13;i++){
  let x=-.683+i*.216
  q.box(x,.907,.023,.184,.108,.114,[0xf2b448,0xd09a36,0xbb722c][i%3])
  q.box(x,.961,.035,.136,.031,.091,0xeed292)
 }
 smallPrint(q,-.288,.127,.448,.609,1.634,'Baklava',jamb,[0xf2e7d3,0x59412e],l)
}
