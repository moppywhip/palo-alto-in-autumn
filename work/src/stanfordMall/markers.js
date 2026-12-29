// Public art along the pedestrian route. The five open ovals and the
// cluster on Garden Walk are simplified, hand-shaped studies. Each has an
// actual opening, a narrow rolled lip and a separate brushed metal edge.
import {M,pi,TAU,cos,sin,hypot,tint} from '../palette.js'
import {sign} from '../atlas.js'
import {site} from './axis.js'
import {box} from './retail.js'

const shell=0xacaaa2,bright=0xd5d4ce,hole=0x686761
const prism=0x222336,cream=0xfff2c5,lemon=0xe7e667
function disc(q,x,y,z,w,h,d,angle,tip,turn,c,reverse,l,open=0){
 const n=l===2?42:l===1?31:16
 const X=cos(angle),Y=sin(angle),C=cos(tip),S=sin(tip),U=cos(turn),V=sin(turn)
 const p=(u,v,a)=>{
  let i=u*X-v*Y,j=u*Y+v*X,k=a*C+j*S
  return q.p(x+U*i-V*k,y+j*C-a*S,z+V*i+U*k)
 }
 const rim=(j,a,r=1)=>p(w*r*cos(TAU*j/n),h*r*sin(TAU*j/n),a*d)
 const inner=(j,a)=>p(open*cos(TAU*j/n)-w*.054,open*1.091*sin(TAU*j/n)+h*.097,a*d)
 const b=q.b
 const face=(a,b,c,d)=>q.b.quad(a,b,c,d,shell,M.METAL)
 for(let j=0;j<n;j++){
  const J=(j+1)%n,mat=l===2?M.CHROME:M.METAL
  for(let s of [-.5,.5]){
   const A=s>0?j:J,B=s>0?J:j
   const color=s>0?c:reverse
   if(open)b.quad(rim(A,s,.987),rim(B,s,.987),inner(B,s),inner(A,s),color,M.GLAZE)
   else b.tri(p(0,0,d*s),rim(A,s,.988),rim(B,s,.988),color,M.GLAZE)
   b.quad(rim(A,s*.944),rim(B,s*.944),rim(B,s,.987),rim(A,s,.987),bright,mat)
  }
  let steps=l===2?7:1
  for(let k=0;k<steps;k++){
   const a=-.472+.944*k/steps,b=a+.944/steps
   q.b.quad(rim(j,a),rim(J,a),rim(J,b),rim(j,b),tint(shell,k%2?.956:1.048),M.METAL)
  }
  if(open)b.quad(inner(J,-.5),inner(j,-.5),inner(j,.5),inner(J,.5),hole,M.METAL)
 }
}
function label(q,name,l,w=.348){
 // Small identifier let into the plinth at its lower edge.
 q.box(0,.021,0,w,.023,.211,0x7b7365,M.METAL)
 if(l!==2)return
 for(let i=0;i<3;i++)q.flat(0,.034,i*.031-.017,w*(i===2?.481:.714),.013,0xe5dbbd,M.METAL)
}
function seeds(b,[x,z,a,color,back,lean],l){
 const q=site(b,.157).sub(x,z,a)
 q.box(0,.006,0,.688,.024,.811,shell,M.METAL)
 disc(q,0,.903,0,.659,.916,.803,lean,.026,0,color,back,l,.258)
 label(q.sub(0,.593),'Semillas',l)
}
function cluster(b,[x,z,a],l){
 const q=site(b,.152).sub(x,z,a)
 q.pole(0,0,0,.023,.881,0x89847a,M.METAL,.858,22)
 disc(q,0,1.326,.012,.791,1.471,.414,.358,.171,.028,0x20aed5,0x249add,l)
 disc(q,-.89,3.179,-.226,.987,.442,.402,.599,-.852,-.327,lemon,0xa0cf30,l)
 disc(q,.839,2.782,-.042,.897,.462,.318,-.318,-1.412,.23,0x9c5034,0xf3edd2,l)
 disc(q,.203,4.031,-.192,.874,.476,.393,1.398,.03,-.539,0xf9f6eb,cream,l)
 disc(q,.289,3.164,.318,.572,.479,.477,-.031,-1.023,-.416,prism,0x22273b,l)
 if(l)for(let x of [-.279,.238])q.box(x,.107,.112,.044,.184,.042,bright,M.METAL)
 label(q.sub(0,.619),'Qualia',l,.421)
}
const studies=[
 // The first two stand together. The orange and blue markers are
 // staggered along the Quarry approach, separated by the drive.
 [13.434,109.591,-1.211,0x211f21,0xf0efeb,.244],
 [14.334,109.924,-1.221,0xe9eceb,0xe6e3db,-.176],
 [16.593,110.624,-1.093,0xa6b835,0x899e3b,-.217],
 [32.966,124.477,-.624,0xe44119,0xdd3413,.181],
 [43.911,139.306,-.918,0x34aecd,0x259ebd,.191]
]
export function markers(plan){
 for(let p of studies){
  let [x,z,a]=p
  plan.add(x,z,1.115,seeds,p)
  box(plan,site(null).sub(x,z,a),0,0,1.219,.801)
 }
 plan.add(2.373,7.462,2.117,cluster,[2.373,7.462,-2.741])
 box(plan,site(null).sub(2.373,7.462,-2.741),0,0,1.603,.948)
}
