// Street portraits. Cross sections and feature offsets are millimetres.
// The same surface controls skin, lip margins, lids and the bridge of the
// glasses, so changes in cheek depth and brow shape leave no daylight.
import {M,TAU,pi,abs,sin,cos,max,min,sqrt,mix,smooth,tint,blend,rng} from './palette.js'
import {curve,patch,bell,lineOf,thread} from './tailor.js'
import {cornea,eyeSpace,fitHead} from './cornea.js'
import {ear} from './auricle.js'
import {hairStyle} from './locks.js'

const skin=76,fibre=77
const skull=[
 [0,50,77,14],[4,32,89,26],[12,11,96,38],[21,-8,96,49],[32,-19,95,57],
 [43,-29,96,61],[54,-44,94,64],[67,-57,94,67],[76,-68,93,69],
 [87,-78,92,73],[97,-84,92,73],[108,-88,93,73],[119,-91,95,74],
 [133,-91,94,75],[147,-87,91,75],[162,-79,86,72],[176,-67,76,67],
 [190,-52,64,56],[202,-33,48,39],[210,-15,36,24],[214,0,16,7],[215,5,8,2]
]
const stations=[0,3,7,11,16,19,23,27,31,34,36,38,40,42,45,47,49,52,55,58,60,62,64,66,69,72,75,79,83,87,90,93,96,98,100,102,105,108,111,114,118,123,128,135,142,151,160,169,177,184,192,199,205,210,214,215]
const middle=[0,9,19,32,40,47,59,64,70,77,86,96,104,114,125,142,159,174,189,203,211,215]

// Bones 16–19 move the eyes, lower lip and tied hair. The same slots
// drive the wheels and pedals on cyclists, whose features stay on bone 1.
function weight(b,i,k,p){
 const j=i*5
 b.v[j+3]=p>=1?k:1
 b.v[j+4]=p>=1||p<=0?b.v[j+3]:k+min(.9999,p)
}
function contours(seed,width){
 const r=rng(seed*3026+713),broad=smooth(.903,1.104,width)
 const age=seed===29||seed===56?1:r.b(.02,.63)
 const jaw=.867+.167*broad+r.b(-.073,.104),cheek=r.b(.656,1.364)
 const nose=r.b(.606,1.141),bridge=r.b(.655,1.186),wing=r.b(9.32,14.61)
 const brow=r.b(.77,1.48),chin=r.b(.427,1.75),depth=r.b(.945,1.052)
 const eyes=r.b(29.08,33.012),orbital=r.b(.73,1.196),cheekbone=r.b(39.2,45.3)
 const span=.956+.06*broad+r.b(-.052,.073),height=r.b(.954,1.067)
 const lipWidth=r.b(20.802,26.615),lipSize=r.b(.75,1.311)
 const smile=r.b(1.631,5.82),slant=r.b(-.59,1.55)
 const lip=z=>40.93+.244*cos(.296*z)+smile*(z/lipWidth)**2+.023*z
 const eyeSize=r.b(14.313,16.085),eyeLift=r.b(.883,1.061),tilt=r.b(-.31,.385)
 const arch=r.b(2.029,5.821),browHeight=r.b(113.683,117.168),browWidth=r.b(1.377,2.719)
 const iris=r.pick([0x63412b,0x514829,0x644532,0x5a5442,0x71452b,0x49382a,0x466378,0x526b5a])
 const ear=r.b(.919,1.05),puff=r.b(-2.684,3.281),noseHeight=r.b(-1.732,2.644),nasalWidth=r.b(8.65,11.838)
 const outline=skull.map(([y,l,h,w])=>[
  y,l,h*depth+chin*bell(y-11,13),w*span*mix(jaw,1,smooth(12,68,y))
 ])
 const chinHeight=1.611-.098*height
 const world=(x,y,z)=>[x*.001,chinHeight+y*.001*height,z*.001]
 const loc=(y,z,section,c)=>{
  const [rear,face]=section
  const base=mix(rear,face,.5+.5*(c>0?c**.716:c))
  if(c<.01||y>166)return base
  const a=abs(z)
  const malar=cheek*7.61*bell(a-cheekbone,21.15)*bell(y-76,18.2)
  const under=-2.07*bell(a-54,11)*bell(y-51,13)+puff*bell(a-32,21)*bell(y-52,23)
  const orbit=-4.51*orbital*bell(a-eyes,18.3)*bell(y-97,12.47)
  const supra=2.897*brow*bell(a-30,22)*bell(y-113-a*.099,9.13)
  const ridge=10.19*bridge*bell(y-83,24.5)*bell(a,9.38)
  const tip=13.67*nose*bell(y-68.54-noseHeight,9.88)*bell(a,nasalWidth+.68)
  const ala=7.16*bell(y-65.31,6.84)*bell(a-wing,6.67)
  const crease=-(.877+1.153*age)*bell(a-(16+(66-y)*.393),4.77)*bell(y-52,14)
  const bow=3.67*bell(a,lipWidth*1.09)*bell(y-42.56,9.612)-1.31*bell(a,3.79)*bell(y-54,7)
  const jaw=chin*2.92*bell(a,19)*bell(y-13,11.3)-1.621*bell(a,18)*bell(y-29,7.14)
  const temple=-age*(1.167*bell(y-87,4.37)*bell(a-eyes-2,16)+1.03*bell(y-64,19)*bell(a-49,11))
  return base+(temple+malar+under+orbit+supra+ridge+tip+ala+crease+bow+jaw)*smooth(.05,.659,c)
 }
 const front=(y,z)=>{
  const section=curve(outline,y)
  return loc(y,z,section,sqrt(max(.00001,1-(z/section[2])**2)))
 }
 return {r,age,lip,eyes,smile,arch,slant,tilt,browHeight,browWidth,eyeLift,eyeSize,iris,wing,span,lipWidth,lipSize,
  cheekbone,ear,outline,front,loc,world,chinHeight,height}
}

