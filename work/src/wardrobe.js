// Sweater ribbing, bias folds, tailored seams and welted pockets are
// sampled from the same cloth as the body. Dimensions are metres.
import {M,pi,TAU,cos,sin,abs,smooth,min,max,mix,tint,blend,clamp,rng} from './palette.js'
import {patch,thread,lineOf,curve,bell} from './tailor.js'
const dye=75,skin=76,woven=77,leather=M.MATTE,brass=0xae8857,twill=0xe6dfce
const silver=0x84827a
function seam(b,fn,n,r,c,m=dye){
 thread(b,lineOf(n,fn),r,c,m,5)
}

export function bodice(b,sections,style,extra,color,id){
 const l=sections[0][0],h=sections.at(-1)[0]
 sections=sections.map(row=>row.slice(0,4))
 const r=rng(id+4061),seed=r.b(0,TAU)
 const coat=style==='coat',denim=style==='denim',puff=style==='puffer'
 const hoodie=style==='hoodie',knit=style==='knit'||style==='sweater'
 const open=coat||denim||style==='jacket',apron=extra==='apron'||style==='chef'
 const under=extra==='beard'?0x333437:r.pick([0xcecbbe,0xddcdad,0xf2eee3,0x5c6869,0x394252])
 function form(a,y,t=0){
  const [x,p,q]=curve(sections,y)
  const S=sin(a),C=cos(a),cover=S*S,v=y+.0091*cos(3*a+seed)
  const side=bell(abs(a)-pi*.5,.055),waist=bell(v-l-.131,.096)
  const f=sin(10*a+4*y+seed)*.0021+cos(6*a-9*y+seed*3.1)*.0021
  const crease=.0054*sin(138*v+4*S+seed)+.0037*cos(218*v-7*C+2.27*sin(4.3*y+5*a))
  const armpit=bell(y-1.296-.069*C,.0171)*cover
  let offset=(f+crease*waist)*smooth(l+.019,l+.079,y)-.0081*armpit-.00193*side
  let shade=.957-.114*armpit-.092*side+crease*waist*7
  if(puff){
   const tube=sin((y-l)*47.72+.528*cos(2*a))
   offset+=.0127*(.48+tube*.47)-.0031*bell(tube+1,.167)
   shade-=.226*bell(tube+1,.225)
  }
  const band=bell(y-l-.034,.0054)
  offset-=band*.0024;shade-=band*.076
  if(denim||coat)offset+=.0063*C*C
  if(apron&&C>.616)offset-=.004
  if(open)shade*=.831+.169*smooth(.259,.373,abs(a))
  const hem=(.011*cos(a+.51)+.008*cos(3*a-seed))*(1-smooth(l+.054,1.194,y))
  return [[x+C*(p+offset+t),y+hem,S*(q+offset+t)],shade]
 }
 const garment=(a,y,t=.0014)=>form(a,y,t)[0]
 const gap=y=>.247+.092*smooth(1.177,1.399,y)+.457*smooth(1.334,h,y)+.094*(1-smooth(l,l+.087,y))
 const R=coat?44:37
 patch(b,32,R,(u,v)=>{
  const y=mix(l,h,v),edge=gap(y)-.0091,theta=mix(edge,TAU-edge,u)
  const a=open?(theta>pi?theta-TAU:theta):(u*2-1)*pi
  const [p,k]=form(a,y)
  return [p,color,dye,k]
 },!open)
 const trim=tint(color,.742)
 if(open){
  const shirt=(u,v)=>{
   const y=mix(l+.003,h-.003,v),a=(gap(y)+.128)*(u*2-1)
   return garment(a,y,-.0061-.0054*sin(pi*u))
  }
  patch(b,10,27,(u,v)=>{
   return [shirt(u,v),under,woven,.784+.213*sin(pi*u)]
  },false)
  patch(b,14,2,(u,v)=>{
   const t=1-(1.453-1.405-.01*v-.029*abs(u-.5))/(h-l)
   const p=shirt(u,t);p[0]+=.0021
   return [p,tint(under,.782),woven,.838+.074*v]
  },false)
  const edge=(d,v,a=0,offset=.0071)=>{
   const y=mix(l,h,v)
   return garment(d*(gap(y)+a),y,offset)
  }
  for(let d of [-1,1]){
   patch(b,4,27,(u,v)=>{
    const p=u<.24?edge(d,v,-.024,-.012):edge(d,v,mix(-.024,.133,(u-.25)/.75),mix(.009,.003,u))
    return [p,tint(color,1-.192*bell(u-.04,.25)),dye,.923+.07*sin(v*pi)]
   },false,d<0)
   seam(b,v=>edge(d,v,.081,.009),22,.00081,denim?0xbd9e7c:trim,denim?woven:dye)
   const lapel=(u,v)=>{
    const y=1.201+v*.242
    const a=gap(y)+mix(.008,.131+.481*sin(pi*v)**.9,u)
    return garment(d*a,y,.011+.0131*sin(v*pi)+.003*sin(u*pi))
   }
   patch(b,4,11,(u,v)=>[lapel(u,v),tint(color,.958+.107*u),dye,.893+.107*sin(pi*u)],false,d<0)
   seam(b,t=>lapel(1,t),12,.0015,trim)
   if(d<0)for(let j=0;j<4;j++){
    const v=.136+j*.153,p=edge(d,v,.067,.009)
    b.ball(p,.0034,.0068,.0065,denim?brass:0x343338,denim?M.METAL:leather,8,4)
   }
   const path=t=>garment(d*(1.104-.631*t),1.109-.117*t,.0053)
   seam(b,path,12,.0054,tint(color,.84))
   if(denim){
    const flap=(u,v)=>garment(d*(.623+.386*u),1.279+v*.036-.02*sin(u*pi),.006)
    patch(b,6,3,(u,v)=>[flap(u,v),trim,dye,.89+.094*u],false,d<0)
    seam(b,t=>flap(t,0),7,.00104,0xe0c59b,woven)
    b.ball(flap(.5,.321),.0039,.0061,.0058,silver,M.METAL,7,4)
   }
  }
 }else if(puff||hoodie||style==='polo'||style==='oxford'){
  const from=style==='polo'?1.264:l+.013
  const zip=t=>garment(0,mix(from,h-.003,t),.006)
  seam(b,zip,42,puff?.0046:.003,hoodie||puff?0x2b2726:trim,hoodie||puff?leather:dye)
  if(puff||hoodie){
   let p=zip(.906)
   b.ball(p,.005,.012,.006,brass,M.METAL,7,5)
   for(let d of [-1,1]){
    seam(b,t=>garment(d*(1.183-.623*t),1.093-.093*t,.005),11,.006,trim)
    seam(b,t=>garment(d*.057,mix(l+.012,h-.03,t),.0036),24,.00161,trim)
   }
  }
 }else if(knit||!apron){
  const rib=knit?.041:.022
  patch(b,44,4,(u,v)=>{
   const a=(u*2-1)*pi,p=garment(a,l+v*rib,.0025+.0011*sin(v*pi))
   return [p,trim,dye,.964-.078*cos(u*TAU*15)]
  })
 }
 if(style==='knit')for(let j=0;j<7;j++)patch(b,32,1,(u,v)=>{
  const y=.984+j*.062+v*.009
  return [garment((u*2-1)*pi,y,.0036),twill,woven,.894]
 })
 if(extra==='track'){
  for(const d of [-1,1])seam(b,t=>garment(d*(.733+.603*t),1.427-.382*t,.0026),19,.0047,twill,woven)
  const mark=(a,y,A,Y)=>seam(b,t=>garment(-mix(a,A,t),mix(y,Y,t),.0036),7,.0041,twill,woven)
  mark(.38,1.238,.38,1.312);mark(.332,1.312,.559,1.312)
  mark(.38,1.278,.559,1.278);mark(.559,1.278,.559,1.312);mark(.321,1.238,.438,1.238)
 }
 if(!apron)for(let d of [-1,1]){
  seam(b,t=>garment(d*(1.552+.493*t),1.297+.135*t,.0026),10,.00189,trim)
 }
}

