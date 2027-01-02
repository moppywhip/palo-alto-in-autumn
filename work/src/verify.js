// Run off the render thread at build time. A malformed primitive can
// have perfectly finite coordinates yet cover the entire map. Bound
// each streamed mesh in local metres before it enters the light bake.
// Match surveyTimber in mac/Uniform.inc. Labels and campus textures get
// remapped by the native ray builder. A wall must never start in that range.
import {M} from './palette.js'
export const firstRayCode=235
const printedFloor=M.QUATREFOIL&255
export function checkCell(cell,b){
 const radius=93+Math.max(0,cell.extra),p=b.v
 // The old storefront atlas and the substitute room on service doors
 // have no renderer. Reject them in every streamed level of detail.
 for(let i=0,j=3;i<b.vi*5;i+=5,j+=4){
  const m=b.n[j]&255
  // The glazed restaurant floor uses horizontal world coordinates.
  // A sloped facet needs roof UVs and the much rougher clay finish.
  if(m===printedFloor&&b.n[j-2]<125)
   throw Error('Cell '+cell.k+' has decorative floor material on a slope at '+p.subarray(i,i+3))
  if(m>=firstRayCode)throw Error('Cell '+cell.k+' has ray-only material '+m+' at vertex '+i/5)
  if(m===24||(m>=50&&m<=57))throw Error('Cell '+cell.k+' has retired shop material '+m+' at vertex '+i/5)
  if(!(Math.abs(p[i]-cell.x)<=radius&&Math.abs(p[i+2]-cell.z)<=radius&&p[i+1]>-60&&p[i+1]<180&&Number.isFinite(p[i+3]+p[i+4]))){
   throw Error('Cell '+cell.k+' at '+[cell.x,cell.z]+' radius '+radius+' invalid vertex '+i/5+' '+p.subarray(i,i+5))
  }
 }
}
