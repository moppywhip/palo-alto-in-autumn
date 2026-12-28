// White marble and oak bar, a lower hexagon-tiled return, the line seen
// beyond the end and the bent glass rail at the arcade windows.
import {M,pi,rng,tint,sin,cos} from './palette.js'
import {wrapPaper} from './unionCellar.js'
import {mixingStation,kitchen} from './wildLine.js'
import {vessel} from './ceramic.js'
import {rocks,goblet,glassWall} from './stemware.js'
import {sprigs,planter} from './wildGreens.js'
import {tiger} from './wildBrush.js'
import {carafe} from './wildService.js'
import {welcome,pantry} from './wildPlan.js'

const maple=M.MAPLE,wood=M.PLANK,wash=M.STUCCO
const metal=M.METAL,chrome=M.CHROME,clay=M.GLAZE
const gold=0xc39744,oak=0xa65b22,teak=0xc78039,white=0xf8f3eb,china=0xebe5d9
const stone=0xe8e2d8,steel=0xb4b2a6,iron=0x343335
const pair=[-1,1]

function hexagons(q,width,l,r){
 if(!l)return
 const radius=.063,n=Math.floor(width/(radius*1.5))
 const c=[0x4fa584,0x71bb94,0x5ca985,0x88c391,0x68b297,0x4f9d79,0x74b993]
 for(let i=0;i<n;i++){
  const x=(i-(n-1)*.5)*radius*1.5
  for(let j=0;j<8;j++){
   const y=.04+radius*(j+(i%2)*.5)*1.732
   const shade=tint(r.pick(c),r.b(.957,1.061))
   const P=u=>q.p(x+cos(u*pi/3)*(radius-.0024),y+sin(u*pi/3)*(radius-.0024),.004)
   q.b.quad(P(0),P(1),P(2),P(3),tint(shade,1.036),clay)
   q.b.quad(P(3),P(4),P(5),P(0),shade,clay)
  }
 }
}
function side(f,l,r){
 // The flower vase is on the low return, against the long counter.
 const q=f.sub(175.211,69.567,pi/2)
 q.box(0,.45,-.016,1.312,.896,.619,0xf5efdd,wash)
 hexagons(q.sub(0,.295),1.288,l,r)
 for(const d of pair)hexagons(q.sub(.661*d,-.016,-d*pi/2),.598,l,r)
 q.box(0,.91,.088,1.509,.073,.998,stone,M.TERRAZZO)
 if(l){
  sprigs(q.sub(.521,-.025,0,.947),l,r,1.239)
  planter(q.sub(-.388,.037,0,.947),white,l,r,.692)
 }
}
function tigerWall(f,l){
 const q=f.sub(175.142,67.32)
 q.box(0,1.394,.024,1.173,2.817,.422,oak,wood)
 q.box(-.546,1.4,-.378,.176,2.804,.964,teak,wood)
 q.box(-.523,.142,.014,.123,.279,.522,oak,wood)
 q.box(.488,1.403,.239,.132,2.799,.103,teak,wood)
 q.box(-.033,1.956,.256,.823,1.152,.026,white,wood)
 q.front(-.033,1.956,.274,.793,1.12,0xffffff,M.SIGN,tiger())
 if(l){
  // Seen from the bar, the arcade light filters through the tall
  // pierced screen beside the tiger. Leave the centres open.
  const mat=f.sub(174.626,68.117,pi/2)
  for(let x of [-.556,.556])mat.box(x,1.399,0,.039,2.79,.07,0x765232,wood)
  for(let y of [.062,2.754])mat.box(0,y,0,1.086,.066,.056,0x765232,wood)
  for(let i=0;i<6;i++){
   const x=.178*(i-2.5)
   for(let j=0;j<15;j++){
    const y=.184+j*.175
    const n=l===2?12:8
    const oval=k=>[x+.085*cos(2*pi*k/n),y+.084*sin(2*pi*k/n),0]
    for(let k=0;k<n;k++)mat.beam(oval(k),oval(k+1),.013,.036,0x997659,wood)
   }
  }
  q.box(-.05,.194,.263,1.015,.298,.058,teak,wood)
  q.box(-.004,.326,.28,.942,.053,.084,teak,wood)
  for(let i=0;i<5;i++)q.box(-.394+i*.182,.826,.239,.002,1.023,.016,0x92521f,wood)
 }
}
function bottles(q,l,r,n){
 if(!l)return
 const tones=[0x653619,0x4e2316,0xb46b23,0x79794a,0x91a5a4,0x10808b,
  0x71814d,0x4e1d13,0x751d18,0x233120,0x303633,0xa26a2d,0x281e1e]
 const tags=[china,0xb35639,0xeae0bf,0xcbc1ae,0xecdbae,0x122647,0xe8dfce,0x3a2919,0xe9d3b0,0x872012]
 for(let i=0;i<n;i++){
  const x=(i-(n-1)*.5)*.102
  if(i&&i<n-1&&r()<.073)continue
  const p=q.sub(x+r.b(-.003,.004),r.b(-.052,.058),r.b(-.43,.33))
  const cap=r.pick([0xc7892a,0x9f2b1d,0x3f3321,0x322319,0xb6421c,0xe7d5b5])
  const style=r.pick([6,6,6,7,7,8,9,9,10,10,11])
  const d=style===11?.81:style===7?1.089:1
  const R=r.b(.035,.0421)*d,H=r.b(.263,.341)*d,h=r.b(.482,.61)*H
  const C=style===7?r.pick([0x284a47,0x9bacad,0x16343c]):style===8?0x8a2218:r.pick(tones),paper=r.pick(tags)
  const N=l===2?12:8
  const neck=R*(style===7?.46:.363),lip=neck+.0021
  p.pole(0,0,.001,.017,R*.827,tint(C,.822),clay,R,N)
  p.pole(0,0,.018,h-.018,R,C,clay,R,N,false)
  p.pole(0,0,h,.019,R,tint(C,1.051),clay,R*.903,N,false)
  p.pole(0,0,h+.019,.029,R*.903,tint(C,1.043),clay,neck,N,false)
  p.pole(0,0,h+.048,H-.048-h,neck,C,clay,neck*.93,8,false)
  p.pole(0,0,H-.045,.044,lip,cap,metal,lip-.001,8,false)
  p.pole(0,0,H-.017,.02,lip+.001,tint(cap,1.097),metal,lip+.001,8)
  if(l===2){
   p.pole(0,0,.009,.006,R-.001,glassWall(7.1),78,R+.0006,N,false)
   p.pole(0,0,H-.036,.004,lip+.0004,0xc49a4f,metal,lip+.0004,8,false)
   wrapPaper(p,R,h*.243,h*.643,style,N)
  }else p.pole(0,0,h*.226,h*.58,R+.002,paper,M.MATTE,R+.002,8,false)
 }
}
function mirror(p){
 // Rounded shoulders leave the handmade teal tiles visible behind.
 const W=1.154,H=2.49,Y=.913,R=.435
 p.front(0,(Y+H-R)*.5,0,W*2,H-R-Y,0xd9d9cb,59)
 p.front(0,H-R*.5,0,(W-R)*2,R,0xd9d9cb,59)
 p.box(0,H,.01,(W-R)*2,.031,.049,gold,metal)
 p.box(0,Y,.01,2*W,.037,.052,gold,metal)
 for(let s of pair){
  const x=s*(W-R),h=H-R
  const P=i=>[x+s*R*cos(i*pi/22),h+R*sin(i*pi/22),0]
  for(let i=0;i<11;i++){
   const a=P(i),b=P(i+1)
   p.b.tri(p.p(x,h,0),p.p(...a),p.p(...b),0xd9d9cb,59)
   p.pipe(a,b,.019,gold,metal,.019,7)
  }
  p.box(W*s,(Y+h)*.5,.01,.033,h-Y,.044,gold,metal)
 }
}
function taps(q,l){
 for(let i of pair){
  const f=q.sub(i*.119,0)
  f.pole(0,0,0,.317,.047,gold,metal,.043,11)
  f.pole(0,0,0,.021,.068,gold,metal,.055,12)
  f.ball(0,.292,0,.059,0xd7ad5c,metal,.059,.057,8)
  for(let a of [-.911,0,.911]){
   const t=f.sub(0,0,a)
   t.pipe([0,.281,0],[0,.281,.097],.013,0xefba57,metal)
   t.pipe([0,.288,.091],[0,.218,.127],.01,gold,metal)
   t.pipe([0,.286,.076],[0,.333,.101],.009,iron,metal,.011,6)
  }
 }
 q.box(0,.012,.126,.433,.023,.163,steel,metal)
 if(l===2)for(let i=0;i<17;i++)q.flat(.021*(i-8),.024,.127,.006,.142,iron)
}
function backBar(f,l,r){
 const q=f.sub(179.57,67.171)
 q.box(0,1.401,-.179,7.777,2.801,.315,0x214344,wash)
 q.box(0,2.736,.123,7.774,.154,.753,teak,wood)
 q.box(3.821,1.336,.078,.14,2.673,.722,teak,wood)
 q.box(-3.788,2.531,.121,.126,.315,.587,oak,wood)
 q.box(0,.434,.206,7.713,.86,.649,iron,metal)
 q.box(0,.886,.211,7.653,.069,.718,teak,wood)
 if(l)for(let j=0;j<9;j++)for(let i=0;i<37;i++){
  const x=.204*(i-18),y=1.004+j*.195
  if(Math.abs(x)<1.021&&j<7)continue
  const c=tint(r.pick([0x184d50,0x16585c,0x206660,0x186867,0x1f6060,0x216465]),r.b(.816,1.114))
  const a=q.p(x-.101,y-.096,0),b=q.p(x+.101,y-.096,0)
  const d=q.p(x-.101,y+.096,.001),e=q.p(x+.101,y+.096,-.003)
  const u=q.p(x+r.b(-.04,.043),y+r.b(-.03,.022),.003)
  for(const [A,B]of [[a,b],[b,e],[e,d],[d,a]])q.b.tri(A,B,u,c,clay)
 }
 mirror(q.sub(0,.054))
 if(!l)return
 for(let i=-6;i<=6;i++){
  const p=q.sub(.572*i,.55)
  p.box(0,.452,0,.558,.721,.043,0x1d1c1d,metal)
  p.box(0,.448,.021,.526,.682,.019,tint(steel,r.b(.717,1.035)),chrome)
  p.box(0,.739,.041,.259,.031,.026,iron,metal)
  p.box(0,.733,.071,.215,.014,.021,steel,metal)
 }
 for(let i of [-3.64,-2.408,-1.257,1.257,2.413,3.636]){
  q.pole(i,.398,.89,1.817,.014,gold,metal,.014,7)
  q.pole(i,.048,.903,1.789,.012,gold,metal,.013,7)
  for(let y of [1.448,2.021,2.61])q.pole(i,.395,y-.061,.066,.021,gold,metal,.02,6)
 }
 for(let i of [-1,1]){
  const p=q.sub(i*2.46,.219)
  p.box(0,1.998,0,2.409,.043,.353,gold,metal)
  p.box(0,1.975,.136,2.377,.014,.057,0xffe6b5,M.GLOW)
  for(let [j,x]of [-.82,-.39,.31,.794].entries())
   planter(p.sub(x,.001,0,2.023),r.pick([0xdcaea6,white,0x2b3632,0x8e9c95]),l,r,.838+.297*cos(x+2.016*j),j===0)
  taps(q.sub(i*1.902,.284,0,.921),l)
  const v=p.sub(.486*i,-.029,0,.921)
  for(let k=0;k<10;k++){
   const x=(k-4.5)*.108
   rocks(v.sub(x,.189),l,k<5?.096:.123)
   rocks(v.sub(x,.086),l,k<5?.096:.123)
   if(l===2&&k%3!==1)goblet(v.sub(x,-.029),1)
  }
  // Inverted stems hang by their feet from the underslung rails.
  for(let j=0;j<6;j++){
   if(j===1||j===2)continue
   const u=q.sub(i*(1.387+.385*j),.173,0,1.376)
   for(let s of pair)u.box(s*.061,-.016,0,.067,.014,.296,0xba965b,metal)
   if(l===2)for(let k=0;k<2;k++){
    const w=u.sub(0,.118*k-.029)
    w.pole(0,0,-.009,.004,.038,glassWall(4.1),78,.037,10)
    w.pole(0,0,-.084,.077,.0034,glassWall(7.1),78,.0033,6,false)
    vessel(w,0,-.171,0,.085,.092,.085,glassWall(1.33),78,[[.848,0],[1,.495],[.831,.761],[.321,.943],[.09,1]],10,1,false)
    w.pole(0,0,-.172,.002,.0364,steel,chrome,.0369,10,false)
   }
  }
 }
 q.box(0,1.419,.228,7.38,.047,.364,gold,metal)
 q.box(0,1.423,.213,7.368,.059,.292,0xa99768,metal)
 q.box(0,1.388,.219,7.34,.021,.14,0xffedc2,M.GLOW)
 bottles(q.sub(0,.223,0,1.454),l,r,71)
 // The mirror runs down to the counter. Keep the sightline across the
 // lower shelf open, with only glasses and a tray at the coffee end.
 for(let s of pair){
  const t=q.sub(s*.837,.239,0,.921)
  t.box(0,.004,.047,.471,.009,.324,0x614f3a,metal)
  for(let j=0;j<4;j++)for(let k=0;k<2;k++)
   rocks(t.sub(.103*(j-1.5),.108*k-.006,0,.009),l,j===1?.088:.123,.039,.043)
 }
 q.pipe([-3.687,1.493,.416],[3.687,1.493,.416],.009,0xcca551,metal)
}