export function clothLimb(b,rings,z,color,mat,kind,d,seed){
 rings=rings.map(([y,x,r,w,s=0])=>[y,x,r,w,s])
 const len=rings.at(-1)[0]-rings[0][0],lower=rings[0][0]
 const leg=kind===0||kind===1,top=kind===0||kind===2
 const at=(a,v,m=0)=>{
  const y=lower+v*len,[x,r,w,shift=0]=curve(rings,y),S=sin(a),C=cos(a)
  const turn=top?.136:.802,flex=bell(v-turn,.17)
  const wave=sin(4*a+v*11+seed)*.00171+.00121*sin(9*a-4*v+seed)
  const crease=sin(v*45+1.864*S+2.842*cos(a*2+v*4.2)+seed)
  const fold=.00417*crease*flex*(.705-.36*C)
  const dr=wave+fold+m
  const shade=.954+.051*crease*flex+.031*C-.133*bell(abs(S)-1,.056)*flex
  return [[x+(r+dr)*C,y,z+(w+dr)*S+shift],color,mat,shade]
 }
 patch(b,15,leg?17:14,(u,v)=>at(u*TAU,v))
 if(leg){
  const seamA=d*pi*.5
  seam(b,t=>at(seamA+.064*sin(pi*t),t,.0013)[0],12,.00138,tint(color,.748),mat)
  if(top)seam(b,t=>at(seamA-.54*d*t,.862-.287*t,.0025)[0],6,.0022,tint(color,1.16),mat)
 }else{
  const a=-d*1.09
  seam(b,t=>at(a,t,.0016)[0],9,.0017,tint(color,.79),mat)
 }
}

