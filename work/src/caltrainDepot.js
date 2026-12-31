// The former Mayfield depot has five arches facing the platform. Their
// centre bay opens onto the street. The two end bays form a ticket aisle.
import {Frame} from './mesh.js'
import {M,pi,sin,cos,tint,rng} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {bush} from './garden.js'
import {calOffset} from './calUnderCuts.js'
const stucco=0xe4d9be,base=0xbeb598,reveal=0x985643,trim=0x8a3630,black=0x2d3537,steel=0x959c9b
const length=14.278,width=5.184,eave=3.069,ridge=4.715
const homeX=-205.277,homeZ=2519.31+calOffset

function arcade(f,l,g,span,holes){
 const depth=.248,a=.124
 function pier(left,right){
  if(right-left<.001)return
  const x=(left+right)*.5,w=right-left
  if(g){g.rect(f,x,0,w,depth,.032);return}
  f.box(x,eave/2,0,w,eave,depth,stucco,M.STUCCO)
  if(l){
   f.box(x,.073,0,w+.019,.146,depth+.038,base,M.STUCCO)
   f.box(x,2.547,a+.002,w,.009,.006,base,M.STUCCO)
  }
 }
 let last=-span/2
 for(const [x,r,h] of holes){
  pier(last,x-r);last=x+r
  if(g)continue
  const count=l===2?24:l?16:9
  const tile=(i,s)=>f.p(x-r*cos(i*pi/count),h+r*sin(i*pi/count),s*a)
  const top=(i,s)=>f.p(x-r*cos(i*pi/count),eave,s*a)
  for(let i=0;i<count;i++){
   for(const s of [-1,1])f.b.quad(tile(i,s),tile(i+1,s),top(i+1,s),top(i,s),stucco,M.STUCCO,[-f.v*s,0,f.u*s])
   f.b.quad(tile(i,-1),tile(i+1,-1),tile(i+1,1),tile(i,1),tint(reveal,.89+.057*(i%4)),M.TILE)
  }
  for(const s of [-1,1]){
   f.box(x+s*(r-.009),h*.5,0,.022,h,depth+.006,reveal,M.TILE)
   if(l===2)for(let j=.197;j<h;j+=.208)f.box(x+s*(r-.02),j,0,.007,.008,depth+.008,base)
  }
 }
 pier(last,span/2)
}
function roof(f,l){
 const H=eave+.044,R=ridge-H,w=length/2+.087,d=width/2+.089
 const paint=0x9d5845,n=l===2?11:l?8:1
 f.box(0,eave-.04,0,w*2,.116,d*2,stucco,M.STUCCO)
 f.box(0,eave+.018,0,w*2+.045,.086,d*2+.046,trim,M.METAL)
 f.box(0,eave-.115,0,length-.435,.046,width-.441,0xbeaf99,M.STUCCO)
 for(const turn of [0,pi]){
  const q=f.sub(0,0,turn)
  // Overlapping courses, each tapered toward the measured ridge.
  for(let i=0;i<n;i++){
   const k=i/n,K=(i+1)/n
   const p=(s,t,j=0)=>q.p(s*(w-d*t),H+R*t+j,d*(1-t))
   const end=(s,t,j=0)=>q.p(w-d*t,H+R*t+j,s*d*(1-t))
   const color=tint(paint,.94+.033*(i%3)),drop=l?.031:0
   f.b.quad(p(-1,k),p(1,k),p(1,K,-drop),p(-1,K,-drop),color,M.ROOF)
   if(i===n-1)f.b.tri(end(1,k),end(-1,k),end(1,K,-drop),color,M.ROOF)
   else f.b.quad(end(1,k),end(-1,k),end(-1,K,-drop),end(1,K,-drop),color,M.ROOF)
   if(i){
    f.b.quad(p(-1,k,-drop),p(1,k,-drop),p(1,k),p(-1,k),0x713f31,M.TILE)
    f.b.quad(end(1,k,-drop),end(-1,k,-drop),end(-1,k),end(1,k),0x713f31,M.TILE)
   }
  }
  if(!l)continue
  for(const s of [-1,1])q.pipe([s*w,H+.011,d],[s*(w-d),ridge+.017,0],.077,0xa86852,M.TILE,.071,7)
  q.box(w-.149,1.572,d-.089,.088,3.076,.081,0xd2c4a8,M.METAL)
  q.box(-w+.113,1.558,d-.125,.075,3.022,.081,0xd2c4a8,M.METAL)
 }
 f.pipe([d-w-.053,ridge+.019,0],[w-d+.053,ridge+.019,0],.087,0xaa6248,M.TILE,.087,l?9:5)
}
function namePlaque(q,l){
 const n=l?14:8
 const p=(i,z,dy)=>{
  const t=(i/n-.5)*2
  return [t*1.301,3.808-.31*t*t+dy,z]
 }
 q.box(0,3.02,.169,2.57,.527,.125,stucco,M.STUCCO)
 for(let i=0;i<n;i++){
  const a=p(i,.237,0),b=p(i+1,.237,0)
  const P=(r,y=r[1])=>q.p(r[0],y,r[2])
  const a1=p(i,-.332,0),b1=p(i+1,-.332,0)
  q.b.quad(P(a,3.135),P(b,3.135),P(b),P(a),stucco,M.STUCCO)
  q.b.quad(P(b1,3.135),P(a1,3.135),P(a1),P(b1),base,M.STUCCO)
  q.b.quad(P(a),P(b),P(b1),P(a1),0xd4c4aa,M.STUCCO)
  q.beam(p(i,.198,-.012),p(i+1,.198,-.012),.102,.181,0xece1cb,M.STUCCO)
 }
 for(const s of [-1,1])q.box(1.277*s,3.304,-.039,.091,.397,.546,stucco,M.STUCCO)
 const name=pic('cal-avenue-raised',432,112,(c,w)=>{
  const txt='CALIFORNIA AVENUE'
  for(let i=0;i<txt.length;i++){
   const t=i/(txt.length-1)*2-1
   if(txt[i]===' ')continue
   c.save();c.translate(w*.5+t*w*.451,32+46*t*t);c.rotate(.426*t)
   textFit(c,txt[i],0,0,23,32,'Narrow',750,'#fff',0)
   c.restore()
  }
 })
 sign(q,0,3.428,.247,2.405,.502,name,0x26232a)
 sign(q,0,2.963,.24,1.867,.231,'TRAIN  STATION',0x292629,'Narrow',760,5,false,true)
}
function serviceWindow(q,x){
 q.box(x,1.511,.13,.658,1.837,.046,0x2e3538,M.METAL)
 q.front(x,1.509,.16,.598,1.779,0x506064,M.GLASS)
 q.box(x,.607,.158,.706,.05,.117,base,M.STUCCO)
 q.box(x,2.144,.171,.613,.038,.035,steel,M.METAL)
}
function utilities(f,l){
 for(const s of [-1,1]){
  const q=f.sub((length*.5-.124)*s,0,-s*pi/2)
  serviceWindow(q,.147*s)
  sign(q,1.196*s,2.329,.138,1.372,.136,'CALIFORNIA   AVENUE',0x302f2f,'Narrow',730,2)
  q.box(1.824*s,2.784,.156,.886,.245,.065,0xf0eee3,M.METAL)
  sign(q,1.824*s,2.785,.196,.821,.159,'TICKETS',0x252729,'Narrow',680,2)
  if(s<0||!l)continue
  for(let i of [.996,1.707]){
   q.box(i,1.657,.157,.488,.727,.073,0xc9bfa8,M.METAL)
   q.disk(i,1.771,.239,.11,.11,steel,M.METAL,11)
   q.disk(i,1.773,.247,.083,.083,base,M.GLASS,11)
   q.box(i,1.109,.161,.04,.444,.035,steel,M.METAL)
  }
  q.box(.54,1.505,.19,.045,2.965,.047,steel,M.METAL)
 }
 const q=f.sub(0,-width*.5+.124,pi)
 for(const s of [-1,1])serviceWindow(q,2.745*s)
 for(let i=0;i<4;i++){
  const x=-6.548+.748*i
  q.box(x,1.739,.233,.641,.607,.225,i===2?0x767977:steel,M.METAL)
  if(l){
   q.box(x,.709,.198,.04,1.422,.04,steel,M.METAL)
   q.box(x-.204,1.722,.355,.061,.113,.022,black,M.METAL)
  }
 }
}

