// Floodlighting, end nets and rail along the public end of Mayfield.
// The two rows in the middle are staggered beside the warm-up area.
import {M,pi,sin,cos} from './palette.js'
import {ash,wall,bollard} from './calAshPlan.js'
import {span} from './willowApproachCraft.js'
import {turf} from './calMayfieldPlan.js'

const bronze=0x454944,shaft=0x8e8c7e,rim=0x999a96,post=0x283633
// Position of head, top above grade, side of pitch, lamps across the rack.
export const towers=[
 [-319.916,213.032,21.53,1,6],[-268.029,212.934,21.36,1,5],
 [-322.218,283.133,21.22,-1,6],[-265.397,283.408,21.13,-1,4],
 [-322.169,305.164,21.21,1,6],[-265.013,301.03,20.90,1,5],
 [-322.754,365.772,21.30,-1,6],[-267.666,365.798,21.04,-1,6]
]
function reflector(p,l,down){
 const dy=sin(down),dz=cos(down)
 p.pipe([0,.219*dy,-.219*dz],[0,-.161*dy,.161*dz],.173,bronze,M.METAL,.28,l?10:6,false)
 p.pipe([0,-.15*dy,.15*dz],[0,-.222*dy,.222*dz],.289,shaft,M.METAL,.288,l?12:6)
 p.pipe([0,-.221*dy,.221*dz],[0,-.239*dy,.239*dz],.248,0xbcc2c1,M.GLOW,.248,l?10:6,'end')
 if(!l)return
 p.box(0,.108,-.263,.231,.283,.282,0x4a4a46,M.METAL)
 for(let s of [-1,1]){
  p.pipe([s*.158,0,-.327],[s*.158,.046,-.161],.027,rim,M.METAL)
  p.pipe([s*.126,.113,-.198],[s*.126,.174,-.178],.039,shaft,M.METAL)
 }
}
function mast(b,[u,v,h,s,count],l){
 const q=ash(b).sub(u,v,s===1?0:pi)
 q.pole(0,0,.08,1.258,.327,0xbab3a3,M.CONCRETE,.307,14)
 q.pole(0,0,1.311,h-1.693,.234,shaft,M.METAL,.122,l?12:7)
 q.pole(0,0,1.219,.393,.257,bronze,M.METAL,.242,12)
 q.pole(0,0,1.226,.026,.282,rim,M.METAL,.282,12)
 for(let t of [.997,5.33,11.603,h-1.93])q.pole(0,0,t,.117,t<1?.337:.243-.006*t,bronze,M.METAL,undefined,9)
 for(let j of [0,1]){
  const n=count-j*2,y=h-.338-j*.808
  q.box(0,y,.133,n*.671,.113,.127,bronze,M.METAL)
  for(let k=0;k<n;k++){
   const i=k-(n-1)*.5
   reflector(q.sub(i*.657,.521,-i*.215+.39*(u< -291?-s:s),y),l,.475+j*.342+.016*i)
  }
 }
 if(!l)return
 q.box(0,2.433,-.241,.391,1.064,.216,0x777668,M.METAL)
 q.box(0,2.47,-.359,.342,.937,.035,shaft,M.METAL,19)
 q.box(.11,2.414,-.386,.033,.161,.028,bronze,M.METAL)
 q.front(-.031,2.682,-.384,.142,.091,0xdec671,M.MATTE)
 q.pipe([-.165,.725,-.262],[-.165,2.328,-.253],.033,bronze,M.METAL)
 for(let i=0;i<7;i++)q.pole(.266*cos(i*.898),.266*sin(i*.898),1.331,.063,.021,bronze,M.METAL,.021,6)
 for(const i of [-1,1])q.pipe([0,h-2.127,.096],[i*1.213,h-.338,.145],.051,bronze,M.METAL)
}
export const endNets=[
 [-349.808,212.985,-349.808,364.751],
 [-243.285,213.086,-243.285,280.493],
 [-247.372,307.18,-247.372,364.902]
]
// The suspended cable panels behind each goal throw a shallow
// catenary. The more closely spaced lower rail is continuous at the base.
function backstop(q,l,tall,last){
 const a=-q.len/2,b=-a,y=turf
 const h=tall?7.265:1.885,n=tall?4:Math.round(q.len/2.947)
 for(let i=0;i<=n;i++){
  if(!last&&i===n)continue
  const x=a+q.len*i/n,H=tall&&i%2===0?h:1.86,r=H>2?.064:.039
  q.pole(x,0,y,H,r,post,M.METAL,r-.005,l?8:5,'end')
  if(l){
   q.ball(x,y+H,0,r+.012,bronze,M.METAL,r*.711,r+.012,6)
   q.pole(x,0,.08,.196,r+.043,0x8e8a7d,M.CONCRETE,r+.043,8)
  }
 }
 q.pipe([a,y+1.802,0],[b,y+1.802,0],.031,post,M.METAL,.031,6,false)
 q.front(0,y+.932,0,q.len,1.73,post,M.FENCE,[64,0,64+q.len/2.22,1.73/2.28])
 if(l)q.pipe([a,y+.085,0],[b,y+.085,0],.019,post,M.METAL,.019,5,false)
 if(!tall)return
 const steps=l?4:2
 for(let i=0;i<n;i+=2){
  const width=2*q.len/n
  const top=j=>y+h-.069-.114*sin(pi*j/steps)
  for(let j=0;j<steps;j++){
   const x=a+(i/2+j/steps)*width,X=x+width/steps,t=top(j),T=top(j+1)
   q.pipe([x,t,0],[X,T,0],.013,post,M.METAL,.013,4,false)
   q.b.quad(q.p(x,y+1.815,0),q.p(X,y+1.815,0),q.p(X,T,0),q.p(x,t,0),0x39433e,M.FENCE,null,[256,0,256+width/steps,h-1.91])
  }
 }
}
function panel(b,[x,z,X,Z,tall,last],l){backstop(span(ash(b),x,z,X,Z),l,tall,last)}
export function addRig(w,insert){
 const g=w.nav,f=ash(null)
 for(const row of towers){
  const [x,z,h]=row,p=f.sub(x,z)
  bollard(g,f,x,z,.326)
  insert(p.x,p.z,mast,row,3.29)
  w.light.add(p.x,p.z,h-.931,.873)
 }
 // Two open entrances from the common court and a service opening at
 // the parking aisle. The narrow concrete ribbon runs between the fields.
 const lines=[...endNets,[-349.81,212.794,-243.285,212.794],[-349.81,365.262,-247.372,365.262]]
 for(const [i,[x,z,X,Z]]of lines.entries()){
  const tall=i<endNets.length
  wall(g,f,x,z,X,Z,tall?.076:.054)
  const n=Math.ceil(Math.hypot(X-x,Z-z)/(tall?12.018:21.634))
  for(let j=0;j<n;j++){
   const a=j/n,c=(j+1)/n,u=x+(X-x)*a,v=z+(Z-z)*a,U=x+(X-x)*c,V=z+(Z-z)*c
   const p=span(f,u,v,U,V)
   insert(p.x,p.z,panel,[u,v,U,V,tall,j===n-1],p.len/2+.15)
  }
 }
}
