// The cream, sloped cases leave a work aisle behind the scales.
// Facing into the store are the butcher, deli and kitchen counters.
import {M,pi,rng,tint,sin,cos} from './palette.js'
import {sign} from './atlas.js'
import {scaleHead} from './wholeFoodsCounters.js'
import {white,bronze,nickel,gray,steel,black} from './calOxfordTerracePlan.js'
import {fascia} from './calOxfordMarketPrint.js'
const enamel=0xe6debd,spruce=0x457542
const names=[
 ['BEEF','RIBEYE','STRIP','GROUND LAMB','CHICKEN','THIGH','T-BONE','GROUND BEEF','LAMB','CHOPS','BEEF KEBAB','CUTLETS'],
 ['OLIVES','HUMMUS','GREEK SALAD','TABBOULEH','LABNEH','FETA','EGGPLANT','PICKLES','BABA GHANOUSH','HALLOUMI'],
 ['FALAFEL','KEBAB','PITA','RICE','SHAWARMA','BAKLAVA','COOKIES']]
const trays=[
 [0xb85045,0xa6423d,0xd17c6b,0xbc6957,0xe4b390,0xe7bfa9,0xa4443e,0xae5142,0xb36b62,0xc8917f,0x9a462d,0xdf8779],
 [0x566839,0xe5c487,0x669638,0x637538,0xe2d7b6,0xe3d9be,0x764b33,0x879551,0xb48c64,0xf1dab4],
 [0x854a2b,0x7d4b33,0xdbad69,0xe8da94,0xae6532,0xc28941,0xbd8647]]
