// AJ Tutoring at 430 Cambridge. The center spine carries the entry and
// the high strip of roof lights. The two outer shades have shallower runs.
import {M,pi,rng} from './palette.js'
import {cal} from './calBirchPlan.js'
import {site,edge,guard,panel,room,sash,serviceDoor,ventilator,conduit} from './calBirchJoinery.js'
import {facet,skirt,ring} from './willowApproachCraft.js'
import {sign} from './atlas.js'
import {tracklights} from './display.js'
import {yard} from './calGrantSouthPaving.js'
import {tuft} from './garden.js'

const wall=0xd4ccaf,black=0x312d28,iron=0x554936,top=0x827566,canvas=0x453934
const outline=[-39.206,-109.812,-31.148,-109.812,-31.148,-111.064,-28.474,-111.064,-28.474,-109.812,-20.494,-109.812,
 -20.494,-140.294,-40.221,-140.294,-40.221,-134.789,-39.206,-134.789]
function shade(p,l,x,w,y,d,c){
 const q=p.sub(x,.007,0,y),rect=[0,0,w,0,w,d,0,d]
 const h=(u,v)=>-v*.773
 facet(q,rect,h,c,M.FABRIC,.041,0x312620)
 q.box(w/2,-.773*d-.097,d,w,.202,.041,c,M.FABRIC,19)
 for(let u of [0,w]){
  const A=q.p(u,0,.01),B=q.p(u,-.773*d,d),C=q.p(u,-.773*d,.01)
  q.b.tri(A,B,C,c,M.FABRIC)
  if(l)q.pipe([u,-1.319,.01],[u,-.773*d,d],.025,black,M.METAL,.027,6)
 }
 if(l)for(let j=1;j<Math.ceil(w/1.116);j++){
  const u=w*j/Math.ceil(w/1.116)
  q.pipe([u,-.029,.009],[u,-.773*d-.061,d],.016,iron,M.METAL,.018,5)
 }
}
function office(p,l,a,b,n,west){
 const joints=Array.from({length:n+1},(_,j)=>a+(b-a)*j/n)
 sash(p.sub(0,-.075),l,joints,{sill:1.087,base:1.087,head:2.984,frame:black,width:.047,clear:true,transom:1.97,
  coating:.544})
 for(let u of [a,b])edge(p,u,.003,u,-.131,1.087,2.984,wall)
 panel(p,a,b,.028,1.087,0,wall)
 panel(p,a,b,2.984,3.828,0,wall)
 p.box((a+b)/2,1.067,-.044,b-a,.079,.164,iron,M.STONE,3)
 p.front((a+b)/2,2.121,-1.526,b-a+.154,2.326,0x594d42,M.MATTE)
 if(!l)return
 const R=rng(west?430:1430)
 for(let j=0;j<n;j++){
  const x=(joints[j]+joints[j+1])/2,w=joints[j+1]-joints[j]-.034
  const h=west?R.b(1.479,1.931):R.b(1.121,1.872)
  p.front(x,2.961-h/2,-.213,w,h,west?0x796151:0xc0bfad,M.MATTE)
  if(l===2)for(let y=.063;y<h;y+=.071)p.front(x,2.973-y,-.207,w,.013,west?0x625044:0xa2a493,M.MATTE)
  p.box(x,1.171,-.594,w-.122,.079,.62,0xac8b67,M.PLANK)
 }
}
function front(p,l){
 office(p,l,.839,7.063,5,true)
 office(p,l,11.417,17.937,5,false)
 for(let [a,b]of [[0,.839],[7.063,8.058],[10.732,11.417],[17.937,18.712]])panel(p,a,b,.039,3.826,0,wall)
 for(let a of [8.058,10.732])edge(p,a,0,a,-1.221,.026,3.912,0x9c937d)
 const q=p.sub(8.058,-1.226)
 sash(q,l,[0,.78,1.875,2.674],{base:.152,sill:.179,head:2.963,transom:2.347,frame:black,width:.057,
  num:'430',clear:true,doors:[1],coating:.491})
 if(l)room(q,l,.016,2.658,2.972,2.681,0xb19679)
 else q.front(1.337,1.523,-2.641,2.906,2.953,0x453b32,M.MATTE)
 panel(q,0,2.674,2.969,4.051,0,0x887355)
 p.box(9.381,3.871,-.63,2.677,.286,1.268,0x584f40,M.STUCCO,32)
 p.box(9.433,4.028,-.062,4.407,.721,.17,0xc4b999,M.STUCCO)
 shade(p,l,.789,6.55,3.452,1.043,canvas)
 shade(p,l,7.294,4.298,3.991,1.728,0x342e29)
 shade(p,l,11.407,6.658,3.459,1.046,0x4e433a)
 p.box(11.248,2.238,.056,1.049,.332,.139,0xe0decd,M.METAL)
 p.box(10.928,2.239,.13,.275,.256,.014,0x953f34,M.METAL)
 if(!l)return
 sign(p,10.925,2.239,.143,.233,.125,'AJ',0xf1e1d4,'Sans',700,1)
 sign(p,11.385,2.226,.134,.586,.099,'TUTORING',0x332f2a,'Sans',720,0)
 for(let x of [7.696,10.989]){
  p.box(x,2.601,.111,.177,.239,.143,black,M.METAL)
  p.ball(x,2.649,.221,.113,0xe2bc84,M.GLOW,.073,.106,7)
 }
 p.flat(9.381,.166,-.68,1.616,.733,0x534b39,M.MATTE)
 tracklights(q,1.29,-1.113,2.919,1.927,2,l)
 p.box(.416,3.418,.064,.645,.971,.083,0x322c38,M.METAL)
 sign(p,.407,3.738,.115,.588,.084,'FOR LEASE',0xf6f0e9,'Sans',820,0)
 for(let j=0;j<5;j++)p.front(.397,3.073+.074*j,.116,j%2?.433:.345,.018,0xeee8db,M.MATTE)
}
function roof(p,l){
 const plan=[0,0,18.712,0,18.712,-30.482,-1.015,-30.482,-1.015,-24.977,0,-24.977]
 const slope=(x,z)=>3.457-.0063*z
 facet(p,plan,slope,0xbab1a1,M.TIN)
 for(let [u,v,w]of [[3.639,0,7.278],[15.082,0,7.26],[8.853,-30.48,19.727]])
  p.box(u,3.764,v,w,.231,.151,0xcdc2a5,M.STUCCO,3)
 p.box(7.198,3.851,.024,14.406,.074,.192,top,M.METAL,63)
 p.box(16.527,3.853,.026,4.408,.071,.182,top,M.METAL)
 const core=[7.241,-.043,11.646,-.043,11.646,-30.491,7.241,-30.491]
 const h=(x,z)=>4.1529-.0055*z
 facet(p,core,h,0xcdc6af,M.TIN)
 skirt(p,core,h,.689,0xc7bba3,M.STUCCO)
 if(!l)return
 for(let [i,x]of [1.113,9.476,17.453].entries())for(let z of [-8.345,-13.338,-18.892,-24.117]){
  const y=(i===1?h:slope)(x,z)
  p.box(x,y+.109,z,.942,.301,1.728,top,M.METAL,31)
  p.box(x,y+.285,z,.817,.062,1.571,0x799899,M.WINDOW,31)
 }
 for(let [x,z]of [[3.818,-5.826],[2.201,-27.214],[12.163,-28.457]])ventilator(p,l,x,slope(x,z),z,1.464,1.093,.749)
}


