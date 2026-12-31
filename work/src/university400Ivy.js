import {M} from './palette.js'
import {clippedBed} from './understory.js'
import {hedge} from './university400Plan.js'
// Short black steel edging, brick ends and leafy hedge lengths in front
// of the climbing wall. Their exact runs are shared with navigation.
export function beds(b,l){
 for(let [i,[frame,x,z,w,d,h,tone]] of hedge.entries()){
  const f=frame(b)
  f.box(x,.177,z,w,.085,d,0x55442f,M.SOIL,31)
  f.box(x,.184,z+d/2,w+.041,.126,.034,0x4d4b37,M.METAL,31)
  for(let j of [-1,1])f.box(x+j*w/2,.185,z,.044,.127,d+.017,0x695348,M.BRICK,31)
  clippedBed(f,x,z,w-.132,h,tone,l,d-.069,386.2+i,.189)
 }
}
