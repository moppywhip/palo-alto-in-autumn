// The two faces of each fold really meet. The corners, jutting out
// beyond the glazing, alternate in view on the diagonal approach.
import {M,pi,rng,sin,cos,tint} from '../palette.js'
import {glazing} from '../display.js'
import {letters,chrome,brass,glow,black} from '../stanfordMall/shopfront.js'
import {rounded,desk} from '../stanfordMall/retail.js'
import {necklace} from '../stanfordMall/merch.js'
import {site} from '../stanfordMall/axis.js'
import {edge} from './leases.js'
import {block,install} from './structures.js'
import {cover} from './via.js'
import {bone,paper,gold,steel,marble,sides,pane,shell,lamps,furnishing,shopDoor,visit,rug,cabinet,sofa} from './promenade.js'
import {jewelry} from './jewelry.js'
import {tiffany as u} from './jPlan.js'

const blue=0x68d4ce,glass=0xc3e6ec,sea=0x3a8a90,ice=0xd3ede6
const ash=0xbb885b,ash2=0xe0c9a0,cream=0xf8eedb,alloy=0x999288
const H=4.048,T=7.77,opening=3.087,cap=3.251,P=pi*.5
function pleats(f,a,b,lo,hi,k){
 const n=Math.max(1,Math.round((b-a)/.183)),t=(b-a)/n
 pane(f,a,b,hi,bone,-.063,lo,.198,M.LIMESTONE)
 for(let j=0;j<n;j++){
  const x=a+t*j,X=x+.489*t
  const cu=f.p(X,lo,.144),cv=f.p(X,hi,.144)
  const v=tint(ash,.944+.078*cos((j+k)*1.316))
  const g=k===1?chrome:tint(glass,1.014+.049*sin((k+j)*.739))
  f.b.quad(f.p(x,lo,-.049),cu,cv,f.p(x,hi,-.049),k===1?alloy:v,k===1?M.CHROME:M.MAPLE)
  f.b.quad(cu,f.p(x+t,lo,-.049),f.p(x+t,hi,-.049),cv,g,M.GLAZE)
  f.front(X,(lo+hi)/2,.146,.012,hi-lo,chrome,M.CHROME)
 }
}
function box(q,l,w,c,n){
 // A small suspended jewellery installation is set back from the
 // street. A white-gold chain hangs in front of the cyan field.
 if(c){
  q.box(0,1.543,-.288,w-.037,3.08,.086,blue,M.GLAZE)
  if(l)for(let i=1;i<=28;i++){
   const a=i*2.391+n,r=.631+i*.022
   const x=sin(a)*r,y=1.557+cos(a)*r
   if(Math.abs(x)>w*.444)continue
   const t=q.sub(x,-.222,a*1.864,y)
   t.pipe([-.097,-.046,0],[.032,.031,.005],.017,ice,M.CHROME,.008,5)
   t.ball(.044,.032,.011,.022,i%2?paper:sea,M.GLAZE,.045,.033,5)
  }
 }
 for(let s of sides)q.pole(.127*s,-.01,.025,1.091,.029,alloy,M.CHROME,.028,7)
 q.box(0,1.493,-.058,1.05,1.023,.278,chrome,M.CHROME)
 q.box(0,1.493,.09,.998,.964,.023,sea,M.GLAZE)
 q.box(0,1.493,.109,.861,.833,.034,blue,M.GLAZE)
 if(!l)return
 q.front(0,1.496,.129,.786,.757,ice,M.GLAZE)
 for(let s of sides){
  q.pole(s*.338,.164,1.135,.708,.009,chrome,M.CHROME,.008,6)
  q.pole(s*.401,.197,1.128,.723,.006,glow,M.GLOW,.006,6)
  for(let j=0;j<10;j++){
   let x=s*(j+.5)*.021,y=1.459+.339*((j+.5)*.1)**2
   q.ball(x,y,.195,.014,j%3?brass:paper,M.CHROME,.017,.011,5)
  }
 }
 q.ball(0,1.404,.206,.054,n%2===0?blue:paper,M.CHROME,.074,.041)
 q.box(0,1.128,.088,.881,.043,.249,chrome,M.CHROME)
 q.box(0,1.85,.088,.881,.034,.228,alloy,M.CHROME)
 q.box(0,1.827,.161,.723,.013,.055,glow,M.GLOW)
}
function facade(q,k,l){
 const f=edge(q,u.p,k),w=f.len
 const list=k===2?[[1.147,4.021],[5.454,8.272],[9.707,12.586]]:k===0?[[.723,3.452],[5.246,7.943],[9.887,12.552]]:[[1.012,3.367]]
 pleats(f,0,w,cap,T,k)
 f.box(w*.5,T+.011,-.056,w+.039,.073,.489,alloy,M.METAL)
 f.box(w*.5,3.165,-.083,w,.172,.487,k===1?chrome:alloy,M.CHROME)
 f.box(w*.5,cap+.014,.124,w,.021,.084,black,M.METAL)
 if(k!==1){
  const a=w/2
  letters(f,a,5.061,.195,w*.577,.912,'TIFFANY & CO.',k===2?cream:0x302925,'Baskerville',544,1,k===2,.07)
 }
 let c=0
 for(let [i,[a,b]]of list.entries()){
  pleats(f,c,a,0,opening,k)
  if(k===2&&i===1){
   shopDoor(f,u,l,2.729,alloy,-.396,chrome,2.272)
   f.box(u.entry,2.902,-.163,b-a,.361,.484,0x776455,M.CHROME)
   letters(f,u.entry,2.908,.108,2.331,.258,'TIFFANY & CO.',cream,'Baskerville',560,0,true,.021)
   for(let x of [a,b])f.box(x,1.525,-.151,.071,3.069,.542,chrome,M.CHROME)
   f.flat(u.entry,.008,-1.031,2.733,1.632,0x8d806c,M.FABRIC)
  }else{
   glazing(f,(a+b)/2,b-a,.022,opening,1,chrome,l,.083,0,.044,.313)
   box(f.sub((a+b)/2,-.586),l,b-a,k!==2&&i!==1,k+i)
   for(let x of [a,b])f.box(x,1.527,-.362,.084,3.073,.847,chrome,M.CHROME)
   f.box((a+b)/2,.047,-.359,b-a,.089,.862,alloy,M.CHROME)
  }
  c=b
 }
 pleats(f,c,w,0,opening,k)
}
function outside(plan){
 cover(plan,u,H,T,cream,M.LIMESTONE,[1,2])
 for(let k=0;k<=2;k++)install(plan,u.q,facade,k,k===0?14:24)
 for(let [i,x]of [[0,2.087],[0,6.594],[0,11.221],[1,2.19],[2,2.587],[2,11.144]]){
  const f=edge(u.q,u.p,i)
  block(plan,f.sub(x,-.508),2.846,.846)
 }
 // Load-bearing cluster on the junction of the angled entrances and
 // the canopy. Keep enough setback for the windows and walk-up door.
 const p=site(null,.146).sub(-198.744,7.114)
 block(plan,p,.747,.747)
 install(plan,p,(f,_,l)=>{
  for(let a of sides)for(let b of sides){
   f.pole(a*.188,b*.188,0,8.57,.165,0xa5a29b,M.METAL,.163,l?16:8)
   f.pole(a*.188,b*.188,7.158,1.421,.203,0xd5d2c9,M.METAL,.201,10)
   f.pole(a*.188,b*.188,0,.201,.171,alloy,M.METAL,.171,9)
  }
  f.box(.035,8.298,.006,.944,.347,1.136,alloy,M.METAL)
  f.box(.339,8.334,.033,2.983,.326,.412,chrome,M.METAL)
 },null,2.155)
}

