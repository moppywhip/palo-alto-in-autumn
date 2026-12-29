// Free-standing touch directories. A newly drawn plan marks the viewer's
// position. The printed blocks follow the mall itself, not the desktop map.
import {M,pi,TAU} from '../palette.js'
import {pic,sign,textFit} from '../atlas.js'
import {site} from './axis.js'
import {chrome,black,milk} from './shopfront.js'
const coal=0x1f2021,chalk=0xe5ded1
function map(x,z){
 const X=v=>259+v*.474,Z=v=>151+v*.475
 const ex=Math.round(X(x)),ez=Math.round(Z(z))
 return pic('ssc.directory.'+ex+'.'+ez,344,564,(g,w,h)=>{
  const block=(u,v,W,H,c)=>{g.fillStyle=c;g.fillRect(u,v,W,H)}
  const text=(s,x,z,w,h,size=500,c='#364548',font='Sans')=>textFit(g,s,x,z,w,h,font,size,c,6)
  const disk=(x,z,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,z,r,0,TAU);g.fill()}
  const line=(p,c,d=1)=>{
   g.lineWidth=d;g.strokeStyle=c;g.beginPath()
   p.forEach(([x,z],i)=>i?g.lineTo(x,z):g.moveTo(x,z));g.stroke()
  }
  block(0,0,w,h,'#f4f6f2')
  block(0,0,w,47,'#26383e')
  text('STANFORD',w*.5,15,141,13,700,'#fdfcf2')
  text('SHOPPING CENTER',w*.5,31,167,12,495,'#fcfbef')
  block(0,47,w,231,'#dae1dc')
  for(let i=0;i<16;i++)block(39+i*17,219,11,54,'#c5cbc5')
  for(let i=0;i<8;i++)block(295,74+i*17,19,12,'#bcc6c1')
  line([[7,193],[36,159],[81,129],[130,94],[221,55],[325,55],[325,266]],'#a0b1ac',7)
  const gold='#a37551',aqua='#79a39d',lime='#88a388',berry='#ad7b78',navy='#516781'
  for(let [x,z,w,d,c]of [
   [-260,32,63,78,gold],[-273,-61,47,78,aqua],[-277,2,49,28,aqua],
   [-222,-62,53,51,navy],[-162,-57,49,48,navy],[-168,-104,58,39,berry],
   [-109,-57,46,48,lime],[-58,-57,59,48,lime],[-71,-147,48,48,aqua],
   [8,-85,43,76,navy],[56,-57,26,43,gold],[57,-151,41,43,gold],
   [-178,8,69,59,berry],[-174,79,66,33,berry],[-98,8,45,59,aqua],[-98,79,44,36,aqua],
   [-44,9,39,57,gold],[-45,79,45,36,berry],[6,39,56,68,navy],
   [-355,97,52,55,gold],[-325,72,47,23,berry],[-307,39,37,22,lime]
  ])block(X(x),Z(z),w*.474,d*.475,c)
  for(let [x,z,r]of [[-85,2,1],[-106,-2,2],[-98,66,1],[-9,-5,1],[39,8,2],[-80,73,2]])disk(X(x),Z(z),2.2*r,'#587959')
  text('GARDEN WALK',186,150,81,4.9,600)
  text('EL CAMINO REAL',296,64,67,4.4,400)
  text('QUARRY ROAD',239,265,56,6,500)
  disk(ex,ez,7.9,'#fff');disk(ex,ez,5.8,'#ad4f32');disk(ex,ez,2.2,'#f7f1dc')
  block(0,279,w,41,'#fcf9ef')
  text('YOU ARE HERE',92,300,121,11,650,'#ae4f33')
  text('DIRECTORY',255,300,97,10,640)
  for(let [i,s]of ['SHOPS','DINING','GUEST SERVICES','RESTROOMS','PARKING'].entries()){
   let y=341+40*i
   block(12,y-21,w-24,1,'#d1d6d0')
   disk(31,y,8,'#648e86')
   text(s,152,y,176,12,491)
   text('›',w-33,y,15,17,650)
  }
  block(0,524,w,40,'#273c40')
  text('SIMON',w*.5,544,88,14,400,'#fcf5e8')
 })
}
function panel(b,[x,z,a,y],l){
 const f=site(b,y).sub(x,z,a)
 f.box(0,.046,0,1.218,.092,.429,black,M.METAL,31)
 f.box(0,1.116,0,1.258,2.084,.269,chalk,M.METAL)
 for(let s of [-1,1]){
  const q=f.sub(0,0,s===1?0:pi)
  q.box(-.067,1.053,.137,1.064,1.791,.079,coal,M.METAL)
  q.box(.458,1.041,.171,.023,1.774,.034,chrome,M.METAL)
  if(!l)continue
  q.front(-.057,1.062,.185,.894,1.496,milk,M.LIT,map(x,z),1.07)
  sign(q,-.219,2.04,.149,.739,.119,'DIRECTORY',coal,'Sans',498,2)
  q.disk(-.068,1.875,.186,.013,.013,chrome,M.CHROME,6)
  if(l===2)for(let j=0;j<6;j++)q.box(.556,.456+j*.024,.139,.067,.009,.019,0x716e66,M.METAL)
 }
}
export function directory(plan,x,z,a,y=.15){
 const f=site(null,y).sub(x,z,a)
 plan.nav.push(g=>g.rect(f,0,0,1.249,.362,.081))
 plan.add(x,z,.743,panel,[x,z,a,y])
}
