// The entry at 415 is on the right, behind a splayed glass return.
// Red curtains hang behind the high horizontal rail of the front window.
import {M,pi,rng,tint} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {room,glazing,entry,counter} from './display.js'
import {span} from './willowApproachCraft.js'
import {shell,shutter,units,service,downpipe,ink,enamel} from './calAshMasonry.js'
import {slope,pendant} from './calAshShop.js'
import {chair} from './calAshPatios.js'
import {crook} from './calAsh417.js'

const a=-31.189,b=-23.566,z=13.353,end=40.067,W=b-a
const apricot=0xd58c50,linen=0xede4ca,felt=0x8c2924,grape=0x6a2020,
 ash=0x292420,brown=0x63442d,braid=0x986841,honey=0xe4ba84,cream=0xe6d3ae

function french(q,l){
 const label=pic('415 bistro',478,119,(g,w,h)=>{
  textFit(g,'La',62,77,107,61,'Serif',620,'#fff',0)
  textFit(g,'B',174,61,80,94,'Serif',520,'#fff',-1)
  textFit(g,'ohème',342,76,245,67,'Serif',580,'#fff',-1)
 })
 for(let [x,y,d,c]of [[-1.344,3.835,.066,0x64372a],[-1.36,3.856,.083,0xbd372b]])
  q.front(x,y,d,3.748,.916,c,M.SIGN,label)
 for(let x of [-2.33,-.427])crook(q,l,x,4.447,.06)
}
function front(q,l){
 q.box(0,4.108,-.236,W,2.108,.533,apricot,M.STUCCO,61)
 q.box(0,5.218,-.235,W+.032,.111,.591,0xc77644,M.STUCCO,31)
 for(let [x,w] of [[-3.489,.654],[3.405,.81]])
  q.box(x,1.532,-.282,w,3.141,.597,apricot,M.STUCCO,13)
 slope(q.sub(0,.017),l,W-.171,3.351,1.623,.287,ash,'',enamel,'Serif',.293,.311)
 const p=q.sub(-.069,-.102)
 if(!l){
  p.front(0,1.521,-1.284,6.229,3.22,0x453623,M.GLASS)
  return
 }
 french(q,l)
 p.box(-1.267,.164,-.061,3.723,.325,.211,apricot,M.STUCCO,29)
 glazing(p,-1.267,3.721,.321,3.104,4,ash,l,0,1.028,.069,.286)
 const returnFrame=span(p,.593,0,1.155,-1.358)
 glazing(returnFrame,0,returnFrame.len,.243,3.104,1,ash,l,0,1.027,.062,.269)
 const side=span(p,2.573,-1.358,3.069,0)
 side.box(0,1.573,0,side.len,3.098,.132,apricot,M.STUCCO,29)
 const door=p.sub(1.864,-1.358)
 entry(door,-.147,0,1.12,2.901,ash,l,'',false,2.437,.162,true)
 glazing(door,.578,.307,.169,2.947,1,ash,l,0,2.437,.054,.246)
 sign(door,0,2.661,.068,.588,.224,'415',honey,'Sans',630,8)
 door.box(0,2.95,-.058,1.511,.254,.114,cream,M.STUCCO,13)
 door.box(0,3.066,.681,2.591,.083,1.361,0xddbf85,M.STUCCO,33)
 door.box(0,2.987,.59,.14,.079,.174,0xffe5ba,M.GLOW,47)
 const m=side.sub(0,.038)
 m.box(0,1.791,.13,1.224,1.958,.088,ash,M.PLANK,31)
 m.front(0,1.806,.186,1.163,1.804,0x402c21,M.PLANK)
 sign(m,0,2.529,.196,1.063,.209,'La Bohème',honey,'Serif',720,2)
 sign(m,0,2.276,.196,.967,.127,'MON BISTRO',0xeb6651,'Sans',600,4)
 for(let j=0;j<3;j++){
  const x=(j-1)*.331
  m.front(x,1.77,.2,.311,.633,linen,M.MATTE)
  if(l===2)for(let i=0;i<12;i++)
   m.front(x,2.018-.046*i,.204,.182+.046*(i%3),.008,brown,M.MATTE)
 }
 m.front(0,1.145,.202,1.039,.426,0x253339,M.MATTE)
 sign(m,0,1.139,.211,.919,.228,'Bon appétit',linen,'Script',480,-2)
 const hook=q.sub(3.344,.013,pi/2)
 hook.box(-.431,2.736,0,.92,.035,.053,ash,M.METAL,31)
 for(let v of [-.168,-.76])hook.pole(v,0,2.491,.241,.009,ash,M.METAL,.009,4,false)
 hook.box(-.458,2.411,0,.726,.291,.053,linen,M.MATTE)
 for(let s of [-1,1])sign(hook.sub(-.458,.03*s,s<0?pi:0),0,2.413,0,.648,.209,'La Bohème',grape,'Serif',610,0)
 dinner(p,l)
}
function wine(v,l){
 v.box(0,1.582,0,4.228,2.781,.169,ash,M.PLANK,31)
 v.front(0,1.351,.089,4.157,2.076,0x983728,M.MATTE)
 for(let k=0;k<4;k++)v.box(0,.777+.417*k,.221,4.111,.046,.324,ash,M.PLANK,31)
 for(let s of [-1,1])sign(v,1.031*s,2.56,.099,1.523,.261,s<0?'Bourgogne':'Bordeaux',linen,'Script',440,3)
 if(l===2){
  const r=rng(415)
  for(let j=-8;j<=8;j++)for(let k=0;k<3;k++){
   const x=j*.217,y=.802+k*.417
   const c=r.pick([0x253330,0x4d3624,0x3c2828,0x302525])
   v.box(x,y+.119,.27,.096,.238,.096,c,M.GLASS,31)
   v.box(x,y+.281,.274,.041,.127,.044,c,M.GLASS,23)
   v.front(x,y+.134,.321,.072,.078,linen,M.MATTE)
  }
 }
}
function dinner(p,l){
 room(p,W-.415,3.241,11.881,0xe7bc86,0xa76d48,0xe6c9a2)
 for(let x of [-2.871,-1.119,.118]){
  const n=l===2?5:1
  for(let j=0;j<n;j++)
   p.box(x+.111*(j-(n-1)/2),1.719,-.155-(j%2)*.041,n===1?.5:.123,2.71,.097,
    tint(felt,.927+.117*(j%2)),M.FABRIC,13)
 }
 const bar=p.sub(-.926,-9.33)
 counter(bar,4.517,1.143,1.065,brown,0xc79865)
 wine(bar.sub(0,-2.239),l)
 for(let [x,z]of [[-1.974,-1.126],[-1.372,-3.322],[2.066,-3.734],[-.63,-6.681]]){
  const q=p.sub(x,z)
  q.box(0,.791,0,1.314,.237,.834,linen,M.FABRIC,31)
  q.box(0,.499,0,.137,.579,.144,ash,M.METAL,15)
  for(let s of [-1,1]){
   chair(q.sub(.227,.716*s,s>0?pi:0,.159),1,braid,'weave')
   if(l===2){
    q.pole(.116,.206*s,.911,.019,.139,enamel,M.GLAZE,.14,7,'end')
    q.box(-.139,.917,.207*s,.104,.014,.192,grape,M.FABRIC,31)
   }
  }
  pendant(q,0,0,3.222,2.078,0xd0b582,.179)
 }
}
export function bistro(f,l){
 const q=shell(f,a,b,z,end,4.695,0xe3bf94)
 front(q,l)
 if(!l)return
 const rear=f.sub(-27.544,end)
 service(rear,l,-1.847,.03,0x6a5245)
 shutter(rear,l,.138,2.938,.069,2.184,.743,0x968570)
 downpipe(rear,l,3.466,4.777)
 units(f,l,4.713,[[-26.101,22.663,1.173,1.769,.641],[-25.469,31.378,1.284,2.744,1.232],
  [-28.559,38.57,2.042,.945,.691],[-29.706,32.77,1.468,1.211,.437]])
}
