// Eight starting blocks at the north end, the two measured pennant
// lines, an open gate to Palm Patio and the equipment yard by Emerson.
import {Frame} from './mesh.js'
import {M,pi,sin,cos,rng} from './palette.js'
import {swimLane} from './swimLane.js'
import {fenceRun} from './sport.js'
import {sign} from './atlas.js'
import {bush} from './garden.js'
import {both,stone,bronze,shadow,buff} from './castillejaTrim.js'
import {campusBench} from './castillejaCourts.js'

const poolX=50.676,poolZ=1212.749,width=18.288,length=22.86,spacing=2.134
const deck=.182,chrome=0xc0c4bd,white=0xebe8dc,red=0xc1363c,blue=0x295287
const wall=0x485254,left=38.064,right=63.11,front=1197.383,back=1227.536
const store=[[37.863,1227.606,46.153,1233.362],[36.397,1233.362,44.235,1238.272],[44.235,1233.362,46.153,1235.748]]

export function poolFloor(x,z){
 if(x>=left&&x<=right&&z>=front&&z<=back)return deck
 return null
}
function masonry(f,l,g){
 for(const [x,z,X,Z] of store){
  const w=X-x,d=Z-z,u=(x+X)/2,v=(z+Z)/2
  if(g){g.rect(f,u,v,w,d);continue}
  const fence=z>1233&&x<40
  if(!fence)f.box(u,1.647,v,w,3.18,d,buff,M.BRICK,31)
  else for(let k of both){
   f.box(u+k*w/2,1.629,v,.222,3.12,d,buff,M.BRICK,31)
   f.box(u,1.629,v+k*d/2,w+.008,3.12,.227,buff,M.BRICK,31)
  }
  for(let k of both){
   f.box(u+w*k/2,3.234,v,.195,.178,d+.186,stone,M.CONCRETE,31)
   f.box(u,3.234,v+d*k/2,w-.169,.178,.189,stone,M.CONCRETE,31)
  }
 }
 if(g)return
 const q=f.sub(41.983,1227.603,pi)
 q.front(0,1.347,.014,2.84,2.392,bronze,M.METAL)
 for(const k of both){
  q.box(k*.687,1.34,.042,1.338,2.312,.056,wall,M.METAL)
  q.box(k*.122,1.188,.103,.043,.298,.061,chrome,M.CHROME)
 }
 const east=f.sub(44.341,1236.826,-pi/2)
 east.front(0,2.124,.017,1.873,1.417,shadow,M.METAL)
 if(l)for(let i=-8;i<=8;i++)east.box(i*.107,2.115,.043,.047,1.424,.104,bronze,M.METAL)
 const plant=f.sub(40.124,1235.658)
 plant.box(0,1.612,0,4.872,2.954,2.466,0x7e827b,M.METAL,31)
 plant.flat(0,3.098,0,4.444,2.063,0x434b49,M.METAL)
 for(let i=-2;i<=2;i++)plant.box(0,3.142,.404*i,4.456,.124,.114,chrome,M.METAL,31)
 if(!l)return
 for(const x of [-1.992,1.992])plant.pipe([x,2.934,.911],[x,2.721,1.957],.077,bronze,M.METAL)
 for(const x of [-1,1])q.pole(x*1.912,.29,.16,1.026,.082,0xd6ae46,M.METAL,.079,8)
}

