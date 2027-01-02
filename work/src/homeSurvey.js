// Sites described in the street elevation frame. Public walks and
// collision geometry use the same registers as the three mesh passes.
import {lincolnPitches,lincolnOutlines} from '../geo/lincolnPitches.js'
import {bryantPortico} from './bryantPortico.js'
import {porchFootprint,registerForecourt} from './stoops.js'
import {edge} from './mesh.js'
import {rng} from './palette.js'
import {facing,cottage,yard} from './porchFrame.js'
import {addisonPlans} from './addison.js'
import {emersonPlans} from './emersonSouth.js'
import {kingsleyPlans} from './emersonKingsley.js'
import {embarcaderoPlans} from './emersonAtEmbarcadero.js'
import {melvillePlans,melvillePalms} from './emersonMelville.js'
import {lincolnHigh} from './lincolnHigh.js'
import {lincolnPair} from './lincolnBryantEast.js'
import {crossGables} from './lincolnCrossGables.js'
import {pavilions,lincolnPalms} from './lincolnPavilions.js'
import {easternLincoln} from './lincolnWebster.js'
import {hodgesHouse} from './lincoln536.js'
import {lowLincoln} from './lincolnLow.js'
import {missionCorner} from './cowper1055.js'
import {lincolnArcade} from './lincolnArcade.js'
import {lincolnCourt} from './lincolnCourt.js'
import {waverleyStucco} from './lincolnStucco.js'
import {southgateFronts} from './southgateFronts.js'
import {prepareEscobita} from './escobitaYards.js'
import {prepareManzanita} from './manzanitaWalk.js'
import {bryantVeranda,churchillTree} from './bryantVeranda.js'
import {bryantDormer} from './bryantDormer.js'
import {bryantMission,terracePalms} from './bryantMission.js'
import {palmArcade,bryantPalms} from './bryantPalms.js'
import {wingHouse} from './lincolnWing.js'

export const surveyHomes=new Map()
for(const street of [addisonPlans,emersonPlans,kingsleyPlans,embarcaderoPlans,melvillePlans,lincolnHigh,lincolnPair,crossGables,wingHouse,pavilions,waverleyStucco,lincolnCourt,lincolnArcade,missionCorner,lowLincoln,hodgesHouse,easternLincoln,southgateFronts,palmArcade,bryantDormer,bryantVeranda,bryantPortico,bryantMission]){
 for(const [id,plan] of Object.entries(street)){
  if(surveyHomes.has(+id))throw Error('Two street elevations assigned to '+id)
  surveyHomes.set(+id,plan)
 }
}

export function prepareHomes(data){
 if(data.surveyHomes)return
 data.surveyHomes=true
 prepareEscobita(data)
 prepareManzanita(data)
 lincolnPalms(data)
 melvillePalms(data)
 bryantPalms(data)
 terracePalms(data)
 churchillTree(data)
 const frontages=[]
 data.surveyHomeCars=[]
 for(const row of data.b){
  const o=surveyHomes.get(row[0])
  if(!o)continue
  const outline=lincolnOutlines[row[0]]
  const original=outline&&facing(null,row)
  if(outline){
   row[4]=outline[0].slice()
   row[5]=outline[1]
   row[7]=[row[5],row[5]+2]
  }
  // On a corner the closest street may be the side of the house.
  // Establish the correct edge before deriving the walk and trimming vegetation.
  if(o.frontage){
   const {edge:i,curb,depth,left,right}=o.frontage
   row[5]=i
   row[6]=curb
   row[7]=Array.from(new Set([...row[7],i]))
   row[11]=[...row[11].slice(0,2),[depth,left,right,null]]
  }
  const site=row[11],f=facing(null,row),w=edge(row[4],row[5]).w
  if(o.parking)data.surveyHomeCars.push(...o.parking(f))
  if(lincolnPitches[row[0]])row[10]=lincolnPitches[row[0]]
  else if(o.fit)row[10]=o.fit(row)
  // Where a tree came from the canopy centre (source 3), the trunk can
  // stand well off centre. Leave all field-surveyed bases in place.
  if(o.tree&&data.t){
   const [x,z,X,Z]=o.tree
   const t=data.t.find(p=>p[6]===3&&p[0]===x&&p[1]===z)
   if(t){t[0]=X;t[1]=Z}
  }
  // Keep the original index of each rear fence for the city survey and
  // the driveway array for the matching dropped curb. Some corner lots
  // have a side entrance and no break in the front planting strip.
  if(o.streetDrive!==undefined)site[2][3]=o.streetDrive?o.streetDrive.slice():null
  const fences=(site[4]||[]).map((e,i)=>{
   if(o.fenceGaps?.includes(i))return [0]
   if(e[0]!==5||e[2]>=-.7||e[4]>=-.7)return [0]
   if(!original)return e
   // Moving the centre of a facade must leave the property boundary
   // in place. Reproject the two fence ends into the new local axes.
   const remap=(x,z)=>{
    const [X,,Z]=original.p(x,0,z)
    return [(X-f.x)*f.u+(Z-f.z)*f.v,(Z-f.z)*f.u-(X-f.x)*f.v]
   }
   return [e[0],...remap(e[1],e[2]),...remap(e[3],e[4]),...e.slice(5)]
  })
  row[11]=[...site.slice(0,3),null,fences]
  // Clip the old bed to the new yard. Trees use the independent survey.
  const [d,a,b]=site[2]
  frontages.push([f,Math.min(-w/2,a),Math.max(w/2,b),d+.169,-.346])
  if(o.court)frontages.push([f,...o.court])
 }
 if(!data.shrub||!frontages.length)return
 const out=[]
 loop:for(let i=0;i<data.shrub.length;i+=3){
  const x=data.shrub[i]/8,z=data.shrub[i+1]/8
  for(const [f,a,b,d,rear] of frontages){
   const dx=x-f.x,dz=z-f.z
   const u=dx*f.u+dz*f.v
   if(u<a||u>b)continue
   const v=dz*f.u-dx*f.v
   if(v>rear&&v<d)continue loop
  }
  out.push(data.shrub[i],data.shrub[i+1],data.shrub[i+2])
 }
 data.shrub=out
}

export function homeFootprint(nav,row){
 const plan=surveyHomes.get(row[0])
 if(!plan?.openDeck)return row[4]
 const i=plan.entranceEdge??row[5]
 return porchFootprint(nav,facing(null,row,i),row[4],i,plan)
}

export function surveyHome(b,row,l,nav){
 const k=row[0],o=surveyHomes.get(k)
 // At 181 Addison the entry recess and its custom stair face into
 // the yard. Keep the driveway and property line on the street edge.
 let shell=row
 if(o.entranceEdge!==undefined){shell=row.slice();shell[5]=o.entranceEdge}
 const frame=nav?{f:facing(null,shell)}:cottage(b,shell,o,l)
 const street=shell===row?frame.f:facing(b,row)
 yard(street,row,o,l,nav)
 o.detail(frame,o,l,nav,rng(k+78.8))
 if(nav&&o.driveHead){
  const [depth,,,drive]=row[11][2]
  if(drive)registerForecourt(nav,street,o.driveHead,drive,row[6],depth)
 }
}
