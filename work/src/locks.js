// Hair follows the same sections as the underlying head. Tufts overlap
// the continuous underlayer so the silhouette stays intact at a distance.
import {TAU,pi,cos,sin,smooth,tint,max,min,sqrt,mix,rng} from './palette.js'
import {lineOf,bell,curve} from './tailor.js'
// Dedicated materials for the underlayer and individual ribbons. Along
// a ribbon the fourth colour byte is the coordinate across its width,
// independent of the two joint indices that move it with the head.
export const roots=147-256,strands=148-256

export function hairStyle(s){
 const fibre=roots
 const {level,cut,extra,id,outline,hair,world}=s
 const r=rng(3426*id+89),near=level===2
 const tied=cut==='pony'||cut==='ponytail'||extra==='ponytail',twist=cut==='bun',wave=cut==='bob',curl=cut==='curls'
 const covered=cut==='cap'||cut==='knit'||cut==='helmet'
 const swept=twist||tied,parted=cut==='crop'&&id%4===0
 const partedBob=wave&&id%3!==0
 const fringed=wave&&!partedBob||cut==='crop'&&!parted
 const part=(r()<.5?1:-1)*(swept?r.b(.154,.463):r.b(.321,.639)),sweep=part<0?1:-1
 const lift=curl?r.b(12,18):wave?r.b(9,12):covered?1:swept?4:r.b(4.31,10.562)
 const fringe=wave?12.8:covered?3:swept?5:r.b(9.41,15.83)
 const crown=fringed?r.b(137.2,145.9):r.b(150,162)+(id===29||id===56?8:0)
 const tuft=parted||partedBob?r.b(9.43,17.16):swept?6.42:4.33
 function line(a){
  const t=cos(a),side=bell(t-.255,.154)*(swept?9:17)+bell(t-.496,.19)*(parted?3.81:7)
  const across=(sin(a)-part)*sweep
  const roll=tuft*bell(across-.716,.51)
  const high=crown-roll-.31*tuft*bell(across+.321,.213)+2.345*cos(4*a+part)+1.103*sin(a*8)
  return mix(mix(wave?57:41,113,smooth(-.666,-.03,t)),high,smooth(.074,.716,t))-side
 }
 function shell(a,u,add=0){
  const h=line(a),v=sin(u*pi*.4985),y=h+(214.816-h)*v
  const section=curve(outline,y),C=cos(a),S=sin(a)
  const fullness=lift*(.852+.544*C)+fringe*.431*smooth(.223,.847,C)
  const wavelet=covered?0:curl?4.72*cos(14*a+9*v)*cos(v*21+a*6):1.43*cos(9*a-3*v)+.648*sin(18*a+4*v)
  const push=2.12+add+(fullness+wavelet)*(.418+.599*smooth(.004,.312,u))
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
 if(!covered&&!curl&&level&&!s.cabin){
  // The locks turn in families from one part. Keep the little flyaways
  // inside the outline of the broad locks along the forehead.
  const count=swept?32:36
  function lock(a,drop,root,turn,bow,width,rise,shade,fine=false){
   const color=tint(hair,shade)
   s.surface(near?fine?2:4:2,near?fine?7:11:5,1,(u,v)=>{
    const c=sin(v*pi)**.844,roll=sin(pi*u)**.677
    const l=mix(drop,root,v)
    const h=a+turn*v+bow*c+width*c*(u-.5)
    const d=rise*(.331+.697*roll)*c+.714*roll-.368-1.47*v**4
    return [point(h,l,d),tint(color,.836+.19*roll+.089*c),strands,u]
   },false)
  }
  for(let i=0;i<count;i++){
   const a=TAU*(i+r.b(-.314,.318))/count,d=sin(a-part)>0?1:-1
   const side=cos(a)<.351,reach=swept?1:-1
   const turn=reach*r.b(.148,.488)*d+.08*sin(3*a)
   const offset=r.b(-.078,.124)
   const low=side?r.b(-.015,.045):r.b(.024,.124)
   const h=r.b(.625,.961),rise=r.b(3.17,7.926)
   if(wave&&cos(a)<.428)continue
   lock(a,low,h,turn,offset,r.b(.243,.423),rise,r.b(.921,1.279))
   if(!near)continue
   for(let j=0;j<2;j++)lock(a+r.b(-.059,.059),low+r.b(.011,.074),
    h+r.b(-.096,.016),turn+r.b(-.05,.065),offset+r.b(-.048,.05),
    r.b(.034,.107),rise+r.b(1,3.3),r.b(1.062,1.439),true)
  }
  // Side-swept bangs, feathered cuts and hair pulled back into a tie
  // have different arcs where the forehead meets the temples.
  const n=swept?13:16
  for(let j=0;j<n;j++){
   const a=((j+r.b(.16,.836))/n-.5)*2.629
   const side=sin(a)-part,d=side<0?-1:1
   const length=bell(side-.813*sweep,.424)
   const ear=bell(cos(a)-.377,.118)
   const tip=swept?-.012-.047*ear:fringed?-.038-.042*length:-.034-.089*length
   const drop=tip+r.b(-.026,.025)
   const turn=swept?d*.557:fringed?-d*.152+.256*sweep:-.639*(a-part)
   const bow=swept?-.039*d:-d*r.b(.031,.17)
   const h=r.b(.537,.864),rise=r.b(5.61,9.77)
   lock(a,drop,h,turn,bow,r.b(.241,.389),rise,r.b(.904,1.318))
   if(near)for(let k=0;k<3;k++){
    lock(a+r.b(-.066,.073),drop+r.b(-.008,.061),h+r.b(-.106,.066),
     turn+r.b(-.073,.091),bow+r.b(-.054,.051),r.b(.017,.066),
     rise+r.b(.867,2.78),r.b(1.041,1.458),true)
   }
  }
 }
 if(curl){
  const phase=r.b(0,TAU),radius=18*(id===33?1.144:id===25?1:.887)
  // Match the whole silhouette at middle distance. Scatter each ring
  // around a slightly tilted latitude, with every root below the surface.
  const rows=level?5:2
  for(let j=0;j<rows;j++){
   const t=(j+.52)/rows,n=level?[21,19,16,12,6][j]:j?6:11
   for(let i=0;i<n;i++){
    const a=phase+TAU*(i+r.b(-.31,.313))/n+j*.744
    const u=max(.052,t+r.b(-.091,.052)),v=min(.942,u)
    const [x,y,z]=shell(a,v,r.b(-5.7,-1.412))
    const g=radius*r.b(.795,1.284),color=tint(hair,r.b(.888,1.312))
    const q=r.b(0,TAU),C=cos(a),S=sin(a)
    // A folded, scalloped arc instead of a separate ball with a wisp
    // hanging off it. Both ends of the spiral tuck into the same curl.
    const curlPoint=(theta,h,d)=>{
     const r=g*(d+.121*cos(4*theta+3.51*h+q))*cos(h)
     const l=r*cos(theta),w=r*sin(theta)
     return world(x+l*C-w*S,y+g*sin(h),z+l*S+w*C)
    }
    s.surface(near?11:level?6:4,near?6:3,1,(u,v)=>{
     const k=TAU*u+q,h=pi*(v-.5)
     return [curlPoint(k,h,1),tint(color,.926+.093*cos(4*k+3.51*h+q)+.101*v),fibre,.951]
    })
    if(near)for(let side of [-1,1]){
     s.surface(3,13,1,(u,v)=>{
      const t=side*(v-.5),p=sin(v*pi),w=(u-.5)*.518*p
      const a=side*.474+1.691*t+.399*cos(q+TAU*v)+w
      const h=t*2.221+.35*sin(q+TAU*v)-w*.372
      return [curlPoint(a,h,.812+.459*p+.094*sin(pi*u)),tint(color,.899+.291*sin(pi*u)),strands,u]
     },false,side<0)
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
   const sweep=rng(76142+id).b(-16,16)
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
  // The crown turns into two side panels and a soft line at the nape.
  // Match the cranium for several rows before the ends come free.
  const lock=rng(47633+id),phase=lock.b(-pi,pi),angle=lock.b(.906,1.083)
  const length=id===34?36:id===26?85:id===24?106:lock.b(44,129)
  const wavy=id===34||id===26?1:id===24?.276:.659
  const turn=a=>mix(angle,TAU-angle,a)
  const at=(a,t,d)=>{
   const temple=smooth(-.097,.629,cos(a))
   a+=sin(a)*(.079*temple*sin(t*5.716+.384)+.129*sin(4*t+.268)*sin(2*a))
   const C=cos(a),S=sin(a),side=smooth(-.707,.498,C)
   const bias=sin(5*a+phase)*9.419+cos(13*a-3.51)*3.474
   const cut=length+bias+side*9.732-11.01*cos(a*3)
   const y=mix(217.8,-cut,t-.046*sin(pi*t)-.024*sin(2*pi*t))
   const crown=curve(outline,y)
   const curl=wavy*sin(3*a+9.23*t+phase+.667*sin(4*a))
   const ridge=sin(11*a+2.411*cos(4.521*t+a))+.441*cos(22*a-2.877*t)
   const coat=smooth(.164,.622,t),fall=smooth(.399,.985,t)
   const volume=11.68+3.671*fall+1.779*ridge+d+7.648*curl*coat
   const root=s.loc(y,S*crown[2],crown,C)
   const base=mix(root,C*(85.13+7.451*fall)-2,coat)
   const reach=mix(crown[2],79.16,coat)
   const behind=smooth(.481,.961,t)*(1-side)
   const x=base+C*(volume+4.263*fall)-behind*28.408-8.257*fall
   const z=S*(reach+volume+(8.99-2.66*S)*fall)
   if(t>=.481)return world(x,y,z)
   const cap=shell(a,.995-1.69*t,2.854+.629*ridge+.781*d)
   const w=smooth(.108,.467,t+.012*ridge)
   return world(mix(cap[0],x,w),mix(cap[1],y,w),mix(cap[2],z,w))
  }
  const cols=near?68:level?28:11,rows=near?18:level?11:6
  // Fold the ends and the inside wall back into the crown.
  const weight=v=>.173*smooth(.401,.968,v)
  for(let j=0;j<2;j++)s.surface(cols,j?level?8:4:rows,18,(u,v)=>{
   const a=turn(u),shape=smooth(.832,1,v)
   const d=j?-25.092+14.837*shape:-10.16*shape**3
   const tinting=j?.733:.946+.076*sin(9*a+3*v)+.108*sin(v*pi)
   return [at(a,v,d),tint(hair,tinting),fibre,.857+.135*v,weight(v)]
  },false,!j)
  for(let j=0;j<2;j++){
   s.surface(near?6:3,rows,18,(u,v)=>{
    const a=turn(j)+(j?1:-1)*.078*sin(pi*u)
    const shape=smooth(.832,1,v),d=mix(-10.16*shape**3,-25.092+14.837*shape,u)
    return [at(a,v,d),tint(hair,1.022-.323*u),fibre,.93,weight(v)]
   },false,!!j)
  }
  if(near)for(let i=0;i<49;i++){
   const a=turn((i+lock())/49),side=cos(a)>.047
   const d=(side?-.72:.5)*lock.b(.094,.318)*sin(a),w=lock.b(.169,.318)
   const arc=lock.b(-.127,.146),l=lock.b(.919,1.049)
   const c=tint(hair,lock.b(.889,1.262)),rise=lock.b(2.17,7.11)
   s.surface(4,17,18,(u,v)=>{
    const f=sin(pi*v),o=sin(pi*u),flow=sin(2*pi*v)*arc*wavy
    const t=.023+v*(l-.023),k=a+d*f+flow+w*(u-.5)*(.966*f**.616+.037)
    const e=(.162+.869*o)*rise*f-8.751*smooth(.854,1,t)-.716*(1-o)
    return [at(k,t,e),tint(c,.842+.199*o+.066*f),strands,u,weight(t)]
   },false,true)
  }
 }
 if(cut==='knit'||cut==='cap')hat(s)
}


function hat(s){
 const fibre=77
 const {level,id,cut,world,span}=s,near=level===2
 const knit=cut==='knit',hat=!knit
 const c=knit?(id===27?0x613e2a:0x674042):id===38?0x415e5b:id===45?0x2c2828:0x243854
 const trim=tint(c,1.302)
 const at=(a,v,d=0)=>{
  const q=v*1.567,C=cos(a),S=sin(a),b=cos(q)
  const r=(knit?99:103)+d
  const k=knit?sin(q*1.43)*13.34:bell(v-.283,.301)*4.132
  return world(C*(r+k)*b,129+(knit?3:9)*C+(knit?119:102)*sin(q),S*(r-12+k)*b*span)
 }
 s.surface(near?42:level?19:10,near?11:level?7:4,1,(u,v)=>{
  const a=u*TAU,o=knit?cos(a*21):cos(a*6)
  return [at(a,v,o*(knit?1:1.28)),tint(c,.949+.095*o),fibre,.922+.077*v]
 })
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
}
