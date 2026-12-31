// Coronet Motel, 2455 El Camino Real. A row of offset sliding doors
// faces a continuous external stair gallery and the curved pool enclosure.
import {M,pi,tint} from './palette.js'
import {cal} from './calBirchPlan.js'
import {site,sash,panel} from './calBirchJoinery.js'
import {facet,skirt,span} from './willowApproachCraft.js'
import {sign} from './atlas.js'
import {glass} from './display.js'
import {yard} from './calGrantSouthPaving.js'
import {landing,entrance,walkway} from './calWestGrantNorthPlan.js'
import {gallery,galleryWalls,columns} from './calWestGrantNorthStair.js'
import {pool} from './calWestGrantNorthPool.js'
import {beds,court,cars} from './calWestGrantNorthCourt.js'

const warm=0xb78965,ochre=0xa77652,cream=0xe2d0b2,white=0xf2ebd9
const teal=0x315456,metal=0x323e3c,chrome=0xb2a892
const {wall}=walkway
// The Sherman end of the roof drops a quarter metre at the division
// between the original gallery and the last two pairs of guest rooms.
const high=x=>6.172+.0199*(x+158.245)
const low=x=>5.867+.0237*(x+158.245)
function cap(f,p,fn,h=.181){
 facet(f,p,fn,0xd5cebe,M.GRAVEL,h,0xba9a79)
 skirt(f,p,fn,h,white,M.STUCCO)
}
function slider(q,l,y,j,left,b){
 const w=2.536,frame=0xe8e2cf
 const p=q.sub(0,.022,0,y),r=(j*9+b*3)%11
 const drape=[0x6f8676,0x3a635b,0xa4a494,0x97a9a0,0x506159,0x5d8680,0x8d9784]
 p.front(0,1.122,0,w+.035,2.192,metal,M.METAL)
 p.front(0,1.12,.007,w-.076,2.097,drape[r%7],M.WINDOW)
 if(l){
  const u=r===1||r===7?.681:r===5?.9:1
  p.front(left*(1-u)*w/2,1.116,.014,(w-.086)*u,2.067,tint(drape[r%7],1.091),M.BLINDS)
  if(l===2)glass(p,0,w-.076,.073,2.153,.028,.332)
 }
 for(let i=0;i<4;i++){
  const x=w*(i/3-.5)
  p.box(x,1.119,.056,i===0||i===3?.064:.042,2.223,.087,frame,M.METAL,13)
 }
 for(let h of [.037,2.211])p.box(0,h,.059,w+.069,.061,.119,white,M.METAL,51)
 if(!l)return
 p.box(0,.028,.137,2.581,.059,.197,0xb5a484,M.STONE,31)
 p.pole(-left*.488,.142,.908,.227,.019,chrome,M.CHROME,.018,6)
 for(let h of [.916,1.122])p.pipe([-left*.489,h,.078],[-left*.489,h,.142],.011,metal,M.METAL,.011,5,false)
 const x=left*1.491
 p.box(x,1.764,.027,.143,.316,.108,metal,M.METAL)
 p.box(x,1.781,.103,.109,.206,.078,0xf2dcaa,M.GLOW,61)
 if(l===2){
  p.front(x,1.379,.057,.133,.192,0xb2956c,M.METAL)
  p.flat(x-.667*left,.006,.321,.822,.442,r%2?0x3e5248:0x695641,M.FABRIC)
 }
}
function rooms(f,l){
 const root=f.sub(wall,0,pi/2)
 const z=97.318,L=50.889,W=-149.499
 root.front((z+L)/2,2.813,0,z-L,5.556,warm,M.STUCCO)
 const profile=[L,78.761,z]
 for(let j=0;j<2;j++){
  const a=profile[j],b=profile[j+1],fn=j?low:high
  panel(root,a,b,5.591,fn(wall)-.109,0,warm)
  if(j)panel(span(f,wall,78.749,W,78.749),-(W-wall)/2,(W-wall)/2,5.647,6.122,0,cream)
 }
 // End walls meet the two roof pitches at their actual eave height.
 for(let [X,Z,U,V,fn]of [
  [wall,z,W,z,low],[W,z,W,78.761,low],[W,78.761,W,L,high],[W,L,wall,L,high]
 ]){
  const p=f.p.bind(f)
  f.b.quad(p(X,.013,Z),p(U,.013,V),p(U,fn(U)-.087,V),p(X,fn(X)-.087,Z),tint(warm,1.11),M.STUCCO)
 }
 cap(f,[-160.453,50.752,-160.436,59.821,-158.352,59.821,-158.337,78.761,-149.351,78.761,-149.466,50.814],high)
 // Separate the header over the stairs from the lower overhang.
 cap(f,[-158.337,78.761,-158.286,90.927,-160.403,90.927,-160.391,97.574,-149.349,97.569,-149.351,78.761],low)
 for(let j=0;j<4;j++){
  const p=root.sub(60.026+j*9.011,0)
  for(let floor of [0,1]){
   const y=floor?landing:entrance
   for(let s of [-1,1])slider(p.sub(4.42+1.774*s,0),l,y,j*2+(s+1)/2,-s,floor)
   if(l){
    p.box(4.42,y+1.13,.036,.839,2.233,.067,0xcbbba1,M.VERTICAL_SIDING,1)
    p.front(4.411,y+2.034,.074,.828,.077,0xc6af91,M.PLANK)
   }
  }
 }
 // Glazed return above the one-storey wing.
 const r=f.sub(-160.317,54.076,pi/2)
 r.front(.987,4.549,.012,8.894,2.666,warm,M.STUCCO)
 for(let k=0;k<5;k++){
  const u=k*1.349-1.998
  r.front(u,4.763,.031,1.335,1.737,white,M.PLANK)
  r.front(u,4.782,.034,1.239,1.624,0x465555,M.WINDOW)
 }
 f.box(-158.394,4.657,59.659,4.053,2.643,.214,ochre,M.STUCCO,7)
 gallery(f,l)
 columns(f,l,(x,z)=>z<=78.761?high(x):low(x))
 if(!l)return
 for(let row=0;row<5;row++)for(let j of [-1,1]){
  const z=55.958+8.997*row+j*.831,x=-152.069,y=(z<78.761?high:low)(x)
  f.box(x,y+.159,z,.611,.351,.802,0xa89a85,M.METAL,31)
  f.box(x,y+.362,z,.669,.078,.851,0xede2cf,M.METAL,31)
  f.pole(x-.083,z,y+.388,.074,.185,0x766960,M.METAL,.174,9)
 }
 // A housekeeping cart is parked at the change of roof height.
 const cart=root.sub(75.67,1.316,0,landing)
 for(let s of [-1,1])for(let t of [-1,1])cart.pole(s*.426,t*.211,.003,.149,.052,metal,M.MATTE,.058,6)
 cart.box(0,.495,0,1.057,.716,.605,0x354945,M.FLUTED_METAL,31)
 cart.box(0,.867,0,1.113,.079,.658,0x92938a,M.METAL)
 for(let j=0;j<3;j++)cart.box(.142,.942+.074*j,.047,.527,.074,.436,0xf1eadb,M.FABRIC,31)
 cart.box(-.635,.487,-.039,.271,.521,.357,0xecbd37,M.FABRIC)
}

