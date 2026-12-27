// Independent districts reference the same public street polygons.
// Apply their replacements together, keeping indices for beveled ramps.
import {quad} from '../geo/quad.js'
import {laneTrees} from './laneTrees.js'
import {circle} from '../geo/circle.js'
const installed=new WeakSet()
const edits=[quad,circle]
function replace(data,k,key,drop){
 const skip=new Set(),map={},out=[]
 for(let area of edits)for(let i of area[drop]){
  if(i>=data[k].length)throw Error('Street survey needs to be rebaked')
  if(skip.has(i))throw Error('Overlapping street edits in '+k+' at '+i)
  skip.add(i)
 }
 data[k].forEach((v,i)=>{
  if(skip.has(i))return
  if(data[key]?.[i])map[out.length]=data[key][i]
  out.push(v)
 })
 data[key]=map
 data[k]=out.concat(...edits.map(v=>v[k]))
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
 replace(data,'s','cutwalk','omit')
 replace(data,'k','cutcurb','drop')
 const plaza=data.t.findIndex(t=>t[0]===127.7&&t[1]===178)
 if(plaza!==-1){
  // The inventory point is the address centroid. Replace it with
  // a surveyed individual and put the remaining trees at the end.
  const [first,...rows]=laneTrees()
  data.t[plaza]=first
  data.t.push(...rows)
 }
 const post=data.t.find(t=>t[0]===311.09&&t[1]===154.95)
 if(post)post[4]=4.55
 for(let v of data.t)if(v[6]===3&&v[0]< -130&&v[0]>-166&&Math.abs(v[1])<43){
  for(let [x,z,a,b] of verge)if(v[0]===x&&v[1]===z){v[0]=a;v[1]=b;break}
 }
}
