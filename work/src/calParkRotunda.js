// The five tree tubs and the diagonal open entrance are set out from
// two orthogonal surveys. The entrance frame has its origin on the beam.
import {M,rng,sin,cos,pi,tint} from './palette.js'
import {inside} from './mesh.js'
import {sign} from './atlas.js'
import {cast} from './casting.js'
import {door} from './millwork.js'
import {gardenTree,bush} from './garden.js'
import {seatBoards,publicBench} from './calParkSeats.js'
import {floor,local,extent,glass,west,east,trimRun} from './calParkFrame.js'
import {stucco,white,shaded,lead,ink,stone,drain} from './calParkSpans.js'

const pavement=[
 252.347,15.812,252.864,18.933,252.948,23.411,254.647,29.785,259.07,30.61,
 274.826,39.24,278.071,35.963,270.161,11.433,266.993,10.849,261.253,12.911,252.541,14.184
]
const tubs=[
 [255.58,16.9,1.25,3.493,1.73,0xc79a43,319],
 [257.74,22.52,1.016,2.843,1.267,0x849342,792],
 [263.06,16.9,1.092,3.273,1.377,0xb7733e,967],
 [261.232,23.206,.936,2.343,1.138,0x688644,876],
 [263.92,20.68,.918,2.467,1.071,0x759246,279]
]
export const entryGrade={
 extent:extent(252,10,279,40),
 grade(x,z){
  const [u,v]=local(x,z)
  return inside(u,v,pavement)?.151:null
 }
}

function pavers(q,l,b){
 const y=.148+b*.001
 if(!l)return
 const r=rng(262)
 // Radiating orange bricks around the two outer tubs, slipping into
 // the neighboring rectangular sidewalk pattern at the arch head.
 const n=l>1?42:24
 for(let j=0;j<3;j++){
  const R=1.432+j*.297
  for(let i=0;i<n;i++){
   const a=(i+.5*(j%2))*2*pi/n,A=a+2*pi/n-.008
   const p=(s,w)=>q.p(s*cos(w),y,s*sin(w))
   q.b.quad(p(R,a),p(R,A),p(R+.282,A),p(R+.282,a),tint(0xbe7655,r.b(.935,1.084)),M.BRICKWALK)
  }
 }
}
function plaza(f,l,g){
 if(!g){
  floor(f,pavement,.146,0xc9aa8b,M.CONCRETE)
  const border=f.sub(262.749,22.622,2.401)
  border.flat(0,.147,-.641,14.774,3.245,0xbc7959,M.BRICKWALK)
  border.flat(0,.148,-7.384,6.943,10.247,0xb77051,M.BRICKWALK)
  border.flat(0,.148,-16.205,4.677,7.395,0xab7058,M.BRICKWALK)
  for(let x of [-3.433,3.433])border.flat(x,.15,-4.914,.093,8.679,0x94543f,M.TILE)
  border.flat(0,.153,-6.866,4.08,1.313,0x7d725e,M.FABRIC)
 }
 for(let j=0;j<tubs.length;j++){
  const [x,z,r,h,w,c,seed]=tubs[j]
  if(g){g.post(f,x,z,r-.023);continue}
  const q=f.sub(x,z),n=l?24:11
  if(j===0||j===2)pavers(q,l,j)
  q.pole(0,0,.139,.569,r,stucco,M.STUCCO,r,n)
  q.pole(0,0,.695,.085,r+.018,0x47496b,M.TILE,r+.018,n)
  q.pole(0,0,.771,.021,r-.088,0x5c4332,M.SOIL,r-.088,n)
  const pot=q.sub(0,0,0,.673)
  gardenTree(pot,0,0,h,w,c,seed,l,0,j===0||j===2)
  if(!l){
   q.pole(0,0,.737,h*.55,.056,0x58442e,M.BARK,.041,5)
   bush(q,0,.757+h*.375,0,w*.699,h*.54,c,rng(seed),l)
  }
  if(l===2)for(let i=0;i<n;i++){
   const a=i*2*pi/n
   q.sub((r-.042)*cos(a),(r-.042)*sin(a),a).flat(0,.799,0,.091,.012,0x9a9186,M.TILE)
  }
 }
}

