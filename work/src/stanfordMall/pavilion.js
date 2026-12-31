// Pavilion 2 and the twin basins between Pottery Barn Kids and AA.
// Each rotated skylight is cut through the roof. The crossing ribs and
// flashing, garden seats, glazed tiles and water arcs are separate meshes.
import {M,pi,cos,sin,TAU,rng,tint} from '../palette.js'
import {sign} from '../atlas.js'
import {site,range} from './axis.js'
import {slab,milk,brass,glow,chrome} from './shopfront.js'
import {bed,dish,paving,lined,splines,cube} from './pavers.js'
import {streetItem,slat,border} from './walk.js'
import {box} from './retail.js'
import {directory} from './directory.js'
import {drifts} from './flowers.js'

const iron=0x554d3e,hazel=0x987147,wood=0xb28651,top=0xd4c9b8,maple=0x91633d
const moss=0x6f7960,light=0xdbceb6,stone=0xad9272,ironwork=0x50544e,steel=0x806f52,bronze=0x635a49
const rim=0xd8c2a3,walnut=0x8d623d,water=0x557976,foam=0xbad9d0,glass=0x8dbfbf
const y=.146,P=pi/2,R=2.125
function frame(b){return site(b).sub(-94.799,1.778,-.00893)}
function glasshouse(q,l){
 const y=9.053,h=10.826
 const verts=[[R,0],[0,-R],[-R,0],[0,R]]
 let apex=q.p(0,h,0)
 for(let i=0;i<4;i++){
  const [x,z]=verts[i],[X,Z]=verts[(i+1)%4]
  const a=q.p(x,y,z),b=q.p(X,y,Z)
  q.b.tri(a,b,apex,0x97a8b0,M.GLAZE)
  q.b.tri(b,a,apex,0xe9eddf,M.GLOW)
  q.beam([x,y,z],[0,h+.037,0],.109,.138,iron,M.METAL)
  q.beam([x,y-.314,z],[X,y-.314,Z],.161,.662,top,M.METAL)
  q.beam([x,y-.677,z],[X,y-.677,Z],.177,.092,iron,M.METAL)
  if(!l)continue
  q.beam([(x+X)*.5,y-.031,(z+Z)*.5],[0,h-.043,0],.051,.062,steel,M.METAL)
  for(let s of [.333,.666]){
   let k=1-s,H=y+(h-y)*s
   q.beam([x*k,H,z*k],[X*k,H,Z*k],.056,.044,ironwork,M.METAL)
  }
 }
 q.pole(0,0,h-.044,.114,.133,steel,M.METAL,.049,7)
}
function cover(b,k,l){
 const q=frame(b)
 let X=13.452,Z=7.303,a=-X
 const roof=p=>slab(q,p,8.529,.366,top,M.METAL,light,0xeadbc2)
 roof(range(-X,-Z,X,-R))
 roof(range(-X,R,X,Z))
 for(let i=-1;i<=1;i++){
  let x=i*7.268
  roof(range(a,-R,x-R,R))
  for(let s of [-1,1])for(let v of [-1,1])roof([[x+s*R,0],[x+s*R,v*R],[x,v*R]])
  glasshouse(q.sub(x,0),l)
  a=x+R
 }
 roof(range(a,-R,X,R))
 for(let s of [-1,1]){
  q.box(0,8.601,s*Z,2*X+.093,.721,.187,light,M.CUT_STONE)
  q.box(X*s,8.593,0,.139,.726,2*Z+.051,light,M.CUT_STONE)
  q.box(0,8.998,s*Z,2*X+.196,.07,.241,steel,M.METAL)
  q.box(X*s,9.001,0,.213,.072,2*Z+.186,steel,M.METAL)
  q.box(0,8.129,s*6.943,2*X,.412,.286,iron,M.METAL)
 }
}
function timber(b,k,l){
 let q=frame(b)
 for(let i=-3;i<=3;i++){
  let x=i*3.632
  if(i%2)q.box(x,8.023,0,.263,.556,14.407,maple,M.MAPLE)
  for(let s of [-1,1]){
   q.box(x,7.514,s*6.859,.369,1.505,.486,iron,M.METAL)
   q.beam([x,7.072,s*6.799],[x,8.122,s*4.006],.157,.267,hazel,M.MAPLE)
   if(l)q.box(x,6.851,s*6.822,.439,.119,.579,steel,M.METAL)
  }
 }
 for(let s of [-1,1]){
  q.box(0,8.263,s*2.353,26.782,.322,.212,hazel,M.MAPLE)
  q.box(0,8.279,s*4.382,26.791,.363,.206,hazel,M.MAPLE)
  for(let j=-6;j<=6;j++){
   let x=j*1.815
   q.box(x,8.392,s*4.737,.119,.153,4.469,wood,M.MAPLE)
   if(l&&j%2===0){
    q.pole(x,s*3.62,8.089,.232,.137,iron,M.METAL,.114,10)
    q.pole(x,s*3.62,8.061,.04,.094,glow,M.GLOW,.089,10)
   }
  }
 }
 if(!l)return
 for(let z of [-6.16,-5.778,-5.39,-4.997,-2.814,-2.997,2.814,2.997,4.995,5.392,5.776,6.16]){
  q.box(0,8.429,z,26.662,.136,.078,maple,M.MAPLE)
 }
 for(let i=-1;i<=1;i++)for(let v of [-1,1])for(let s of [-1,1]){
  const x=i*7.268
  q.beam([x+v*.136,8.343,s*2.404],[x+v*2.539,8.343,0],.117,.188,wood,M.MAPLE)
 }
}
function ripple(f,l,r=1,a=0){
 const m=l===2?32:16
 f.pole(0,0,.018,.328,r*.964,0x907a60,M.CUT_STONE,r,m)
 f.pole(0,0,.332,.138,r,rim,M.LIMESTONE,r,m)
 f.pole(0,0,.449,.035,r*.907,0x54817d,M.GLASS,r*.907,m)
 f.pole(0,0,.478,.206,r*.37,0x576e65,M.TILE,r*.29,m)
 f.pole(0,0,.666,.133,r*.281,light,M.LIMESTONE,r*.383,m)
 f.pole(0,0,.798,.048,r*.359,water,M.GLASS,r*.347,m)
 f.pole(0,0,.832,.233,r*.097,bronze,M.METAL,r*.054,m)
 if(!l)return
 for(let j=0;j<m;j++){
  let p=f.sub(0,0,j*TAU/m)
  p.box(0,.263,r*.968,r*TAU/m-.016,.118,.015,[0x56817a,0x425d5b,0x72928c][j%3],M.TILE)
  p.box(0,.472,r*.954,.014,.011,r*.08,0xb39e82,M.CUT_STONE)
 }
 const R=rng(7523+a*27),N=a===0?9:7
 for(let j=0;j<N;j++){
  const p=f.sub(0,0,j*TAU/N)
  let v=j%3===0?.618:.539
  const arc=t=>[0,1.034+t*v-1.11*t*t,r*(.036+.65*t)]
  for(let i=0;i<8;i++){
   const T=i/8
   p.pipe(arc(T),arc(T+.125),.026,(i+j)%3?glass:foam,M.GLASS,.025-.012*T,6,false)
   if(l===2){
    const t=T+R()*.119,[x,y,z]=arc(t)
    p.ball(R.b(-.049,.048),y+R.b(-.098,.074),z,.011,foam,M.CHROME,.014,.012,4)
   }
  }
  if(l===2)for(let k=0;k<5;k++){
   let t=p.sub(R.b(-.076,.075),r*.697+R.b(-.116,.12),R()*pi)
   t.ball(0,.489,0,.072,R.pick([0xd7ede4,0xacc8bc,0x8eafa7]),M.GLASS,.012,.043,6)
  }
 }
 for(let i=0;i<4;i++){
  let p=f.sub(0,0,i*P)
  p.pipe([0,1.023,.007],[0,1.27,.053],.027,foam,M.GLASS,.012,5)
  p.pipe([0,1.267,.053],[0,1.165,.123],.014,glass,M.GLASS,.009,5)
 }
}
function basins(b,k,l){
 const f=site(b,y)
 let p=f.sub(-72.079,1.412,-.019),q=f.sub(-59.062,1.798,-.017)
 ripple(p,l,1.543,0)
 ripple(q,l,1.232,1)
 for(let [x,z,w,d]of [[-72.073,1.469,4.579,4.269],[-59.058,1.872,4.33,3.422]]){
  const t=f.sub(x,z,-.011)
  t.box(0,.095,0,w,.179,d,stone,M.CUT_STONE)
  t.box(0,.209,0,w+.031,.09,d+.044,light,M.TRAVERTINE)
  for(let s of [-1,1]){
   t.box(0,.272,s*(d-.197)*.5,w,.137,.208,0xc3ac8b,M.LIMESTONE)
   t.box(s*(w-.211)*.5,.265,0,.203,.12,d-.394,0xc3ac8b,M.LIMESTONE)
  }
 }
 // A short bank of crosswise slabs divides the rills. The deck is
 // a seat with a wood coping. It is too high to be a crossing.
 const g=f.sub(-64.064,2.217,-.01)
 g.box(0,.223,0,3.447,.422,2.337,0x807766,M.CUT_STONE)
 for(let j=0;j<9;j++)g.box(0,.46,(j-4)*.261,3.462,.082,.233,tint(walnut,1+.044*(j%2)),M.PLANK)
}
function garden(plan){
 const q=site(null,y)
 plan.add(-65.249,1.693,9.963,basins)
 for(let [x,z,w,d]of [[-72.073,1.469,4.579,4.269],[-59.058,1.872,4.33,3.422],[-64.064,2.217,3.447,2.337]]){
  box(plan,q.sub(x,z,-.011),0,0,w,d)
 }
 for(let [x,z,w,d,k,a,back]of [[-68.217,.421,3.104,1.837,0,pi-.009,26],[-68.178,2.617,3.131,1.786,2,-.011,1],[-61.682,2.254,1.047,2.367,4,-.016,0],[-54.462,1.874,3.687,3.034,1,.002,0]]){
  bed(plan,x,z,w,d,k,a,back,y)
 }
 streetItem(plan,-66.18,1.653,0,'bin',0,y)
 let r=q.sub(-64.091,3.236,-.007)
 plan.bench(r,4,.788,.49);plan.seat(r.sub(-.412,0),33)
 for(let [x,z,k,h,r]of [[-68.654,.339,10,7.177,2.657],[-60.968,2.319,15,9.612,3.245],[-54.689,1.672,9,12.497,4.482]])plan.tree(x,z,k,h,r,h>10?.228:.164)
 for(let [x,z,k]of [[-78.261,2.387,2],[-82.686,3.211,1],[-52.041,2.716,2]])cube(plan,x,z,k,1.041,y,.127)
 bed(plan,-77.956,.878,2.081,1.122,4,-P,1,y)
 for(let [x,z]of [[-75.271,1.202],[-56.328,3.876],[-81.493,3.514]])dish(plan,x,z,.019,4.712,y)
 for(let [x,z,a]of [[-78.051,3.949,P],[-67.267,-.958,.028],[-56.543,.573,P]])streetItem(plan,x,z,a,'bin',0,y)
 for(let [x,z,k,a]of [[-76.448,1.386,23,1.482],[-73.671,-1.241,27,.485],[-72.081,-1.443,31,1.49],[-69.778,4.733,24,-2.717],[-65.113,4.927,28,2.917],[-62.142,4.404,39,-1.433],[-60.764,-1.51,32,-.068],[-59.473,-.832,38,2.299],[-57.001,5.327,25,.427],[-54.691,4.882,35,1.561],[-54.16,5.231,31,-1.31]])plan.stand(q.sub(x,z,a),k)
}
function walkway(plan){
 const q=site(null,y)
 for(let [A,B,w,k]of [
  [[-179.967,-2.108],[-107.612,-2.763],3.976,0],
  [[-107.488,1.841],[-81.345,1.646],12.736,1],
  [[-81.244,-2.889],[-52.309,-3.021],3.995,0],
  [[-81.247,6.361],[-52.328,6.15],4.04,1]
 ])lined(plan,A,B,w,.148,k)
 for(let z of [-.32,4.843])slat(plan,[-179.053,z],[-81.348,z-.912],.123,.162,0xb7a286,M.CUT_STONE)
 for(let x of [-103.584,-96.01,-88.742,-81.812,-76.194,-63.726,-51.813])slat(plan,[x,-4.731],[x+.119,8.721],.113,.159,0xb9ab92,M.CUT_STONE)
 directory(plan,-103.219,8.442,-.027,y)
 plan.light(-102.149,1.647,6.712,1.063)
 plan.light(-94.899,1.651,6.712,1.061)
 plan.light(-87.627,1.609,6.709,1.062)
 for(let [x,z,k,a]of [[-177.61,-2.168,21,.381],[-170.436,-2.941,34,1.442],[-162.463,-2.76,36,.344],[-151.521,-1.741,26,-1.512],[-147.29,-2.33,30,2.25],[-141.278,-1.114,21,2.74],[-132.334,-2.998,22,-.414],[-125.991,-1.606,33,-2.727],[-118.749,-1.131,23,.096],[-113.169,-3.36,32,-.491],[-104.177,-1.409,24,.314],[-100.135,.377,35,.85],[-98.218,5.981,34,1.52],[-97.221,5.724,27,-1.44],[-101.901,7.438,31,2.954],[-91.483,1.346,21,-.093],[-91.029,2.322,29,2.744],[-86.812,5.739,32,.522],[-87.123,-1.445,39,-2.065],[-79.381,6.162,35,-.312]])plan.stand(q.sub(x,z,a),k)
 for(let [x,z,X,Z,s]of [[-176.889,-2.319,-108.023,-3.114,.236],[-109.143,-1.689,-175.418,-1.162,.261],[-105.877,-2.732,-52.184,-3.127,.333],[-105.973,6.319,-49.127,5.726,.347],[-51.674,6.921,-105.391,7.284,.228]])plan.stroll(x,z,X,Z,s,13.937)
}
export function pavilion(plan){
 plan.add(-94.784,1.772,16.016,cover)
 plan.add(-94.784,1.772,16.016,timber)
 garden(plan)
 walkway(plan)
}
