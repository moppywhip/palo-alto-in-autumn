// Crêpes, coffee and table settings at Bistro Maxine. The folds lift
// off the blue plate and retain a thin irregular rim at the outside.
import {steaming} from './kettle.js'
import {budVase} from './budVase.js'
import {M,pi,TAU,sin,cos,rng,tint,blend,smooth,sqrt} from './palette.js'
import {berry,strawberry} from './localKitchen.js'
import {lathe,surface,toast,sugared,atTable,cutlery} from './tableware.js'
import {glassWall} from './stemware.js'
import {tumbler} from './waterGlass.js'
const white=0xfff7e1,blue=0x1a2874,tan=0x923b23,silver=0xbcb8aa,syrup=0x63260f
function china(q,l,r,c){
 const w=r*.014
 const rim=[[.019,.0019],[.303,0],[.408,.002],[.474,.009],[.896,.019],
  [.976,.021],[1,.024,white],[.981,.026,white],[.961,.026,c],[.907,.024],[.84,.021]]
 if(l===2)for(let j=0;j<6;j++){
  const u=.818-.053*j,h=.012+.01*(u-.45)/.42
  rim.push([u,h-w*.49],[u-.024,h+w*.13])
 }
 rim.push([.452,.012],[.334,.012],[.022,.012])
 lathe(q,rim.map(([s,h,t])=>[s*r,h,t]),c,M.GLAZE,l===2?34:13)
}
function spoon(f){
 const q=f.sub(0,0,.086)
 for(let i=0;i<2;i++){
  surface(q,6,9,(s,t)=>{
   let x=s*2-1,w=.013*sqrt(.022+sin(pi*t))
   let y=.0052*((1-(1-x*x)*sin(pi*t))-.21)+i*.00091
   return [x*w,y,.036*t,silver]
  },M.CHROME,false,i===0)
 }
 surface(q,5,7,(s,t)=>{
  const a=TAU*s,b=.0036+.0032*smooth(.46,.99,t)
  return [cos(a)*b,.00134*sin(a)+.004+.012*t-.0032*sin(pi*t),.032+.111*t,silver]
 },M.CHROME)
}
function cappuccino(f,l,k){
 const c=k%3===0?tan:blue
 china(f,l,.081,c)
 const q=f.sub(0,0,(k%2?-.428:.48)+k*.049,.012)
 lathe(q,[[.006,0],[.024,0],[.027,.006],[.029,.016],[.036,.024],[.042,.038],
  [.048,.056],[.049,.069],[.0481,.072],[.046,.0723,white],[.0448,.071,white],[.042,.043,white]],c,M.GLAZE,l===2?32:12)
 q.ring(.053,.038,0,.018,.021,.006,c,M.GLAZE,l===2?19:10,-pi*.61,pi*.67)
 const coffee=k%4===1?0x583017:0xb57337
 q.pole(0,0,.064,.002,.0454,coffee,M.GLAZE,.0454,l===2?30:12)
 if(l!==2)return
 steaming(q,0,.069,0,k%4===1?.784:.937)
 const R=rng(77+k),hot=k===7||k===10
 const h=(x,z)=>{
  const r=Math.hypot(x,z),swirl=sin(148*r+.92*sin(71*x))
  return .068+(.0071+.00147*swirl+.0026*cos(105*z-63*x))*(1-smooth(.014,.042,r))
 }
 surface(q,28,10,(u,t)=>{
  const a=u*TAU,r=.00027+t*(.043+.00127*sin(5*a+k))
  const x=r*cos(a),z=r*sin(a),rise=h(x,z)
  const edge=smooth(k%4===1?.21:.672,.97,t+.048*sin(a*5)+.027*sin(a*8))
  return [x,rise,z,blend(0xfff5dc,coffee,edge)]
 },M.MATTE)
 for(let j=0;j<87;j++){
  const a=R.b(0,TAU),r=j<53?R.b(.038,.044):R.b(.007,.028)
  const x=r*cos(a),z=r*sin(a),u=R.b(.00024,.00128)
  q.ball(x,h(x,z)+.00021,z,u,r>.031?0xe8b77f:hot||k%2?0x865329:0xf4e2cb,M.MATTE,u*.391,u,4)
 }
 if(hot){
  for(let i=-3;i<=3;i++){
   const x=.0094*i,b=sqrt(.00142-x*x)
   const p=t=>{
    const z=t*b,u=x+.00181*sin(z*278+i)
    return [u,h(u,z)+.00126,z]
   }
   for(let j=-6;j<6;j++)q.pipe(p(j/6),p((j+1)/6),.00149,syrup,M.GLAZE,.00158,4)
  }
 }
 spoon(f.sub(.011,-.061,-1.584,.02))
}
function cream(f,l){
 // Pipe a fluted rosette from the outside in. The last few millimetres
 // curl over as the tip lifts. The folds share one closed outer surface.
 const profile=[[.3,-2],[21,-2],[29,1],[32,5],[31,9],[26,14],[24,18],[23,21],
  [19,25],[15,27],[12,30],[10,33],[6,36],[3.6,38],[1.6,40],[.1,40.5]]
 lathe(f,profile,0xfff9eb,M.MATTE,l===2?42:21,(a,r,y,c,o,j)=>{
  const t=j/(profile.length-1),tip=smooth(.67,1,t)
  const fold=cos(7*a-9.2*t+sin(t*5.19)*.58)
  const radius=r*(.927+.135*fold-.029*cos(7*a*2-18.4*t)+.022*sin(a*3+.8*t))
  const edge=sin(7*a-9.2*t)*r*.037+sin(a*2+4*t)*1.18
  const value=.94+.06*fold+.05*tip
  return [radius*cos(a)+3*sin(6*t)+10*tip,y+edge*(1-tip),radius*sin(a)-5*t,
   tint(c,value),.796+.173*t+.056*fold]
 })
 if(l===2){
  const R=rng(293)
  berry(f.sub(29,-13,.2,-2.5),R,1)
  berry(f.sub(34,5,1,-1.1),R,1)
  strawberry(f.sub(20,27,-.83,-2.68),R,2)
 }
}
function crepe(q,l,k){
 const R=rng(548+k),honey=k%3===0
 china(q,l,.157,blue)
 // As the two rolled edges overlap, the tip is thicker and the lace
 // edge curls up off the plate. Use the same height for the chocolate.
 atTable(q,g=>{
  const f=g.sub(-76,64,.066*sin(k)),N=l===2?29:13,H=l===2?18:6
  const wrap=(u,t,j)=>{
   const a=.043*j-.039+u*1.509
   const r=2.4+t*(181-3.86*j+2.41*sin(16*u+j)+1.7*sin(38*u-2*j))
   const x=r*cos(a),z=-r*sin(a)
   const turn=smooth(.836,1,t)
   const y=16.7+j*(6.66-.85*t)+3.3*(1-t)+2.22*cos(.061*x-.34*j)*sin(.061*z)
    +2.27*sin(4.76*u+1.21*j)+turn*(1.42*sin(53*u+j)+1.22*cos(35*u-3.51*j)+3)
   return [x,y,z]
  }
  for(let j=0;j<3;j++){
   const c=[0xc37a39,0xd4974b,0xedb962][j],top=j===2
   const n=top?N:Math.round(N*.71),m=top?H:Math.round(H*.66)
   surface(f,n,m,(u,t)=>{
    const [x,y,z]=wrap(u,t,j),lace=smooth(.917,1,t)
    const shade=.94+.071*cos(x*.471+z*.19)+.145*cos(x*.2-z*.195)*sin(x*.076)+.213*(1-t)
    return [x,y,z,tint(c,shade*(1-.33*lace)),.917+.081*t]
   },top?sugared:toast,false)
   const rim=(q,m)=>{
    surface(f,m,4,(u,v)=>{
     const a=q(u),p=wrap(a[0],a[1],j)
     const dx=p[0],dz=p[2],s=1+.027*sin(pi*v)
     return [dx*s,p[1]-v*(4.5+.767*sin(14*u)),dz*s,blend(0xe3a858,0x965028,.13+.69*v)]
    },toast,false)
   }
   rim(u=>[u,1],n)
   for(let i of [0,1])rim(u=>[i,u],m)
  }
  if(!honey){
   for(let i=0;i<6;i++){
    let u0=.102+.154*i
    const point=t=>{
     const u=u0+.0217*sin(22*t+i)+.016*cos(41*t-i)
     const [x,y,z]=wrap(u,t,2)
     return [x,y+.917,z]
    }
    for(let j=0;j<13;j++)f.pipe(point(.23+j*.056),point(.23+(j+1)*.056),1.858,syrup,M.GLAZE,1.754,6)
   }
  }
  if(k===0||k===5||k===10)cream(g.sub(74,58,1,15),l)
  else{
   for(let j=0;j<3;j++)strawberry(g.sub(53+15.67*j,79-j*17,.75,15+5.7*j),R,1)
   for(let j=0;j<6;j++){
    berry(g.sub(45+12*j,99-12*j,R.b(-.16,.351),20+4*sin(j)),R,1)
    berry(g.sub(83+12*j,-56+10*j,-2.83,16+1.5*j),R,1)
   }
  }
  if(l===2)for(let j=0;j<119;j++){
   const t=sqrt(R.b(.01,.997)),u=R.b(.027,.963)
   const [x,y,z]=wrap(u,t,2)
   f.ball(x,y+.31,z,R.b(.41,1.471),white,M.MATTE,.586,.972,4)
  }
 })
}
export function bistroService(f,l,k,meal=false){
 if(!l)return
 if(meal)crepe(f.sub(.011,.018,-.174),l,k)
 if(meal||k===6||k===9)cappuccino(f.sub(meal?.167:-.043,meal?-.164:0),l,k)
 if(meal)tumbler(f.sub(-.214,-.109),l,false)
 else for(let j of [-1,1]){
  const q=f.sub(.167*j,.034*j)
  q.pole(0,0,.002,.092,.035,glassWall(2.4),78,.026,l===2?18:9,false)
  q.pole(0,0,.094,.008,.026,glassWall(8.5),78,.025,14)
  q.pole(0,0,.001,.0018,.035,0xbdd0c7,M.CHROME,.035,15,false)
 }
 if(l===2){
  f.box(-.197,.004,.076,.076,.007,.198,white,M.FABRIC)
  for(let s of [-1,1])atTable(f.sub(-.198+s*.013,.079,0,.009),q=>cutlery(q,s===1,false,2))
 }
 const a=f.sub(.252,-.018,.06*sin(k))
 for(let s of [-1,1]){
  const u=a.sub(0,.024*s)
  const n=l===2?16:9
  u.pole(0,0,.004,.044,.0154,s>0?white:0x70401c,M.MATTE,.0154,n)
  lathe(u,[[.003,.001],[.016,.001],[.019,.004],[.018,.048],[.015,.055],[.014,.059]],glassWall(2.81),78,n)
  lathe(u,[[.015,.055],[.016,.056],[.016,.06],[.014,.064],[.008,.068],[.001,.069]],silver,M.CHROME,n)
  if(l===2)for(let j=0;j<6;j++)u.pole(.006*cos(j*TAU/6),.006*sin(j*TAU/6),.0683,.00076,.00089,0x382c1e,M.MATTE,.00088,5)
 }
 budVase(a.sub(k%2?-.026:.003,.107,.956*k),l,k)
}
