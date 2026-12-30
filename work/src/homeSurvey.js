// Sites described in the street elevation frame. Public walks and
// collision geometry use the same registers as the three mesh passes.
import {edge} from './mesh.js'
import {rng} from './palette.js'
import {facing,cottage,yard} from './porchFrame.js'
import {addisonPlans} from './addison.js'
import {emersonPlans} from './emersonSouth.js'

export const surveyHomes=new Map()
for(const street of [addisonPlans,emersonPlans]){
 for(const [id,plan] of Object.entries(street)){
  if(surveyHomes.has(+id))throw Error('Two street elevations assigned to '+id)
  surveyHomes.set(+id,plan)
 }
}

export function prepareHomes(data){
 if(data.surveyHomes)return
 data.surveyHomes=true
 const frontages=[]
 for(const row of data.b){
  const o=surveyHomes.get(row[0])
  if(!o)continue
  const site=row[11],f=facing(null,row),w=edge(row[4],row[5]).w
  if(o.fit)row[10]=o.fit(row)
  // Keep the original index of each rear fence for the city survey and
  // the driveway array for the matching dropped curb. Some corner lots
  // have a side entrance and no break in the front planting strip.
  if(o.streetDrive===false)site[2][3]=null
  const fences=(site[4]||[]).map(e=>e[0]===5&&e[2]<-.7&&e[4]<-.7?e:[0])
  row[11]=[...site.slice(0,3),null,fences]
  // Clip the old bed to the new yard. Trees use the independent survey.
  const [d,a,b]=site[2]
  frontages.push([f,Math.min(-w/2,a),Math.max(w/2,b),d+.169])
 }
 if(!data.shrub||!frontages.length)return
 const out=[]
 loop:for(let i=0;i<data.shrub.length;i+=3){
  const x=data.shrub[i]/8,z=data.shrub[i+1]/8
  for(const [f,a,b,d] of frontages){
   const dx=x-f.x,dz=z-f.z
   const u=dx*f.u+dz*f.v
   if(u<a||u>b)continue
   const v=dz*f.u-dx*f.v
   if(v>-.346&&v<d)continue loop
  }
  out.push(data.shrub[i],data.shrub[i+1],data.shrub[i+2])
 }
 data.shrub=out
}

export function surveyHome(b,row,l,nav){
 const k=row[0],o=surveyHomes.get(k)
 const frame=nav?{f:facing(null,row)}:cottage(b,row,o,l)
 yard(frame.f,row,o,l,nav)
 o.detail(frame,o,l,nav,rng(k+78.8))
}
