import {bush} from './garden.js'
import {M,pi,TAU,cos,sin,tint,rng} from './palette.js'
import {lathe} from './tableware.js'
import {tumbler} from './waterGlass.js'
import {bryant} from './zolaPlan.js'
import {napkin} from './zolaTables.js'
const rattan=0xba8548,iron=0x3d3932,cane=0x3c7558
const ivory=0xf3e7d3,red=0xb62927,blue=0x223b71,clays=[0xb65a34,0xe59955,0x3d8da3,0x386352]
const rainbow=[0xc72c23,0xe47221,0xf1c923,0x287a41,0x374b93,0x734580]
const signs=[[-3.693,0],[0,1],[3.732,2]]
// Seen across Bryant from the lounge. Work in the shop window's
// direction, so the French tricolour is nearest Hamilton.
function banner(q,l,key){
 const n=l?24:12,m=key===1?6:13,w=1.811,h=.927
 const point=(u,v,z=0)=>q.p(w*(u-.5),1.999-v*h-.061*sin(u*pi)-.01*cos(6*u)*v,
  .017+.011*sin(22*u+v*1.44)+.023*sin(u*12+v*3.182)+z)
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){
  const shade=key===2?[blue,ivory,red][Math.floor(3*i/n)]:key===1?rainbow[j]:i<n*5/12&&j<7?blue:j%2?ivory:red
  const a=i/n,b=(i+1)/n,c=j/m,d=(j+1)/m
  q.b.quad(point(a,d),point(b,d),point(b,c),point(a,c),shade,M.FABRIC)
 }
 if(!l)return
 if(key===0)for(let j=0;j<9;j++)for(let k=0;k<(j%2?5:6);k++){
  const x=(k+(j%2?1:.56))*.068,y=(j+1)*.0531
  const star=i=>point(x+(i%2?.005:.011)*sin(i*pi/5),y-(i%2?.011:.021)*cos(i*pi/5),.004)
  for(let i=0;i<10;i++)q.b.tri(point(x,y,.004),star(i+1),star(i),ivory,M.MATTE)
 }
 for(let s of [-1,1])q.pipe([w*.5*s,1.981,.021],[w*.5*s,2.137,.01],.005,iron,M.METAL,.005,5)
}
function festoon(f,l,a,b,d,n,pennants=false){
 const p=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-d*4*t*(1-t),a[2]+(b[2]-a[2])*t]
 for(let j=0;j<n;j++){
  let u=j/n,v=(j+1)/n
  f.pipe(p(u),p(v),.007,iron,M.MATTE,.007,5,false)
  let [x,y,z]=p((u+v)*.5)
  if(pennants){
   f.b.tri(f.p(...p(u+.099/n)),f.p(...p(v-.099/n)),f.p(x+.036*cos(1.331*j),y-.174,z),rainbow[j%6],M.FABRIC)
   if(j%2)continue
  }
  f.pole(x,z,y-.05,.051,.019,iron,M.MATTE,.015,6)
  f.ball(x,y-.079,z,.027,0xffd788,M.GLOW,.044,.027,7)
 }
}
export function coverDeck(f,l,w,d){
 const cedar=0xa2663f
 if(!l)return
 for(let j=0;j<15;j++)f.flat(0,.003,(j-7)*d/15,w-.049,d/15-.004,tint(0x9b4835,1+.043*cos(j*2.701)),M.MAPLE)
 for(let [x,i] of signs)banner(f.sub(x,d*.5-.146,pi),l,i)
 for(let s of [-1,1]){
  f.box(0,.056,s*d/2,w,.107,.061,0x507254,M.MAPLE)
  const a=-w*.488,u=w*.478
  for(let t of [a,.013])festoon(f,l,[t,2.178,s*.808],[t+u,2.178,s*.808],.126,17)
 }
 if(l===2){
  // Corrugated galvanized sheets, with shadows in the troughs.
  const step=(w+.288)/141
  for(let j=0;j<141;j++){
   const x=(j-70)*step
   f.box(x,2.239,0,.037,.027,d+.23,0x6d6d66,M.METAL)
   f.box(x,2.315,0,.042,.022,d+.225,0xc9c4af,M.METAL)
  }
  for(let x of [-4.986,-1.07,3.791]){
   f.box(x,2.111,-.167,1.026,.154,.436,0x393933,M.METAL)
   for(let s of [-1,1])f.box(x,2.032,-.164+s*.091,.894,.018,.156,0x693529,M.METAL)
   for(let j=0;j<17;j++)f.box(x+(j-8)*.055,2.019,-.16,.011,.012,.311,0x949286,M.METAL)
  }
 }
 for(let i=0;i<6;i++){
  let x=w*(i/6-.5)
  festoon(f,l,[x,2.461,-d/2],[x+.403,2.961,-4.899],.169,16,true)
 }
 // An uninterrupted oak bench from post to post, with a sage green base.
 f.box(0,.203,d/2-.329,w-.141,.405,.457,0x6e7b45,M.MAPLE)
 f.box(0,.432,d/2-.354,w-.138,.056,.537,0xb2764b,M.MAPLE)
 for(let j=0;j<4;j++)f.box(0,.495+j*.12,d/2-.074,w,.116,.053,tint(cedar,1.063-j*.057),M.MAPLE)
}
function cafeChair(p,l){
 p.pole(0,0,.42,.047,.231,cane,M.FABRIC,.226,14)
 for(let s of [-1,1])for(let a of [-1,1]){
  p.pipe([s*.185,.026,a*.179],[s*.147,.426,a*.123],.022,rattan,M.MAPLE,.021,7)
  p.pole(.185*s,.179*a,.009,.034,.023,iron,M.METAL,.024,6)
 }
 const at=(t,y,r=.245)=>[r*sin(t),y,-r*cos(t)]
 for(let j=0;j<10;j++){
  let a=(j-5)*.304,b=a+.304
  p.pipe(at(a,.893),at(b,.893),.018,rattan,M.MAPLE,.018,7)
  p.b.quad(p.p(...at(a,.572)),p.p(...at(b,.572)),p.p(...at(b,.893)),p.p(...at(a,.893)),cane,M.FABRIC)
  p.pipe(at(a,.57),at(b,.57),.016,rattan,M.MAPLE,.016,6)
  if(l===2)for(let k=0;k<4;k++){
   const t=a+k*.076
   p.pipe(at(t,.576),at(t,.886),.007,k%2?0x45764e:0x689462,M.FABRIC,.007,4,false)
  }
 }
 for(let a of [-1.512,-.796,.796,1.512]){
  p.pipe(at(a,.109,.212),at(a,.895),.019,rattan,M.MAPLE,.019,8)
  p.pipe(at(a,.439,.217),at(a,.494,.221),.022,cane,M.FABRIC,.022,7)
 }
 if(l===2)for(let s of [-1,1]){
  p.pipe([-.176,.181,s*.155],[.176,.181,s*.154],.012,rattan,M.MAPLE,.012,6)
  p.pipe([s*.157,.182,.167],[s*.157,.182,-.172],.012,rattan,M.MAPLE,.012,6)
 }
}
function bud(q,l,j){
 const col=clays[j%4]
 lathe(q,[[.001,0],[.029,.001],[.042,.019],[.04,.041],[.022,.069],[.016,.074],[.015,.087],[.019,.097],[.014,.101],[.01,.095]],col,M.GLAZE,l===2?14:7)
 if(l<2)return
 let stem=0x648341,bloom=j%3===1?0xe9ac14:0xdd5b31
 q.pipe([0,.084,0],[.016,.183,.022],.003,stem,M.MATTE,.003,6)
 q.ball(.016,.181,.022,.015,0x74411f,M.FABRIC,.014,.018,8)
 for(let k=0;k<12;k++){
  const t=k*TAU/12,x=.017+.023*cos(t),y=.184+.006*cos(3*t)+.009*sin(t),z=.022+.023*sin(t)
  q.ball(x,y,z,.015,tint(bloom,.82+.149*cos(k*5)),M.MATTE,.017,.016,6)
 }
 q.ball(-.015,.121,.005,.024,stem,M.FABRIC,.007,.016,6)
 q.ball(.029,.135,.021,.022,0x74944c,M.FABRIC,.008,.014,6)
}
export function patioPair(q,i,l,along=false){
 const w=along?.663:.774,d=along?.637:.791,top=along?0x535d56:0xb68b5e
 q.pole(0,0,.013,.707,.042,iron,M.METAL,.043,9)
 q.pole(0,0,.006,.026,.226,iron,M.METAL,.208,12)
 q.box(0,.728,0,w,.062,d,top,along?M.METAL:M.MAPLE)
 for(let s of [-1,1]){
  let p=q.sub((along?.607:.624)*s,0,s*pi/2)
  if(along||s===-1)cafeChair(p,l)
  if(l===2){
   const a=q.sub(s*(along?.164:.201),0,-s*pi/2,.761)
   a.pole(0,0,.001,.017,.109,0xece3cd,M.GLAZE,.127,19)
   napkin(a.sub(0,0,.012, .019),l)
   tumbler(a.sub(.184,-.052),1,false)
  }
 }
 bud(q.sub(0,.221,0,.762),l,i)
}
export function sidewalk585(b,l,g=null){
 const f=bryant(b)
 for(let [j,s] of [-1,1].entries()){
  const pot=f.sub(-3.466+s*6.82,5.463)
  if(g)g.rect(pot,0,0,.636,.646,.046)
  else if(l){
   pot.pole(0,0,-.146,.583,.273,0x577676,M.STUCCO,.329,16)
   pot.pole(0,0,.405,.041,.333,0x819893,M.STONE,.33,16)
   pot.pole(0,0,.441,.016,.318,0x503c2f,M.SOIL,.317,16)
   bush(pot,0,.422,0,.351,.747,0x708136,rng(337+j),l,0xeea59e)
  }
 }
 for(let [i,u] of [-6.945,-4.596,-1.417].entries()){
  const p=f.sub(u,.794,-.016)
  if(g)g.rect(p,0,0,1.764,.712,.059)
  else if(l)patioPair(p,i+3,l,true)
 }
}
