import {M,pi,TAU,cos,sin,abs,min,max,floor,smooth,mix,clamp,tint,blend,rng} from './palette.js'
import {patch,thread,lineOf,curve,bell} from './tailor.js'
import {bind,face} from './person.js'
// Original head, in millimetres above the chin. The whole face is a single
// surface through the cheek, nostril, orbital rim and jaw.
const cranium=[
 [0,56,74,13],[4,36,87,24],[10,19,94,36],[19,-1,95,49],[29,-14,96,56],
 [38,-22,97,59],[51,-33,95,64],[63,-52,95,66],[75,-65,94,69],
 [88,-75,94,72],[99,-83,94,72],[108,-88,95,72],[118,-90,96,73],
 [132,-88,94,74],[147,-84,90,74],[161,-76,84,71],[175,-65,75,66],
 [188,-48,66,56],[201,-30,51,39],[207,-15,33,26],[211,2,14,6]]
const origin=1.492
const world=(x,y,z)=>[x*.001,origin+y*.001,z*.001]
const shift=(y,z)=>{
 const a=abs(z)
 const cheek=6.8*bell(a-42,19)*bell(y-77,14)
 const chin=3*bell(a,18)*bell(y-13,8)
 const socket=-6.1*bell(a-31,17)*bell(y-97,9)
 const brow=3.4*bell(a-28,23)*bell(y-110-.102*a,7)
 const nose=12.7*bell(y-83,21)*bell(a,8.7)+17.24*bell(y-68,7.77)*bell(a,9.64)
 const wing=8.61*bell(y-65,5.9)*bell(a-12,6.4)
 const fold=-2.13*bell(a-(14+(65-y)*.351),4.43)*bell(y-52,15)
 const trough=-1.38*bell(a,3.23)*bell(y-56,7)
 const mouth=3.14*bell(a,23)*bell(y-41.5,8)
 return cheek+chin+socket+brow+nose+wing+fold+trough+mouth
}
function front(y,z){
 const [l,r,w]=curve(cranium,y)
 const C=Math.sqrt(max(.0001,1-(z/w)**2))
 return mix(l,r,.5+.5*C**.694)+shift(y,z)*smooth(.15,.64,C)
}
const lipLine=z=>40.75+.293*cos(z*.246)+.0037*z*z
const skin=76,warm=0xc97855
export function portrait(b,l,tone,dark,onBike){
 if(l===0)return face(b,l,tone,dark,onBike?'helmet':'crop','',1)
 const top=b.vi,rich=l===2
 const lids=[]
 let sample
 patch(b,rich?176:76,rich?124:62,(s,v,i)=>{
  const y=v*211
  if(i===0)sample=curve(cranium,y)
  const [l,r,w]=sample
  const a=s*TAU-.681*sin(s*TAU),C=cos(a),S=sin(a),z=w*S,A=abs(z)
  const x=mix(l,r,.5+.5*(C>0?C**.694:C))+shift(y,z)*smooth(.15,.64,C)
  const vline=39+z*z*.0034
  let c=tone
  let shadow=.7+.3*smooth(4,46,y)
  if(C>0){
   const h=bell(A-42,18)*bell(y-72,16)
   const chin=(1-smooth(20,35,y)+.39*bell(y-vline,13)*bell(A,41))
   c=blend(c,0x5f5650,min(1,chin)*.227)
   c=blend(c,0xd87655,.246*h+.122*bell(y-67,6)*bell(z,17))
   shadow*=1-.312*bell(y-99,10.2)*bell(A-33,17)-.183*bell(y-60,4.8)*bell(z,16)
   shadow*=1-.126*bell(y-31,5.7)*bell(z,15)
  }
  shadow*=1-.224*smooth(132,176,y)
  return [world(x,y,z),tint(c,.989+.018*sin(15*y+23*z)),skin,shadow]
 })
 let browTone=blend(dark,tone,.078)
 const stitch=(pts,r,c,m=skin)=>thread(b,pts,Array.isArray(r)?r.map(x=>x*.001):r*.001,c,m,6)
 const ball=(p,x,y,z,c,m=skin,n=11)=>b.ball(p,x*.001,y*.001,z*.001,c,m,n,7)
 for(let d of [-1,1]){
  // Rolled ear rim, concha and inner folds.
  ball(world(-2,82,d*72),14,26.7,11,tone)
  ball(world(-.8,85,d*78),9.9,17.1,6.05,blend(tone,0x682e24,.44))
  stitch(lineOf(15,t=>world(12*cos(t*4.82-.821)-3,85+21.4*sin(t*4.82-.821),d*(80.2+1.55*sin(t*4.82)))),2.34,blend(tone,0xe7ab85,.43))
  stitch(lineOf(9,t=>world(5*cos(t*4.16-.124)-3,86+13.8*sin(t*4.16-.124),d*83.24)),1.92,tone)
  // Tapered alar shadow, brow arch and lower lid.
  const z0=d*9
  ball(world(front(62,z0),62,z0),1.62,1.31,3.45,0x4c2a21)
  const brow=t=>{
   const z=d*(13+t*39),y=109.67+3.59*sin(t*pi*.98)-1.33*t+.46*d
   return world(front(y,z)+.76,y,z)
  }
  stitch(lineOf(19,brow),lineOf(19,t=>.262+2.137*Math.pow(sin(t*pi),.354)*(1.16-.639*t)),browTone,77)
  if(rich)for(let k=0;k<27;k++){
   const p=k/28,x=brow(p),Y=brow(p+.076)
   x[0]+=.0017;x[1]-=.001274
   Y[0]+=.00173;Y[1]+=.0021-.0022*p
   b.tube(x,Y,.000466,.000081,dark,77,4,false)
  }
  const eyeStart=b.vi
  const eye=(t,v)=>{
   const z=31.65+t*14.35,y=97.8+.737*t+(v>0?3.84:3.12)*v*(1-.127*t)*Math.pow(max(0,1-t*t),.89)
   return world(front(y,z)+1.491+(1-t*t)*3.71*(1-.384*v*v),y,d*z)
  }
  patch(b,rich?22:10,7,(u,v)=>{
   const t=u*2-1,h=2*v-1
   return [eye(t,h),blend(0xdbcfc0,0x9b7566,min(1,.49*h*h+.57*t*t)),skin,.912]
  },false,d<0)
  let eyeball=eye(-.074,0)
  ball(eyeball,1.06,4.074,4.432,0x312822,77,16)
  ball([eyeball[0]+.00026,eyeball[1]-.00045,eyeball[2]],1.15,3.137,3.821,0x623928,77,16)
  ball([eyeball[0]+.00067,eyeball[1]+.00034,eyeball[2]],1.091,2.76,2.526,0x191a18,77,12)
  ball([eyeball[0]+.001815,eyeball[1]+.001538,eyeball[2]+.00167],.516,.803,.702,0xfffee8,0,7)
  const rim=blend(tone,0x7c443b,.44)
  stitch(lineOf(15,t=>eye(2*t-1,-1)),.63,rim)
  const lashStart=b.vi
  stitch(lineOf(19,t=>eye(2*t-1,1)),lineOf(19,t=>.521+.598*sin(pi*t)),0x42302a,77)
  lids.push([eyeStart,lashStart,16],[lashStart,b.vi,19])
  stitch(lineOf(15,t=>{
   let p=eye(t*1.914-.964,1.728)
   p[0]+=.000341;p[1]+=.00247
   return p
  }),.572,rim)
 }
 const lip=blend(tone,0xa04743,.496)
 for(let d of [-1,1]){
  patch(b,36,8,(t,v)=>{
   let z=46*(t-.5)
   let fade=max(.004,sin(pi*t)**.827),a=abs(z)
   let y=lipLine(z)+v*fade*(d<0?-4.991:3.75+1.287*bell(a-6,5.12))
   let x=front(y,z)+.314+fade*(1.436+1.117*sin(v*pi))*(1-v*.859)
   return [world(x,y,z),blend(lip,tone,.095+.465*v*v),skin,d>0?.901:1.045]
  },false,d<0)
 }
 stitch(lineOf(25,t=>{
  const z=45.7*(t-.5),y=lipLine(z)
  return world(front(y,z)+.621+sin(t*pi)*1.481,y,z)
 }),lineOf(25,t=>.262+.503*sin(t*pi)),0x62342c)
 hair(b,dark,rich,onBike)
 bind(b,top,1)
 if(!onBike)for(let [first,end,k] of lids)for(let i=first;i<end;i++)b.v[i*5+3]=b.v[i*5+4]=k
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
   return world(mid+(x-mid)*lift,y,z*lift)
  }
  return world(x,y,z)
 }
 patch(b,rich?118:38,rich?39:15,(s,v)=>{
  let a=s*TAU
  return [scalp(a,v),tint(dark,.987+.15*cos(21*a+v*14.11)+.05*sin(11*a)),77,.847+.153*v]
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
    const f=sin(k*pi),ang=a+(.5-t)*width*(.13+f)+.153*k+.046*sin(k*7+a*4.19)
    const b=thick*f*(1.074+.774*sin(t*pi))+.361
    return [scalp(ang,mix(v,u,k),b),tint(color,.836+.274*sin(t*pi)),77,.817+.182*f]
   },false,true)
  }
  if(!onBike){
   for(let j=0;j<67;j++){
    let a=r.b(-.878,.796)
    const crown=r.b(.322,.781),v=r.b(-.057,.012)-.155*bell(a+.434,.172)
    const points=lineOf(10,t=>scalp(a+.557*t+.111*sin(t*pi)*sin(j),mix(v,crown,t),.021+9.8*sin(pi*t)))
    const sizes=lineOf(10,t=>.000372+.00367*sin(t*pi)**.741)
    thread(b,points,sizes,tint(dark,r.b(.933,1.5)),77,5)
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
