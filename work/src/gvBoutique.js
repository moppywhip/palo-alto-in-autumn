// G.V. at 472. The hero side of the window is visible walking east:
// belted rose coat, climbing pairs of shoes, a hat stand and small leather
// goods, all behind the glass return on the red square-tiled platform.
import {M,pi,TAU,cos,sin,tint,rng} from './palette.js'
import {vessel} from './ceramic.js'
import {sign} from './atlas.js'
import {atPair} from './university460Plan.js'
import {gv,rail472,checkout472,salonRack} from './university468Plan.js'
import {garment,rowClothes} from './universityGarments.js'

const iron=0x292127,bronze=0x8b6038,brass=0xbf9354,gold=0xd8af70
const pearl=0xf2e7d2,cafe=0x4d3329,blush=0xd7a397,denim=0x677786,amber=0xca8a45
const plum=0x623a5b,silk=0xf9edd5,burgundy=0x772f37,straw=0xd4b16b,green=0x5d6553
const wood=M.MAPLE,fabric=M.FABRIC,metal=M.METAL,chrome=M.CHROME,sides=[-1,1]
function hat(p,l,c,ribbon,k=1){
 const w=.387*k,h=.136*k
 const profile=[[.51,0,.631],[1,.011],[.985,.067],[.63,.103],[.593,.146],
  [.572,.337],[.548,.812],[.512,.93],[.439,.992],[.235,.983],[.132,.853]]
 vessel(p,0,0,0,w,h,w*1.072,c,fabric,profile,l?17:9,.976)
 vessel(p,0,h*.102,0,w,.26*h,w*1.065,ribbon,fabric,[[.638,0],[.621,.152],[.583,1]],l?17:10)
 if(!l)return
 p.ball(-w*.231,h*.222,w*.217,w*.042,ribbon,fabric,.013,.036,7)
 p.box(-w*.226,h*.234,w*.234,w*.04,.016,.026,gold,chrome)
}
function bag(q,l,c,k=1){
 const w=.237*k,d=.092*k,h=.187*k
 vessel(q,0,0,0,w,h,d,c,M.VINYL,
  [[.872,0,.713],[.98,.067],[1,.297],[.961,.753],[.884,.921],[.879,1],[.757,.967,.71],[.596,.766,.581]],l?12:7,.451)
 q.box(0,h*.719,d*.468,w*.871,.041*k,d*.169,tint(c,.885),M.VINYL)
 q.box(0,h*.649,d*.572,w*.113,.032*k,d*.083,gold,chrome)
 for(let s of sides){
  q.ring(0,h*.923,d*.258*s,w*.251,.088*k,.009,c,M.VINYL,l?13:7)
  if(l){
   q.ball(s*.061*k,h*.862,d*.462,.008,gold,chrome,.01,.006,5)
   q.box(s*.061*k,h*.871,d*.451,.021,.048,.007,tint(c,1.192),fabric)
  }
 }
 if(l===2){
  q.box(w*.211,h*.431,d*.554,.041,.051,.004,silk,M.MATTE)
  q.front(w*.211,h*.432,d*.581,.017,.005,bronze)
 }
}
function loafer(q,l,c){
 const W=.092,D=.247,A=0x614433
 vessel(q,0,.007,0,W,.021,D,A,M.VINYL,[[.964,0],[1,.37],[.997,.84],[.968,1]],l?11:6,.719)
 vessel(q,0,.021,.034,W,.047,.178,c,M.VINYL,[[.97,0],[.986,.37],[.793,.848],[.653,1]],l?11:7,.76)
 vessel(q,0,.024,-.056,W,.064,.133,c,M.VINYL,
  [[.962,0],[.986,.419],[.883,.963],[.855,1],[.766,.953,.785],[.701,.276,.493,bronze]],l?10:6,.71)
 if(!l)return
 q.box(0,.068,.014,.091,.012,.023,tint(c,.842),M.VINYL)
 q.box(.009,.077,.021,.044,.007,.012,gold,chrome)
 q.box(0,.061,.031,.094,.014,.026,tint(c,1.222),fabric)
}
function stand(q,l,H){
 q.pole(0,0,0,.027,.077,iron,metal,.069,l?12:7)
 q.pole(0,0,.013,H-.023,.009,iron,metal,.009,8)
 q.pole(0,0,H-.029,.029,.032,bronze,metal,.042,9)
}
function earrings(q,l,c){
 q.box(0,.066,0,.113,.143,.016,c,wood)
 q.front(0,.066,.013,.091,.121,silk,M.MATTE)
 for(let s of sides){
  q.ball(.021*s,.094,.022,.008,brass,chrome,.009,.008,6)
  q.ring(.021*s,.079,.021,.011,.018,.004,brass,chrome,9,0,TAU)
  if(l)q.ball(.021*s,.051,.024,.008,green,M.GLAZE,.014,.009,6)
 }
}
function necklace(q,l){
 q.box(0,.013,0,.142,.027,.115,cafe,wood)
 vessel(q,0,.023,0,.184,.227,.116,iron,fabric,
  [[.631,0],[.74,.438],[.99,.677],[.626,.815],[.439,.931],[.476,1]],l?11:6)
 for(let i=0;i<16;i++){
  const t=i/15,x=(t-.5)*.128
  q.ball(x,.192-.095*sin(t*pi),.061,.006,t>.451&&t<.548?plum:gold,chrome,.007,.006,5)
 }
}
function feature(q,l){
 const standHere=q.sub(0,0,0,.521)
 stand(standHere,l,1.519)
 const v=q.sub(.007,.024,-.274,2.027)
 garment(v,l,blush,1.035,true,true,0xe2b7a6)
 v.pole(0,.012,-.117,.112,.053,iron,wood,.047,8)
 v.ball(0,-.022,0,.07,cafe,wood,.062,.068,9)
 hat(v.sub(0,.018,.062,.014),l,iron,0x68473b,.896)
}
function stepped(q,l){
 for(let i=0;i<3;i++){
  const y=1.086+i*.27,x=(i-1)*.288,w=.273
  q.box(x,y,.155,w,.017,.224,brass,metal)
  q.box(x,y-.023,.034,.169,.059,.068,bronze,metal)
  q.box(x,y+.019,.148,w+.012,.019,.237,pearl,wood)
  loafer(q.sub(x,.18,.644-i*.127,y+.031),l,[0x482e32,0xe2d6bb,iron][i])
 }
}
function display(q,l,s){
 const x=1.227*s,c=s<0?0x765448:0x594138
 q.box(x,.22,-.87,.698,.543,1.377,c,wood)
 q.box(x,.504,-.874,.704,.032,1.396,0xb9a289,wood,31)
 q.box(x,1.058,-1.536,.724,1.246,.051,0xd6c2a8,M.STUCCO)
 q.box(x,1.098,-1.565,.699,.033,.052,c,wood)
 if(s<0){
  feature(q.sub(-1.186,-.601),l)
  const r=q.sub(-1.613,-1.004,-pi/2)
  stepped(r,l)
  const h=q.sub(-1.109,-1.253,.098,.525)
  stand(h,l,.392)
  hat(h.sub(0,0,0,.393),l,straw,cafe,.849)
  bag(q.sub(-.912,-1.123,-.52,.529),l,plum,.928)
  earrings(q.sub(-.923,-.664,-.967,.526),l,iron)
  necklace(q.sub(-1.438,-.343,-.331,.52),l)
  loafer(q.sub(-1.209,-.388,-.93,.526),l,cafe)
 }else{
  const p=q.sub(1.197,-.775,.581,.523)
  stand(p,l,1.452)
  garment(p.sub(0,0,0,1.413),l,green,1.159,true,false,0xbdc4a5)
  p.pole(0,0,1.392,.077,.054,bronze,metal)
  p.ball(0,1.517,0,.077,pearl,M.FABRIC,.101,.072,8)
  bag(q.sub(1.229,-.378,.228,.52),l,burgundy,1.12)
  bag(q.sub(1.078,-1.201,.982,.521),l,iron)
  earrings(q.sub(.979,-.513,.476,.524),l,plum)
 }
 if(l){
  for(let i=0;i<3;i++){
   const d=q.sub(s*(.902+.081*i),-.288,0,.524)
   d.box(0,.016,0,.074,.031,.08,i===2?gold:plum,M.VINYL)
   d.ball(0,.037,0,.024,tint(gold,.894+i*.065),chrome,.007,.021,8)
  }
 }
}
const seasonal=[
 [green,0x97a192,blush,burgundy,0xb98963,pearl],
 [iron,denim,0xa8abaa,0x445f72,plum,0x362f3b],
 [0xaa763c,straw,0x955236,blush,plum,0x3c3644],
 [0x686278,0x60403b,cafe,0xb9968d,0xcdbb99,0xf2e8d0]
]
function rail(q,l,i,s){
 const z=.253,H=i===4?1.711:1.919
 q.box(0,.183,.25,2.033,.353,.494,0x885534,wood,31)
 q.box(0,.361,.249,2.051,.045,.511,0xdfb174,wood)
 for(let k of sides){
  q.box(k*.994,1.251,.056,.068,2.318,.117,cafe,wood)
  q.beam([k*.956,H+.159,.05],[k*.956,H,.289],.027,.027,brass,metal)
  q.box(k*.966,H,.161,.061,.046,.272,bronze,metal)
 }
 q.box(0,2.123,.221,2.084,.045,.433,0xc79560,wood)
 if(i===3&&s<0){
  for(let j=0;j<5;j++){
   const r=q.sub(0,0,0,.453+j*.341)
   r.box(0,0,.217,1.855,.022,.422,amber,wood)
   for(let k=-2;k<=2;k++){
    const c=seasonal[j%4][k+2]
    if(j===0||j===3){
     if(!l)continue
     for(let z of sides)loafer(r.sub(k*.336+z*.066,.262,k*.128,.017),l,c)
    }else bag(r.sub(k*.353,.221,k*.126,.018),l,c)
   }
  }
 }else{
  if(l)rowClothes(q.sub(0,z,0,H),l,314*i+s*29,1.863,seasonal[(i+(s===1?1:2))%4],false)
  else q.box(0,1.344,z,1.717,.816,.397,seasonal[i%4][3],fabric)
 }
 const r=rng(627*i+81*s)
 for(let j=-2;j<=2;j++){
  const x=j*.344+r.b(-.051,.051)
  const p=q.sub(x,.219,r.b(-.315,.241),2.149)
  if(i%2===0&&Math.abs(j)===1)hat(p,l,j===1?straw:iron,plum,.828)
  else if(l&&r()>.47)bag(p,l,seasonal[i%4][j+2])
  else{
   p.box(0,.074,0,.282,.138,.231,0xcead89,wood)
   p.box(0,.146,0,.287,.029,.242,cafe,wood)
   if(l)p.front(0,.061,.119,.11,.046,pearl)
  }
 }
}

