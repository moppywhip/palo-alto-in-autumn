// Distances on the inner measuring line sum to a 400 m lap. The
// football centre is offset from the original roof-survey datum.
import {pi,cos,sin} from './palette.js'
import {stadiumFrame} from './schoolFrame.js'
export const radius=33.055,laneWidth=1.136,outside=radius+8*laneWidth
export const straight=100-pi*(radius+.3)/2
export const oval=b=>stadiumFrame(b).sub(2.034,-.037,-.01137)
const f=oval(null)
export function ovalPosition(x,z){
 const a=x-f.x,b=z-f.z
 return [a*f.u+b*f.v,b*f.u-a*f.v]
}
export function lapLength(r){return straight*4+2*pi*r}
// Runners travel toward the home finish, then around the Churchill bend.
export function aroundTrack(d,r){
 const len=lapLength(r),arc=pi*r,s=straight
 d=((d%len)+len)%len
 if(d<2*s)return [d-s,r,0]
 if((d-=2*s)<arc)return [s+sin(d/r)*r,cos(d/r)*r,-d/r]
 if((d-=arc)<2*s)return [s-d,-r,-pi]
 const a=(d-2*s)/r
 return [-s-sin(a)*r,-cos(a)*r,-pi-a]
}
