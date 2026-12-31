// The two planting islands on the south side of the block separate
// the restaurant seating from the bike lane. A narrow pedestrian cut
// aligns with the Fine Arts window, between two trees.
import {M,pi,rng} from './palette.js'
import {bush,tuft} from './garden.js'
import {span,perimeter} from './willowApproachCraft.js'
import {ash,outline} from './calAshPlan.js'
const beds=[
 [-56.291,5.731,-56.061,4.332,-55.151,4.166,-54.967,8.251,-56.155,8.276,-56.329,7.335],
 [-52.743,4.131,-44.063,4.112,-42.181,4.586,-41.508,5.94,-40.261,8.971,-40.571,9.327,-41.069,9.327,
  -43.117,8.212,-52.647,8.119]
]
export function paveBulb(p){
 const f=ash(null)
 for(let v of beds)p.put(f,v,.175,0x66543e,M.SOIL)
 p.slab(-54.91,-52.806,5.239,8.446,0xa89884,M.CONCRETE,.144)
}
function waste(f,l){
 const green=0x45534d
 f.pole(0,0,.139,.913,.271,0x313e39,M.METAL,.277,l?12:8,'end')
 f.pole(0,0,1.043,.113,.294,green,M.METAL,.267,l?12:8,'end')
 if(!l)return
 f.pole(0,0,1.149,.012,.185,0x1b2522,M.MATTE,.188,10,'end')
 for(let i=0;i<15;i++)f.sub(0,0,2*pi*i/15).box(0,.599,.273,.079,.91,.046,green,M.METAL,31)
}
export function bulb(f,l,g){
 if(g){
  for(let v of beds)outline(g,f,v)
  g.post(f,-55.398,8.799,.313)
  return
 }
 waste(f.sub(-55.398,8.799),l)
 if(!l)return
 for(let b of beds)perimeter(f,b,q=>q.box(0,.199,0,q.len+.049,.141,.132,0xc8b7a4,M.CONCRETE,31))
 const R=rng(42921)
 const colors=[0x64693c,0x6a7b33,0x6f7f41,0x758651,0x516036,0x8c8a4e,0x546d3f]
 const shrub=(x,z,r,h)=>bush(f,x,.153,z,r,h,R.pick(colors),R,1)
 for(let i=0;i<4;i++)shrub(-55.734,4.903+i*.88,.511,.749)
 for(let j=0;j<4;j++)for(let i=0;i<9+j;i++){
  const x=-52.158+i*.939+R.b(-.153,.169),z=4.743+j*.955+R.b(-.182,.198)
  if(l===2&&(i+j)%3===0)tuft(f,x,.179,z,.911,R.b(.614,.988),R.pick(colors),R)
  shrub(x,z,R.b(.482,.702),R.b(.393,.827))
 }
 for(let i=0;i<3;i++)shrub(-42.681+.819*i,8.31+.176*i,.478,.774)
}
