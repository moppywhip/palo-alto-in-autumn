// At Hamilton the survey polygons are offset across the adjoining properties.
// The widths below follow the deed line, existing-condition sheets and the
// elevated roof edges in the point cloud. The east stair at 164 is 6' 3".
import {surveyAprons} from './surveyAprons.js'
import {clamp} from './palette.js'
const foot164=[-39.629,151.588,-41.537,151.588,-41.537,152.314,-54.804,152.314,-54.804,172.915,-39.629,172.915]
const hotel=[-39.612,151.762,-31.918,151.762,-31.918,151.614,-15.967,151.614,
 -15.967,152.782,-13.331,152.782,-13.331,151.595,-9.136,151.595,
 -9.136,160.931,-9.517,160.931,-9.517,164.519,-9.136,164.519,
 -9.136,177.488,-39.612,177.488]
const garden=[-9.211,177.502,-9.211,187.044,-10.523,187.044,-10.523,189.488,-9.211,189.488,-9.211,190.493,-39.758,190.493,-39.758,177.502]
export const newTrees=[-18.116,-24.673,-31.714,-41.22,-49.618]
export const hoops=[-20.113,-23.447,-27.709,-30.343]
export const rampX=-14.649,rampZ=149.974,rise=.218,landing=.366,run=2.439
export function nobuSite(data){
 const index=new Map(data.b.filter(([id])=>id===59267||id===59268||id===59269||id===51647).map(r=>[r[0],r]))
 if(index.size!==4)return
 for(let [id,p]of [[59267,foot164],[59268,hotel],[51647,garden]])index.get(id)[4]=p.slice()
 // Extend the east pier of the 150–158 commercial block to the lot line.
 const front=index.get(59269)
 front[4]=[-54.818,174.02,-54.818,168.54,-54.826,168.5,-54.826,151.605,-76.84,151.05,-76.75,173.72]
 // Small, recently replanted individuals present in the 2025 street views.
 for(let [i,x]of newTrees.entries()){
  if(!data.t.some(([u,v])=>Math.hypot(x-u,v-148.697)<.7))
   data.t.push([x,148.697,1,[6.218,6.833,6.091,5.877,6.183][i],1.571+.021*i,.122,3,0,[10,7,-43,i*13-19,-34,25,51]])
 }
 surveyAprons(data,[[-35.756,147.992,0,1.986,1.45,.492]],59268)
}
export function nobuFoot(g,r){
 const id=r[0]
 if(id!==59267&&id!==59268&&id!==51647)return false
 if(id===59268){
  // Planters either side of the hotel ramp. Keep the full sidewalk open.
  g.poly(hotel,.096)
  g.poly([-31.837,150.737,-15.973,150.737,-15.973,151.568,-31.837,151.568],.072)
  g.poly([-13.333,150.689,-9.42,150.689,-9.42,151.594,-13.333,151.594],.068)
  for(let d of [-1,1])g.wall(rampX+d*1.141,rampZ+.043,rampX+d*1.141,152.573,.03)
  for(let x of hoops)g.wall(x-.322,148.476,x+.322,148.476,.054)
  g.wall(-6.348,181.493,-6.348,182.095,.043)
  g.disc(-39.157,151.146,.284)
 }else g.poly(id===59267?foot164:garden,.093)
 return true
}
export function nobuGrade(x,z){
 if(z>=rampZ&&z<152.881&&Math.abs(x-rampX)<1.266)return landing-rise+rise*clamp((z-rampZ)/run)
 return null
}
