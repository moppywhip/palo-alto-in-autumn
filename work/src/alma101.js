// Pool garden, covered parking and the approach on Alma. The pool
// pavilion has its own record in the city building survey.
import {Frame,inside} from './mesh.js'
import {M,pi,TAU,rng,cos,sin,tint,atan2,hypot} from './palette.js'
import {bush,tuft} from './garden.js'
import {specs} from './motors.js'
import {sign} from './atlas.js'
import {curb as rim,curve} from './macArthurPaving.js'
import {ivyScreen,insideCorner} from './almaScreen.js'
import {tower,towerWalls} from './almaTower.js'
import {drawGarden,gardenWalls,gardenGrade} from './almaPool.js'

const curb=0xc6bcaa,chalk=0xebe7de,ivory=0xe9ddc9,steel=0x4f4b47
const road=0x776f6c,path=.132,walk=.164,throat=-503.038
const parking=b=>new Frame(b,-72.294,-545.479,-.0071)
const rows=22,bay=2.731,aisle=3.737,span=rows*bay*.5,width=8.712
const spaces=[
 [-146.075,-508.412,-pi/2+.017,4,0xa5abb1],[-143.525,-508.59,pi/2+.048,1,0x873331],
 [-140.946,-508.469,pi/2-.018,0,0xa62f27],[-138.308,-508.385,-pi/2,6,0xe4e0d8],
 [-132.999,-508.494,-pi/2-.045,3,0xe9e4df]
]
const carport=[]
for(const s of [-1,1]){
 const r=rng(s*243+4178),q=parking(null)
 for(let i=0;i<rows;i++){
  if(i===rows-1&&s===-1||r()<.217)continue
  const [x,,z]=q.p(s*r.b(5.93,6.26),0,bay*(i+.5)-span+r.b(-.109,.109))
  const k=r.pick([1,0,2,6,8,3,5,7,4,9])
  const c=r.pick([0xb6b8be,0x483e38,0x414652,0xd4d4d2,0x223554,0x454341,0x1b2121,0xe3e1de,0x515556,0x264564,0x7b2e27])
  carport.push([x,z,q.a+((r()<.14)!==(s>0)?pi:0)+r.b(-.034,.034),k,c])
 }
}

function prepare(data,p){
 p[2]=40.976
 // The footprint used to include the flat entrance canopy in the high
 // roof. Keep the canopy on the ground and the high roof over the core.
 p[4]=[-113.692,-555.388,-84.615,-555.541,-84.441,-514.075,-113.509,-513.919]
 if(data.shrub){
  const a=data.shrub
  let n=0
  for(let j=0;j<a.length;j+=3){
   const x=a[j]/8,z=a[j+1]/8
   if(x>=-163.166&&x<=-62.285&&z> -578.015&&z< -498.916&&z> -568.712-(x+162.054)*.2)continue
   a[n++]=a[j];a[n++]=a[j+1];a[n++]=a[j+2]
  }
  a.length=n
 }
 // A bundle of palm fronds yielded just one maximum in the tree layer.
 // Keep the measured crest, replace only that crown, and clear the drive.
 data.t=data.t.filter(([x,z])=>!(
  (x> -135.555&&x< -117.635&&z> -544&&z< -518)||
  (x> -106.071&&x< -96.611&&z> -513.961&&z< -500.653)))
 for(const [x,z,h,r,d]of [
  [-129.086,-535.329,18.34,5.374,1.013],
  [-129.182,-522.861,21.21,5.698,1.15],
  [-101.324,-509.417,16.065,4.957,.964]
 ])data.t.push([x,z,7,h,r,d,3,0,[7,3,7,12,-6,4,-9],'Phoenix canariensis'])
 for(const [x,z,h]of [[-126.834,-536.446,12.811],[-126.676,-522.163,14.874],[-124.835,-521.534,11.782]]){
  data.t.push([x,z,7,h,2.572,.302,3,0,[7,-11,9,-4,11,3,7],'Syagrus romanzoffiana'])
 }
}

