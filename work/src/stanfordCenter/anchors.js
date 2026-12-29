// Set out the department stores in the same metres as the public
// approaches. These frames are also used to construct the door masks,
// map destinations and bounded interior probes in the native renderer.
import {site,range,footprint,room,point,local} from '../stanfordMall/axis.js'
import {pi} from '../palette.js'

export const K={x:-262.518,z:25.824,a:-.00928,w:77.372,d:91.601}
export const macys=(b,y=.162)=>site(b,y).sub(K.x,K.z,K.a)
export const survey=(f,x,z)=>local(...point(f,x,z))
export const westDoor=23.293,southDoor=54.317,northDoor=9.759,eastDoor=40.239
export function macysWall(b,k,y=.162){
 const f=macys(b,y),{w,d}=K
 const [x,z,a,L]=[[0,d,0,w],[0,0,pi*.5,d],[w,0,pi,w],[w,d,-pi*.5,d]][k]
 const q=f.sub(x,z,a)
 q.len=L
 return q
}
const west=macysWall(null,1)
const floor=range(.271,.271,K.w-.271,K.d-.271)
export const macysOutline=range(0,0,K.w,K.d).map(v=>survey(macys(null),...v))
export const macysRoom=room('Macy’s',footprint(macys(null),floor),point(west,westDoor,-1.472))
macysRoom.address='300 Stanford Shopping Center'
macysRoom.arrival=[...point(west,westDoor,6.954),west.a-pi*.5]
export const anchors=[macysRoom]