function bunting(f,l){
 const half=10.149
 for(const u of both)f.pole(u*half,0,.17,2.975,.04,chrome,M.CHROME,.035,l?8:5)
 const P=t=>[(2*t-1)*half,3.068-.261*sin(t*pi),0]
 for(let i=0;i<16;i++)f.pipe(P(i/16),P((i+1)/16),.012,white,M.METAL,.012,4,false)
 for(let i=0;i<42;i++){
  const [u,h]=P((i+.5)/42),s=.068*cos(i*1.48)
  const p=f.p(u-.179,h,.004),q=f.p(u+.179,h,.005),v=f.p(u+s,h-.399,.088+s)
  f.b.tri(p,v,q,i%2?white:red,M.FABRIC)
 }
}
function starts(f,l,g){
 for(let j=0;j<8;j++){
  const u=(j-3.5)*spacing
  if(g){g.rect(f,u,1201.005-poolZ,.65,.758,.023);continue}
  const q=f.sub(u,1201.005-poolZ)
  q.pole(0,-.044,.18,.476,.115,chrome,M.CHROME,.103,7)
  q.box(0,.638,0,.631,.113,.746,white,M.FABRIC)
  q.flat(0,.699,0,.556,.683,0x919eae,M.AGGREGATE)
  if(l){
   q.box(0,.487,.041,.577,.191,.593,white,M.METAL)
   sign(q,0,.485,.346,.137,.166,String(j+1),blue,'Sans',760,0)
   for(const k of both){
    q.pipe([.202*k,.629,.184],[.202*k,.344,.495],.021,chrome,M.CHROME,.021,5)
    q.pipe([.221*k,.623,-.234],[.221*k,.215,-.418],.017,chrome,M.CHROME,.017,5)
   }
   q.pipe([-.263,.344,.495],[.263,.344,.495],.018,chrome,M.CHROME)
  }
 }
 if(g)return
 for(let j=-3;j<=3;j++){
  const x=spacing*j
  // Flotation lines turn red for the last five yards at each end.
  for(let i=0;i<5;i++){
   const a=length*(i/5-.5),v=a+length/5
   f.pipe([x,.167,a],[x,.167,v],.044,i===0||i===4?red:blue,M.FABRIC,.044,5,false)
   if(l)for(let k=0;k<5;k++){
    const t=a+(k+.5)*length/25,r=l===2?.286:.326
    f.pipe([x,.167,t-r],[x,.167,t+r],.048,white,M.FABRIC,.048,5,false)
   }
  }
 }
}
function bleachers(f,l,g){
 for(let j of [-1,1]){
  const u=f.sub(j*1.339,0)
  campusBench(u,l,g,3,true)
  if(g)g.rect(u,0,-.522,2.547,.496,.045)
  else{
   u.box(0,.753,-.519,2.616,.075,.457,white,M.METAL)
   for(let k of both){
    u.box(.941*k,.373,-.524,.119,.733,.171,wall,M.METAL)
    u.box(.941*k,1.036,-.713,.079,.691,.077,wall,M.METAL)
   }
   u.box(0,1.391,-.722,2.618,.062,.061,white,M.METAL)
   if(l)for(let i=-7;i<=7;i++)u.box(i*.17,1.076,-.721,.025,.593,.026,white,M.METAL,13)
  }
 }
}
// Equipment sits against the fences at both ends of the pool. The
// thermal blankets are off the water, exposing the lane dividers.
function covers(f,l,g){
 for(const [x,z,w,r,c]of [[41.875,1198.063,2.541,.392,red],[49.836,1226.646,3.232,.41,blue],
  [56.567,1225.971,6.19,.287,0x4784a6]]){
  const q=f.sub(x,z,0,deck)
  if(g){g.rect(q,0,0,w+.21,r*2+.035,.019);continue}
  const h=r+.34,n=l?12:7
  q.pipe([-w/2,h,0],[w/2,h,0],r,c,M.FABRIC,r,n)
  for(const k of both){
   const u=(w/2+.038)*k
   q.box(u,.139,0,.087,.09,r*2+.063,chrome,M.METAL)
   q.box(u,h/2+.057,0,.079,h-.087,.08,chrome,M.METAL)
   if(!l)continue
   q.pipe([u-.111,h,0],[u+.111,h,0],.063,chrome,M.CHROME,.063,7)
   for(const s of both){
    const v=s*(r-.027)
    q.pipe([u-.03,.069,v],[u+.03,.069,v],.069,wall,M.METAL,.069,7)
    q.beam([u,.163,v],[u,h-.027,0],.047,.043,chrome,M.METAL)
   }
   const a=w*.319*k
   q.pipe([a-.024,h,0],[a+.024,h,0],r+.009,0x445161,M.FABRIC,r+.009,n,false)
  }
  if(c!==red)continue
  // The red canvas hangs loosely across the small trolley.
  const at=j=>w*(j/8-.5),drop=j=>.177+.028*cos(j*2.772)
  for(let j=0;j<8;j++){
   const a=at(j),b=at(j+1)
   q.b.quad(q.p(a,drop(j),r),q.p(b,drop(j+1),r),q.p(b,h,r+.023),q.p(a,h,r+.023),red,M.FABRIC)
  }
 }
}
function rails(q,g){
 for(const [x,z] of [[1,1],[-1,-1]]){
  for(const s of both)g.post(q,x*(length/2-.97)+s*.334,z*(width/2+.408),.091)
 }
}
function aquatic(b,l,g){
 const f=new Frame(b)
 masonry(f,l,g)
 const pool=f.sub(poolX,poolZ),lane=pool.sub(0,0,pi/2)
 const tile=(x,z,X,Z)=>[x,z,X,z,X,Z,x,Z]
 if(g){
  g.rect(pool,0,0,width,length,.118)
  rails(lane,g)
 }else{
  b.poly([tile(left,front,right,back),tile(poolX-width/2,poolZ-length/2,poolX+width/2,poolZ+length/2)],deck,0xcdc7b6,M.CONCRETE)
  swimLane(lane,l,length,width,[[-1,-1],[1,1]],-64)
 }
 starts(pool,l,g)
 covers(f,l,g)
 for(const v of [1205.717,1219.74]){
  const q=f.sub(poolX,v)
  if(g)for(const k of both)g.post(q,k*10.149,0,.063)
  else bunting(q,l)
 }
 const rail=(x,z,X,Z)=>fenceRun(f,g,x,z,X,Z,2.06,l,false,wall,deck)
 rail(left,back,left,front)
 rail(left,front,right,front)
 rail(right,front,right,1201.099)
 rail(right,1203.801,right,1226.627)
 rail(right,1203.801,64.374,1204.172)
 for(const v of [1210.211,1216.588])bleachers(f.sub(61.996,v,pi/2,deck),l,g)
 for(const v of [1203.163,1215.653])campusBench(f.sub(39.263,v,-pi/2,deck),l,g,3)
 if(g){
  g.rect(f,64.567,1199.151,2.329,3.628,.017)
  return
 }
 const q=f.sub(64.567,1199.151)
 const R=rng(51767)
 q.box(0,.316,0,2.329,.393,3.628,stone,M.CONCRETE,31)
 q.flat(0,.527,0,2.174,3.496,0x755537,M.SOIL)
 for(let i=0;i<11;i++)bush(q,R.b(-.667,.668),.461,R.b(-1.324,1.327),.594,.787,0x66783a,R,l)
 if(!l)return
 // Paint the safety caps at the heads of the two flag standards.
 for(const v of [1205.717,1219.74])for(const k of both)
  f.pole(poolX+k*10.149,v,3.137,.062,.052,red,M.FABRIC,.055,6,'end')
}
export function poolDeck(b,_,l){aquatic(b,l,null)}
export function poolWalls(g){aquatic(null,0,g)}