function faceSurface(s){
 const {b,level:c,tone,hair,extra,front,loc,outline,lip,lipWidth,world,eyes,age,cheekbone,wing}=s
 const sections=c===2?stations:c?middle:[0,24,65,88,123,162,195,215],cols=c===2?64:c?24:9
 let section,y
 const shadow=blend(tone,0x532820,.49),rouge=blend(tone,0xc85245,.637)
 const beard=extra==='beard',salt=age>.91
 // Concentrate more samples around the bridge and orbital rims.
 s.surface(cols,sections.length-1,17,(u,v,i,j)=>{
  if(i===0){y=sections[j];section=curve(outline,y)}
  const a=u*TAU-.584*sin(u*TAU),C=cos(a),z=sin(a)*section[2],A=abs(z)
  let x=loc(y,z,section,C),base=tone,ao=.669+.331*smooth(0,34,y)
  let jaw=smooth(57,22,y)*smooth(-.003,.862,C)
  if(C>0){
   const socket=bell(y-99,9.56)*bell(A-eyes,18.71)
   const cheek=bell(A-cheekbone,22.841)*bell(y-74.567,16.927)
   const mouth=bell(y-lip(z),6.18)*bell(A,lipWidth*1.04)
   const m=bell(y-65,9)*bell(z,17)
   base=blend(tone,rouge,.563*cheek+.347*m+.14*mouth)
   base=blend(base,shadow,.211*socket+.09*bell(A-eyes,19)*bell(y-87,5.1))
   ao*=1-.199*socket-.287*bell(y-61,5.434)*bell(z,17)-.104*bell(y-31,5.138)*bell(z,16)
   ao*=1-.206*mouth-.104*bell(y-43,6.2)*bell(A-lipWidth,4.5)
   if(salt)ao*=1-.199*bell(y-89,3.4)*bell(A-eyes,16)-.131*bell(A-54,8)*bell(y-97,7)-.109*bell(y-27,6.7)*bell(A-25,8)
   if(A<lipWidth+1.7)jaw=mix(jaw,smooth(lip(z)+2.2,lip(z)-1.9,y)*.91,smooth(lipWidth+2,lipWidth*.85,A))
  }
  if(beard&&y<94&&C>-.28){
   const rise=20.91+.0128*A*A+16*smooth(49,72,A)+1.63*sin(.473*z+.342*y)
   const mask=max(smooth(rise+7,rise-6,y),smooth(8.774,1.57,abs(y-51+14*(A/32)**2))*smooth(34,19,A))
   base=blend(base,hair,(.746+.078*sin(41.28*y+13.4*z))*mask);x+=1.618*mask
  }
  ao*=1-.184*smooth(129,159,y)
  return [world(x,y,z),tint(base,.998+.008*sin(29*z+37*y)),skin,ao,jaw]
 })
 if(c){
  for(let d of [-1,1]){
   const at=s.span*72*d
   const start=b.vi
   ear(b,world,d,at*d,s.ear,tone,c===2)
   for(let i=start;i<b.vi;i++)weight(b,i,1,0)
   if(c===1)continue
   // Sweep a crescent along the underside of each nasal wing.
   // Its edges sit tangent to the skin instead of standing proud.
   s.surface(11,4,1,(u,v)=>{
    const z=d*(wing-6.577+8.832*u),r=sin(pi*u)**.725
    const y=60.946-.191*u+1.216*r+3.038*(v-.5)*r
    const deep=r*(.155+.845*sin(pi*v))
    return [world(front(y,z)+.398,y,z),blend(tone,0x752f23,.808*deep),skin,.842-.25*deep]
   },false,d<0)
   if(salt){
    const fold=(z,y)=>world(front(y,z)+.376,y,z)
    for(let j=0;j<3;j++)s.sew(lineOf(11,t=>{
     let z=d*(42.3+t*15.7),y=95+(2-j*4.22)*t-j*1.164
     return fold(z,y)
    }),lineOf(11,t=>.067+.297*sin(t*pi)),blend(tone,0x50302a,.417),skin,4)
    for(let j=0;j<2;j++)s.sew(lineOf(17,t=>{
     const z=d*(t*41),y=127+j*7+1.238*sin(pi*t*1.854)
     return fold(z,y)
    }),lineOf(17,t=>.324-.224*t),blend(tone,0x544334,.317),skin,4)
   }
   if(extra==='earrings'){
    s.ell(world(1,61,at+d*6),4.1,4.2,4.9,0xc49445,M.METAL)
    s.ell(world(1,52,at+d*6),4.3,5.2,4.28,0xeadbc6,M.STONE)
   }
  }
 }
}


