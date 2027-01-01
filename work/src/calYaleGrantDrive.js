// The two public cuts join the same private loop behind the office.
// West of the deck the loop also reaches the end of the Yale drive.
import {M,pi,cos,sin,rng} from './palette.js'
import {ash,outline,bollard} from './calAshPlan.js'
import {lot,row,arrow,tarmac,hedge,lip} from './calYaleLots.js'
import {tuft,bush} from './garden.js'
import {sign} from './atlas.js'
import {plaza as p} from './calYaleGrantPlaza.js'
import {cobra} from './calYaleTransit.js'
import {hydrant} from './hydrant.js'

const f=ash(null),grey=0x817f78,cream=0xd4cbb9,warm=0x957662,black=0x3a3734
const top=[-215.941,137.324,-215.96,143.756],bottom=[-216.102,199.54,-216.119,205.663]
p.put(f,[...top,-259.311,144.826,-262.566,147.462,-289.736,147.541,-289.736,193.931,
 -262.523,193.925,-258.867,197.857,-217.969,199.204,...bottom,
 -218.527,205.788,-218.869,209.488,-299.756,209.488,-299.756,132.225,
 -288.946,132.225,-282.556,129.449,-262.996,129.449,-260.101,135.508,-219.503,137.094],tarmac,grey,M.ROAD)
