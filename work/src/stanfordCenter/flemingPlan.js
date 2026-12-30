// The curved corner along Shopping Center Way. Two doors at right angles,
// one from the car park and one through the landscaped corner.
import {boutique,edge} from './leases.js'
import {site,point,local} from '../stanfordMall/axis.js'
export const outline=[
 [0,0],[5.067,0],[5.039,6.863],[10.656,7.8],[15.374,8.256],[22.116,8.415],
 [28.297,8.033],[34.78,7.096],[37.663,6.501],[37.61,-3.798],
 [37.127,-3.797],[37.083,-11.896],[35.528,-11.892],[35.536,-10.921],
 [32.651,-10.916],[32.594,-20.909],[31.552,-20.908],[31.557,-19.84],
 [12.371,-19.814],[12.366,-21.291],[10.027,-21.284],[10.019,-22.893],[-.13,-22.877]
]
const f=site(null).sub(32.666,-21.454,-.02054)
const path=outline.map(a=>local(...point(f,...a)))
export const steak=boutique('Fleming’s Prime Steakhouse & Wine Bar','2',path,3.606,1.984,3.594,-1.787,10)
steak.r.address='180 El Camino Real, Suite 2'
export const threshold=3.482,sideDoor=1.879,top=4.508
export const wall=i=>edge(steak.q,steak.p,i)