function alley(f,l){
 // Smaller pairs of sashes face Peral Alley. The curtain, fixed light
 // and service grille repeat at the module of each double bay.
 const r=f.sub(-149.483,0,-pi/2)
 for(let i=0;i<10;i++){
  const z=54.026+i*4.489
  const p=r.sub(-z,0)
  for(let j=0;j<2;j++){
   const h=j?4.593:1.641,w=i%2?1.478:1.221
   p.front(0,h,.007,w+.109,1.188,metal,M.METAL)
   p.front(0,h,.012,w,1.071,(i+j)%2?0x495553:0x395454,M.WINDOW)
   if(l){
    p.front(i%2?.31:-.271,h,.018,w*.448,1.058,0x84857a,M.BLINDS)
    p.box(0,h,.047,.042,1.102,.083,0xbfa98c,M.METAL,13)
    p.box(0,h-.584,.074,w+.158,.086,.151,0xc3a280,M.CONCRETE,31)
    if(l===2)glass(p,0,w,h-.523,h+.525,.028,.427)
   }
  }
  if(!l)continue
  p.front(-1.632,2.305,.028,.463,.418,0x665443,M.BLINDS)
  if(i===0||i===4||i===8){
   p.pipe([1.517,.129,.122],[1.517,5.871,.122],.051,0x786751,M.METAL,.05,6)
   for(let y of [.669,2.894,5.446])p.box(1.517,y,.071,.139,.066,.225,chrome,M.METAL,51)
  }
 }
 if(l){
  const s=f.sub(-156.093,97.318)
  s.box(-.136,.804,.342,.512,1.458,.691,0x536760,M.METAL,31)
  s.box(-.136,1.549,.342,.578,.079,.744,0x455448,M.METAL,31)
  for(let i=0;i<3;i++)s.front(-.134,1.192+i*.033,.697,.351,.021,0x2c352c,M.METAL)
 }
}
function motorSign(f,l){
 // The 2020 scan resolves the long edge across the two painted pipes.
 const r=f.sub(-177.065,61.812,.014)
 for(let s of [-1,1]){
  r.pole(s*.402,0,.083,6.825,.104,white,M.METAL,.096,10)
  r.pole(s*.402,0,.094,.245,.143,0xb1a994,M.CONCRETE,.144,10)
 }
 r.box(0,7.692,0,3.491,1.824,.528,0x2b3638,M.METAL)
 r.box(0,3.783,0,1.673,.396,.467,white,M.METAL)
 r.box(.674,6.274,0,1.683,.449,.502,0x34342f,M.METAL)
 for(let a of [0,pi]){
  const q=r.sub(0,0,a)
  q.front(0,7.693,.269,3.424,1.784,0x076797,M.METAL)
  sign(q,a?-.315:.315,7.366,.277,1.862,.492,'Motel',white,'Sans',676,-1,true)
  sign(q,a?.132:-.132,8.042,.278,2.589,.517,'Coronet',white,'Sans',655,-1,true)
  sign(q,0,3.791,.239,1.497,.199,'WELCOME',0x982d26,'Sans',754,3)
  if(!l)continue
  const x=a?-.674:.674
  q.front(x,6.281,.256,1.608,.354,0x172829,M.METAL)
  sign(q,x,6.273,.263,1.354,.227,'VACANCY',0x865142,'Sans',666,3)
  q.box(0,6.875,.293,3.347,.027,.077,0x9cc9c5,M.METAL,19)
 }
 if(l){
  for(let s of [-1,1])r.pipe([s*.207,6.449,.001],[s*.207,6.799,.001],.021,metal,M.METAL,.022,6)
  r.pipe([.509,3.674,0],[.925,3.466,.006],.012,metal,M.METAL,.011,5)
 }
}
function reception(f,l){
 // The office is visible from both El Camino and the parking entrance.
 const A=-177.132,B=-172.946,D=-160.357,E=wall,J=50.844,V=55.396,K=59.735,L=61.618
 const wallPaint=0xd9bd99
 const box=[A-.057,J-.086,A-.057,L+.109,B+.071,L+.109,B+.071,K+.081,D+.083,K+.081,D+.083,J-.086]
 cap(f,box,x=>3.527+.0037*(x+176.027),.227)
 f.box((A+D)/2,3.871,52.812,D-A-.131,.619,3.771,wallPaint,M.STUCCO,31)
 f.box((A+D)/2,4.212,52.802,D-A-.069,.067,3.837,white,M.METAL,31)
 f.box((A+B)/2,1.712,(J+V)/2,B-A,3.335,V-J,0xb28c6a,M.STUCCO,11)
 f.box((B+E)/2,1.723,(J+K)/2,E-B,3.351,K-J,0xb98f6b,M.STUCCO,2)
 const front=f.sub((A+B)/2,L)
 const side=f.sub(A,(L+V)/2,pi/2)
 for(let [q,p] of [[front,[A,B]],[side,[V,L]]]){
  const t=(p[1]-p[0])/2
  q.box(0,3.018,0,t*2+.008,.641,.203,cream,M.VERTICAL_SIDING,3)
  q.box(q===side?-.072:0,3.356,.009,t*2+(q===side?-.177:.31),.288,.315,white,M.METAL,51)
  q.box(0,2.682,.023,2*t+.012,.091,.151,white,M.METAL,7)
 }
 sash(front,l,[-2.049,-.935,.083,1.063,2.04],{base:entrance,sill:.229,head:2.651,transom:2.353,doors:[1],frame:white,coating:.353,clear:true})
 sash(side,l,[-3.052,-2.179,-1.286,.529,1.588,3.004],{base:entrance,sill:.224,head:2.648,transom:2.025,frame:white,coating:.418,clear:true})
 const inner=f.sub(B,(L+K)/2,-pi/2)
 inner.front(0,1.754,0,L-K,3.215,cream,M.STUCCO)
 inner.front(0,1.631,.007,1.623,2.069,teal,M.WINDOW)
 f.front((D+E)/2,1.746,K,E-D,3.412,warm,M.STUCCO)
 const rear=f.sub(D,K)
 rear.front((B-D)/2,1.667,0,D-B,3.243,warm,M.STUCCO)
 for(let j=0;j<3;j++)slider(rear.sub(-2.227-3.935*j,0),l,entrance,j+13,j%2?1:-1,0)
 // Closed office. Light from the courtyard passes through the side glass.
 front.flat(0,.154,-2.868,B-A,5.742,0x988c72,M.STONE)
 const r=front.sub(.299,-2.718)
 r.box(.16,.617,.257,2.213,.931,.588,0x936844,M.PLANK,31)
 r.box(.16,1.137,.257,2.375,.133,.736,0xd7b783,M.PLANK)
 r.front(.137,.752,.562,1.569,.338,0x3f584d,M.METAL)
 sign(r,.139,.762,.57,1.208,.181,'OFFICE',white,'Sans',560,6)
 if(l){
  for(let i=0;i<4;i++)r.box(-.443+i*.101,1.28,.352,.079,.158,.178,[0x53766f,0x8e5c48,0x788c8d,0xbe9247][i],M.MATTE,31)
  r.box(.557,1.359,.188,.513,.329,.082,metal,M.METAL)
  for(let x of [-1.541,.713])r.box(x,3.203,.332,.316,.083,.919,0xffeaca,M.GLOW,47)
  for(let j=-2;j<=2;j++){
   r.box(j*.379,1.66,-3.399,.312,.944,.085,0x68523e,M.PLANK,31)
   for(let i=1;i<5;i++)r.box(j*.379,1.214+i*.178,-3.294,.331,.029,.176,cream,M.PLANK,31)
  }
 }
}
function siteParts(f,l,g){
 court(f,l,g)
 pool(f,l,g)
 if(g){
  galleryWalls(g,f)
  g.rect(f,-152.99,74.104,6.982,46.433)
  g.rect(f,-164.813,55.281,16.78,8.915)
  g.rect(f,-175.017,56.217,4.228,10.817)
  g.rect(f,-177.051,61.813,1.091,.262)
  g.rect(f,-155.936,97.662,.607,.735)
  g.above(1).rect(f,-157.797,75.67,.707,1.392)
  return
 }
 rooms(f,l)
 alley(f,l)
 reception(f,l)
 motorSign(f,l)
}
const grounds=yard(beds,siteParts)
export const coronet=site(44717,(b,r,l)=>grounds.draw(cal(b),l),grounds.block,grounds.grade,grounds.extent)
coronet.extra=cars.park
