// Set out the department stores in the same metres as the public
// approaches. These frames are also used to construct the door masks,
// map destinations and bounded interior probes in the native renderer.
import {site,range,footprint,room,point,local} from '../stanfordMall/axis.js'
import {firstM,rShops,mShops} from './mPlan.js'
import {appleFrame} from './leases.js'
import {gShops} from './gPlan.js'
import {jShops} from './jPlan.js'
import {nShops} from './nPlan.js'
import {rivian,brooks} from './orchardPlan.js'
import {circleShops} from './circlePlan.js'
import {pottery,arhaus,balance} from './sandPlan.js'
import {steak} from './flemingPlan.js'
import {wilkes} from './wilkesPlan.js'
import {gallery} from './rhPlan.js'
import {kappo,dumpling,mezze} from './eePlan.js'
import {nmRoom} from './nmPlan.js'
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
macysRoom.arrival=[...point(west,westDoor,3.044),west.a-pi*.5]
// Three glass faces open onto The Plaza. The rear room is broader
// than the glass sales floor and the west and east doors face across it.
export {appleFrame}
export const applePerimeter=[[-18.288,-22.625],[18.288,-22.625],[18.288,-9.144],[16.002,-9.144],[16.002,0],[-16.002,0],[-16.002,-9.144],[-18.288,-9.144]]
const A=appleFrame(null)
export const appleRoom=room('Apple Stanford Shopping Center',footprint(A,applePerimeter),point(A,0,-1.517))
appleRoom.arrival=[...point(A,.411,3.296),A.a-pi*.5-.113]
appleRoom.address='379 Stanford Shopping Center'
import {northRoom} from './northPlan.js'
export const anchors=[macysRoom,appleRoom,nmRoom,northRoom,...[...nShops,...rShops,...mShops,...firstM,...jShops,...gShops,rivian,brooks,...circleShops,pottery,arhaus,balance,kappo,dumpling,mezze,gallery,wilkes,steak].map(u=>u.r)]
