// White takeout cartons, egg and avocado rice bowls in the Korean room.
// On the Nepalese tables, a spiral of pleats is pinched into each momo.
import {M,pi,TAU,sin,cos,rng,tint} from './palette.js'
import {vessel} from './ceramic.js'
import {sign} from './atlas.js'
import {scoops} from './steamerCards.js'
import {menu448} from './varsityTwinArt.js'
import {topH} from './university444Plan.js'
const sides=[-1,1],white=0xfff9e6,rice=0xfef0d9,leaf=0x58782c,green=0x83aa45
const biscuit=0xdb9d51,clay=0x964223,cinnamon=0xb97127,chili=0xd84521,silver=0xb1aba2
const gloss=M.GLAZE,matte=M.MATTE,metal=M.METAL,light=0xffefd1,wood=M.PLANK
const plate=[[.61,0,.73],[.657,.096,.817],[.863,.386],[.997,.882],[.996,.999],[.968,.994],[.834,.619,.97],[.653,.296,.924]]
export function garnish(q,l,r,x,y,z,w,d,n,colors){
 if(l!==2)return
 for(let j=0;j<n;j++){
  const a=r()*TAU,k=Math.sqrt(r())
  const f=q.sub(x+w*k*cos(a),z+d*k*sin(a),r()*pi,y+r.b(-.001,.002))
  const b=r.b(.002,.005),c=r.pick(colors)
  f.b.tri(f.p(-b,0,0),f.p(-.001,.002,-.002),f.p(b,.001,0),c,matte)
  f.b.tri(f.p(-b,0,0),f.p(b,.001,0),f.p(.001,.003,.003),tint(c,.853),matte)
 }
}
function egg(q,l,r){
 q.ball(0,.007,0,.039,white,gloss,.009,.044,8)
 if(l===2)for(let j=0;j<7;j++){
  const a=j*TAU/7
  q.ball(.029*cos(a),.005,.032*sin(a),r.b(.009,.016),white,gloss,.006,.011,5)
 }
 q.ball(.003,.019,.003,.016,0xf4970e,gloss,.012,.017,9)
 garnish(q,l,r,0,.016,0,.037,.036,14,[0x5f2a13,clay,green])
}
function carton(q,l){
 const w=.202,d=.164,h=.064
 q.box(0,.011,0,.174,.019,.138,white,matte)
 for(let s of sides){
  const f=q.sub(0,0,s===1?0:pi)
  const a=w/2,b=d/2
  f.b.quad(f.p(-a+.014,0,b-.016),f.p(a-.014,0,b-.016),f.p(a,h,b),f.p(-a,h,b),white,matte)
  f.b.quad(f.p(a-.014,0,b-.016),f.p(a-.014,0,-b+.016),f.p(a,h,-b),f.p(a,h,b),white,matte)
  if(l===2){
   f.b.tri(f.p(a,h,b),f.p(a-.034,h,b+.001),f.p(a-.012,.006,b-.011),0xefe8d6,matte)
   f.b.quad(f.p(-a,h,b),f.p(a,h,b),f.p(a-.019,h+.031,b+.039),f.p(-a+.019,h+.031,b+.039),white,matte)
   f.b.quad(f.p(a,h,b),f.p(a,h,-b),f.p(a+.038,h+.047,-b+.01),f.p(a+.038,h+.047,b-.011),white,matte)
  }
 }
}
export function bowl444(q,l,r,i){
 carton(q,l)
 q.ball(0,.04,-.001,.098,rice,matte,.022,.082,8)
 if(!l)return
 garnish(q,l,r,0,.061,0,.081,.061,67,[white,light,0xe7cc95])
 if(i%3===0){
  for(let j=0;j<6;j++){
   const p=q.sub(.026+.009*j,.011-.008*j,.688-.067*j,.066)
   p.ball(0,0,0,.014,0x6d8f24,matte,.009,.041,6)
   p.ball(-.004,.003,0,.013,j%2?0xb3c851:0x97b93d,matte,.01,.041,6)
   if(l===2)p.ball(-.01,.007,0,.011,0xe0d979,matte,.008,.026,5)
  }
 }else{
  const c=i%3===1?0x8e3e18:0xb44316
  q.ball(.049,.059,0,.044,c,gloss,.018,.052,6)
  for(let j=0;j<(l===2?31:7);j++){
   const f=q.sub(r.b(.026,.074),r.b(-.049,.046),r()*pi,r.b(.07,.08))
   f.box(0,0,0,.032,.008,.01,tint(c,r.b(.785,1.42)),gloss,31)
  }
  garnish(q,l,r,.047,.082,.001,.036,.045,33,[biscuit,white,cinnamon,leaf])
 }
 const k=i%2===0?leaf:chili
 q.ball(-.046,.061,.046,.041,k,matte,.012,.023,6)
 for(let j=0;j<(l===2?11:3);j++){
  const f=q.sub(r.b(-.079,-.022),r.b(.027,.057),r()*pi,r.b(.062,.076))
  f.pole(0,0,0,.009,.008,tint(k,r.b(.867,1.423)),matte,.009,5)
 }
 egg(q.sub(-.028,-.015,r()*.673,.059),l,r)
}
function pleat(q,l,c){
 if(l<2){
  q.ball(0,.017,0,.027,c,matte,.021,.025,5)
  q.pole(0,0,.023,.019,.017,c,matte,.006,6)
  return
 }
 // Ridges twist toward the center with the seam turning inward at the top.
 const n=16
 const rings=[[.015,.001,0],[.025,.011,.067],[.027,.022,.119],[.016,.032,.316],[.009,.039,.529],[.003,.034,.712]]
 const point=(i,j)=>{
  const [r,y,turn]=rings[i],a=j*TAU/n+turn
  const d=j%2===0&&i>1?r*.739:r
  return q.p(cos(a)*d,y+(j%2===0&&i>2?-.003:0),sin(a)*d)
 }
 for(let j=0;j<n;j++){
  for(let i=0;i<5;i++){
   const color=tint(c,i===0?.819:i>=2&&j%2===0?.915:1)
   q.b.quad(point(i,j),point(i+1,j),point(i+1,j+1),point(i,j+1),color,matte)
  }
  q.b.tri(point(5,j),q.p(0,.033,0),point(5,j+1),biscuit,matte)
 }
}
function food448(q,l,r,i){
 const c=i%4===3?0x332b28:white
 vessel(q,0,0,0,.29,.022,.27,c,gloss,plate,l===2?20:12,i%4===1?.481:1)
 if(!l)return
 if(i%4===3){
  q.ball(0,.02,0,.113,0xe6bc7d,matte,.022,.104,8)
  for(let k=0;k<9;k++){
   const a=k*TAU/9
   const f=q.sub(.071*cos(a),.071*sin(a),a,.027)
   f.ball(0,0,0,.034,tint(0xedc984,r.b(.917,1.1)),matte,.016,.023,5)
   garnish(f,l,r,0,.014,0,.024,.023,17,[leaf,white,0xce6d21,biscuit,light])
  }
  garnish(q,l,r,0,.043,0,.065,.069,47,[white,leaf,light,biscuit,0xb97931])
  return
 }
 const sauce=i%4===2
 for(let j=0;j<8;j++){
  const a=j*TAU/8+.031*r()
  const f=q.sub(.091*cos(a),.084*sin(a),a+r()*.51,.012)
  if(j===7&&i%3===1)continue
  pleat(f,l,tint(sauce?0xc15520:0xf4dbb3,r.b(.916,1.067)))
  if(l===2){
   f.ball(-.009,.038,.003,.005,j%2?leaf:cinnamon,matte,.003,.008,4)
   garnish(f,l,r,0,.035,0,.009,.015,4,[green,leaf,clay])
  }
 }
 q.pole(0,0,.008,.032,.032,c===white?0x342823:white,gloss,.046,13)
 q.pole(0,0,.039,.003,.041,sauce?clay:chili,gloss,.041,13)
 garnish(q,l,r,0,.043,0,.022,.024,14,[white,leaf,light,cinnamon])
}
function water(p,l,hot){
 const c=hot?0xfff7df:0xadbac1
 p.pole(0,0,0,.094,.033,c,gloss,.039,l===2?13:8)
 p.pole(0,0,.085,.009,.039,hot?white:silver,metal,.039,9)
 p.pole(0,0,.094,.001,.036,hot?0x8a4621:0x91a7a5,gloss,.036,10)
 if(!hot&&l===2)for(let j=0;j<6;j++){
  const a=j*TAU/6
  p.pipe([.033*cos(a),.01,.033*sin(a)],[.038*cos(a),.086,.038*sin(a)],.001,light,gloss,.001,4)
 }
 if(hot&&l)p.sub(.038,0).ring(0,.051,0,.026,.027,.006,c,gloss,10,-pi/2,pi/2)
}
export function plate444(p,riceBar,l,k,i){
 if(!l)return
 const q=p.sub(.003,k?.443:.423,0,topH+.003),r=rng(i*284+582)
 if(k>0){
  const f=q.sub(.002,.008,r.b(-.094,.1),.003)
  if(riceBar)bowl444(f,l,r,i)
  else food448(f,l,r,i)
 }else if(!riceBar){
  vessel(q,0,0,0,.21,.019,.21,white,gloss,plate,11)
 }
 q.box(.181,.003,.018,.072,.009,.197,white,M.FABRIC)
 if(riceBar&&k<=0){
  for(let s of sides)q.pipe([.182+.007*s,.013,-.076],[.184+.004*s,.013,.116],.003,0xb98242,wood,.001,5)
 }else if(k<=0){
  q.box(.184,.011,.009,.009,.005,.177,silver,metal)
  q.ball(.185,.012,.096,.015,silver,metal,.003,.029,6)
  q.box(-.164,.011,-.012,.011,.006,.196,silver,metal)
 }
 if(k||!riceBar)water(q.sub(-.196,.112),l,riceBar&&i%3===0)
}
export function forTable(q,riceBar,l,w,i,party){
 if(!l)return
 const s=i%2===1?-1:1
 const x=s*(w*.5-.072),p=q.sub(x,0,-pi*.5,topH+.002)
 p.box(0,.021,0,.144,.043,.099,0x694a2e,wood)
 if(!riceBar){
  p.pole(.039,0,.041,.096,.019,0xad6e33,gloss,.03,8)
  p.pole(.039,0,.135,.041,.03,0xb8743d,gloss,.016,7)
  if(l===2)for(let j=0;j<3;j++){
   const a=j*TAU/3
   const h=.266+.022*sin(i+j)
   p.pipe([.041,.163,0],[.039+.041*cos(a),h,.034*sin(a)],.002,leaf,matte,.002,4)
   p.ball(.039+.041*cos(a),h,.034*sin(a),.019,[0xdb693e,0xc94227,0xe7a855][(i+j)%3],matte,.016,.017,5)
  }
 }
 for(let s of sides){
  if(!riceBar&&s===1)continue
  p.pole(s*.036,0,.037,.076,.024,s>0?0x78361d:0x98542e,gloss,.023,9)
  p.pole(s*.036,0,.111,.041,.023,silver,metal,.01,8)
 }
 if(riceBar||party.every(k=>k<=0)){
  p.box(0,.142,-.038,.14,.194,.011,white,matte)
  const front=p.sub(0,-.038,s===1?pi:0)
  sign(front,0,.153,.008,.132,riceBar?.108:.173,riceBar?scoops():menu448())
 }
}