function retailers(q,l){
 // The strip windows and doors lie inside the opening. Each shop faces
 // the tiled pedestrian approach to the inner court.
 const tailor=q.sub(-3.485,-3.512,east)
 const hair=q.sub(3.488,-3.482,west)
 for(let [f,name,color] of [[tailor,'SAVANNAH',0xbc995e],[hair,'HAIR  STUDIO',0xe6daca]]){
  glass(f,l,0,1.531,.034,5.713,2.639,5,ink,0x868278,M.GLASS,.076,2.421)
  door(f,-.13,.178,1.241,2.581,ink,l,'101',false,M.GLASS,true)
  sign(f,0,3.032,.067,3.463,.359,name,color,'Serif',600,4)
  if(f===tailor){
   sign(f,.092,2.742,.131,1.772,.162,'TAILORING',color,'Sans',520,3)
   if(l)for(let u of [-2.135,1.764]){
    f.box(u,1.156,.126,.028,1.807,.022,lead,M.METAL)
    f.front(u,1.377,.157,.414,.737,u<0?0x7e7563:0x616277,M.FABRIC)
    f.front(u+.03,1.606,.169,.043,.213,white,M.FABRIC)
   }
  }else{
   sign(f,1.626,1.673,.156,1.277,.221,'HAIR',color,'Sans',470,3)
   if(l)for(let j=0;j<7;j++)f.front(-1.35-j*.141,1.258,.079,.092,.324,[0xaba287,0x785c53,0x6e7774][j%3],M.FABRIC)
  }
 }
 const back=q.sub(-3.479,-9.629,east)
 glass(back,l,0,1.566,.063,5.051,2.432,5,ink,0x89817a,M.GLASS,.066,2.531)
 door(back,0,.229,1.936,2.657,ink,l,'',true,M.GLASS)
 sign(back,0,2.91,.126,3.992,.289,'DOUGLAS  AND  MOORE',lead,'Serif',500,3)
 const office=q.sub(3.48,-9.664,west)
 glass(office,l,0,1.566,.023,5.437,2.443,5,ink,0x696963,M.GLASS,.056,2.433)
 door(office,-1.193,.159,1.157,2.623,ink,l,'',false,M.GLASS)
 for(let s of [-1,1]){
  const passage=q.sub(s*2.31,-16.186,s*west)
  glass(passage,l,.388,1.735,.009,3.377,1.87,3,lead,0x6c6863,M.GLASS,.061)
  door(passage,-2.362,.126,1.107,2.639,lead,l,'',false,M.GLASS)
  if(l)for(let u of [-3.19,2.714]){
   passage.box(u,2.66,.148,.212,.349,.189,0xffdaa3,M.GLOW)
   for(let y of [2.484,2.827])passage.box(u,y,.148,.232,.046,.21,ink,M.IRON)
  }
 }
 q.box(0,3.654,-8.037,7.046,.147,9.076,shaded,M.STUCCO)
 q.box(0,3.655,-16.224,4.772,.15,7.436,shaded,M.STUCCO)
 for(let z of [-4.012,-8.143,-12.632,-16.819,-19.873]){
  const w=z<-12?4.732:7.041
  q.box(0,3.485,z,w,.247,.251,stucco,M.STUCCO)
  q.box(0,3.351,z,.368,.048,.169,0xffdb94,M.GLOW)
 }
}

