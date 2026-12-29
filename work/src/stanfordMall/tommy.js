// Wraparound shop windows at the west return of AA. Deep painted
// louvres, woven shades, framed island views and folding shirt cabinets.
import {M,pi,TAU,sin,cos,rng,tint} from '../palette.js'
import {sign,pic,textFit} from '../atlas.js'
import {wall,rail,glow,brass,black,milk,canopy} from './shopfront.js'
import {casement,address,entryPair,fitOut,roomShell} from './lease.js'
import {desk,display,runway,box,rack,rounded} from './retail.js'
import {leafPot} from './salon.js'
import {stack,form,jacket} from './merch.js'
import {sofa} from './ddHome.js'
import {fitting,wardrobe,boxRug,riser,mirror,spots} from './fittings.js'
import {tommy as u,rise,fold} from './aaPlan.js'
import {high} from './aaShell.js'

const {w,d,entry:E,width:e}=u
const R=rise-fold,P=pi*.5,H=4.133
const sugar=0xf7e8cc,canvas=0xdac8a4,reeds=0xb7986e,teal=0x2e625d,bark=0x744629,reef=0x315058,brown=0x573523
const cloth=[[0x55716d,0x8bb3a9,0xf4e0b6,0xc97e66,0xbb6350,0xa6452c],[0x2c3847,0x4b6976,0x5b8e97,0x85adba,0xe1dabd,0xe7bd84],[0xe5d6b9,0xcab18d,0x9b805b,0x70654a,0x495944,0x365449]]
function word(){
 return pic('ssc-aa-sail',819,212,(g,w,h)=>{
  textFit(g,'Tommy Bahama',w*.5,h*.546,w*.978,h*.783,'"Snell Roundhand","Georgia",Serif',622,'#fff',0,true)
 })
}
function scene(){
 return pic('ssc-aa-island',523,381,(g,w,h)=>{
  g.fillStyle='#d59876';g.fillRect(0,0,w,h)
  g.fillStyle='#ffe5b1';g.beginPath();g.arc(318,143,41,0,TAU);g.fill()
  g.fillStyle='#406867';g.fillRect(0,177,w,h)
  let r=rng(29)
  for(let k=0;k<43;k++){
   g.fillStyle=r.pick(['#89a691','#cbaf76','#5e7972']);g.fillRect(r()*w,178+r()*160,r.b(13,113),r.b(1,6))
  }
  g.fillStyle='#eac592';g.beginPath();g.moveTo(0,289);g.quadraticCurveTo(252,265,561,365);g.lineTo(564,410);g.lineTo(0,410);g.fill()
  for(let [x,y,a,k]of [[112,76,.164,.781],[172,119,.428,.717],[426,143,-.321,.66]]){
   g.save();g.translate(x,y);g.scale(k,k);g.rotate(a)
   g.strokeStyle='#3c5347';g.lineWidth=18;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-24,111,21,294);g.stroke()
   for(let i=0;i<11;i++){
    g.rotate(.56)
    g.fillStyle=i%2?'#254d43':'#565e34'
    g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(31,-49,124,5);g.quadraticCurveTo(42,-11,0,0);g.fill()
   }
   g.restore()
  }
 })
}
function louvre(q,l,x,X,y,h){
 wall(q,x,X,y,h,reef,M.MAPLE,.187,.016)
 let n=l===2?21:11
 for(let i=0;i<n;i++)q.box((x+X)*.5,y+(i+.5)*h/n,.042,X-x-.074,h*.616/n,.109,teal,M.MAPLE,51)
 for(let b of [x,X])q.box(b,y+h*.5,.062,.046,h+.079,.162,reeds,M.MAPLE)
}
function window(q,l,x,X){
 wall(q,x,X,0,.39,canvas,M.CUT_STONE,.27,.044)
 casement(q,l,x,X,.389,3.512,3,brown,-.117,.115,2.633,.284,.063)
 rail(q,x,X,.393,.368,.109,reeds,-.017,M.MAPLE)
}
function face(q,l){
 let A=E-e*.5,B=E+e*.5
 wall(q,0,w,3.521,high-3.521,canvas,M.TRAVERTINE,.296,.067)
 for(let [x,X]of [[0,.566],[4.179,A],[B,7.221],[11.762,w]]){
  wall(q,x,X,0,3.526,sugar,M.STUCCO,.328,.072)
  louvre(q,l,x+.022,X-.022,.63,2.537)
 }
 window(q,l,.57,4.177)
 window(q,l,7.225,11.764)
 entryPair(q,l,u,3.525,brown,-.137,brass,true,2.679)
 let t=q.sub(0,-R,P)
 wall(t,0,R,3.519,high-3.519,canvas,M.TRAVERTINE,.316,.064)
 for(let [x,X]of [[0,4.912],[9.546,11.091],[15.954,R]])wall(t,x,X,0,3.522,sugar,M.STUCCO,.353,.076)
 window(t,l,4.912,9.546)
 window(t,l,11.091,15.954)
 for(let x of [2.587,10.307,16.487])louvre(t,l,x-.398,x+.398,.419,2.949)
 for(let [f,x,X]of [[q,0,w],[t,0,R]]){
  canopy(f,x+.141,X-.12,1.158,3.604,bark,reeds,l,{slats:true,h:.154,n:10})
  rail(f,x,X,5.277,.441,.139,sugar,-.039,M.TRAVERTINE)
  for(let h of [5.442,6.304])rail(f,x,X,h,.393,.062,0xb49976,-.041)
 }
 q.front(5.846,4.517,.132,4.976,1.017,brown,M.SIGN,word())
 t.front(10.321,4.512,.133,4.616,.986,brown,M.SIGN,word())
 address(q,l,E,3.066,-.074,.439,1090,milk)
}
function fan(q,l){
 q.pole(0,0,3.156,.962,.021,brown,M.METAL)
 q.pole(0,0,3.071,.192,.168,bark,M.METAL,.111,11)
 for(let j=0;j<5;j++){
  let t=q.sub(0,0,j*TAU/5)
  t.box(.528,3.196,.043,.955,.046,.118,reeds,M.MAPLE)
  t.ball(.987,3.197,.052,.274,bark,M.MAPLE,.023,.139,6)
 }
 q.ball(0,3.045,0,.149,glow,M.GLOW,.081,.163,8)
}
let rows=[
 [2.243,-1.159,3.146,1.187,-.096,'see',0],[9.475,-1.162,3.717,1.292,.048,'see',1],
 [.7,-3.675,3.284,.751,P,'rail',1],[.701,-8.727,3.77,.778,P,'rail',2],
 [.681,-13.288,3.728,.75,-P,'shirts',1],[.707,-16.952,2.331,.737,-P,'shirts',2],
 [w-.559,-4.455,3.962,.715,P,'shirts',0],[w-.55,-8.631,3.743,.72,P,'shirts',2],
 [w-.569,-13.916,3.848,.705,P,'shirts',1],
 [4.476,-4.915,3.71,1.317,-.089,'stock',0],[9.458,-5.131,2.957,.682,P,'rail',0],
 [6.358,-8.174,4.365,.743,pi,'rail',1],[2.599,-9.299,.873,.844,0,'pot'],
 [4.23,-12.044,3.043,1.155,.022,'stock',2],
 [8.989,-11.716,2.473,.969,-.175,'sofa'],[8.125,-13.804,.824,.821,0,'pot'],
 [6.262,-16.47,3.621,1.07,0,'cash'],[2.319,-18.907,2.657,.438,0,'room'],[9.817,-18.907,2.612,.415,0,'room']
]
function draw(q,l){
 face(q,l)
 roomShell(q,u,H,sugar,M.STUCCO,14,canvas)
 wall(q.sub(0,-d,P),0,d-R,0,H,sugar,M.STUCCO,.128,.011)
 if(!l)return
 for(let x of [1.64,6.113,10.749])runway(q,l,x,-1.323,x,1.116-d,3.821,9,bark)
 for(let z of [-3.137,-6.228,-9.513,-12.893,-16.144])q.box(w*.5,H-.129,z,w-.159,.233,.212,canvas,M.MAPLE)
 for(let x of [3.846,8.362])for(let z of [-4.652,-10.85,-15.24])fan(q.sub(x,z),l)
 let t=q.sub(6.169,-18.918)
 t.box(0,2.041,.032,3.71,2.602,.087,brown,M.MAPLE)
 t.front(0,2.037,.089,3.54,2.474,milk,M.SIGN,scene())
 boxRug(q.sub(8.654,-11.745),3.849,3.916,0xdcb78c,0xa7714d)
 spots(q,l,rows,(p,W,D,key,j)=>{
  if(key==='see')riser(p,l,W,D,.377,reeds,M.MAPLE,[[-.753,0,.19,cloth[j][1],true],[.016,.087,-.043,cloth[j][2],false],[.83,-.017,-.123,cloth[j][4],false]])
  if(key==='shirts')wardrobe(p,l,W,D,2.744,reeds,bark,cloth[j],1,j===2?2:0)
  if(key==='rail')rack(p,W-.111,l,cloth[j],1,bark)
  if(key==='room')fitting(p,l,W,3.262,canvas,brown,teal,'')
  if(key==='cash')desk(p,l,W,D,teal,M.PLANK,canvas)
  if(key==='sofa')sofa(p,l,W,teal)
  if(key==='pot')leafPot(p,l,1.384,brown)
  if(key==='stock'){
   display(p,W,D,.856,reeds,l,cloth[j],1,true)
   for(let s of [-1,1]){
    let f=p.sub(W*.37*s,0,0,1.119)
    f.pole(0,0,0,.029,.19,canvas,M.FABRIC,.178,11)
    f.pole(0,0,.018,.074,.119,canvas,M.FABRIC,.092,11)
    f.pole(0,0,.074,.033,.101,brown,M.FABRIC,.094,11)
   }
  }
 })
}
export function tommy(plan){
 fitOut(plan,u,draw,rows,[[2.083,-3.998,3.03,20,teal],[5.611,-6.32,1.518,26,0x99433c],[8.624,-4.328,-.042,32,reeds],[10.706,-7.261,-.251,29,reef],[4.583,-10.392,1.732,23,0xc98b61],[2.721,-13.938,2.791,28,brown],[5.985,-17.633,1.576,31,teal],[7.13,-15.238,-1.483,21,canvas]],
 [[3.254,-2.558,3.461,.975],[8.938,-2.339,3.622,.923],[4.117,-6.723,3.554,.977],[9.663,-7.217,3.849,.906],[3.721,-11.121,3.614,.881],[9.509,-11.088,3.541,.912],[6.609,-15.311,4.189,1.121],[6.172,-17.537,3.883,1.017]],M.STRIP_OAK,0xd8b990)
}