function openStructure(data,p){
 p[1]=3
 p[3]=0
 p[9]=p[10]=p[11]=null
 if(p[0]===51550){
  p[4]=[-81.19,-575.768,-63.833,-575.844,-63.303,-514.896,-80.698,-514.799]
  p[2]=2.826
 }else p[2]=3.585
}

// Split the solar shade from its painted columns. The centre lane runs
// all the way under it. The lines are aligned to the columns and stalls.
function covered(b,_,l){
 const q=parking(b),d=span+.239
 q.flat(0,path-.005,.118,2*width+.241,2*d+.636,0x675f5b,M.ROAD)
 q.box(0,2.513,0,width*2,.226,2*d,0xcbbb9e,M.CONCRETE)
 for(let s of [-1,1]){
  q.box(0,2.522,d*s,2*width+.072,.313,.114,0xa69882,M.METAL)
  q.box(width*s,2.512,0,.099,.341,2*d,0xbaaa91,M.METAL)
  q.box((width-.199)*s,.219,0,.216,.216,2*d,curb,M.CONCRETE)
  for(let j=0;j<=rows;j++){
   const z=j*bay-span
   if(j%2===0){
    for(let x of [s*aisle,s*(width-.165)])q.box(x,1.297,z,.167,2.364,.166,ivory,M.METAL,15)
    q.box(s*5.985,2.327,z,5.403,.177,.172,0xb9a690,M.METAL)
   }
   if(!l)continue
   q.flat(s*6.018,path+.002,z,4.68,.076,0xe6e0ca,M.WHITELINE)
   if(j===rows)continue
   q.box(s*7.848,.212,z+.5*bay,.193,.154,1.493,curb,M.CONCRETE)
  }
 }
 for(let i=0;i<28;i++){
  const z=(i-13.5)*1.796-.718
  for(let j=-2;j<=2;j++){
   const x=j*.969+.077
   q.flat(x,2.821,z,.931,1.749,0x34434e,M.GLAZE)
   if(!l)continue
   q.box(x,2.736,z,.962,.154,1.797,0x5a5954,M.METAL,15)
   if(l===2)for(let a=-2;a<=2;a++)q.flat(x,2.827,z+a*.301,.895,.009,0x757878,M.METAL)
  }
 }
 if(!l)return
 for(let i=-5;i<=5;i++){
  q.box(0,2.278,i*5.469,2.04,.135,.16,0x897e6b,M.METAL)
  q.box(0,2.227,i*5.469,1.674,.063,.127,0xfcf6df,M.GLOW)
 }
 for(let x of [-2.513,2.513]){
  q.pole(x,d-.369,.146,.816,.098,0xddb54e,M.METAL)
  q.pole(x,d-.369,.895,.158,.099,steel,M.METAL)
 }
}
function coveredWalls(g){
 const q=parking(null)
 for(let s of [-1,1]){
  g.rect(q,s*(width-.199),0,.216,2*span+.562,.027)
  for(let j=0;j<=rows;j+=2)for(let x of [s*aisle,s*(width-.165)])g.rect(q,x,j*bay-span,.167,.166,.039)
  const [x,,z]=q.p(s*2.513,0,span-.13)
  g.disc(x,z,.105)
  for(let j=0;j<rows;j++)g.rect(q,s*7.848,bay*(j+.5)-span,.193,1.493,.019)
 }
}

const lattice=0x695039,oak=0x594535

