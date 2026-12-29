// Crêpes, coffee and table settings at Bistro Maxine. The folds lift
// off the blue plate and retain a thin irregular rim at the outside.
import {M,pi,TAU,sin,cos,rng} from './palette.js'
import {lathe} from './tableware.js'
import {rocks} from './stemware.js'
const white=0xfff7e1,blue=0x284386,tan=0x954721,silver=0xbcb8aa,syrup=0x63260f,plum=0x62172a
function china(q,l,r,c){
 lathe(q,[[r*.045,.003],[r*.52,.002],[r*.86,.012],[r*.992,.023],[r,.027],[r*.975,.027],[r*.83,.019],[r*.54,.013],[r*.03,.013]],c,M.GLAZE,l===2?28:13)
 for(let i of [0,1])q.pole(0,0,.022+i*.003,.0018,r*(.879+i*.038),i?c:0x8d8a90,M.GLAZE,r*(.886+i*.038),l===2?25:13,false)
}
function cappuccino(f,l,k){
 const c=k%3===0?tan:blue
 china(f,l,.084,c)
 const q=f.sub(0,0,k%2?-.428:.48,.012)
 lathe(q,[[.019,0],[.026,.003],[.029,.016],[.043,.038],[.05,.072],[.05,.081],[.047,.083,white],[.046,.076,white],[.041,.056,white]],c,M.GLAZE,l===2?21:11)
 q.ring(.051,.05,0,.018,.021,.007,c,M.GLAZE,11,-pi*.61,pi*.67)
 q.pole(0,0,.074,.002,.046,0xa95d2d,M.GLAZE,.046,20)
 if(l===2){
  for(let j=0;j<5;j++){
   q.ball(.004*sin(j),.076,-.023+j*.01,.013+.008*sin(j*.851),0xf6deb5,M.GLAZE,.001,.009,8)
  }
  q.pipe([-.047,.02,.044],[-.063,.025,-.073],.003,silver,M.CHROME,.003,5)
  q.ball(-.047,.02,.043,.012,silver,M.CHROME,.004,.021,6)
 }
}
function crepe(q,l,k){
 const r=rng(548+k),honey=k%3===0
 china(q,l,.157,blue)
 const f=q.sub(-.065,.067,.099*sin(k),.023)
 for(let j=0;j<3;j++){
  let h=.006*j,n=l===2?22:9
  const u=f.sub(.004*j,-.003*j,.064*j)
  const a=(v,i)=>u.p(.102*v*cos(i),.008+h+.003*sin(27*i)*v,-.102*v*sin(i))
  for(let t=0;t<n;t++){
   let start=t*1.456/n,end=(t+1)*1.456/n,pa=a(0,0),p=a(1.746,start),b=a(1.746,end)
   f.b.tri(pa,p,b,r.pick([0xd5964e,0xe3aa63,0xeac381,0xd99e5b]),-125)
   f.b.quad(p,b,[b[0],b[1]-.003,b[2]],[p[0],p[1]-.003,p[2]],0xd58c41,M.MATTE)
  }
 }
 if(!l)return
 if(!honey)for(let i=0;i<4;i++){
  let p=f.sub(.033+.027*i,0)
  for(let j=0;j<7;j++){
   let pt=t=>[.009*sin(t*1.389),.0265,-.016*t]
   p.pipe(pt(j),pt(j+1),.002,syrup,M.GLAZE,.002,4)
  }
 }
 for(let j=0;j<11;j++){
  let x=.052+.017*(j%4),z=-.084+.017*Math.floor(j/4)
  q.ball(x,.036+.007*sin(j*1.8),z,.013,j%3===2?plum:j%2?0xa02b27:0x353347,M.GLAZE,.013,.012,6)
 }
 if(l===2)for(let j=0;j<39;j++){
  let x=r.b(.009,.126),z=r.b(-.089,-.014)
  f.ball(x,.0257,z,.0018,white,M.MATTE,.001,.002,4)
 }
}
export function bistroService(f,l,k,meal=false){
 if(!l)return
 if(meal)crepe(f.sub(.011,.018,-.174),l,k)
 cappuccino(f.sub(meal?.174:-.043,meal?-.13:0),l,k)
 rocks(f.sub(-.214,-.109),l,.104,.032,.042)
 if(l===2){
  f.box(-.197,.004,.076,.076,.007,.198,white,M.FABRIC)
  for(let s of [-1,1]){
   const t=f.sub(-.198+s*.013,.079,0,.012)
   t.box(0,0,0,.008,.005,.139,silver,M.CHROME)
   if(s===-1)for(let j=-1;j<=1;j++)t.box(.006*j,0,-.079,.003,.004,.047,silver,M.CHROME)
   else t.box(0,0,-.058,.013,.004,.073,silver,M.CHROME)
  }
 }
 let a=f.sub(.254,-.023)
 for(let s of [-1,1]){
  let z=.024*s
  a.pole(0,z,0,.072,.022,s>0?white:0x77452b,M.GLAZE,.019,8)
  a.pole(0,z,.073,.017,.021,silver,M.CHROME,.015,9)
 }
 a.pole(0,.088,0,.114,.027,0xb89369,M.GLAZE,.022,11)
 for(let i=0;i<5;i++){
  let x=.038*cos(i*2.15),z=.088+.024*sin(i*2.15)
  a.pipe([0,.063,.088],[x,.182,z],.002,0x4e672e,M.MATTE,.002,4)
  a.ball(x,.176,z,.021,i%2?0xe28732:0xc75723,M.FABRIC,.021,.017,5)
 }
}
