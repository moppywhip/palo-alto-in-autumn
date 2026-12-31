// The portable ramp turns once near the shaft. Sample the same two
// inclined planes used by the walking layer, including the turning pad.
import {M,pi,rng} from './palette.js'
import {ash,wall,bollard} from './calAshPlan.js'
import {square,facet} from './willowApproachCraft.js'
import {bush} from './garden.js'
import {ananda} from './calOxfordAnandaBells.js'
import {entryHeight} from './calOxfordAnandaPortal.js'

const top=entryHeight,base=.153,mid=.411,rail=0x838684,edge=0xb8b8af
const brick=0xb16a4d,stone=0xd9d5c6
const rise=(top-base)/5,going=.313,first=1.684
const front=f=>ananda(f).sub(-5.598,.424)
const landing=front(ash(null))
const bends=[
 [2.291,4.32,.072,1.46,x=>top+(x-2.291)*(mid-top)/(4.32-2.291)],
 [4.32,5.708,.072,1.46,()=>mid],
 [4.32,5.708,1.46,3.524,(_,z)=>mid+(z-1.46)*(base-mid)/(3.524-1.46)]
]
export function paveSteps(p){
 p.put(landing,[-2.409,.007,2.291,.007,2.291,first,-2.409,first],top,brick,M.BRICKWALK)
 // Treads overhang the brickwork. Each riser starts at the height
 // of the step below to keep the fascia clear of the one in front.
 for(let i=0;i<4;i++){
  const z=first+(i+.5)*going
  p.put(landing,square(0,z,4.823+i*.148,going),top-(i+1)*rise,brick,M.BRICKWALK,.034+i*.002)
 }
 const original=p.grade
 p.grade=(x,z)=>{
  const u=(x-landing.x)*landing.u+(z-landing.z)*landing.v
  if(u<2.291||u>5.708)return original(x,z)
  const v=(z-landing.z)*landing.u-(x-landing.x)*landing.v
  for(let [a,b,c,d,y]of bends)if(u>=a&&u<=b&&v>=c&&v<=d)return y(u,v)
  return original(x,z)
 }
}
function handrail(q,g,l,a,b,n,extra=false){
 const [x,y,z]=a,[X,Y,Z]=b
 if(g)return wall(g,q,x,z,X,Z,.041)
 for(let j=0;j<=n;j++){
  if(j===0&&extra)continue
  const t=j/n
  q.box(x+t*(X-x),y+t*(Y-y)+.422,z+t*(Z-z),.049,.887,.049,rail,M.METAL)
 }
 for(let h of [.878,.594,.081]){
  if(!l&&h<.32)continue
  q.beam([x,y+h,z],[X,Y+h,Z],.053,.042,h<.22?rail:edge,M.METAL)
 }
}
function pots(q,g,l){
 const r=rng(215321)
 for(let s of [-1,1]){
  const x=s*1.981,z=1.271
  if(g){bollard(g,q,x,z,.314);continue}
  q.pole(x,z,top,.066,.201,0x2c314b,M.METAL,.217,10,false)
  q.pole(x,z,top+.066,.455,.217,0x233583,M.METAL,.315,12,false)
  q.pole(x,z,top+.515,.061,.325,0x2e4da1,M.METAL,.328,12,'end')
  q.pole(x,z,top+.573,.009,.295,0x573d29,M.SOIL,.295,10,'end')
  if(!l)continue
  bush(q,x,top+.505,z,.292,.226,0x506037,r,l,0xe3a627)
  for(let i=0;i<7;i++){
   const v=q.sub(x,z,i*2*pi/7)
   v.ball(.161,top+r.b(.65,.783),0,.074,[0xebe4ca,0xb22e2e,0xeeb12c,0xf3ece0][i%4],M.MATTE,.059,.073,5)
  }
 }
}
export function doorSteps(f,l,g){
 const q=front(f)
 pots(q,g,l)
 handrail(q,g,l,[2.293,top,.106],[4.318,mid,.106],3)
 handrail(q,g,l,[4.322,mid,.107],[5.684,mid,.107],2,true)
 handrail(q,g,l,[5.68,mid,.129],[5.68,mid,1.46],1,true)
 handrail(q,g,l,[5.682,mid,1.46],[5.68,base,3.384],3,true)
 handrail(q,g,l,[4.352,mid,1.46],[4.352,base,3.384],3)
 handrail(q,g,l,[4.352,mid,1.433],[2.288,top,1.433],3,true)
 if(g){
  wall(g,q,-2.4,.074,-2.4,2.524,.064)
  // Only the face of the stoop and the foot of the ramp are open.
  wall(g,q,2.291,1.438,2.569,2.495,.04)
  return
 }
 for(const [a,b,z,Z,height]of bends){
  facet(q,[a,z,b,z,b,Z,a,Z],height,0x939798,M.METAL,.065,rail)
  const edge=(x,v,X,V)=>q.b.quad(q.p(x,.106,v),q.p(X,.106,V),q.p(X,height(X,V),V),q.p(x,height(x,v),v),rail,M.METAL)
  if(z===1.46)edge(a,z,a,Z)
  if(a>4)edge(b,Z,b,z)
  if(a<4||z>1)edge(a,Z,b,Z)
  if(z<1)edge(b,z,a,z)
 }
 for(let j=0;j<2;j++)q.front(-.03,top-(j+.5)*rise,first+going*j+.008,4.684+j*.172,rise-.011,0xece5d8,M.BRICK)
 for(let i=0;i<5;i++){
  q.flat(-.015,top-i*rise+.005,first+i*going-.035,4.673+i*.149,.073,i<2?stone:0x9c5138,M.BRICKWALK)
 }
 q.box(-4.493,1.784,.046,.647,.821,.078,0x543623,M.METAL,29)
 if(!l)return
 for(let s of [-1,1]){
  const x=s*3.353
  q.box(x,1.527,.164,2.144,.039,.049,0x433f38,M.METAL)
  for(let t of [-1,1])q.box(x+t*.836,1.477,.089,.046,.085,.162,0x4b4943,M.METAL)
 }
 for(let h of [1.432,2.128])q.box(-4.493,h,.095,.528,.026,.033,0xc5a56c,M.METAL,29)
 q.disk(-4.493,1.959,.091,.086,.097,0xb68a54,M.METAL,10)
 for(let i=0;i<5;i++)q.front(-4.496,1.786-i*.064,.089,.391-(i%3)*.042,.014,0xc6a063,M.METAL)
}
