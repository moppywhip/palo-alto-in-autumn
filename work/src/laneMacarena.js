import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,floor,rng,M} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {iron,bronze,paper,silver,pane,door} from './millwork.js'
import {glass,glazing,entry,counter} from './display.js'
import {bush} from './garden.js'
import {oak,aged,gild,panel,pendants,bottleRack} from './laneDetails.js'

import {ribbon} from './laneGlass.js'

// 250 Lytton. A mirrored office slab rests on a free-standing colonnade.
// The dry mechanical floor turns up at opposite ends of the two streets.
const ivory=0xf1ede9,lapis=0x243d58,stone=0xddd5c7,putty=0xaaa094,steel=0x293c43
function bankLogo(){
 return pic('lane-fifth-third',516,86,(g,w,h)=>{
  g.fillStyle='#18386f';g.fillRect(0,0,w,h)
  textFit(g,'Fifth Third Bank',301,44,404,52,'Sans',650,'#fff',1)
  g.strokeStyle='#80be61';g.lineWidth=7
  g.beginPath();g.moveTo(26,75);g.lineTo(11,44);g.lineTo(26,12);g.lineTo(70,12);g.lineTo(85,44);g.lineTo(70,75);g.closePath();g.stroke()
  textFit(g,'5/3',49,44,58,35,'Sans',670,'#fff',1)
 })
}
const colonnade=[
 ...Array.from({length:7},(_,j)=>[51.888+j*3.949,-132.245]),
 ...Array.from({length:5},(_,j)=>[75.584,-128.059+j*4.186]),
]
function bank(b,l){
 let f=new Frame(b),north=f.sub(63.735,-132.762,pi),east=f.sub(76.124,-121.78,-pi/2)
 f.box(60.538,8.084,-117.937,31.092,9.111,29.53,ivory,M.STUCCO)
 f.box(48.126,8.226,-117.886,6.15,16.452,29.909,ivory,M.STUCCO)
 f.box(60.828,7.904,-106.91,30.728,15.808,7.8,ivory,M.STUCCO)
 f.box(59.066,1.829,-119.216,27.705,3.658,19.991,0xdad2c9,M.STUCCO)
 for(let [q,w,n] of [[north,24.936,13],[east,22.012,12]]){
  for(let y of [4.941,8.284]){
   ribbon(q.sub(0,.06),l,w,y,y+3.349,n,lapis,0x476e9f,1.636)
   q.front(0,y+1.523,.125,w,.034,0x263349,M.METAL)
  }
  q.box(0,12.442,0,w+.015,1.591,.242,ivory,M.STUCCO)
  q.box(0,4.229,0,w+.019,1.424,.241,ivory,M.STUCCO)
  for(let y of [3.548,13.274])q.box(0,y,.03,w,.062,.28,putty,M.METAL)
  q.box(0,4.34,.135,w,.145,.042,stone,M.STONE)
  if(l)for(let i=1;i<n;i++)for(let y of [4.244,12.457])q.front(w*(i/n-.5),y,.126,.012,1.378,putty)
 }
 for(let [x,z] of colonnade){
  f.pole(x,z,.109,3.503,.244,ivory,M.STUCCO,.244,l===2?18:9)
  if(l)for(let y of [.201,3.427])f.pole(x,z,y,.103,.259,stone,M.STONE,.259,10)
 }
 let q=north.sub(15.656,.133),M2=east.sub(-15.018,.156)
 for(let [v,w] of [[q,6.136],[M2,7.803]]){
  for(let i=1;i<8;i++)v.front(0,i*1.837,.006,w,.016,0xb4ac9d)
  v.front(0,7.312,.01,.016,14.584,0xb4ac9d)
  ribbon(v.sub(0,.09),l,w-.996,13.947,15.889,5,lapis,0x526e8f,0)
 }
 for(let v of [q,east.sub(6.386,.121)]){
  v.box(0,4.225,.067,4.251,.742,.137,lapis,M.METAL)
  v.front(0,4.225,.14,4.254,.71,0xffffff,M.SIGN,bankLogo())
 }
 sign(q,-1.746,2.749,.061,.669,.224,"250",0x756959,'Sans',577,5)
 for(let [v,w,n,num] of [[north.sub(1.672,-3.447),21.538,10,'250'],[east.sub(-2.084,-3.112),18.151,8,'']]){
  let k=2.268
  pane(v,-(w+k)*.25,(w-k)/2,.164,3.551,n/2,steel,23,l,0,2.532,.072,0xc6b9ad)
  pane(v,(w+k)*.25,(w-k)/2,.164,3.551,n/2,steel,23,l,0,2.532,.072,0xc6b9ad)
  door(v,0,0,k,3.549,lapis,l,num,true)
  if(l)for(let x of [-w*.293,w*.293]){
   v.pole(x,.727,.149,.585,.542,ivory,M.STONE,.697,14)
   v.pole(x,.727,.712,.087,.746,stone,M.STONE,.727,14)
   bush(v,x,.761,.727,.743,.455,0x516633,rng(x),l)
  }
 }
 let A=north.sub(10.756,-3.258)
 A.box(0,1.736,.115,2.427,3.281,.318,lapis,M.METAL)
 A.box(0,1.472,.334,1.057,2.015,.231,silver,M.METAL)
 A.front(0,1.667,.456,.695,.54,iron,M.METAL)
 A.front(0,1.673,.461,.511,.376,0x3b496a,M.LIT,bankLogo())
 sign(A,0,2.858,.279,.768,.267,"ATM",paper)
 if(l){
  for(let h of [.983,1.19])A.box(0,h,.492,.454,.095,.127,iron,M.METAL)
  for(let [q,n] of [[north,6],[east,5]])for(let j=0;j<n;j++)q.pole((j-(n-1)/2)*3.982,-1.884,3.49,.037,.154,0xfff6dd,M.GLOW)
 }
 let t=f.sub(65.981,-105.559)
 t.box(0,15.632,0,16.449,1.548,3.643,0xa8a197,M.METAL)
 for(let x of [-7.751,-3.882,0,3.882,7.751]){
  t.box(x,16.05,.042,.185,1.1,4.18,ivory,M.PLANK)
  if(l&&x===0)for(let y of [15.669,15.915,16.162,16.406])t.box(0,y,1.906,16.562,.119,.075,putty,M.METAL)
 }
}

