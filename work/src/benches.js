// Public seating is registered alongside the actual planks and stone.
// Each row is in its own frame. Use +z toward the sitter's knees.
// Keep the original walkable point for getting up. The camera and body
// have a separate anchor so we never walk the motor through a solid seat.
import {seated} from './pose.js'
import {abs,cos,sin,pi,hypot} from './palette.js'
export function seatRow(g,f,site,count=2,spacing=.862,top=.465){
 const rows=g.seatRows??= []
 const center=f.a+pi/2
 const u=cos(center),v=sin(center)
 for(let i=0;i<count;i++){
  const inset=spacing*(i-(count-1)/2)
  const [x,base,z]=f.p(inset,0,.038)
  // Set the pack down clear of the legs toward the middle of the row.
  rows.push({site,x,z,base,center,u,v,side:inset<0?-1:1,raise:top-.465})
 }
}
const cell=(x,z)=>Math.floor(x/4)*10000+Math.floor(z/4)
const close=(g,x,z)=>g.occupied(x,z,.292)||g.inside(x,z)
export function openSeats(world){
 const g=world.nav,{static:fixed,patrons}=world.life.crowd
 const guests=fixed.concat(patrons)
 const places=new Map()
 for(const s of g.seatRows||[]){
  const {x,z,u,v,base}=s
  for(let a of fixed){
   if(a.act!==seated||a.support||abs(a.x-x)>.64||abs(a.z-z)>.64)continue
   if(hypot(a.x-x,a.z-z)<.632&&abs(a.y-base)<.13)a.support={foot:0,raise:s.raise,bench:true}
  }
  const crowded=(X,Z,reach)=>guests.some(a=>abs(a.x-X)<reach&&abs(a.z-Z)<reach&&abs(a.y-base)<1.58&&
   (a.x-X)**2+(a.z-Z)**2<reach*reach)
  if(crowded(x,z,.683)||crowded(x+.515*u,z+.515*v,.646))continue
  const d=.781,X=x+u*d,Z=z+v*d
  if(close(g,X,Z)||abs(g.floor({x:X,z:Z})-base)>.183)continue
  const room=side=>{
   const X=x+.586*u-.383*side*v,Z=z+.586*v+.383*side*u
   return !crowded(X,Z,.404)&&!g.occupied(X,Z,.083)&&abs(g.floor({x:X,z:Z})-base)<.1
  }
  if(!room(s.side)){
   s.side*=-1
   if(!room(s.side))continue
  }
  // Cache the short list of seats within reach, including across a
  // bucket boundary. No city-wide distance search per displayed frame.
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
   let k=cell(X,Z)+i*10000+j
   if(!places.has(k))places.set(k,[])
   places.get(k).push(s)
  }
 }
 return places
}
export function nearBench(world,p){
 if(p.cut||p.terrace||p.lift||p.below)return null
 const choices=world.benches?.get(cell(p.x,p.z))
 if(!choices)return null
 const g=world.nav
 let found=null,best=Infinity
 for(const s of choices){
  const dx=p.x-s.x,dz=p.z-s.z
  if(abs(dx)>1.58||abs(dz)>1.58)continue
  const dist=dx*s.u+dz*s.v,off=dz*s.u-dx*s.v
  if(dist<.41||dist>1.421||abs(off)>.758)continue
  const cost=dist*dist+off*off*1.841
  if(cost>=best||abs(g.floor(p)-s.base)>.189)continue
  // Don't offer Q across a planter, handrail or a platform divider.
  const x=s.x+s.u*.781,z=s.z+s.v*.781,n=Math.ceil(hypot(x-p.x,z-p.z)/.116)
  let blocked=false
  for(let i=1;i<n;i++){
   let a=p.x+(x-p.x)*i/n,b=p.z+(z-p.z)*i/n
   if(g.occupied(a,b,.21)||g.inside(a,b)){blocked=true;break}
  }
  if(blocked)continue
  found=s;best=cost
 }
 return found
}
