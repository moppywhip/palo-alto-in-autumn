// Front register, tiled service run and taiyaki irons in the right-hand
// leg of SomiSomi. Machines face the server from the opposite wall.
import {M,pi,TAU,cos,sin,rng,tint,round} from './palette.js'
import {silver,iron} from './millwork.js'
import {sign} from './atlas.js'
import {glass} from './display.js'
import {iceMenu,seasonal,somiType} from './varsityDessertArt.js'
import {iceBar,somiAt,grillPart} from './university436Plan.js'

const milk=0xfff8dd,stone=0xf2ebe1,dark=0x261d19,black=0x272523
const yellow=0xfbc021,butter=0xffd04b,corn=0xffce45,waffle=0xca7735
const metal=M.METAL,gloss=M.GLAZE,chrome=M.CHROME,sides=[-1,1]
const [x,d,X,D]=iceBar,h=1.019
function scaleTile(p,x,y,width,c,j,n){
 const A=p.p(x-width/2,y+.058,.036),B=p.p(x+width/2,y+.058,.036)
 const edge=i=>{
  const a=pi*i/n
  return p.p(x-width/2*cos(a),y-width/2*sin(a),.04+.018*sin(a)+j*.00035)
 }
 const a=edge(0),b=edge(n)
 p.b.quad(a,b,B,A,c,gloss)
 const mid=p.p(x,y,.041)
 for(let i=0;i<n;i++){
  const L=edge(i),U=edge(i+1)
  p.b.tri(mid,L,U,c,gloss)
  const back=v=>v.map((value,k)=>value-[p.v,0,-p.u][k]*-.012)
  p.b.quad(L,back(L),back(U),U,tint(c,.754),gloss)
 }
}
function face(q,l,width){
 const r=rng(width)
 const n=round(width/.163),w=width/n
 q.box(0,.531,-.022,width,.834,.045,0xd2cbc1,M.TILE)
 q.box(0,.071,-.037,width,.117,.038,0x322926,metal)
 if(!l)return
 for(let j=0;j<8;j++){
  const offset=j%2===1,k=offset?.5:0
  for(let i=0;i<n-(offset?1:0);i++){
   const x=w*(i+k+.5)-width/2
   const accent=(i===6&&j===4)||(i===n-5&&j===2)
   const charcoal=(j===5&&i===n-3)||(j===2&&i===1)
   const y=.201+.099*j
   scaleTile(q,x,y,w-.002,accent?yellow:charcoal?black:tint(stone,r.b(.946,1.033)),j,l===2?6:4)
  }
 }
}
function menu(q,l){
 for(let i=-1;i<=1;i++){
  const u=.847*i
  const p=q.sub(u,0,0,1.908)
  // Slight downward tilt, including the bezel and image itself.
  const P=(x,y,z)=>p.p(x,y,z+.165*y)
  p.b.quad(P(-.411,.015,.041),P(.411,.015,.041),P(.411,.813,.041),P(-.411,.813,.041),0xfff6df,M.LIT,null,iceMenu(i+1))
  p.b.quad(P(-.42,0,.034),P(.42,0,.034),P(.42,.835,.034),P(-.42,.835,.034),black,metal)
  for(let y of [0,.826])p.box(0,y,.165*y,.841,.024,.093,dark,metal)
  for(let s of sides)p.beam([s*.413,.011,0],[s*.413,.826,.135],.089,.019,black,metal)
  p.pole(0,.042,.474,.829,.026,silver,metal,.026,8)
  p.box(0,.42,-.029,.217,.188,.096,iron,metal)
  if(l){
   p.box(0,.373,-.038,.621,.366,.053,0x382f2a,metal)
   p.box(0,.426,-.051,.172,.261,.103,iron,metal)
   p.box(0,.437,-.136,.097,.643,.053,iron,metal)
   p.box(0,.776,-.058,.167,.048,.242,iron,metal)
   for(let t of [-1,1])for(let k=0;k<6;k++)p.box(t*.211,.369+k*.024,-.064,.116,.009,.013,black,metal)
   p.pipe([.073,.391,-.111],[.321,.236,-.073],.008,iron,metal)
   p.pipe([.321,.236,-.073],[.102,.788,-.107],.008,iron,metal)
  }
 }
}
function tills(p,l,guest){
 p.box(0,.022,0,.232,.034,.201,black,metal)
 p.box(0,.161,-.013,.062,.279,.053,black,metal)
 p.box(0,.115,.003,.141,.044,.068,black,metal)
 const a=(x,y,t)=>p.p(x,y,t+.137-y*.401)
 const w=guest?.159:.186
 const panel=(t,x,h,H,c,m,uv)=>p.b.quad(a(-x,h,t),a(x,h,t),a(x,H,t),a(-x,H,t),c,m,null,uv)
 panel(0,w,.166,.402,black,metal)
 panel(.014,w-.018,.186,.388,0x96acc4,M.GLOW)
 for(let s of sides)p.beam([s*w,.172,.05],[s*w,.4,-.044],.034,.027,black,metal)
 panel(-.037,w-.003,.172,.402,guest?black:stone,metal)
 if(guest){
  p.box(0,.481,-.054,.386,.164,.019,0x387187,metal)
  sign(p,0,.493,-.038,.329,.077,'ORDER HERE',milk,'Sans',900,2)
  sign(p,0,.436,-.037,.183,.023,'somisomi',yellow,'Sans',760)
  panel(.022,.103,.217,.354,0xffd07e,M.SIGN,seasonal(false))
 }else if(l){
  for(let x of [-.113,-.042,.029,.1]){
   p.box(x,.088,.133,.056,.023,.047,stone,metal)
  }
 }
}
function cups(q,n,blue=false){
 const a=blue?0x95b2c4:butter
 q.pole(0,0,0,.089+n*.011,.061,a,gloss,.072,9)
 const count=Math.min(5,n)
 for(let i=0;i<=count;i++){
  const y=.089+(n-i)*.011
  q.pole(0,0,y,.006,.076,i===0?milk:corn,gloss,.075,9)
 }
 q.pole(0,0,.095+n*.011,.002,.069,0xd89b28,M.STUCCO,.069,9)
 sign(q,0,.049,.071,.119,.024,somiType(),dark)
}
function fish(f,l,toast=1){
 const bronze=tint(waffle,toast)
 const gold=tint(0xf0a455,toast),skirt=tint(0x8c4f23,toast)
 f.ball(-.011,.014,0,.062,bronze,gloss,.038,.026,9)
 f.ball(-.029,.021,0,.043,gold,gloss,.031,.027,8)
 for(let s of sides){
  f.beam([.04,.017,0],[.078,.016+s*.023,0],.031,.018,bronze,gloss)
  const p=f.sub(0,0,s<0?pi:0)
  p.disk(-s*.046,.03,.026,.006,.006,skirt,gloss,7)
  if(l===2){
   p.disk(-s*.047,.032,.027,.0021,.0021,gold,gloss,5)
   for(let i=0;i<3;i++)p.ring(s*(.008+i*.009),.017,.024-i*.003,.007,.014,.0013,skirt,gloss,5,-1.34,1.431)
  }
 }
}
function sundae(p,l,i){
 cups(p,1)
 const c=[0xd2b4ea,0xffda70,0xffedca,0xacc682][i]
 for(let j=0;j<6;j++){
  const r=.075-j*.009
  p.ball(.008*cos(j*2.266),.103+j*.017,0,r,j%2?c:milk,gloss,.019,r,l===2?10:7)
 }
 p.pole(.006,0,.195,.027,.019,milk,gloss,.003,7)
 if(l)fish(p.sub(.031,-.053,1.173,.117),l)
}
function checkout(f,l){
 const W=X-x,wF=f.sub((x+X)/2,-d)
 // The charcoal upper slab turns the same corner as the screen guard.
 for(let [i,p,w]of [[0,wF,W],[1,f.sub(X,-(d+D)/2,-pi/2),D-d]]){
  face(p,l,w)
  p.box(0,.529-i*.003,-.326,w-.006,.848,.609,0xcac3b8,M.STONE)
  p.box(0,.956-i*.005,-.313,w+.017,.113,.746,0x554536,M.STONE)
  p.box(0,h-.017-i*.002,-.304,w+.029,.034,.779,dark,gloss)
  p.box(0,.932-i*.007,.044,w+.016,.031,.129,0xb7a994,metal)
 }
 const q=wF.sub(0,0,0,h)
 menu(wF.sub(-.067,-.401),l)
 tills(q.sub(-.872,-.221,-.099),l,true)
 tills(q.sub(.536,-.367,pi+.099),l,false)
 q.box(.537,.206,-.243,.372,.324,.028,stone,gloss)
 q.box(.536,.1,-.147,.157,.183,.063,stone,metal)
 q.box(.052,.041,-.134,.154,.068,.149,black,metal)
 const reader=q.sub(.052,-.05)
 reader.box(0,.136,.002,.128,.137,.039,dark,metal)
 reader.front(0,.156,.026,.093,.058,0x5b8499,M.GLOW)
 q.box(1.124,.217,-.161,.239,.425,.217,black,metal)
 q.box(1.124,.228,-.047,.181,.341,.028,0x698394,gloss)
 q.box(1.124,.256,-.032,.099,.252,.007,0x92aec2,gloss)
 if(!l)return
 for(let i of [-1,0]){
  const p=q.sub(i*.208-.219,-.116,.092*i)
  p.box(0,.117,-.011,.199,.249,.019,stone,gloss)
  sign(p,0,.12,.003,.185,.231,seasonal(i===0))
  p.box(0,.007,0,.221,.014,.141,silver,metal)
 }
 const u=q.sub(.812,-.081)
 u.pole(0,0,0,.143,.041,0xf0f0de,gloss,.048,10)
 u.pole(0,0,.141,.047,.018,black,metal)
 u.box(.011,.194,0,.065,.013,.015,dark,metal)
}

