// The portico at the north end is a drive, with two openings set back
// behind piers. The one on Grant disappears beneath a raised terrace.
import {M,pi} from './palette.js'
import {panel,guard} from './calBirchJoinery.js'
import {low,rail,shell} from './calBirchGrantWalk.js'

const bronze=0x6b492f,shadow=0x41372f,cream=0xcab698,soffit=0x958670
const concrete=0xb6a491
export function opening(k,u,v,U,V){
 if(k===1&&Math.min(v,V)>188.4&&Math.max(u,U)<84)return 3.649
 if(k!==2)return 0
 if(Math.max(v,V)<120.1)return 2.925
 if(Math.min(u,U)>101.9&&Math.abs(v-V)>.43)return 2.885
 return 0
}
// Only the sunlit threshold is public. A recessed back and side walls,
// overhead beam and reflected pool of light give the drive a real depth.
function recess(q,l,w,d,h,open=false){
 const m=w/2,base=.115
 q.box(0,(h+base)/2,-d,w,h-base,.05,shadow,M.FLUTED_METAL,1)
 q.box(0,h+.014,-d*.49,w,.078,d*1.036,soffit,M.STUCCO,32)
 q.flat(0,low+.003,-d*.5,w,d,0x736758,M.AGGREGATE)
 for(let s of [-1,1]){
  q.box(m*s,(h+base)/2,-d*.47,.147,h-base,d*1.06,soffit,M.STUCCO,13)
  q.box(m*s,(h+base)*.5,.008,.113,h-base,.191,bronze,M.METAL,13)
 }
 q.box(0,h-.013,.028,w+.173,.087,.148,bronze,M.METAL,61)
 if(!l)return
 for(let s of [-1,1]){
  q.box(s*w*.276,h-.057,-d*.731,.924,.074,.124,open?0xeddbaf:0xc9b990,M.GLOW,47)
  q.box(s*m*.695,(h+base)*.5,-d*.944,.106,h-base,.119,bronze,M.METAL,13)
  q.flat(s*m*.871,low+.007,-d*.507,.071,d*.936,0xb6aa89,M.MATTE)
 }
 for(let y=.328;y<h-.138;y+=.224)q.front(0,y,.056-d,w-.2,.015,0x554736,M.METAL)
}
function birchCarport(q,l,start,end,n){
 const w=end-start,step=w/n
 recess(q.sub((start+end)/2,0),l,w,3.564,2.886,true)
 for(let i=0;i<=n;i++){
  const x=start+i*step
  q.box(x,1.517,-.308,.342,2.829,.615,cream,M.STUCCO,13)
  q.box(x,.346,-.293,.371,.417,.65,soffit,M.STUCCO,29)
  if(l&&(n===2||i!==0&&i!==n))q.box(x,2.684,-1.719,.354,.519,3.548,cream,M.STUCCO,44)
 }
 q.box((start+end)*.5,2.773,-.033,w+.46,.314,.283,cream,M.STUCCO,61)
 // The bottom kick panels are visible over the hedge from Birch.
 for(let i=0;i<n;i++){
  const x=start+step*(i+.5)
  q.box(x,.619,-1.549,step-.338,1.012,.083,0x433d37,M.FLUTED_METAL,17)
  q.box(x,1.121,-1.547,step-.34,.051,.091,0x8c7861,M.METAL,61)
 }
}
export function northApproach(f,l,g){
 if(g){
  guard(g,f,88.267,119.041,95.571,119.041)
  guard(g,f,83.173,117.879,83.174,120.611,.146)
  g.rect(f,81.563,118.413,2.861,1.424)
  return
 }
 const q=f.sub(91.92,119.115,pi)
 recess(q,l,6.806,5.753,2.929,true)
 panel(q,-11.019,-3.401,.033,2.925,.002,shell)
 panel(q,3.408,7.668,.034,2.925,-.884,shell)
 q.box(3.681,1.527,-.345,.652,2.798,1.14,cream,M.STUCCO,13)
 q.box(-3.518,1.523,-.094,.329,2.838,.473,cream,M.STUCCO,13)
 q.box(0,1.524,-3.627,.273,2.849,.507,0x877965,M.STUCCO,13)
 q.flat(0,.155,1.675,6.771,3.403,0x908777,M.AGGREGATE)
 q.box(0,2.955,.053,7.101,.142,.221,cream,M.STUCCO,61)
 // Screen enclosing the refuse containers, west of the entry.
 const p=f.sub(81.563,118.413,pi)
 p.box(0,.845,0,2.926,1.447,1.498,0x7a4838,M.FLUTED_METAL,31)
 p.box(0,1.598,0,3.037,.108,1.521,0x6b543e,M.METAL,63)
 for(let a of [-1,0,1])p.box(1.4*a,.854,.773,.063,1.413,.059,0x513932,M.METAL,13)
 p.box(-1.617,1.156,-.746,.177,2.111,2.816,cream,M.STUCCO,31)
 if(l){
  p.box(.273,1.251,.766,.271,.253,.021,0xe4cb9b,M.METAL,29)
  for(let y of [1.205,1.271,1.315])p.front(.279,y,.791,.18,.016,0x873f2c,M.MATTE)
  q.flat(0,.157,.08,6.754,.14,0x524c3e,M.METAL)
 }
 // A gap in the perimeter opens behind each sheltered parking bay.
 birchCarport(f.sub(101.951,134.3465,-pi/2),l,-4.71,4.716,3)
 for(let [u,v,k]of [[102.934,124.38,1],[102.792,144.307,-1]]){
  const r=f.sub(u,v,-pi/2)
  birchCarport(r,l,k<0?-2.418:-5.106,k<0?5.121:2.371,2)
  r.box(k*3.871,1.516,-.169,2.81,2.897,.359,shell,M.STUCCO,13)
 }
}
export function grantDrive(f,l,g){
 if(g){
  guard(g,f,72.311,192.341,72.322,188.312,.179)
  guard(g,f,78.462,192.419,78.445,188.414,.174)
  return
 }
 const p=f.sub(75.36,188.427)
 recess(p.sub(0,1.496),l,5.921,2.023,2.552)
 p.box(0,2.773,.498,6.379,.467,2.613,cream,M.STUCCO,61)
 p.box(0,3.333,-.125,6.153,.801,.279,shell,M.STUCCO,13)
 p.box(-1.771,3.349,.026,1.108,.699,.052,0x586459,M.WINDOW,13)
 p.box(-1.769,3.349,.073,.042,.687,.056,cream,M.METAL,13)
 for(let x of [-3.048,3.05]){
  p.box(x,1.901,.742,.252,3.584,1.923,cream,M.STUCCO,15)
  p.box(x,.315,2.727,.272,.386,2.374,concrete,M.STONE,31)
 }
 panel(p,-3.786,-3.121,.117,3.649,.004,shell)
 panel(p,3.146,8.043,.113,3.649,.006,shell)
 for(let x of [-2.881,-1.018,1.023,2.906])p.box(x,3.397,1.738,.064,.848,.065,rail,M.METAL,13)
 for(let i=0;i<5;i++)p.box(0,3.093+.183*i,1.741,5.943,.052,.093,rail,M.METAL,63)
 p.flat(0,.152,3.151,5.924,3.308,0x8c8375,M.AGGREGATE)
 if(l){
  for(let x of [-2.603,2.615])p.flat(x,.155,3.038,.039,2.783,0xc3b79a,M.CONCRETE)
  for(let v of [1.128,1.217,1.306])p.flat(0,.157,v,5.89,.049,0x4e443d,M.METAL)
 }
}
