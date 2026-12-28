// Family-style service at Taste. Each diner has their own rice bowl,
// with the shared tureens, platters and little hot pots in the middle.
import {M,TAU,pi,sin,cos,tint,rng} from './palette.js'
import {vessel} from './ceramic.js'
import {glassWall} from './stemware.js'
import {tableH} from './university423Plan.js'

const bowl=0xf5eee0,blue=0x244177,soy=0x482819,silver=0xbdb9ac
const porcelain=M.GLAZE,rice=0xfff2ce,black=0x312925,broth=0xbf4c19
const aubergine=0x4f213a,lime=0x97a638,ochre=0x975729
const herbs=[0xb7c566,0x62983d,0x3a662f,0x548f2a,0x38631b]
const chilis=[0xa5180f,0xbb2710,0x991707,0xcf320c,0x60180a]
const profile=[[.449,0,.831],[.456,.084,.851],[.758,.329],
 [.931,.681],[1,.987],[.961,1],[.881,.794,.851],[.524,.226,.826],[.312,.175]]
const flat=[[.606,0,.799],[.762,.143],[.992,.854],[1,.971],[.962,1],[.746,.417],[.641,.378]]
function scatter(q,l,r,y,w,h,n){
 if(l!==2)return
 for(let i=0;i<n;i++){
  const a=r()*TAU,d=.93*Math.sqrt(r()),z=h*sin(a)*d,x=w*cos(a)*d
  const p=q.sub(x,z,r()*TAU,y+r.b(-.002,.003))
  const white=r()<.205
  const c=white?0xf8e4a8:r.pick(herbs),u=white?.0062:r.b(.008,.021)
  p.b.tri(p.p(-u,0,0),p.p(0,.003,.006),p.p(u,.001,-.003),c,M.MATTE)
  p.b.tri(p.p(-u,0,0),p.p(u,.001,-.003),p.p(-.002,.005,-.01),tint(c,.845),M.MATTE)
 }
}
function riceBowl(q,l,r){
 vessel(q,0,.002,0,.163,.114,.163,bowl,porcelain,profile,l===2?14:9)
 q.pole(0,0,.087,.008,.076,blue,porcelain,.078,14,false)
 q.pole(0,0,.109,.027,.078,rice,M.MATTE,.042,12)
 if(l!==2)return
 for(let i=0;i<20;i++){
  let t=TAU*i/20,d=i%3?.053*r():.068
  const v=q.sub(d*cos(t),d*sin(t),t*4+.05)
  v.flat(0,.138-.57*Math.max(0,d-.042),0,.0038,r.b(.006,.011),r.pick([0xf9f3dd,0xffffec,0xe6c798]),M.MATTE)
 }
}
function tumbler(q,l){
 const liquor=0xaf6220,glass=0xaeaa93
 q.pole(0,0,0,.006,.032,glass,M.CHROME,.033,8)
 q.pole(0,0,.006,.079,.033,liquor,porcelain,.035,10)
 q.pole(0,0,.085,.005,.034,0xe39747,porcelain,.033,9)
 if(l===2)q.pole(0,0,.006,.107,.035,glassWall(1.95),78,.037,10,false)
 q.pole(0,0,.113,.004,.037,0xd8d7c8,M.CHROME,.038,10,false)
}
function teapot(q,l){
 q.pole(0,0,.002,.019,.067,silver,M.CHROME,.078,12)
 q.ball(0,.082,0,.093,0x9b5618,porcelain,.077,.093,12)
 q.pole(0,0,.127,.028,.067,silver,M.CHROME,.062,12)
 q.pole(0,0,.157,.019,.064,black,porcelain,.017,12)
 q.ball(0,.186,0,.017,black,porcelain,.019,.017,8)
 q.pipe([.067,.071,0],[.106,.086,0],.026,0xb6a887,M.CHROME,.019,7)
 q.pipe([.106,.086,0],[.139,.154,0],.019,silver,M.CHROME,.014,7)
 if(l!==2)return
 q.ball(0,.084,0,.096,glassWall(3.15),78,.086,.096,13)
 const p=i=>[-.063-.067*cos(i*pi/8),.09+.057*sin(i*pi/8),0]
 for(let j=-4;j<4;j++)q.pipe(p(j),p(j+1),.008,black,porcelain,.009,6)
}
function sideDish(q,l,r,k){
 // Red-braised chicken with dried chiles, garlic eggplant and slices
 // of glossy tea-smoked duck on shallow white oblong dishes.
 vessel(q,0,0,0,.381,.038,.234,bowl,porcelain,flat,l===2?19:10,.634)
 q.pole(0,0,.016,.007,.094,k===1?0x904520:0xac4813,porcelain,.093,12)
 if(k===3){
  // Overlapping triangular cuts of scallion pancake.
  for(let i=0;i<7;i++){
   let p=q.sub(-.094+i*.032,(i%2?1:-1)*.02,.114*sin(i),.033+i*.006)
   const a=i%2?-1:1,c=tint(0xd78f45,r.b(.874,1.154))
   const A=h=>p.p(-.058,h,.049*a),B=h=>p.p(.061,h,.065*a),C=h=>p.p(.009,h,-.124*a)
   p.b.tri(A(.016),B(.016),C(.016),c,M.MATTE,[0,1,0])
   p.b.quad(A(0),B(0),B(.016),A(.016),0xbe742e,M.MATTE)
   p.b.quad(C(0),B(0),B(.016),C(.016),0xa4642c,M.MATTE)
   p.b.quad(A(0),C(0),C(.016),A(.016),0xb77135,M.MATTE)
   scatter(p,l,r,.017,.036,.031,6)
  }
  return
 }
 if(k===4){
  // Smashed cucumber, red pepper, garlic.
  for(let i=0;i<19;i++){
   const a=TAU*r(),d=r()**.62
   const p=q.sub(.122*d*cos(a),.058*d*sin(a),r()*pi,.038+r()*.017+.027*(1-d))
   const c=r.pick([0xc1cb67,0xb4c759,0x879d31])
   p.box(0,0,0,.057,.034,.027,c,porcelain,31)
   p.box(.001,.018,-.009,.055,.012,.011,0x3a6e28,porcelain,31)
   if(l===2)p.flat(0,.026,0,.019,.012,i%5?0xedcf71:0xc52212,M.MATTE)
  }
  scatter(q,l,r,.101,.094,.053,10)
  return
 }
 if(k===2){
  for(let j=-4;j<=4;j++){
   const p=q.sub(.028*j,.011*sin(j),-.238+r.b(-.114,.141))
   p.box(.001,.045,0,.028,.035,.131,0xc27b46,M.MATTE,31)
   p.box(-.003,.068,0,.026,.015,.125,tint(0x9a3e11,r.b(.847,1.231)),porcelain,31)
   if(l===2)p.flat(.007,.076,-.013,.004,.068,0xe18f47,porcelain)
  }
  scatter(q,l,r,.079,.112,.058,12)
  return
 }
 const amount=l===2?24:10
 for(let i=0;i<amount;i++){
  const a=r()*TAU,t=Math.sqrt(r())
  const p=q.sub(t*.126*cos(a),t*.063*sin(a),a+1.372)
  const y=r.b(.034,.046)+.017*(1-t)
  if(k===1){
   p.box(0,y,0,.059,.029,.024,r.pick([0x85472e,0x9f6726,0x714331]),porcelain)
   p.box(.001,y+.016,.002,.051,.009,.02,aubergine,porcelain,31)
  }else p.ball(0,y,0,.021,tint(ochre,r.b(.751,1.359)),porcelain,.015,.024,5)
 }
 if(l===2)for(let j=0;j<14;j++){
  let a=r()*TAU,t=r()*1.088
  const p=q.sub(t*.127*cos(a),t*.063*sin(a),r()*pi,.063+.012*(1-t))
  const c=r.pick(k?herbs:chilis)
  p.pipe([-.021,.003,0],[.001,0,.004],.004,c,porcelain,.007,5)
  p.pipe([.001,0,.004],[.017,.006,-.004],.007,c,porcelain,.004,5)
 }
 scatter(q,l,r,.078,.148,.082,18)
}
function skewers(q,l,r){
 vessel(q,0,.002,0,.356,.119,.356,bowl,porcelain,profile,l===2?19:10)
 q.pole(0,0,.047,.059,.138,blue,porcelain,.177,18,false)
 q.pole(0,0,.097,.01,.162,0xa22c0d,porcelain,.167,18)
 if(l!==2)return
 for(let i=0;i<19;i++){
  const t=i*TAU/19
  q.sub(-sin(t)*.16,cos(t)*.16,t).disk(0,.082,.003,.012,.013,bowl,porcelain,6)
 }
 for(let j=0;j<15;j++){
  const a=TAU*r(),d=r.b(.034,.122),t=q.sub(d*cos(a),d*sin(a),a,.095)
  t.pipe([0,0,0],[-d*.777,r.b(.253,.36),r.b(-.04,.049)],.002,0xf1cf85,M.MAPLE,.003,5)
  for(let i=0;i<2;i++){
   const c=i?0x9a4f24:0xc78b37
   t.box(-i*d*.105,.022+.027*i,0,.019,.026,.038,tint(c,r.b(.693,1.52)),porcelain,31)
  }
 }
 for(let j=0;j<5;j++){
  const t=q.sub(.134*cos(j),.134*sin(j),j,.124)
  t.pipe([0,0,.001],[.007,.006,.017],.036,lime,porcelain,.033,8)
 }
 scatter(q,l,r,.109,.151,.117,25)
}
function chilliFish(q,l,r,burner){
 const steel=M.CHROME,pan=burner?0x433530:bowl
 let h=0
 if(burner){
  q.pole(0,0,.001,.029,.112,black,M.METAL,.114,14)
  q.pole(0,0,.029,.022,.036,0xb33c0e,M.GLOW,.022,8)
  for(let i=0;i<3;i++){
   let a=i*TAU/3
   q.pole(cos(a)*.091,sin(a)*.091,.027,.081,.008,silver,steel,.009,6)
  }
  h=.096
 }
 const p=q.sub(0,0,0,h)
 vessel(p,0,0,0,.355,.116,.323,pan,burner?M.METAL:porcelain,profile,l===2?19:9)
 p.pole(0,0,.088,.009,.146,burner?broth:0xbb851f,porcelain,.145,16)
 for(let s of [-1,1]){
  if(burner){
   p.pipe([s*.144,.086,.046],[s*.199,.139,.046],.007,silver,steel)
   p.pipe([s*.199,.139,.046],[s*.199,.139,-.046],.007,silver,steel)
   p.pipe([s*.199,.139,-.046],[s*.144,.086,-.046],.007,silver,steel)
  }else p.ball(s*.158,.093,0,.045,bowl,porcelain,.014,.051,7)
 }
 if(l!==2)return
 for(let j=0;j<19;j++){
  const a=r()*TAU,d=r.b(.023,.113)
  const t=p.sub(d*cos(a),d*sin(a),r()*pi,.11+r.b(-.014,.012))
  if(j%2)t.ball(0,0,0,.032,burner?0xc47638:0xe4c487,porcelain,.013,.014,6)
  else t.pipe([-.029,.004,0],[.015,.013,-.008],.006,r.pick(chilis),porcelain,.009,5)
 }
 scatter(p,l,r,.129,.117,.102,32)
}

