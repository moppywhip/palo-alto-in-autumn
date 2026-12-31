// California Avenue storefront construction. Draw the inside of a window
// bay behind the glass so changing the viewing angle reveals its displays.
import {M,pi,cos,sin,min,max,mix,tint} from './palette.js'
import {glass} from './display.js'
import {sign,pic,textFit} from './atlas.js'
import {span} from './willowApproachCraft.js'
import {cal} from './calBirchPlan.js'

export const dark=0x302f2c,ink=0x211f1e,metal=0xaba99f,paper=0xf9f4e9
export function panel(q,x,X,y,Y,z,c,m=M.STUCCO){
 q.front((x+X)/2,(y+Y)/2,z,X-x,Y-y,c,m)
}
export function edge(q,x,z,X,Z,y,Y,c,m=M.STUCCO){
 const f=span(q,x,z,X,Z)
 f.front(0,(y+Y)/2,0,f.len,Y-y,c,m)
 return f
}
export function guard(g,q,x,z,X,Z,r=.043){
 const [a,,b]=q.p(x,0,z),[A,,B]=q.p(X,0,Z)
 g.wall(a,b,A,B,r)
}
export function surface(q,x,X,z,Z,y,c,m=M.STONE){
 q.flat((x+X)/2,y,(z+Z)/2,X-x,Z-z,c,m)
}
export function site(id,draw,walls,grade,extent){
 return {id,draw,walls(g){walls(g,cal(null))},prepare(data,r){if(r[11])r[11]=null},grade,extent}
}

// The frame sits proud of the glass. Set door indices individually to
// preserve the actual widths and changing spacing of the storefront panes.
export function sash(q,l,joints,{
 base=.159,sill=.353,head=3.142,transom=2.379,doors=[],width=.058,
 coating=.369,frame=dark,fill=0xb9a990,skirt=M.STUCCO,blind=0,kick=.127,
 num='',lock=0,clear=false,turn=false
}={}){
 const count=joints.length-1,depth=.091
 for(let i=0;i<=count;i++){
  const x=joints[i],end=i===0||i===count,thick=end?width*1.25:width
  const y=doors.includes(i)||doors.includes(i-1)?base:sill
  q.box(x,(head+y)/2,0,thick,head-y+.021,end?.138:depth,frame,M.METAL,turn?15:31)
  if(l===2)q.front(x,(head+y)/2,(end?.069:.0455)+.002,.29*thick,head-y,tint(frame,1.218),M.METAL)
  if(i===count)continue
  const X=joints[i+1],u=(x+X)/2,w=X-x,d=doors.includes(i)
  const b=d?base:sill
  if(!d&&sill>base+.014){
   q.box(u,(sill+base-.066)/2,-.018,w,sill-base+.066,.198,fill,skirt,3)
   q.box(u,sill-.029,0,w,.055,.223,tint(fill,1.083),M.STONE,turn?3:51)
  }
  // A darkened vacant unit has paper behind the glazing. Full height
  // backing is deliberately recessed inside the deep side channels.
  if(l||clear){
   glass(q,u,w,b,head,0,coating)
   if(blind){
    q.front(u,(b+head)/2,-.083,w,head-b,blind,M.MATTE)
    if(l===2)q.front(u-.414*w,(b+head)/2,-.081,.019,head-b,tint(blind,.947))
   }
  }else q.front(u,(b+head)/2,-.016,w,head-b,blind||0x45464a,M.WINDOW)
  for(let y of [b,head,transom]){
   if(y<b||y>head||(!transom&&y===0))continue
   const h=y===transom?width:width*1.246
   q.box(u,y,0,w,h,.112,frame,M.METAL,turn?3:51)
  }
  if(!d)continue
  const left=doors.includes(i-1),right=doors.includes(i+1)
  const openSide=left||(!right&&lock<0)?-1:1
  const a=u+(w*.5-.114)*openSide
  q.box(u,base+kick*.5,.009,w-.043,kick,.074,frame,M.METAL,3)
  q.box(u,base-.002,.061,w-.005,.022,.276,metal,M.METAL,17)
  if(!l)continue
  if(num&&doors[0]===i&&transom&&head-transom>.153){
   const center=right?X:u
   sign(q,center,transom+(head-transom)*.448,.065,min(w*.688,.582),min(.232,(head-transom)*.615),String(num),paper,'Sans',700,4)
  }
  const j=base-.159
  q.pole(a,.118,.941+j,.432,.018,metal,M.CHROME,.018,7)
  for(let y of [.984,1.328])q.pipe([a,y+j,0],[a,y+j,.119],.016,metal,M.CHROME,.016,6,false)
  if(l<2)continue
  q.box(a,1.139+j,.006,.047,.194,.036,frame,M.METAL)
  q.disk(a,.822+j,.045,.022,.022,metal,M.CHROME,8)
  const bar=transom||head
  q.box(u-openSide*(w*.5-.199),bar-.083,-.054,.272,.08,.075,metal,M.METAL)
  q.front(u,.206+j,.048,w-.175,.021,tint(frame,1.231),M.METAL)
 }
}

