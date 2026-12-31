// The cream, sloped cases leave a work aisle behind the scales.
// Facing into the store are the butcher, deli and kitchen counters.
import {M,pi,rng,tint} from './palette.js'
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
function stock(q,l,w,k){
 const R=rng(816+k*942),n=names[k].length,d=w/n
 for(let i=0;i<n;i++){
  const p=q.sub((i+.5-n/2)*d,0)
  const c=trays[k][i]
  p.box(0,.759,.042,d-.027,.179,.827,white,M.GLAZE,31)
  p.box(0,.839,.048,d-.051,.071,.769,c,M.MATTE,31)
  if(l===2){
   for(let j=0;j<7;j++){
    const u=(j%3-1)*d*.261+R.b(-.026,.014),z=Math.floor(j/3)*.218-.194
    if(i%3===0)p.ball(u,.891,z,d*.137,tint(c,R.b(.816,1.178)),M.MATTE,.042,.147,4)
    else p.sub(u,z,R.b(-.135,.164)).box(0,.892,0,d*.22,R.b(.058,.096),.216,tint(c,R.b(.827,1.132)),M.MATTE,31)
   }
   if(i%2&&k===0)p.flat(0,.947,.015,d*.112,.539,0xe7bf98)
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
 scaleHead(q.sub(.279*w,-.082),l,1.357)
 for(let j=0;j<6;j++){
  const x=(j-3)*w*.113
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
