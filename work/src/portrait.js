import {pi,TAU,cos,sin,abs,min,max,sqrt,smooth,mix,blend,rng} from './palette.js'
import {curve,bell} from './tailor.js'
import {cornea,skin,ink,eyeSpace,strokeDrop} from './cornea.js'
import {ears} from './auricle.js'

// An illustrated face drawn onto the changing cross sections of the
// head. All measurements below are in millimetres above the chin. The
// low, middle and near silhouettes use the same individual measurements.
export function contours(id,width,player){
 const r=rng(id*3026+713),broad=smooth(.903,1.104,width)
 const age=id===29||id===56
 const vary=(normal,low,high)=>player?normal:r.b(low,high)
 const height=vary(1,.938,1.052),span=vary(1,.904+.056*broad,1.007+.047*broad)
 const scale=player?1.105:r.b(1.059,1.097)
 const pivot=player?1.59:1.611
 const jaw=vary(1,.774+.159*broad,1.074+.086*broad)
 const cheek=vary(1,.889,1.136),cheekbone=vary(42,36.1,46.4)
 const depth=vary(1,.959,1.037),chin=vary(0,-2.4,2.644)
 const start=vary(6,.964,8.148)
 const nose=vary(72,67.8,75.2),profile=vary(9.7,6.65,13.284)
 const bridge=vary(5,2.832,7.491),ear=vary(1,.927,1.119)
 const eyes=vary(32,28.74,32.95),size=vary(16.362,14.731,16.715)
 const lift=vary(9.994,age?6.124:7.118,age?7.512:10.381)
 const tilt=vary(.78,-.293,1.371),brow=vary(116,113.379,119.046)
 const arch=vary(4.11,1.52,5.68),archWidth=vary(35.1,29.724,41.135)
 const thickness=vary(2.08,1.316+broad*.355,2.649+broad*.261)
 const askew=vary(1.12,-1.497,1.786)
 const mouth=vary(46,40.726,48.531),lipWidth=vary(17.792,15.913,22.133)
 const smile=vary(3.991,.966,5.776),slant=vary(1.076,-1.081,1.368)
 const iris=player?0x845041:r.pick([0x826644,0x656745,0x896142,0x794737,0x664d3c,0x4c6d7e,0x846048,0x597366])
 const freckles=player||r()<.287
 const outline=[
  [start,43,71,8],[start+4,22,83,22],[start+12,1,89,36],
  [start+23,-16,92,49],[start+38,-32,93,60],[start+50,-43,94,66],
  [70,-60,95,68],[80,-70,94,70],[89,-77,94,70],[98,-83,94,71],
  [118,-88,96,72],[132,-88,94,74],[147,-84,90,74],[161,-76,84,71],[175,-65,75,66],
  [188,-48,66,56],[201,-30,51,39],[207,-15,33,26],[211,2,14,8],[214,4,11,3],[215,7,9,1]
 ].map(([y,l,h,w])=>[y,l,h*depth+chin*bell(y-15,17),
  w*span*mix(jaw,1,smooth(start+7,75,y))*(1+(cheek-1)*.423*bell(y-65,23))])
 const world=(x,y,z)=>[x*.001,pivot+(y-98)*.001*height,z*.001]
 const loc=(y,z,h,c)=>{
  const a=abs(z),[lo,hi]=h
  const base=mix(lo,hi,.5+.5*(c<0?c:c**.65))
  if(c<.21||y>167)return base
  const blush=bell(y-75,19)*bell(a-cheekbone,19)*2.18*cheek
  const ridge=bridge*bell(y-88,21)*bell(z,8)
  const tip=profile*bell(y-nose,8.6)*bell(z,10)
  const orbit=-1.117*bell(a-eyes,18)*bell(y-99,12)
  const arch=bell(a-eyes,26)*bell(y-brow,11)
  const lip=2.516*bell(y-mouth,11)*bell(a,20)+1.51*bell(y-start-15,12)*bell(a,18)
  return base+(blush+ridge+tip+orbit+arch+lip)*smooth(.23,.65,c)
 }
 const front=(y,z)=>{
  const h=curve(outline,y)
  return loc(y,z,h,sqrt(max(.0001,1-(z/h[2])**2)))
 }
 return {r,age,height,span,scale,pivot,start,ear,cheekbone,nose,eyes,size,lift,tilt,brow,arch,
  archWidth,thickness,askew,mouth,lipWidth,smile,slant,iris,freckles,outline,world,front,loc}
}