export function room(q,l,a,A,H,d,c,floor=0xb19774,m=M.STRIP_OAK,side=0){
 if(!l)return
 const x=(a+A)/2,w=A-a,z=-d*.5,y=(H+.157)/2,h=H-.157
 q.front(x,y,-d,w,h,tint(c,.697),M.STUCCO)
 q.flat(x,.157,z,w,d,floor,m)
 q.box(x,H+.098,z,w,.196,d,tint(c,.818),M.STUCCO,32)
 if(side!==-1)edge(q,a,0,a,-d,.157,H,tint(c,.876))
 if(side!==1)edge(q,A,-d,A,0,.157,H,tint(c,.932))
}
export function blade(q,l,x,y,z,w,h,label,c=paper,face='Sans',ital=false,weight=750,tracking=2){
 const uv=pic(['cal birch',label,face,ital,weight,tracking].join(' '),min(472,max(96,Math.round(60*w/h))),60,
  (ctx,W,H)=>textFit(ctx,label,W*.5,H*.5,W*.979,H*.92,face,weight,'#fff',tracking,ital))
 if(l){
  const n=l===2?4:2
  for(let i=0;i<n;i++)sign(q,x-.012*(n-i),y-.013*(n-i),z-.009*(n-i),w,h,uv,0x302924)
 }
 sign(q,x,y,z,w,h,uv,c)
}

// A barrel in the x direction can have flat lower wings, a raised
// off-centre ridge or two adjacent spans. Heights are absolute.
export function vault(q,profile,z,Z,c=0xbdb5a8,m=M.TIN){
 for(let j=1;j<profile.length;j++){
  const [a,h]=profile[j-1],[b,H]=profile[j]
  q.b.quad(q.p(a,h,z),q.p(a,h,Z),q.p(b,H,Z),q.p(b,H,z),c,m)
 }
}
export function parabola(x,X,eave,peak,n=12){
 return Array.from({length:n+1},(_,i)=>{
  const t=i/n
  return [mix(x,X,t),eave+(peak-eave)*4*t*(1-t)]
 })
}
// Hide the light gap between a raised cornice and the barrel roof.
export function closeEnd(q,profile,z,c,end=false){
 for(let i=1;i<profile.length;i++){
  const [x,h]=profile[i-1],[X,H]=profile[i],y=min(h,H)-.411
  const p=[q.p(x,y,z),q.p(X,y,z),q.p(X,H,z),q.p(x,h,z)]
  q.b.quad(...(end?p.reverse():p),c,M.STUCCO)
 }
}
export function ventilator(q,l,x,y,z,w,d,h,shade=0x99938a){
 q.box(x,y+.064,z,w+.068,.216,d+.052,0x77736d,M.METAL,15)
 q.box(x,y+.164+h/2,z,w,h,d,shade,M.METAL,31)
 const r=min(d,w)*.353,H=y+h+.164
 q.pole(x,z,H-.009,.064,r,0x4c4948,M.METAL,r,l?14:8)
 if(!l)return
 q.front(x,y+.18+h/2,z+d/2+.004,w*.768,h*.637,tint(shade,.628),M.FLUTED_METAL)
 q.pole(x,z,H+.04,.042,.176*r,metal,M.METAL)
 for(let i=0;i<4;i++){
  const a=pi*i/2
  q.pipe([x,H+.067,z],[x+cos(a)*r,H+.067,z+sin(a)*r],.012,metal,M.METAL,.013,4,false)
 }
}
export function serviceDoor(q,l,x,y,w,h,c=dark,window=false){
 const t=y+h
 q.box(x,y+h/2,.042,w+.163,h+.081,.086,tint(c,.695),M.METAL,29)
 q.front(x,y+h/2,.094,w,h,c,M.METAL)
 if(window)q.front(x,t-.556,.102,w*.65,.632,0x646962,M.WINDOW)
 if(!l)return
 q.front(x,y+.132,.1,w-.02,.224,tint(c,1.086),M.METAL)
 q.box(x+w/2-.118,y+.972,.129,.072,.209,.067,metal,M.METAL)
 q.pipe([x+w/2-.119,y+.982,.167],[x+w/2-.241,y+.982,.177],.013,paper,M.CHROME)
 if(l===2)for(let H of [.352,1.66])q.pole(x-w/2-.005,.105,H+y,.132,.013,metal,M.CHROME)
}
export function conduit(q,l,x,w,h,z=.092){
 if(!l)return
 q.box(x,1.476,z,w,.873,.212,0x868478,M.METAL,61)
 const n=w>.783?3:2
 for(let i=0;i<n;i++){
  const X=x+w*((i+.5)/n-.5)
  q.pipe([X,1.631,z+.087],[X,1.631,z+.186],.073,metal,M.METAL,.068,10)
  q.disk(X,1.631,z+.188,.053,.053,0x47505a,M.WINDOW,9)
  q.pole(X,z,1.926-.058,h-1.868,.022,metal,M.METAL,.021,6)
  if(l===2){
   q.pole(X,z,.12,.973,.026,metal,M.METAL,.025,6)
   q.front(X,1.411,z+.108,.085,.05,paper)
   q.front(X,1.277,z+.11,.021,.102,dark)
  }
 }
}
