// The Palo Alto opening-week meal, in millimetres. Front is +z. Both
// orders ride on a rolled aluminium quarter sheet with a fresh liner.
// The tea stays at the corner of the place while a tray comes and goes.
import {M,pi,TAU,sin,cos,mix,abs,tint,rng} from './palette.js'
import {lathe,surface,brioche,toast,gloss,china,herb,linen} from './tableware.js'
import {printed} from './calWestGrantStarPrint.js'
import {crag,seed} from './garnish.js'

const egg=0xffc60f,fold=0xe89615,ink=0x483024,cream=0xfffaf0,cup=0x231d1b
const steel=0xb5b7b3,rim=0xe4e1d6
export function starSetting(f,l){
 // Keep both sides of the tray open for the server’s forearm.
 const tea=f.sub(-207.44,-184,-.123)
 const n=[10,16,28][l],amber=0x773710
 lathe(tea,[[.1,1],[25,.19],[31,.23],[34,4],[35,11],[35,17],[34.3,19],[34,116],
  [35,118],[35,125],[32,131],[22,137],[21,143],[21,145],[.1,145]],amber,gloss,n,
  (a,r,y)=>[r*cos(a),y,r*sin(a),tint(amber,(y>118?1.42:.91)+.193*cos(3*a))])
 lathe(tea,[[19.7,135],[22.66,136],[23,139],[22,141],[24,142],[24,157],[22,159],[.03,159]],cream,china,n)
 for(let i=0;i<2;i++){
  const a=tea.sub(0,0,i*pi-.172)
  const strip=(h,w,y,r,c)=>surface(a,l?15:6,1,(u,t)=>{
   const theta=(u-.5)*w/r
   return [r*sin(theta),y+h*t,r*cos(theta),c]
  },M.MATTE,false,true)
  strip(64,55,42,34.773,cream)
  strip(60.9,51,43.6,35.083,0x50251a)
  if(l){
   const p=(u,h)=>a.p(35.581*sin(u/35.581),h,35.581*cos(u/35.581))
   printed(a,p,'HOUSE-MADE',0,94.78,44.62,5.942,.963,cream)
   printed(a,p,'BEVERAGE',0,86.36,37.151,5.842,.917,cream)
   printed(a,p,'Starbird',0,59.39,36.551,8.016,1.231,cream)
   strip(1.864,13.974,49.4,35.463,egg)
  }
 }
 if(l){
  for(let i=0;i<n;i++){
   const a=TAU*i/n
   tea.pipe([24*cos(a),143,24*sin(a)],[24*cos(a),156,24*sin(a)],.412,0xe1e4df,M.MATTE,.436,4,false)
  }
  const r=rng(3210)
  for(let j=0;j<(l===2?25:6);j++){
   const a=r.b(.196,2.836),h=r.b(22,115)
   if(h>48&&h<106&&abs(cos(a))<.601)continue
   tea.ball(34.286*cos(a),h,34.286*sin(a),r.b(.59,1.321),0xaf7452,gloss,r.b(.94,1.803),1.058,5)
  }
 }
 const paper=f.sub(203,-168,-.02)
 paper.box(0,1.791,0,77,3.476,187,0xc6a171,linen)
 for(let j=0;j<2;j++)paper.sub(.35*j,-1.21*j,.015*j).box(0,4+j*1.491,0,76,1.39,187,0xd9b588,linen)
 if(l){
  for(let j=0;j<3;j++)paper.flat(0,6.467,-74+j*2.5,71,.773,0xb69565,linen)
  for(let z of [-1,1])paper.box(-3,9.471,92.812*z,13,1.21,22,cream,M.MATTE)
 }
 paper.pipe([-4,9.79,-87],[-2,9.68,87],3.63,cream,M.MATTE,3.56,8)
}
function liner(f){
 // Clip each stripe against the corners, keeping a clean margin of metal.
 const w=135,d=91
 f.flat(0,4.71,0,w*2,d*2,cream,M.MATTE)
 for(let j=-6;j<=6;j++){
  const a=41.7*j,b=a+19.8
  const cuts=[-d,d]
  for(let x of [-w,w])for(let side of [a,b]){
   const z=(x-side)/.816
   if(z> -d+.01&&z<d-.01)cuts.push(z)
  }
  cuts.sort((a,b)=>a-b)
  for(let i=1;i<cuts.length;i++){
   const z=cuts[i-1],Z=cuts[i]
   const left=z=>Math.max(-w,a+.816*z),right=z=>Math.min(w,b+.816*z)
   if(right((z+Z)/2)<=left((z+Z)/2))continue
   const point=(x,z)=>f.p(x,4.936,z)
   const A=point(left(Z),Z),B=point(right(Z),Z),C=point(right(z),z),D=point(left(z),z)
   if(right(Z)-left(Z)>.015)f.b.tri(A,B,C,0xfcca48,M.MATTE)
   if(right(z)-left(z)>.015)f.b.tri(A,C,D,0xfcca48,M.MATTE)
  }
 }
}
function tray(f,l){
 const corners=l===2?9:l?6:3,n=4*(corners+1)
 const radii=[[.1,.2],[6,.12],[10,.43],[13,2.9],[17,13.7],[19,15.4],[21,16],[21.3,17.1],
  [20.5,18.25],[18.8,18.37],[16.5,16.849],[14,10],[11,4.83],[8,4.47],[.1,4.4]]
 const side=123,end=80
 surface(f,n,radii.length-1,(s,t,j,k)=>{
  const [r,y]=radii[j],corner=Math.floor(k/(corners+1)),a=(corner+k%(corners+1)/corners)*pi/2
  const x=side*([1,-1,-1,1][corner])+r*cos(a),z=end*(corner<2?1:-1)+r*sin(a)
  const c=j>=6&&j<=9?rim:j>=11?0xd7d5c8:steel
  return [x,y,z,c]
 },M.METAL)
 f.flat(0,4.413,0,side*2+.15,end*2+.15,steel,M.METAL)
 f.box(0,.18,0,side*2,.191,end*2,steel,M.METAL,32)
 liner(f)
}
function sauce(f,l,white){
 const n=l===2?28:14
 lathe(f,[[.1,.194],[20,.185],[21.8,1.53],[25.3,18.28],[26,19.771],[27.741,19.89],[28.3,21.2],
  [27.5,22.6],[25.25,22.27],[24.3,20.84],[23.9,17.7],[21.3,3],[.1,2.5]],cup,gloss,n)
 const c=white?0xf7d76c:0xf0bc76
 lathe(f,[[24.2,18.073],[24.63,19.902],[19.461,19.51],[11.033,20.212],[.084,20.067]],c,gloss,n,
  (a,r,y)=>[r*cos(a),y+.45*sin(a*6+r*.79)*r*.036,r*sin(a),tint(c,.979+.044*sin(6*a))])
 if(l){
  const r=rng(white?955:1513)
  for(let j=0;j<11;j++){
   const a=r()*TAU,t=r.b(6,22)
   seed(f,cos(a)*t,19.86,sin(a)*t,a,r.pick([0xb76739,0x965231,0x754326]),toast,1.493,.569)
  }
 }
}
function piece(f,l,seed,w,h,d,c){
 const r=rng(seed)
 const f1=r()*TAU,f2=r()*TAU
 function at(a,t){
  const round=x=>Math.sign(x)*abs(x)**.79
  const x=round(cos(a))*sin(t),z=round(sin(a))*sin(t)
  const k=1+.086*sin(3*a+f1)*sin(t)+.114*cos(5*t+f2)+.071*cos(7*a+6*t)
  return [x*k*w,-round(cos(t))*h+.152*h*sin(4*a-f1)*sin(t),z*k*d]
 }
 surface(f,[10,14,20][l],[6,8,12][l],(u,v)=>{
  const a=u*TAU,t=.018+(pi-.036)*v
  return [...at(a,t),tint(c,.919+.15*sin(a*8+t*11)+.086*cos(17*t+f2)),.658+.34*v]
 },toast)
 const count=(l===2?23:l?11:4)*(w>31?2:1)
 for(let j=0;j<count;j++){
  const a=r()*TAU,t=r.b(.391,3.029),[x,y,z]=at(a,t),scale=h>25?1.345:1
  const size=scale*r.b(1.809,3.927)
  crag(f,x*.982,y*.962,z*.968,size,size*r.b(.643,1.18),size*r.b(.734,1.41),r.pick([0xdf8d2d,0xb95f1f,0xf3bb57,0xc77124]),l===2?1:0,toast,.228)
 }
}


