// The 450 parcel has two unequal wings either side of a much lower
// connecting gallery. Register the lease lines at the west roof survey.
import {site,point,local} from '../stanfordMall/axis.js'
import {boutique} from './leases.js'
export const orchardFrame=(b,y=.162)=>site(b,y).sub(-446.675,157.108,-.33124)
const r=orchardFrame(null)
export const onOrchard=(x,z)=>local(...point(r,x,z))
export const ground=p=>p.map(v=>onOrchard(...v))
const footprint=p=>p.map(([x,z])=>onOrchard(x+3.308,z+.718))
export const rivian=boutique('Rivian','450B',footprint([
 [0,0],[13.642,0],[13.642,-4.986],[21.412,-4.986],
 [21.412,-22.794],[13.642,-22.794],[13.642,-23.838],[0,-23.838]
]),2.262,2.568,3.101,-1.632,2)
export const brooks=boutique('Brooks Brothers','450',footprint([
 [21.412,-4.986],[29.14,-4.986],[29.14,-3.939],[48.527,-3.939],[48.527,-15.96],
 [44.898,-15.96],[44.898,-23.837],[29.14,-23.837],[29.14,-22.794],[21.412,-22.794]
]),4.758,2.587,3.472)
