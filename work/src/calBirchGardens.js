// Planters within the old parking bays are separate from the continuous
// street curb. The bulbs also have shallow beds around the tree wells.
// Each footprint is reused by the walking model at every distance.
import {pi,cos,sin,rng,M,tint} from './palette.js'
import {bush,tuft} from './garden.js'
import {fern} from './wildGreens.js'
import {ring} from './willowApproachCraft.js'
import {walk} from './calBirchPlan.js'

const stone=0xbead92,soil=0x614936,basalt=0x847663,green=[0x3c562c,0x435e35,0x626937,0x39532e,0x647239]
const foliage=[0x777536,0x964530,0x925631,0x6a4b37,0x5e5737]
const beds={
 59425:[[walk,[8.611,-5.867,10.788,-5.913,12.663,-6.958,14.127,-8.21,14.274,-8.768,9.868,-8.645,8.806,-7.357]]],
 59420:[[0,[31.618,-9.741,34.038,-9.759,34.373,-9.494,35.968,-6.211,35.916,-5.633,35.439,-5.493,33.428,-5.509,31.339,-9.171]]],
 59423:[
  [walk,[51.212,-9.117,51.738,-8.098,53.417,-5.428,54.217,-5.144,56.546,-5.257,56.772,-7.457,53.991,-7.865,53.158,-9.276]],
  [walk,[62.784,-8.471,64.113,-8.375,64.072,-5.763,63.407,-5.479,62.801,-5.686]]],
 59422:[
  [walk,[76.497,-8.898,78.393,-9.711,82.211,-9.765,86.745,-7.181,79.43,-7.184,77.332,-7.247,76.603,-7.618]],
  [walk,[98.941,-7.708,100.799,-8.551,101.728,-9.474,101.254,-10.349,99.215,-10.119,98.465,-9.339]]],
 44744:[[walk,[14.948,4.545,18.213,4.526,19.823,5.694,21.233,8.712,20.644,9.319,18.212,8.66,16.493,7.431,14.938,5.179]]],
 44745:[[0,[36.307,6.077,38.784,5.9,39.291,6.187,40.798,9.37,40.485,9.724,38.382,9.764,36.377,6.714]]],
 59732:[[walk,[63.294,5.042,67.829,4.861,69.608,5.628,72.099,7.057,68.154,7.309,67.347,8.016,66.114,8.115,64.626,6.89]]],
 59733:[[walk,[89.565,8.292,93.345,8.013,98.125,8.339,99.277,8.966,99.11,10.793,96.215,10.685,93.191,9.929,89.927,9.903,89.335,9.341]]]
}
// Insets in the two sides of the median frame a round plinth on the
// same center line. Keep the southern edge clear of the through route.
const center=[63.484,-1.921,63.945,-2.213,72.217,-2.827,79.117,-3.068,85.794,-3.144,
 91.266,-3.092,97.723,-2.463,99.921,-2.028,100.138,-1.731,99.898,-1.326,96.023,-.824,
 90.812,-.51,81.399,-.523,75.266,-.768,69.632,-1.069,63.841,-1.494,63.477,-1.681]