export function headShape(s){
 const {tone,hair,extra,level,player,start,cheekbone,nose,eyes,age,outline,world,loc}=s
 const cols=level===2?player?132:62:level?s.cabin?23:34:15,rows=level===2?player?93:43:level?s.cabin?16:25:12
 const red=blend(tone,0xdc6551,age?.227:player?.404:.337)
 let h,y
 s.surface(cols,rows,17,(u,v,i)=>{
  if(!i){y=mix(start,215,v);h=curve(outline,y)}
  const a=u*TAU-.59*sin(u*TAU)
  const z=h[2]*sin(a),c=cos(a),d=abs(z),x=loc(y,z,h,c)
  const face=smooth(.061,.662,c)
  const warm=bell(y-78,13.41)*bell(d-cheekbone,19)
  const brow=bell(y-103,19)*bell(d-eyes,19)
  const bridge=bell(y-nose,8.6)*bell(z,10.6)
  let color=blend(tone,red,(.926*warm+.56*bridge)*face)
  color=blend(color,0x97402d,(.079*brow+.201*bell(y-nose+6,3.9)*bell(z,9))*face)
  if(extra==='beard'&&c>-.151&&y<93){
   const rise=s.mouth-19.32+28*smooth(14,59,d)
   color=blend(color,hair,(level?.317:.747)*smooth(rise+3,rise-4,y)*smooth(-.15,.148,c))
  }
  const ao=(1-.097*brow*face)*(.753+.247*smooth(start,37,y))*(1-.186*smooth(124,154,y))
  return [world(x,y,z),color,skin,ao,.663*smooth(s.mouth-4,start+10,y)*face]
 })
 if(extra==='beard'&&level)trim(s)
 ears(s)
}

// Follow the same jaw and its speech weights. A narrow edge at the
// temples turns into a rounded chin, with space for the moving smile.
function trim(s){
 const {hair,world,outline,loc,mouth,start,lipWidth,front,level,id,tone}=s
 const full=id===32||id===94,short=id===47||id===62
 const base=blend(hair,tone,id===47?.632:short?.41:full?.095:.19),fine=level===2
 const radius=full?6.158:short?1.427:3.114
 const width=1.611,root=id===94?11.387:full?14.31:short?20.37:16.81
 const edge=a=>{
  const t=abs(a)/width
  return mouth-root+4.148*sin(a)**2+(id===27?18.816:27.458)*smooth(id===94?.183:.237,.616,t)+
   54.468*smooth(.58,.869,t)-92.474*smooth(.837,1,t)+1.038*sin(13*a)
 }
 const at=(a,v,d)=>{
  const y=mix(start-.478,edge(a),v)
  const h=curve(outline,y),c=cos(a),z=sin(a)
  const roll=1-smooth(.694,1,v)
  const thickness=.861+radius*(.357+.471*roll+.354*sin(v*pi))*smooth(.023,.248,v)+d
  const sag=(.59+radius*(.331+.623*c))*smooth(start+26,start+3,y)
  const w=.663*smooth(mouth-4,start+10,y)*smooth(.061,.662,c)
  const p=world(loc(y,h[2]*z,h,c)+c*thickness-4.141*smooth(.112,0,v),y-sag,z*(h[2]+thickness))
  return [p,w]
 }
 s.surface(fine?73:32,fine?13:6,17,(u,v)=>{
  const a=width*(u*2-1),shade=.13*(1-v)+.081*(.5+.5*cos(19*a))
  const [p,w]=at(a,v,0)
  return [p,blend(base,hair,shade),skin,.852+.143*v,w]
 },false)
 if(fine&&!short)for(let i=-15;i<=15;i++){
  const a=i*.081,t=sin(5*a+.478)
  s.surface(3,5,17,(u,v)=>{
   const h=sin(v*pi)
   const [p,w]=at(a+.087*t*v+.123*(u-.5)*h,.217+v*.679,.052+(1.24+.413*t)*h*sin(pi*u))
   return [p,blend(base,hair,.28+.173*sin(17*a)),skin,.869+.123*v,w]
  },false)
 }
 // Each half has its own tapered point. Keep its lower edge above
 // the lip even when the corners lift.
 if(id===62)return
 for(let side of [-1,1])s.surface(fine?17:7,fine?5:2,1,(u,v)=>{
  const l=side<0?1-u:u,z=side*(.167+(lipWidth+(id===94?12.96:6.18))*l),r=sin(pi*l)**.621
  const y=mouth+7.868+(1-l*l)*1.611+r*(v-.321)*(id===94?10.196:full?6.512:short?2.956:4.723)-(id===94?12.719:4.691)*l**5
  const k=(full?2.397:1.423)*sin(pi*v)*r
  return [world(front(y,z)+1.453+k,y,z),base,ink,.866+.128*r]
 },false)
}