function detailRose(q,l,w,d){
 // Cylindrical sandstone alcove and a blue relief in the sight line.
 rounded(q,0,H-.039,w,d,d*.486,bone,M.TRAVERTINE,l?15:6)
 rounded(q,H-.179,.069,w+.057,d+.064,d*.486,0xffedcd,M.GLOW,10)
 rounded(q,0,.107,w+.016,d+.017,d*.486,gold,M.METAL,10)
 q.disk(0,2.223,d*.5+.011,.961,.961,sea,M.GLAZE,36)
 q.disk(0,2.223,d*.5+.019,.939,.939,blue,M.GLAZE,36)
 if(l){
  for(let j=-7;j<8;j++){
   const y=j*.116,r=Math.sqrt(.862-y*y)
   let A
   for(let i=0;i<=18;i++){
    let x=r*(i/9-1),t=Math.abs(i-9)/9
    const B=[x,y+2.223+(.064*cos(11*x+j*.58)+.018*sin(27*x))*(1-t),d*.5+.062+.023*sin(7*x+3*y)]
    if(A)q.pipe(A,B,.031,j%2===0?0x52bfc1:0x70dfd2,M.GLAZE,.038,5,false)
    A=B
   }
  }
 }
}
function cove(q,l){
 // A recessed strip of warm light interrupted at the salon openings.
 const n=l?27:14
 for(let s of sides)for(let j=0;j<n;j++){
  let t=(j+.5)*pi/n
  const p=q.sub(s*(1.912+2.074*sin(t)),2.212*cos(t),s*t)
  const w=2.217*pi/n
  p.box(0,H-.069,0,.479,.136,w+.024,cream,M.LIMESTONE)
  p.box(-s*.22,H-.133,0,.072,.031,w,0xffedd2,M.GLOW)
 }
}
function glints(f,_,l){
 const R=rng(6022)
 for(let [d,h,c]of [[2.073,.082,cream],[1.883,.104,glow],[1.824,.119,paper]]){
  f.pole(0,0,H-h-.002,h,d,c,c===glow?M.GLOW:M.LIMESTONE,d,36)
 }
 f.pole(0,0,3.214,.719,.023,chrome,M.CHROME,.019,6)
 f.ball(0,3.204,0,.132,glow,M.GLOW,.157,.132,8)
 // Tiny paired leaves of cobalt and pale glass hung from radial arms.
 for(let i=0;i<(l===2?63:l?38:15);i++){
  const q=f.sub(0,0,i*2.399),h=R.b(2.548,3.757)
  const r=.299+R()*(1.121-1.547*(h-3.163)**2),c=R.pick([0x2e6599,0x80b9de,0x4062a9,0xe2edee,paper,0x307296])
  q.pipe([0,3.214,0],[r,h,0],l?.007:.013,chrome,M.CHROME,.009,4,false)
  q.ball(r,h,0,.034,c,M.GLAZE,.073,.091,5)
  if(l)q.ball(r-.064,h+.058,.016,.031,glow,M.GLOW,.038,.041,5)
  if(l===2)q.pipe([r,h,.011],[r+.049,h+.066,.139],.037,c,M.CHROME,.013,5)
 }
}
function duet(f,l,w,d){
 // A pair of thin gilded chairs, visible from the entrance.
 for(let s of sides){
  const t=f.sub(s*.513,0,s*.045)
  rounded(t,.382,.132,.746,.571,.124,bone,M.FABRIC)
  for(let a of sides)for(let b of sides){
   const x=.338*a,z=.247*b
   t.pipe([x,0,z],[x,.454,z],.02,gold,M.CHROME,.023,7)
   if(b<0){
    t.pipe([x,.455,z],[x,.803,z-.033],.023,brass,M.CHROME,.021,7)
    t.pipe([x,.801,z-.031],[x*.88,.863,z-.056],.021,brass,M.CHROME,.019,7)
   }
  }
  t.box(0,.737,-.289,.611,.231,.092,ash2,M.FABRIC)
  t.box(0,.753,-.303,.633,.184,.069,bone,M.FABRIC)
  t.box(0,.858,-.303,.61,.025,.047,gold,M.CHROME)
 }
}
function spindles(p,l,w,d,style){
 for(let s of sides)for(let t of sides){
  p.pole(s*(w*.5-.057),t*(d*.5-.056),.002,.861,.022,gold,M.CHROME,.031,7)
  p.pole(s*(w*.5-.057),t*(d*.5-.056),.003,.039,.044,gold,M.CHROME,.037,7)
 }
 p.box(0,.821,0,w,.116,d,gold,M.METAL)
 p.box(0,.851,0,w+.013,.074,d+.014,cream,M.LIMESTONE)
 const f=p.sub(0,0,0,.88)
 if(style===1){
  f.pole(0,0,.001,.062,.236,ice,M.GLAZE,.171,10)
  necklace(f.sub(0,0,0,.06),cream,l,1.88)
  for(let s of sides)necklace(f.sub(w*.307*s,.103,-.238*s),0xe2c9aa,l,1.06)
  for(let s of sides){
   const a=f.sub(0,0,s>0?0:pi)
   a.front(0,.331,d*.5,w,.662,0x450200,78,[0,0,1,1])
   a.box(w*.5,.331,d*.5,.018,.677,.018,gold,M.METAL)
   a.box(0,.666,d*.5,w,.019,.022,gold,M.METAL)
   a.box(0,.652,d*.5-.011,w-.041,.009,.018,glow,M.GLOW)
  }
 }else{
  f.pole(0,0,.001,.377,.122,blue,M.GLAZE,.173,15)
  const R=rng(43)
  for(let j=0;j<(l?24:9);j++){
   let x=R.b(-.273,.274),z=R.b(-.149,.149),h=R.b(.53,.879)
   f.pipe([0,.161,0],[x,h,z],.008,0x577152,M.PLA,.007,4)
   f.ball(x,h,z,.084,R.pick([paper,0xe8816d,0xf8bcaa]),M.FABRIC,.072,.076,6)
  }
 }
}
function interior(plan){
 const put=(...args)=>furnishing(plan,u,...args)
 // Keep the first salon square to the entrance, then switch to the
 // long axis of the store in the china and engagement galleries.
 const f=edge(u.q,u.p,2).sub(u.entry,0)
 const salon=(x,z,a,w,d,fn,style,collide=true)=>{
  const t=f.sub(x,z),xx=t.x-u.q.x,zz=t.z-u.q.z
  return put(u.q.u*xx+u.q.v*zz,u.q.u*zz-u.q.v*xx,f.a-u.q.a+a,w,d,fn,style,collide)
 }
 const casework=[ash2,gold,paper,0,.76]
 salon(0,-5.926,0,5.017,3.178,(p,l,w,d)=>rug(p,w,d,cream,marble,1),null,false)
 salon(0,-5.911,0,3.01,.877,jewelry,casework)
 install(plan,f.sub(0,-5.917),glints,null,2.13)
 install(plan,f.sub(0,-5.917),(p,_,l)=>cove(p,l),null,4.441)
 salon(0,-9.314,0,4.003,1.396,detailRose)
 salon(0,-4.813,pi,2.149,.733,duet)
 for(let s of sides){
  salon(s*4.32,-6.232,s*P,3.376,.776,jewelry,casework)
  salon(s*3.956,-3.792,s*P,1.263,.693,spindles,1)
  salon(s*4.931,-9.893,s*P,2.651,.812,jewelry,[cream,gold,paper,1,.78])
 }
 // Tall display cabinets break up the long straight walls into
 // reflected bays separated by narrow illuminated glass cases.
 function niches(p,l,w,d,j){
  p.box(0,H*.492,-d*.405,w,H*.987,d*.193,marble,M.TRAVERTINE)
  for(let s of sides)p.box((w*.5-.315)*s,1.996,.017,.573,3.983,d,bone,M.TRAVERTINE)
  p.box(0,3.116,0,w-.481,1.746,d,marble,M.LIMESTONE)
  p.box(0,2.217,-.008,w-.728,.045,d-.027,glow,M.GLOW)
  spindles(p,l,w-.723,d-.025,j%3===0?0:1)
 }
 for(let i=0;i<5;i++)put(.612,-3.023-i*4.498,-P,3.337,.764,niches,i+1)
 for(let i=0;i<3;i++)put(22.17,-16.671-i*3.953,P,3.034,.792,niches,i)
 for(let z of [-5.375,-15.164,-23.261])put(3.637,z,-P,3.283,.89,jewelry,[ash2,gold,paper,z<-20?1:0,.834])
 put(7.175,-23.145,0,2.719,.806,spindles,0)
 put(7.175,-23.145,0,5.095,4.036,(p,l,w,d)=>rug(p,w,d,0xeacdaf,paper),null,false)
 put(5.299,-28.761,0,3.17,.661,cabinet,[bone,chrome,[blue,ice,cream], 'bags',3,2.643,ash2])
 put(9.472,-28.761,0,3.054,.661,cabinet,[bone,gold,[paper,blue,sea], 'jewel',3,2.643,ash2])
 put(15.021,-24.557,0,4.457,.824,(p,l,w,d)=>desk(p,l,w,d,ash2,M.TRAVERTINE,gold,'TIFFANY & CO.',steel))
 for(let x of [13.303,16.724,20.181])put(x,-30.512,0,3.217,.716,cabinet,[bone,gold,[blue,sea,ice,cream],'jewel',4,2.914,cream])
 put(18.457,-19.967,P,2.784,.788,jewelry,[bone,brass,ice,2,.791])
 put(11.981,-21.386,pi,2.23,.784,sofa,[0x9fb7ba,gold])
 put(7.633,-4.026,0,3.838,.75,jewelry,casework)
 visit(plan,u,[[6.862,-4.986,.19,24,black],[3.613,-11.25,2.347,36],[6.092,-20.782,-.665,38],[15.944,-26.123,.021,25,black],[20.066,-22.542,1.253,29],[12.652,-25.778,.541,31],[19.831,-17.483,.911,37]])
 lamps(plan,u,[[1.714,-1.56,1.714,-27.452,11],[4.834,-1.688,4.834,-27.914,9],[8.523,-1.94,8.523,-28.16,11],[10.877,-1.412,10.877,-9.936,4],[12.021,-17.02,12.021,-29.3,6],[15.671,-9.282,15.671,-29.43,9],[19.805,-13.93,19.805,-28.232,7],[21.226,-15.421,21.226,-28.921,6]],H,.072,brass)
}
export function blueBox(plan){
 shell(plan,u,{front:3,height:H,ceiling:paper,paving:M.PARQUET,finish:0xe9c097,scale:3.754,wallColor:cream,door:-.31,wallMat:M.TRAVERTINE})
 outside(plan)
 interior(plan)
}