// The back boundary follows the bend in Palo Alto Avenue. A separate
// service gate on the south ends the pool garden beside visitor parking.
const line=[
 [-162.408,-562.698],[-160.815,-564.437],[-145.123,-566.882],
 [-122.86,-569.606],[-107.89,-573.412],[-92.495,-576.772],[-82.343,-577.063],[-62.775,-577.463]
]
const gateZ=-516.644
const hedges=[[-153.144,-500.27,19.856],[-133.664,-499.409,19.016],[-116.311,-498.834,15.606],[-85.958,-499.592,45.165]]
function segment(b,g,a,d,l,slats=false){
 const [x,z]=a,[X,Z]=d
 const w=hypot(X-x,Z-z),q=new Frame(b,(x+X)/2,(z+Z)/2,atan2(Z-z,X-x))
 if(g){g.rect(q,0,0,w,.141,.063);return}
 if(slats){
  q.box(0,1.046,0,w,1.89,.137,oak,M.PLANK)
  q.box(0,1.992,0,w,.068,.203,lattice,M.PLANK)
  if(l===2){
   const r=rng(14679+Math.round(358*w)),count=Math.ceil(w/.176),step=w/count
   for(let i=0;i<count;i++){
    const u=step*(i+.5)-w*.5
    q.box(u,1.046,0,step-.009,1.859,r.b(.148,.162),tint(lattice,r.b(.842,1.156)),M.PLANK,15)
   }
  }
  const n=Math.ceil(w/2.023)
  for(let i=0;i<=n;i++)q.box(w*(i/n-.5),1.029,-.048,.156,2.096,.207,lattice,M.PLANK)
  return
 }
 q.box(0,.23,0,w,.295,.209,curb,M.STONE)
 for(const y of [.402,1.818])q.box(0,y,0,w,.066,.083,steel,M.METAL)
 const n=Math.ceil(w/1.928)
 for(let j=0;j<=n;j++)q.box(w*(j/n-.5),1.091,0,.077,1.611,.08,steel,M.METAL)
 const c=l?Math.floor(w/.137):Math.floor(w/.262)
 for(let j=1;j<c;j++)q.box(w*(j/c-.5),1.086,0,.018,1.428,.021,steel,M.IRON,15)
}
function boundary(b,l,g=null){
 ivyScreen(b,l,g)
 if(g){
  for(const [x,z,w] of hedges){
   g.rect(new Frame(null),x,z,w,.666,.049)
  }
 }
 for(let i=1;i<line.length;i++)segment(b,g,line[i],line[i-1],l,true)
 segment(b,g,[-62.775,-577.463],[-62.503,-500.321],l,true)
 segment(b,g,insideCorner,[-151.412,gateZ],l)
 segment(b,g,[-151.412,gateZ],[-118.437,gateZ],l)
 segment(b,g,[-118.437,gateZ],[-113.491,-520.412],l)
 if(g)return
 const r=rng(1474997)
 for(let [x,z,w] of hedges){
  const t=new Frame(b,x,z,pi)
  t.box(0,.591,0,w,1.012,.686,0x3c5029,M.MOSS)
  for(let j=.42;j<w;j+=.713)bush(t,j-w/2,.717,.016,.634,r.b(.699,1.092),r.pick([0x465731,0x52652d,0x495934]),r,l)
 }
 const m=new Frame(b)
 for(let i=1;i<line.length;i++){
  let [x,z]=line[i-1],[X,Z]=line[i],n=Math.ceil(hypot(X-x,Z-z)/1.956)
  for(let j=0;j<n;j++){
   let u=x+(X-x)*(j+.5)/n,v=z+(Z-z)*(j+.5)/n
   bush(m,u,.14,v-.872,.932,r.b(1.032,1.809),r.pick([0x496031,0x56733a,0x37502a]),r,l)
  }
 }
}
// Leave a walking gap between the two smaller trees. The large palm
// interrupts the long kerb and has its own raised planting ring.
const treeRings=[[-119.75,-508.75,1.218],[-85.25,-506.75,1.29],[-81.8,-509.11,1.107]]
const frontage=[[-112.435,-513.836],[-112.435,-511.913],
 ...curve([-112.435,-511.913],[-112.413,-511.294],[-111.976,-511.166],[-111.393,-511.166],6),
 [-103.08,-511.166],[-101.973,-511.934],[-101.963,-513.836]]
