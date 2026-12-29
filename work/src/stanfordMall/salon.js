// Small fittings used at the jewelers and the apothecary. Openings
// are real arches. The material behind each shallow case is independent
// of the light spilling onto the displays.
import {M,pi,TAU,sin,cos,min,max,tint,rng} from '../palette.js'
import {glazing} from '../display.js'
import {pic} from '../atlas.js'
import {milk,wall,openPair} from './shopfront.js'
import {necklace} from './merch.js'

export const gold=0xc39b5f,silver=0xc9c1b8,alabaster=0xf5edda,charcoal=0x373535
const pearl=0xfbefe7
export function roundArch(q,x,w,h,H,d,c,l,gate=false,metal=gold){
 const f=q.sub(x,0),r=w*.5,y=h-r
 const p=(a,z=0)=>f.p(r*cos(a),y+r*sin(a),z)
 const N=l===2?22:13
 for(let j=0;j<N;j++){
  const a=j*pi/N,b=(j+1)*pi/N
  const A=r*cos(a),B=r*cos(b)
  f.b.quad(p(b),p(a),f.p(A,H,0),f.p(B,H,0),c,M.STUCCO)
  f.b.quad(p(a,-d),p(b,-d),f.p(B,H,-d),f.p(A,H,-d),c,M.STUCCO)
  f.b.quad(p(b,-d),p(a,-d),p(a),p(b),tint(c,.862),M.TRAVERTINE)
  if(l){
   f.pipe([A,y+r*sin(a),-.071],[B,y+r*sin(b),-.071],.025,metal,M.METAL,.025,5,false)
   f.pipe([A,y+r*sin(a),-.123],[B,y+r*sin(b),-.123],.011,milk,M.GLOW,.011,5,false)
  }
  f.b.tri(f.p(0,y,-d+.023),p(a,-d+.023),p(b,-d+.023),110<<16,78,null,[.5,0,1,0,1,1])
 }
 for(let s of [-1,1]){
  f.box((r+.04)*s,y/2,-d*.5,.082,y,d,c,M.STUCCO,15)
  f.box(s*(r-.012),y*.5,-.071,.032,y,.043,metal,M.METAL,15)
 }
 if(gate)openPair(f,0,-d+.054,w-.031,y,metal,l,{split:min(y-.017,2.728),silver:metal})
 else{
  glazing(f,0,w,.175,y,1,metal,l,-d+.033,0,.029,.451)
  wall(f,-r,r,0,.172,c,M.LIMESTONE,d)
 }
}
export function leafPot(q,l,k=1,c=0xe3d4bf,white=false){
 const P=rng(q.x+q.z)
 q.pole(0,0,.009,k*.477,k*.209,c,M.TRAVERTINE,.262*k,11)
 q.pole(0,0,.488*k,.017,.218*k,0x473526,M.SOIL,.211*k,10)
 if(!l)return
 for(let i=0;i<6;i++){
  let u=q.sub(0,0,TAU*i/6,.486*k)
  const h=P.b(.438,.911)*k
  u.pipe([0,0,0],[.065*k,h,.116*k],.008,0x645c46,M.MATTE,.006,4,false)
  for(let j=0;j<3;j++){
   const x=j%2?.139:-.103
   const a=[.036*k,h*(.382+.17*j),.076*k],b=[x*k,h*(.451+.151*j),.222*k],p=[x*k*.317,h*(.588+.173*j),.172*k]
   let color=P.pick([0x517149,0x818c4a,0x446737,0x669246])
   u.b.tri(u.p(...a),u.p(...b),u.p(...p),color,M.FABRIC)
   u.b.tri(u.p(...p),u.p(...b),u.p(...a),tint(color,.786),M.FABRIC)
  }
  if(white&&l===2)u.ball(.071*k,h,.131*k,.114*k,0xf2f0df,M.MATTE,.087*k,.118*k,6)
 }
}
export function ring(q,x,y,z,r,c=gold,m=M.CHROME,thickness=.007,n=9){
 let p=[x+r,y,z]
 for(let j=1;j<=n;j++){
  let a=TAU*j/n,s=[x+r*cos(a),y+r*sin(a),z]
  q.pipe(p,s,thickness,c,m,thickness,4,false)
  p=s
 }
}
export function gem(q,l,c=0x96bece,k=1){
 let n=l===2?8:5
 for(let i=0;i<n;i++){
  let A=TAU*i/n,B=TAU*(i+1)/n
  const p=(a,y,r)=>q.p(r*k*cos(a),y*k,r*k*sin(a))
  q.b.tri(p(A,.069,.084),p(B,.069,.084),q.p(0,0,0),tint(c,i%2?.754:1.247),M.CHROME)
  q.b.quad(p(B,.069,.084),p(A,.069,.084),p(A,.119,.051),p(B,.119,.051),tint(c,i%3?1.25:.891),M.METAL)
  q.b.tri(p(B,.119,.051),p(A,.119,.051),q.p(0,.124*k,0),0xfaf9e8,M.CHROME)
 }
}
export function tray(q,w,l,c=pearl,style=0){
 const R=rng(q.x*1.741+q.z)
 q.box(0,.036,0,w,.072,.311,c,M.MATTE,31)
 q.box(0,.073,.153,w,.017,.016,tint(c,.84),M.MATTE)
 const n=max(2,Math.floor(w/.17))
 for(let j=0;j<n;j++){
  let x=(j-(n-1)*.5)*w/n
  let color=j%2===1?0xcfac72:0xdacebb
  const a=q.sub(x,.036,0,.074)
  if(style===2)gem(a,l,R.pick([0x9aadc6,0x9eb1c4,0xbd939d,0xc4b598]),.747)
  else if(style===1){
   a.box(0,.067,0,.114,.134,.071,c,M.MATTE)
   if(l===2)ring(a,0,.081,.039,.043,color)
   a.ball(0,.027,.051,.012,0xe2ded8,M.CHROME,.019,.013,5)
  }else{
   a.box(0,.017,0,.108,.032,.121,0xe2d6c9,M.FABRIC)
   if(l===2&&j%2===0)ring(a,0,.049,0,.029,color,M.CHROME,.006,7)
   a.ball(0,.066,.006,.021,color,M.CHROME,.021,.023,5)
  }
  if(l===2)q.flat(x,.076,.101,.039,.034,0xfffcdf,M.MATTE)
 }
}
export function caseRow(p,w,l,c,style=0){
 if(!l)return
 const n=Math.ceil(w/.649)
 for(let j=0;j<n;j++){
  let x=(j-(n-1)*.5)*w/n,f=p.sub(x,0)
  if(j%3===1)necklace(f,c,l,.997)
  else tray(f,w/n*.928,l,c,style===2?2:j%2)
 }
}
export function portrait(k){
 return pic('ssc.salon.face'+k,148,221,(g,w,h)=>{
  const skins=['#dca876','#ba784c','#804934','#dc9667','#cf9459']
  const coats=['#29252b','#f6f1ec','#28242a','#b94a3c','#d8bdb0']
  const hair=['#474041','#5e3326','#2b2222','#422622','#8f643d']
  const ground=['#e9dbc9','#f2d8cf','#efd9bb','#fcf7ee','#dfd1b9']
  let i=k%5
  function oval(x,y,a,b,c,angle=.016){
   g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,angle,0,TAU);g.fill()
  }
  const line=(x,y,u,v,c,d)=>{g.strokeStyle=c;g.lineWidth=d;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()}
  g.fillStyle=ground[i];g.fillRect(0,0,w,h)
  g.translate(75,95);g.rotate(i%2?-.147:.127)
  oval(-10,-4,58,81,hair[i],-.029)
  oval(-8,34,61,67,hair[i],-.017)
  oval(2,124,114,57,coats[i])
  oval(1,51,23,52,skins[i])
  oval(-1,-6,48,67,skins[i],.119)
  oval(-38,-42,25,54,hair[i],.43)
  oval(19,-57,19,45,hair[i],-1.019)
  oval(-48,-6,9,15,skins[i])
  oval(-47,15,6,15,'#f4dd9f')
  oval(-47,16,3,11,ground[i])
  for(let s of [-1,1]){
   let x=19*s+7
   oval(x,-9,10,3.5,'#fffff1',-.12*s)
   oval(x+1,-9,4,4,'#302720')
   line(x-10,-18,x+7,-21,'#422e25',3)
  }
  line(10,-4,16,15,'#95583d',1.8);line(16,15,7,16,'#99563b',1.8)
  oval(10,27,13,4,'#a2473e',-.041)
  if(k>3){line(-23,72,4,93,'#d4b058',1.8);line(4,93,22,72,'#d7ba69',1.8);oval(4,93,5,7,'#f2d995')}
 })
}
