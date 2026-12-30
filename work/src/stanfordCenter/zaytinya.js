import {pi,M,cos,sin} from '../palette.js'
import {sign} from '../atlas.js'
import {casement} from '../stanfordMall/lease.js'
import {letters} from '../stanfordMall/shopfront.js'
import {lamp} from '../stanfordMall/retail.js'
import {install} from './structures.js'
import {meals,tableBlock} from './dining.js'
import {shell,shopDoor,pane,sides,visit} from './promenade.js'
import {edge} from './leases.js'
import {cover} from './via.js'
import {mezze as u} from './eePlan.js'
import {mezze as sharedPlates,oakChair,diningRoom} from './mezzeRoom.js'
import {pendants} from './mezzeLight.js'
import {counter} from './mezzeBar.js'
import {oliveTree} from './hummus.js'

const q=u.q,H=4.69,P=pi*.5,white=0xf0e7da,oak=0xd4b48b,ash=0xbb8c64
const chalk=0xe6d7c4,midnight=0x192542,brass=0xb88d52,iron=0x3b342b,sun=0xffe5aa
const rib=0xcfbca1,cream=0xfff7e2,roof=7.616
const side=i=>edge(q,u.p,i)
function arcade(p,_,l){
 const w=23.55,h=H+.024
 p.box(0,h/2,-.208,w,h,.404,chalk,M.STUCCO)
 p.box(0,.598,.03,w,1.195,.088,ash,M.MAPLE)
 p.box(0,1.169,.074,w,.052,.111,brass,M.METAL)
 p.box(0,H-.764,.121,w,.452,.451,white,M.STUCCO)
 p.box(0,H-.51,.209,w,.068,.447,sun,M.GLOW)
 for(let j=0;j<9;j++){
  const x=j*2.429-9.873
  p.arch(x,1.17,.083,1.924,2.49,ash,M.MAPLE,22)
  p.arch(x,1.232,.089,1.818,2.36,sun,M.GLOW,21)
  p.arch(x,1.293,.096,1.739,2.223,0xe6dfcd,M.MIRROR,20)
  if(!l||j%2===1)continue
  const f=p.sub(x+1.232,.178)
  f.box(0,2.111,0,.101,1.347,.151,iron,M.METAL)
  for(let s of sides){
   f.pipe([0,2.537,.061],[.82*s,2.537,1.069],.018,iron,M.METAL,.017,5)
   f.pole(s*.82,1.069,2.219,.338,.014,iron,M.METAL,.014,5)
   f.pole(s*.82,1.069,2.198,.119,.324,iron,M.METAL,.083,16)
   f.pole(s*.82,1.069,2.19,.017,.281,sun,M.GLOW,.284,18)
  }
 }
}
function diningCeiling(p,_,l){
 for(let j=0;j<7;j++){
  const x=2.481+3.193*j
  const d=x>14.6?12.252:15.636
  p.box(x,H-.073,-15.642+d/2,.148,.181,d,oak,M.MAPLE)
  for(let s of sides)p.box(x+s*.088,H-.046,-15.642+d/2,.035,.042,d,sun,M.GLOW)
  p.flat(x+.819,.011,-7.761,.058,15.371,iron,M.STONE)
 }
 p.flat(11.812,.014,-11.746,23.437,.047,iron,M.STONE)
 p.flat(11.812,.014,-6.473,23.437,.054,iron,M.STONE)
 const t=p.sub(23.589,-7.786,P)
 t.box(0,H/2,-.143,15.739,H,.241,0xe3cfb0,M.FABRIC)
 if(l)for(let i=-74;i<=74;i++){
  const v=i%2===0
  t.box(.104*i,H/2,v?.051:.091,.102,H,.106,v?0xd1bea5:0xe4d3b9,M.FABRIC)
 }
 t.box(0,H-.087,.148,15.809,.142,.083,cream,M.STUCCO)
 t.box(0,H-.176,.176,15.641,.026,.043,sun,M.GLOW)
}
export function zaytinya(plan){
 const skip=[8,9,10,11,12,13,14]
 shell(plan,u,{height:H,ceiling:chalk,paving:M.STRIP_OAK,finish:0xcfac85,scale:1.817,skip})
 cover(plan,u,H,roof,white,M.STUCCO,skip)
 exterior(plan)
 counter(plan)
 diningRoom(plan,H)
 pendants(plan,H)
 const a=q.sub(11.814,-15.836)
 install(plan,a,arcade,null,12.359)
 tableBlock(plan,u,a,23.618,.294)
 install(plan,q,diningCeiling,null,28.76)
 tableBlock(plan,u,q.sub(23.594,-7.836),.376,15.763)
 visit(plan,u,[[9.417,-3.246,1.06,44,white],[19.739,-11.399,3.821,45,white]])
}