function checkout(p,l){
 p.box(0,.46,0,1.206,.916,.529,cafe,wood)
 p.box(0,.931,0,1.293,.066,.646,0xb0784c,wood)
 p.box(0,.84,.278,1.244,.017,.013,gold,M.CHROME)
 p.box(0,.061,.264,1.25,.103,.052,0x302127,wood)
 for(let i of [-1,1]){
  p.box(i*.291,.452,.268,.542,.609,.024,0x986243,wood)
  p.box(i*.291,.45,.283,.482,.561,.018,0x845137,wood)
 }
 p.box(.186,.987,-.058,.351,.039,.262,iron,metal)
 p.box(.186,1.145,-.078,.044,.278,.058,iron,metal)
 p.box(.186,1.233,-.06,.357,.218,.031,iron,metal)
 if(!l)return
 p.sub(.188,-.079,pi).front(0,1.231,0,.322,.196,0x9fcfde,M.GLOW)
 sign(p,.175,1.241,-.041,.221,.131,'G.V.',gold,'Script',547,2)
 p.box(.245,.992,.157,.129,.049,.199,iron,metal)
 p.flat(.245,1.019,.194,.103,.086,0xa9d8ec,M.GLOW)
 for(let i=0;i<3;i++){
  p.box(-.344,1.002+.061*i,-.041,.273,.06,.239,i===1?plum:blush,M.FABRIC)
 }
 for(let i=0;i<3;i++)earrings(p.sub(-.405+.118*i,.216,0,.965),l,i===2?amber:bronze)
 p.box(.46,1.032,.002,.105,.137,.106,plum,wood)
 for(let j=-1;j<=1;j++)p.pipe([.46,1.057,.024],[.46+j*.069,1.219,.032],.006,iron,metal)
}
function changing(q,l){
 const c=0x844551
 q.front(0,1.27,-.188,2.42,2.67,0x432832,M.STUCCO)
 q.box(.066,2.41,-.048,2.316,.124,.153,0xc69a70,wood)
 q.pipe([-1.064,2.289,-.068],[1.163,2.289,-.068],.018,brass,chrome)
 const N=l?53:25
 for(let i=0;i<N;i++){
  const point=(j,k)=>q.p(-.972+2.047*j/N+.011*(j%3)*k,
   k?2.274:.02+.014*cos(j*2.313),-.053+.052*sin(j*1.862+.147*k))
  q.b.quad(point(i,0),point(i+1,0),point(i+1,1),point(i,1),tint(c,.94+.098*cos(i*1.81)),fabric)
  if(l&&i%3===1)q.ring(-.971+2.047*i/N,2.276,-.07,.015,.034,.006,bronze,metal,8,0,TAU)
 }
 for(let s of sides){
  q.box(.054+1.126*s,1.27,-.057,.153,2.586,.119,cafe,wood)
  q.box(.054+1.126*s,.103,-.038,.187,.203,.172,bronze,wood)
 }
 q.box(.013,2.41,.038,.822,.168,.039,plum,wood)
 sign(q,0,2.41,.064,.744,.102,'Fitting Room',pearl,'Fraunces',481,3)
}
function table(p,l){
 p.box(0,.081,0,.518,.158,2.261,cafe,wood,31)
 p.box(0,.453,0,.366,.683,2.061,bronze,wood,31)
 p.box(0,.813,0,.579,.067,2.401,amber,wood)
 for(let s of sides){
  const q=p.sub(s*.189,0,s*pi/2)
  for(let i=-2;i<=2;i++){
   const x=.396*i
   q.box(x,.479,.017,.359,.501,.039,tint(cafe,1.396),wood)
   if(l)q.ball(x,.622,.061,.028,brass,chrome,.024,.027,6)
  }
 }
 const r=rng(482726)
 for(let i=-3;i<=3;i++){
  const z=.319*i,n=Math.floor(r.b(3,6))
  const q=p.sub(r.b(-.014,.014),z,r.b(-.053,.053),.849)
  if(i===0){
   stand(q,l,.369)
   hat(q.sub(0,0,0,.369),l,straw,plum)
   continue
  }
  for(let j=0;j<n;j++){
   const c=seasonal[(i+4)%4][(j+(i+3)*2)%5]
   const a=q.sub(r.b(-.009,.009),0,r.b(-.026,.022),j*.043)
   if(!l)a.box(0,.022,0,.384,.041,.254,c,fabric)
   else vessel(a,0,.002,0,.389,.044,.262,c,fabric,[[.938,0,.936],[1,.31],[.992,.785],[.919,1]],13,.383)
   if(l){
    a.box(0,.026,.117,.325,.02,.03,tint(c,1.16),fabric)
    a.box(.119,.027,-.108,.091,.029,.052,tint(c,.89),fabric)
   }
   if(l===2&&j===n-1){
    a.flat(.142,.049,.038,.046,.081,pearl)
    a.flat(.144,.051,.034,.034,.004,bronze)
    const y=.054,C=tint(c,1.182)
    for(let s of sides){
     a.beam([s*.078,y,-.087],[s*.012,y,-.071],.017,.028,C,fabric)
     a.beam([s*.009,y,.034],[s*.009,y,-.061],.008,.01,C,fabric)
    }
    a.ball(.003,.066,-.027,.009,brass,chrome,.004,.008,6)
   }
  }
 }
 // Warm, translucent looking amber shade just over the little island.
 p.pole(0,0,2.224,.481,.012,cafe,metal)
 p.pole(0,0,2.186,.068,.053,brass,chrome)
 vessel(p,0,1.946,0,.444,.246,.444,0xe1b57d,fabric,
  [[1,0],[1,.073],[.581,1],[.529,1],[.949,.053,.963,pearl]],l?21:10)
 p.pole(0,0,1.963,.028,.198,0xffe1a2,M.GLOW,.161,16)
}
function mirror(f,l){
 const q=f.sub(-1.469,-11.857,-pi/2-.073)
 q.box(0,1.088,-.016,.82,1.933,.139,cafe,wood)
 q.front(0,1.102,.056,.721,1.827,0x7f7564,M.MIRROR)
 for(let i of sides){
  q.box(i*.381,1.066,.059,.043,1.887,.059,brass,metal)
  q.box(i*.377,.114,.047,.076,.217,.152,bronze,wood)
  q.box(0,1.097+i*.913,.058,.824,.042,.068,brass,metal)
 }
 if(l){
  const p=q.sub(-.041,.199)
  p.pole(0,0,.012,.262,.097,amber,wood,.143,12)
  p.pole(0,0,.257,.115,.193,burgundy,fabric,.199,13)
  p.pole(0,0,.339,.035,.198,tint(burgundy,1.127),fabric,.154,13)
  hat(p.sub(.023,0,0,.367),l,plum,iron,.838)
 }
}
export function boutique472(b,l){
 const f=atPair(b,gv)
 for(let s of sides){
  display(f,l,s)
  for(let i=0;i<(s>0?3:4);i++)rail(f.sub(s*gv.u,-rail472[i],s*pi/2),l,i,s)
 }
 const high=f.sub(gv.u,-10.824,pi/2)
 for(let i=0;i<4;i++){
  const y=1.359+i*.258
  high.box(0,y,.078,2.669,.029,.183,amber,wood)
  if(l)for(let j=-3;j<=3;j++){
   const p=high.sub(.354*j,.078,j*.056,y+.017)
   bag(p,l,seasonal[(i+j+5)%4][(j+3)%5],.756)
  }
 }
 const q=f.sub(-.176,-12.653)
 checkout(checkout472(f),l)
 changing(q,l)
 mirror(f,l)
 table(salonRack(f),l)
}