function walls(f,l,g){
 const W=width*.5-.124,L=length*.5-.124
 arcade(f.sub(0,W),l,g,length,[[-5.382,.897,1.492],[-2.69,.901,1.492],[0,.901,1.492],[2.69,.901,1.492],[5.382,.897,1.492]])
 arcade(f.sub(0,-W,pi),l,g,length,[[0,.904,1.497]])
 for(const side of [-1,1])arcade(f.sub(L*side,0,-side*pi*.5),l,g,width-.498,[[-1.207*side,.669,1.727]])
 if(g){
  // The two low hedge beds leave the central entrance flush to the curb.
  for(const s of [-1,1])g.rect(f,4.115*s,-3.018,5.931,.736,.044)
 }
}
function depotMesh(b,_,l){
 const f=new Frame(b,homeX,homeZ,-pi/2,.455)
 walls(f,l,null)
 roof(f,l)
 namePlaque(f.sub(0,width*.5-.124),l)
 namePlaque(f.sub(0,-width*.5+.124,pi),l)
 utilities(f,l)
 if(!l)return
 // Darker slab below the covered arcade, with transverse joints in the
 // terrazzo aligned to the outside bays and a clear through route.
 f.flat(0,.004,0,length-.498,width-.496,0x958d80,M.TERRAZZO)
 for(let j=-2;j<=2;j++){
  const x=j*2.692
  f.flat(x,.006,0,.017,width-.461,0x6c685c)
  for(const s of [-1,1]){
   f.box(x,2.899,.907*s,1.156,.071,.184,0x8c8880,M.METAL)
   f.box(x,2.858,.907*s,1.046,.031,.136,0xffe5b9,M.GLOW)
  }
 }
 const R=rng(621115)
 for(const s of [-1,1]){
  const q=f.sub(4.115*s,-3.052)
  q.box(0,.018,0,5.9,.183,.755,0x978373,M.CONCRETE)
  q.flat(0,.115,0,5.771,.663,0x533829,M.SOIL)
  for(let j=0;j<8;j++)bush(q,(j-3.5)*.725,.113,0,.436,.936+.207*R(),[0x576234,0x9b3e2a,0x834439,0x484a2b][(j+(s>0?1:0))%4],R,l,0xdc3b26)
 }
}
export function calDepot(insert,world){
 insert(homeX,homeZ,depotMesh,0,10)
 if(world?.nav)walls(new Frame(null,homeX,homeZ,-pi/2,.455),2,world.nav)
 for(const dz of [-4.6,0,4.6])world?.light?.add(homeX,homeZ+dz,4.878,.807)
}
