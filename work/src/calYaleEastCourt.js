// The carport at 2335 is open underneath the vines. Steel stanchions
// share the parking stripe positions, leaving two stalls per bay.
import {M,pi,rng,tint,sin,cos} from './palette.js'
import {unit} from './mesh.js'
import {sign} from './atlas.js'
import {bush,tuft} from './garden.js'
import {bollard,wall} from './calAshPlan.js'
import {lot,row,tarmac,bed,lip,stripedLot} from './calYaleLots.js'

const iron=0x303335,concrete=0xa8a292,earth=0x67523d
const x0=-178.36,x1=-151.363,d=(x1-x0)/10,z0=-54.447,z1=-51.628,y0=3.477
const posts=Array.from({length:6},(_,i)=>x0+d*2*i)
const parking=lot(
 row(x0+d/2,-51.465,d,0,-pi/2,[[8,6],[3,2],0,[5,10],[2,1],0,[10,15],[8,5],[1,10],0],5.297),
 row(-153.632,-74.061,0,2.679,pi,[[6,4],[3,11],0,[11,13]],5.108),
 row(-165.412,-39.641,2.764,0,pi/2,[0,[1,2],0,[8,6]],5.11)
)
export const courtCars=parking.add
export function courtPaving(p){
 p.slab(-178.978,-146.49,-54.697,-35.672,0x706d68,M.ROAD,tarmac)
 p.slab(-156.569,-150.726,-75.68,-63.561,0x746d67,M.ROAD,tarmac)
 p.slab(-151.744,-146.491,-63.639,-54.671,0x706d68,M.ROAD,.144)
 p.slab(-146.551,-142.633,-51.331,-35.692,0x6f6e68,M.ROAD,.145)
 p.slab(-178.943,-147.912,-54.888,-54.219,0xad9e85,M.AGGREGATE,.151)
 bed(p,-179.034,-178.052,-54.251,-48.256)
 bed(p,-178.121,-174.514,-48.147,-47.592)
 bed(p,-178.316,-175.992,-43.417,-37.863)
 bed(p,-147.817,-146.348,-43.996,-36.178)
 bed(p,-147.723,-146.328,-48.193,-46.699)
 p.slab(-156.307,-147.818,-42.509,-35.908,0xa99e8c,M.CONCRETE,.152)
}
function light(f,l,g){
 const x=-175.049,z=-48.131
 if(g)return bollard(g,f,x,z,.284)
 f.pole(x,z,.122,.626,.323,concrete,M.PEBBLE,.295,9,'end')
 f.box(x,2.938,z,.123,4.598,.126,iron,M.METAL,31)
 for(let s of [-1,1]){
  f.box(x+s*.183,5.161,z,.244,.253,.499,iron,M.METAL)
  f.box(x+s*.183,5.014,z,.201,.042,.452,0xfff0cd,M.GLOW,47)
 }
}
// Dense common ivy at the corner. The red leaves collect in small
// sprays by the edge of the trellis, with tendrils below the eave.
export function ivy(q,w,low,high,l,r,drips=false){
 const n=Math.ceil(w/.413)
 const density=l===2?.314:.481
 const j=Math.ceil((high-low)/density)
 const N=unit(-q.v,.223,q.u)
 const colors=[0x5e7134,0x536c24,0x637f36,0x425229,0x697433,0x707d30]
 const heads=Array.from({length:n+1},()=>[r.b(-.092,.113),r.b(-.058,.13),r.b(.077,.157)])
 for(let i=1;i<=n;i++){
  const x=(i-1)*w/n,u=i*w/n
  const [a,b,h]=heads[i-1],[A,B,H]=heads[i]
  q.b.quad(q.p(x,low+a,h),q.p(u,low+A,H),q.p(u,high+B,H),q.p(x,high+b,h),r.pick(colors),M.MOSS,
    N,[x/2.49,low/2.49,u/2.49,high/2.49],[.726,.719,.957,.978])
  if(!l)continue
  for(let k=0;k<=j;k++){
   const X=x+r()*(u-x),y=low+k*(high-low)/j+r.b(-.068,.099),z=h+r.b(.057,.239)
   const fac=q.a+r.b(-.355,.392)
   const tone=r()<.026?0xac552e:r.pick(colors)
   q.b.spray(q.p(X,y,z),fac,r.b(-.302,.324),r.b(.547,.824),r.b(.671,.913),r.b(-.841,.927),tint(tone,r.b(.887,1.19)),M.SHRUB,
     unit(-sin(fac),r.b(.083,.568),cos(fac)),r.b(.819,1.013),k%2)
  }
  if(!drips||i%2===0)continue
  const len=r.b(.318,.959),a0=r.b(-.3,.26)
  if(l===2)q.pipe([x,low+.013,.168],[x+a0,low-len,.235],.009,earth,M.BARK,.005,4,false)
  for(let t=0;t<4;t++){
   q.b.spray(q.p(x+a0*t/4,low-len*t/4,.229),q.a+r.b(-.492,.505),r.b(-.169,.171),
    .469-.048*t,.42+.009*t,r.b(-.393,.432),r.pick(colors),M.SHRUB,N,.872,t%2)
  }
 }
}
function vines(f,l){
 const r=rng(2335),z=z1-.101,H=7.03
 const q=f.sub(x0,z)
 ivy(q,x1-x0,3.709,4.128,l,r,true)
 ivy(f.sub(x0,-54.581),x1-x0,3.681,H,l,r,true)
 ivy(f.sub(x0,-54.46,pi/2),2.855,.317,3.924,l,r)
 ivy(f.sub(x0-.371,-54.793,pi/2),.684,3.89,6.732,l,r)
 f.box((x0+x1)/2,3.667,(z0+z1)/2,x1-x0+.046,.122,z1-z0+.052,0x415029,M.MOSS,31)
 if(l){
  for(let j=0;j<49;j++){
   const x=r.b(x0+.114,x1-.154)
   const a=f.sub(x,r.b(z0+.141,z-.625),r.b(-pi,pi))
   a.b.spray(a.p(0,3.864,0),a.a,-.041,.916,.714,.108,r.pick([0x53652e,0x607b3e]),M.SHRUB,[0,1,0])
  }
 }
}
export function court(f,l,g){
 if(g)parking.block(g)
 else {
  parking.mark(f,l)
  stripedLot(f.sub(-149.322,-44.949,pi),l,3.874,1.724)
  f.box((x0+x1)/2,y0+.091,(z0+z1)/2,x1-x0,.182,z1-z0,iron,M.METAL,47)
  vines(f,l)
 }
 for(const x of posts){
  if(g){
   bollard(g,f,x,z1,.078)
   bollard(g,f,x,z0+.252,.134)
   continue
  }
  f.box(x,1.828,z1,.091,3.41,.103,iron,M.METAL,15)
  f.box(x,3.382,(z0+z1)/2,.083,.171,z1-z0+.12,iron,M.METAL,47)
  if(!l)continue
  const r=rng(33*x)
  for(let j=0;j<3;j++){
   const u=r.b(-.135,.134)
   f.pipe([x+u,.157,z0+.185],[x+u*1.416,2.373,z0+.285],.042,earth,M.BARK,.028,5,false)
   f.pipe([x+u*1.416,2.361,z0+.281],[x+u*5.731,3.501,z0+.524],.031,earth,M.BARK,.014,5,false)
  }
  f.box(x,1.888,z1+.079,.273,.371,.043,0xede9da,M.METAL)
  sign(f.sub(x,z1+.104),0,1.923,.01,.231,.049,'RESERVED',0x912c1b,'Narrow',740,1)
 }
 for(const edge of [[-179.017,-54.22,-179.017,-48.324],[-178.028,-51.54,-178.028,-48.218],
  [-178.041,-47.618,-174.518,-47.618],[-175.988,-43.461,-175.988,-37.965],
  [-147.864,-43.813,-147.864,-36.489],[-147.765,-48.196,-147.765,-46.677],
  [-147.749,-46.693,-146.319,-46.693]])lip(f,g,l,...edge)
 if(g){
  wall(g,f,x0-.422,z0,x0-.422,z1,.114)
  g.rect(f,-177.271,-40.64,1.728,5.257,.071)
 }else{
  const r=rng(2335)
  for(let j=0;j<6;j++){
   bush(f,-177.294,.171,-42.707+j*.818,.846,.923,0x566524,r,l,0)
   if(l)tuft(f,-176.583,.178,-42.462+j*.748,.393,.337,0x948b46,r)
  }
 }
 light(f,l,g)
}