const white=0xf6f1ec,ox=0x823721,rust=0x773327,cane=0x724630,lead=0x30201d
const entrance=b=>new Frame(b,76.242,-96.554,-pi/2)
const terrace=b=>new Frame(b,81.682,-96.484,-pi/2+.013,.159)
const terraceWidth=11.393,terraceDepth=2.183
const plantLine=[[-5.679,.239,1],[-5.174,.209,0],[-4.685,.229,0],[-4.204,.236,0],[-3.698,.223,2],[-1.587,.278,2],[-1.075,.228,0],[-.579,.248,1]]
function terraceTables(f,add,table){
 for(let [i,x] of [-3.843,-1.35,1.35,3.843].entries()){
  let v=f.sub(x,.035)
  if(table)table(v,i)
  for(let j of [-1,1])for(let s of [-1,1]){
   let a=j*(pi/2+s*.724)
   add(v.sub(.668*sin(a),-.668*cos(a),a),i,j,s)
  }
 }
}
function setting(q,l,x,z,a){
 let v=q.sub(x,z,a,.752)
 v.pole(0,0,.008,.009,.122,0xedebe4,M.STONE,.136,12)
 v.box(-.005,.029,-.019,.154,.033,.057,paper,M.FABRIC)
 if(l<2)return
 v.box(0,.029,-.019,.026,.035,.061,gild,M.METAL)
 v.pole(.141,.139,.004,.012,.047,silver,M.CHROME,.04,7)
 v.pole(.141,.139,.012,.089,.006,silver,M.CHROME,.006,6)
 v.pole(.141,.139,.096,.092,.044,0xdad0b7,M.GLASS,.053,8)
 v.box(-.153,.012,0,.018,.011,.138,silver,M.CHROME)
}
function candle(q,l){
 q.pole(0,0,.761,.016,.072,gild,M.METAL)
 q.pole(0,0,.771,.186,.012,gild,M.METAL)
 q.pole(0,0,.938,.116,.093,0xffce6d,M.GLOW,.061,12)
 if(l===2)for(let i=0;i<11;i++)q.sub(0,0,i*TAU/11).beam([0,.94,.093],[0,1.051,.06],.006,.005,0xe18e2c,M.METAL)
}
function wicker(v,l,throwOver=false){
 v.pole(0,0,.409,.048,.226,0xc79c63,M.FABRIC,.219,12)
 for(let s of [-1,1]){
  v.beam([s*.146,0,.173],[s*.155,.419,.145],.033,.033,cane,M.PLANK)
  v.beam([s*.145,0,-.159],[s*.187,.878,-.226],.036,.036,cane,M.PLANK)
 }
 v.box(0,.738,-.209,.422,.319,.053,0xb98d57,M.FABRIC)
 if(throwOver){
  v.box(-.047,.776,-.174,.383,.336,.114,0xede1d3,M.FABRIC)
  if(l===2)for(let j=0;j<5;j++)v.ball(-.206+.073*j,.917,-.209,.078,0xf6e9db,M.FABRIC,.068+.033*cos(j*2.11),.117,5)
 }
 if(l!==2)return
 for(let s of [-1,1]){
  v.pipe([s*.171,.46,.135],[s*.226,.646,.104],.016,cane,M.PLANK)
  v.pipe([s*.226,.646,.104],[s*.196,.68,-.2],.017,cane,M.PLANK)
 }
 v.pipe([-.193,.879,-.228],[.193,.879,-.228],.022,cane,M.PLANK)
}
function mesa(v,l,places=4){
 v.pole(0,0,.002,.035,.234,iron,M.METAL,.188,10)
 v.pole(0,0,.025,.687,.052,iron,M.METAL,.049,8)
 v.pole(0,0,.695,.063,.478,0xfdf2e1,M.TRAVERTINE,.477,23)
 candle(v,l)
 for(let s of [-1,1])for(let j of places===4?[-1,1]:[1])setting(v,l,s*(places===4?.226:.289),j*(places===4?.223:0),s*(pi/2+j*(places===4?.728:0)))
}
function lattice(q,w,n,l){
 let a=(w-.18)/n
 q.box(0,.397,0,w,.803,.116,rust,M.PLANK)
 q.box(0,.814,0,w,.052,.188,lead,M.PLANK)
 q.box(0,2.473,0,w,.129,.152,rust,M.PLANK)
 for(let i=0;i<n;i++){
  let x=(i+.5-n*.5)*a
  if(i>0)q.box(x-a*.5,1.634,0,.153,1.621,.147,ox,M.PLANK)
  let A=a/2-.299
  for(let s of [-1,1]){
   let u=x+s*A
   q.box(u,1.633,0,.049,1.615,.096,blackMetal,M.METAL)
   q.box(u+s*.157,1.631,0,.042,1.587,.097,rust,M.PLANK)
   if(!l)continue
   for(let j=0;j<12;j++)q.box(u+s*.084,.878+j*.136,.001,.139,.053,.081,rust,M.PLANK)
   q.ring(u-s*.194,2.153,-.012,.196,.193,.042,blackMetal,M.METAL,7,s>0?0:pi/2,s>0?pi/2:pi)
  }
  for(let y of [2.033,2.352])q.box(x,y,0,2*A,.034,.066,blackMetal,M.METAL)
  glass(q,x,2*A,.814,2.406,.009,.211)
 }
}
const blackMetal=0x28241f
function patio(b,l){
 let f=terrace(b),W=terraceWidth,D=terraceDepth,hood=0x64281c
 f.box(0,-.079,0,W,.159,D,lead,M.PLANK)
 f.box(0,2.572,0,W+.074,.173,D+.048,hood,M.METAL)
 lattice(f.sub(0,D/2),W,5,l)
 for(let s of [-1,1])lattice(f.sub(s*(W/2-.055),0,-s*pi/2),D,1,l)
 for(let i=0;i<6;i++)for(let s of [-1,1]){
  let x=(W-.17)*(i/5-.5)
  f.box(x,1.272,s*(D/2-.026),.125,2.543,.155,rust,M.PLANK)
  if(s===1)continue
  f.box(x,2.432,0,.117,.114,D,aged,M.PLANK)
 }
 if(!l)return
 for(let s of [-1,1]){
  for(let x of [1.77,3.624]){
   let v=f.sub(s*x,-.579)
   v.box(0,2.393,0,.998,.157,.177,blackMetal,M.METAL)
   v.box(0,2.317,0,.888,.019,.139,0xff9852,M.GLOW)
  }
  // Shallow basin with an arched back and a small brass spout.
  let v=f.sub(s*(W/2-.163),-.037,s*pi/2)
  v.arch(0,.211,.023,.731,1.108,0xd4ad8e,M.TRAVERTINE,14)
  v.box(0,.295,.193,.872,.584,.481,0xc7ad8f,M.TRAVERTINE)
  v.box(0,.584,.196,.928,.078,.537,0xe3cfac,M.TRAVERTINE)
  v.box(0,.626,.196,.836,.013,.44,0x537482,M.GLASS)
  v.disk(0,1.061,.034,.098,.099,bronze,M.METAL,10)
  v.pipe([0,1.059,0],[0,1.015,.18],.025,gild,M.METAL)
  v.pipe([0,1.015,.18],[0,.627,.206],.008,0x99b2b1,M.GLASS,.005,5)
 }
 terraceTables(f,(q,i,j,s)=>wicker(q,l,(s*j>0)!==(i===2)),q=>mesa(q,l))
}
export function macarenaDine(dine){
 terraceTables(terrace(null),(q,i,j,s)=>{if(i===0&&s===-1||i===2||i===3&&s>0)dine(q)})
}
function archLamp(q,l){
 q.box(0,.071,.038,.176,.285,.085,aged,M.METAL)
 q.pole(0,.209,-.172,.346,.116,0xffca71,M.GLOW,.16,6)
 q.pole(0,.209,.169,.089,.199,0x713820,M.METAL,.048,6)
 q.pole(0,.209,.231,.064,.028,aged,M.METAL,.03,6)
 q.pole(0,.209,-.203,.035,.113,aged,M.METAL,.127,6)
 if(!l)return
 for(let i=0;i<6;i++)q.sub(0,.209,i*pi/3).beam([0,-.183,.109],[0,.181,.164],.017,.014,oak,M.METAL)
}
function macarenaSign(v,l){
 let c=0xffedc6,p=pic('lane-macarena',142,452,(g,w,h)=>{
  g.translate(0,h);g.rotate(-pi/2)
  textFit(g,'Macarena',226,70,417,122,'Script',408,'#823821',1)
 })
 for(let y of [3.949,4.926])v.box(0,y,.237,.053,.075,.517,bronze,M.METAL)
 for(let s of [-1,1]){
  let w=v.sub(.067*s,.699,-s*pi/2)
  for(let y of [3.951,4.915]){
   w.disk(0,y,0,.245,.242,lead,M.METAL,16)
   w.disk(0,y,.004,.222,.221,c,M.GLOW,16)
  }
  w.box(0,4.432,-.04,.492,.98,.079,lead,M.METAL)
  w.front(0,4.432,.007,.446,.999,c,M.GLOW)
  w.front(0,4.431,.014,.412,1.328,0xffffff,M.LIT,p)
 }
}
function salon(q,l){
 const walnut=0x75462d,fabric=0x9f3f27
 q.box(0,.098,-4.713,10.228,.133,9.332,0xdfd3c3,M.STONE)
 q.box(0,3.178,-4.708,10.31,.153,9.477,0xaa8061,M.PLANK)
 q.front(0,1.759,-9.271,10.192,3.203,0xb79a86,M.STUCCO)
 for(let s of [-1,1])q.box(s>0?5.031:-5.49,1.731,-4.686,.133,3.181,9.18,walnut,M.PLANK)
 glass(q,2.347,4.624,.947,3.113,-.145,.274)
 for(let i=0;i<4;i++)q.box(.037+1.539*i,2.024,-.14,.017,2.18,.026,bronze,M.METAL)
 let warm=0xfff2cf
 q.box(2.34,.863,-.562,4.739,.857,.22,fabric,M.FABRIC)
 q.box(2.34,.549,-.833,4.657,.263,.531,fabric,M.FABRIC)
 for(let i=0;i<3;i++){
  let x=.751+1.534*i
  let e=q.sub(x,-1.413,0,.166)
  mesa(e,l,2)
  if(l)wicker(e.sub(.021,-.628),l)
 }
 let v=q.sub(-2.692,-2.302)
 entry(v,0,0,1.887,3.061,bronze,l,'',true,2.615,.168)
 glazing(v,-1.542,1.196,.168,3.092,1,bronze,l,0,2.638,.041,.34)
 glazing(v,1.692,1.487,.168,3.092,1,bronze,l,0,2.638,.041,.34)
 for(let s of [-1,1])q.box(-2.853+s*2.621,1.639,-1.206,.076,2.917,2.081,oak,M.PLANK)
 for(let x of [-3.828,-1.818]){
  let a=q.sub(x,-1.064,pi,.166)
  if(l)wicker(a,l)
 }
 let back=q.sub(-.524,-5.666)
 counter(back,7.776,1.282,.821,walnut,0xd3b9a0)
 for(let j=0;j<6;j++){
  let x=(j-2.5)*1.149
  back.pole(x,.996,.164,.719,.041,gild,M.METAL)
  back.pole(x,.996,.882,.071,.214,0x34251d,M.FABRIC,.23,13)
  if(l)back.pole(x,.996,.154,.047,.218,bronze,M.METAL,.182,9)
 }
 if(!l)return
 for(let i=0;i<18;i++)q.box(0,3.039,-.173-.517*i,10.107,.093,.071,0xd4c3a8,M.PLANK)
 for(let i=0;i<19;i++)q.box(-4.879+i*.541,3.044,-4.641,.089,.101,9.227,0xd4c3a8,M.PLANK)
 for(let i=0;i<10;i++)for(let j=0;j<12;j++)if((i+j)%2===0)q.flat(-4.784+.519*j,.17,-.341-.519*i,.518,.517,0x6d5e58,M.STONE)
 for(let [x,y,z] of [[-4.061,2.739,-.54],[-1.378,2.739,-.548],[-2.683,2.736,-1.716]]){
  q.pole(x,z,y,.177,.131,warm,M.GLOW,.128,9)
  q.pole(x,z,y+.16,.139,.026,bronze,M.METAL)
 }
 for(let i=0;i<3;i++){
  let x=(i-1)*2.12
  bottleRack(back,l,x,-1.175,2.103,1.266,4,walnut,[0x3b291d,0x4d402b,0x79512f,0x47211a])
  back.box(x,2.919,-1.142,1.972,.048,.082,0xffcf80,M.GLOW)
 }
 pendants(back,l,0,.173,2.128,3.042,6.417,4,0xe1ba79)
 counter(v.sub(1.581,-1.028),1.396,1.083,.729,0xba8350,0xd4bea0)
 bush(v,1.544,1.193,-1.066,.417,.833,0x567343,rng(544),l,0xfff2b3)
}
function restaurant(b,l){
 let f=entrance(b),y=4.813
 f.box(0,y/2,-15.078,13.061,y,30.151,white,M.STUCCO,62)
 f.box(0,.638,-15.089,13.078,1.277,30.16,ox,M.STUCCO,14)
 for(let [h,H,c] of [[0,1.286,ox],[1.286,4.823,white]]){
  panel(f,-6.531,-5.453,h,H,c)
  panel(f,-.482,.205,h,H,c)
  panel(f,4.661,6.531,h,H,c)
 }
 panel(f,-.49,4.672,0,.951,ox)
 panel(f,-5.462,4.67,3.113,4.829,white)
 f.box(0,4.835,0,13.111,.09,.142,stone,M.STONE)
 let side=f.sub(-6.573,-15.043,pi/2)
 if(l){
  for(let x of [-8.416,3.736,8.875]){
   side.box(x,1.268,.048,1.116,2.392,.068,0xbdb2a6,M.METAL)
   side.box(x,1.267,.093,1.042,2.325,.054,0xa7a297,M.METAL)
   side.box(x,2.534,.131,1.22,.068,.297,0x827b71,M.METAL)
   side.box(x+.357,1.182,.15,.183,.036,.102,silver,M.CHROME)
   side.box(x,1.506,.124,.291,.164,.018,paper,M.METAL)
   for(let i=0;i<8;i++)side.front(x,.397+i*.043,.126,.751,.022,iron)
  }
  for(let x of [-12.182,-1.028,5.427,12.407]){
   side.pole(x,.047,.154,4.613,.046,putty,M.METAL)
   side.box(x+.384,2.774,.124,.331,.173,.272,putty,M.METAL)
   side.box(x+.384,2.694,.219,.274,.054,.139,0xffedc6,M.GLOW)
  }
  for(let i=0;i<2;i++)side.box(1.074,1.208+i*.619,.118,.511,.498,.264,stone,M.METAL)
  for(let i=0;i<6;i++)side.pole(.854+i*.081,.063,1.958,2.898,.025,silver,M.METAL)
 }
 let v=f.sub(-6.597,-1.712,pi/2)
 v.front(0,2.511,0,1.711,1.262,0x342820,M.GLASS)
 if(l)for(let i=0;i<12;i++)v.box(0,.612+i*.111,.006,1.783,.092,.071,i>5?white:ox,M.PLANK)
 sign(f,5.837,2.937,.053,.496,.216,"420",0x49332c,'Sans',553,1)
 for(let x of [-5.827,-.136,5.158])archLamp(f.sub(x,0,0,2.517),l)
 macarenaSign(f.sub(6.209,.021),l)
 salon(f,l)
 for(let [i,[x,r,a]] of plantLine.entries()){
  let y=a===1?.639:a===2?.521:.402,z=a===1?-.027:.023
  if(!a)f.box(x,.345,z,r*1.918,.392,.482,0x736855,M.METAL)
  else{
   f.pole(x,z,.151,y*.35,r*.681,0xc79f6f,M.TRAVERTINE,r*.496,11)
   f.pole(x,z,.149+y*.348,y*.665,r*.687,0xcfaf8b,M.TRAVERTINE,r*.989,13)
   f.pole(x,z,y+.088,.062,r*1.074,0xe4be94,M.TRAVERTINE,r*1.1,13)
  }
  bush(f,x,y+.131,z,r*1.275,a===1?1.349:.481,0x42582c,rng(i*125),l,a===1?0xdc253e:0)
 }
 patio(b,l)
}
export function lyttonBank(b,r,l){bank(b,l);restaurant(b,l)}
export function macarenaWalls(g,r){
 if(r[0]!==59631)return
 let v=new Frame(null)
 g.rect(v,48.115,-117.884,6.191,29.982)
 g.rect(v,60.818,-106.907,30.807,7.831)
 g.rect(v,59.103,-119.335,27.978,20.093)
 for(let [x,z] of colonnade)g.disc(x,z,.253)
 for(let [x,z] of [[55.777,-130.019],[68.363,-130.019],[73.741,-114.39],[73.741,-125.026]])g.disc(x,z,.703)
 g.rect(v,52.979,-129.729,2.398,.692)
 let f=entrance(null)
 g.rect(f,0,-16.253,13.081,27.949)
 g.rect(f,3.015,-1.143,7.034,2.359)
 g.rect(f,-5.991,-1.148,1.198,2.269)
 for(let [x,r] of plantLine)g.post(f,x,0,r)
 g.rect(terrace(null),0,0,terraceWidth,terraceDepth)
 return true
}

