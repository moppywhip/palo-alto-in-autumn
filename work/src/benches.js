// @ts-check
/** @import {Placement} from '../types/geometry.js' */
/** @import {Seat, Side, SeatIndex, SeatRegistry, SeatWorld, Seeker, StreetScene, Floor} from '../types/seating.js' */
// Public seating is registered alongside the actual planks and stone.
// Each row is in its own frame. Use +z toward the sitter's knees.
// Keep the original walkable point for getting up. The camera and body
// have a separate anchor so we never walk the motor through a solid seat.
import {seated} from './pose.js'
import {abs,cos,sin,pi,hypot} from './palette.js'
/** @param {SeatRegistry} g @param {Placement} f @param {string} site @param {number} inset @param {number} top */
function register(g,f,site,inset,top){
 const rows=g.seatRows??=[]
 const center=f.a+pi/2
 const u=cos(center),v=sin(center)
 const [x,base,z]=f.p(inset,0,.038)
 // Set the pack down clear of the legs toward the middle of the row.
 /** @type {Seat} */
 const seat={site,x,z,base,layer:g.layer,center,u,v,side:inset<0?-1:1,raise:top-.465}
 rows.push(seat)
 return seat
}
/** @param {SeatRegistry} g @param {Placement} f @param {string} site */
export function seatRow(g,f,site,count=2,spacing=.862,top=.465){
 for(let i=0;i<count;i++)register(g,f,site,spacing*(i-(count-1)/2),top)
}
// At a cafe the approach is parallel to the edge of the table.
// Only opt in free chairs with a side aisle. A seated player faces
// the table, and standing up restores the point in that same aisle.
/** @param {SeatRegistry} g @param {Placement} f @param {string} site @param {Side} side */
export function diningSeat(g,f,site,side,top=.465,foot=0){
 const s=register(g,f,site,0,top)
 s.aisle=true
 s.side=side
 if(foot)s.foot=foot
 return s
}
/** @param {number} x @param {number} z */
const cell=(x,z)=>Math.floor(x/4)*10000+Math.floor(z/4)
/** @param {Floor} g @param {number} x @param {number} z */
const close=(g,x,z)=>g.occupied(x,z,.292)||g.inside(x,z)
// At a crowded round table the neighbouring backrest blocks the direct
// approach from the side. Step in diagonally from the space behind it.
// Use this same clear spot for both the spatial index and the live test.
/** @param {Seat} s @param {Side} [side] @returns {[dx:number,dz:number,distance:number]} */
export function seatApproach(s,side=s.side){
 // The Lowell bench faces the street. Approach it from the walk
 // directly behind the backrest so standing restores a safe position.
 if(s.walkBehind)return [-s.u,-s.v,.898]
 if(s.instrument)return [-s.u,-s.v,.766]
 if(s.corner){
  const x=-.66,z=Math.sqrt(1-x*x)*side
  return [x*s.u-z*s.v,x*s.v+z*s.u,.801]
 }
 return s.aisle?[-s.v*side,s.u*side,s.approach??.631]:[s.u,s.v,.781]
}
/** @param {StreetScene} world */
export function openSeats(world){
 const {static:fixed,patrons}=world.life.crowd
 const guests=fixed.concat(patrons)
 /** @type {SeatIndex} */
 const places=new Map()
 for(const s of world.nav.seatRows||[]){
  const g=s.layer?world.nav.above(s.layer):world.nav
  const {x,z,u,v,base}=s
  for(let a of fixed){
   if(a.act!==seated||a.support||abs(a.x-x)>.64||abs(a.z-z)>.64)continue
   if(hypot(a.x-x,a.z-z)<.632&&abs(a.y-base)<.13)a.support={foot:0,raise:s.raise,bench:true}
  }
  /** @param {number} X @param {number} Z @param {number} reach */
  const crowded=(X,Z,reach)=>guests.some(a=>abs(a.x-X)<reach&&abs(a.z-Z)<reach&&abs(a.y-base)<1.58&&
   (a.x-X)**2+(a.z-Z)**2<reach*reach)
  if(crowded(x,z,.683)||crowded(x+.515*u,z+.515*v,.646))continue
  // The survey mesh loads after the JS world. Its seat positions
  // are sampled offline. Recheck the actual floor and approach in
  // nearBench once the player is on the live walking mesh.
  /** @param {number} x @param {number} z @param {number} limit */
  const level=(x,z,limit)=>s.survey||abs(g.floor({x,z})-base)<=limit
  /** @param {Side} side */
  const room=side=>{
   const a=s.aisle?.091:.586,b=(s.packOffset??(s.aisle?.467:.383))*side
   const X=x+a*u-b*v,Z=z+a*v+b*u
   return !crowded(X,Z,.404)&&!g.occupied(X,Z,s.aisle?.142:.083)&&level(X,Z,.1)
  }
  // Single chairs along a wall can face either way. Check the whole
  // approach on each side, including the player's standing position.
  // Paired chairs reject the inside approach against their neighbour.
  /** @param {Side} side @returns {[x:number,z:number] | null} */
  const approach=side=>{
   if(!room(side))return null
   const [a,b,d]=seatApproach(s,side)
   const X=x+a*d,Z=z+b*d
   if(close(g,X,Z)||!level(X,Z,.183)||(s.aisle&&crowded(X,Z,.551)))return null
   return [X,Z]
  }
  let point=approach(s.side)
  if(!point){
   const other=s.side===1?-1:1
   point=approach(other)
   if(!point)continue
   s.side=other
  }
  const [X,Z]=point
  // Cache the short list of seats within reach, including across a
  // bucket boundary. No city-wide distance search per displayed frame.
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
   const k=cell(X,Z)+i*10000+j,list=places.get(k)
   if(list)list.push(s)
   else places.set(k,[s])
  }
 }
 return places
}
/** @param {SeatWorld} world @param {Seeker} p */
export function nearBench(world,p){
 if(p.cut||p.terrace||p.lift||p.below)return null
 const choices=world.benches?.get(cell(p.x,p.z))
 if(!choices)return null
 const g=p.deck?.layer?world.nav.above(p.deck.layer):world.nav
 let found=null,best=Infinity
 for(const s of choices){
  const dx=p.x-s.x,dz=p.z-s.z
  if(abs(dx)>1.58||abs(dz)>1.58)continue
  const [u,v,reach]=seatApproach(s)
  const dist=dx*u+dz*v,off=dz*u-dx*v
  if(s.instrument){
   if(dist<.013||dist>1.43||abs(off)>1.16)continue
  }else if(dist<.41||dist>1.421||abs(off)>(s.aisle||s.survey?.527:.758))continue
  const cost=dist*dist+off*off*1.841
  if(cost>=best||abs(g.floor(p)-s.base)>.189)continue
  // Don't offer Q across a planter, handrail or a platform divider.
  const x=s.x+u*reach,z=s.z+v*reach,n=Math.ceil(hypot(x-p.x,z-p.z)/.116)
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
