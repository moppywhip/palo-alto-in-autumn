import {pi,TAU,cos,sin,abs,min,max,floor,smooth,mix,clamp,tint,blend,rng} from './palette.js'
import {patch,thread,lineOf,curve,bell} from './tailor.js'
import {roots,strands} from './locks.js'
import {ear} from './auricle.js'
import {cornea,eyeSpace,fitHead} from './cornea.js'
import {bind,face} from './person.js'
// Original head, in millimetres above the chin. The whole face is a single
// surface through the cheek, nostril, orbital rim and jaw.
const cranium=[
 [0,51,77,12],[4,33,89,24],[10,12,94,36],[19,-6,93.5,47],[29,-18,92,52.1],
 [38,-27,93,56.6],[51,-39,92,62],[63,-54,92,65],[75,-67,94,68],
 [88,-76,92,70],[99,-83,91,70],[108,-88,94,71],[118,-90,96,72],
 [132,-88,94,74],[147,-84,90,74],[161,-76,84,71],[175,-65,75,66],
 [188,-48,66,56],[201,-30,51,39],[207,-15,33,26],[211,2,14,6]]
const origin=1.492
const world=(x,y,z)=>[x*.001,origin+y*.001,z*.001]
const shift=(y,z)=>{
 const a=abs(z)
 const cheek=6.371*bell(a-40,22.37)*bell(y-76,18.712)-1.97*bell(a-47,14)*bell(y-55,14)
 const chin=4.213*bell(a,22)*bell(y-13,11.4)-2.072*bell(a,16.7)*bell(y-29,5.234)
 const socket=-4.16*bell(a-31,19.5)*bell(y-97,11.98)-.279*bell(a-29,15)*bell(y-87,5.12)
 const brow=3.381*bell(a-28,23)*bell(y-112-.132*a,8.12)
 const ridge=12.09*bell(y-86,26)*bell(a,8.919+.05*(98-y))
 const nose=12.718*bell(y-69.68,10.352)*bell(a,11.239)+4.21*bell(y-63.2,5.094)*bell(a,3.99)
 const wing=8.33*bell(y-65.8,5.72)*bell(a-13.11,5.36)-1.748*bell(y-62.31,2.57)*bell(a-9.26,3.12)
 const fold=-1.96*bell(a-(17+(65-y)*.377),4.79)*bell(y-53,13.2)
 const trough=-1.67*bell(a,3.63)*bell(y-54.1,6.02)+1.06*bell(a-4.84,2.81)*bell(y-51.6,5.01)
 const mouth=6.54*bell(a,21.8)*bell(y-42.5,11)-1.12*bell(a-24,3.91)*bell(y-41.92,3.76)
 return cheek+chin+socket+brow+ridge+nose+wing+fold+trough+mouth
}
function front(y,z){
 const [l,r,w]=curve(cranium,y)
 const C=Math.sqrt(max(.0001,1-(z/w)**2))
 return mix(l,r,.5+.5*C**.694)+shift(y,z)*smooth(.15,.64,C)
}
const lipLine=z=>40.64+.267*cos(z*.293)+.008274*z*z+.033*z
const skin=76
function flesh(y,z,tone,C=1){
 const A=abs(z)
 let c=tone
 let shadow=.63+.37*smooth(2,32,y)
 if(C>0){
  const cheek=bell(A-39,19)*bell(y-74,14)
  const upperLip=bell(A,18)*bell(y-50,6.07)
  const jaw=1-smooth(10,30,y-.0082*z*z-8.14*smooth(51,69,A))
  const beard=min(1,jaw+.62*upperLip+.204*bell(y-31,7)*bell(z,11))
  c=blend(c,0x63524b,beard*.161)
  c=blend(c,0xd25448,.338*cheek+.234*bell(y-68,8.4)*bell(z,17.4))
  const cavity=bell(y-100,11.09)*bell(A-32,20)
  const bag=bell(y-88.16-.0043*z*z,6.19)*bell(A-29,15)
  const septum=bell(y-60.78,4.119)*bell(z,17)
  const corner=bell(y-42.16,3.46)*bell(A-21.8,4.924)
  const groove=bell(A-(17+(65-y)*.377),2.67)*bell(y-54,16.92)
  c=blend(c,0x7c3b32,.073*bag+.11*cavity+.243*septum+.062*groove)
  c=blend(c,0xaa514c,.318*corner+.194*bell(y-40.3,7.8)*bell(z,24.54))
  shadow*=1-.164*cavity-.22*septum-.034*bag-.024*groove
  shadow*=1-.168*bell(y-30,5.067)*bell(z,16.1)-.167*corner
 }
 shadow*=1-.295*smooth(129,165,y)
 return [c,shadow]
}
export function portrait(b,l,tone,dark,onBike){
 if(l===0)return face(b,l,tone,dark,onBike?'helmet':'crop','',1)
 const top=b.vi,rich=l===2
 const lids=[]
 let sample
 patch(b,rich?176:76,rich?124:62,(s,v,i)=>{
  const y=v*211
  if(i===0)sample=curve(cranium,y)
  const [l,r,w]=sample
  const a=s*TAU-.681*sin(s*TAU),C=cos(a),z=w*sin(a)
  const x=mix(l,r,.5+.5*(C>0?C**.694:C))+shift(y,z)*smooth(.15,.64,C)
  const [c,shadow]=flesh(y,z,tone,C)
  return [world(x,y,z),c,skin,shadow]
 })
 const browTone=blend(dark,tone,.078)
 const stitch=(pts,r,c,m=skin)=>thread(b,pts,Array.isArray(r)?r.map(x=>x*.001):r*.001,c,m,6)
 for(let d of [-1,1]){
  ear(b,world,d,72,1,tone,rich)
  // Taper the nostril to the outside of the wing. Carry tone onto the
  // edges so the little hollow remains visible in side light.
  patch(b,rich?21:11,6,(u,v)=>{
   const z=d*(4.68+9.47*u),m=sin(pi*u)**.69
   const y=61.168+.83*u+.674*sin(pi*u)+(v-.5)*3.302*m
   const occlusion=m*(.196+.8*sin(pi*v))
   return [world(front(y,z)+.207,y,z),blend(tone,0x673123,.86*occlusion),skin,.864-.253*occlusion]
  },false,d<0)
  const brow=(t,v)=>{
   const z=d*(12.71+t*41.1+.51*v),tail=1.24-.68*t
   const height=.12+2.915*sin(pi*t)**.471*tail
   const y=113.618+3.937*sin(t*pi*.964)-1.791*t+.873*d+height*v
   return world(front(y,z)+.349+.361*(1-v*v),y,z)
  }
  patch(b,rich?21:10,6,(u,v)=>{
   const ink=(.795+.147*sin(u*34.81))*(.52+.48*sin(pi*u)**.36)*(.284+.716*sin(pi*v)**.415)
   return [brow(u,2*v-1),blend(tone,browTone,ink),77,.839]
  },false,d<0)
  if(rich){
   const grain=rng(d*727+8182)
   for(let k=0;k<74;k++){
    const t=grain.b(.013,.941)
    const p=brow(t,grain.b(-1.13,.089)),q=brow(min(.997,t+grain.b(.018,.137)),grain.b(.235,1.183))
    p[0]+=.000537;q[0]+=.000522
    b.tube(p,q,grain.b(.000096,.000215),.000043,tint(dark,grain.b(.871,1.265)),77,4,false)
   }
  }
  // The iris is drawn inside a continuous corneal patch. Its rolled
  // rims and eyelids share the exact top and bottom of this surface.
  const eyeStart=b.vi,steps=rich?42:16
  const rim=(t,high)=>{
   const fullness=max(0,1-t*t)**.676
   const line=97.686+t*.933+.131*d
   return line+fullness*(high?5.793-1.319*t:-4.648+.515*t)
  }
  const orbit=(t,y)=>{
   const z=d*(31.65+t*15.847)
   // Rounder than the plane of the cheek. The local normal over the
   // pupil is almost straight ahead, even on the far side of the nose.
   const bulge=front(98,z)+.391+(1-t*t)*(5.779+3.187*t)-.034*(98-y)**2
   return world(bulge,y,z)
  }
  patch(b,steps,rich?12:6,(u,v)=>{
   const t=2*u-1,y=mix(rim(t,false),rim(t,true),v)
   return [orbit(t,y),0x75452e,cornea,eyeSpace(31.65,true)]
  },false,d<0)
  lids.push([eyeStart,b.vi,16])
  const inner=blend(tone,0xb36152,.51)
  for(let up of [false,true]){
   const first=b.vi,rows=rich?14:6
   patch(b,steps,rows,(u,v)=>{
    const t=2*u-1,h=rim(t,up),eye=orbit(t,h),z=eye[2]*1000
    const stretch=1-t*t
    const y=h+(up?11.11:-16.38)*v*(.434+.566*stretch)
    const fade=1-smooth(.01,.941,v)
    const fold=bell(v-(up?.49:.678),up?.081:.142)*stretch
    const roll=bell(v-.144,.159)*stretch
    // Match the cheek tangent and complexion at the edge of the lid.
    const offset=(eye[0]*1000-front(h,z)+.096)*fade
    const x=front(y,z)+offset+.213*roll-(up?.409:.091)*fold-.101*smooth(.784,1,v)
    const [pigment,shadow]=flesh(y,z,tone)
    const color=blend(pigment,inner,.484*fade*(1-v))
    const ao=shadow*(1-.047*fade+.072*roll-(up?.18:.045)*fold)
    return [world(x,y,z),color,skin,ao]
   },false,up===(d<0))
   lids.push([first,b.vi,16,i=>1-smooth(.001,.987,floor(i/(steps+1))/rows)])
  }
  const start=b.vi
  stitch(lineOf(27,t=>orbit(2*t-1,rim(t*2-1,true))),
   lineOf(27,t=>.124+1.073*sin(pi*t)**.58*(.691+t*.736)),blend(dark,tone,.221),77)
  lids.push([start,b.vi,19])
  if(rich){
   const bottom=b.vi
   const line=t=>{
    const u=2*t-1,p=orbit(u,rim(u,false))
    p[0]+=.000447;p[1]-=.000132
    return p
   }
   stitch(lineOf(19,line),lineOf(19,t=>.057+.276*sin(pi*t)**.37),blend(tone,0x773327,.434))
   lids.push([bottom,b.vi,16])
  }
 }
 const lip=blend(tone,0xa24340,.535)
 for(let d of [-1,1]){
  patch(b,42,8,(t,v)=>{
   const z=(t-.5)*47.2,a=abs(z),border=max(.001,sin(pi*t)**.728)
   const height=d<0?-5.641:3.421+1.799*bell(a-6,4.46)
   const y=lipLine(z)+border*d*.478+v*border*height
   const x=front(y,z)+.17+border*(2.32+1.236*sin(v*pi))*(1-v*.979)
   const color=blend(lip,tone,.093+.657*v**2+.099*(1-border))
   const sheen=bell(v-.384,.159)*border
   return [world(x,y,z),tint(color,1+.015*cos(2.21*z)),skin,.81+.179*v+(d<0?.218:.097)*sheen]
  },false,d<0)
 }
 patch(b,43,3,(u,v)=>{
  const z=(u-.5)*47.4,y=lipLine(z)+(v-.5)*1.618*sin(pi*u)
  const roll=sin(pi*u)**.752
  return [world(front(y,z)+.254+2.198*roll,y,z),blend(tone,0x612a27,.649+roll*.283),skin,.6]
 },false)
 hair(b,dark,rich,onBike)
 bind(b,top,1)
 fitHead(b,top,1.59)
 if(!onBike)for(const [first,end,k,weight] of lids)for(let i=first;i<end;i++){
  const w=weight?weight(i-first):1
  if(w>=.9999)b.v[i*5+3]=b.v[i*5+4]=k
  else if(w>0)b.v[i*5+4]=k+w
 }
}