export function curb(f,g,p,y,thin=false){
 const points=ring(f,p)
 if(g){g.poly(points);return}
 const h=y+(thin?.058:.153),b=f.b,n=p.length
 // Compute a constant-width reveal even along the acute tip.
 const normal=i=>{
  const j=(i+2)%n,a=p[i+1]-p[j+1],b=p[j]-p[i],k=Math.hypot(a,b)
  return [a/k,b/k]
 }
 let area=0
 for(let i=0,j=n-2;i<n;j=i,i+=2)area+=p[j]*p[i+1]-p[i]*p[j+1]
 const inner=[]
 for(let i=0;i<n;i+=2){
  const [x,z]=normal(i),[X,Z]=normal((i+n-2)%n)
  const k=Math.sign(area)*(thin?.079:.138)/Math.max(.481,1+x*X+z*Z)
  inner.push(p[i]+(x+X)*k,p[i+1]+(z+Z)*k)
 }
 const at=(A,i,v)=>f.p(A[i],v,A[i+1])
 for(let i=0,j=n-2;i<n;j=i,i+=2){
  const a=area>0?i:j,c=area>0?j:i
  const p1=at(p,a,h),p2=at(p,c,h),q1=at(inner,a,h),q2=at(inner,c,h)
  b.quad(at(p,a,y-.014),at(p,c,y-.014),p2,p1,stone,M.CONCRETE)
  b.quad(p1,p2,q2,q1,0xcdbca4,M.CONCRETE)
  b.quad(at(inner,c,h-.041),at(inner,a,h-.041),q1,q2,basalt,M.CONCRETE)
 }
 b.poly([ring(f,inner)],h-.034,soil,M.SOIL)
}
function low(q,l,r,x,z,a=1,b=1,flowers=0){
 bush(q,x,.002,z,.507*a,.619*b,r.pick(green),r,l,flowers)
 if(l)tuft(q,x+r.b(-.286,.291),.026,z+.232,.438,.378,r.pick(green),r)
}
export function flax(q,l,r,x,z,s=1,red=true){
 const a=q.sub(x,z,r()*pi)
 const n=[8,12,21][l]
 for(let k=0;k<n;k++){
  const j=k%3,y=s*r.b(.543,.984)*(j===0?1.12:.896),d=s*(j===0?.116:j===1?.435:.276)
  const p=a.sub(0,0,2.399*k),v=r.b(-.096,.105),w=s*r.b(.037,.087)
  const c=r.pick(red?foliage:green)
  const A=p.p(-.021,-.013,0),B=p.p(w,y*.572,d*.418),C=p.p(v,y,d),D=p.p(-w,y*.566,d*.362)
  p.b.quad(A,B,C,D,c,M.MATTE)
  if(l===2)p.b.quad(p.p(-w,y*.562,d*.391),C,p.p(w,y*.567,d*.443),A,tint(c,.871),M.MATTE)
 }
}
// Pairs of short stakes are only used at the younger trees. The metal
// grates and full trunk and crown geometry come from the street layer.
function support(q,l,x,z,a){
 const f=q.sub(x,z,a,walk)
 for(let side of [-1,1]){
  const u=side*.323
  f.pole(u,0,.017,1.173,.031,0x907356,M.PLANK,.028,6)
  if(l)f.pipe([u,.829,0],[0,.842,0],.014,0x514a3b,M.MATTE,.014,5,false)
 }
}
// A new twisting cedar stem. Six shallow flutes grow out of a faceted
// root crown and taper to a narrow fork, with three small bronze leaves.
function cedar(q,l){
 const r=rng(1997),cedar=0x714b36,bronze=0x9a623a
 const n=l===2?30:l?18:12,m=l===2?25:l?14:8
 q.pole(0,0,-.006,.538,.938,0xaf9675,M.AGGREGATE,.963,n)
 q.pole(0,0,.511,.116,.984,0xb79e80,M.CONCRETE,.989,n)
 q.pole(0,0,.631,.014,.672,0x66412f,M.METAL,.653,n)
 const point=(i,k)=>{
  const a=k*2*pi/n,v=i/m,h=4.492*v
  const rad=.119+.171*(1-v)+.296*Math.exp(-h*2.252)
  const b=a+h*.938,y=.631+h,radius=rad*(1+.179*sin(a*6))
  return q.p(radius*cos(b)+.107*sin(v*4),y,radius*sin(b)+.081*v)
 }
 for(let k=0;k<n;k++){
  const c=tint(cedar,r.b(.676,1.173))
  for(let i=0;i<m;i++)q.b.quad(point(i,k+1),point(i,k),point(i+1,k),point(i+1,k+1),c,M.BARK)
  q.b.tri(point(m,k+1),point(m,k),q.p(-.08,5.179,.081),cedar,M.BARK)
 }
 for(let i=0;i<3;i++){
  const f=q.sub(-.037,.073,i*2.399),y=4.563+i*.182
  f.pipe([0,y-.442,0],[.206,y,.119],.075,cedar,M.BARK,.047,7,false)
  f.pipe([.203,y-.007,.114],[.391,y+.129,.117],.047,cedar,M.BARK,.031,7,false)
  const a=f.p(.211,y+.029,.128),b=f.p(.48,y+.239,.066),c=f.p(.651,y+.229,.134),d=f.p(.468,y+.143,.204)
  f.b.quad(a,b,c,d,bronze,M.METAL)
  f.b.quad(f.p(.46,y+.108,.183),c,f.p(.48,y+.221,.058),a,0x785335,M.METAL)
 }
}
function median(f,l,g){
 curb(f,g,center,0)
 if(g)return
 const q=f.sub(0,0,0,.119)
 for(let k=0;k<46;k++){
  const u=64.193+k*.761
  if(u>82.352&&u<85.472)continue
  const r=rng(7417+k),t=Math.min(1,(u-62)/9,(100.141-u)/7)
  const a=t*r.b(.713,1.071),v=-1.813+r.b(-.156,.179)*t
  const color=r.pick(green),h=.278+.317*t+r.b(-.101,.087),H=[72,77,80,87,93].some(x=>Math.abs(u-x)<.473)?1.226:1
  for(let j of (t>.71?[-1,1]:[0])){
   const z=v+j*.418*t
   bush(q,u,.006,z,.334+.231*a,h*H*r.b(.881,1.211),color,r,l,k%14===3?0xd18352:0)
   if(l)tuft(q,u-.304,0,z,.513,.318,r.pick(green),r)
  }
  if(l===2&&k%3===2)fern(q.sub(u+.35,v+.867*t),l,r,.967,5)
 }
 for(let u of [77.384,86.665,92.846,98.344])flax(q,l,rng(3409+u),u,-1.875,.89,false)
 cedar(f.sub(83.913,-1.739),l)
}
export function gardens(id,f,l,g){
 if(!g)for(let [u,v]of grates[id]||[])calTreeGrate(f.sub(u,v,0,walk),l)
 if(id===59422)median(f,l,g)
 const list=beds[id]
 if(!list)return
 for(let [y,p]of list)curb(f,g,p,y,y>0)
 if(g)return
 const r=rng(id*7),q=f.sub(0,0,0,(id===59420||id===44745)?.116:.158)
 switch(id){
  case 59425:
   for(let i=0;i<6;i++)low(q,l,r,9.735+i*.748,-7.594-.566*sin(i*1.594),1,.828)
   flax(q,l,r,11.257,-7.389,1.024,false)
   support(f,l,12.64,-7.53,.282)
   break
  case 59420:
   flax(q,l,r,32.467,-8.965,1.194)
   flax(q,l,r,33.438,-7.935,1.023,false)
   flax(q,l,r,34.428,-6.264,.978)
   for(let i=0;i<4;i++)low(q,l,r,32.414+i*.732,-9.146+.894*i,.713,.483)
   break
  case 59423:
   for(let i=0;i<6;i++)low(q,l,r,52.467+i*.738,-8.437+i*.509,.971,.948,i===2?0xe79765:0)
   for(let x of [53.729,54.348,55.163,55.958])low(q,l,r,x,-5.821,.895,.942)
   for(let i=0;i<4;i++)flax(q,l,r,63.342,-7.946+i*.537,.765,false)
   break
  case 59422:
   for(let i=0;i<12;i++)low(q,l,r,77.252+i*.71,-7.856-.138*sin(i*1.217),1.061,.968)
   for(let i=0;i<5;i++)low(q,l,r,78.728+i*.737,-9.029,.943,.87)
   for(let [x,z]of [[99.267,-8.715],[100.433,-9.42],[101.183,-9.596]])flax(q,l,r,x,z,1.117)
   support(f,l,80.69,-7.88,-.141)
   break
  case 44744:
   for(let i=0;i<7;i++)low(q,l,r,15.771+i*.783,5.173+.511*i,1.024,.943)
   for(let [u,v]of [[17.194,5.317],[18.449,5.132],[19.586,6.231],[20.31,7.932]])flax(q,l,r,u,v,.838,false)
   break
  case 44745:
   for(let i=0;i<5;i++){
    let x=37.187+i*.697,z=6.612+i*.682
    flax(q,l,r,x,z,r.b(.823,1.185),i%2)
    if(i<4)low(q,l,r,x+.421,z,.92,.888,i%2===0?0xf0d2a7:0xb86b3d)
   }
   break
  case 59732:
   for(let i=0;i<9;i++)low(q,l,r,64.321+i*.769,5.483+.124*i,.641,.493)
   flax(q,l,r,68.342,6.011,.644,false)
   break
  case 59733:
   for(let [x,z]of [[90.469,8.862],[92.418,9.278],[93.246,8.811],[95.602,9.537],[97.401,9.97]])flax(q,l,r,x,z,1.055)
   for(let i=0;i<10;i++)low(q,l,r,90.299+i*.833,8.729+.141*i,1.031,.809)
   support(f,l,98.29,9.18,.507)
 }
}

