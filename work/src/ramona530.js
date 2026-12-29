// The Monterey balcony at 530. Street view, then the way back out
// through the common arch as seen from inside either shop.
import {M,pi,sin,cos,max,tint} from './palette.js'
import {Frame} from './mesh.js'
import {sign} from './atlas.js'
import {walls,lantern} from './laneDetails.js'
import {reveal} from './millwork.js'
import {glazing} from './display.js'
import {arcade530 as hall,ramona530,mansoor,forestSpa} from './ramona530Plan.js'
const oak=0x79503c,stile=0x634534,cream=0xf8eee0,black=0x272320,brass=0xb79151,white=0xfaf7e6
// The arched pane has a continuous glass fan above the horizontal
// transom. Terminate the individual glazing bars at its elliptical rim.
function fan(q,l,w,y,r,b,count,z,c,fill=false){
 const h=w/2,n=l===2?24:12
 const p=q.sub(0,z)
 const height=x=>y+r*Math.sqrt(max(0,1-x*x/(h*h)))
 for(let j=0;j<n;j++){
  const pt=i=>p.p(-h*cos(pi*i/n),y+r*sin(pi*i/n),0)
  p.b.tri(p.p(0,y,0),pt(j+1),pt(j),0x460000,78)
  if(fill){
   const a=pt(j),b=pt(j+1)
   const top=v=>[v[0],q.y+y+r+.024,v[2]]
   p.b.quad(a,b,top(b),top(a),cream,M.STUCCO)
  }
 }
 glazing(p,0,w,b,y,1,c,l,0,0,.071,.273)
 for(let t of [-1,1]){
  p.ring(0,y,.068*t,h-.021,r-.023,.064,c,M.PLANK,n)
  p.box(t*(h-.016),(y+b)/2,0,.113,y-b,.158,c,M.PLANK)
 }
 p.box(0,y,0,w,.092,.163,c,M.PLANK)
 for(let j=1;j<count;j++){
  const x=w*(j/count-.5),H=height(x),low=count===5?b:y
  p.box(x,(H+low)/2,0,.041,H-low,.083,c,M.PLANK)
 }
}
function tablePlaque(f,x,y,spa,l){
 if(!l)return
 const q=f.sub(x,.046,0,y)
 q.box(0,0,0,.578,.227,.061,black,M.METAL)
 q.disk(0,-.054,.028,.218,.144,black,M.METAL,24)
 if(l===2){
  for(let i of [-1,1]){
   q.ball(.263*i,.086,.033,.009,brass,M.CHROME,.009,.006,6)
   q.box(0,.106*i,.032,.567,.006,.006,brass,M.METAL)
  }
 }
 sign(q,0,.045,.041,.284,.053,spa?'FOREST':'MANSOOR',0xe6c594,'Fraunces',534,6)
 sign(q,0,-.044,.041,.447,.051,spa?'SPA BOUTIQUE':'FINE JEWELERS',0xdabe87,'Fraunces',493,5)
}
export function shopGlass(v,w,l,spa){
 const g=v.sub(0,-.151)
 v.box(0,.278,-.091,w,.375,.217,cream,M.STUCCO)
 v.box(0,.445,-.073,w+.069,.078,.338,0xa28369,M.STONE)
 fan(v,l,w,2.182,1.192,.488,7,-.151,oak)
 for(let s of [-1,1]){
  const x=s*(w*.5-.498)
  g.box(x,1.33,0,.056,1.692,.125,oak,M.PLANK)
  for(let y of [.834,1.542])g.box(s*(w*.5-.238),y,0,.477,.046,.118,oak,M.PLANK)
 }
 if(spa){
  sign(g,.007,1.831,.013,1.816,.112,'FOREST SPA BOUTIQUE',0x382615,'Sans',625,4)
  sign(g,.005,1.718,.013,.604,.056,'PALO ALTO',0x382615,'Sans',524,9)
  sign(g,0,1.839,.018,1.816,.112,'FOREST SPA BOUTIQUE',white,'Sans',555,4)
  sign(g,0,1.723,.018,.604,.056,'PALO ALTO',white,'Sans',464,9)
 }else{
  sign(g,0,2.449,.074,1.461,.184,'MANSOOR',0xe9c487,'Fraunces',585,7)
  sign(g,0,2.298,.075,1.161,.084,'FINE JEWELERS',0xf0d7a6,'Sans',595,11)
 }
}
export function sharedEntry(q,l){
 const {w,d}=hall
 q.box(0,.107,d/2,w,.098,d,0xb37652,M.TILE)
 q.front(0,2.224,0,w,4.273,cream,M.STUCCO)
 // A small curtained window at the back of the passage.
 const sash=q.sub(0,.111)
 sash.box(0,1.586,-.062,1.276,2.232,.113,stile,M.PLANK)
 sash.front(0,1.586,.002,1.171,2.119,0xdbc9b5,M.FABRIC)
 if(l)for(let j=-12;j<=12;j++)
  sash.pole(j*.043,.011,.527,2.121,.024,tint(0xe3d6c4,.932+.062*cos(8*j)),M.FABRIC,.023,6)
 glazing(sash,0,1.21,.503,2.671,3,stile,l,.081,1.572,.051,.324)
 for(let i of [-1,1])sash.box(0,1.586+.533*i,.081,1.211,.048,.109,stile,M.PLANK)
 sash.box(0,.476,.124,1.396,.089,.199,0x8c6b58,M.STONE)
 lantern(q,0,2.662,d*.541,l,.499)
 for(let t of ramona530){
  const p=t.frame(q.b),z=t.offset,a=t.door,r=t.opening,Y=t.height
  const spa=t===forestSpa,c=spa?oak:stile
  walls(p,-t.half,t.half,-.071,3.732,[[a,r,0,Y+.417]],cream,M.EGGSHELL)
  const inner=reveal(p,a,r,0,Y+.417,z,c,M.PLANK)
  fan(inner,l,r,Y+.071,.33,Y+.065,4,0,c,true)
  // The two solid kick plates are carried by the moving leaves.
  t.entrance(q.b,l,null,(h,k,s,W)=>{
   h.box(0,.246,-.007,W-.038,.393,.124,c,M.PLANK)
   h.front(0,.245,.064,W-.166,.286,tint(c,.86),M.MAPLE)
   h.box(0,1.134,.047,W-.051,.075,.084,c,M.PLANK)
   h.box(0,1.72,.022,W-.05,.046,.082,c,M.PLANK)
   h.box(0,1.259,-.003,.039,1.622,.085,c,M.PLANK)
   if(k){
    h.box(-s*.309,1.313,.068,.18,.094,.015,brass,M.METAL)
    sign(h,-s*.309,1.313,.078,.143,.046,'PULL',black,'Sans',615,4)
   }
  })
  tablePlaque(p,a+(spa?-1:1)*.896,1.587,spa,l)
 }
}
export function side530(b,l){
 // Two lights face the Wine Room rather than the street. The glazing
 // grid reaches the spring of the arch and continues into the fan.
 const q=new Frame(b,mansoor.x,hall.north,pi)
 const lights=[[-3.886,1.849],[-1.714,1.843]]
 const service=1.861
 walls(q,-mansoor.half,mansoor.half,.076,3.858,
  lights.map(([x,w])=>[x,w,.653,2.934]).concat([[service,1.115,.189,2.579]]),cream,M.EGGSHELL)
 for(let [x,w] of lights){
  const v=q.sub(x,0)
  reveal(v,0,w,.653,2.934,.106,cream)
  fan(v,l,w,2.706,.207,.656,5,-.103,oak,true)
  for(let j=1;j<5;j++)v.box(0,.649+j*.409,-.11,w,.047,.106,oak,M.PLANK)
  v.box(0,.641,-.078,w+.091,.08,.364,oak,M.PLANK)
  for(let s of [-1,1])v.box(s*(w*.5+.019),1.682,-.044,.089,2.128,.183,oak,M.PLANK)
 }
 const h=reveal(q,service,1.115,.189,2.579,.147,stile,M.PLANK)
 glazing(h,0,1.116,.516,2.497,3,stile,l,0,1.42,.052)
 for(let t of [.943,1.979])h.box(0,t,.008,1.112,.045,.115,stile,M.PLANK)
 h.box(0,.366,0,1.125,.393,.158,stile,M.PLANK)
 h.box(0,2.536,0,1.125,.116,.16,stile,M.PLANK)
 h.box(-.419,1.105,.104,.091,.226,.023,brass,M.METAL)
 h.ball(-.417,1.134,.152,.032,brass,M.CHROME,.034,.042,8)
 const upper=q.sub(-2.006,.045,0,4.665)
 for(let j=0;j<2;j++){
  const v=upper.sub(-2.441*j,.035)
  v.box(0,.652,0,.934,1.393,.113,oak,M.PLANK)
  for(let k of [-1,1])for(let t=-1;t<2;t++)v.front(k*.206,.652+.424*t,.072,.377,.386,0x614e42,M.WINDOW)
  v.box(0,-.052,.057,1.121,.094,.214,0xd2b38c,M.STONE)
 }
}
export function shopShell(t,b,l){
 const f=t.frame(b),h=t.ceiling,w=t.width,d=t.depth
 const spa=t===forestSpa,side=spa?1:-1
 const trim=spa?0xc7b4a0:0x744229
 f.flat(0,.006,-d*.5,w,d,spa?0xb5a38d:0xbf8759,spa?M.LIMESTONE:M.MAPLE)
 f.box(0,h+.078,-d*.5,w,.152,d,0xf5ebd7,M.EGGSHELL,32)
 const back=f.sub(side*t.half,-d/2,side*pi/2)
 back.front(0,h/2,0,d,h,cream,M.EGGSHELL)
 back.box(0,.077,.026,d,.154,.051,trim,M.PLANK)
 f.box(0,h-.103,-d+.123,w,.196,.241,cream,M.EGGSHELL)
 f.box(0,.081,-d+.062,w,.147,.053,trim,M.PLANK)
 if(spa)f.front(0,h/2,-d+.018,w,h,0xe9e0d4,M.EGGSHELL)
 if(l){
  for(let p of [-1,1])f.box(p*t.half,h-.138,-d*.5,.314,.252,d,cream,M.EGGSHELL)
 }
 return f
}