export function center(q,l,party,key){
 if(!l)return
 const occupied=party.filter(v=>v).length
 if(!occupied)return
 const t=q.sub(0,0,0,tableH+.003),r=rng(533+key*61)
 if(party.some(n=>n>0)){
  if(key===2||key===13)skewers(t,l,r)
  else chilliFish(t,l,r,key%2===0)
  for(let s of [-1,1])sideDish(t.sub(s*.432,r.b(-.006,.008),r.b(-.049,.042)),l,r,(key+(s===1?key%2+2:0))%5)
 }else{
  teapot(t.sub(.14,.039,r.b(-.8,.546)),l)
  t.box(-.066,.018,-.024,.182,.044,.102,0x483227,M.PLANK)
  t.box(-.067,.053,-.022,.157,.059,.092,bowl,M.FABRIC,31)
 }
}
export function place423(p,n,key,l){
 if(!l)return
 const t=p.sub(0,.424,0,tableH+.004)
 const r=rng(711+key*163),w=0xe1d8c6
 if(n>0){
  const tray=t.sub(.015,.024)
  tray.flat(0,.002,0,.433,.294,0x282321,M.FABRIC)
  riceBowl(t.sub(0,0,0,.005),l,r)
  const small=t.sub(-.148,.06)
  small.pole(0,0,.006,.026,.039,black,porcelain,.061,10)
  small.pole(0,0,.031,.004,.056,soy,porcelain,.054,10)
  tumbler(t.sub(.161,.029),l)
  if(l===2){
   t.box(-.138,.013,-.052,.157,.019,.052,w,M.FABRIC,31)
   t.ball(-.176,.027,-.046,.027,bowl,porcelain,.009,.017,6)
   t.box(-.128,.028,-.046,.089,.011,.013,bowl,porcelain)
  }
 }else{
  if(n)tumbler(t.sub(.176,.047),l)
  if(!n&&r()<.55)return
  const v=t.sub(.011,.012,r.b(-.04,.056))
  v.box(0,.005,0,.183,.009,.061,w,M.FABRIC,31)
  for(let j of [-1,1])v.box(.016,.013,.009*j,.226,.006,.006,0x542714,M.PLANK)
  if(l===2)v.box(.01,.017,0,.061,.009,.031,0xa22014,M.FABRIC)
 }
}