function forecourtBeds(f,l){
 const r=rng(34018)
 const greens=[0x52632f,0x677c35,0x3d5525,0x49582c]
 const flax=[0x768542,0x91844b,0x60743c]
 for(const [x,z,w]of treeRings){
  f.pole(x,z,.076,.225,w,curb,M.CONCRETE,w,22)
  f.pole(x,z,.298,.037,w-.118,0x705237,M.SOIL,w-.118,22)
  for(let i=0;i<9;i++){
   const a=TAU*i/9,d=w*r.b(.464,.747)
   const u=x+d*cos(a),v=z+d*sin(a)
   bush(f,u,.331,v,.433,r.b(.261,.478),r.pick(greens),rng(239+i),l)
   if(l&&i%2)tuft(f,u,.343,v,.656,.624,r.pick(flax),rng(137+i))
  }
 }
 rim(f.b,frontage,curb,.168,.314,.085,false)
 f.b.poly([frontage.flat()],.254,0x5f4836,M.SOIL)
 for(let i=0;i<14;i++){
  const x=-111.783+.69*i
  bush(f,x,.268,-513.122,.777,r.b(.587,1.073),r.pick(greens),rng(882+i),l)
  if(!l)continue
  tuft(f,x-.091,.264,r.b(-512.28,-511.668),.954,r.b(.514,1.222),r.pick(flax),rng(912+i))
 }
}
const islandX=-101.454,islandZ=-509.483
const motorApron=[-163.031,-505.358,-151.713,-505.358,-150.261,-510.595,-150.261,-514.763,-126.274,-514.763,-126.274,-510.615,
  -127.562,-507.715,-116.982,-507.694,-112.615,-511.174,-98.879,-511.174,
  -97.025,-513.615,-83.212,-513.641,-80.841,-515.514,-63.496,-515.515,-63.487,-500.579,
  -141.569,-500.62,-145.619,-500.741,-163.031,-500.741]
function motorCourt(b,_,l){
 const f=new Frame(b),q=f.sub(islandX,islandZ)
 b.poly([motorApron],path,road,M.ROAD)
 f.flat(-157.318,.138,throat,11.425,4.636,0xb5ada2,M.AGGREGATE)
 f.box(-138.267,.209,-513.785,23.98,.169,.171,curb,M.CONCRETE,31)
 // The sheltered walkway ends one pace beyond the two pairs of posts.
 f.box(-96.447,.123,-510.379,3.591,.087,10.656,0xc3b8ab,M.AGGREGATE)
 for(const x of [-98.266,-94.628])f.box(x,.154,-510.352,.088,.071,10.58,curb,M.CONCRETE)
 f.flat(-94.792,.159,-514.687,22.639,2.296,curb,M.AGGREGATE)
 q.pole(0,0,.105,.237,2.34,curb,M.CONCRETE,2.334,30)
 q.pole(0,0,.343,.021,2.182,0x694c34,M.SOIL,2.179,30)
 forecourtBeds(f,l)
 const r=rng(51554)
 for(let j=0;j<11;j++){
  const a=j*TAU/11
  bush(q,cos(a)*1.41,.357,sin(a)*1.41,.691,.627,r.pick([0x567237,0x425925,0x708347]),r,l)
  if(l)tuft(q,cos(a-.291)*1.934,.361,sin(a-.291)*1.934,.681,.542,0x8fa150,r)
 }
 const x0=-147.416
 for(let i=0;i<=6;i++){
  const x=x0+i*2.621
  f.flat(x,.152,-508.532,.085,5.137,chalk,M.WHITELINE)
  if(!i)continue
  f.box(x-1.306,.194,-510.163,1.721,.138,.193,curb,M.CONCRETE)
 }
 // Low circular beds separate the parking bays from the pool fence.
 for(const x of [-146.675,-141.881,-137.277,-132.611,-127.926]){
  f.pole(x,-515.236,.118,.343,1.488,tint(curb,.86),M.STONE,1.488,16)
  f.pole(x,-515.236,.461,.038,1.375,oak,M.SOIL,1.375,16)
  bush(f,x,.476,-515.236,1.181,1.192,r.pick([0x4f6a37,0x417144,0x485735]),r,l)
 }
 if(!l)return
 for(let j=0;j<6;j++)f.flat(-96.451,.171,-515.261+1.743*j,3.505,.026,0x857975,M.CONCRETE)
 for(let z of [-504.237,-503.105,-501.943])f.flat(-157.285,.143,z,11.452,.018,0x847e73,M.CONCRETE)
 for(let x of [-160.812,-158.517,-156.22,-153.924])f.flat(x,.141,throat,.014,4.648,0x867963,M.CONCRETE)
 for(let x of [-149.502,-127.126]){
  f.box(x,.801,-511.427,.082,1.43,.091,steel,M.METAL)
  f.box(x,1.532,-511.427,.316,.401,.037,chalk,M.METAL)
  const t=f.sub(x,-511.397)
  t.front(0,1.532,.004,.273,.352,0x244534,M.METAL)
  if(l===2){
   sign(t,0,1.6,.013,.231,.044,'VISITOR',chalk,'Sans',693,6)
   sign(t,0,1.523,.013,.232,.042,'PARKING',chalk,'Sans',633,1)
  }
 }
}