// A tapered palm and a separate knuckle, distal joint and fingertip on
// each digit. Fingers curl toward the held object or the inside of the hip.
export function fingers(b,tone,d,z,grip,close){
 const base=blend(tone,0x8a583a,.105)
 for(let j=0;j<4;j++){
  const x=.027-.018*j,len=[.068,.074,.068,.05][j]*(grip?.602:1)
  const points=[[x,.765,z-.002*d],[x,.746,z-.006*d],[x+.002,.762-len*.74,z-.018*d],[x+.006,.765-len,z-(grip?.043:.032)*d]]
  thread(b,points,[.0097,.0093,.0086,.0069],base,skin,close?8:6)
  for(let i=close?0:1;i<4;i++)b.ball(points[i],.009-i*.00044,.0086-i*.00032,.00871-i*.0003,tone,skin,close?7:5,close?5:3)
 }
 thread(b,[[.021,.804,z],[.039,.784,z-.012*d],[.048,.764,z-.021*d],[.045,.745,z-.032*d]],[.015,.014,.011,.008],tone,skin,close?10:7)
 b.ball([.045,.745,z-.032*d],.008,.008,.008,tone,skin,close?9:6,close?6:4)
}


export function scarf(b,color,style){
 const folds=style==='coat'?2:3,l=style==='coat'?.994:1.074
 const hem=tint(color,.642),stripe=blend(color,0xffd4ad,.432)
 patch(b,31,15,(u,v)=>{
  const a=u*TAU,x=cos(a),z=sin(a),h=1.413+.094*v
  const curl=sin(v*TAU*folds+.952*z)
  const f=.0144*sin(v*pi)+.0051*curl
  return [[.013+(.105+f)*x,h-.027*x+.019*cos(a*2)*sin(v*pi),(.121+f)*z],tint(color,.916+.077*curl),woven,.9+.087*curl]
 })
 for(let d of [-1,1]){
  const end=l+.031*d
  const at=(u,v)=>{
   const y=mix(end,1.458,v)
   const x=.132+.039*sin(v*pi*.714)+.005*sin(u*5.794+v*10.1)+.007*d
   const z=d*(.057-.03*v+.021*sin(v*4.453))+(.093-.026*v)*(u-.5)
   return [x,y-.012*sin(pi*u)-.02*u*d,z]
  }
  patch(b,9,24,(u,v,i,j)=>[at(u,v),[1,2,5].includes(j)?stripe:color,woven,.894+.089*sin(pi*u)],false)
  seam(b,t=>at(t,.009),10,.0024,hem,woven)
  for(let j=0;j<14;j++){
   const p=at(j/13,0)
   const q=[p[0]-.0034,p[1]-.031-.003*sin(j*7),p[2]+.0013*cos(j)]
   thread(b,[p,q],[.00182,.00113],j%3?color:stripe,woven,5)
  }
 }
}
