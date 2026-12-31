// Measured along the California Avenue center line, from Ash toward Birch.
// Cafe patios, the walking model and the shop elevations share this frame.
import {Frame} from './mesh.js'
export const cal=b=>new Frame(b,-582.92351731,2510.29289510,-.0885746164359)
export const walk=.139,deck=.151
const f=cal(null)
export function local(x,z){
 x-=f.x;z-=f.z
 return [x*f.u+z*f.v,z*f.u-x*f.v]
}

// Ground-level walls. Each recess in the glazed line leaves real walking
// space under the canopy. The awnings and roof polygons extend beyond it.
export const summitWest=.36,summitEast=14.043
export const balletWest=15.488,balletEast=30.812
export const polishWest=31.284,polishEast=46.163
export const rowWest=46.466,rowEast=74.334
export const cafeWest=75.683,fitEast=103.409
export const hotelWest=9.087,hotelEast=32.104
export const hotelFront=14.006
export const kitchenWest=32.291,courtWest=41.749,courtEast=59.213
export const kitchenFront=13.963,courtFront=20.204
export const italianWest=61.836,italianEast=78.717
export const bakeryWest=78.811,bakeryEast=90.927
export const bakeryFront=13.866
