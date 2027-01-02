import {talk,phone,coffee} from './pose.js'
import {park} from './peersPlan.js'

// Keep the visitors off the court baselines, gate openings and the
// toddler path. These are conversation partners, not moving obstacles.
export function peersVisitors(crowd){
 const g=crowd.nav
 if(!g.city.localSites?.includes(63612))return
 const p=park(null)
 const groups=[
  [-5.361,-13.93,.267,coffee,27,0x984a31,.978],
  [-4.116,-13.68,-2.841,talk,32,0x617c8e,1.023],
  [16.394,34.712,.635,phone,26,0xaa664d,.966],
  [-13.291,12.23,-.31,talk,34,0x234438,.996],
  [-11.94,11.819,2.871,coffee,30,0x80523e,.968],
  [-26.19,-38.741,1.591,phone,37,0x536976,.975]
 ]
 groups.forEach(([u,v,a,act,k,c,s],id)=>{
  const {x,z}=p.sub(u,v)
  if(!g.occupied(x,z,.393)&&!g.inside(x,z))
   crowd.static.push({x,z,y:g.floor({x,z}),a:p.a+a,act,k,c,s,index:56580+id,
    phase:id*1.774%6.28,delta:id*.381%1})
 })
}
