// The mesh panels stand far enough back for two people to pass
// the utility pole. A short row of cars faces west along this curb.
import {M,pi} from './palette.js'
import {span} from './willowApproachCraft.js'
import {ash,apron} from './calAshPlan.js'
import {cart} from './eastHomeParts.js'
import {paint,specs,skin} from './motors.js'
import {sign} from './atlas.js'
import {stoneWalk} from './calOxfordWestWalk.js'
import {west,east} from './calOxfordInnRoof.js'

const iron=0x464342,slate=0x35363a,rim=0x1f2021,metal=0x978c7d
const parked=[
 [-201.703,0,13],[-193.196,9,2],[-186.745,1,6],[-179.29,3,1],
 [-172.532,6,5],[-166.905,2,11]
]
const parking=(f,i)=>{
 const [x]=parked[i]
 return f.sub(x,-313.826+.00576*(x+157.712),pi+.00576+.006*(i%3-1),.003)
}
export function innCars(w){
 const f=ash(null)
 for(let [i,[,model,tone]]of parked.entries()){
  const q=parking(f,i)
  w.lotCars.push([q.x,q.z,q.a,model,paint[tone],q.y])
 }
}
export function lodgingWalk(){
 const p=apron(),f=ash(null),q=span(f,...west,...east)
 p.put(q,[-15.218,-.372,15.021,-.372,15.021,1.811,-15.216,1.825],
  .148,0xc3b79e,M.CONCRETE)
 return p
}
function roofCase(q,l){
 // The transverse feet meet the rails of the parked SUV. A curved
 // lid, hollow at the waist, extends beyond both supporting bars.
 for(let x of [-1.09,-.061]){
  q.box(x,1.859,0,.071,.047,1.376,rim,M.METAL)
  for(let s of [-1,1])q.box(x,1.808,s*.579,.157,.107,.128,iron,M.PLA,15)
 }
 const stations=[[-1.797,.147,.031],[-1.729,.362,.131],[-1.573,.425,.179],[-1.233,.451,.193],
  [-.683,.453,.197],[-.165,.442,.151],[.238,.421,.111],[.498,.317,.061],[.534,.149,.029]]
 const seam=2.004
 const curve=(x,w,h)=>[[0,-.132],[-w*.825,-.107],[-w,-.026],[-w,.018],
  [-w*.866,h*.715],[-w*.534,h],[0,h*1.078],[w*.534,h],[w*.866,h*.715],
  [w,.018],[w,-.026],[w*.825,-.107],[0,-.132]].map(([z,y])=>q.p(x,seam+y,z))
 const shell=stations.map(a=>curve(...a))
 skin(q.b,shell.map(row=>row.slice().reverse()),1,M.PLA,slate)
 for(let s of [-1,1]){
  const row=s<0?shell[0]:shell[shell.length-1],center=q.p(stations[s<0?0:stations.length-1][0],seam-.047,0)
  for(let j=0;j<row.length-1;j++)q.b.tri(center,row[j+(s<0?1:0)],row[j+(s<0?0:1)],slate,M.PLA)
  if(!l)continue
  for(let i=1;i<stations.length;i++){
   const [a,w]=stations[i-1],[b,W]=stations[i]
   q.pipe([a,seam,s*w],[b,seam,s*W],.012,rim,M.METAL,.012,5,false)
  }
  const badge=q.sub(-1.048,s*.455,s<0?pi:0)
  sign(badge,0,2.046,.004,.207,.04,'YAKIMA',0xd7d6d6,'Helvetica Neue',900)
  badge.front(.165,2.048,.005,.101,.018,0x813431,M.METAL)
 }
}
function barrier(q,g,l){
 const a=-12.141,b=13.875,z=1.379,n=9,pitch=(b-a)/n
 if(g){g.rect(q,(a+b)/2,z,b-a,.074,.041);return}
 const c=0xa39e96,w=0x9c9489
 const foot=.162,h=1.857
 q.front((a+b)/2,foot+h*.5,z,b-a,h,w,M.FENCE)
 for(let i=0;i<=n;i++){
  const x=a+pitch*i
  q.pole(x,z,foot,h,.024,c,M.METAL,.024,l?7:5)
  q.box(x,foot+.047,z,.213,.086,.531,iron,M.METAL,31)
  if(!l)continue
  if(i<n)for(let y of [.277,2.016])q.pipe([x,y,z],[x+pitch,y,z],.016,metal,M.METAL,.016,5,false)
  for(let y of [.38,1.709])q.pole(x,z,y,.057,.034,metal,M.METAL,.035,6)
 }
 if(l)for(let x of [6.672,7.464])q.box(x,.934,.221,.133,1.367,.118,0x6d543c,M.PLANK)
}
export function hotelStreet(f,l,g){
 stoneWalk(f,l,g)
 const q=span(f,...west,...east)
 barrier(q,g,l)
 if(g){
  g.rect(q,-13.258,.647,2.227,.795,.041)
  for(let i=0;i<parked.length;i++){
   const [w,d]=specs[parked[i][1]]
   g.rect(parking(f,i),0,0,w-.098,d-.054,.084)
  }
  return
 }
 roofCase(parking(f,1),l)
 cart(q.sub(-13.628,.711,.032,.015),l,0x36302f,.903)
 cart(q.sub(-12.775,.718,-.014,.016),l,0x3383b0,1.099)
 const t=q.sub(-14.217,.651,.086,.149)
 t.box(0,.029,0,.32,.054,.313,0x773a1f,M.MATTE,31)
 t.pole(0,0,.049,.525,.121,0xe36625,M.PLA,.024,8)
 if(l)t.pole(0,0,.29,.092,.081,0xf1d8ae,M.PLA,.066,8,false)
}
