// Hair follows the same sections as the underlying head. Tufts overlap
// the continuous underlayer so the silhouette stays intact at a distance.
import {TAU,pi,cos,sin,smooth,abs,clamp,tint,blend,max,min,sqrt,mix,rng} from './palette.js'
import {lineOf,bell,curve} from './tailor.js'
// Dedicated materials for the underlayer and individual ribbons. Along
// a ribbon the fourth colour byte is the coordinate across its width,
// independent of the two joint indices that move it with the head.
export const roots=147-256,strands=148-256

export function hairStyle(s){
 const fibre=roots
 const {b,level,cut,extra,id,span,outline,hair,world}=s
 const r=rng(3426*id+89),near=level===2
 const tied=cut==='pony'||cut==='ponytail'||extra==='ponytail',twist=cut==='bun',wave=cut==='bob',curl=cut==='curls'
 const covered=cut==='cap'||cut==='knit'||cut==='helmet'
 const part=r.b(-.551,.569),sweep=part<0?1:-1
 const lift=curl?r.b(12.5,20.65):wave?r.b(7,10.72):covered?1:twist||tied?3:r.b(3.43,8.95)
 const fringe=wave?11.28:r.b(2.44,16.22)
 const crop=cut==='crop',parted=crop&&id%4===0,loose=wave||parted
 const crown=r.b(143,163)+(id===29||id===56?8:0)
 function line(a){
  const t=cos(a)
  const side=bell(t-.19,.115)*(tied?8:19)+bell(t-.49,.195)*(loose?4:9)
  const high=crown-(parted?17:7)*sin(3*a-3*part)-fringe*bell(sin(a)-part-.459*sweep,.52)+1.69*sin(a*11)+1.734*cos(a*23+part)
  return mix(mix(wave?57:38,111,smooth(-.66,-.051,t)),high,smooth(.061,.734,t))-side
 }
 function shell(a,u,add=0){
  const h=line(a),v=sin(u*pi*.4985),y=h+(214.816-h)*v
  const section=curve(outline,y),C=cos(a),S=sin(a)
  const fullness=lift*(.852+.544*C)+fringe*.431*smooth(.223,.847,C)
  const push=(1.74+add+fullness*(.318+.716*smooth(.004,.312,u)))
  // Fade the radial offset into the top padding as the lines converge.
  const d=push*sqrt(max(0,1-v*v))+4.1*bell(y-197,16)*smooth(.22,.62,u)
  const X=s.loc(y,S*section[2],section,C)+d*C
  const Y=y+mix(push,1.74+lift+add,smooth(.521,.988,u))*smooth(129,213.9,y)*(.084+.916*smooth(0,.551,u))
  return [X,Y,S*(section[2]+d)]
 }
 const point=(a,v,d=0)=>world(...shell(a,v,d))
 s.surface(near?54:level?24:11,near?14:level?7:4,1,(u,v)=>{
  const a=u*TAU,z=shell(a,v)
  const highlight=.931+.121*sin(a*16+v*4)*cos(a*7+v*5)+.093*v
  return [world(...z),tint(hair,highlight),fibre,.619+.36*smooth(-.064,.149,v)]
 })
 s.ell(world(6,211+lift,0),16,7,18,hair,fibre,8,3)
 if(near&&!covered&&!curl){
  // Curved, individually tapered ribbons. The fractional lengths give
  // separate wisps around the temple, the part and the nape.
  const count=wave?58:twist||tied?51:64
  for(let i=0;i<count;i++){
   const a=TAU*(i+r())/count,C=cos(a),d=sin(a-part)>0?1:-1
   const width=r.b(.054,.153),twirl=twist||tied?r.b(.237,.463)*d:-r.b(.22,.681)*d
   const rise=r.b(1.733,5.845),root=r.b(.416,1.04)
   const length=r.b(-.042,.054)
   const color=tint(hair,r.b(.764,1.235))
   s.surface(3,7,1,(u,v)=>{
    const c=sin(v*pi)**.65
    const k=mix(length,min(.96,root),v)
    const h=a+twirl*(v-.242)+(.258*part+.13*sweep)*c
    const A=h+width*(u-.5)*(.069+1.009*c)
    const t=point(A,k,c*(rise+1.559*sin(pi*u))+.212)
    return [t,tint(color,.799+.235*sin(pi*u)+.057*c),strands,u]
   },false)
  }
 }
 if(near&&!covered&&!curl){
  const fly=rng(id*4427)
  const k=loose?113:91
  const tangle=parted?1.772:wave?.923:1
  for(let j=0;j<k;j++){
   const a=(j+fly())/k*3.57-1.785
   const d=sin(a-part)>0?1:-1
   const span=fly.b(.019,.078)*tangle,L=fly.b(.097,.468)
   const drop=fly.b(.018,.094)*(loose?1.57:.87),offset=fly.b(.758,3.33)
   const arc=fly.b(.008,.051),c=tint(hair,fly.b(.851,1.369))
   s.surface(2,6,1,(u,v)=>{
    const w=.027+.861*sin(pi*v)**.904
    const curve=(twist||tied?.73:-1)*d*tangle
    const ang=a+curve*(v*L*.692+arc*sin(pi*v))+span*(u-.5)*w
    const p=point(ang,mix(-drop,L,v),.116+w*(offset+.946*sin(pi*u)))
    return [p,tint(c,.874+.15*sin(pi*u)),strands,u]
   },false)
  }
 }
 if(curl){
  const phase=r.b(0,TAU),radius=r.b(14.12,19.33)*(id===33?1.125:id===25?.952:.827)
  const rows=near?4:level?3:1
  for(let j=0;j<rows;j++){
   const v=.041+.797*j/rows,n=near?23-j*3:level?12-j*2:7
   for(let i=0;i<n;i++){
    const a=phase+TAU*(i+r.b(-.448,.436))/n+j*.511
    let [x,y,z]=shell(a,v+r.b(-.091,.116),r.b(.441,4.76))
    const g=radius*r.b(.656,1.172),color=tint(hair,r.b(.832,1.33))
    s.ell(world(x,y,z),g,g*1.046,g*.979,color,fibre,near?7:5,near?4:3)
    if(near){
     // Winding wisps trace changing axes. All the roots enter the cap.
     const q=r.b(0,TAU),ang=a+r.b(-.802,.812),C=cos(ang),S=sin(ang)
     const turn=r.b(1.36,2.63),bend=r.b(-.73,.82)
     s.surface(3,12,1,(u,v)=>{
      const A=q+TAU*turn*v,p=sin(v*pi)
      const w=(u-.5)*.389*p,r=sin(A)*.616+.421*bend+sin(6*v)*.27+w
      const l=p*(1.114+.277*cos(A)+.168*sin(pi*u))-.162
      const X=x+g*(l*C-r*S),Y=y+g*(v*2.138-1.206+.441*cos(A)+w*.7),Z=z+g*(l*S+r*C)
      return [world(X,Y,Z),tint(color,.894+.225*sin(pi*u)+.107*p),strands,u]
     },false)
    }
   }
  }
 }
 if(twist||tied){
  const base=twist?186:cut==='pony'?157:117,tail=cut==='pony'?146:226
  const pos=twist?-72:cut==='pony'?-92:-97
  if(twist){
   s.ell(world(pos,base,0),45,42,46,hair,fibre,near?16:9,near?9:5)
   if(near)for(let i=0;i<8;i++){
    let u=i/8
    s.sew(lineOf(12,t=>{
     let a=t*TAU
     let radius=36+10*cos((u-.5)*pi)
     return world(pos+52*(u-.5)+8*cos(a),base+sin(a)*radius*.902,cos(a)*radius)
    }),5.91,tint(hair,r.b(.79,1.27)),fibre,5)
   }
  }else{
   const sweep=r.b(-16,16)
   s.ell(world(pos,base-3,0),22.04,25.01,28.371,0x362829,fibre)
   const back=u=>pos-32*sin(u*.579*pi)-9*sin(5.173*u)
   const w=u=>(18+19*sin((u+.046)*pi)**2)*(1-u**5)
   const tip=(q,u,add)=>world(back(u)+cos(q)*(w(u)*.69+add),base+5-u*tail,sin(q)*(w(u)+add)+sweep*sin(u*pi))
   const taper=u=>smooth(.047,.846,u)
   s.surface(near?24:level?11:7,near?15:level?8:4,18,(u,v)=>{
    let h=v*.991,q=TAU*u+.719*sin(2*v)
    return [tip(q,h,2.453*sin(7*q+v*5.2)),tint(hair,1+.188*sin(q*9)),fibre,.903,taper(v)]
   },true,true)
   if(near)for(let i=0;i<12;i++){
    const a=r.b(0,TAU),w=r.b(.893,.997),d=r.b(-.51,.51),c=tint(hair,r.b(.89,1.328))
    s.surface(2,10,18,(u,v)=>[tip(a+.445*(u-.5)+d*v,v*w,1.239+3.222*sin(pi*u)*sin(pi*v)),c,strands,u,taper(v)],false,true)
   }
  }
 }
 if(wave){
  const length=id===34?38:r.b(61,142),width=r.b(6.2,19.8),wave=r.b(-2.2,2.2)
  const at=(a,v,h=0)=>{
   const o=sin(3.73*a+4.237*v+wave)
   const twist=cos(a*19+v*3.74+wave)
   const X=107+v*18+o*width*.667+h+twist*3.274
   const Z=89+v*23.89+width*o*.517+h+twist*4.082
   return world(cos(a)*X-12-32*v,152-v*(152+length+9*o+4*twist),sin(a)*Z)
  }
  const begin=r.b(.627,1.093)
  const angle=u=>mix(begin,TAU-begin,u)
  s.surface(near?52:level?19:8,near?14:level?7:3,1,(u,v)=>{
   const a=angle(u)
   return [at(a,v,-13*(1-smooth(.037,.298,v))),tint(hair,.953+.17*sin(19*a+5*v)),fibre,.948]
  },false,true)
  for(let d of [0,1])s.surface(near?8:4,near?13:5,1,(u,v)=>{
   const a=angle(d+(1-d*2)*u*.083)
   return [at(a,v,-14*(1-smooth(.01,.297,v))-22*u-.3),tint(hair,.876),fibre,.928]
  },false,d===0)
  if(near)for(let j=0;j<38;j++){
   const k=angle((j+r())/38),flow=r.b(-.196,.196),l=r.b(.895,1.078),c=tint(hair,r.b(.787,1.239))
   s.surface(2,10,1,(u,v)=>{
    let a=k+flow*sin(v*pi)+.184*(u-.5)*(1-v**4)
    return [at(a,l*v,-10*(1-smooth(.001,.3,v))+5.59*sin(pi*u)*sin(pi*v)),c,strands,u]
   },false,true)
  }
 }
 if(covered)hat(s)
}