function expression(s){
 const {level,tone,hair,extra,age,iris,arch,eyeSize,eyeLift,eyes,slant,tilt,browHeight,browWidth,lipWidth,lipSize,front,world,lip}=s
 const fine=level===2,lash=blend(tone,tint(hair,.674),.836)
 const brow=blend(hair,0x382220,.38),eyelid=blend(tone,0xaa5740,.188)
 const lipTint=blend(tone,0xad423e,.468),smileLine=blend(tone,0x320e0c,.887)
 for(const d of [-1,1]){
  const row=t=>98+slant*t+d*tilt
  const hood=(u,upper)=>{
   const t=2*u-1,z=d*(eyes+t*eyeSize)
   const shape=max(0,1-t*t)**.672
   let y=row(t)+shape*eyeLift*(upper?5.943-1.062*t:-4.57+.452*t)
   return [z,y,shape,t]
  }
  const lens=(z,y,t)=>front(98,z)+.467+(5.627+3.556*t)*(1-t*t)-.033*(y-row(t))**2
  const pts=fine?28:10
  // Trace the visible part of the cornea directly between the lid edges.
  // This lets the eyelids close without a white sphere coming through.
  s.surface(pts,fine?9:3,16,(u,v)=>{
   const [z,high,,t]=hood(u,true),y=mix(hood(u,false)[1],high,v)
   return [world(lens(z,y,t),y,z),iris,cornea,eyeSpace(eyes),1]
  },false,d<0)
  if(fine){
   for(const up of [false,true]){
    s.surface(pts,10,16,(u,v)=>{
     const [z,edge,shape,t]=hood(u,up)
     const y=edge+(up?10.62:-14.236)*v*(.389+.611*shape)
     const fade=1-smooth(.012,.93,v)
     const roll=bell(v-.174,.16)*shape,fold=bell(v-(up?.56:.682),up?.104:.139)*shape
     const x=front(y,z)+(lens(z,edge,t)+.148-front(edge,z))*fade
      +.171*roll-(up?.412:.068)*fold-.121*smooth(.739,1,v)
     const blush=bell(abs(z)-s.cheekbone,22.841)*bell(y-74.567,16.927)
     const color=blend(eyelid,blend(tone,0xc85245,.359*blush),.186+.804*v)
     const shade=bell(y-99,9.6)*bell(abs(z)-eyes,19)
     const ao=1-.201*shade-.014*fade+.116*roll-(up?.188:.021)*fold
     return [world(x,y,z),color,skin,ao,fade]
    },false,(d<0)===up)
   }
  }
  const lashPoints=fine?17:7
  s.joint(19,()=>s.sew(lineOf(lashPoints,t=>{
   const [z,y,height,q]=hood(t,true)
   return world(lens(z,y,q)+.538,y+.224,z)
  }),lineOf(lashPoints,t=>.152+1.041*sin(pi*t)**.514*(.641+.789*t)),lash,skin,5))
  if(fine){
   // Tapered outside corner, a few lashes and a fine, warm waterline.
   // Weight to the closed lid so the two edges still meet at a blink.
   s.joint(16,()=>{
    const line=(u,dy)=>{
     const [z,y,,t]=hood(u,false)
     return world(lens(z,y,t)+.397,y+dy,z)
    }
    s.sew(lineOf(17,u=>line(u,-.199)),lineOf(17,u=>.042+.31*sin(pi*u)**.49),blend(eyelid,0x9a4839,.31),skin,4)
    s.sew(lineOf(9,u=>line(.614+.376*u,-.077)),lineOf(9,u=>.067+.224*sin(pi*u)**.53),blend(eyelid,lash,.557),skin,4)
   })
   s.joint(19,()=>{
    for(let j=0;j<7;j++){
     const u=.621+.0531*j,[z,y,,t]=hood(u,true),x=lens(z,y,t)+.524
     s.sew(lineOf(4,r=>world(x+1.923*r-(1.823+.177*j)*r*r,y+.597*r+1.955*r*r,z+d*(.983+.213*j)*r)),
      [.381,.329,.177,.036],lash,77,4)
    }
   })
  }
  const archSpan=42.61*eyeSize/15.17
  const archAt=u=>[d*(eyes-archSpan*.433+u*archSpan),browHeight+arch*sin(pi*u)-2.486*u+tilt*d*3.68]
  s.surface(fine?12:6,fine?4:2,1,(u,v)=>{
   const [z,c]=archAt(u),y=c+browWidth*(2*v-1)*(.29+.761*sin(pi*u)**.561)*(1.297-.549*u)
   return [world(front(y,z)+1.02+.208*sin(v*pi),y,z),blend(brow,tone,.071+.194*(1-sin(pi*u))+.372*(1-sin(pi*v)**.58)),fibre,.88]
  },false,d<0)
  if(fine)for(let j=0;j<25;j++){
   const t=j/27,[z,y]=archAt(t),[w,r]=archAt(t+.058+.024*sin(21*j))
   const h=y-browWidth*(.816+.321*cos(j*7)),k=r+browWidth*(1.081-.41*t+.292*sin(j*5.6))
   s.sew([world(front(h,z)+1.316,h,z),world(front(k,w)+1.35,k,w)],[.179,.048],tint(brow,.84),fibre,4)
  }
 }
 for(let side of [-1,1]){
  // A dark seam spans the small opening as the lower lip follows the jaw.
  const h=side<0
  s.surface(fine?24:10,fine?5:2,17,(u,v)=>{
   const z=(2*u-1)*lipWidth,p=lip(z),edge=sin(pi*u)**.646
   const cupid=3.401+1.826*bell(abs(z)-6,4.51)
   const y=p+side*(.367+lipSize*(h?5.436:cupid)*v)*edge
   const plump=2.598*(1-v*v)+.697*sin(pi*v)
   const color=blend(tint(lipTint,h?1.028:.937),tone,.028+.685*v*v)
   return [world(front(y,z)+.314+plump*edge,y,z),color,skin,.801+.161*sin(pi*v*.733)+(h?.175:.045)*bell(v-.364,.195)*edge,h?mix(.17+.82*edge,.99,v):0]
  },false,h)
 }
 // A narrow sliver of enamel under the upper lip is concealed at rest.
 // Let the jaw open the centre more than the two anchored corners.
 s.surface(fine?24:10,fine?10:3,17,(u,v)=>{
  const z=(2*u-1)*lipWidth,p=lip(z),edge=sin(pi*u)**.646
  const y=p+(2*v-1)*1.461*edge
  const tooth=fine?bell(v-.725,.113)*smooth(.396,.92,edge):0
  const color=blend(smileLine,0xe8d4c2,.824*tooth)
  return [world(front(p,z)+.232+2.215*edge,y,z),color,skin,.736+.124*tooth,(1-v)*(.17+.82*edge)]
 },false)
}

