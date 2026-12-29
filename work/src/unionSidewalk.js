// University side of 271. The cafe tables tuck through the open folds.
// Their backs, feet, guests and the route out all use this row of centres.
import {M,pi,sin,cos,rng,tint} from './palette.js'
import {sidewalk,windowTables,windowIndex,occupiedWindow} from './unionOutside.js'
import {pedestal,planks,pump} from './unionPavilion.js'
import {room} from './unionTables.js'
import {chair,linenRoll,ribbon} from './unionCraft.js'
import {bush} from './garden.js'
import {lathe} from './tableware.js'

const ink=0x272426,steel=0x363032,porcelain=0xefeae2
const wood=0xceb18a,caramel=0x996446
// Pale wood, a joint low on the sign and the heavy metal typewriter letters.
// Short lengths of rod give the letters sides, highlights and cast shadows.
const type={
 l:[[-3,5,0,5,0,-5],[-3,-5,3,-5]],
 o:[[0,2,2,1.5,3,.1,3,-3,2,-4.5,0,-5,-2,-4.5,-3,-3,-3,.1,-2,1.5,0,2]],
 c:[[2.6,.6,2,1.6,0,2,-2,1.5,-3,.1,-3,-3,-2,-4.5,0,-5,2,-4.5,2.8,-3.4]],
 a:[[-2.6,.9,-1,2,1,2,2.5,.7,2.5,-5,3.5,-5],[2.5,-1,0,-.7,-2,-1.2,-3,-2.7,-2.7,-4,-1.5,-5,.5,-5,2.5,-3.6]],
 u:[[-3.7,1.8,-2.6,1.8,-2.6,-3.4,-1.3,-5,.5,-5,2.6,-3.4],[1.3,1.8,2.6,1.8,2.6,-5,3.7,-5]],
 n:[[-3.6,1.8,-2.5,1.8,-2.5,-5],[-3.5,-5,-1.6,-5],[-2.5,.3,-.9,1.8,1.2,1.8,2.5,.5,2.5,-5],[1.6,-5,3.5,-5]],
 i:[[-2.8,1.8,0,1.8,0,-5],[-2.8,-5,2.8,-5],[-.16,4.7,.2,4.7]],
 2:[[-3,2.3,-2.5,3.8,-1,5,1,5,2.5,4.1,3,2.4,2.3,.7,-3,-5,3,-5,3,-3.4]],
 7:[[-3,3.4,-3,5,3,5,-1,-5]],
 1:[[-2.7,4.1,.3,5,.3,-5],[-2.5,-5,3.2,-5]]
}
function row(q,y,label,u,v,l){
 const n=l===2?7:4
 for(let [j,c]of [...label].entries()){
  if(c===' ')continue
  const x=(j-(label.length-1)*.5)*u
  for(const line of type[c]){
   let start
   for(let i=0;i<line.length;i+=2){
    const p=[x+u*.096*line[i],y+v*.1*line[i+1],.066]
    if(start)q.pipe(start,p,.009,ink,M.METAL,.009,n)
    if(l===2)q.ball(...p,.0091,ink,M.METAL,.0091,.0091,5)
    start=p
   }
  }
 }
}
export function bladeSign(q,l){
 const f=q.sub(-3.374,.772)
 const r=rng(51123)
 f.box(0,2.957,-.026,.086,.064,1.483,steel,M.METAL)
 f.box(0,2.951,-.734,.187,.204,.039,steel,M.METAL)
 for(const d of [-1,1]){
  f.pole(0,d*.551,2.784,.154,.013,steel,M.METAL,.013,7)
  f.pole(0,d*.551,2.787,.029,.032,steel,M.METAL)
 }
 f.box(0,2.576,0,.091,.439,1.232,0x533628,M.MAPLE)
 f.box(0,2.652,0,.109,.289,1.238,wood,M.MAPLE)
 f.box(0,2.428,0,.111,.148,1.238,0xc4a27a,M.MAPLE)
 for(let d of [-1,1]){
  let p=f.sub(0,0,-pi*d*.5)
  row(p,2.656,'local union',.096,.135,l)
  row(p,2.457,'271',.099,.123,l)
  if(l!==2)continue
  for(let x of [-.582,.582])for(let y of [2.403,2.547,2.743]){
   p.ball(x,y,.056,.006,steel,M.METAL,.006,.004,6)
  }
  // The long face is weathered on both sides. Keep a few saw marks clear
  // of the lower edge of the digits.
  for(let i=0;i<62;i++){
   let x=r.b(-.586,.382),y=2.362+i*.00687+r.b(-.0013,.0013)
   p.front(x,y,.057,r.b(.016,Math.min(1.211-2*Math.abs(x),.408)),r.b(.0008,.0026),
    tint(i%4===1?caramel:wood,r.b(.78,1.22)),M.PLANK)
  }
 }
}
export {windowTables} from './unionOutside.js'
// Tapered ceramic lip with a recessed bed of soil. The long striped
// blades droop past shorter shoots at the front of the two doorway pots.
function urn(f,l,side){
 const R=rng(196+side)
 lathe(f,[[.164,.006],[.174,.006],[.177,.032],[.194,.038],[.245,.283],[.247,.301],
  [.26,.309],[.264,.347,0x83aaa2],[.257,.358],[.236,.358],[.233,.351],[.232,.304,0x385657]],
  0x577675,M.GLAZE,[12,19,39][l])
 f.pole(0,0,.298,.028,.234,0x44332a,M.MOSS,.234,19)
 if(!l)return
 const r=[0x739336,0x8ba743,0x68862e,0x96a848,0x9eaa4a]
 for(let j=0;j<9;j++){
  let u=f.sub(0,0,j*2.4).sub(.12,0)
  bush(u,0,.344,0,.141,R.b(.259,.389),r[j%5],R,l)
 }
 for(let j=0;j<(l===2?31:14);j++){
  const a=j*2.40,u=f.sub(0,0,a).sub(R.b(.044,.154),0,0,.319)
  const wide=R.b(.034,.164),H=R.b(.264,.535),m=R.pick(r)
  const stem=t=>[t*t*wide,t*H,t*wide*.296]
  for(let k=0;k<4;k++){
   const t=.25*k
   u.pipe(stem(t),stem(t+.25),.0053-.004*t,0x5c6c2d,M.MATTE,.0043-.004*t,4,false)
  }
  const n=l===2?12:6
  for(let k=0;k<n;k++){
   const t=.234+.747*(k/n),[x,y,z]=stem(t),s=k%2?1:-1
   const q=u.sub(x,z,s*1.185+R.b(-.77,.577),y)
   const c=tint(m,R.b(.91,1.299)*(.743+.28*t))
   let w=R.b(.009,.023),a=R.b(.064,.106)*(1-.462*t),h=R.b(.024,.071),tilt=R.b(-.01,.01)
   const A=q.p(0,0,0),B=q.p(.623*a,h*.524+.007,0),D=q.p(a,h,0)
   for(let t of [-1,1]){
    const rim=q.p(.591*a,h*.582+tilt*t,w*t)
    if(t<0){q.b.tri(A,B,rim,c,M.MATTE);q.b.tri(B,D,rim,c,M.MATTE)}
    else {q.b.tri(A,rim,B,c,M.MATTE);q.b.tri(B,rim,D,c,M.MATTE)}
   }
  }
 }
 for(let i=0;i<(l===2?29:13);i++)
  ribbon(f.sub(.125*cos(i*2.77),.131*sin(i*2.77),2.77*i-.976,.391),R,l)
}

