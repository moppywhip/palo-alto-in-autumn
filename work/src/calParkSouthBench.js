// The street side of the green wall at 2555. Behind the bench, the
// planting rises from the grasses to cover the dark parking screen.
import {M,rng,tint} from './palette.js'
import {bush,tuft} from './garden.js'
import {seatRow} from './benches.js'
import {west} from './calParkFrame.js'

const wood=0x915a38,curb=0xb5aa94
const beds=[[166.452,169.071,2],[171.452,192.476,16]]
const seatHeight=.459,sidewalk=.148

function leaves(q,w,r,l){
 const n=Math.round(w/.684),grass=rng(117+n)
 for(let i=0;i<n;i++){
  const x=w*((i+.5)/n-.5)
  const c=r.pick([0x778135,0xa39336,0x848b33,0x697737])
  const h=r.b(.634,.944)
  bush(q,x,.318,-.599,.461,h,c,r,1,i%6===4?0xe3bd53:0)
  if(l){
   tuft(q,x,.392,-.442,.586,h*.921,tint(c,1.049),grass)
   tuft(q,x+.115,.554,-.57,.737,h,tint(c,.962),grass)
  }
  for(let y=0;y<3;y++){
   const color=r.pick([0x395529,0x65712d,0x436a39,0x495b2c,0x657e39])
   bush(q,x+r.b(-.116,.11),.594+y*.775,-.897,.494,1.053,color,r,1)
  }
 }
}
function green(q,l,g,w,count,r){
 if(g){
  g.rect(q,0,-.544,w,1.547,.035)
  seatRow(g,q,'2555 Park',count,w/(count+.381),seatHeight)
  return
 }
 // Use a continuous planter and divide only the planks into sections.
 // The player's knees point outward over the pavement on Park.
 q.box(0,.143,-.423,w,.414,1.281,curb,M.CONCRETE,31)
 q.box(0,.262,-.566,w-.039,.182,.677,0x605339,M.SOIL,31)
 q.box(0,1.819,-1.223,w-.027,2.883,.258,0x31452c,M.BOARD_SCREEN)
 for(const s of [-1,1])q.box(s*(w-.05)/2,.278,-.545,.164,.487,1.588,0xbeaf97,M.CONCRETE)
 const n=Math.ceil(w/2.451),u=(w-.281)/n
 for(let i=0;i<n;i++){
  const x=(i+.5-n/2)*u
  if(l===2){
   for(let j=-2;j<=2;j++)q.box(x,seatHeight-.05,j*.103,u-.022,.1,.096,tint(wood,.95+(j+2)*.023),M.PLANK)
   for(let z of [.206,-.207])for(let s of [-1,1])q.pole(x+s*(u/2-.08),z,seatHeight-.005,.013,.008,0x4f4636,M.METAL,.008,5)
  }else q.box(x,seatHeight-.05,0,u-.026,.1,.509,wood,M.PLANK)
 }
 q.box(0,.313,-.163,w-.282,.144,.347,0x594334,M.PLANK,15)
 leaves(q,w-.431,r,l)
}

export function livingWall(f,l,g){
 const r=rng(8729)
 for(let [a,b,n]of beds){
  const q=f.sub(254.893,(a+b)/2,west,sidewalk)
  green(q,l,g,b-a,n,r)
 }
 // The service door divides the two planted sections.
 const q=f.sub(256.496,170.257,west)
 if(g){
  g.rect(q,0,.079,2.417,.174,.044)
  return
 }
 q.box(0,1.619,.067,2.454,3.048,.207,0x312924,M.METAL)
 q.front(0,1.419,.212,1.374,2.488,0x754532,M.PLANK)
 if(l){
  for(let i=0;i<16;i++)q.front(0,.239+i*.157,.23,1.359,.031,0x54372b,M.PLANK)
  q.box(.479,1.183,.26,.044,.369,.071,0xa09684,M.METAL)
 }
}
