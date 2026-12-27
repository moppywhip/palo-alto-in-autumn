import {pi,TAU,cos,sin,M,tint,rng} from './palette.js'
import {vault,castStone} from './mission.js'
import {plaster,cap,cream} from './clay.js'
import {shaft} from './schoolFrame.js'
const clay=0xaa6240,trim=0xe2c399,returnColor=0xaf8759

function vents(f,level){
 for(let i of [-1,1]){
  const q=f.sub(i*.544,.017)
  q.arch(0,10.751,.001,.626,2.097,0x583625,M.STUCCO,13)
  q.ring(0,12.535,.014,.313,.313,.056,0xe9cba5)
  q.box(0,10.703,.022,.779,.085,.096,0xedc598,M.STUCCO)
  if(!level)continue
  for(let x of [-.313,.313])q.box(x,11.642,.002,.044,1.792,.097,0xe6c4a1,M.STUCCO)
  // Perforated brickwork behind the twin arched openings.
  for(let j=0;j<10;j++){
   let y=10.847+j*.203
   let odd=j%2===0,count=odd?3:2
   for(let k=0;k<count;k++){
    let x=.191*(k-(count-1)*.5)
    q.beam([x-.089,y,.047],[x,y+.101,.047],.041,.054,0xb58358,M.STUCCO)
    q.beam([x+.089,y,.047],[x,y+.101,.047],.04,.054,0xd4a676,M.STUCCO)
   }
  }
 }
 f.front(0,5.534,.01,.527,1.017,0x66452f)
 f.front(0,5.52,.022,.456,.91,0x403635,M.METAL)
 if(level){
  for(let y of [5.235,5.404,5.57,5.746])f.front(0,y,.033,.456,.021,0x987553)
  f.front(0,5.524,.037,.039,.933,returnColor)
  f.box(0,4.973,.019,.603,.063,.117,trim)
 }
}
function belfry(b,f,l){
 const w=shaft[2],d=.486,r=w*.5
 // The high louvres and the open loggia occupy different stages of
 // the shaft. Arcades have fully open backs to give the correct skyline.
 f.box(0,7.546,0,w,15.092,w,plaster,M.STUCCO,31,[.772,.772,1,1])
 f.box(0,21.121,0,w,1.01,w,plaster,M.STUCCO)
 for(let j=0;j<4;j++){
  const q=f.sub(0,0,j*pi/2).sub(0,r)
  vents(q,l)
  const rise=19.507,step=1.04
  for(let side of [-1,1]){
   const a=side*step*.5
   q.box(side*2.04,17.837,-d*.5,.96,5.59,d,plaster,M.STUCCO)
   castStone(q,a,-.138,15.316,19.354,.156,0xf0d9b5,l)
   q.box(a,19.434,-.191,.501,.164,.569,cream,M.STUCCO)
   q.box(a,19.49,-.169,.566,.067,.604,trim,M.STUCCO)
   q.box(side*1.561,19.43,-.214,.357,.189,.555,cream,M.STUCCO)
   q.box(side*1.606,17.375,-.265,.113,4.059,.514,0xf3dfbe,M.STUCCO)
   for(let h of [15.11,15.175,15.259]){
    let dx=side*1.487
    q.box(dx,h,.089,.242,.07,.331,trim,M.STUCCO)
   }
  }
  for(let i=-1;i<=1;i++){
   vault(q,i*step,rise,0,step,1.136,d,plaster,l?16:7)
   q.ring(i*step,rise,.021,.517,.517,.092,cream,M.STUCCO)
  }
  for(let [y,s,h,p,c] of [[14.942,3.494,.084,.225,returnColor],[15.019,3.621,.094,.276,trim],[15.116,3.556,.114,.234,0xb58a5c],[15.207,3.698,.095,.361,trim],[15.279,3.628,.047,.27,cream]])q.box(0,y,.058,s,h,p,c,M.STUCCO)
  // Six small blind arches over the three open bays, with projected
  // corbels below. The broad eaves hide most of the shallow hip.
  if(l)for(let i=0;i<6;i++){
   const x=(i-2.5)*.525
   q.arch(x,20.142,.021,.435,.448,0xbb9875,M.STUCCO)
   q.arch(x,20.131,.026,.426,.358,0xeacfa8,M.STUCCO)
   q.ring(x,20.328,.073,.212,.212,.053,cream,M.STUCCO)
   for(let s of [-1,1])q.box(x+s*.249,20.23,.068,.078,.208,.092,cream,M.STUCCO)
  }
  if(l)for(let i=-10;i<=10;i++){
   q.box(i*.239,21.325,.113,.127,.215,.253,0x9b693d,M.PLANK)
   q.box(i*.239,21.413,.167,.151,.113,.327,0xe0b27a,M.STUCCO)
  }
 }
 f.box(0,21.215,0,w+.125,.128,w+.125,trim,M.STUCCO)
 f.box(0,21.513,0,w+.481,.123,w+.481,0xba8557,M.STONE)
 f.box(0,21.612,0,w+.572,.104,w+.572,0x71503a,M.PLANK)
 const peak=f.p(0,23.167,0),edge=2.942
 for(let i=0;i<4;i++){
  let q=f.sub(0,0,i*pi/2)
  b.tri(q.p(-edge,21.683,edge),q.p(edge,21.683,edge),peak,cap,127,null,[0,0,25,0,12.5,9])
  if(l){
   q.pipe([0,23.15,0],[edge,21.681,edge],.111,clay,M.TILE,.125,8)
   q.box(0,21.67,edge-.072,2*edge,.131,.161,clay,M.TILE)
   for(let j=-12;j<=12;j++)q.pipe([j*.231,21.68,edge+.036],[j*.21,21.811,edge-.223],.07,0xbc6241,M.TILE,.068,6)
  }
 }
}
export function bellTower(f,l){
 const [x,z]=shaft
 belfry(f.b,f.sub(x,z),l)
}

