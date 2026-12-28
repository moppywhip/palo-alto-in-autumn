// Three roof types behind Rudy's. A low sloping service roof, the
// two leaves of the retracting cover and tension shades over the palms.
import {M,pi,cos,sin} from './palette.js'
import {ivy} from './eastBank.js'
import {westGate,courtGate} from './patioPlan.js'
const wood=M.PLANK,plaster=M.STUCCO,steel=M.METAL
const stone=0xc5ae8c,beige=0xe8d5af,tan=0xb9855d,bronze=0x544033,black=0x292827
const fabric=0xf2d9a5,cream=0xffdf96,oak=0x915436,zinc=0x958e85
function slope(f,u,U,d,D,h,H,color,inside){
 const point=(x,z,y=0)=>f.p(u+(U-u)*x,h+(H-h)*z+y,-d-(D-d)*z)
 const p=(x,z)=>point(x,z),q=(x,z)=>point(x,z,-.176)
 f.b.quad(p(0,0),p(1,0),p(1,1),p(0,1),color,M.ROOF)
 f.b.quad(q(0,1),q(1,1),q(1,0),q(0,0),inside,plaster)
 for(let [x,z,a,b]of [[0,0,1,0],[1,0,1,1],[1,1,0,1],[0,1,0,0]])f.b.quad(p(x,z),q(x,z),q(a,b),p(a,b),zinc,steel)
}
function stage(f,u,d,U,D,h,c,m=plaster){
 f.box((u+U)/2,h/2-.023,-(d+D)/2,U-u,h+.046,D-d,c,m)
}
function yardRoof(f,l){
 // The covered connection west to the lower kitchen and south to
 // the larger dining court follows the narrowing of 420's rear wing.
 stage(f,-6.467,22.312,-5.362,23.221,3.426,stone)
 stage(f,-6.522,23.211,-6.328,courtGate[0],3.515,beige)
 stage(f,-6.542,courtGate[1],-6.333,31.267,3.494,beige)
 stage(f,-6.513,31.114,-.412,37.991,3.103,stone)
 stage(f,-.486,26.944,-.268,westGate[0],3.033,beige)
 stage(f,-.512,westGate[1],-.293,31.118,3.01,beige)
 stage(f,-1.339,22.37,5.562,27.047,2.989,tan)
 // Fill the ends of the low, single-slope service roof.
 for(let x of [-6.422,5.53]){
  const p=(d,h)=>f.p(x,h,-d)
  f.b.tri(p(22.375,3.733),p(26.949,3.008),p(22.375,2.983),stone,plaster)
 }
 f.box(-3.933,3.103,-26.99,4.947,.417,.103,stone,plaster)
 f.box(5.528,3.023,-24.719,.136,.436,4.63,tan,plaster)
 f.box(-.352,2.759,-29.364,.257,.578,1.996,stone,plaster)
 f.box(-6.431,3.026,-25.043,.24,1.041,2.841,stone,plaster)
 f.box(-3.545,3.127,-34.464,6.374,.128,7.152,0xb6aa94,M.ROOF)
 slope(f,-6.487,5.598,22.421,27.027,3.765,3.044,0x9e9688,0xb38961)
 slope(f,-6.488,-.361,27.027,31.216,3.041,4.258,0xd3c3a9,0xa2795b)
 // Covered arcade has a gable return to the west.
 for(let x of [-6.395,-.419]){
  const p=(d,h)=>f.p(x,h,-d)
  f.b.tri(p(26.947,2.943),p(31.153,4.127),p(31.153,2.938),stone,plaster)
 }
 f.box(-3.511,3.539,-31.19,6.033,1.206,.143,stone,plaster)
 if(!l)return
 for(let d of [courtGate[0],courtGate[1]])f.box(-6.413,1.331,-d,.246,2.692,.135,oak,wood)
 for(let d of [westGate[0],westGate[1]])f.box(-.415,1.233,-d,.273,2.47,.144,bronze,wood)
 f.box(-6.467,2.509,-25.055,.276,.183,2.816,oak,wood)
 f.box(-.413,2.468,-29.402,.278,.137,1.993,bronze,wood)
 for(let s of [-1,1]){
  const x=-4.51+.874*s
  f.pole(x,-34.61,3.11,.731,.206,0x837b6b,steel,.202,9)
  f.pole(x,-34.61,3.823,.237,.329,0xe5e1d7,steel,.481,11)
  f.pole(x,-34.61,4.061,.051,.496,0xd1cbbb,steel,.496,11)
 }
 for(let d of [23.367,24.663,25.99,27.282,28.681,30.112]){
  const y=d<27?3.529-.1565*(d-22.421):2.816+.291*(d-27.027)
  f.box(-3.419,y,-d,d<27?4.891:5.811,.138,.178,0x875433,wood)
 }
}
function courtRoof(f,l){
 // A recessed bar counter. The shelves and beer taps sit in the niche.
 stage(f,-19.437,31.045,-13.485,34.127,3.048,stone)
 stage(f,-7.522,31.046,-6.469,34.127,3.048,stone)
 stage(f,-13.486,31.696,-7.522,34.127,3.048,stone)
 f.box(-10.518,2.689,-31.38,6.018,.778,.823,stone,plaster)
 stage(f,-19.509,23.141,-19.272,31.19,3.624,stone)
 stage(f,-19.536,23.021,-6.409,23.215,2.946,beige)
 stage(f,-7.482,29.693,-6.521,31.073,2.496,0xbca57f)
 stage(f,-19.337,29.129,-19.015,30.96,2.321,0x956341)
 f.box(-12.916,3.103,-32.503,12.979,.136,3.342,0xb2aa9c,M.ROOF)
 f.box(-12.837,3.223,-31.02,12.833,.512,.159,0x8a7457,wood)
 f.box(-13.04,3.408,-23.144,12.919,.173,.173,0x59422c,wood)
 f.box(-13.051,3.066,-23.117,12.938,.448,.146,stone,plaster)
 const greens=f.sub(-6.447,-23.182,pi)
 ivy(greens,l,12.913,4.632,x=>.117+.103*cos(x*1.577),412011)
 const upper=greens.sub(0,.046)
 ivy(upper,l,12.719,6.377,x=>4.383+.154*sin(1.717*x),412539)
 // Leafy screens on top of the party wall read from Emerson too.
 ivy(f.sub(-19.377,-23.078),l,12.877,6.301,x=>2.813+.326*sin(x*1.463),412304)
 slope(f,-19.534,-11.898,23.164,31.211,2.796,3.769,0x88796a,0xceb08a)
 for(let x of [-19.358,-17.526,-15.726,-13.839,-11.977]){
  f.beam([x,2.592,-23.263],[x,3.568,-31.061],.103,.124,oak,wood)
 }
 f.box(-15.65,2.511,-23.327,7.564,.142,.142,oak,wood)
 f.box(-15.708,3.592,-31.117,7.683,.078,.248,oak,wood)
 for(let x of [-17.719,-18.702]){
  f.pole(x,-32.251,3.108,.591,.182,zinc,steel,.224,9)
  f.pole(x,-32.251,3.624,.058,.319,zinc,steel,.368,11)
 }
 // Pleated awning over the open part of the garden. A slice of sky
 // remains visible between the two sections even at full detail.
 for(let x of [-11.922,-9.167,-6.484]){
  f.beam([x,3.296,-23.263],[x,3.541,-31.044],.094,.092,bronze,steel)
  f.box(x,1.615,-23.33,.112,3.22,.117,bronze,steel)
 }
 const base=[-11.931,-9.167,-6.478],folds=l===2?16:8
 for(let j=0;j<2;j++){
  const x=base[j],X=base[j+1]
  const length=j?6.662:7.486
  const p=(i,s,c=0)=>{
   const k=i/folds,d=31.011-k*length
   return f.p(x+(X-x)*s,3.541-.031*(31.01-d)-(i%2?.163:.006)+c,-d)
  }
  for(let i=0;i<folds;i++){
   f.b.quad(p(i+1,0),p(i+1,1),p(i,1),p(i,0),0xeadebe,M.FABRIC)
   f.b.quad(p(i,0,-.017),p(i,1,-.017),p(i+1,1,-.017),p(i+1,0,-.017),0xffe6b6,M.FABRIC)
   if(i%2===0&&l)f.box((x+X)*.5,3.499-.031*(i*length/folds),-31.011+i*length/folds,X-x,.044,.031,bronze,steel)
  }
 }
}
function sail(f,x,X,d,D,n){
 // Hyperbolic fabric and scalloped edges. There are separate upper
 // and lower surfaces, open along the gaps between spans.
 const p=(i,j,k)=>{
  const u=i/n,v=j/n,s=u*(1-u),t=v*(1-v)
  const y=3.254+(u-.5)*(v-.5)*1.244-.328*(s+t)+k
  return f.p(x+u*(X-x)+1.58*(.5-u)*t,y,-d-v*(D-d)-1.05*(.5-v)*s)
 }
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
  f.b.quad(p(i,j,0),p(i+1,j,0),p(i+1,j+1,0),p(i,j+1,0),0xd9bf93,M.FABRIC)
  f.b.quad(p(i,j+1,-.015),p(i+1,j+1,-.015),p(i+1,j,-.015),p(i,j,-.015),fabric,M.FABRIC)
 }
}
function yard(f,l){
 stage(f,-.298,27.017,5.56,27.183,3.081,beige)
 stage(f,5.426,27.141,5.611,37.993,2.829,0x978569)
 stage(f,-.375,37.868,5.496,38.004,4.272,0x887261)
 stage(f,-.384,37.792,5.488,37.871,2.32,beige)
 f.box(5.543,2.884,-32.496,.213,.147,10.91,0xa8977a,steel)
 for(let x of [-.259,5.446]){
  for(let d of [27.281,32.463,37.716]){
   f.pole(x,-d,0,3.633,.043,bronze,steel,.047,8)
   f.pole(x,-d,3.621,.053,.068,bronze,steel,.052,6)
  }
 }
 sail(f,-.239,5.419,27.269,32.409,l===2?13:5)
 sail(f,-.229,5.427,32.527,37.698,l===2?13:5)
 if(!l)return
 const cable=(u,d,x,D,j)=>{
  const h=i=>3.124-.401*sin(i*pi/j)
  for(let i=0;i<j;i++){
   const p=k=>[u+(x-u)*k/j,h(k),-d-(D-d)*k/j]
   f.pipe(p(i),p(i+1),.009,black,steel,.009,5,false)
   if(!i)continue
   const [a,y,z]=p(i)
   f.pole(a,z,y-.065,.067,.022,zinc,steel,.026,6)
   f.ball(a,y-.084,z,.031,cream,M.GLOW,.047,.034,5)
  }
 }
 for(let i of [0,1]){
  const d=27.333+i*5.107
  cable(-.223,d,5.342,d+5.128,13)
  cable(5.379,d,-.232,d+5.112,14)
 }
}
export function cover(f,l){
 yardRoof(f,l)
 yard(f,l)
 courtRoof(f,l)
}
