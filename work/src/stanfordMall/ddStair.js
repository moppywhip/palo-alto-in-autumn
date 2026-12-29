import {M,pi,sin,cos,hypot,rng,ceil} from '../palette.js'
import {sign} from '../atlas.js'
import {glazing} from '../display.js'
import {point,site,along,arc} from './axis.js'
import {dd,upper,L0,L1,stairX as cx,start,end,stairW as W,cleave,endKitchen,loft,NW,NE,SW,SE,southX} from './ddPlan.js'
import {wall,rail,slab,span,brass,milk,glow,chrome} from './shopfront.js'
import {runway,globe} from './retail.js'
import {leafPot} from './salon.js'

// Because actors are grounded in x,z, the upper walk only extends over
// the restaurant and a service core, never above the public shop floor.
const H=L1-L0,edge=cx-W*.5,inner=cx+W*.5
const steps=13,flights=3,landing=1.237,run=(start-end-landing*2)/flights
const rise=H/flights,lip=run/steps
const walnut=0xb98554,iron=0x393632,ivory=0xe8e2d5,bronze=0x876342,paper=0xf5efe4
const cutLeft=-20.511,cutSouth=start+1.743
function core(b,p,l){
 const q=dd(b)
 // A glazed handrail on the void side with an open view down through
 // the pendant cluster. The service side closes against the wine room.
 const foot=86.781
 wall(q,edge,southX(foot),0,H-.161,paper,M.STUCCO,.176,foot+.116)
 for(let [x,z,Z]of [[edge,foot,end],[inner,end,start],[cleave,endKitchen,115.49]]){
  q.box(x,(H-.217)*.5,(z+Z)*.5,.151,H-.217,Z-z,paper,M.STUCCO,15)
 }
 wall(q,inner,cleave,0,H-.197,paper,M.STUCCO,.201,start)
 wall(q,cleave,southX(endKitchen),0,H-.363,0xdfd2bb,M.STUCCO,.201,endKitchen)
 let cloak=q.sub((inner+cleave)*.5,start)
 cloak.box(0,1.247,.092,1.139,2.494,.064,0xcbbca3,M.MAPLE)
 cloak.box(-.403,.965,.156,.136,.049,.092,bronze,M.CHROME)
 rail(cloak,-.618,.623,2.654,.331,.052,bronze,.139)
 sign(cloak,0,1.813,.135,.864,.097,'ASSOCIATES',bronze,'Serif',619,5)
 if(l){
  let gate=q.sub(cx,start)
  gate.box(-W*.5-.154,.806,-.189,.253,1.595,.263,bronze,M.METAL)
  gate.box(-W*.5-.154,1.352,-.073,.784,.673,.081,0xf4e9d4,M.MATTE)
  sign(gate,-W*.5-.154,1.458,-.027,.626,.148,'HOME',0x6b4836,'Serif',575,9)
  sign(gate,-W*.5-.154,1.324,-.027,.648,.08,'U P S T A I R S',0x66523e,'Sans',513)
  gate.box(-W*.5-.153,1.16,-.011,.621,.017,.024,bronze,M.METAL)
 }
}
function ceiling(b,k,l){
 const f=dd(b)
 // Full plan less two apertures. One extends from the treads to the
 // pendants, the second is the narrow open strip outside that volume.
 const left=[[...NW],[...NE],[southX(86.781),86.781],[edge,86.781],[edge,end],[cutLeft,end],[cutLeft,cutSouth],[cleave,cutSouth],[cleave,115.498],SW]
 const west2=[[inner,end],[cleave,end],[cleave,cutSouth],[inner,cutSouth]]
 slab(f,left,H-.43,.404,0xd3b18b,M.MATTE,ivory,paper)
 slab(f,west2,H-.43,.388,0xcfb495,M.MATTE,ivory,paper)
 slab(f,loft,H-.44,.423,0xd6c2ad,M.MATTE,ivory,paper)
 if(!l)return
 for(let x of [-44.473,-39.461,-33.311,-26.873,-21.844]){
  f.box(x,H-.576,97.571,.337,.291,34.537,0xdbd2c2,M.STUCCO)
 }
 for(let z of [85.026,91.153,97.118,103.114,109.068]){
  let e=z<90?-5.109:z>108?-13.439:cutLeft
  rail(f,-47.165,e,H-.619,.251,.295,ivory,z,M.STUCCO)
 }
}
function post(q,x,y,z,l){
 q.box(x,y+.494,z,.038,.988,.044,iron,M.METAL,15)
 if(l===2){
  q.box(x,y+.041,z,.051,.097,.094,bronze,M.METAL,15)
  q.box(x,y+.941,z,.049,.044,.119,bronze,M.METAL,15)
 }
}
function railCourse(f,z,Z,y,Y,l){
 const a=Z-z,D=hypot(a,Y-y),n=ceil(D/.659)
 for(let s of [-1,1]){
  const x=(W*.5-.043)*s
  f.pipe([x,y+1.004,z],[x,Y+1.004,Z],.037,0x997048,M.MAPLE,.037,6)
  f.beam([x,y+.084,z],[x,Y+.084,Z],.078,.062,iron,M.METAL)
  for(let i=0;i<n;i++){
   let u=z+a*i/n,v=y+(Y-y)*i/n
   post(f,x,v,u,l)
   if(l===2&&s===-1)for(let j=1;j<4;j++){
    const t=(i+j/4)/n
    f.box(x,y+(Y-y)*t+.535,z+a*t,.019,.861,.015,bronze,M.METAL,15)
   }
  }
 }
}
function flight(b,{j,z,Z,bottom},l){
 const f=site(b,bottom).sub(cx,0)
 for(let i=0;i<steps;i++){
  const u=z-(i+.5)*lip,h=(i+.477)*rise/steps
  f.box(0,h-.041,u,W,.079,lip-.004,walnut,M.STRIP_OAK,31)
  f.box(0,h-.104,u+lip*.47,W-.014,.187,.036,0x895531,M.MAPLE,3)
  if(l){
   f.box(0,h-.019,u+lip*.436,W-.092,.032,.033,bronze,M.CHROME,17)
   f.box(0,h-.051,u+lip*.503,W-.091,.025,.024,0xffdeb1,M.GLOW,1)
  }
 }
 railCourse(f,z,Z,0,rise,l)
 f.b.quad(f.p(-W*.5,-.118,z),f.p(-W*.5,rise-.118,Z),f.p(-W*.5,-bottom,Z),f.p(-W*.5,-bottom,z),0xcebfaa,M.STUCCO)
 if(j<2){
  railCourse(f,Z,Z-landing,rise,rise,l)
  f.box(-W*.5+.012,rise*.5-bottom*.5,(Z+Z-landing)*.5,.026,rise+bottom,landing,0xd9cfbe,M.STUCCO,12)
 }else{
  for(let s of [-1,1])post(f,(W*.5-.043)*s,rise,Z,l)
 }
}
function guard(q,A,B,l){
 const f=along(q,A,B)
 const n=ceil(f.len/.511),d=f.len/n
 for(let i=0;i<=n;i++)post(f,i*d-f.len*.5,0,0,l)
 f.box(0,.995,0,f.len,.062,.094,0x8f593f,M.MAPLE)
 f.box(0,.133,0,f.len,.094,.054,iron,M.METAL)
 if(l===2)for(let i=0;i<n;i++)for(let j=1;j<=2;j++)f.box((i+j/3)*d-f.len*.5,.561,0,.017,.808,.019,bronze,M.METAL,15)
}
const shields=[
 [[inner,end],[cleave,end]],[[cleave,end],[cleave,115.369]],
 [[edge,86.781],[edge,end]],[[edge,86.781],[southX(86.781),86.781]]
]
function upperHall(b,k,l){
 let q=upper(b)
 for(let pair of shields)guard(q,...pair,l)
 // Opaque partition between this walkable part of the mezzanine and
 // the fitting rooms. Mirrors keep the tiny landing bright.
 wall(q,edge,southX(86.781),0,5.348,ivory,M.STUCCO,.212,86.798)
 if(!l)return
 for(let i=0;i<3;i++){
  let x=-10.053+1.621*i
  q.box(x,1.573,86.874,1.305,2.497,.129,bronze,M.METAL)
  q.front(x,1.571,86.949,1.247,2.427,paper,M.MIRROR)
 }
 signage(q,-14.081,86.89)
 function signage(f,x,z){
  sign(f,x,1.927,z,3.774,.46,'ANTHROPOLOGIE',0x422b24,'Serif',451,6)
  sign(f,x,1.473,z,1.827,.21,'DESIGN  CENTER',bronze,'Sans',577,10)
 }
}
function pendants(b,k,l){
 const f=dd(b)
 const p=rng(5893)
 for(let j=0;j<9;j++){
  const q=f.sub(-19.953+p.b(-.188,.681),92.459+j*1.655)
  const y=4.92+1.084*sin(j*1.347),r=p.b(.317,.56)
  q.pole(0,0,y+.331,11.639-y,.009,bronze,M.METAL,.009,5)
  q.pole(0,0,y,.411,r,glow,M.GLOW,r*.56,12)
  q.pole(0,0,y-.071,.085,r*1.036,0xa86d3c,M.MAPLE,r*1.039,17)
  if(l===2)for(let i=0;i<18;i++)q.sub(0,0,i*pi/9).beam([r+.012,y,0],[r*.548,y+.422,0],.019,.027,0xbe9152,M.MAPLE)
 }
}
export function ddStair(plan){
 plan.add(-11.371,101.28,19.42,core)
 plan.add(-24.761,97.662,30.761,ceiling)
 plan.add(-12.39,101.26,17.187,upperHall)
 plan.add(-19.571,98.591,8.591,pendants)
 plan.surface(loft,L1,M.PARQUET,0xd0af85)
 const f=dd(null)
 for(let j=0;j<flights;j++){
  const z=start-j*(run+landing),Z=z-run,bottom=L0+j*rise
  const p=f.sub(cx,(z+Z)*.5)
  // Contact follows the midpoints of the treads, avoiding sudden
  // head bobs on each riser. The rendered steps remain individually lit.
  plan.incline(p,W,run,bottom+rise,bottom,0xb48658,M.MAPLE,2,-.139)
  if(j<2)plan.surface([[edge,Z-landing],[inner,Z-landing],[inner,Z],[edge,Z]],bottom+rise,M.STRIP_OAK,walnut)
  plan.add(cx,(z+Z)*.5,4.157,flight,{j,z,Z,bottom})
 }
 plan.nav.push(g=>{
  for(let [a,b]of shields)g.wall(...point(f,...a),...point(f,...b),.089)
  for(let x of [edge,inner])g.rect(f,x,(start+end)*.5,.144,start-end)
  g.rect(f,(inner+cleave)*.5,(start+end)*.5,cleave-inner,start-end)
  g.rect(f,edge-.168,start-.253,.77,.447)
 })
}