p.put(f,[-215.944,137.355,-215.961,143.671,-222.109,143.707,-222.091,137.266],.149,warm,M.BRICKWALK)
p.put(f,[-216.105,199.599,-216.12,205.625,-221.749,205.644,-221.649,199.526],.149,warm,M.BRICKWALK)
// The paint and the vehicle pivots use the same rows. The two trees
// at the southern curb sit in the islands between groups of stalls.
export const outsideCars=lot(
 row(-221.665,207.333,-2.587,0,pi/2,[0,[1,4]],4.717),
 row(-231.192,207.299,-2.588,0,pi/2,[0,[3,8],0,[0,1]],4.744),
 row(-246.672,207.289,-2.608,0,pi/2,[[6,5],0,0,[0,4]],4.719),
 row(-264.901,207.168,-2.596,0,pi/2,[0,[1,0],[3,19],0,0,[8,1],[0,9]],4.836),
 row(-290.181,207.101,-2.65,0,pi/2,[[0,6],0,0],4.634),
 row(-297.447,150.678,0,2.497,pi,[[1,1],0,0,[6,8]],4.661),
 row(-297.406,164.069,0,2.551,pi,[0,0,0,[2,0],[0,1],0,[3,14]],4.66),
 row(-297.392,183.912,0,2.559,pi,[0,[1,0],[0,4],0,0,0],4.634),
 row(-282.209,132.04,2.551,0,-pi/2,[0,[1,9]],4.752),
 row(-273.967,132.043,2.587,0,-pi/2,[0,[6,8],[3,1]],4.758)
)
const beds=[
 [-262.491,158.063,-261.071,158.089,-259.533,162.557,-259.316,167.214,-259.447,173.761,-260.2,177.53,-261.062,179.311,-262.518,179.585],
 [-254.141,149.934,-255.773,149.998,-256.395,153.538,-256.014,161.111,-255.289,162.107,-254.18,162.167],
 [-258.207,143.643,-254.261,143.87,-254.323,147.296,-257.943,147.081],
 [-262.472,144.935,-260.889,143.98,-260.784,147.798,-262.463,148.221]
]
for(const plan of beds)p.put(f,plan,.338,0x74553b,M.SOIL)
const islands=[
 [-262.892,-258.108,135.161,139.866],
 [-222.955,-216.448,134.235,137.186],
 [-220.06,-216.395,205.763,208.616],
 [-230.006,-227.001,204.083,209.675],
 [-245.248,-242.308,204.051,209.692],
 [-262.822,-258.872,204.016,209.86],
 [-288.862,-284.129,205.292,209.761],
 [-298.891,-294.838,159.842,162.41],
 [-289.316,-264.312,194.219,198.231]
]
for(const [a,b,z,Z]of islands)p.slab(a,b,z,Z,0x765940,M.SOIL,.24)
const trees=[
 [-214.304,148.595],[-214.337,155.743],[-214.392,162.624],
 [-214.438,169.718],[-214.526,184.318],[-214.604,193.866]
]
for(let [u,v]of trees)p.slab(u-.588,u+.592,v-1.309,v+1.309,0x625041,M.SOIL,.144)
function court(f,l,g){
 for(let [j,plan]of beds.entries()){
  if(g){outline(g,f,plan);continue}
  const pale=j===1?0xe5d6c6:cream
  // Mitred curbs follow both bends in the planted island.
  const axis=(i,k)=>{
   const x=plan[k]-plan[i],z=plan[k+1]-plan[i+1],d=Math.hypot(x,z)
   return [x/d,z/d]
  }
  const corner=i=>{
   const [x,z]=axis((i+plan.length-2)%plan.length,i),[X,Z]=axis(i,(i+2)%plan.length)
   const d=.073/(1+x*X+z*Z)
   return (s,y)=>f.p(plan[i]-s*(z+Z)*d,y,plan[i+1]+s*(x+X)*d)
  }
  for(let i=0,k=plan.length-2;i<plan.length;k=i,i+=2){
   const a=corner(k),b=corner(i)
   f.b.quad(a(1,.437),b(1,.437),b(-1,.437),a(-1,.437),pale,M.LIMESTONE)
   for(let s of [-1,1]){
    const x=s>0?a:b,y=s>0?b:a
    f.b.quad(x(s,.141),y(s,.141),y(s,.437),x(s,.437),pale,M.LIMESTONE)
   }
  }
 }
 hedge(f,g,l,-261.573,159.565,-261.511,178.521,1.166,.466,.331)
 hedge(f,g,l,-255.038,151.099,-255.064,161.115,1.192,.753,.342)
 if(!l)return
 const r=rng(52013)
 for(let i=0;i<35;i++){
  const q=f.sub(-261.017+.745*sin(i/12),159.655+i*.526)
  tuft(q,0,.333,0,.689,.429,r.pick([0x83a247,0x628743,0xb3ae53]),r)
  if(l===2)tuft(q,-.899,.332,.267,.619,.53,0x516b44,r)
 }
 for(let v of [152.84,158.02,161.125]){
  f.pole(-255.281,v,.331,1.511,.063,0x6a5643,M.BARK,.034,5,false)
  for(let s of [-1,1])bush(f,-255.253+s*.196,1.212,v,.794,1.306,s>0?0x779065:0x5c784f,r,1)
 }
}
// Olive beds by the drive. Keep a continuous lane under the long
// cantilever and drop the curb on the parking side of each island.
function margins(f,l,g){
 const r=rng(17445)
 for(let [i,[a,b,z,Z]]of islands.entries()){
  const tall=i===3||i===4||i===8,high=tall?.677:.135
  const edges=i===1?[[a,Z,b,Z],[b,Z,b,z]]:[[a,z,b,z],[a,z,a,Z],[b,z,b,Z]]
  for(let [j,e]of edges.entries())lip(f,g,l,...e,.225,high+j*.009)
  const x=(a+b)/2,v=(z+Z)/2
  if(i===8){
   hedge(f,g,l,a+.611,v,b-.633,v,1.93,.928,.228)
   if(l===2)for(let i=0;i<11;i++)bush(f,a+1.462+i*2.173,.226,v+.739,.861,.899,0x83513b,r,1)
   continue
  }
  if(g){
   if(i!==2)g.rect(f,x,v,b-a-.152,Z-z-.146,.079)
   continue
  }
  if(!l)f.box(x,.577,v,b-a-.271,.532,Z-z-.357,0x5e7938,M.SHRUB,31)
  else for(let n=0;n<(l===2?15:7);n++)tuft(f,r.b(a+.327,b-.333),.214,r.b(z+.412,Z-.417),
   r.b(.617,.79),r.b(.561,.92),r.pick([0x708e48,0x8a8d48,0xa8a857]),r)
 }
}
function lantern(q,l){
 q.pole(0,0,.133,.159,.159,black,M.METAL,.144,8)
 q.pole(0,0,.278,.643,.132,black,M.METAL,.101,8)
 q.pole(0,0,.909,3.426,.077,black,M.METAL,.053,l?10:7,false)
 q.pole(0,0,.873,.106,.112,black,M.METAL,.094,8)
 q.pole(0,0,4.166,.152,.078,black,M.METAL,.136,8)
 q.pole(0,0,4.306,.498,.119,0xffedc4,M.GLOW,.232,8,false)
 q.pole(0,0,4.793,.108,.268,black,M.METAL,.138,8)
 q.pole(0,0,4.894,.067,.141,black,M.METAL,.059,8)
 if(l)for(let i=0;i<6;i++){
  const p=q.sub(0,0,i*pi/3)
  p.pipe([.124,4.303,0],[.242,4.797,0],.017,black,M.METAL,.022,5,false)
 }
}
function stop(q,l){
 const white=0xf9f6ef,ink=0xb42e24
 q.pole(0,0,.144,2.481,.036,0x999486,M.METAL,.033,6)
 const a=(j,r,z)=>q.p(r*cos((j+.5)*pi/4),2.303+r*sin((j+.5)*pi/4),z)
 for(let j=0;j<8;j++){
  const c=(z)=>q.p(0,2.303,z)
  for(let [r,z,k]of [[.339,.046,ink],[.324,.051,white],[.309,.057,ink]])
   q.b.tri(c(z),a(j,r,z),a(j+1,r,z),k,M.METAL)
  q.b.tri(c(-.043),a(j+1,.341,-.043),a(j,.341,-.043),0x96948c,M.METAL)
 }
 sign(q,0,2.302,.063,.479,.194,'STOP',white,'Sans',805,3)
}
function street(f,l,g){
 for(let [u,v]of [[-214.315,135.777],[-214.454,173.528],[-214.637,209.967]])cobra(f,l,g,u,v)
 for(let [u,v]of [[-214.133,145.438],[-214.36,188.761]]){
  if(g)bollard(g,f,u,v,.172)
  else lantern(f.sub(u,v),l)
 }
 if(g){
  bollard(g,f,-216.626,205.983,.065)
  bollard(g,f,-216.186,208.92,.203)
  g.rect(f,-216.637,210.103,.707,.983,.075)
  bollard(g,f,-219.869,198.429,.051)
  bollard(g,f,-218.129,136.762,.052)
  return
 }
 stop(f.sub(-216.626,205.983,pi/2),l)
 hydrant(f.sub(-216.186,208.92,-pi/2,.15),l,9)
 const box=f.sub(-216.637,210.103,-pi/2)
 box.box(0,.916,0,.983,1.575,.707,0xb7b7b0,M.METAL)
 box.box(0,1.708,0,1.034,.052,.754,pale,M.METAL)
 if(l){
  box.box(0,.967,.352,.899,1.371,.029,0xbcbdb6,M.METAL,61)
  box.box(-.348,.924,.381,.025,.139,.044,black,M.METAL)
  for(let i=0;i<4;i++)box.front(.211,1.379+i*.041,.377,.323,.016,0x767570,M.METAL)
 }
 for(let [u,v,s]of [[-219.869,198.429,-1],[-218.129,136.762,1]]){
  const p=f.sub(u,v,s*pi/2)
  p.pole(0,0,.156,2.941,.029,0x7f7f77,M.METAL,.028,7)
  p.box(0,2.601,.057,.683,.955,.046,pale,M.METAL)
  sign(p,0,2.825,.094,.533,.087,'PRIVATE',black,'Sans',710)
  sign(p,0,2.693,.095,.558,.089,'PARKING',black,'Sans',710)
  p.front(0,2.521,.094,.502,.014,black,M.METAL)
 }
 if(!l)return
 for(let [u,v]of trees){
  for(let s of [-1,1]){
   f.box(u+s*.586,.151,v,.036,.021,2.643,0x96938e,M.METAL,31)
   f.box(u,.153,v+s*1.299,1.141,.022,.046,0x898379,M.METAL,31)
  }
 }
}
const pale=0xdddcd4
export function drive(f,l,g){
 if(g)outsideCars.block(g)
 else{
  outsideCars.mark(f,l)
  if(l)for(let z of [140.54,202.61]){
   arrow(f.sub(-219.186,z-1.472,pi,.008))
   arrow(f.sub(-219.127,z+1.474,0,.008))
  }
 }
 street(f,l,g)
 margins(f,l,g)
 court(f,l,g)
}
