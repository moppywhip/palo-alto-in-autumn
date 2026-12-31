// California Avenue station, 2008 underpass. The half landing branches
// around two small sunken planted pockets on the parking lot side.
// Photo references, November 2018, Wikimedia Commons
// https://commons.wikimedia.org/wiki/File:Underpass_at_California_Avenue_station,_November_2018.JPG
// https://commons.wikimedia.org/wiki/File:Stairs_to_underpass_at_California_Avenue_station,_November_2018.JPG
import {M,min,max,abs,ceil,round,mix,sin,cos,pi,rng,hypot,tint} from './palette.js'
import {Frame,unit,up,down,inside,bounds,projectToSegment} from './mesh.js'
import {pathLevel,between,position} from './pathPaving.js'
import {bush,tuft} from './garden.js'
import {sign} from './atlas.js'
import {westRamp,eastRamp,westCourt,calOffset} from './calUnderCuts.js'
import {platformY as deck,low,flight,bore,bays,bridges,skirts,planters} from './calUnderPlan.js'
import {midpoint,frame,span,handrail,fence,ruleSign,bulkhead,drain,zinc,steel,iron,slate,stone,tube} from './calUnderDetail.js'

const panel=0xb6b0a3,lining=0xdfdcd1,pipe=0xcacbc6,sill=0x82817a,mesh=0x373e3a
const soffit=-.077
const spanMid=side=>midpoint(...side)
const distance=(a,b)=>hypot(b[0]-a[0],b[1]-a[1])
const orient=(b,a,v)=>{
 const f=span(b,a,v)
 const [x,,z]=f.p(0,0,.139)
 if(pathLevel(x,z,true))return [f,false]
 const [X,,Z]=f.p(0,0,-.139)
 if(pathLevel(X,Z,true))return [span(b,v,a),true]
 // Upper walls against the planted sunken bed have no walking side.
 const dx=-204.831-f.x,dz=2633.698-f.z
 return f.u*dz-f.v*dx<0?[span(b,v,a),true]:[f,false]
}
function flood(q,l){
 q.box(0,0,0,.351,.302,.097,0x686860,M.METAL)
 q.box(0,-.019,.063,.299,.187,.041,0xb3b2a1,M.METAL)
 q.front(0,-.016,.087,.261,.129,tube,M.GLOW)
 if(l)q.box(0,.089,.063,.368,.087,.137,slate,M.METAL)
}
function wall(b,s,l){
 if(s.kind==='riser'||s.kind==='crossing')return
 const [q,reverse]=orient(b,s.a,s.b)
 const [y,Y]=reverse?[s.h,s.y]:[s.y,s.h]
 const w=q.len/2,height=s.kind==='under'?soffit+.136:s.head
 const hue=s.kind==='under'?0xb6ad9a:panel
 b.quad(q.p(-w,y-.184,0),q.p(w,Y-.184,0),q.p(w,height,0),q.p(-w,height,0),
  hue,M.CONCRETE,[-q.v,0,q.u],null,[.68,.68,.963,.963])
 if(s.kind==='bed'){
  q.box(0,height-.038,-.038,q.len+.035,.099,.106,0xd1c8ae,M.CONCRETE)
  if(q.x> -202.91&&q.z>2634.25)ruleSign(q.sub(0,.038,0,height-.397),l)
 }else if(s.kind!=='under'){
  // A steel inner guard and black chain-link against the street.
  const net=s.kind==='fence'
  q.box(0,deck-.116,-.065,q.len,.267,.131,0xaca594,M.CONCRETE)
  q.box(0,deck-.008,-.057,q.len,.048,.143,0xd0c8b6,M.CONCRETE)
  fence(q.sub(0,-.046),q.len,deck+.009,l,net?mesh:pipe,net)
  if(l&&q.len>1.21&&!net&&s.a[1]<2627){
   q.flat(0,deck+.006,-.259,q.len,.117,0x747974,M.IRON)
   for(let i=-1;i<=1;i++)q.flat(0,deck+.009,-.259+i*.036,q.len,.012,zinc,M.METAL)
  }
 }
 if(!l)return
 // Recessed joints follow individual form boards, stopping at the slope.
 const n=max(1,ceil(q.len/2.641))
 for(let i=0;i<n;i++){
  const x=-w+q.len*i/n,H=mix(y,Y,i/n)
  if(height-H>.141)q.front(x,(height+H)*.5,.003,.016,height-H-.066,0x898476,M.STONE)
 }
 const high=max(y,Y)
 for(let dy=1.11;dy<4.7;dy+=1.137){
  const h=height-dy
  if(h<=min(y,Y))break
  let a=-w,A=w
  if(h<high){
   const k=q.len*(h-y)/(Y-y)-w
   if(Y>y)A=k
   else a=k
  }
  if(A-a>.12)q.front((a+A)/2,h,.003,A-a,.019,0x817a6e,M.CONCRETE)
 }
 if(s.kind==='rail'&&s.a[0]< -208.19&&s.b[0]< -208.19&&q.len>2.75&&q.z>2632&&q.z<2634){
  for(let t of [-.89,0,.89])flood(q.sub(t,.079,0,y+.817),l)
  q.pipe([-.817,y+.933,.054],[.817,y+.933,.054],.013,steel,M.METAL,.013,6,false)
  q.pipe([0,y+.936,.054],[0,deck,.054],.014,steel,M.METAL,.014,6,false)
 }
}
function across(b,r,l){
 const q=span(b,r.a,r.b)
 const roof=r.kind==='passage'?low+2.431:soffit
 // The retaining face bridges the space above each opening but stops
 // under the platform. Passengers can still walk on the covered slab.
 q.box(0,(deck+roof)/2,0,q.len+.086,deck-roof,.126,panel,M.CONCRETE)
 q.box(0,roof+.038,0,q.len+.063,.066,.201,stone,M.CONCRETE)
 fence(q,q.len,deck,l,pipe)
}
function ramp(b,t,l){
 const {a,b:v,y,h,under}=t
 for(let j=0;j<2;j++){
  const [q,reverse]=orient(b,a[j],v[j])
  const [lo,hi]=reverse?[h,y]:[y,h]
  const z=.087
  if(l){
   const w=q.len/2
   q.beam([-w,lo+.041,.022],[w,hi+.041,.022],.077,.05,sill,M.STONE)
  }
  if(under||min(lo,hi)<deck-.85){
   // Continue the upper guard until the wall is high enough to carry
   // the stainless steel handrail on cast brackets.
   const w=q.len/2
   handrail(q,q.len,lo+.902,hi+.902,z,l)
   for(const d of [-1,1]){
    const H=d<0?lo:hi
    if(H>deck-.927)q.pole(w*d,z,deck-.031,H+.927-deck,.017,steel,M.METAL,.017,6,false)
   }
  }
 }
 if(l){
  const q=span(b,...a)
  q.flat(0,y+.006,0,q.len,.014,0x807d74,M.STONE)
 }
 if(under){
  b.quad(position(a[0],soffit),position(a[1],soffit),position(v[1],soffit),position(v[0],soffit),
   0xbdb6a7,M.CONCRETE,down,null,.83)
  if(l)b.tube(position(spanMid(a),soffit-.024),position(spanMid(v),soffit-.024),.019,.019,steel,M.METAL,6,false)
 }
}
function underLights(b,rows,l){
 const mid=([z,x,X])=>[(x+X)/2,z]
 const a=mid(rows[1]),v=mid(rows[2])
 for(let i=0;i<5;i++)bulkhead(frame(b,between(a,v,(i+.5)/5),pi/2,soffit-.029),l)
}
function walkStrip(b,a,end,y,t,hue){
 const left=between(a[0],end[0],t),right=between(a[1],end[1],t)
 b.quad(position(a[0],y),position(a[1],y),position(right,y),position(left,y),hue,M.MATTE,up)
}
function stair(b,r,l){
 const {marks,style}=r,east=style==='east'
 const center=style==='central',fork=style==='fork'
 for(let j=0;j<marks.length;j++){
  const {a,b:v,y,h}=marks[j],lo=spanMid(a),hi=spanMid(v)
  const q=span(b,...a)
  const d=q.v*(hi[0]-lo[0])-q.u*(hi[1]-lo[1])>0?1:-1
  q.box(0,(y+h)/2,-d*.012,q.len+.009,h-y+.005,.025,0xaaa28e,M.CONCRETE,15)
  const nosing=j===0||j===marks.length-1
  if(l||nosing)walkStrip(b,a,v,h+.006,nosing?.183:.108,nosing?0xe2bb41:0x737572)
  if(l===2)walkStrip(b,a,v,h+.008,.028,0xe1d5bd)
  // Both eastern stairs are in a trench. On the west the inside of
  // each branching stair is exposed to one of the planted wells.
  if(east)continue
  for(let i of center?[0,1]:[0]){
   const e=span(b,a[i],v[i]),base=low+.893
   if(h<base)continue
   e.box(0,(h+base)/2,0,e.len+.019,h-base+.099,.109,0xb6ac9b,M.CONCRETE,15)
   e.box(0,h+.036,0,e.len+.009,.061,.114,0xc1b9ac,M.CONCRETE,31)
  }
 }
 for(let i of [0,1]){
  const changes=[0]
  if(fork&&i===1)changes.push(r.a[1][1]<r.b[1][1]?12:14)
  changes.push(marks.length)
  for(let j=1;j<changes.length;j++){
   const from=marks[changes[j-1]],to=marks[changes[j]-1]
   const a=from.a[i],v=to.b[i],q=span(b,a,v)
   const [x,z]=from.a[1-i]
   const d=q.u*(z-a[1])-q.v*(x-a[0])>0?1:-1
   const inside=center||fork&&i===0
   const S=from.y+1.025,E=to.h+1.025
   handrail(q,q.len,S,E,d*(inside?.045:.094),l,.025,pipe,inside)
   if(l){
    if(inside){
     const w=q.len/2,n=ceil(q.len/.141)
     q.beam([-w,S-.773,d*.045],[w,E-.773,d*.045],.047,.043,pipe,M.METAL)
     for(let k=0;k<=n;k++){
      const h=mix(S,E,k/n)
      q.box(k*q.len/n-w,h-.383,d*.045,.019,.783,.022,pipe,M.METAL,15)
     }
    }else if(q.len>2.29){
     for(let x of [-.28,.28]){
      const r=q.sub(x*q.len,0,d<0?pi:0,mix(S,E,x+.5)-.36)
      r.box(0,0,.045,.231,.144,.108,0x99634d,M.METAL)
      r.flat(0,-.074,.067,.204,.077,tube,M.GLOW)
     }
    }
   }
  }
 }
}
function crossBore(b,_,l){
 const [west,east]=bore
 const q=span(b,spanMid(west),spanMid(east)),len=q.len
 const shell=(u,t)=>between(between(west[0],west[1],t),between(east[0],east[1],t),u)
 const crown=t=>low+2.438+.206*(1-(2*t-1)**2)
 // Shallow cast barrel with a metal conduit and tube lights tucked
 // underneath each haunch. The six light pools match CalUnder.metal.
 const segments=l?14:6
 for(let j=0;j<segments;j++){
  const t=j/segments,T=(j+1)/segments
  const p=(u,t)=>position(shell(u,t),crown(t))
  const slope=(crown(T)-crown(t))*segments/2.849
  b.quad(p(0,t),p(1,t),p(1,T),p(0,T),0xc0b8a5,M.CONCRETE,unit(-q.v*slope,-1,q.u*slope))
 }
 for(const s of [0,1]){
  const A=west[s],B=east[s],y=low+2.438
  const f=span(b,A,B),d=s?-1:1
  const normal=unit(-d*f.v,0,d*f.u)
  b.quad(position(A,low-.05),position(B,low-.05),position(B,y+.01),position(A,y+.01),
   lining,M.CONCRETE,normal,null,[.63,.63,1,1])
  const w=f.len/2
  const h=low+2.189,z=d*.091
  f.box(0,low+.068,d*.012,f.len,.146,.022,0x9b9688,M.CONCRETE)
  f.pipe([-w,h,z],[w,h,z],.089,0x998f78,M.METAL,.089,l?10:6)
  for(let i=0;i<6;i++){
   const x=f.len*(i+.5)/6-w
   f.pipe([x-.456,h,z],[x+.456,h,z],.094,tube,M.GLOW,.094,l?10:6)
   if(l)for(const X of [x-.482,x+.482,x+1.247]){
    f.pipe([X-.028,h,z],[X+.028,h,z],.103,0x80725f,M.METAL,.103,10)
    f.box(X,h,0,.081,.122,.097,slate,M.METAL)
   }
  }
  if(l){
   for(let j=1;j<8;j++)f.front(f.len*j/8-w,low+1.29,d*.003,.014,2.30,0x999384,M.CONCRETE)
   for(let X of [-w+.306,w-.306]){
    const v=f.sub(X,d*.017,d<0?pi:0,low+1.61)
    v.box(0,0,0,.204,.356,.024,0xf0ede2,M.METAL)
    sign(v,0,.069,.016,.169,.089,'WALK',iron,'Narrow',650)
    sign(v,0,-.054,.016,.169,.089,'BIKES',iron,'Narrow',650)
   }
  }
 }
 if(!l)return
 q.flat(0,low+.006,0,len,.012,0x777467,M.STONE)
 for(let i=1;i<7;i++)q.flat(len*(i/7-.5),low+.005,0,.014,2.839,0x787269,M.STONE)
 for(let X of [-len/2+.531,len/2-.531])drain(q.sub(X,0,pi/2,low),2.762,l)
}
// A round safety mirror at the blind turn beside the east stairs.
function convex(b,_,l){
 const q=new Frame(b,-183.477,2632.41+calOffset,1.009,low+1.882)
 q.pipe([0,0,-.112],[0,0,.091],.029,slate,M.METAL)
 q.disk(0,0,.101,.375,.375,0x333937,M.METAL,20)
 if(!l)return
 q.disk(0,0,.106,.357,.357,0xbab7a6,M.METAL,20)
 q.ball(0,0,.126,.347,0x778c8f,M.CHROME,.347,.077,16)
}
function foliage(b,[points,h],l){
 const ring=points.flat(),r=rng(h*222+ring[1])
 b.poly([ring],h-.025,0x69523b,M.SOIL)
 if(!l)return
 const [x,z,X,Z]=bounds(ring),f=new Frame(b)
 for(let j=0;j<92;j++){
  const u=r.b(x,X),v=r.b(z,Z)
  if(!inside(u,v,ring))continue
  const near=points.some((s,i)=>{
   const [m,n]=projectToSegment(u,v,...s,...points[(i+1)%points.length])
   return hypot(m-u,n-v)<.19
  })
  if(near)continue
  const c=r.pick([0x849058,0x74854f,0x5f844c,0x829956])
  if(j%4)tuft(f,u,h-.041,v,.462,r.b(.239,.361),c,r)
  else bush(f,u,h-.044,v,.36,r.b(.259,.471),c,r,1,j%8?0:0xf2c878)
 }
}
export function stationSite(insert){
 const add=(a,v,fn,item)=>insert(...midpoint(a,v),fn,item,distance(a,v)/2+2)
 for(const k of skirts)add(k.a,k.b,wall,k)
 for(const r of bridges)add(r.a,r.b,across,r)
 for(const v of bays)add(spanMid(v.a),spanMid(v.b),ramp,v)
 for(const r of flight)add(spanMid(r.a),spanMid(r.b),stair,r)
 for(const p of planters)insert(...p[0][0],foliage,p,7)
 for(const t of [westRamp,eastRamp])insert(t[1][1],(t[1][0]+t[2][0])/2,underLights,t,13)
 add(spanMid(bore[0]),spanMid(bore[1]),crossBore,null)
 insert(-183.533,2632.41+calOffset,convex,null,1)
}
