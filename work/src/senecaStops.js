// @ts-check
// Measured limit bars in Crescent Park. Distances are from the street axes.
// Positive Z in the resulting frame faces the approaching driver. Positive
// X is towards the signpost, beyond the end of the paint at the gutter.
import {terraceCorner} from './collegeTerracePlan.js'
import {Frame} from './mesh.js'
import {pi,cos,sin} from './palette.js'

/** @param {number} x @param {number} z */
export const crescentCorner=(x,z)=>x>1010&&x<1284&&z> -134&&z<444

/** @param {number} x @param {number} z @param {string} street @param {number} a @param {number} half */
export function limitBar(x,z,street,a,half){
 if(terraceCorner(x,z)){
  // A stop bar occupies only the inbound lane. The transverse survey
  // at College is wider than Stanford and California.
  const cross=street.endsWith('Avenue')?5.56:z>2500?6.16:z>2300?7.13:6.05
  const depth=cross+2.35,offset=half*.474
  return placed(x+cos(a)*depth+sin(a)*offset,z+sin(a)*depth-cos(a)*offset,a-pi/2,half*.927)
 }
 if(!crescentCorner(x,z))return
 // These approaches do not meet at the centre of the road survey.
 // Each mouth of the fork has an independent direction and setback.
 if(z< -100){
  if(street==='Lytton Avenue')return placed(1186.242,-124.27,1.479,3.776)
  if(street==='Seneca Street')return placed(1199.221,-122.18,.005,4.584)
  if(cos(a)>0)return placed(1204.637,-131.052,-1.592,3.41)
  return placed(1184.423,-136.441,2.675,4.084)
 }
 if(z>395&&x>1170){
  if(street==='Seneca Street')return placed(1193.909,409.319,-pi+.001,5.344)
  if(street==='Homer Avenue')return placed(1167.556,426.28,2.406,4.573)
  if(cos(a)<0)return placed(1169.351,439.936,.898,3.058)
  return placed(1209.432,404.09,-2.186,3.254)
 }
 if(street==='Fife Avenue')return placed(1267.052,373.191,-.675,3.854)
 // At Guinda two of the four junctions have actual transverse walks.
 // Those dimensions come from the street survey with the crossing.
 const dist=x<1100?(z>350?9.882:9.534):z<10?10.54:z<200?9.006:9.039
 const offset=half*.468
 return placed(x+cos(a)*dist+sin(a)*offset,z+sin(a)*dist-cos(a)*offset,a-pi/2,half*.929)
}
/** @param {number} x @param {number} z @param {number} a @param {number} width */
function placed(x,z,a,width){
 return {pose:new Frame(null,x,z,a),width}
}