function entry(p,_,l){
 const x=u.entry,r=u.width*.5
 pane(p,-.021,3.921,roof,white,.068,3.833,.433,M.STUCCO)
 pane(p,-.023,x-r,3.834,white,.068,0,.501,M.STUCCO)
 pane(p,x+r,3.935,3.834,white,.068,0,.501,M.STUCCO)
 shopDoor(p,u,l,3.848,ash,-.326,brass,3.06)
 for(let s of sides){
  const v=x+1.412*s
  p.box(v,2.256,.092,.136,.541,.103,iron,M.METAL)
  p.ball(v,2.288,.269,.124,cream,M.GLOW,.138,.124,13)
  for(let j=-1;j<=1;j++)p.pole(v,.269,2.279+.071*j,.014,.144,brass,M.METAL,.14,11)
 }
 p.box(1.981,roof,-.117,3.942,.098,.519,ash,M.METAL)
 sign(p,x,3.318,-.215,.519,.156,'1400',white,'Avenir Next',650,5)
}
function facade(p,_,l){
 const w=u.w
 pane(p,0,w,roof,white,.036,4.114,.384,M.STUCCO)
 pane(p,0,3.819,4.114,white,.036,0,.346,M.STUCCO)
 pane(p,14.271,w,4.114,white,.036,0,.443,M.STUCCO)
 casement(p,l,3.82,14.272,.236,4.117,7,ash,-.123,.131,3.111,.317,.055)
 pane(p,3.819,14.271,.244,white,.032)
 p.box(w*.5,roof,-.177,w+.062,.05,.459,ash,M.METAL)
 // The window onto the paseo remains behind the wood bench.
 for(let i=0;i<8;i++){
  const x=3.811+1.496*i
  p.box(x,2.077,-.026,.117,4.093,.291,ash,M.MAPLE)
 }
}
function blade(p,j,l){
 const w=side(j).len
 pane(p,-.049,w+.067,8.895,rib,.026,0,.403,M.LIMESTONE)
 p.box(w*.5,8.892,-.094,w+.154,.074,.443,ash,M.METAL)
 p.front(w*.5,4.433,.035,w+.058,8.855,rib,M.FLUTED_METAL,[0,0,Math.round(w/.079),8.886])
 if(j!==12)return
 p.box(3.983,7.584,.119,5.618,.081,.196,iron,M.METAL)
 letters(p,3.99,7.985,.056,5.045,.581,'ZAYTINYA',cream,'Avenir Next',482,15,true,.096)
 letters(p,5.936,7.727,.248,1.363,.109,'BY JOSÉ ANDRÉS',cream,'Avenir Next',616,4,true,.047)
}
function terraceWall(f,j,l){
 const w=side(j).len
 if(j===8){
  pane(f,-.046,w+.127,roof,chalk,.048)
 }else{
  pane(f,0,w,roof,white,.035,4.347)
  if(j===10){
   pane(f,0,.357,4.348,white,.035)
   pane(f,w-.401,w,4.348,white,.035)
   pane(f,.348,w-.396,.117,white,.034)
   casement(f,l,.347,w-.396,.117,4.35,5,iron,-.097,.126,3.197,.379,.072)
  }else pane(f,-.061,w+.092,4.353,white,.026)
 }
 f.box(w*.5,roof,-.131,w+.036,.1,.387,ash,M.METAL)
}
function parasol(p,_,l){
 const r=1.06
 p.box(0,.512,0,1.194,1.024,.544,oak,M.MAPLE)
 p.box(0,1.034,0,1.214,.055,.563,white,M.LIMESTONE)
 p.pole(0,-.085,0,2.687,.023,ash,M.MAPLE,.02,7)
 p.pole(0,-.085,2.667,.124,.058,brass,M.METAL,.051,9)
 const v=(i,y)=>p.p(r*sin(i*pi/4),y,r*cos(i*pi/4)-.085)
 for(let i=0;i<8;i++){
  p.b.tri(p.p(0,2.721,-.085),v(i,2.356),v(i+1,2.356),midnight,M.FABRIC)
  p.b.tri(p.p(0,2.714,-.085),v(i+1,2.347),v(i,2.347),midnight,M.FABRIC)
  p.b.quad(v(i,2.218),v(i+1,2.218),v(i+1,2.356),v(i,2.356),midnight,M.FABRIC)
  p.b.tube(v(i,2.223),v(i+1,2.223),.018,.018,cream,M.FABRIC,5)
  if(l){
   p.b.tube(v(i,2.293),p.p(0,2.607,-.085),.013,.013,ash,M.MAPLE,5)
   const f=p.sub(0,-.085,-(i+.5)*pi/4)
   sign(f,0,2.291,.991,.601,.064,'ZAYTINYA',white,'Avenir Next',543,6)
  }
 }
 if(l)for(let i=-11;i<=11;i++)p.box(i*.049,.516,.277,.023,.964,.023,ash,M.MAPLE)
}
function pergola(p,w,l){
 for(let z of [.161,4.488])p.box(0,4.539,z,w,.307,.191,white,M.METAL)
 for(let x of [-w*.5+.106,0,w*.5-.106]){
  p.box(x,2.227,4.517,.218,4.552,.219,white,M.METAL)
  p.box(x,4.537,2.314,.217,.294,4.541,white,M.METAL)
  p.box(x,2.628,4.658,.418,.061,.218,brass,M.METAL)
  for(let v of [-.167,0,.167])p.pole(x+v,4.713,2.343,.501,.037,cream,M.GLOW,.037,6)
 }
 for(let i=-22;i<=22;i++)p.box(i*.302,4.473,2.231,.071,.179,4.456,0xc69967,M.MAPLE)
 for(let j of [-1,0,1]){
  const x=j*4.463
  p.box(x,3.931,2.84,1.937,.218,.432,iron,M.METAL)
  p.box(x,3.821,2.84,1.874,.019,.377,0xae6332,M.METAL)
  for(let s of sides)p.box(x+s*.788,4.18,2.838,.033,.451,.052,iron,M.METAL)
  if(l)for(let s of sides)p.box(x,3.798,2.841+s*.068,1.743,.022,.024,0xf88f53,M.GLOW)
 }
}
function baluster(f,w,l){
 f.box(0,.121,0,w,.243,.193,white,M.STUCCO)
 f.box(0,.877,0,w,.107,.194,cream,M.STUCCO)
 const n=Math.ceil(w/.432)
 for(let j=0;j<=n;j++){
  const x=(j/n-.5)*w
  f.box(x,.53,0,.053,.599,.112,white,M.STUCCO)
  if(j&&l)for(let h of [.388,.68])for(let s of sides){
   const a=[x-.048,h,0],b=[x-.5*w/n,h+s*.124,0],c=[x-w/n+.038,h,0]
   f.beam(a,b,.057,.091,white,M.STUCCO);f.beam(b,c,.057,.091,white,M.STUCCO)
  }
 }
}
function patio(plan){
 const a=q.sub(-3.621,-11.118,P)
 install(plan,a,pergola,13.774,8.661)
 for(let x of [-6.781,0,6.781])tableBlock(plan,u,a.sub(x,4.511),.232,.236)
 for(let [x,z,b,w]of [[-3.386,4.513,0,6.558],[2.642,4.513,0,5.054],[-6.781,2.816,P,3.37],[6.764,4.277,P,.337]]){
  const p=a.sub(x,z,b)
  install(plan,p,baluster,w,w*.5+.302)
  tableBlock(plan,u,p,w,.185)
 }
 const rows=[]
 for(let j=0;j<7;j++){
  const k=[[33,28,23,22],[0,0],[29,27,0,0],[0,0],[0,0,0,0],[32,31],[25,38,30,32]][j]
  rows.push([j<3?-4.737:-5.316,-16.764+1.739*j,P,j%2?.824:1.326,k])
 }
 meals(plan,u,rows,{place:oakChair,dish:sharedPlates,wood:ash})
 for(let [x,z,h]of [[-5.751,-3.384,1.042],[-5.287,-2.716,.894],[-4.688,-3.392,1.238],[-.926,-.559,.788],[-7.389,-18.443,1.099],[-5.293,-18.786,1.131]]){
  const f=q.sub(x,z)
  install(plan,f,(p,k,l)=>oliveTree(p,l,k),h,1.026)
  tableBlock(plan,u,f,.694,.694)
 }
 const host=q.sub(-3.151,-3.011,.297)
 install(plan,host,parasol,null,1.218)
 tableBlock(plan,u,host,1.217,.609)
 visit(plan,u,[[-1.921,-3.171,2.413,44,midnight],[-6.932,-10.442,.247,45,white]])
}
function exterior(plan){
 install(plan,side(14),entry,null,5.119)
 install(plan,q,facade,null,34.447)
 for(let j of [12,13])install(plan,side(j),blade,j,side(j).len+.336)
 for(let j of [8,9,10,11])install(plan,side(j),terraceWall,j,side(j).len+.34)
 install(plan,side(7),(p,_,l)=>{
  const w=side(7).len
  pane(p,-.021,w,roof,chalk,.074,0,.227,M.STUCCO)
  for(let x of [4.519,19.972]){
   p.box(x,1.221,.1,1.336,2.442,.091,iron,M.METAL)
   p.box(x,1.214,.182,1.243,2.39,.084,ash,M.METAL)
   p.box(x-.454,1.122,.249,.197,.071,.083,cream,M.METAL)
   p.box(x,2.978,.273,.384,.097,.392,brass,M.METAL)
   p.box(x,2.918,.249,.283,.038,.247,sun,M.GLOW)
  }
 },null,24.4)
 patio(plan)
 lamp(plan,q,1.301,-1.982,3.449,1.151)
}