export function expression(s){
 const {tone,hair,level,player,age,nose,eyes,size,lift,tilt,brow,arch,archWidth,thickness,askew,
  mouth,lipWidth,smile,slant,iris,freckles,front,world,pivot,scale}=s
 const fine=level===2
 const spot=(z,y,lift=1)=>world(front(y,z)+lift,y,z)
 // A brush mark lies along the cheek, independent of view angle.
 const stroke=(f,r,c,bone=1,weight=0,m=ink,n=fine?23:9)=>{
  s.surface(n,fine?3:1,bone,(u,v)=>{
   const [z,y]=f(u),t=v*2-1
   return [spot(z,y+t*r(u),1.217+.194*(1-t*t)),c,m,1,
    typeof weight==='function'?weight(u,v):weight]
  },false)
 }
 const line=blend(hair,0x281821,.813)
 const encoded=eyeSpace(eyes*scale,player)
 for(const d of [-1,1]){
  const lid=(u,up)=>{
   const t=2*u-1
   const r=max(0,1-t*t)**.709
   return [d*eyes+t*size,98.05+tilt*d*t+(up?lift*r*(1-.113*d*t):-.751*lift*r)]
  }
  // The eye and both tapered edges share the same outline. The palette
  // and gaze are added in Portrait.metal using the unposed coordinates.
  if(s.cabin){
   // The static vehicle mesh has no skeleton or eye shader. Draw the
   // pupil directly into a small curved patch on the same lid outline.
   s.surface(12,3,1,(u,v)=>{
    const [z,top]=lid(u,true),y=mix(lid(u,false)[1],top,v)
    const r=((z-d*eyes)/10.71)**2+((y-99.52)/10.315)**2
    const color=blend(0x281a1b,0xebd5be,smooth(.774,1.498,r))
    return [spot(z,y,1.644),color,ink]
   },false)
  }else s.surface(fine?29:13,fine?8:3,16,(u,v)=>{
   const [z,top]=lid(u,true),y=mix(lid(u,false)[1],top,v)
   return [spot(z,y,1.353),iris,cornea,encoded,1]
  },false)
  s.surface(fine?29:13,s.cabin?1:3,19,(u,v)=>{
   const [z,y]=lid(u,true),w=sin(pi*u)**.62
   const h=y+(.061+w*1.421*(1+.31*d*(2*u-1)))*(2*v-1)
   const row=(world(0,y,0)[1]-pivot)*scale
   const closed=-.001592+.000971*w
   const drop=min(.992,max(.016,(row-closed)/strokeDrop))
   return [spot(z,h,1.825),line,ink,1,drop]
  },false)
  if(fine){
   stroke(u=>lid(d>0?.643+.333*u:.024+.333*u,false),u=>.378*sin(u*pi)**.578,blend(tone,0x883d32,.671),16,1)
  }
  const curve=u=>{
   const t=d<0?1-u:u
   return [d*(eyes+archWidth*(t-.473)),brow+askew*d+arch*sin(pi*t)-1.063*t]
  }
  stroke(curve,u=>.181+thickness*sin(pi*u)**.52*(1-.342*d*(u-.5)),blend(hair,0x50221b,.286),16,.057)
  if(fine&&freckles){
   for(const [z,y,w] of [[38,79,.931],[45,77,1.07],[48,81,.736]]){
    s.surface(9,1,1,(u,v)=>{
     const a=TAU*u
     return [spot((z+d)*d+w*cos(a)*v,y+.84*d+w*.94*sin(a)*v,.819),blend(tone,0x90422e,.559),ink]
    })
   }
  }
  if(age&&fine){
   stroke(u=>[d*(eyes+14)+u*7-3.5,94.53+d*1.17*u],u=>.407*sin(pi*u),blend(tone,0x874034,.511))
  }
 }
 const corner=t=>mouth+smile*t*t+slant*t+.211*sin(4.1*t)
 const lip=blend(0x712628,tone,.058)
 s.surface(fine?26:11,fine?8:2,17,(u,v)=>{
  const t=2*u-1,z=lipWidth*t,edge=sin(pi*u)**.587
  const y=corner(t)+(.145+.879*edge)*(2*v-1)
  const weight=(1-v)*edge
  const hint=player?0:.263*edge*bell(v-.264,.138)
  return [spot(z,y,1.463),blend(lip,0xea8c70,hint),ink,1,weight]
 },false)
 if(fine){
  stroke(u=>[13*u-6,mouth-4.4-.849*sin(pi*u)],u=>.861*sin(pi*u),blend(tone,0xd8785b,.47),17,.83,skin,12)
  stroke(u=>[12.134*u-6.52,nose-3.214-1.644*sin(pi*u)+.214*u],u=>sin(pi*u)**.757*.763,blend(tone,0x963225,.53))
 }
}
