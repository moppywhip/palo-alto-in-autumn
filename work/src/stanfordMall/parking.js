import {M,pi,sin,cos,ceil,min,max,hypot,rng,tint} from '../palette.js'
import {Frame} from '../mesh.js'
import {paint,specs} from '../motors.js'
import {sign,pic,textFit,labelUV} from '../atlas.js'
import {bush,tuft} from '../garden.js'
import {site,angle,point,local,arc,along,pos} from './axis.js'
import {black,chrome,glow,letters,milk} from './shopfront.js'
import {drifts,blades} from './flowers.js'

const line=0xe2dfd5,blue=0x336da5,brick=0xad5340,skin=0xa19d90
const cement=0xc4bbad,umber=0x624b3a,cut=0x9d9487,coal=0x383739,yolk=0xf7c761
const pick=[0,1,4,3,5,6,3,10,11,2,0,4,6,2,8,3,1,3,2,4,0,9,8]
export const pitch=2.591,depth=5.484
const colors=[...paint,0xf0eeea,0xefeeef,0x353335,0xf8f6ee,0x415056,0x818784,0x8b9793,0x212427,0xe3dcd2]
function stripe(f,x,y,z,w,h,c=line){
 f.flat(x,y,z,w,h,c,M.WHITELINE)
}
function symbol(){
 return pic('ssc.reserved',84,84,(g,w,h)=>{
  g.lineWidth=6;g.strokeStyle='#fff';g.fillStyle='#fff'
  g.beginPath();g.ellipse(35,13,7,7,0,0,pi*2);g.fill()
  g.beginPath();g.moveTo(34,24);g.lineTo(38,48);g.lineTo(57,48);g.lineTo(68,68);g.lineTo(78,64);g.stroke()
  g.beginPath();g.moveTo(35,34);g.lineTo(54,34);g.stroke()
  g.beginPath();g.arc(34,54,20,.142,pi*1.381);g.stroke()
 })
}
function reservation(q,l,k){
 const c=k==='a'?blue:k==='e'?0x416d50:0x2a332b
 q.pole(0,0,0,1.929,.028,0x777569,M.METAL,.029,6)
 q.box(0,1.708,0,.362,.513,.044,c,M.METAL)
 q.box(0,.139,0,.107,.267,.125,cement,M.CONCRETE,31)
 if(!l)return
 q.front(0,1.709,.023,.338,.488,milk)
 if(k==='a'){
  q.front(0,1.761,.026,.26,.267,c)
  q.front(0,1.757,.03,.239,.234,milk,M.SIGN,symbol())
  sign(q,0,1.572,.028,.282,.047,'PARKING',c,'Sans',680,2)
  sign(q,0,1.512,.028,.248,.044,'ONLY',c,'Sans',680,5)
 }else{
  const id=k==='e'?['EV','CHARGING']:['PICK UP','ONLY']
  sign(q,0,1.797,.026,.298,.071,id[0],c,'Sans',770,3)
  sign(q,0,1.688,.026,.31,.068,id[1],c,'Sans',670,2)
  q.front(0,1.571,.027,.231,.007,c)
 }
}
function row(b,[x,z,a,sequence,w,d,reverse,y,blocks],l){
 const q=site(b,y).sub(x,z,a),length=sequence.length
 for(let i=0;i<length;i++){
  const k=sequence[i]
  if(k==='_')continue
  const t=(i+.5)*w
  const f=q.sub(t,0,reverse?pi:0)
  if(l||k==='a'){
   const col=k==='a'||k==='x'?blue:line
   if(!i||sequence[i-1]==='_')stripe(q,t-w*.5,.009,0,.089,d,col)
   stripe(q,t+w*.5,.009,0,.089,d,col)
   if(blocks||k==='a'){
    f.box(0,.077,-d*.5+.741,1.711,.149,.162,k==='a'?blue:cement,M.CONCRETE,31)
    if(l===2)for(let s of [-1,1])f.box(.619*s,.092,-d*.5+.825,.188,.057,.013,yolk,M.METAL)
   }
   if(k==='x'){
    for(let j=0;j<6;j++){
     const sh=-1.803+j*.636
     f.sub(0,sh,.57).flat(0,.016,0,w*1.092,.108,line,M.WHITELINE)
    }
    f.flat(0,.017,d*.437,w*.821,.337,line,M.SIGN,labelUV('NO PARKING','Sans',710,1,5))
   }
   if(k==='a'){
    stripe(f,0,.015,d*.31,1.321,1.327,blue)
    f.flat(0,.02,d*.31,1.185,1.164,milk,M.SIGN,symbol())
   }
   if(k==='r'||k==='q')stripe(f,0,.016,d*.388,1.404,.063,line)
  }
  if('areq'.includes(k))reservation(f.sub(0,-d*.5+.194),l,k)
 }
}
// The control point is the first stripe at the midpoint of the stall.
// A question mark is an ordinary striped space. Aerial gaps, blue aisles
// and islands are explicit. Cars are thinned off peak, preserving the
// busier groups closest to the shopping entrances.
export function bays(plan,x,z,a,sequence,options={}){
 const {w=pitch,d=depth,reverse=false,y=0,blocks=false,rate=.724}=options
 let q=site(null).sub(x,z,a),r=rng(x*11.747+z*2.218)
 for(let i=0;i<sequence.length;i++){
  const k=sequence[i],u=(i+.5)*w
  if('areq'.includes(k)){
   const f=q.sub(u,(reverse?1:-1)*(d*.5-.194))
   plan.nav.push(g=>g.post(f,0,0,.072))
  }
  if(k==='_')continue
  const fixed='oVsqE'.includes(k)
  if(!fixed&&(k!=='?'||r()>rate))continue
  let type=k==='s'?r.pick([11,1,6]):k==='V'?9:k==='E'?0:r.pick(pick)
  if(specs[type][0]>d-.221)type=1
  let turn=r()<(k==='e'?.661:.221)
  // Leave room at the head of longer cars for the concrete curb
  // that surrounds each tree well in a pair of parking rows.
  const lift=blocks?.158:specs[type][0]>4.8?.139:.033
  const F=q.sub(u+r.b(-.107,.109),(reverse?-1:1)*(r.b(-.133,.164)+lift),pi*.5+(reverse?0:pi)+(turn?pi:0)+r.b(-.038,.038))
  const [X,Z]=local(F.x,F.z)
  plan.car(X,Z,F.a-angle,type,r.pick(colors),y+.003)
 }
 for(let i=0;i<sequence.length;i+=16){
  const f=q.sub(i*w,0),center=q.sub((i+min(16,sequence.length-i)*.5)*w,0)
  const s=sequence.slice(i,i+16)
  plan.add(...local(center.x,center.z),hypot(d,s.length*w)*.51,row,[...local(f.x,f.z),a,s,w,d,reverse,y,blocks])
 }
}
export function signpost(q,l,c,label){
 const R=.432
 q.pole(0,0,0,2.39,.031,cut,M.METAL,.029,7)
 for(let [D,k,y]of [[-1,cut,-.019],[1,0xf7f1de,.022],[1,c,.027]]){
  const r=R-(y>.023?.037:0)
  for(let i=0;i<8;i++){
   const a=(i-.5)*pi/4,v=(i+.5)*pi/4
   const A=q.p(cos(a)*r,2.075+sin(a)*r,y),B=q.p(cos(v)*r,2.075+sin(v)*r,y)
   q.b.tri(q.p(0,2.075,y),D>0?A:B,D>0?B:A,k,M.METAL)
  }
 }
 if(l)sign(q,0,2.078,.032,.632,.184,label,0xfbfaec,'Sans',770,1)
}
export function stop(plan,x,z,a,bare=false,width=3.966){
 const f=site(null).sub(x,z,a)
 if(!bare)plan.nav.push(g=>g.post(f,width*.5+.403,0,.078))
 plan.add(x,z,width*.53+1,(b,k,l)=>{
  const q=site(b).sub(x,z,a)
  if(!bare)signpost(q.sub(width*.5+.403,0),l,0xad3327,'STOP')
  stripe(q,0,.008,.281,width,.343)
  if(l)q.flat(0,.013,2.501,2.832,1.668,line,M.SIGN,labelUV('STOP','Sans',760,6,2.35))
 })
}
export function crossing(plan,x,z,X,Z,w=3.94,stripes=0,mark='white'){
 const s=along(site(null),[x,z],[X,Z]),len=s.len
 const col=mark==='gold'?0xf2cc63:line
 const n=stripes||Math.round(len/.94)
 const top=mark==='table'?.149:0
 if(top){
  const half=w*.5+.143,ramp=1.406
  const p=[[-len*.5,half],[len*.5,half],[len*.5,-half],[-len*.5,-half]]
  plan.surface(p.map(([u,v])=>local(...point(s,u,v))),top,M.AGGREGATE,0xbaafa1,2)
  for(let j of [-1,1])plan.incline(s.sub(0,(half+.5*ramp)*j,j===-1?pi:0),len,ramp,top,.002)
 }
 plan.add((x+X)*.5,(z+Z)*.5,hypot(len,w)*.51,(b,k,l)=>{
  let f=along(site(b,top),[x,z],[X,Z])
  for(let side of [-1,1])stripe(f,0,.009,side*w*.49,len,.103,col)
  if(mark!=='lines'){
   for(let i=0;i<n;i++)stripe(f,len*((i+.5)/n-.5),.011,0,len*.45/n,w*.879,col)
  }
 })
}
export function arrow(plan,x,z,a){
 plan.add(x,z,2.2,(b,k,l)=>{
  const q=site(b,.013).sub(x,z,a)
  if(!l)return
  stripe(q,0,0,0,3.1,.202)
  q.b.tri(q.p(2.282,0,0),q.p(.793,0,-.533),q.p(1.008,0,0),line,M.WHITELINE)
  q.b.tri(q.p(2.282,0,0),q.p(1.008,0,0),q.p(.793,0,.533),line,M.WHITELINE)
 })
}
export function lamp(plan,x,z,a=0,y=0,height=7.451){
 const q=site(null,y).sub(x,z,a)
 plan.nav.push(g=>g.post(q,0,0,.231))
 plan.light(x,z,height*1.136,.851)
 plan.add(x,z,1.5,(b,k,l)=>{
  const f=site(b,y).sub(x,z,a)
  f.pole(0,0,0,.66,.226,cement,M.CONCRETE,.212,10)
  f.pole(0,0,.65,height-.813,.079,coal,M.METAL,.053,7)
  f.box(0,height-.131,0,1.754,.064,.08,coal,M.METAL)
  for(let s of [-1,1]){
   f.box(.834*s,height-.143,0,.697,.139,.421,coal,M.METAL)
   f.box(.86*s,height-.222,0,.518,.023,.372,0xffffda,M.GLOW)
   if(l)f.beam([.029*s,height-.644,0],[.535*s,height-.143,0],.032,.037,coal,M.METAL)
  }
  if(l){
   f.box(0,.687,0,.257,.072,.256,coal,M.METAL)
   f.box(0,1.079,.053,.076,.224,.064,skin,M.METAL)
   if(l===2)for(let j=0;j<4;j++)f.pole(.101*cos(pi*.5*j),.101*sin(pi*.5*j),.714,.063,.016,chrome,M.CHROME)
  }
 })
}
export function pod(plan,x,z,w=1.593,d=w,a=0,planted=true,y=.112){
 // Cast curbs with chamfered corners and a flush planting pocket.
 const f=site(null).sub(x,z,a)
 const r=Math.min(.342,w*.249,d*.231)
 const p=[]
 for(let [u,v,t]of [[1,-1,-pi/2],[1,1,0],[-1,1,pi/2],[-1,-1,pi]])p.push(...arc(u*(w*.5-r),v*(d*.5-r),r,t,t+pi/2,3))
 const ring=p.map(v=>local(...point(f,...v)))
 plan.surface(ring,y,M.SOIL,0x755441,0)
 plan.rim(ring,y+.051,0,cement)
 plan.add(x,z,hypot(w,d)*.51+.018,(b,k,l)=>{
  const q=site(b).sub(x,z,a),R=rng(x*2.953+z*315.613)
  for(let i=0;i<p.length;i++){
   const u=along(q,p[i],p[(i+1)%p.length])
   u.box(0,y+.013,-.02,u.len+.018,.083,.114,cement,M.CONCRETE,19)
  }
  if(!planted||!l)return
  if(w<2.2&&d<2.2){
   if(l===2)for(let j=0;j<4;j++)tuft(q,.514*cos(j*pi/2),y,.494*sin(j*pi/2),.551,.313,R.pick([0x738345,0x97864f,0x979664]),R)
  }else for(let j=.394;j<w-.21;j+=.842){
   const c=R.pick([0x7c8331,0x72934d,0x476833,0x648443,0x687247])
   bush(q,j-w*.5,y,R.b(-.09,.12),Math.min(d*.416,.527),R.b(.369,.704),c,R,l,R()<.35?0xdee1b9:0)
   if(l===2&&R()<.43)blades(q,j-w*.5,y,d*.252,.278,.533,c,R)
  }
 })
}
