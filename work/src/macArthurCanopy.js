// Palo Alto Transit Center. The three long rectangles in the city layer
// are high, gently vaulted shade canopies, open from one end to the other.
import {M,pi,abs,cos,sin,clamp,rng,tint} from './palette.js'
import {Frame,segment} from './mesh.js'
import {arc,curve,curb,walk,paint} from './macArthurPaving.js'
import {sign} from './atlas.js'
import {bush,tuft} from './garden.js'
export const transitCentre=-251.511
export const shellSpan=6.096
export const busRoof={64436:[-145.01,5],64435:[-181.586,4],64434:[-212.066,5]}
const alloy=0xc2c3b8,iron=0x7a8582,cream=0xe4decb,chrome=0xa4aba5,ink=0x4f5553
// Ground-normalized top returns range from 3.79 at either lip to
// 4.41 at the centre. Fit the brass-coloured inner grid independently.
const roofY=x=>4.422-.05535*x*x-.000942*x*x*x*x
const eave=3.063
function arch(f,z,l,heavy=false,end=false){
 const n=l?12:8
 let A=[-eave,roofY(eave)-.062,z]
 for(let j=1;j<=n;j++){
  const x=eave*(2*j/n-1),B=[x,roofY(x)-.062,z]
  if(heavy||l>1)f.beam(A,B,heavy?.111:.042,heavy?.096:.045,heavy?alloy:0xbab19b,M.METAL)
  if(end&&heavy&&l)f.beam([A[0],A[1]+.091,z],[B[0],B[1]+.091,z],.075,.073,cream,M.METAL)
  A=B
 }
}
function awning(f,z,l){
 const n=l?18:10
 const point=(j,d,y=0)=>{
  const x=eave*(2*j/n-1)
  return f.p(x,roofY(x)+y,z+d)
 }
 for(let i=0;i<n;i++){
  let a=point(i,0),b=point(i+1,0),c=point(i+1,-shellSpan),d=point(i,-shellSpan)
  f.b.quad(a,b,c,d,0xf4eedf,M.FABRIC)
  f.b.quad(point(i,-shellSpan,-.028),point(i+1,-shellSpan,-.028),
   point(i+1,0,-.028),point(i,0,-.028),i%2?0xede5ce:0xf2e9d3,M.FABRIC)
 }
 for(let i=-4;i<=4;i++){
  if(l===0&&abs(i)<4)continue
  const x=eave*i/4
  const rail=abs(i)===4
  f.box(x,roofY(x)-(rail?.063:.044),z-shellSpan*.5,
   rail?.117:.042,rail?.139:.044,shellSpan,rail?cream:0xbeb6a4,M.METAL,51)
  if(l>1&&rail){
   const edge=i<0?-1:1
   f.box(x+edge*.061,roofY(x)-.114,z-shellSpan*.5,.031,.043,shellSpan,iron,M.METAL,51)
   f.flat(x,roofY(x)+.012,z-shellSpan*.5,.145,shellSpan,0xa79c8b,M.METAL)
  }
 }
 if(l>1)for(let i=1;i<6;i++)arch(f,z-shellSpan*i/6,l)
}
function support(f,l,edge){
 for(let s of [-1,1]){
  let x=s*3.425
  if(l){
   f.box(x,.18,0,.322,.091,.507,iron,M.METAL)
   for(let j of [-1,1]){
    f.pole(x,.129*j,.208,4.744,.064,alloy,M.METAL,.063,l>1?9:6)
    f.pole(x,.129*j,.207,.204,.093,chrome,M.METAL,.091,7)
    if(l>1)for(let t of [-1,1])f.pole(x+.122*t,.194*j,.226,.045,.019,0x818881,M.METAL,.019,6)
   }
   for(let y of [1.031,2.977,3.604,4.874])f.box(x,y,0,.092,.086,.239,chrome,M.METAL)
   f.box(0,4.885,s*.123,6.846,.134,.093,alloy,M.METAL)
   f.beam([x,4.841,0],[0,3.604,0],.045,.056,0xb9bcb0,M.METAL)
   f.beam([x,4.731,.005],[s*2.143,4.055,.005],.047,.043,iron,M.METAL)
   f.box(2.847*s,4.872,0,.445,.145,.249,chrome,M.METAL)
  }else f.box(x,2.533,0,.133,4.806,.312,alloy,M.METAL)
  f.box(x-s*.204,3.659,0,.551,.117,.218,alloy,M.METAL)
  f.box(s*1.067,4.851,0,.563,.244,.341,iron,M.METAL)
  if(l){
   f.box(s*1.067,4.737,0,.497,.062,.292,0xfaf1d1,M.GLOW)
   f.box(x,2.966,0,.158,.108,.366,0x545960,M.METAL)
  }
 }
 if(!l)f.box(0,4.88,0,6.847,.163,.257,alloy,M.METAL)
 f.box(0,4.209,0,.099,1.271,.114,cream,M.METAL)
 f.box(0,3.573,0,.623,.094,.294,iron,M.METAL)
 f.box(0,3.499,0,.591,.064,.253,0xfbe6b3,M.GLOW)
 if(l>1){
  f.box(0,4.299,0,.179,.146,.159,iron,M.METAL)
  for(let s of [-1,1]){
   f.pipe([3.429*s,4.824,.124],[.101*s,3.565,.124],.016,chrome,M.METAL,.016,6)
   f.box(0,3.542,.139*s,.551,.077,.028,chrome,M.METAL)
  }
 }
 arch(f,0,l,true,edge)
}
export function transferShelter(id,b,l,g=null){
 const [start,n]=busRoof[id]
 const f=new Frame(b,transitCentre,start)
 for(let j=0;j<=n;j++){
  const a=f.sub(0,-shellSpan*j)
  if(g){
   for(let s of [-1,1])g.rect(a,s*3.425,0,.174,.381,.044)
   continue
  }
  support(a,l,j===0||j===n)
  if(j<n)awning(f,-shellSpan*j,l)
 }
}

