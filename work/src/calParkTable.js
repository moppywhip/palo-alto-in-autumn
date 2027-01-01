// Raised crosswalk on Park Boulevard just north of Grant. The road
// survey has a short flat crown and two nearly straight approaches.
// Use the same longitudinal section for the mesh, pedals and curb lips.
import {atAsh} from './calAshPlan.js'
import {M,abs,max,min} from './palette.js'

export const tableTop=.128
const mid=190.054,flat=1.628,toe=3.773,west=237.966,east=250.103
export function nearTable(x,z){
 return abs(x+323.031)<8.7&&abs(z-2678.011)<6.77
}
function profile(v){
 return tableTop*min(1,max(0,(toe-abs(v-mid))/(toe-flat)))
}
export function parkRise(x,z){
 if(!nearTable(x,z))return null
 const [u,v]=atAsh(x,z)
 if(u<west-.056||u>east+.056||abs(v-mid)>toe+.001)return null
 return profile(v)
}
export function parkPaving(f){
 const p=(u,v,y=0)=>f.p(u,profile(v)+y,v)
 const bounds=[mid-toe,mid-flat,mid+flat,mid+toe]
 for(let i=0;i<3;i++){
  const a=bounds[i],b=bounds[i+1]
  // Enter the kerb by a few centimetres to cover the gutter line.
  f.b.quad(p(west-.053,b),p(east+.052,b),p(east+.052,a),p(west-.053,a),0x535157,M.ROAD)
 }
 // Paired white triangles on the two inclined faces. The chevron
 // points up the slope, so the southern pair faces the other way.
 for(const side of [-1,1])for(const u of [242.309,245.947]){
  const tip=mid+side*(flat+.098),end=mid+side*(toe-.105)
  const v=(tip+end)*.5,stain=0xe5e2d2
  for(const d of [-1,1]){
   const strip=[p(u,tip,.009),p(u+d*1.523,end,.009),p(u+d*.875,end,.009),p(u,v-.143*side,.009)]
   if(side*d>0)strip.reverse()
   f.b.quad(...strip,stain,M.WHITELINE)
  }
  const core=[p(u,v+.099*side,.009),p(u+.564,end,.009),p(u-.564,end,.009)]
  if(side>0)core.reverse()
  f.b.tri(...core,stain,M.WHITELINE)
 }
}