function fittings(s){
 const {b,id,level,hair,tone,world,extra,span,r}=s,fine=level===2
 const dark=0x251c1c
 if(extra==='phones'){
  for(let d of [-1,1]){
   s.ell(world(-1,81,span*87*d),39,42,19,dark,M.MATTE)
   if(fine){
    s.ell(world(-1,82,span*97*d),34.6,37,14,0x494847,M.METAL)
    s.ell(world(-1,82,span*100*d),31,34,13,0x302f2f,M.MATTE)
   }
  }
  const band=(u,v)=>world(20*(.5-v),92+153*sin(pi*u),span*97.31*cos(pi*u))
  for(let t of [0,1])s.sew(lineOf(fine?22:9,u=>band(u,t)),5.141,dark,fibre)
  s.surface(fine?22:9,1,1,(u,v)=>[band(u,v),dark,fibre],false)
 }
 if(extra==='shades'||extra==='glasses'){
  const shades=extra==='shades',color=shades?0x242026:r.pick([0x713a21,0x242226,0x49423d,0x946333,0x43251d])
  const curve=shades?.793:r.b(.584,1.011),square=a=>Math.sign(a)*abs(a)**curve
  const h=shades?21.7:r.b(14.024,20.351),w=shades?28.078:r.b(23.294,26.918)
  const thick=shades?2.089:r.b(.916,1.791),m=shades?M.MATTE:M.METAL
  const center=s.eyes+1.975
  for(let d of [-1,1]){
   const at=(u,p=1)=>{
    const z=square(cos(u*TAU)),y=square(sin(u*TAU))
    return world(109.641-z*p*8.09-p*p*1.261,98+h*y*p+1.157*z,d*(center+w*z*p+1.296*y*p))
   }
   const n=fine?28:12
   s.sew(lineOf(n,(_,i)=>at(i/n)),thick,color,m,5,true)
   if(shades)s.surface(n,4,1,(u,v)=>[at(u,v),blend(0x292430,0x48413f,.5+.5*sin(u*TAU)*v),M.MATTE],true,d<0)
   s.sew([at(.064),world(93,106,d*70*span),world(9,104,d*82*span),world(-16,89,d*80*span)],thick*1.115,color,m)
   if(fine){
    s.ell(world(95.4,106,d*68*span),2.1,1.272,1.56,0xb39866,M.METAL)
    s.ell(world(106,93,d*11),3.257,5.12,1.535,blend(tone,0xfbe0bc,.414))
   }
  }
  s.sew(lineOf(fine?8:4,u=>world(116.8+2.071*sin(u*pi),101.76+4.467*sin(u*pi),(2*u-1)*(center-w+.39))),thick,color,m)
 }
}

