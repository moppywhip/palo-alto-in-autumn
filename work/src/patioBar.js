// Dark wood counter, brass rail, polished towers and the wells against
// the back bar. Coordinates of a seat are shared with the long slab.
import {M,pi,sin,rng} from './palette.js'
import {pic,textFit} from './atlas.js'
import {tablet} from './display.js'
import {bar412} from './patioPlan.js'
import {drink} from './patioService.js'

const wood=M.PLANK,steel=M.METAL,chrome=M.CHROME,cloth=M.FABRIC
const dark=0x38201a,oak=0x8a4d29,cedar=0x6b3220,brass=0xb2965f,silver=0xc9c4b8
const black=0x201f22,mat=0x262628,cream=0xffe2a1
function drinksMenu(){
 return pic('412 chalk',231,281,(g,w,h)=>{
  const r=rng(52171)
  g.fillStyle='#1c2222';g.fillRect(0,0,w,h)
  for(let i=0;i<532;i++){
   g.fillStyle=r.pick(['#efe5cc1b','#eed5af16','#1014192a'])
   g.fillRect(w*r(),h*r(),r.b(4,15),r.b(.6,2.1))
  }
  textFit(g,'The Patio',w/2,27,191,33,'Script',700,'#ffc057',6)
  textFit(g,'HAPPY HOUR',w/2,63,190,24,'Narrow',725,'#fff9d7',6)
  g.fillStyle='#4fb7b0';g.fillRect(21,86,w-42,2)
  for(let [j,name]of ['SLIDER AND FRIES','BLACK BEAN QUESADILLA','BASKET OF TOTS','HOUSEMADE CHIPS','SAUSAGE SAMPLER'].entries()){
   textFit(g,name,w/2,107+22*j,186,13,'Narrow',600,'#ffeeda',3)
  }
  g.fillStyle='#ffd36e';g.fillRect(22,218,w-44,2)
  textFit(g,'PATIO MARGARITA',w/2,241,166,13,'Narrow',680,'#c8eee1',5)
  textFit(g,'412  EMERSON',w/2,263,139,11,'Sans',400,'#fdce90',8)
 })
}
function card(){
 return pic('412 menu',129,199,(g,w,h)=>{
  g.fillStyle='#73251e';g.fillRect(0,0,w,h)
  textFit(g,'THE PATIO',w/2,16,101,14,'Fraunces',600,'#f6dfac',5)
  for(let [i,name]of ['PATIO WINGS','HOUSE SALAD','THE PATIO BURGER','BAJA FISH TACOS','PAN SEARED SALMON'].entries()){
   textFit(g,name,w/2,41+29*i,101,8,'Sans',600,'#fff9ea',3)
   g.fillStyle='#e6be96'
   for(let k=0;k<4;k++)g.fillRect(15+(k%3)*4,49+29*i+k*3.13,99-8*(k%3),1.12)
  }
  textFit(g,'PALO ALTO',w/2,187,92,7,'Narrow',500,'#f2d4a3',9)
 })
}