// Most of a tray is hidden. Model just the irregular shoulder of
// each cut above its neighbours, with an inset face and a narrow
// rim. The same section makes the tops of pastries, breads and dips.
function mound(q,a,b,c,lip,y=.926,n=8,kink=.071){
 const p=(i,r,h)=>{
  const t=i*2*pi/n,d=r*(1+sin(t*3)*kink)
  return q.p(a*d*cos(t),h,b*d*sin(t))
 }
 const cap=q.p(.008,y+.012,0),edge=tint(lip,.886)
 for(let i=0;i<n;i++){
  const t=p(i,.819,y),u=p(i+1,.819,y),v=p(i,1,y-.016),w=p(i+1,1,y-.016)
  q.b.tri(cap,u,t,c,M.MATTE)
  q.b.quad(v,t,u,w,lip,M.MATTE)
  q.b.quad(p(i,.931,.854),v,w,p(i+1,.931,.854),edge,M.MATTE)
 }
}
function bits(q,n,w,d,y,colors,R,size=.024){
 for(let i=0;i<n;i++){
  const t=q.sub(R.b(-w,w),R.b(-d,d),R.b(-pi,pi),R.b(y,y+.009))
  const r=R.b(.563,1.387)*size,c=tint(R.pick(colors),R.b(.908,1.179))
  t.b.tri(t.p(-r,-r*.44,r*.133),t.p(.376*r,.281*r,.746*r),t.p(1.293*r,-r*.31,-.283*r),c,M.MATTE)
 }
}
function meat(p,i,c,w,R){
 if(i===10){skewers(p,c,5,R);return}
 if(i===3||i===7){
  for(let j=0;j<4;j++){
   const q=p.sub((j-1.51)*w*.224,.036,R.b(-.089,.066))
   mound(q,.116,.342,c,tint(c,1.07),.931)
   for(let k=-3;k<=3;k++){
    q.pipe([k*.023,.936,-.242],[k*.023+.017,.943,.251],.011,tint(c,R.b(.87,1.307)),M.MATTE,.01,4)
   }
  }
  return
 }
 const pale=i===4||i===5
 for(let j=0;j<9;j++){
  const q=p.sub((j%3-1)*w*.277+R.b(-.014,.028),Math.floor(j/3)*.227-.197,R.b(-.221,.226))
  const col=tint(c,R.b(.818,1.147)),lip=pale?0xebd0ad:i===9?0xd59d82:0xd27e65
  const h=R.b(.907,.935)
  mound(q,R.b(.112,.142),R.b(.092,.133),col,lip,h,9,pale?.163:.095)
  if([1,6,9].includes(i)){
   q.pole(.072,-.001,h-.009,.022,.025,0xf6d3b0,M.MATTE,.027,7,'end')
   q.pole(.072,-.001,h+.013,.001,.011,0xd3a676,M.MATTE,.011,6,'end')
   q.beam([.046,h+.011,-.008],[-.051,h+.018,-.059],.008,.012,0xf2cba4,M.MATTE)
   if(i===6)q.beam([.025,h+.019,-.029],[.016,h+.019,.073],.008,.013,0xeacbad,M.MATTE)
  }
  if(!pale)bits(q,7,.087,.061,h+.011,[0xd8937f,0x7c2820],R,.009)
 }
}
function skewers(q,c,n,R){
 for(let j=0;j<n;j++){
  const p=q.sub((j-(n-1)*.5)*.146,.031,R.b(-.041,.054))
  p.pipe([0,.904,-.321],[0,.904,.396],.011,0xb68951,M.PLANK,.009,4)
  for(let k=0;k<7;k++){
   const col=tint(k===3?0x777e39:k===5?0xc83c24:c,R.b(.764,1.228))
   p.sub(R.b(-.015,.011),k*.079-.241,R.b(-.323,.264)).box(0,.914+(k%2)*.026,0,.107,R.b(.063,.096),.082,col,M.MATTE,31)
  }
 }
}
function spread(p,i,c,w,R){
 if(i===0||i===6||i===7){
  for(let j=0;j<41;j++){
   const q=p.sub(R.b(-w*.357,w*.357),R.b(-.243,.329),R.b(-.486,1.073))
   const col=tint(i===0&&R()<.34?0x39252a:c,R.b(.722,1.144))
   q.ball(0,.888,0,i===7?.028:.042,col,M.VINYL,.039,i===7?.084:.049,4)
  }
 }else if(i===2||i===3){
  bits(p,137,w*.392,.316,.885,[0x507838,0x86a340,0x978b44,0x5c793e],R,.049)
  for(let j=0;j<27;j++){
   const q=p.sub(R.b(-.208,.208),R.b(-.255,.336),R.b(-pi,pi))
   if(j%3)q.box(0,.891+j*.0008,0,.052,.034,.057,j%2?0xc34c2b:0xefe0b7,M.MATTE,31)
   else q.pole(0,0,.87,.043,.037,0x688537,M.MATTE,.046,7,'end')
  }
 }else if(i===5||i===9){
  for(let j=0;j<9;j++){
   const q=p.sub((j%3-1)*.167,Math.floor(j/3)*.205-.184,R.b(-.056,.236))
   q.box(0,.894+j*.0009,0,.153,.086,.186,tint(c,R.b(.851,1.072)),M.MATTE,31)
   bits(q,6,.071,.089,.939+j*.0009,[0xe7c18b,0xcbaa7d],R,.008)
  }
 }else{
  const q=p.sub(0,.038)
  mound(q,.232,.298,c,tint(c,1.066),.938,12)
  for(let j=0;j<16;j++){
   const a=j*.394
   q.sub(.127*cos(a),.147*sin(a),a).flat(0,.946,0,.021,.063,i===1?0xd4a53a:0x998838,M.MATTE)
  }
  bits(q,37,.112,.098,.953,[0xe0b56a,0x748645,0x658345,0x92572e],R,.021)
 }
 if(i>=1&&i<=4){
  const spoon=p.sub(-.153,-.131,-.681)
  spoon.ball(0,.951,0,.053,nickel,M.METAL,.019,.078,6)
  spoon.pipe([0,.948,0],[0,1.07,-.279],.013,steel,M.METAL,.022,5)
 }
}
function hot(p,i,c,R){
 if(i===1){skewers(p,c,4,R);return}
 if(i===3||i===4){
  bits(p,138,.292,.327,.893,i===3?[0xdcba72,0xf3d492,0xe8d7ab,0xa6a25b]:[0xaa5728,0xd18945,0x9c6235],R,i===3?.023:.051)
  return
 }
 if(i===2){
  for(let j=0;j<4;j++){
   const q=p.sub((j%2-.5)*.311,Math.floor(j/2)*.306-.134,R())
   mound(q,.166,.161,tint(c,R.b(.901,1.041)),0xc0965f,.941,10,.013)
   bits(q,21,.114,.103,.951,[0xc18939,0xa96b35],R,.012)
  }
  return
 }
 for(let j=0;j<16;j++){
  const q=p.sub((j%4-1.5)*.155,Math.floor(j/4)*.172-.229,R.b(-.092,.071))
  const col=tint(c,R.b(.806,1.158))
  if(i===5){
   q.box(0,.895,0,.148,.081,.143,col,M.MATTE,31)
   q.box(0,.937,0,.147,.011,.139,0xd69d42,M.MATTE,31)
   q.front(0,.891,.073,.144,.017,0x7f501d)
   bits(q,9,.037,.044,.946,[0x66802c,0x879145],R,.018)
  }else if(i===0){
   q.ball(0,.911,0,.063,col,M.MATTE,.061,.071,5)
   bits(q,4,.031,.019,.965,[0x658532,0xf0ce9b],R,.012)
  }else{
   mound(q,.069,.066,col,0xa16432,.914,8,.023)
   q.ball(.008,.925,0,.013,0x7a4825,M.MATTE,.008,.029,4)
  }
 }
}
function stock(q,l,w,k){
 const R=rng(816+k*942),n=names[k].length,d=w/n
 for(let i=0;i<n;i++){
  const p=q.sub((i+.5-n/2)*d,0)
  const c=trays[k][i]
  p.box(0,.759,.042,d-.027,.179,.827,nickel,M.METAL,31)
  p.box(0,.839,.048,d-.051,.071,.769,tint(c,.814),M.MATTE,31)
  for(let z of [-.345,.449])p.box(0,.867,z,d-.03,.038,.016,white,M.METAL,31)
  for(let s of [-1,1])p.box((d/2-.019)*s,.852,.043,.018,.049,.786,white,M.METAL,31)
  if(l===2){
   if(k===0)meat(p,i,c,d,R)
   if(k===1)spread(p,i,c,d,R)
   if(k===2)hot(p,i,c,R)
  }
  p.box(0,.815,.459,d-.026,.107,.021,spruce,M.METAL)
  sign(p,0,.818,.477,d*.859,.073,names[k][i],white,'Narrow',649)
 }
}
function counter(q,l,g,w,k){
 if(g){g.rect(q,0,-.883,w,3.049,.048);return}
 q.box(0,.098,0,w-.116,.182,1.007,black,M.METAL,15)
 q.box(0,.402,0,w-.028,.503,1.085,enamel,M.METAL,31)
 q.box(0,.628,0,w,.061,1.13,nickel,M.METAL,31)
 q.box(0,.422,.542,w-.062,.142,.031,gray,M.METAL)
 q.box(0,1.33,-.198,w,.053,.748,enamel,M.METAL)
 q.box(0,.979,-.529,w-.076,.729,.061,enamel,M.METAL,15)
 q.box(0,.698,.549,w-.012,.087,.069,enamel,M.METAL)
 if(!l)return
 q.box(0,1.297,.136,w-.135,.036,.061,0xffffff,M.GLOW)
 q.box(0,1.332,.181,w+.009,.059,.066,white,M.METAL)
 const edge=(x,y,z)=>q.p(x*w*.5,y,z)
 q.b.quad(edge(-1,.723,.56),edge(1,.723,.56),edge(1,1.322,.174),edge(-1,1.322,.174),0x4aff00,78)
 const n=Math.ceil(w/1.342)
 for(let j=0;j<=n;j++){
  const x=(j/n-.5)*w
  q.beam([x,.719,.562],[x,1.325,.172],.033,.031,nickel,M.METAL)
  if(!j||j===n)q.b.quad(q.p(x,.691,-.557),q.p(x,.716,.568),q.p(x,1.316,.178),q.p(x,1.32,-.559),enamel,M.METAL)
 }
 stock(q,l,w,k)
 scaleHead(q.sub(.423*w,-.082),l,1.357)
 for(let j=0;j<6;j++){
  const x=((j+.5)/names[k].length-.5)*w
  q.box(x,1.424,.027,.247,.136,.036,white,M.MATTE)
  if(l===2)sign(q,x,1.421,.051,.209,.057,names[k][j],black,'Narrow',699)
 }
 if(k===0&&l===2){
  for(let j=-1;j<=1;j++){
   const p=q.sub(j*.296-w*.327,.658,j*.049)
   p.box(0,.249,0,.255,.378,.192,j?0xcfad6c:0xe7cba2,M.MATTE,31)
   p.box(0,.453,0,.246,.054,.063,white,M.MATTE,31)
   p.front(0,.277,.099,.15,.137,0x407352)
   sign(p,0,.282,.103,.136,.063,'RICE',white,'Narrow',641)
  }
 }
}
function kitchen(q,l,w){
 const r=q.sub(0,-2.148)
 r.box(0,.494,0,w,.984,.588,nickel,M.METAL)
 r.box(0,1.004,.047,w+.033,.056,.759,white,M.METAL)
 if(!l)return
 const sink=r.sub(-w*.207,.12)
 sink.flat(0,1.035,0,.716,.398,0x837f74,M.METAL)
 sink.pole(-.021,-.244,1.032,.52,.031,nickel,M.CHROME)
 sink.pipe([-.023,1.533,-.244],[-.023,1.533,.124],.028,nickel,M.CHROME,.028,7)
 sink.pipe([-.023,1.532,.123],[-.023,1.421,.123],.033,nickel,M.CHROME,.029,7)
 r.box(.062,1.796,-.104,w*.788,.047,.448,nickel,M.METAL)
 r.box(.062,2.022,-.103,w*.736,.402,.264,0xd3cfc3,M.METAL)
 for(let x of [-.11,.29]){
  const n=r.sub(w*x,.064)
  n.box(0,1.282,0,.672,.49,.651,gray,M.METAL)
  n.box(0,1.194,.338,.568,.197,.037,black,M.METAL)
  n.box(0,1.301,.378,.548,.034,.061,nickel,M.METAL)
  for(let j=-2;j<=2;j++)n.disk(j*.106,1.421,.334,.035,.036,bronze,M.METAL,7)
 }
}
function header(q,l,w,k){
 const y=2.775
 q.box(0,3.091,-.491,w+.055,1.32,1.966,enamel,M.STUCCO,47)
 q.box(0,y,.521,w+.074,.711,.127,white,M.METAL)
 q.box(0,y-.384,.471,w+.045,.055,.284,k?0x42623a:0x883932,M.METAL)
 q.box(0,2.376,-.654,w*.769,.031,.104,0xf4edce,M.GLOW,47)
 if(l)sign(q,0,y,.592,Math.min(w,6.971),.681,fascia(k),0xffffff)
}
function checkout(r,l,g,k){
 if(g){g.rect(r,0,0,2.513,.89,.043);return}
 r.box(0,.423,0,2.457,.819,.822,0xb8ae92,M.METAL,15)
 r.box(0,.41,.416,1.643,.682,.053,0x524436,M.METAL,31)
 r.box(0,.861,0,2.537,.077,.889,nickel,M.METAL,31)
 r.box(.541,.915,0,1.186,.057,.707,black,M.MATTE,31)
 if(!l)return
 r.box(-.319,.919,0,.452,.081,.665,steel,M.METAL,31)
 r.box(-.336,.961,0,.369,.014,.328,black,M.METAL,31)
 r.flat(-.323,.97,0,.227,.054,0xbe4034)
 const p=r.sub(-.868,0,.082)
 p.box(0,1.136,0,.087,.523,.111,black,M.METAL)
 p.box(0,1.389,0,.572,.389,.069,black,M.METAL)
 p.front(0,1.391,.039,.517,.322,0xadc7ac,M.GLOW)
 sign(p,0,1.418,.042,.471,.099,'Real Produce',0x355635,'Sans',719)
 sign(p,0,1.311,.043,.415,.068,'0.00',black,'Sans',699)
 r.box(-.793,1.907,-.348,.049,2.031,.046,steel,M.METAL)
 r.box(-.791,2.732,-.332,.431,.408,.077,0x538246,M.METAL)
 sign(r,-.79,2.739,-.288,.304,.329,String(k+1),white,'Sans',702)
}
export function service(r,l,g){
 for(let [k,x]of [-7.041,-4.161,-1.281].entries())checkout(r.sub(x,-2.76,-pi/2),l,g,k)
 for(let [k,x,z,angle,w]of [[0,-4.251,-21.57,0,10.318],[1,-12.119,-9.31,-pi/2,6.107],[2,-12.113,-3.59,-pi/2,5.078]]){
  const q=r.sub(x,z,angle)
  counter(q,l,g,w,k)
  if(g)continue
  kitchen(q,l,w)
  header(q,l,w,k?k+1:0)
 }
}