// The frame origin is the pavement at the trunk. The narrow casting
// sits slightly proud of it, with parallel slots and a round soil opening.
export function calTreeGrate(q,l,width=1.294,opening=.253){
 const side=width*.5,iron=0x4a4339,inner=Math.min(side*.743,opening)
 q.flat(0,.003,0,width,width,0x342e28,M.MATTE)
 q.flat(0,.005,0,width-.044,width-.044,iron,M.METAL)
 if(!l)return
 const rim=side-.048,count=l===2?20:11
 for(let i=0;i<count;i++){
  const x=(i+.5)*2*rim/count-rim
  const gap=Math.abs(x)>inner+.06?.011:Math.sqrt((inner+.06)**2-x*x)
  for(let s of [-1,1])q.flat(x,.007,s*(gap+rim)/2,.022,rim-gap,0x29251f,M.MATTE)
 }
 q.pole(0,0,.0035,.0047,inner+.039,0x322f2a,M.METAL,inner+.038,16)
 q.pole(0,0,.0056,.0043,inner,0x564131,M.SOIL,inner,16)
 if(l===2)for(let s of [-1,1])for(let t of [-1,1])
  q.flat(s*(side-.082),.009,t*(side-.082),.039,.037,0x7c786d,M.METAL)
}
const grates={
 59421:[[29.61,-10.92]],
 59423:[[48.37,-11.02],[54.71,-11.06],[71.22,-11.17]],
 59422:[[84.70,-10.94]],
 44744:[[23.35,10.92]],
 44745:[[33.31,10.98],[44.13,10.91],[56.82,10.86]],
 59733:[[82.69,10.89]]
}
