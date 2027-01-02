import {Frame} from './mesh.js'
import {talk,phone,coffee,looking} from './pose.js'
import {park} from './peersPlan.js'

// Keep the visitors off the court baselines, gate openings and the
// toddler path. People stop in pairs beside the path.
export function peersVisitors(crowd){
 const g=crowd.nav
 if(!g.city.localSites?.includes(63612))return
 const p=park(null)
 visitors(crowd,p,56580,[
  [-5.361,-13.93,.267,coffee,27,0x984a31,.978],
  [-4.116,-13.68,-2.841,talk,32,0x617c8e,1.023],
  [16.394,34.712,.635,phone,26,0xaa664d,.966],
  [-13.291,12.23,-.31,talk,34,0x234438,.996],
  [-11.94,11.819,2.871,coffee,30,0x80523e,.968],
  [-26.19,-38.741,1.591,phone,37,0x536976,.975]
 ])
}
export function terraceVisitors(crowd){
 visitors(crowd,new Frame(null,0,0,0),56610,[
  // Conversation by the lawn at Werry and parents near the playground.
  [-1688.46,2284.19,2.057,looking,24,0x435c64,.984],
  [-1687.83,2285.37,-2.106,coffee,31,0xb57c3a,1.027],
  [-1661.47,2281.53,-.579,looking,32,0x697052,1.012],
  [-1673.84,2302.56,-1.846,phone,35,0x604053,.977],
  // Waiting for a court, beside the entry and away from the gate.
  [-1658.86,2494.88,1.437,talk,27,0x377b77,1.017],
  [-1658.65,2496.08,-1.789,coffee,29,0xd4c3b1,.981],
  [-1674.09,2483.61,3.021,looking,30,0x3f4d65,.978]
 ])
}
function visitors(crowd,p,start,groups){
 const g=crowd.nav
 groups.forEach(([u,v,a,act,k,c,s],id)=>{
  const {x,z}=p.sub(u,v)
  if(!g.occupied(x,z,.393)&&!g.inside(x,z))
   crowd.static.push({x,z,y:g.floor({x,z}),a:p.a+a,act,k,c,s,index:start+id,
    phase:id*1.774%6.28,delta:id*.381%1})
 })
}
