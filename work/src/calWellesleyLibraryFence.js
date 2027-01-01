// The library paths stay public. Across the loggia the school gates
// are closed, with a low cedar screen and a separately framed mesh
// strip through which the play area is visible at adult eye height.
import {M,pi,rng,tint} from './palette.js'
import {ash,wall} from './calAshPlan.js'
import {sign} from './atlas.js'
import {span} from './willowApproachCraft.js'
import {court} from './calWellesleyLibraryPaving.js'

const f=ash(null),earth=0x966948,base=.146
const boards=[0x965431,0xaf6a44,0xad6b43,0x875535,0xbc7549,0x9f6440,0x996142]
const railColor=0x71452f,stile=0x7b533b,iron=0x46453b,cream=0xeae7d8
// The NW bend backs up to the storage gate. Leave the footpath open
// around the principal gate as well as the passage by the north door.
const rear=[
 [-517.013,-110.073],[-517.013,-112.288],[-522.307,-112.288],
 [-522.307,-114.105],[-533.913,-114.105],[-535.736,-113.986],
 [-536.889,-112.977],[-537.051,-110.541]]
const street=[
 rear.at(-1),[-537.051,-93.421],[-536.902,-90.905],[-536.499,-89.766],
 [-535.509,-88.921],[-534.143,-88.789],[-521.282,-88.562],
 [-519.29,-88.635],[-518.116,-89.323],[-517.11,-91.243],
 [-516.375,-92.759],[-515.349,-93.817],[-514.945,-94.118]]
const gateRight=[-512.783,-94.072],gateEnd=[-511.55,-94.037]
const tail=[gateEnd,[-510.704,-94.069],[-510.704,-97.074]]
const wreath=[...rear,...street.slice(1),...tail]
export const service=[-519.66,-114.125]
// Tanbark continues to the boards. The front brick path extends
// through the gates to the bottom step at the classroom door.
court.put(f,[...wreath.flat(),-522.976,-97.087,-522.976,-110.073],base,0xa47a4c,M.SOIL,.076)
court.put(f,[-514.879,-97.264,-514.862,-93.203,-510.655,-93.168,-510.651,-97.22],
 .159,0xac7958,M.HERRINGBONE,.049)
court.slab(-522.237,-516.826,-115.304,-112.255,0xbaad9a,M.AGGREGATE,.153)
// Shallow tree beds between the curb, public walk and the board fence.
court.put(f,[-539.538,-112.723,-539.596,-94.168,-539.378,-90.725,
 -539.072,-90.969,-539.211,-98.211,-539.174,-111.046],.121,earth,M.SOIL,.047)
court.put(f,[-536.918,-87.42,-523.295,-87.165,-519.68,-87.649,
 -519.398,-88.749,-532.752,-89.105,-536.281,-89.507],.118,earth,M.SOIL,.048)
court.put(f,[-537.838,-111.872,-537.51,-89.431,-536.173,-88.419,-536.963,-96.673,
 -536.981,-112.403],.115,earth,M.SOIL,.059)
court.put(f,[-536.121,-114.534,-533.914,-113.97,-522.374,-113.79,
 -522.414,-114.808,-534.669,-114.672],.117,earth,M.SOIL,.069)

