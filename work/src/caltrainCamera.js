// @ts-check
import {abs,cos,sin,min,smooth} from './palette.js'

// A trackside camera can see past a gantry that briefly crosses the
// frame. A sidewalk boom test against that gantry would shorten a 23 m
// shot to less than 6 m and repeat the cut at every support.
export const railRadius=23.19,railAim=2.118
export const railPitch=-.353
// The large redwoods beside the northbound view overhang the outer
// rail. Frame the long axis a little more tightly on that run.
/** @param {number} direction */
export const railYaw=direction=>direction>0?.268:.174

/**
 * @param {{x:number,y:number,z:number,angle:number}} car
 * @param {{a:number,b:number}} look
 * @param {number} fov
 */
export function trainCamera(car,{a,b},fov){
 // Keep the lens above the contact system. On a broadside orbit it
 // travels farther from the rails and has to clear the station roofs.
 // Elevation is a smooth function of the orbit, independent of posts,
 // tree trunks, camera history, frame rate and which blocks have loaded.
 const side=abs(sin(a-car.angle))
 const pitch=min(b,railPitch-.244*smooth(.438,.91,side))
 const reach=railRadius*cos(pitch)
 // Keep some upward tilt available to frame the horizon at eye level.
 return {x:car.x-reach*cos(a),y:car.y+railAim-railRadius*sin(pitch),
  z:car.z-reach*sin(a),a,b:pitch+.64*(b-pitch),fov}
}