function extractor(f,l){
 const [a,b]=grillPart,width=b-a
 const q=f.sub(.104,-.5*(a+b),-pi/2)
 q.box(0,2.478,0,width,.493,1.183,0xc7c4b7,metal)
 q.box(0,2.239,0,width+.033,.057,1.209,silver,metal)
 q.box(0,2.201,.005,width-.126,.021,1.121,iron,metal)
 q.box(0,2.745,.001,width+.024,.042,1.202,silver,metal)
 q.pole(.19,0,2.743,.563,.224,silver,chrome,.224,14)
 q.pole(.19,0,3.069,.043,.235,0xbab5af,metal,.235,14)
 for(let x of [-1.849,-.653,.676,1.852])for(let s of sides){
  q.box(x,2.944,s*.499,.036,.546,.043,silver,metal)
  if(l===2)for(let j=0;j<7;j++)q.front(x,2.782+j*.062,s*.499+.027,.014,.022,dark)
 }
 if(l)for(let x of [-1.261,0,1.264]){
  q.box(x,2.189,0,.979,.023,.138,0xfff9df,M.GLOW)
  for(let s of sides)for(let i=0;i<6;i++)q.box(x,2.191,s*(.162+i*.062),1.104,.019,.025,0x7e7974,metal)
 }
}
function softServe(f,l){
 const q=f.sub(x+.731,-9.971,-pi/2)
 for(let j=-1;j<=1;j++){
  const p=q.sub(j*.847,0),h=1.112
  p.box(0,.499,-.302,.806,.909,.646,silver,metal)
  p.box(0,.093,-.303,.745,.086,.617,black,metal)
  p.box(0,1.324,-.296,.824,.827,.653,0xafada9,metal)
  p.box(0,1.406,.043,.785,.636,.061,0xb0ada6,chrome)
  p.box(0,1.617,.086,.742,.17,.034,black,metal)
  p.box(0,1.739,-.261,.812,.064,.727,0xb4aba3,metal)
  p.box(0,1.283,.123,.508,.217,.209,0x141617,gloss)
  p.box(0,h,.114,.344,.119,.196,silver,metal)
  p.box(0,.827,.156,.663,.053,.399,dark,metal)
  p.box(0,.858,.156,.634,.012,.371,silver,metal)
  for(let k=-1;k<=1;k++){
   const u=k*.154
   p.pole(u,.213,h-.128,.136,.026,dark,metal,.043,8)
   p.pipe([u,1.272,.214],[u,1.412,.304],.017,black,metal)
   p.pipe([u,1.407,.301],[u,1.557,.363],.026,iron,gloss)
   if(l){
    p.disk(u,1.326,.247,.029,.028,silver,chrome,9)
    p.ball(u,1.554,.364,.039,0x21221e,gloss,.048,.039,8)
   }
  }
  if(l){
   p.front(0,1.621,.109,.193,.065,0x41617a,M.GLOW)
   for(let s of sides){
    p.box(s*.256,.848,.204,.034,.071,.374,black,metal)
    for(let i=0;i<5;i++)p.front(s*(.13+.039*i),1.615,.107,.016,.024,[0x418567,0x999285,0xbf5a4b,0x9c9681,0x938879][i])
   }
   for(let i=0;i<10;i++)p.box(0,.441+i*.036,.027,.633,.016,.047,0x655e58,metal)
   for(let i=0;i<8;i++)p.flat(0,.871,.063+.034*i,.578,.012,0x565558)
   cups(p.sub(.037,-.132,0,1.778),11+j*3)
   cups(p.sub(-.153,-.247,0,1.778),5-j*2)
  }
 }
}
function presses(q,l){
 const scale=0x918a82
 for(let i=0;i<4;i++){
  const p=q.sub(-.044+i*.448,-.337,0,h+.007)
  p.box(0,.053,0,.413,.101,.414,silver,metal)
  p.box(0,.134,0,.402,.072,.383,0x5e574d,metal)
  p.box(0,.182,-.014,.39,.036,.404,silver,metal)
  p.box(0,.25,-.014,.383,.098,.349,scale,metal)
  p.box(0,.318,-.05,.346,.042,.244,silver,metal)
  p.box(0,.194,-.156,.143,.193,.069,dark,metal)
  p.pipe([0,.209,.134],[0,.261,.223],.017,black,metal)
  p.box(0,.273,.224,.241,.041,.034,iron,metal)
  for(let s of sides){
   const u=s*.105
   p.ring(u,.154,.231,.077,.077,.011,silver,chrome,13,0,TAU)
   p.pipe([u,.024,.226],[u,.241,.226],.012,scale,metal)
   p.pole(u,-.075,.312,.093,.046,dark,gloss,.038,8)
   if(l)p.disk(u,.152,.236,.016,.016,dark,metal,9)
  }
  if(l){
   for(let j=0;j<6;j++)p.box(0,.311,.027-j*.035,.328,.011,.021,iron,metal)
   p.front(0,.071,.21,.103,.031,i===1?0x398351:0xff6432,M.GLOW)
  }
 }
}
function finish(q,l){
 const p=q.sub(-1.737,-.337,0,h+.013)
 p.box(0,.058,0,.677,.108,.39,0xcb9a55,M.PLANK)
 p.flat(0,.114,0,.606,.329,0x8f6134,M.PLANK)
 for(let s of sides)p.box(0,.141,s*.195,.68,.044,.016,0xbb8949,M.PLANK)
 if(l)for(let j=0;j<2;j++)for(let i=0;i<3;i++){
  fish(p.sub((i-1)*.191,.067-j*.14,.261-i*.17,.15),l,.883+.087*cos(i*j))
 }
 const v=q.sub(-.929,-.293,0,h+.007)
 cups(v.sub(.115,.047),11)
 cups(v.sub(.091,-.128),6,true)
 v.pole(-.138,-.072,.013,.177,.093,silver,metal,.099,8)
 if(l)for(let j=0;j<14;j++){
  const a=j*2.4,c=j%3===1?milk:corn
  const end=[-.138+.087*cos(a),.257+j%5*.013,-.084+.091*sin(a)]
  v.pipe([-.138,.079,-.072],end,.004,c,gloss)
  v.ball(...end,.014,c,gloss,.025,.013,5)
 }
 const t=q.sub(1.946,-.34,0,h+.003)
 t.box(0,.062,0,.837,.119,.573,silver,metal)
 for(let j=-1;j<=0;j++)for(let i=-1;i<=1;i++){
  const w0=t.sub(i*.271,(j+.5)*.244)
  w0.box(0,.117,0,.252,.036,.237,0xc8bcb2,metal)
  const colors=[0x69412b,0xd19a61,0xe9c895,0xe4b440,0x6b8b4f,0x894026]
  const c=colors[1+i-j*3]
  w0.flat(0,.139,0,.213,.207,c,M.STUCCO)
  if(l===2)for(let n=0;n<14;n++){
   const u=n%4*.047-.072,z=Math.floor(n/4)*.048-.071
   w0.ball(u,.146,z,.021,tint(c,.99+.2*sin(i*2+n)),M.STUCCO,.017,.024,4)
  }
  w0.pipe([-.036,.138,.042],[.054,.223,.103],.009,silver,chrome)
 }
 for(let i=0;i<2;i++)sundae(q.sub(-.499+i*.231,-.171,0,h+.005),l,i*2)
}
export function somiCounter(b,l){
 const f=somiAt(b)
 checkout(f,l)
 extractor(f,l)
 softServe(f,l)
 const q=f.sub(X,-(d+D)/2,-pi/2)
 presses(q,l)
 finish(q,l)
 const span=D-d-.489
 glass(q,.031,span,h,1.587,.053,.157)
 q.box(.031,h+.003,.05,span,.029,.031,silver,metal)
 q.box(.031,1.587,.053,span,.012,.016,0x789392,gloss)
 for(let i=-1;i<=1;i++){
  q.box(.031+i*span*.5,1.301,.051,.011,.575,.024,0x88a6a4,gloss)
  q.box(.031+i*span*.5,1.086,.047,.064,.134,.051,silver,metal)
 }
 for(let s of sides)glass(q.sub(.031+s*span*.5,-.249,s*pi/2),0,.608,h,1.588,.002,.131)
}