function screen(f,l,g,pts,solid=false){
 for(let j=1;j<pts.length;j++){
  const a=pts[j-1],b=pts[j]
  if(g){
   wall(g,f,...a,...b,.058)
   continue
  }
  const q=span(f,...a,...b),d=q.len,N=Math.max(1,Math.round(d/2.368))
  const bottom=.129,top=solid?1.907:1.387,cap=1.889,wood=solid?0x694532:0x995c31
  if(l<2)q.box(0,(top+bottom)/2,0,d,top-bottom,.055,wood,M.FENCE,3)
  if(l===2){
   const seed=rng(Math.abs(Math.floor(a[0]*7+a[1]*11))),n=Math.ceil(d/.19)
   for(let i=0;i<n;i++){
    const x=d*((i+.5)/n-.5)
    q.box(x,(top+bottom)/2,0,d/n-.005,top-bottom,.041,seed.pick(boards),M.HEARTWOOD,15)
    if(i%2===0)q.box(x-d/(2*n),.758,.041,.033,1.182,.032,stile,M.PLANK,15)
   }
  }
  // Each span has its own rake where the fence turns around a tree.
  for(let i=0;i<N;i++){
   const u=(i/N-.5)*d
   q.box(u,1.032,0,.124,1.902,.129,stile,M.HEARTWOOD,31)
   if(l)q.box(u,1.983,0,.147,.049,.143,railColor,M.PLANK,31)
  }
  for(let y of [.217,top-.047])q.box(0,y,0,d-.115,.118,.109,railColor,M.PLANK,51)
  if(!solid){
   q.box(0,cap,0,d-.115,.094,.11,stile,M.PLANK,51)
   if(l===2){
    for(let i=1;i<=4;i++)q.box(0,top+i*.092,0,d-.098,.005,.007,iron,M.METAL,51)
    const n=Math.ceil(d/.123)
    for(let i=1;i<n;i++)q.box((i/n-.5)*d,1.611,0,.006,.451,.007,iron,M.METAL,3)
   }
  }
 }
}
// A face on each side of the cedar gate, black strap hinges and latch.
function gate(q,l,w,height,wide=false){
 const b=.181,h=height-b,wood=0x714a34
 q.box(0,b+h/2,0,w,h,.07,wood,M.VERTICAL_SIDING,63)
 for(let s of [-1,1])q.box(s*w*.488,b+h/2,0,.069,h+.116,.11,0x593d2c,M.PLANK,31)
 if(l){
  q.box(0,height-.065,.013,w,.108,.107,railColor,M.PLANK,51)
  for(let s of [-1,1]){
   const a=q.sub(wide?.033:0,.041*s,s>0?0:pi)
   for(let y of [.424,height-.317]){
    const v=-s*w*.398
    a.box(v,y,.028,.306,.056,.036,iron,M.METAL,31)
    if(l===2)for(let x of [-.102,0,.102])
     a.disk(v+x,y,.049,.011,.011,0x9d866a,M.METAL,l===2?7:5)
   }
   const x=s*w*.381
   a.box(x,1.187,.018,.089,.173,.052,iron,M.METAL,31)
   a.pipe([x,1.199,.044],[x,1.199,.12],.021,iron,M.METAL,.018,6)
   a.pipe([x,1.199,.111],[x-s*.124,1.199,.109],.017,iron,M.METAL,.019,6)
  }
 }
}
function signboard(q,l){
 q.box(0,1.298,.086,1.738,.821,.092,0x78523b,M.PLANK)
 const p=q.sub(0,.136)
 p.front(0,1.301,.004,1.672,.765,cream,M.MATTE)
 p.front(0,1.544,.008,1.631,.237,0x23736e,M.MATTE)
 sign(p,0,1.543,.013,1.559,.145,'COLLEGE TERRACE',cream,'Narrow',710,2)
 sign(p,0,1.287,.014,1.557,.131,"CHILDREN'S CENTER",0x275b53,'Serif',740,2)
 if(l){
  sign(p,0,1.112,.015,1.402,.076,'PALO ALTO COMMUNITY CHILD CARE',0x774c34,'Sans',685,2)
  for(let i=0;i<11;i++)p.disk((i-5)*.104,.995,.013,.028,.028,
     [0xaa5845,0xdaa348,0x307b66,0x7194a0][i%4],M.MATTE,7)
 }
}
function entrance(f,l,g){
 screen(f,l,g,[street.at(-1),gateRight])
 screen(f,l,g,tail)
 const a=span(f,...gateRight,...gateEnd)
 if(g){
  wall(g,f,...gateRight,...gateEnd,.061)
  return
 }
 a.box(-a.len*.5-.049,1.032,0,.125,1.902,.144,stile,M.HEARTWOOD,31)
 if(l)a.box(-a.len*.5-.049,1.983,0,.157,.049,.169,railColor,M.PLANK,31)
 gate(a,l,a.len-.081,1.453)
 a.front(0,1.231,.064,.654,.315,cream,M.MATTE)
 if(l){
  sign(a,0,1.276,.071,.593,.079,'Please close gate',0x412b22,'Narrow',590,0)
  sign(a,0,1.18,.071,.391,.046,'Thank you',0x423728,'Sans',650,0)
 }
 signboard(span(f,...street.at(-1),...gateRight),l)
}
function bins(f,l,g){
 const [x,z]=service,w=2.647
 if(g)wall(g,f,x+w,z,x+w,-112.288,.057)
 else{
  f.box(x+w,1.016,z+.914,.093,1.786,1.829,0x81583c,M.VERTICAL_SIDING)
  f.box(x+w,1.907,z+.912,.125,.087,1.829,0x5d4431,M.PLANK)
 }
 if(g){
  wall(g,f,x-w,z,x+w,z,.063)
  return
 }
 const b=f.sub(x,z,pi)
 for(let i of [-1,1])gate(b.sub(i*w*.5,0),l,w-.125,1.816,true)
 for(let i=0;i<2;i++)b.box(w*(i-1),1.012,0,.112,1.897,.117,railColor,M.PLANK,31)
 if(l)for(let i of [-1,0,1]){
  const p=b.sub(i*1.619,-.895),c=[0x425039,0x3f525a,0x516876][i+1]
  p.box(0,.784,0,1.396,1.027,1.308,c,M.METAL,31)
  p.box(.009,1.286,0,1.473,.086,1.34,tint(c,.781),M.VINYL,31)
  if(l===2)for(let s of [-1,1])p.box(.598*s,1.34,0,.086,.083,1.28,iron,M.METAL,31)
 }
}
export function perimeter(f,l,g){
 screen(f,l,g,rear,true)
 screen(f,l,g,street)
 entrance(f,l,g)
 bins(f,l,g)
}
