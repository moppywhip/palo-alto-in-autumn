import {pi,M,rng,sin} from '../palette.js'
import {sign} from '../atlas.js'
import {glass} from '../display.js'
import {sides,furnishing,visit} from './promenade.js'
import {diningSeat} from '../benches.js'
import {steak as u,top as H} from './flemingPlan.js'
const P=pi/2,brass=0xc3a179,walnut=0x5a372a,cherry=0x8d4e34,ivory=0xebe2d4
const iron=0x302926,satin=0x9b9792,stone=0x302c29,fire=0xffb462,stem=0xebddc8
function vintage(q,l,c,foil,k=1){
 q.pole(0,0,0,.216*k,.043,c,M.GLAZE,.041,l===2?9:6)
 q.pole(0,0,.214*k,.054*k,.041,c,M.GLAZE,.014,7)
 q.pole(0,0,.267*k,.078*k,.015,c,M.GLAZE,.014,5)
 q.pole(0,0,.319*k,.032*k,.017,foil,M.METAL,.015,6)
 if(l===2){
  q.pole(0,0,.057*k,.085*k,.044,ivory,M.MATTE,.043,8)
  q.box(0,.097*k,.044,.037,.027,.004,foil,M.METAL)
 }
}
function wineWall(p,l,w,d,mode){
 const r=rng(p.x+2410.46)
 const h=mode===1?3.961:3.277,base=mode===1?.361:1.103
 p.box(0,base*.5,0,w,base,d,walnut,M.MAPLE)
 p.box(0,h*.5,-d*.5+.052,w,h,.107,iron,M.METAL)
 for(let s of sides)p.box(s*(w*.5-.041),h*.5,0,.083,h,d,walnut,M.MAPLE)
 p.box(0,h,0,w+.037,.118,d+.047,brass,M.METAL)
 const n=mode===1?4:3,m=Math.floor(w/.146)
 for(let j=0;j<n;j++){
  const y=base+j*(h-base)/n,f=p.sub(0,0,0,y)
  f.box(0,0,0,w,.065,d,iron,M.STONE)
  f.box(0,.074,-.053,w-.211,.11,d*.452,0xffd198,M.GLOW)
  if(mode===1)f.box(0,.484,0,w-.116,.037,d-.021,satin,M.METAL)
  if(!l)continue
  const tones=[0x2d3321,0x463023,0x4b201b,0x202b29,0x483d20]
  for(let k=0;k<m;k++){
   const c=tones[(j+Math.floor(k/7))%tones.length]
   const x=1.02*(w-.35)*((k+.5)/m-.5)
   if(r()<.092)continue
   vintage(f.sub(x,.098,r.b(-.371,.283),.041),l,c,k%4?0x962e26:brass,r.b(.897,1.106))
   if(mode===1){
    f.pipe([x,.588,-.149],[x,.592,.103],.055,c,M.GLAZE,.054,7)
    f.pipe([x,.592,.104],[x,.596,.171],.049,c,M.GLAZE,.023,7)
    f.pipe([x,.596,.164],[x,.596,.211],.023,brass,M.METAL,.022,7)
   }
  }
 }
 if(mode===1){
  const n=Math.round(w/1.011)
  for(let j=0;j<n;j++){
   let f=p.sub(((j+.5)/n-.5)*w,0)
   glass(f,0,w/n-.023,base,h,d*.484,.278)
   f.box(w/n*.5-.018,(base+h)*.5,d*.49,.041,h-base,.042,iron,M.METAL)
   f.box(w/n*.5-.111,1.31,d*.527,.028,.792,.089,brass,M.METAL)
  }
 }else{
  p.box(0,1.038,.25,w,.121,d-.17,stone,M.STONE)
  const x=w*.5
  for(let s of sides)p.box(s*(x-.536),3.819,0,1.047,.982,d,cherry,M.MAPLE)
  p.box(0,3.814,-.113,w-1.093,.963,.091,iron,M.METAL)
  logo(p,w-1.535)
 }
}
function logo(p,w){
 sign(p,0,3.911,-.036,w*.787,.361,'Fleming’s',ivory,'Snell Roundhand',757,-1)
 sign(p,0,3.587,-.034,w*.452,.092,'WINE BAR',brass,'Baskerville',643,9)
}
function bar(p,l,w,d,k){
 p.box(0,.104,0,w-.184,.207,d-.158,iron,M.METAL)
 p.box(0,.541,0,w-.228,.792,d-.164,cherry,M.MAPLE)
 p.box(0,.957,0,w,.138,d,stone,M.STONE)
 p.box(0,1.037,0,w,.029,d-.029,satin,M.METAL)
 const n=Math.floor(w/.776)
 for(let j=0;j<n;j++){
  const x=w*((j+.5)/n-.5)
  p.box(x,.498,d*.5-.081,w/n-.171,.583,.014,walnut,M.MAPLE)
  if(!l)continue
  if(k&&j%3===1)vintage(p.sub(x,.077,.227,1.054),l,0x303923,0x7c3736)
  if(k&&j%2===0){
   const f=p.sub(x,.224,.172,1.053)
   f.box(0,.021,0,.226,.032,.188,ivory,M.MATTE)
   f.pole(.152,0,0,.149,.039,brass,M.METAL,.044,9)
   f.pole(.152,0,.147,.011,.044,stem,M.GLAZE,.04,9)
  }
 }
 if(k)p.pipe([.103-w*.5,.237,d*.5+.147],[w*.5-.103,.237,d*.5+.147],.027,brass,M.CHROME,.026,10)
 else{
  logo(p.sub(0,d*.5,0,-3.313),w*.904)
  p.box(0,.538,d*.5-.055,w-.292,.573,.058,iron,M.METAL)
  p.box(-.227,1.247,-.091,.088,.358,.062,iron,M.METAL)
  p.box(-.227,1.411,-.063,.429,.321,.062,iron,M.METAL)
  p.box(.354,1.094,-.063,.312,.073,.413,ivory,M.MATTE)
 }
}
function chair(q,l,w,d){
 q.pole(0,0,0,.058,.208,iron,M.METAL,.193,12)
 q.pole(0,0,.046,.623,.031,brass,M.METAL,.037,8)
 q.pole(0,0,.594,.072,.081,iron,M.METAL,.217,9)
 q.pole(0,0,.662,.069,.227,walnut,M.FABRIC,.224,14)
 q.pole(0,0,.203,.033,.182,iron,M.METAL,.177,12)
 for(let s of sides){
  q.pipe([s*.169,.657,-.139],[s*.171,1.122,-.241],.021,iron,M.METAL,.023,6)
  q.box(.211*s,.239,.211,.026,.042,.076,satin,M.METAL)
 }
 q.box(0,1.056,-.218,.394,.256,.088,walnut,M.FABRIC)
}
function grill(q,l,w,d,hood){
 q.box(0,.437,0,w,.876,d-.066,satin,M.METAL)
 q.box(0,.911,0,w,.084,d,iron,M.STONE)
 if(hood){
  q.box(0,H-.51,0,w-.469,1.023,.963,satin,M.METAL)
  q.box(0,H-1.339,0,w,.691,d+.472,satin,M.METAL)
  q.box(0,H-1.711,0,w-.091,.063,d+.328,iron,M.METAL)
  const n=Math.round(w/.676)
  for(let i=0;i<n;i++){
   const p=q.sub(w*((i+.5)/n-.5),0)
   p.box(0,H-1.736,.394,.426,.06,.137,0xffdea9,M.GLOW)
   p.box(0,.543,d*.5-.028,.558,.423,.07,iron,M.METAL)
   p.box(0,.783,d*.5,.553,.043,.057,brass,M.METAL)
   if(!l)continue
   p.box(0,.976,0,.637,.052,.581,0x703c22,M.METAL)
   for(let j=-4;j<=4;j++)p.box(j*.069,1.008,0,.027,.033,.614,iron,M.METAL)
   for(let s of sides){
    p.disk(s*.174,.769,d*.5+.068,.041,.042,0xae4b28,M.METAL,8)
    p.pole(.122*s,-.054,1.027,.071,.116,0x62321a,M.MATTE,.106,8)
    p.box(s*.167,.989,.054,.011,.013,.416,fire,M.GLOW)
   }
  }
 }else{
  for(const s of sides)q.box((w/2-.089)*s,1.356,0,.066,.841,.048,satin,M.METAL)
  q.box(0,1.798,0,w,.091,d*.826,satin,M.METAL)
  q.box(0,1.739,0,w-.292,.037,.111,0xffd692,M.GLOW)
  const n=Math.floor(w/.501)
  for(let j=0;j<n;j++){
   let p=q.sub(w*((j+.5)/n-.5),.058*sin(j))
   for(let i=0;i<(j%3===0?3:1);i++)p.pole(0,0,.954+i*.036,.036,.116,ivory,M.GLAZE,.163,l?13:7)
  }
 }
}
function enclosure(p,l,w,d,k){
 p.box(0,2.21,0,w,4.423,d,k?walnut:0x846750,M.MAPLE)
 for(let j=0;j<6;j++){
  p.box(w*((j+.5)/6-.5),2.196,d*.5,w/6-.093,3.304,.033,k?cherry:0xb7a386,M.MAPLE)
 }
}
export function wineBar(plan){
 const put=(...a)=>furnishing(plan,u,...a)
 put(36.73,-.187,P,6.744,.909,wineWall,0)
 put(34.427,-.481,P,5.773,.742,bar,true)
 for(let i=0;i<5;i++){
  const q=put(33.321,1.938-i*1.073,-P,.47,.512,chair)
  if(i===1||i===4)plan.seat(q,22+i,{raise:.266,foot:.238,bench:true})
  else plan.nav.push(g=>diningSeat(g,q,u.name,-1,.731,.235))
 }
 put(32.209,-4.544,P,1.281,.783,bar,false)
 put(29.019,-3.898,pi,4.382,.463,wineWall,1)
 put(34.576,-10.217,0,3.551,.671,wineWall,1)
 put(11.178,-2.233,P,3.653,.924,wineWall,1)
 put(10.793,-4.261,0,6.999,.238,enclosure,1)
 put(8.993,-2.097,0,1.742,.771,bar,false)
 // Separate prep, broilers, heated service counter and the screened
 // delivery entrance. Staff can be seen working from the dining aisle.
 put(4.361,-15.204,0,8.483,.326,enclosure,1)
 put(7.639,-17.324,P,3.846,.203,enclosure,0)
 put(7.233,-11.163,P,7.602,.239,enclosure,0)
 put(4.074,-6.926,0,6.741,.263,enclosure,0)
 put(7.145,-2.181,P,3.893,.203,enclosure,1)
 put(15.637,-4.157,-P,7.416,.438,grill,false)
 put(12.314,-9.634,-P,4.719,1.066,grill,true)
 put(3.349,-14.267,0,4.681,.831,grill,false)
 put(2.895,-8.226,pi,4.691,.956,grill,false)
 put(3.491,-1.355,0,4.473,.887,grill,false)
 put(10.376,-9.632,P,4.311,1.134,grill,false)
 put(3.189,-19.862,P,4.313,1.033,grill,false)
 visit(plan,u,[
  [35.542,.289,3.083,44,ivory],[14.921,-5.175,.114,46,ivory],
  [13.386,-8.916,3.131,46,ivory],[9.372,-8.816,.072,47,ivory],
  [4.941,-9.364,1.347,47,ivory],[3.381,-13.175,-1.491,46,ivory]
 ])
}