function hat(s){
 const fibre=77
 const {level,id,cut,world,span}=s,near=level===2
 const helmet=cut==='helmet',knit=cut==='knit',hat=!helmet&&!knit
 const c=helmet?[0x325967,0xc4c5bf,0x323743,0x9e342d][id===65?2:id-40]:knit?(id===27?0x613e2a:0x674042):id===38?0x415e5b:id===45?0x2c2828:0x243854
 const trim=tint(c,1.302)
 const at=(a,v,d=0)=>{
  const q=v*1.567,C=cos(a),S=sin(a),b=cos(q)
  if(helmet)return world(-13+C*(124+d-9*C)*b,126+21*C+(126-19*C+d)*sin(q),S*(104+d)*span*b)
  const r=(knit?99:103)+d
  const k=knit?sin(q*1.43)*13.34:bell(v-.283,.301)*4.132
  return world(C*(r+k)*b,129+(knit?3:9)*C+(knit?119:102)*sin(q),S*(r-12+k)*b*span)
 }
 s.surface(near?42:level?19:10,near?11:level?7:4,1,(u,v)=>{
  const a=u*TAU,o=knit?cos(a*21):cos(a*6)
  return [at(a,v,o*(knit?1:1.28)),tint(c,.949+.095*o),fibre,.922+.077*v]
 })
 if(hat||knit){
  s.surface(near?42:level?18:10,near?6:2,1,(u,v)=>[at(TAU*u,v*(knit?.213:.047)-.017,knit?5+.653*cos(u*TAU*21):2),tint(c,.93+.092*sin(v*pi)),fibre])
  if(knit&&near)for(let j=0;j<54;j++){
   const a=TAU*j/54
   s.sew([at(a,0,6.085),at(a,.188,6.208)],.97,tint(c,1.17),fibre,4)
  }
  if(hat){
   const bill=(u,v,d)=>{
    const k=u*2-1
    return world(56+v*(103-33*k*k),139-14*k*k-5*v+d,85.9*k*(1-.192*v*v))
   }
   for(let j=0;j<2;j++)s.surface(near?20:level?11:6,near?5:2,1,(u,v)=>[bill(u,v,3*j),j?c:tint(c,.658),fibre],false,!!j)
   if(level){
    s.sew(lineOf(near?18:9,u=>bill(u,1,1.53)),1.889,tint(c,1.091),fibre)
    s.ell(world(0,231,0),7.1,4.3,7.3,c,fibre)
    if(near){
     for(let j=0;j<6;j++)s.sew(lineOf(10,t=>at(TAU*(j+.5)/6,t,0)),.86,trim,fibre,4)
     s.sew(lineOf(18,u=>bill(u,.91,3.22)),.436,trim,fibre,4)
     // Stitched diamond and inset baseball.
     for(let t of [11,7])s.sew([[107,166-t,0],[107,166,t],[105,166+t,0],[107,166,-t]].map(p=>world(...p)),1.007,0xdac696,fibre,4,true)
    }
   }
  }
 }else{
  const edge=0x222428
  for(let d of [-1,1]){
   s.sew([world(44,132,83*d),world(2,22,59*d),world(47,1,28*d),world(53,2,0)],2.266,edge,fibre)
   s.sew([world(-55,109,84*d),world(2,22,59*d)],2.427,edge,fibre)
  }
  if(level){
   s.sew(lineOf(near?34:14,t=>at(TAU*t,0)),3.25,edge,fibre)
   for(let j=0;j<10;j++){
    const k=(j+.5)*TAU/10
    s.surface(near?5:2,near?10:4,1,(u,v)=>[at(k+(u-.5)*.212*sin(v*pi)**.674,.12+v*.594,1.492),edge,fibre,.77],false)
   }
  }
 }
}