export function streetFace(b,level,tone,hair,cut,extra,width,id){
 const start=b.vi
 const moving=level===2&&cut!=='helmet'
 const s={b,level,tone,hair,cut,extra,width,id,...contours(id,width)}
 const rigid=(i)=>{for(;i<b.vi;i++)weight(b,i,1,0)}
 s.joint=(k,fn)=>{
  const i=b.vi;fn()
  if(moving)for(let j=i;j<b.vi;j++)weight(b,j,k,1)
 }
 s.sew=(pts,r,c,m=skin,n=5,closed=false)=>{
  const i=b.vi
  thread(b,pts,Array.isArray(r)?r.map(u=>u*.001):r*.001,c,m,n,closed)
  rigid(i)
 }
 s.ell=(p,x,y,z,c,m=skin,n=level===2?10:7,k=level===2?7:4)=>{
  const i=b.vi
  b.ball(p,x*.001,y*.001,z*.001,c,m,n,k)
  rigid(i)
 }
 s.surface=(cols,rows,k,fn,closed=true,flip=false)=>{
  const base=b.vi,parts=[]
  patch(b,cols,rows,(...args)=>{
   const v=fn(...args)
   parts.push(v[4]??0);return v
  },closed,flip)
  for(let i=base;i<b.vi;i++)weight(b,i,k,moving?parts[i-base]:0)
 }
 faceSurface(s)
 if(level)expression(s)
 hairStyle(s)
 if(level)fittings(s)
 fitHead(b,start,1.611)
}