function foldBox(f,w,d,h,l){
 const a=w/2,b=d/2
 f.box(0,.69,0,w,1.269,d,cream,M.MATTE)
 const corners=[[-a,b],[a,b],[a,-b],[-a,-b]]
 for(let j=0;j<4;j++){
  const [x,z]=corners[j],[X,Z]=corners[(j+1)%4]
  const p=(u,v,y,s)=>f.p(u*(1+y*.073/h-s),y,v*(1+y*.067/h-s))
  const panel=(s,c)=>{
   const pts=[p(x,z,.21,s),p(X,Z,.21,s),p(X,Z,h,s),p(x,z,h,s)]
   if(s)pts.reverse()
   f.b.quad(...pts,c,M.MATTE)
  }
  panel(0,j%2?fold:egg)
  panel(.012,cream)
  f.b.quad(p(x,z,h,.012),p(X,Z,h,.012),p(X,Z,h,0),p(x,z,h,0),0xffebc6,M.MATTE)
 }
 if(!l)return
 const sleeve=h>50
 for(let face of [0,1]){
  const t=f.sub(0,0,face*pi)
  const point=(x,y)=>t.p(x,y,b*(1+y*.067/h)+.397)
  printed(t,point,'Starbird',sleeve?0:53.22,h*.55,sleeve?71.148:50.32,sleeve?14.84:8.933,sleeve?2.848:1.687,0x301721)
  if(sleeve){
   t.b.quad(point(-35.46,h*.321),point(-16.27,h*.321),point(-16.27,h*.364),point(-35.46,h*.364),cream,M.MATTE)
  }else{
   // White closure tab under the folded lid.
   t.b.quad(point(-12.55,h*.844),point(12.55,h*.844),point(12.55,h*.934),point(-12.55,h*.934),cream,M.MATTE)
  }
 }
}
function bun(f,l,s){
 const edge=s===1?33:31
 const profile=[[.074,edge],[46,edge*.932],[54,edge+.337],[56,edge+3],
  [56.17,edge+8],[54.5,edge+14],[46,edge+19],[32,edge+22.2],[18,edge+23.7],[.05,edge+24.4]]
 if(s<0)profile.reverse()
 surface(f,l===2?48:24,profile.length-1,(u,t,j)=>{
  const [r,x]=profile[j],a=u*TAU
  const wrinkle=.847*sin(a*4+wobble(j))+.41*cos(a*11)
  const hue=tint(x<edge+3?0xeab865:x<edge+8?0xdb842d:0xb05c1d,1+.09*cos(3*a-.321)+.041*sin(7*a+5*t))
  const v=r*.018*wrinkle
  return [s*(x+v),sin(a)*(r*.976+v),cos(a)*(r*1.047-v),hue,.88+.119*sin(a)]
 },brioche)
 function wobble(j){return j*.827}
}
function bacon(f,l,x,phase){
 const n=l?25:12
 for(let side of [-1,1]){
  surface(f,6,n,(u,t)=>{
   const z=(t-.5)*121,y=13+u*23+7.51*sin(t*10+phase)+2.61*cos(t*5)
   const lean=.41*u+1.371*sin(t*13+phase)
   const c=u<.2||u>.58&&u<.694?0xd8855a:u<.385?0x8e3923:0x712c1b
   return [x+lean+3.43*sin(t*16+u*3)+1.274*side,y,z,tint(c,.97+.151*sin(t*21+u*5))]
  },gloss,false,side<0)
 }
}
function slaw(f,l){
 const r=rng(2503)
 for(let i=0;i<(l===2?78:l?43:17);i++){
  const angle=r.b(.23,3.087),rad=r.b(42,57),x=r.b(-29,-19)
  const y=sin(angle)*rad,z=cos(angle)*rad
  const q=f.sub(x,z,r.b(-.743,.78),y)
  const w=r.b(2.461,4.773),len=r.b(13,34),phase=r()*5
  const color=r.pick([0xe2d17b,0xb8be47,0xece4c7,0xabc345,0xe7e09b,0xbec74f,0xe5dfb4,0xa04a5d])
  for(let side of [-1,1])surface(q,2,l?6:3,(u,v)=>{
   const bend=sin(v*pi*1.39+phase)
   return [w*(u-.5)+2.935*bend,.556*side+8.189*v+sin(u*5)-1.717*bend,(v-.5)*len,tint(color,.993+.093*sin(2.883*v))]
  },herb,false,side<0)
 }
}
function pickle(f,l){
 const n=l?22:11
 const arc=[[.1,-3.1],[14,-3.1],[19.1,-2],[19.33,2],[16,3.3],[.1,3.3]]
 surface(f,n,arc.length-1,(u,t,j)=>{
  const [r,x]=arc[j],a=u*TAU,y=sin(a)*r,z=cos(a)*r
  return [x+sin(.977*z)*.9,y,z,r>17?0x637119:0xb5b337]
 },gloss)
}
export function caliGold(f,l){
 tray(f,l)
 const center=f.sub(-19,-7,-.476,5.089)
 foldBox(center,111,121,73.861,l)
 const s=center.sub(0,0,0,62.963)
 bun(s,l,1)
 bun(s,l,-1)
 // Orange-gold glaze wraps the high edge of the crispy fillet.
 piece(s,l,771,21,56,49.3,0xb76a25)
 surface(s,l===2?36:19,8,(u,t)=>{
  const a=u*TAU,r=54.247+1.788*sin(a*7+t*5),x=14.651+t*(11.634+3*sin(4*a))
  return [x,r*sin(a),r*cos(a),tint(0x9c3510,.92+.18*cos(5*a+2*t))]
 },gloss)
 bacon(s,l,25.081,.445)
 bacon(s.sub(0,0,.039,14.169),l,22.34,2.617)
 slaw(s,l)
 for(let v of [-1,1])pickle(s.sub(-25.87,27.568*v,.133,36.883),l)
 for(let side of [-1,1]){
  const p=(x,y,z)=>s.p(x*side,y,z)
  s.b.quad(p(37.87,-39,49.53),p(50.11,-35,50.072),p(56.83,14,43),p(43.872,22.662,49.79),cream,M.MATTE)
 }
 sauce(f.sub(89.163,47.518,0,5.121),l,false)
 // A small breading chip and crumbs beside the open sleeve.
 if(l){
  crag(f,-92,6.117,47.89,2.94,1.932,3.217,0xbd6424,1)
  crag(f,65.9,5.836,-32,1.392,1.01,1.601,0x965319,0)
 }
}
export function nuggets(f,l){
 tray(f,l)
 const box=f.sub(0,-23.848,-.039,5.121)
 foldBox(box,171.364,102.518,32.898,l)
 // Open lid leaning behind the nuggets. White paperboard inside,
 // ochre outside. Narrow folded flaps carry the warm edge colour.
 for(let side of [-1,1]){
  const t=(x,y)=>box.p(x,y,-55.413-(y-32.431)*.168+side*.645)
  const c=side<0?egg:cream
  const pts=[t(-90,32.337),t(90,32.337),t(90,97.815),t(-90,97.815)]
  if(side<0)pts.reverse()
  f.b.quad(...pts,c,M.MATTE)
  f.b.quad(t(-90,97.815),t(90,97.815),t(81.6,108.861),t(-81.6,108.861),c,M.MATTE)
 }
 for(let side of [-1,1]){
  const q=(d,y)=>box.p((87.86+d*.148)*side,y,-55.741-(y-32.431)*.169+d)
  box.b.quad(q(0,34),q(14,39),q(13,84),q(0,95),cream,M.MATTE)
 }
 // Ten individually shaped pieces in two layers.
 const row=[
  [-61,-25,.01,18.33,21,15,17],[-25,-25,.61,19.13,21,16,19],[11,-29,.09,18.19,20,16,15],
  [55,-17,.899,19.91,23,18,17],[-62,18,.29,18.74,22,17,18],[-21,22,.096,18.68,21,16,19],
  [26,17,-.732,18.914,23,17,18],[65,22,.006,18.608,19,17,18],
  [-36,-5,-.484,46.311,22,16,19],[26,-1,.331,46.712,23,18,18]
 ]
 for(let [j,[x,z,a,y,w,h,d]]of row.entries())piece(box.sub(x,z,a,y),l,1812+j,w,h,d,[0xdf9235,0xba651e,0xd27d23][j%3])
 for(let s of [-1,1])sauce(f.sub(32.825*s,63.063,.032,5.117),l,s===1)
 if(l)for(let [x,z]of [[-74.623,44],[-62.181,54.411],[74.649,69.161],[97.791,21.791]])crag(f,x,6.297,z,2.461,1.31,1.942,0xb96b28,0)
}
