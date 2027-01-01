// School route to College and El Camino. The January view shows
// two separate markings in the eastbound lane, with a gap between them.
import {M,pi} from './palette.js'
import {specs,paint} from './motors.js'
import {sign,textFit,pic} from './atlas.js'
import {ash,bollard} from './calAshPlan.js'
import {span} from './willowApproachCraft.js'

const black=0x252623,gray=0x9a9b91,bright=0xe6e7dd,green=0xc7dc37
const cream=0xece6d8,red=0xae4938
const runs=[
 [-293.521,-204.897,3.658,[[3,6],0]],
 [-274.555,-204.767,3.708,[[9,1],[7,13],0,0,[7,14],[10,16],0,[3,6],0]]
]
const bearing=-2.378
export const curbCars=runs.flatMap(([u,v,d,list])=>list.flatMap((p,j)=>p?
 [[u+d*j,v+.022*j,bearing+(j%3-1)*.018,...p]]:[]))
export function addCars(w){
 for(let [u,v,a,k,i]of curbCars){
  const p=ash(null).sub(u,v,a)
  w.lotCars.push([p.x,p.z,p.a,k,paint[i],0])
 }
}
function stencil(f,l){
 if(!l)return
 for(let [x,z,key]of [[-274.335,-197.234,'PED'],[-261.176,-197.136,'XING']]){
  const s=pic('College '+key,182,168,(ctx,w,h)=>{
   textFit(ctx,key,w/2,h*.511,w-7,h-8,'Narrow',658,'#fffdf7',2)
   // Small gaps left by the bridges in the original paint template.
   for(let q of [.341,.712])ctx.clearRect(0,h*q,w,2)
  })
  const p=f.sub(x,z,pi/2+.006)
  p.flat(0,.017,0,key==='PED'?1.732:2.067,2.716,cream,M.SIGN,s)
 }
 const q=f.sub(-265.321,-203.616,.007)
 q.flat(0,.011,0,1.568,1.103,0x60605d,M.CONCRETE)
 q.flat(0,.014,0,1.507,1.038,0xaba597,M.CONCRETE)
 for(let [x,v,d,list]of runs)for(let i=0;i<=list.length;i++){
  const u=x+d*(i-.5),z=v+.022*i
  // Leave both lines at either side of the school warning clear
  // of the underground utility cover.
  const q=f.sub(u,z,bearing)
  q.flat(.117,.016,0,5.612,.085,cream,M.WHITELINE)
  q.flat(-2.674,.017,.124,.087,.267,cream,M.WHITELINE)
 }
}
function limit(q,l){
 q.pole(0,0,.134,2.918,.034,gray,M.METAL,.033,7)
 q.box(0,2.779,.031,.411,.631,.033,bright,M.METAL)
 if(!l)return
 const p=q.sub(0,0,pi)
 p.box(0,2.762,.021,.393,.517,.028,bright,M.METAL)
 for(const [s,y]of [['NO',2.987],['PARKING',2.818],['EXCEPT AS MARKED',2.656]])
  sign(q,0,y,.054,.326,.087,s,red,'Narrow',728,1)
 sign(p,0,2.82,.049,.346,.122,'P',0x436341,'Narrow',757,2)
 sign(p,0,2.644,.049,.31,.082,'PARKING',0x436341,'Narrow',677,1)
}
function advance(q,l){
 q.pole(0,0,.145,3.271,.041,gray,M.METAL,.041,7)
 q.box(0,2.319,.041,.68,.319,.03,gray,M.METAL)
 q.box(0,2.852,.042,.714,.629,.038,gray,M.METAL)
 const p=(x,y,d)=>q.p(x,2.851+y,d)
 const pent=(r,z,c)=>{
  const [a,b,d,e,u]=[p(-r,-.829*r,z),p(r,-.829*r,z),p(r,.748*r,z),p(-r,.748*r,z),p(0,1.529*r,z)]
  q.b.quad(a,b,d,e,c,M.METAL)
  q.b.tri(e,d,u,c,M.METAL)
 }
 pent(.388,.062,green)
 pent(.372,.065,black)
 pent(.356,.068,green)
 q.front(0,2.319,.064,.671,.304,green,M.METAL)
 q.front(0,2.32,.067,.641,.281,black,M.METAL)
 q.front(0,2.321,.071,.622,.259,green,M.METAL)
 if(!l)return
 sign(q,0,2.325,.076,.546,.162,'AHEAD',black,'Narrow',758,2)
 const art=pic('College school crossing',121,124,c=>{
  c.lineCap='round';c.lineJoin='round';c.fillStyle='#202221';c.strokeStyle='#202221'
  for(let [x,y,k]of [[32,31,.78],[82,12,1]]){
   c.beginPath();c.arc(x,y,k*11,0,2*pi);c.fill()
   const line=(w,a)=>{
    c.lineWidth=k*w;c.beginPath()
    for(let i=0;i<a.length;i+=2){
     const X=x+a[i]*k,Y=y+a[i+1]*k
     if(!i)c.moveTo(X,Y);else c.lineTo(X,Y)
    }
    c.stroke()
   }
   line(21,[1,23,7,55]);line(11,[6,22,-8,37,-24,32])
   line(11,[4,26,23,31,24,53]);line(12,[9,55,-1,81,-26,99])
   line(12,[10,57,23,74,30,98])
   if(k<1)c.fillRect(x-16,y+26,32,23)
  }
 })
 q.front(0,2.881,.076,.527,.535,0xffffff,M.SIGN,art)
 q.box(0,1.836,-.042,.386,.393,.029,0xdddbce,M.METAL)
 const t=q.sub(0,0,pi)
 for(let [s,y]of [['P',1.932],['PARKING',1.806]])sign(t,0,y,.065,.309,.087,s,0x325944,'Narrow',668)
}
const posts=[[-295.233,-208.296,-.223,limit],[-263.403,-207.944,-1.348,advance],
 [-290.023,-192.938,1.39,advance]]
export function signs(f,l,g){
 for(let [x,z,a,draw]of posts){
  if(g)bollard(g,f,x,z,.075)
  else draw(f.sub(x,z,a),l)
 }
 if(g){
  for(let [x,z,a,k]of curbCars){
   const [w,d]=specs[k]
   g.rect(f.sub(x,z,a),0,0,w-.112,d-.061,.065)
  }
  return
 }
 stencil(f,l)
 const q=span(f,-243.597,-207.323,-240.008,-207.292)
 q.flat(0,.142,0,q.len,.14,red,M.MATTE)
 q.front(0,.079,.074,q.len,.126,red,M.MATTE)
}
