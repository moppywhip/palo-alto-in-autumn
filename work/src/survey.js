import {southernVillageSurvey} from './losTrancosPlan.js'
import {tassoSurvey} from './universityCurb.js'
import {survey500} from './accelPlan.js'
import {survey400} from './university400Plan.js'
import {surveyPresident} from './graduatePlan.js'
import {survey460} from './university460Plan.js'
import {survey428} from './university432Plan.js'
import {kiplingSurvey} from './university429Plan.js'
import {foyerSurvey} from './miishienPlan.js'
import {loadingSurvey} from './universityLoading.js'
import {roadAxis} from './caminoCut.js'
import {palmRoutes} from './palmDrive.js'
import {northboundArc} from './almaBridge.js'
import {waverleySurvey} from './eastWaverley646.js'
import {nobuSite} from './eastNobuSite.js'
import {eastGardens} from './eastHomes.js'
// Independent districts reference the same public street polygons.
// Apply their replacements together, keeping indices for beveled ramps.
import {quad} from '../geo/quad.js'
import {stadiumDrive} from '../geo/stadiumDrive.js'
import {laneTrees,suppressLaneShrub} from './laneTrees.js'
import {circle} from '../geo/circle.js'
const installed=new WeakSet()
const edits=[quad,circle]
function replace(data,k,key,drop){
 const skip=new Set(),map={},out=[]
 // The restaurant and park can append their own patches before we
 // install surveyed streets. Only the original indices count for the
 // precomputed joins between the base map and the supplemental roads.
 const base=data.pathBase?.[k]??data[k].length
 for(let area of edits)for(let original of area[drop]){
  let i=original
  for(let [at,shift]of data.surveyShift?.[k]||[]){
   if(at>original)break
   i=original+shift
  }
  if(i>=data[k].length)throw Error('Street survey needs to be rebaked')
  if(skip.has(i))throw Error('Overlapping street edits in '+k+' at '+i)
  skip.add(i)
 }
 data[k].forEach((v,i)=>{
  if(skip.has(i))return
  const replacements=k==='s'?data.pathGrades:data.pathKerbs
  if(i<base&&replacements?.[i]){
   out.push(...replacements[i])
   return
  }
  if(data[key]?.[i])map[out.length]=data[key][i]
  out.push(v)
 })
 data[key]=map
 let n=base
 for(let v of edits)for(let row of v[k]){
  // The stadium patch contains the uncut ends of each affected polygon.
  // Keep the index of every subsequent grade and underpass correction.
  if(k==='s'&&v===quad&&stadiumDrive.cut.includes(n-base)){n++;continue}
  const replacements=k==='s'?data.pathGrades:data.pathKerbs
  if(replacements?.[n])out.push(...replacements[n])
  // Each scene reshapes curb strokes and pavement at its junctions.
  // The imported tiles must survive another scene in the same process.
  else out.push(k==='s'?[row[0],row[1].slice(),...row.slice(2)]:row.slice())
  n++
 }
 if(k==='s')for(const [kind,...rings] of stadiumDrive.s)out.push([kind,...rings.map(r=>r.slice())])
 data[k]=out
}
// Only inferred crowns whose centers fell in a travel lane move. These
// generally overhang the asphalt. Retain their species, shape and height.
const verge=[
 [-140.75,-29.75,-140.05,-30.33],[-136.25,-16.75,-133.893,-18.32],
 [-160.25,-38.25,-161.921,-41.065],[-155.25,-38.25,-155.402,-39.476],
 [-142.25,31.75,-141.763,32.318],[-136.75,18.25,-134.22,19.03],[-159.75,37.25,-159.36,40.311]
]
export function installSurveys(data){
 if(installed.has(data)||!data.r.some(r=>r[0]==='Tower Drive'))return
 installed.add(data)
 if(data.bikeway){
  const el=data.r.find(([n,,,,,,p])=>n==='El Camino Real'&&p[0]===-315.79&&p[3]===-239)
  if(el)el[6].splice(4,0,...roadAxis.flat())
  palmRoutes(data)
  const r=data.r.find(([k,,,,,,a])=>k==='Alma Street'&&a[1]<-110&&a.at(-1)>110)
  if(r)r[6].splice(2,0,...northboundArc.flat())
 }
 nobuSite(data)
 waverleySurvey(data)
 eastGardens(data)
 kiplingSurvey(data)
 survey428(data)
 survey460(data)
 survey500(data)
 tassoSurvey(data)
 surveyPresident(data)
 survey400(data)
 replace(data,'s','cutwalk','omit')
 replace(data,'k','cutcurb','drop')
 southernVillageSurvey(data)
 // An early street inventory includes a maple inside the marked
 // driveway. The March 2025 approach to the garage has a clear exit.
 data.t=data.t.filter(t=>t[0]!==178.2||t[1]!==-80.7)
 const plaza=data.t.findIndex(t=>t[0]===127.7&&t[1]===178)
 if(plaza!==-1){
  // The inventory point is the address centroid. Replace it with
  // a surveyed individual and put the remaining trees at the end.
  const [first,...rows]=laneTrees()
  data.t[plaza]=first
  data.t.push(...rows)
 }
 // Tall paired redwoods in the forecourt of 345 Forest. The measured
 // height is right but adjacent crowns skewed the species estimate.
 for(let t of data.t){
  // Webster garage entrance. The lifted pear crown overhangs
  // the driveway from the north wing of the curb ramp.
  if(t[0]===635.75&&t[1]===55.75&&t[6]===3)t[1]=50.319
  // All Saints. The survey centers a crown over the Waverley
  // entrance flag. Anchor the trunk in the raised bed, preserving
  // measured size and lean. The narrow-leaf green habit is inferred.
  if(t[0]===366.75&&t[1]===88.25&&t[6]===3){
   t.splice(0,3,364.384,86.847,5)
   t[8][0]=11
  }
  // The rear court at 525 University and the Lytton garage have
  // changed since the laser survey. Keep the trunks in the new beds.
  if(t[0]===554.25&&t[1]===-90.75)t.splice(0,2,546.021,-89.374)
  if(t[0]===567.25&&t[1]===-88.75)t.splice(0,2,571.175,-89.317)
  if(t[0]===587.75&&t[1]===-123.75)t.splice(0,2,586.314,-111.75)
  if(t[0]===243.25&&t[1]===263.75||t[0]===241.35&&t[1]===271.56){
   t[2]=4;t[4]=t[3]*.24;t[8][0]=4;t[9]='Sequoia sempervirens'
  }else if(t[0]===149&&t[1]===-99.5||t[0]===98.09&&t[1]===-117.05){
   // Cogswell. The two emergent conifers rise above a lower canopy.
   t[2]=4;t[4]=t[3]*.188;t[8][0]=4
  }
 }
 // Along the east side of Emerson the lower crowns are separated by
 // the one-way aisles of Lot N. The map missed both end islands and
 // grouped several individual crowns in the strip beside the alley.
 const lotN=[
  [10.119,44.613,7.38,3.824,10],[10.689,55.361,8.87,4.766,10],
  [10.686,60.343,7.225,3.414,5],[10.648,72.459,10.787,4.594,1],
  [38.35,46.573,9.211,3.87,10],[37.846,57.356,7.851,4.414,5],
  [37.584,61.79,7.715,4.169,5],[37.812,72.65,8.842,4.295,10],
  [37.67,78.562,9.143,4.129,10],[38.1,84.705,7.813,2.738,10]
 ]
 for(let [x,z,h,r,k] of lotN)data.t.push([x,z,k===10?1:k,h,r,h*.037,3,0,[k,x<20?29:-26,9,63,-31,87,-49]])
 // New beds around the Lytton plaza use hand-placed plants.
 // Drop the old laser returns where those walks and beds now stand.
 if(data.shrub){
  let out=[]
  for(let j=0;j<data.shrub.length;j+=3){
   let x=data.shrub[j]/8,z=data.shrub[j+1]/8
   if(suppressLaneShrub(x,z))continue
   out.push(data.shrub[j],data.shrub[j+1],data.shrub[j+2])
  }
  data.shrub=out
 }
 // The two Salt & Straw arches sit in the lower, inset wing. The
 // passage wall is at x 122.86, about 1.2 m inside the roof polygon.
 const ramona=data.b.find(t=>t[0]===1012)
 if(ramona){
  const p=ramona[4]
  p[0]=p[p.length-2]=122.862;p[1]=11.96
  if(p.length===42){
   p[5]=p[7]=13.986;p[6]=p[8]=96.36
   p.splice(2,0,114.67,11.96,114.67,11.47)
  }
 }
 // The shop on the opposite corner faces into the court. Its wall
 // sits 2.17 m south of the outline of the arcade in the city data.
 const ramonaBank=data.b.find(t=>t[0]===1013)
 if(ramonaBank){
  ramonaBank[4]=[117.55,46.71,100.625,46.71,100.625,49.803,99.288,49.803,99.288,53.575,
   94.52,53.575,94.52,71.59,125.06,71.59,125.06,51.66,121.94,51.66]
 }
 loadingSurvey(data)
 foyerSurvey(data)
 // Both fern pines stand just east of the rounded street line. Ground
 // their stems on the lidar returns, clearing the 420 window heads.
 for(let t of data.t){
  if(t[0]!==-7||t[9]!=='Podocarpus gracilior')continue
  if(t[1]===-96.2){t[0]=-6.753;t[1]=-96.113}
  else if(t[1]===-101){t[0]=-6.947;t[1]=-100.992}
 }
 const downing=data.b.find(t=>t[0]===59402)
 // The 3DEP eave and wall returns put the side wall on the far side
 // of the alley about 1.6 m beyond the published roof polygon.
 if(downing){downing[4][1]=105.736;downing[4][3]=105.736}
 const pub=data.b.find(t=>t[0]===51635)
 if(pub){pub[1]=2;pub[2]=4.434;pub[3]=0;pub[10]=null;pub[11]=null}
 const post=data.t.find(t=>t[0]===311.09&&t[1]===154.95)
 if(post)post[4]=4.55
 for(let v of data.t)if(v[6]===3&&v[0]< -130&&v[0]>-166&&Math.abs(v[1])<43){
  for(let [x,z,a,b] of verge)if(v[0]===x&&v[1]===z){v[0]=a;v[1]=b;break}
 }
}
