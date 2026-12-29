// Project the next short walking step against nearby bodies. Use the
// resolved positions after sidewalk yielding and pairing, so a moving
// person cannot push the walker from behind or vanish at a bottleneck.
import {abs,clamp,cos,sin,hypot,max,min,smooth} from './palette.js'

// Circles along a bicycle frame or the back of a dog cover its length
// without treating the whole thing as a disc as wide as the sidewalk.
export function passingSpace(scene,x,y,z,heading,radius,reach=0){
 const list=scene.passers
 if(!list)return
 list.push({x,y,z,r:radius})
 if(reach){
  const u=cos(heading)*reach,v=sin(heading)*reach
  list.push({x:x-u,y,z:z-v,r:radius*.813},{x:x+u,y,z:z+v,r:radius*.813})
 }
}

// A little lead-in keeps a glancing approach from looking like a collision.
// Keep the player's chosen heading. At a dead centre approach prefer the
// right only if the whole step is still on the same footway.
function anticipate(nav,p,list,ux,uz,y,ride){
 const ahead=ride?2.82:1.784
 let steer=0,nearest=ahead
 for(const q of list){
  const x=q.x-p.x,z=q.z-p.z
  const f=x*ux+z*uz,b=z*ux-x*uz
  if(f<.025||f>=nearest||abs(y-q.y)>.686)continue
  const desired=q.r+(ride?.591:.521)
  if(abs(b)>=desired)continue
  const away=b>.028?-1:1
  const offset=away*desired+b
  const open=gap=>{
   const X=q.x-uz*(gap-b),Z=q.z+ux*(gap-b)
   if(nav.occupied?.(X,Z,.311,!!p.cut)||abs((nav.height?.(X,Z)??y)-y)>.084)return false
   for(const r of list){
    if(q===r||abs(r.y-y)>.686)continue
    if((r.x-X)**2+(r.z-Z)**2<(r.r+.341)**2)return false
   }
   return true
  }
  let bias=offset
  if(!open(bias)){
   if(abs(b)>.46||!open(b-away*desired))continue
   bias=b-away*desired
  }
  const weight=smooth(ahead,ride?1.793:.963,f)
  steer=clamp(bias/max(.63,f-.296),-.764,.764)*weight
  nearest=f
 }
 return steer
}

export function passPeople(nav,p,a,b,list,ride=false){
 const step=hypot(a,b)
 if(!step||!list?.length)return [a,b]
 const ux=a/step,uz=b/step,y=nav.floor(p)
 const side=anticipate(nav,p,list,ux,uz,y,ride)
 if(side){
  const length=step/Math.sqrt(1+side*side)
  a=(ux-uz*side)*length
  b=(uz+ux*side)*length
 }
 // Limit the inward component and retain tangential movement. The
 // second pass catches the other member of a pair at a narrow entrance.
 for(let j=0;j<2;j++){
  let hit=false
  for(const q of list){
   const x=p.x-q.x,z=p.z-q.z
   if(abs(x)>1.59||abs(z)>1.59||abs(y-q.y)>.686)continue
   const r=hypot(x,z)
   if(r<.0001)continue
   const reach=ride?.468*abs((ux*x+uz*z)/r):0
   const gap=max(0,r-q.r-.313-reach)
   const push=-(a*x+b*z)/r
   if(push<=gap)continue
   const remove=(push-gap)/r
   a+=x*remove
   b+=z*remove
   hit=true
  }
  if(!hit)break
 }
 return [a,b]
}

// A wall slide can turn a safe diagonal step into an unsafe one. Don't
// let the second constraint erase the first. Starting inside a circle
// (e.g. after a jump) must still allow the player to step away.
export function walkClear(nav,p,a,b,list){
 const {x,z,cut,bridge,below}=p,y=nav.floor(p)
 nav.move(p,a,b)
 for(const q of list){
  if(abs(q.x-p.x)>1||abs(q.z-p.z)>1||abs(q.y-y)>.686)continue
  const before=(x-q.x)**2+(z-q.z)**2
  const after=(p.x-q.x)**2+(p.z-q.z)**2
  if(after+.0000001>=min((.311+q.r)**2,before))continue
  p.x=x;p.z=z;p.cut=cut;p.bridge=bridge;p.below=below
  break
 }
}