function basket(p,l){
 const q=p.sub(.027,.061,-.044,.768)
 q.box(0,.056,0,.327,.112,.228,0xc99864,M.PLANK)
 for(let d of [-1,1]){
  q.box(d*.16,.094,0,.011,.045,.236,caramel,M.MAPLE)
  for(let j=0;j<6;j++)q.box(.001,j*.016+.017,d*.117,.316,.011,.008,j%2?0xb17e49:0xd6a968,M.PLANK)
 }
 // Pale rolled napkins in the basket by the open front door.
 for(let j=0;j<5;j++)for(let i=0;i<3;i++){
  let x=(j-2)*.056,z=.057*(i-1),dx=.013*cos(i+5*j),dz=.014*sin(j*4.02+i)
  let y=.176+.059*cos(j*.935+i*5)
  q.pipe([x,.104,z],[x+dx,y,z+dz],.023,0xa3b6b5,M.FABRIC,.027,l===2?9:6)
  if(l===2)q.pole(x+dx,z+dz,y,.005,.013,0x76817c,M.FABRIC)
 }
}
function cafetop(p,i,l,food){
 const white=i>2?0xf1ece5:porcelain
 planks(p,l,.768,.684,.742,white,5)
 pedestal(p,l,.768)
 if(l){
  if(i===0||i===1)pump(p.sub(-.021,.035,.151,.769),l)
  if(i===5)basket(p,l)
  else if(i>0)for(const d of [-1,1]){
   if(i===windowIndex&&d>0)continue
   const t=p.sub(.012*d,.193*d,d>0?0:pi,.769)
   if(occupiedWindow(i,d))food(t,i,d)
   else linenRoll(t,l)
  }
 }
}
export function sidewalkService(b,l,food){
 const f=room(b,sidewalk)
 // The red herringbone extends to the narrow soldier course by the curb.
 f.flat(0,0,1.579,7.62,3.16,0xa5644e,M.HERRINGBONE)
 windowTables(b,(p,i)=>cafetop(p,i,l,food),(q,i,s)=>{
  if(l)chair(q,l,i>2||i===2&&s===1||i===0&&s===1?2:5)
 })
 for(const s of [-1,1])urn(f.sub(s*3.539,.416),l,s)
}
export function windowWalls(g){
 windowTables(null,p=>g.rect(p,0,.031,.691,1.511,.023))
 const f=room(null)
 for(let s of [-1,1])g.disc(f.x+s*3.539,f.z+.416,.261)
}
