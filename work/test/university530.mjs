// Doors, seats, light positions and the rear steps between the alley
// and the office lobby. Check the passage through two sets of doors.
import assert from 'node:assert/strict'
import {Batch,Frame} from '../src/mesh.js'
import {tassoPaving} from '../src/universityCurb.js'
import {checkShop,checkGuests,checkExits} from './eastInteriors.js'
import {w,g,walk,report,buildingCheck} from './eastWalks.js'
import {salon,salonGuests,salonSeats,salonDoor,salonW,
 lobby,northDoor,southDoor,courtW,C,backSteps} from '../src/university530Plan.js'

const guests=checkGuests(salonGuests,seat=>salonSeats(null,seat))
assert.deepEqual(guests,[9,14,5])
const t=salonDoor(),entry=[[t.x,9.961],[t.x,14.897]]
const salonPaths=checkExits(salon,[
 [...entry,[574.353,15.545],[572.064,15.761],[572.061,18.404],[572.044,22.084]],
 [...entry,[574.995,15.782],[575.68,16.92],[575.682,22.612],[574.333,22.598]],
 [...entry,[572.038,14.725],[571.578,13.94],[571.447,12.775]]
],3370)
const courtPaths=checkExits(lobby,[
 [[C,10.753],[C,21.341],[C,32.609],[C,38.229]],
 [[C,46.677],[C,37.893],[C,26.907],[C,17.826]]
],2390)
const hinges=(door,w)=>[-1,1].map(s=>door().sub(s*w/2,0))
const salonFaces=checkShop(59707,[567.019,9.127,582.278,39.516],hinges(salonDoor,salonW),
 ['Le Salon Doré','530A','530B','salon530 beauty column'])
const courtFaces=checkShop(59718,[582.24,5.12,597.54,45.721],
 [...hinges(northDoor,courtW),...hinges(southDoor,courtW)],
 ['UNIVERSITY COURT','540','110','120','220 HAMILTON AVE','Court studies 1','Court crossed brick fans'])
for(let [a,b,s] of backSteps){
 let u=(a+b)*.5
 walk([[u,47.351],[u,s+.558]])
}
walk([[564.479,40.917],[564.579,47.724],[575.194,47.48],[589.885,47.627],[589.885,9.863]])
walk([[562.712,10.212],[577.357,10.195],[586.992,10.159],[597.328,9.762]])
for(let [x,z] of [[576.134,42.838],[568.558,41.604],[585.108,24.159],[596.433,25.579],[600.268,28.412]])assert(g.inside(x,z))
for(let x of [578.649,596.454])assert(w.light.lamps.some(row=>row[0]===x))
// Sweep the old ramp cutouts. Base sidewalk meshes retain these two
// holes even when their slopes move. Require a physical top surface.
const mesh=new Batch()
tassoPaving(new Frame(mesh),0)
function paved(x,z){
 for(let j=0;j<mesh.ii;j+=3){
  const a=5*mesh.i[j],b=5*mesh.i[j+1],c=5*mesh.i[j+2],v=mesh.v
  if(Math.min(v[a+1],v[b+1],v[c+1])<.149)continue
  const s=(i,k)=>(v[k]-v[i])*(z-v[i+2])-(v[k+2]-v[i+2])*(x-v[i])
  let u=s(a,b),r=s(b,c),t=s(c,a)
  if(Math.abs(u+r+t)>1e-9&&(Math.min(u,r,t)>=0||Math.max(u,r,t)<=0))return true
 }
 return false
}
for(let x of [590.5749,604.3]){
 for(let i=x-1.131;i<=x+1.131;i+=.039)for(let z=7.62;z<=9.117;z+=.024)assert(paved(i,z))
 walk([[x,3.615],[x,6.173],[x,9.506]])
 assert.equal(g.skin(x,5.463),1)
 assert.equal(g.skin(x,6.718),2)
 assert(g.acrossLanding(x,5.623))
 assert(g.height(x,5.737)<.044&&g.height(x,6.734)>.104&&g.height(x,7.4)>.149)
 for(let z=5.59;z<=7.89;z+=.035)assert(Math.abs(g.height(x,z)-g.height(x,z+.035))<.029)
}
for(let x of [586.612,587.931])assert(g.occupied(x,6.917,.169))
walk([[583.179,8.971],[586.108,8.521],[593.445,9.191],[596.58,9.563],[604.3,9.46]])
buildingCheck(59707,7.1,7.82)
buildingCheck(59718,12.91,13.55)
console.log({guests,salonPaths,courtPaths,salonFaces,courtFaces})
report()
