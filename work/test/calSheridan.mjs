// Walk to the front mat and to each individual seat from a public
// entrance. Check both ends of the drop-off and the second garden gate.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {localSites} from '../src/localSites.js'
import {seatApproach,nearBench} from '../src/benches.js'
import {cal,local} from '../src/calBirchPlan.js'
import {sheridan,ivyPark} from '../src/calSheridan.js'
import {survey} from './calWestGrantSurvey.js'
import {checkSiteFaces} from './planeFaces.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const world=new World(data),g=world.nav,f=cal(null)
const measures=survey(data,world),{where,both,foot}=measures
assert.equal(localSites[66078],ivyPark)
assert.equal(data.b.filter(b=>b[0]===66078).length,1)
const landing=[-136.82,332.211],mat=[-136.842,333.704]
const drive=[[-145.04,311.018],[-145.02,324.733],[-136.85,324.826],[-128.04,324.875],[-128.11,311.019]]
both(drive)
both([drive[2],landing,mat])
both([[-165.85,313.86],[-152.316,313.85],[-128.59,313.877],[-116.842,313.864],[-97.96,313.91]])
both([[-149.386,313.741],[-149.334,326.886],[-148.778,328.893],[-146.524,330.848],[-142.564,330.811]])
const lawn=[-117.28,320.754],gate=[-117.282,317.286]
both([[-117.278,313.763],gate,lawn,[-119.425,322.727],[-124.14,322.691],[-124.04,317.271],gate])
const seats=g.seatRows.filter(s=>s.site==='Ivy Park'||s.site==='Ivy Park garden')
assert.equal(seats.length,5)
const contacts=[...drive.slice(1,4),mat,landing,lawn,gate,[-149.38,317.23],[-146.427,330.784]]
for(const seat of seats){
 const [u,v,d]=seatApproach(seat),p={x:seat.x+u*d,z:seat.z+v*d}
 const end=local(p.x,p.z)
 const garden=seat.site==='Ivy Park garden'
 both([garden?lawn:landing,end])
 assert.equal(nearBench(world,p),seat,'Seat selection at '+where(p))
 const walker=new Walker(world)
 Object.assign(walker.p,p)
 assert(walker.sit(),'Missing seat at '+where(p))
 walker.stand()
 assert(Math.hypot(p.x-walker.p.x,p.z-walker.p.z)<.001)
 assert(Math.abs(seat.base-g.floor(p))<.003)
 contacts.push(end)
}
for(let [u,v]of [[-136.79,335],[-138.278,318.07],[-108.24,318.152],[-150.85,316.547],
 [-139.506,331.022],[-152.865,328.741],[-128.178,332.735],[-125.87,337.73]]){
 const p=f.sub(u,v)
 assert(g.inside(p.x,p.z)||g.occupied(p.x,p.z,.212),'Missing wall at '+where(p))
}
const triangles=checkSiteFaces(sheridan,data,localSites,(id,b)=>{
 if(id===ivyPark.id)for(let [u,v]of contacts)foot(b,u,v)
})
console.log({seats:seats.length,steps:measures.steps,contacts:measures.contacts,triangles})