const amber=[0xb36924,0x255d3e,0x8b4d2a,0xb69767,0x3e2118,0xc18942,0x87a6ad,0x66412d,0x486544]
const wraps=[0xddbc79,0x53161c,0x4e3125,0xe9d6a9,0xb3522d,0xe5dac6,0x2a2828]
function bottle(q,x,z,y,r,l,i){
 const h=r.b(.19,.284),w=r.b(.033,.047),c=r.pick(amber),d=w*(i%2?.418:.331)
 q.pole(x,z,y,h*.667,w,c,chrome,w,l===2?6:4,false)
 if(l===2){
  q.pole(x,z,y+h*.671,h*.174,w,c,chrome,d,6,false)
  q.pole(x,z,y+h*.843,h*.155,d,c,chrome,d,6,false)
  q.pole(x,z,y+h-.014,.026,d+.003,i%2?brass:black,steel,d+.004,6)
 }else q.pole(x,z,y+h*.637,h*.366,w,c,chrome,d,4)
 q.front(x,y+h*.388,z+w+.001,w*1.513,h*.308,r.pick(wraps),cloth)
 if(l===2)q.front(x,y+h*.367,z+w+.002,w*1.216,h*.061,i%3===2?0xeeded2:0x582821,cloth)
}
export function cubby(q,l,i,w){
 const r=rng(5104+i)
 q.box(0,1.546,-.098,w,.991,.123,dark,wood)
 q.box(0,1.493,-.023,w-.046,.992,.044,0x6a4b37,chrome)
 for(let j=0;j<3;j++){
  const y=.983+.332*j
  q.box(0,y,.095,w,.04,.241,cedar,wood)
  q.box(0,y-.009,.214,w+.007,.048,.033,oak,wood)
  q.box(0,y+.018,.174,w-.073,.016,.018,0x5f9de2,M.GLOW)
  const N=(l===2?14:8)-((i+j)%3)
  let u=w-.196
  for(let k=0;k<N;k++){
   if(r()<.155)continue
   bottle(q,(k/(N-1)-.5)*u,r.b(.071,.147),y+.021,r,l,i+j+k)
  }
 }
}
function tower(t,l,count){
 let w=(count-1)*.138
 t.box(0,.007,.1,w+.263,.016,.332,0x999b97,chrome)
 t.box(0,.016,.107,w+.188,.01,.231,mat,steel)
 t.pipe([-w*.5-.082,.338,0],[w*.5+.089,.338,0],.067,brass,chrome,.067,10)
 for(let s of [-1,1]){
  const x=.39*s*w
  t.pole(x,0,.006,.334,.049,brass,chrome,.048,10)
  t.pole(x,0,.019,.035,.074,brass,chrome,.065,9)
 }
 for(let i=0;i<count;i++){
  const x=(i-(count-1)/2)*.138,h=.481+.09*sin(i*1.51),c=[0xc97834,0x7c2b23,0x234d36,0x39384d,0xb58a32,0x34302d,0xb23831][i]
  t.pipe([x,.331,.032],[x,.344,.087],.024,silver,chrome,.021,7)
  t.pipe([x,.334,.087],[x,.294,.138],.019,silver,chrome,.015,7)
  t.pole(x,.078,.345,h-.345,.016,c,wood,.023,7)
  t.box(x,h+.043,.079,.046,.107,.047,c,wood)
  if(l===2){
   t.front(x,h+.05,.104,.039,.062,0xeee0b3,cloth)
   t.front(x,h+.057,.106,.029,.018,0x673125,wood)
   t.box(x,h+.098,.078,.05,.012,.052,brass,chrome)
  }
 }
}
export function shortTaps(t,l){tower(t,l,4)}
export function station(f,l,i){
 f.box(0,1.232,0,.989,2.459,.332,0x572b1d,wood)
 f.box(0,1.36,.169,.812,1.362,.049,black,steel)
 f.front(0,1.355,.196,.783,1.302,0xb7a68e,M.GLASS)
 for(let h of [1.079,1.427,1.754])f.box(0,h,.196,.803,.02,.161,0x978869,steel)
 for(let j=0;j<5;j++)for(let a=0;a<3;a++){
  const v=f.sub((j-2)*.146,.202,0,.811+a*.336)
  if(i){
   v.pole(0,0,0,.214,.035,0xb1a16f,chrome,.029,7)
   v.pole(0,0,.215,.067,.016,0x8a7051,steel,.013,6)
  }else drink(v,l,j,false)
 }
 f.box(.421,1.487,.216,.024,.457,.11,silver,chrome)
 f.box(0,2.234,.136,.723,.191,.08,0xf8c979,M.GLOW)
}
export function longBar(f,l){
 const a=bar412,W=a.end-a.start,z=(a.start+a.end)*.5
 const q=f.sub(a.u,-z,pi/2),D=1.881
 q.box(0,.511,-.482,W-.172,1.033,.741,cedar,wood)
 q.box(0,1.027,-.374,W,.091,.813,oak,wood)
 q.box(0,1.063,-.371,W+.041,.02,.786,0x90502a,wood)
 q.box(0,1.021,.006,W+.057,.091,.097,0x693318,wood)
 q.box(0,.924,-.016,W-.185,.021,.051,0xffab44,M.GLOW)
 q.box(0,.138,-.084,W-.132,.264,.146,dark,wood)
 for(let s of [-1,1]){
  q.box(s*(W*.5-.121),.561,-.998,.159,.975,1.731,dark,wood)
  q.box(s*(W*.5-.059),1.013,-1.288,.123,.06,1.29,cedar,wood)
 }
 const back=q.sub(0,-D)
 back.box(0,.471,.09,W-.132,.927,.386,0x272a30,steel)
 back.box(0,.951,.074,W-.172,.062,.523,0x756959,steel)
 back.box(0,2.081,.081,W+.054,.118,.449,oak,wood)
 back.box(0,2.971,.126,W+.091,.184,.497,dark,wood)
 back.box(0,3.094,.061,W+.103,.049,.444,0xffcc6d,M.GLOW)
 if(!l)return
 const n=14
 for(let i=0;i<n;i++){
  const t=q.sub((i-(n-1)/2)*(W-.169)/n,-.115)
  t.box(0,.58,.035,.885,.613,.035,0x8c4d28,wood)
  t.box(0,.572,.059,.793,.515,.029,cedar,wood)
  t.box(-.458,.543,.043,.036,.801,.06,0x542b16,wood)
  if(i%2===0)t.box(0,.247,.171,.038,.052,.211,brass,chrome)
 }
 q.pipe([-.5*W,.249,.159],[.5*W,.249,.159],.026,brass,chrome,.026,9)
 for(let j=0;j<=6;j++){
  const x=(j-3)*(W-.136)/6
  back.box(x,1.984,.095,.108,2.11,.274,cedar,wood)
  if(j===6)continue
  const u=x+(W-.136)/12
  cubby(back.sub(u,.024),l,j,2.134)
  if(j%2===0){
   const t=back.sub(u,.243)
   t.box(0,.474,.093,2.104,.765,.093,mat,steel)
   for(let i=0;i<3;i++){
    let x=.663*(i-1)
    t.front(x,.474,.147,.631,.701,0x554d47,chrome)
    t.box(x,.768,.165,.307,.021,.076,silver,chrome)
   }
  }
 }
 for(let i of [-1,1]){
  const t=q.sub(3.427*i,-.598,pi,1.074)
  tower(t,l,i<0?7:6)
  const drop=q.sub(i*5.8,-.467,pi,1.073)
  tablet(drop,0,0,0,l,2)
  drop.box(.262,.103,0,.151,.204,.177,mat,steel)
  drop.box(.264,.212,.022,.124,.018,.027,0xddd7bf,cloth)
 }
 for(let i of [-5.971,-3.881,-1.717,.745,3.037,5.255]){
  if(i>0&&i<5)continue
  const p=q.sub(i,-.34,0,1.072)
  p.box(0,.121,0,.173,.251,.031,0x512d19,wood)
  p.front(0,.123,.017,.151,.234,0xffedda,M.SIGN,card())
  p.box(0,.024,0,.209,.038,.138,0x51321c,wood)
 }
 const chalk=q.sub(.174,-1.492,0,1.48)
 chalk.box(0,0,0,.852,1.048,.092,0x493424,wood)
 chalk.front(0,0,.051,.779,.959,0xfff7e4,M.SIGN,drinksMenu())
 for(let i=0;i<4;i++){
  let p=q.sub(-5.027+3.401*i,-.292,0,2.467)
  p.pole(0,0,.147,.732,.011,black,steel,.011,6)
  p.pole(0,0,.057,.202,.113,0x39414a,steel,.024,10,false)
  p.pole(0,0,.013,.117,.144,0x35414b,steel,.092,12,false)
  p.pole(0,0,.012,.011,.142,cream,M.GLOW,.142,12)
  p.ball(0,0,0,.04,cream,M.GLOW,.071,.04,6)
 }
}
