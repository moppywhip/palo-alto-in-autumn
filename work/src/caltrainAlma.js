// The diagonal drive just south of Oregon, seen across the railway
// and down Alma. Distances are in the city grid, heights from grade.
import {Frame,segment} from './mesh.js'
import {M,pi,ceil,rng,tint} from './palette.js'
import {turn} from './calAvenuePaint.js'
import {bush} from './garden.js'
import {smallTree} from './understory.js'

const steel=0x747970,green=0x798874,concrete=0xc0b8a6,cream=0xe7dfcf
const cedar=0x8b6b4b,leaf=0x658443,straw=0x9d8f41
function fence(b,points,l,wood=false){
 for(let j=1;j<points.length;j++){
  const q=segment(b,...points[j-1],...points[j]),w=q.len,n=ceil(w/2.657)
  const h=wood?1.661:2.153,c=wood?cedar:steel,m=wood?M.PLANK:M.METAL
  if(wood)q.front(0,h/2+.124,0,w,h,c,M.BOARD_SCREEN,[0,0,w/2.421,h/2.45])
  else q.front(0,h/2+.124,0,w,h,c,M.FENCE,[64,0,64+w/2.22,h/2.28])
  q.box(0,h+.119,0,w+.077,.061,wood?.146:.052,c,m,31)
  if(l)q.box(0,.238,0,w+.059,.055,.061,c,m,31)
  for(let i=0;i<n;i++)q.box((i/n-.5)*w,h/2+.128,0,.081,h+.16,.092,c,m,31)
 }
}
function boxRow(f,w,d,h){
 f.box(0,.208,0,w+.236,.207,d+.231,concrete,M.CONCRETE,31)
 f.box(0,.294+h/2,0,w,h,d,green,M.METAL,31)
 f.box(0,.293+h,0,w+.091,.112,d+.145,0xa29f8f,M.METAL,31)
 const q=f.sub(-w/2,0,pi/2)
 for(let i=0;i<3;i++){
  const x=(i-1)*d*.328
  q.front(x,.245+h/2,.012,d*.303,h*.877,0x66776e,M.METAL)
  q.front(x,.327+h*.727,.024,d*.243,.177,0x414e49,M.METAL)
 }
}
// A solid light roof at the north corner of the small fenced lot,
// with shorter outdoor housings and low pipes under the chain link.
// The equipment is intentionally simplified for the distant view.
function corner(b,_,l){
 const f=new Frame(b)
 const lot=[[-146.176,2756.59],[-129.28,2759.095],[-128.28,2761.498],
  [-128.623,2764.301],[-147.395,2779.18],[-147.978,2778.82],[-146.176,2756.59]]
 b.poly([lot.slice(0,-1).flat()],.115,0xa59f8c,M.GRAVEL)
 fence(b,lot,l)
 const walk=segment(b,-147.294,2756.89,-149.042,2778.784)
 walk.flat(0,.135,0,walk.len,1.376,concrete,M.CONCRETE)
 const cabin=new Frame(b,-136.061,2761.524,.032)
 cabin.box(0,1.555,0,4.115,2.906,4.488,0xc8baa2,M.STUCCO,31)
 cabin.box(0,3.021,0,4.442,.254,4.73,0x9d9e91,M.METAL,31)
 cabin.sub(-2.059,0,pi/2).front(0,1.38,.012,1.921,2.267,steel,M.METAL)
 cabin.box(.716,3.284,.654,.786,.303,.972,cream,M.METAL,31)
 boxRow(f.sub(-142.23,2758.76,.137),3.951,2.637,2.37)
 boxRow(f.sub(-144.81,2763.16,.072),1.682,2.929,1.39)
 boxRow(f.sub(-145.397,2768.899,.102),1.69,2.611,1.681)
 for(const z of [2760.852,2765.52]){
  f.box(-141.338,.203,z,5.44,.147,2.727,concrete,M.CONCRETE,31)
  f.pole(-140.582,z,.251,1.58,.619,0x888881,M.METAL,.619,9)
  if(l)for(const x of [-143.419,-142.234]){
   f.pipe([x,.277,z-.627],[x,1.772,z-.627],.116,steel,M.METAL,.116,6)
   f.pipe([x,1.772,z-.627],[-140.51,1.772,z-.627],.116,steel,M.METAL,.116,6)
  }
 }
 const r=rng(2485)
 for(const [x,z] of [[-146.64,2758.96],[-147.45,2769.46],[-147.69,2773.83],[-146.67,2779.16],
  [-140.43,2758.435],[-138.61,2758.87],[-134.63,2759.247],[-132.18,2759.481]])
  bush(f,x,.108,z,.706,1.158,tint(leaf,r.b(.71,1.234)),r,l)
}
function verge(b,_,l){
 const q=new Frame(b),r=rng(43319)
 fence(b,[[-130.376,2776.185],[-137.464,2781.755],[-143.971,2793.47],
  [-146.55,2803.88],[-147.125,2813.501],[-132.685,2817.735]],l,true)
 for(const [x,z,h,w,c]of [[-132.45,2794.17,13.84,4.639,leaf],
  [-137.43,2785.561,8.83,3.244,0x626f39],[-142.713,2799.52,7.61,3.139,leaf],
  [-145.379,2811.77,8.63,3.139,0x7f913e],[-113.15,2820.751,5.956,2.63,straw]]){
  if(b.growth)smallTree(q,x,z,h,w,c,620+z,0,false)
 }
 for(const [x,z,X,Z,n]of [[-135.19,2779.183,-143.12,2793.644,9],
  [-143.332,2794.51,-146.026,2813.991,11],[-144.897,2813.888,-132.931,2817.434,7],
  [-128.927,2818.556,-121.226,2820.713,5],[-117.08,2821.664,-112.5,2823.127,3]]){
  for(let i=0;i<n;i++){
   const t=(i+.42)/n
   bush(q,x+t*(X-x),.105,z+t*(Z-z),r.b(.916,1.469),r.b(1.371,2.263),tint(leaf,r.b(.69,1.123)),r,l)
  }
 }
}
// The shallow connected porches face the rear walk of the next row.
// Frames coincide with the axes of houses 43319 and 43320.
function courtyard(b,_,l){
 for(const [x,z,a,w,d,front] of [[-118.98,2808.05,.294796,30.81,8.701,true],
   [-114.46,2794.87,.297796,27.17,8.391,false]]){
  const f=new Frame(b,x,z,a).sub(0,d/2)
  f.flat(0,.134,3.218,w-.484,1.435,concrete,M.CONCRETE)
  const n=ceil((w+.31)/3.49)
  for(let i=2;i<n;i+=2){
   const u=(i/n-.5)*(w-.584)
   f.box(u,.282,.804,2.823,.339,1.854,cream,M.CONCRETE,31)
   f.front(u,1.459,.038,1.239,2.301,0x594b39,M.PLANK)
   f.front(u,1.481,.073,1.042,2.132,front?0x4a6258:0x615046,M.PLANK)
   f.box(u,2.775,.881,3.218,.239,1.922,0x826e58,M.PLANK,31)
   for(const j of [-1,1])f.box(u+1.292*j,1.561,1.503,.156,2.343,.153,cream,M.PLANK,31)
   f.flat(u,.141,2.087,1.32,.887,concrete,M.CONCRETE)
   if(l)f.front(u,1.951,.08,.616,.627,0x536465,M.GLASS)
   if(front){
    f.flat(u,.14,6.197,1.131,4.605,concrete,M.CONCRETE)
    for(const s of [-1,1]){
     const g=f.sub(u+1.913*s,4.06,pi/2)
     g.box(2.384,.725,0,4.476,1.21,.091,cedar,M.PLANK,31)
     g.box(2.384,1.353,0,4.539,.083,.137,cream,M.PLANK,31)
    }
   }
  }
 }
}
function rightTurns(b,_,l){
 const f=new Frame(b)
 // Alma widens for two successive right turns off the outside lane.
 for(const [x,z,a] of [[-150.91,2789.251,.153],[-154.219,2805.53,.082]]){
  const q=f.sub(x,z,a)
  if(l)q.flat(0,.024,0,1.753,2.931,cream,M.SIGN,turn('right'))
  q.flat(1.153,.016,2.26,.116,6.67,cream,M.WHITELINE)
 }
 // The narrow arrival walk turns towards the nearest traffic island.
 const q=segment(b,-149.319,2782.718,-144.038,2786.431)
 q.flat(0,.017,0,q.len,.242,cream,M.WHITELINE)
}
// The measured pair of tall supports just inside the Colorado kerb.
function coloradoLines(b,_,l){
 const f=segment(b,-149.546,2815.212,-128.154,2821.627),w=f.len
 for(const s of [-1,1]){
  const x=w*s/2,H=13.78-s*.823
  f.pole(x,0,.069,H,.172,0x715c47,M.BARK,.097,8)
  for(const y of [H-1.886,H-.224]){
   f.box(x,y,0,.091,.139,2.438,cedar,M.PLANK,31)
   for(const side of [-1,1])f.pole(x,1.013*side,y,.167,.058,steel,M.METAL,.082,6)
  }
 }
 const n=l?10:5
 for(const [y,z] of [[11.997,1.013],[13.67,-1.013],[13.67,1.013]]){
  const pt=t=>[w*(t-.5),y+.823*(1-2*t)-2.013*t*(1-t),z]
  for(let i=0;i<n;i++)f.pipe(pt(i/n),pt((i+1)/n),.021,0x42423b,M.METAL,.021,4,false)
 }
}
export function almaApproach(insert){
 insert(-150.225,2797.755,rightTurns,null,19)
 insert(-138.85,2818.42,coloradoLines,null,14)
 insert(-139.216,2767.638,corner,null,18)
 insert(-128.54,2799.331,verge,null,33)
 insert(-118.77,2807.528,courtyard,null,29)
}