function sink(p){
 p.box(0,.929,0,.78,.026,.481,steel,chrome)
 p.box(-.144,.945,0,.385,.016,.347,0x44433c,metal)
 p.box(-.145,.955,0,.324,.014,.284,steel,chrome)
 p.pipe([-.161,.949,-.188],[-.16,1.237,-.186],.011,steel,chrome)
 p.pipe([-.16,1.238,-.186],[-.16,1.244,.024],.011,steel,chrome)
 p.pipe([-.16,1.248,.026],[-.16,1.181,.026],.013,steel,chrome)
 for(let j=0;j<12;j++)p.box(.096+j*.021,.954,0,.009,.004,.38,iron,metal)
}
function counter(f,l,r){
 const q=f.sub(182.467,70.001)
 const x0=-7.014,x1=7.254,X=(x0+x1)*.5,W=x1-x0
 q.box(X,.503,-.141,W,.998,.634,0x603917,wood)
 q.box(X,1.036,-.039,W+.126,.061,.742,stone,M.TERRAZZO)
 for(let d of pair)q.box(d<0?x0:x1,.536,-.146,.046,.923,.657,oak,wood)
 if(!l)return
 const n=29
 q.box(X,.063,.149,W,.108,.095,0x674225,wood)
 for(let i=0;i<n;i++){
  const x=x0+W*(i+.5)/n
  q.box(x,.547,.181,W/n-.008,.869,.041,tint(oak,r.b(.929,1.092)),wood)
  q.box(x,.97,.193,W/n-.068,.041,.063,0x8c491e,wood)
 }
 q.pipe([x0+.355,.245,.386],[1.313,.245,.386],.017,gold,metal,.017,12)
 for(let i=0;i<7;i++)q.box(x0+.563+i*1.286,.244,.292,.042,.031,.2,gold,metal)
 mixingStation(f,l)
 for(let x of [176.819,180.274,182.081])sink(f.sub(x,69.229))
 for(let x of [176.173,179.475,183.311]){
  const p=f.sub(x,69.856,0,1.067)
  p.box(0,.005,0,.676,.008,.299,0x37342d,metal)
  for(let j=0;j<3;j++){
   const t=p.sub((j-1)*.123,.029*cos(j),0,.01)
   t.pole(0,0,.002,.169,.051,steel,chrome,.034,9)
   t.pole(0,0,.002,.009,.053,steel,metal,.051,9,false)
  }
  if(l===2)for(let j=0;j<2;j++)rocks(p.sub(.229,.135*j-.069,0,.01),l,.11)
 }
 // Small bowls of citrus, herbs and the garnish tray.
 const p=f.sub(175.737,70.073,0,1.068)
 vessel(p,0,0,0,.328,.132,.328,china,clay,undefined,12)
 for(let i=0;i<9;i++){
  const a=2.38*i
  p.ball(.093*cos(a),.11+i*.005,.095*sin(a),.046,
   r.pick([0x486d29,0xee9811,0xd77309,0xeec20c]),clay,.044,.045,6)
 }
 p.ball(0,.168,0,.057,0xe3af2d,clay,.05,.05,7)
 planter(p.sub(.317,-.024),0x334326,l,r,.778)
 for(let x of [184.083,188.969])carafe(f.sub(x,70.036,0,1.067))
 const v=f.sub(185.777,70.043,0,1.068)
 for(let i=0;i<8;i++){
  const t=v.sub(.154*i,0)
  t.pole(0,0,.001,.119,.063,china,clay,.069,8)
  t.pole(0,0,.118,.007,.065,r.pick([0xbe4547,0x777c32,0xe7ba39,0x749646]),clay,.061,7)
  t.pipe([0,.027,.003],[0,.196,.078],.006,steel,chrome)
 }
}
function scullery(q,l){
 q.box(0,.488,0,1.818,.961,.618,oak,wood)
 q.box(0,.993,.01,1.878,.064,.677,stone,M.TERRAZZO)
 if(!l)return
 q.box(0,.069,.311,1.776,.113,.066,0x694321,wood)
 for(let i=0;i<4;i++){
  const x=(i-1.5)*.433
  q.box(x,.513,.317,.426,.768,.055,teak,wood)
  q.box(x+.157,.681,.347,.067,.031,.038,gold,metal)
 }
 for(let i=0;i<3;i++){
  const h=1.03+.019*i
  q.box(-.546,h,.004,.433,.018,.373,white,M.FABRIC)
 }
 carafe(q.sub(.116,0,0,1.027))
 carafe(q.sub(.243,.121,0,1.027))
 if(l===2)for(let i=0;i<5;i++)rocks(q.sub(-.027,.046*(i-2),0,1.028),1,.118,.022,.023)
}
function host(f,l,r){
 const p=f.sub(welcome.x,welcome.z,pi/2)
 const h=welcome.w
 p.box(0,.457,0,h-.064,.908,.617,oak,wood)
 p.box(0,.994,.007,h,.067,welcome.d,stone,M.TERRAZZO)
 p.box(0,.942,.002,h-.051,.063,.669,teak,maple)
 p.box(0,.089,.299,h-.104,.109,.068,0x6e4829,wood)
 for(let i=-1;i<=1;i++){
  p.box(i*.473,.509,.313,.464,.763,.046,teak,maple)
  p.box(i*.473+.131,.792,.351,.098,.02,.045,gold,metal)
 }
 if(l){
  const t=p.sub(.406,.083,.011,1.029)
  for(let i=0;i<7;i++){
   const a=t.sub(.011*cos(7*i),.004*cos(3*i),.039*cos(i),.017*i)
   a.box(0,.007,0,.224,.015,.292,i%3===1?0x777c5c:0x164747,wood)
   a.front(0,.007,.148,.216,.008,white,M.FABRIC)
  }
 }
 const s=p.sub(-.154,.003,0,1.028)
 s.box(0,.009,0,.238,.016,.251,iron,metal)
 s.box(0,.166,-.092,.05,.287,.059,iron,metal)
 s.box(0,.241,-.062,.386,.258,.027,0x212223,metal)
 s.front(0,.24,-.047,.353,.224,0xf9f3df,M.GLOW)
 for(let i=0;i<6;i++){
  s.front(-.081,.175+.021*i,-.045,.114,.006,0x20514d)
  s.front(.069,.175+.021*i,-.045,.076+.04*cos(i),.009,0x7b8472)
 }
 s.front(0,.312,-.045,.317,.04,0x2d6262)
 planter(p.sub(-.601,-.035,0,1.03),0xe4cfaf,l,r,1.171,true)
 station(f.sub(pantry.x,pantry.z,pi/2),l,r)
}
// The sideboard facing the double doors has an open bay with two low
// shelves, a short tile upstand, drinking glasses and a planted ledge.
function station(p,l,r){
 const W=pantry.w,D=pantry.d
 const birch=0xd6a368,beech=0xbd8045
 p.box(0,.049,0,W-.089,.096,D-.147,beech,maple)
 p.box(0,.467,-.218,W-.034,.746,.184,birch,wood)
 p.box(0,.921,-.016,W-.048,.159,D-.064,beech,maple)
 p.box(0,1.031,0,W,.062,D,stone,M.TERRAZZO)
 p.box(0,1.149,-.202,W-.021,.179,.115,stone,M.TERRAZZO)
 p.box(0,1.236,-.194,W-.018,.049,.223,birch,maple)
 for(const s of pair){
  p.box(s*.486,.501,0,.513,.804,D-.096,birch,maple)
  p.box(s*.495,.47,.293,.498,.712,.059,tint(birch,s<0?.914:.975),maple)
  p.box(s*.241,.469,.086,.026,.744,D-.273,beech,maple)
  p.box(s*.734,.487,.003,.031,.797,D-.074,birch,wood)
 }
 p.box(0,.123,.069,.49,.041,D-.18,birch,maple)
 p.box(0,.468,.071,.486,.032,D-.184,birch,maple)
 if(!l)return
 for(let i=-1;i<=1;i++){
  const a=p.sub(i*.489,0)
  a.box(0,.915,.305,.483,.155,.052,tint(birch,i===0?.963:1.016),maple)
  for(const s of pair)a.box(s*.061,.922,.354,.01,.011,.056,0x916b44,M.METAL)
  a.pipe([-.067,.923,.378],[.067,.923,.378],.006,0xe2bd89,chrome,.006,7)
 }
 // Handholds on the end cupboards, low translucent bin and dish towels.
 for(let s of pair){
  p.pole(s*.313,.371,.601,.159,.006,gold,metal,.006,6)
  for(let y of [.618,.742])p.box(s*.313,y,.343,.013,.014,.061,gold,metal)
 }
 p.box(0,.227,.091,.391,.151,.329,0xc5c8c3,M.GLAZE)
 p.box(0,.305,.092,.405,.021,.341,0x8d96a0,M.METAL)
 p.box(0,.273,.267,.102,.032,.024,iron,metal)
 for(let j=0;j<5;j++){
  p.box(.014*cos(j),.336+.015*j,.083,.261,.016,.277,j===3?0xb9c3bd:white,M.FABRIC)
 }
 for(let i of [-1,1]){
  const count=i===1?6:10
  for(let j=0;j<count;j++){
   let t=p.sub(.109*i+.002*sin(j*4.73),.158+.002*sin(j),0,.483+.022*j)
   t.pole(0,0,0,.03,.066,china,clay,.089,l===2?16:8)
   t.pole(0,0,.026,.007,.094,white,clay,.093,l===2?16:8)
  }
 }
 const top=p.sub(0,.117,0,1.064)
 for(let j=0;j<4;j++)for(let i=0;i<3;i++){
  const cup=top.sub(.234+j*.104,.117-i*.093)
  rocks(cup,l,.107,.033,.039)
  if(j>0&&l===2)rocks(cup.sub(0,0,0,.107),l,.081,.034,.039)
 }
 for(let j=-1;j<=1;j++){
  const t=top.sub(-.246+.197*j,.049,0)
  t.box(0,.016,0,.179,.028,.199,0x48473f,metal)
  if(l===2)for(let i=0;i<7;i++){
   t.pipe([i*.019-.064,.034,-.067],[i*.019-.071,.039,.099],.005,i%3?gold:steel,chrome,.008,6)
  }
 }
 for(let j=-2;j<=2;j++){
  const stem=p.sub(j*.277,-.161,0,1.261)
  if(j===2)planter(stem,0xbc633e,l,r,1.061,false)
  else planter(stem,j%2?0x96775b:0x51412a,l,r,.722+(j+2)*.055,true)
 }
}
function rail(f,l){
 const q=f.sub(171.893,69.549,-pi/2)
 q.box(0,1.004,0,5.429,.069,.49,stone,M.TERRAZZO)
 if(!l)return
 q.pipe([-2.443,.265,.275],[2.446,.265,.275],.015,gold,metal,.015,10)
 for(let i=-2;i<=2;i++){
  const p=q.sub(i*1.317,0)
  p.box(0,.263,.142,.033,.026,.282,gold,metal)
  p.box(0,.483,0,.043,.973,.035,gold,metal)
  p.beam([0,.637,0],[0,.959,.226],.021,.029,gold,metal)
  if(l===2)goblet(p.sub(-.222,.044,0,1.04),1,i===0?0xe4c589:0,.171)
 }
}
export function wildBar(f,l){
 const r=rng(17719)
 f.box(180.677,1.405,66.332,18.343,2.831,.361,white,wash)
 f.box(180.719,1.09,66.641,18.167,2.181,.263,0xede3ce,wash)
 f.box(173.135,.091,66.799,3.152,.179,.064,teak,wood)
 f.box(173.177,1.074,66.824,1.091,2.146,.092,0x114844,wood)
 f.box(173.168,1.031,66.884,.924,2.043,.073,0x235c54,wood)
 f.box(173.531,1.034,66.912,.051,.191,.104,gold,metal)
 tigerWall(f,l)
 backBar(f,l,r)
 kitchen(f,l)
 side(f,l,r)
 counter(f,l,r)
 host(f,l,r)
 scullery(f.sub(189.448,71.321,pi/2),l)
 rail(f,l)
}