// Sand-coloured radial planter pair at the terminal entrance. The
// shallow relief faces the approaching walk, away from the bus lanes.
const leftBed=[
 [-252.963,-137.989],[-255.302,-139.792],[-255.576,-139.909],
 ...curve([-255.689,-139.991],[-256.191,-140.731],[-256.652,-141.734],[-256.565,-143.311],7),
 [-254.271,-143.129],[-254.103,-142.331],[-253.678,-141.442],[-252.379,-140.494],[-252.619,-138.518]
]
const rightBed=leftBed.map(([x,z])=>[2*transitCentre-x,z-.092])
const headPalms=[[-253.613,-178.577],[-249.435,-178.553],[-253.61,-209.015],[-249.4,-209.01],[-251.433,-247.377]]
function rim(b,p){
 const closed=p.concat([p[0]])
 b.poly([p.flat()],.592,0x584233,M.SOIL)
 curb(b,p,0xcba586,.141,.601,.117,false)
 curb(b,p,0xcfab8a,.196,.667,.599,false)
 curb(b,p,0xb79278,.157,.284,.241,false)
 curb(b,p,0xd1ac8d,.166,.55,.505,false)
 for(let k=0;k+1<closed.length;k++){
  const [x,z]=closed[k],[X,Z]=closed[k+1]
  const f=segment(b,x,z,X,Z)
  if(f.len>.821){
   f.front(0,.397,.073,.014,.212,0xa28064)
   f.sub(0,0,pi).front(0,.397,.073,.014,.212,0xa28064)
  }
 }
}
function planter(b,l,s){
 const bed=s<0?leftBed:rightBed
 rim(b,bed)
 const f=s<0?segment(b,...bed[1],...bed[0]):segment(b,...bed[0],...bed[1])
 f.box(0,.431,.042,f.len+.055,.606,.231,0xccaa8b,M.LIMESTONE)
 f.box(0,.706,.046,f.len+.161,.099,.293,0xd4b896,M.LIMESTONE)
 f.box(0,.172,.047,f.len+.094,.083,.278,0xbc9a7c,M.LIMESTONE)
 if(s<0){
  f.front(0,.428,.16,2.391,.401,0xb89472,M.LIMESTONE)
  f.front(0,.428,.164,2.335,.35,0xd0ac87,M.LIMESTONE)
  sign(f,.003,.413,.167,2.094,.251,'PALO ALTO',0x99755a,'Sans',469,7)
  sign(f,0,.424,.171,2.097,.251,'PALO ALTO',ink,'Sans',468,7)
  if(l)for(const x of [-1.276,1.276])f.box(x,.413,.164,.044,.47,.044,0xcdab88,M.LIMESTONE)
 }
 const q=new Frame(b),R=rng(7786+s)
 for(let [x,z,w,h] of [[3.191,-139.988,.712,.967],[3.677,-140.45,.75,1.171],[4.014,-141.06,.821,1.355],[3.958,-142.132,.871,1.273],[3.74,-142.581,.63,.842],[2.441,-139.407,.642,.719],[1.986,-139.116,.689,.712]]){
  let c=s<0?R.pick([0x834136,0x8c3d43,0x7b4438,0x6e462d]):R.pick([0x364e2f,0x4b6935,0x5c6731,0x713f32])
  bush(q,transitCentre+s*x,.614,z,w,h,c,R,l,0)
 }
 if(l)for(let j=0;j<17;j++)tuft(f,R.b(-1.27,1.23),.641,R.b(-.68,-.128),.319,.483,0x73503b,R)
}
function palmBed(b,l,x,z){
 const q=new Frame(b,x,z)
 const w=z< -242?1.345:1.068,h=z< -242?1.124:1.031
 const p=[[-w+.267,-h],[w-.267,-h],[w,-h+.245],[w,h-.245],[w-.267,h],[-w+.267,h],[-w,h-.245],[-w,-h+.245]]
 rim(b,p.map(([a,b])=>[x+a,z+b]))
 const R=rng(x*z)
 for(let j=0;j<8;j++){
  const a=j*pi/4
  bush(q,cos(a)*w*.69,.617,sin(a)*h*.69,.377,.37,R.pick([0x586543,0x786139,0x706f33,0x7d5d40]),R,l,0)
 }
}
export function shelterGrounds(world,insert){
 const g=world.nav
 for(const p of [leftBed,rightBed])g.poly(p.flat(),.088)
 insert(transitCentre,-141,(b,_,l)=>{planter(b,l,-1);planter(b,l,1)},null,7)
 for(let [x,z] of headPalms){
  const r=z< -242?2.642:2.167
  g.rect(new Frame(null,x,z),0,0,r,2.079,.062)
  insert(x,z,(b,_,l)=>palmBed(b,l,x,z),null,3)
 }
 for(let [z,n] of Object.values(busRoof))for(let j=0;j<=n;j++)world.light.add(transitCentre,z-j*shellSpan,3.456,.827)
}