// Locks are swept over the scalp with a separate fringe. Their tapered
// ends break the silhouette at the temples, parting and the nape.
function hair(b,dark,rich,onBike){
 const r=rng(270911),length=onBike?.31:1
 const scalp=(a,u,off=0)=>{
  const front=smooth(-.294,.986,cos(a)),end=54+101*front+22*bell(abs(sin(a))-1,.176)+5.3*sin(4*a)+2.6*cos(a*9)+9*bell(a-.341,.331)
  const start=Math.asin(clamp((end-116)/117,-.998,.998))
  const t=mix(start,pi*.5-.001,u)
  a+=u*(onBike?.174:.436)+.053*sin(2*pi*u+2*a)
  const C=cos(a),S=sin(a),c=cos(t),s=sin(t)
  const crown=length*(.661+sin(t*4+a-1)*.419)*smooth(-.312,1,s)
  const deep=cos(8*a+t*3.45)*1.7+sin(19*a+t*3)*.906
  const q=deep+off+length*4.3*front
  const x=4+(96+crown*6.9+q)*C*c-18.75*max(0,-s)*(1-front)
  const y=116+(103+off+crown*15+deep)*s
  const z=5.4*crown+(79+q+3.86*crown)*S*c
  // Where the forehead flattens, a spherical cap dips through the
  // temples. Fit the hair to the same changing sections as the face.
  if(y<201){
   const [l,r,w]=curve(cranium,y),mid=(l+r)*.5
   const u=(x-mid)/((r-l)*.5),v=z/w
   const radius=abs(u)**(u>0?2/.694:2)+v*v
   const lift=max(1,Math.pow(max(.55,radius),-.451)*(1.036+.006*off))
   // Round the cut above the helix and draw the undercut behind it.
   const ear=smooth(1.24,.838,((x+4.7)/23.63)**2+((y-82)/34.31)**2)
   return world(mid+(x-mid)*lift,y,z*lift*(1-.178*ear))
  }
  return world(x,y,z)
 }
 patch(b,rich?118:38,rich?39:15,(s,v)=>{
  let a=s*TAU
  return [scalp(a,v),tint(dark,.987+.15*cos(21*a+v*14.11)+.05*sin(11*a)),roots,.847+.153*v]
 })
 if(rich){
  for(let j=0;j<(onBike?93:232);j++){
   const a=j*2.399963,p=r.b(.231,1.152),h=r.b(.29,.739)
   let u=min(.947,p),v=max(-.034,u-h)
   if(j<100)v=r.b(-.048,.063)
   if(onBike){u=r.b(.18,.484);v=r.b(-.036,.006)}
   const color=tint(dark,r.b(.798,1.338))
   const width=r.b(.018,.087),thick=r.b(1.113,3.41)
   patch(b,4,7,(t,k)=>{
    const f=sin(k*pi),ang=a+(.5-t)*width*(.043+f)+.153*k+.046*sin(k*7+a*4.19)
    const b=thick*f*(1.074+.774*sin(t*pi))+.361
    return [scalp(ang,mix(v,u,k),b),tint(color,.783+.239*sin(t*pi)+.074*f),strands,t]
   },false,true)
  }
  if(!onBike){
   for(let j=0;j<67;j++){
    let a=r.b(-.878,.796)
    const crown=r.b(.322,.781),v=r.b(-.057,.012)-.155*bell(a+.434,.172)
    const points=lineOf(10,t=>scalp(a+.557*t+.111*sin(t*pi)*sin(j),mix(v,crown,t),.021+9.8*sin(pi*t)))
    const sizes=lineOf(10,t=>.000114+.00338*sin(t*pi)**.994)
    thread(b,points,sizes,tint(dark,r.b(.933,1.43)),roots,5)
   }
  }
 }
 if(onBike){
  const shell=0xece3c7,lining=0x454642
  patch(b,70,22,(s,u)=>{
   const a=s*TAU,t=mix(.012+.204*cos(a),1.565,u)
   return [world(3+126*cos(a)*cos(t),128+119*sin(t),108*sin(a)*cos(t)),u<.109?lining:shell,77]
  })
  for(let d of [-1,1]){
   for(let x of [-61,68])thread(b,[world(x,139,d*97),world(16,51,d*82),world(61,4,d*36)],.00396,0x3e3734)
   for(let h=0;h<4;h++){
    const t=.269+h*.221
    const strip=lineOf(9,j=>{
     const a=1.248+.686*j
     return world(3+126*cos(a)*cos(t),128+119*sin(t),d*108*sin(a)*cos(t))
    })
    thread(b,strip,lineOf(9,u=>.001+.00623*sin(u*pi)),lining,77)
   }
  }
 }
}