function gallery(f,l){
 const path=[[268.265,17.622],[268.265,23.439],[264.078,27.267],[256.562,27.267]]
 const band=trimRun(f,path)
 for(let y of [3.711,6.962]){
  band(y,-1.213,.263,2.645,shaded,M.STUCCO,.017)
  band(y+.664,-.11,1.304,.294,stucco,M.STUCCO)
  band(y+1.336,-.096,.072,.368,white,M.STUCCO,.043)
 }
 band(10.201,-1.193,.372,2.644,stucco,M.STUCCO,.018)
 band(10.209,-.109,1.411,.353,stucco,M.STUCCO)
 band(10.929,-.113,.069,.429,white,M.STUCCO,.049)
 for(let i=1;i<path.length;i++){
  const [x,z]=path[i-1],[X,Z]=path[i]
  const w=Math.hypot(X-x,Z-z),q=f.sub((x+X)/2,(z+Z)/2,Math.atan2(Z-z,X-x))
  for(let s of [-1,1])q.box(s*(w/2-.421),6.842,-.148,.469,6.67,.434,stucco,M.STUCCO)
  if(l){
   for(let y of [6.769,10.004])q.box(0,y,-1.24,.366,.057,.139,0xe9cc90,M.GLOW)
   drain(q,w/2-.414,10.108)
  }
 }
}
export function entrance(f,l,g){
 const q=f.sub(262.747,22.617,2.401)
 plaza(f,l,g)
 for(let s of [-1,1]){
  const x=5.424*s
  if(g)publicBench(g,q.sub(x,.286,0,.151),1.785,'Palo Alto Central')
  else{
   seatBoards(q.sub(x,.286,0,.151),1.785,l,0x895c42,lead)
   glass(q,l,x,1.717,-.143,2.701,1.727,1,lead,0x767675,M.GLASS)
   if(l){
    q.box(x,.667,-.032,2.71,.139,.182,stone,M.STONE)
    q.box(3.859*s,1.928,.023,.285,.486,.132,ink,M.METAL)
    q.front(3.859*s,1.928,.093,.17,.361,0xf7dba2,M.GLOW)
    q.front(3.785*s,1.411,.069,.256,.447,0x3a3739)
    for(let i=0;i<5;i++)q.front(3.785*s,1.591-i*.083,.077,.193,.016,0xcabdb1)
   }
  }
 }
 if(g)return
 retailers(q,l)
 // The beam spans the open walkway, with the upper bridges set back.
 q.box(0,3.536,-1.801,13.554,.309,3.754,shaded,M.STUCCO)
 q.box(0,3.936,-.101,13.799,1.353,.339,stucco,M.STUCCO)
 q.box(0,4.639,-.117,13.828,.065,.382,white,M.STUCCO)
 for(let x of [-3.485,3.484])q.box(x,1.772,-.109,.287,3.38,.345,stucco,M.STUCCO)
 if(l===2)cast(q,'PALO ALTO CENTRAL',0,4.15,.084,6.416,.491,0x983f2d,.066,0,.052)
 else sign(q,0,4.149,.134,6.81,.601,'PALO ALTO CENTRAL',0x913529,'Serif',780,1,false,true)
 sign(q,0,3.565,.143,5.71,.358,'101 TO 161 CALIFORNIA AVENUE',0x703126,'Serif',690,3,false,true)
 // Shallow white oval soffit above the central way in.
 q.box(0,3.008,.269,1.727,.5,.297,white,M.STUCCO)
 for(let x of [-.863,.863])q.disk(x,3.008,.421,.264,.255,white,M.STUCCO,14)
 q.front(0,3.009,.425,1.727,.51,white)
 sign(q,0,3.073,.433,.624,.228,'宝藏',ink,'Serif',680,6)
 sign(q,0,2.876,.433,1.66,.136,'IMPERIAL TREASURE',lead,'Serif',650,1)
 for(let x of [-2.109,0,2.056])q.box(x,3.358,-1.413,.226,.037,.081,0xffdea3,M.GLOW)
 gallery(f,l)
 for(let [t,x,z] of [[f,268.285,17.843],[f,256.773,27.263]]){
  t.pole(x,z,3.654,7.236,.273,stucco,M.STUCCO,.273,12)
 }
}