function walls(g){
 towerWalls(g)
 boundary(null,0,g)
 const f=new Frame(null)
 for(let [x,z]of [[-149.502,-511.427],[-127.126,-511.427]])g.disc(x,z,.092)
 for(const x of [-146.675,-141.881,-137.277,-132.611,-127.926])g.disc(x,-515.236,1.476)
 g.disc(islandX,islandZ,2.338)
 for(const [x,z,w]of treeRings)g.disc(x,z,w)
 g.poly(frontage.flat(),.083)
 g.rect(f,-138.267,-513.785,23.98,.171,.044)
 for(let i=0;i<6;i++)g.rect(f,-146.101+i*2.621,-510.163,1.721,.193,.04)
 g.drives.push({id:51554,f:new Frame(null,-162.444,throat,pi/2),drive:[0,0,4.863],ds:3.106,apronDepth:1.324})
}
function extra(w,insert){
 for(const list of [spaces,carport])for(const [x,z,a,k,c] of list){
  const [length,width]=specs[k]
  w.nav.rect(new Frame(null,x,z,a),0,0,length-.126,width-.057,.091)
  w.lotCars.push([x,z,a,k,c,path])
 }
 // Keep the trees, pool and parking independently visible when the
 // tower itself is just out of frame.
 insert(-113.624,-508.11,motorCourt,null,51.77)
 insert(-112.638,-539.111,(b,_,l)=>boundary(b,l),null,63.494)
}
function grade(x,z){
 if(z> -500.552)return null
 if(x< -151.524&&Math.abs(z-throat)<2.318)return .138
 if(x>=-98.272&&x<=-94.592&&z>=-515.576&&z<=-505.039)return walk
 if(x>=-114.017&&x<=-84.179&&z>=-556.317&&z< -513.535)return .16
 if(inside(x,z,motorApron))return path
 if(x>=-81.472&&x<=-63.49&&z>=-575.856)return path-.005
 return null
}

export const almaSites=[
 {id:51554,prepare,walls,draw:tower,extra,grade,extent:[-163.031,-576.51,-63.079,-500.33]},
 {id:51550,prepare:openStructure,walls:coveredWalls,draw:covered},
 {id:51553,prepare:openStructure,walls:gardenWalls,draw:drawGarden,grade:gardenGrade,extent:[-157.06,-558,-112.72,-517.65]}
]
