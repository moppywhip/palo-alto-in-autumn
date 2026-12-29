// Build-time, after room placement. Rasterize just the table-height
// triangles in the reach of seated customers into their local frame.
// This also sees cups, cutlery, display cases, uprights and window bars.
// Do this before discarding each full-detail square of the city.
import {seated,stool} from '../src/pose.js'
const {floor,ceil,max,min,abs,sin,cos,round}=Math
const side=88,half=44,rate=128
const key=(x,z)=>x*65536+z
const consider=a=>!a.support&&(a.act===seated||a.act===stool)
class Seat {
 constructor(a){
  this.guest=a
  this.y=a.y
  this.x=a.x;this.z=a.z
  this.c=cos(a.a)/a.s;this.s=sin(a.a)/a.s
  this.field=new Uint16Array(side*side)
 }
 receive(v,i,j,k){
  const a=this.guest
  const h=(v[i+1]-this.y)/a.s,p=(v[j+1]-this.y)/a.s,r=(v[k+1]-this.y)/a.s
  if(max(h,p,r)<.608||min(h,p,r)>1.102)return
  const c=this.c*rate,s=this.s*rate
  const x=v[i]-this.x,z=v[i+2]-this.z
  const u=v[j]-this.x,w=v[j+2]-this.z
  const m=v[k]-this.x,n=v[k+2]-this.z
  const X=c*x+s*z,Y=c*u+s*w,Z=c*m+s*n
  const left=max(0,ceil(min(X,Y,Z)-.001)),right=min(side-1,floor(max(X,Y,Z)+.001))
  if(left>right)return
  const L=c*z-s*x+half,M=c*w-s*u+half,N=c*n-s*m+half
  const low=max(0,ceil(min(L,M,N)-.001)),high=min(side-1,floor(max(L,M,N)+.001))
  if(low>high)return
  const den=(Y-X)*(N-L)-(Z-X)*(M-L)
  if(abs(den)<1e-6)return
  const fx=(N-L)/den,fz=(X-Z)/den,gx=(L-M)/den,gz=(Y-X)/den
  for(let t=low;t<=high;t++)for(let b=left;b<=right;b++){
   const u=(b-X)*fx+(t-L)*fz
   if(u<-.0001)continue
   const v=(b-X)*gx+(t-L)*gz
   if(v<-.0001||u+v>1.0001)continue
   const y=round(1000*(h+u*(p-h)+v*(r-h)))
   const cell=b+side*t
   if(y>=608&&y<=1102&&y>this.field[cell])this.field[cell]=y
  }
 }
 palm(d){
  const g=this.field
  // Keep the fingertips on one clear area, with an open path from
  // the elbow. Leave map and menu items exactly as laid out.
  let best=null,cost=1e6
  for(let offset of [25,20,30,16,35]){
   const z=half+offset*d
   for(let x=13;x<=55;x++){
    const h=g[x+side*z]
    if(h<638||h>870)continue
    let flat=0,blocked=false
    for(let dz=-7;dz<=7&&!blocked;dz++){
     const row=(dz+z)*side
     for(let i=2;i<=x+18;i++){
      const y=g[i+row]
      if(y>h+2){blocked=true;break}
      if(i>=x+6&&i<=x+15&&abs(dz)<6&&abs(y-h)<=1)flat++
     }
    }
    if(blocked||flat<107)continue
    // The wrist is slightly nearer than the start of the flat patch.
    const X=x/rate-.028,D=d*offset/rate
    if((1.052-h*.001)**2+X*X>.482**2)continue
    const score=abs(X-.23)+abs(abs(D)-.191)*.87+abs(h-755)*.0014
    if(score<cost){
     best=[+X.toFixed(5),h/1000,+D.toFixed(5)]
     cost=score
    }
    break
   }
  }
  return best
 }
}
export class TableSurvey {
 constructor(crowd){
  this.bins=new Map()
  this.seats=[...crowd.static,...crowd.patrons].filter(consider).map(g=>new Seat(g))
  for(const a of this.seats){
   const x=a.x+.297*cos(a.guest.a),z=a.z+.297*sin(a.guest.a)
   for(let i=floor(x-.568);i<=floor(x+.568);i++)for(let j=floor(z-.568);j<=floor(z+.568);j++){
    const k=key(i,j)
    if(!this.bins.has(k))this.bins.set(k,[])
    this.bins.get(k).push(a)
   }
  }
 }
 gather(cell,b){
  const radius=cell.extra+56
  if(!this.seats.some(a=>abs(a.x-cell.x)<radius&&abs(a.z-cell.z)<radius))return
  const v=b.v,indices=b.i
  for(let at=0;at<b.ii;at+=3){
   const i=5*indices[at],j=5*indices[at+1],k=5*indices[at+2]
   if(v[i+1]>4.7&&v[j+1]>4.7&&v[k+1]>4.7)continue
   if(v[i+1]<.5&&v[j+1]<.5&&v[k+1]<.5)continue
   const left=floor(min(v[i],v[j],v[k])),right=floor(max(v[i],v[j],v[k]))
   const low=floor(min(v[i+2],v[j+2],v[k+2])),high=floor(max(v[i+2],v[j+2],v[k+2]))
   for(let x=left;x<=right;x++)for(let z=low;z<=high;z++){
    const list=this.bins.get(key(x,z))
    if(!list)continue
    for(let p of list){
     if(p.last===at&&p.cell===cell)continue
     p.last=at;p.cell=cell
     p.receive(v,i,j,k)
    }
   }
  }
 }
 result(){
  return this.seats.map(s=>{
   const a=s.guest
   return [a.index,round(1000*a.x),round(1000*a.z),s.palm(-1),s.palm(1)]
  })
 }
}