function alley(f,l,g){
 const q=f.sub(-39.928,-109.977,-pi/2)
 if(g){
  guard(g,q,.587,0,25.178,0,.079)
  g.rect(q,.278,-.338,.682,.679,.037)
  return
 }
 q.box(12.78,.707,0,24.558,.947,.098,0x794b31,M.PLANK,31)
 q.box(12.791,1.391,.002,24.614,.085,.119,0xa1724c,M.PLANK)
 for(let i=0;i<=13;i++){
  q.box(.484+i*1.891,.773,0,.116,1.275,.142,0x805135,M.PLANK,15)
  if(l===2&&i<13)for(let j=0;j<7;j++)for(let s of [-1,1]){
   const x=.537+i*1.891+j*.249
   q.pipe([x,1.139,.009*s],[x+.194*s,1.358,.009*s],.014,0xa27051,M.PLANK,.014,4)
  }
 }
 const u=q.sub(.242,-.339,pi/2,.136)
 u.box(0,.546,0,.629,.925,.624,0x427293,M.MATTE)
 u.box(0,1.065,0,.699,.118,.689,0x397dad,M.MATTE)
 for(let x of [-.294,.287])u.pipe([x-.052,.096,-.311],[x+.036,.096,-.311],.098,black,M.MATTE,.097,7)
 if(l)u.front(0,.774,.316,.25,.091,0xd4d9cd,M.MATTE)
 const R=rng(426)
 for(let t=0;t<8;t++)tuft(f,-28.574+.431*Math.cos(.772*t),.154,-107.576+.344*Math.sin(.772*t),.133,.228,R.pick([0x647a3b,0x747a4e]),R)
}
const walk=yard([
 [[-39.209,-109.87,-31.203,-109.886,-31.184,-111.123,-28.383,-111.123,-28.387,-109.877,-20.413,-109.872,
   -20.408,-109.384,-39.207,-109.381],.151,0xb9ac94,M.CONCRETE],
 [[-29.158,-108.036,-27.987,-108.032,-28.001,-107.134,-29.132,-107.145],.147,0x7b6242,M.SOIL]
],alley)
export const tutor=site(44737,(b,r,l)=>{
 const f=cal(b),p=f.sub(-39.206,-109.812)
 walk.draw(f,l)
 front(p,l)
 roof(p,l)
 const west=p.sub(0,-24.977,pi/2)
 panel(west,0,24.978,.026,3.831,0,0xb9b39f)
 west.box(12.519,3.836,0,24.929,.079,.124,top,M.METAL)
 edge(f,-40.221,-134.789,-39.206,-134.789,.044,3.779,wall)
 edge(f,-40.221,-140.294,-40.221,-134.789,.071,3.798,wall)
 edge(f,-20.494,-109.812,-20.494,-140.294,.062,3.812,0xbdb6a8)
 const rear=p.sub(18.712,-30.482,pi)
 panel(rear,0,19.728,.029,3.813,0,0xb9ad94)
 serviceDoor(rear,l,9.504,.137,1.181,2.267,0x877c68)
 if(l){
  for(let x of [1.15,17.88])conduit(rear,l,x,.763,3.614)
  for(let x of [1.24,18.76,21.83])conduit(west,l,x,.381,3.602)
 }
},(g,f)=>{
 g.poly(ring(f,outline))
 walk.block(g,f)
},walk.grade,walk.extent)
