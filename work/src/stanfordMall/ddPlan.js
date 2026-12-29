import {pi,atan2,cos,sin} from '../palette.js'
import {site,arc,along,point,footprint,room} from './axis.js'

// Anthropologie & Co. Porch bearings and the curved corner are from
// four independent elevation transects. Real lease plans for restaurant
// DD1301 take precedence over the rounded outline in the campus map.
export const L0=.162,L1=6.751,top=12.692,cap=14.731
export const center=[-8.667,108.807],r=6.653,turn=-.096
export const SW=[-47.433,115.844],NW=[-47.809,79.648]
export const SE=arc(...center,r,turn,pi*.5-.01,17)
const tangent=SE[0],northZ=80.604
export const NE=[tangent[0]+Math.tan(turn)*(tangent[1]-northZ),northZ]
export const ddOutline=[NW,NE,...SE,SW]
export const dd=b=>site(b,L0)
export const upper=b=>site(b,L1)
const make=(a,b)=>(batch,y=L0)=>{
 let q=along(site(batch,y),a,b),f=q.sub(-.5*q.len,0)
 f.len=q.len
 return f
}
export const north=make(NE,NW),west=make(NW,SW),east=make(tangent,NE),south=make(SW,SE.at(-1))
export const laneDoor=28.732,backDoor=5.646,cafePair=31.172
export const nEntry=q=>point(north(null),laneDoor,q)
export const sEntry=q=>point(south(null),backDoor,q)
export const cEntry=q=>point(south(null),cafePair,q)
const R=room('Anthropologie & Co.',footprint(dd(null),ddOutline),nEntry(-2.453),L0)
R.address='180 El Camino Real, Building DD'
R.arrival=[...nEntry(2.738),north(null).a-pi/2]
export const anthropologieRoom=R
// At the south wall the café begins just east of the store doors.
export const cleave=-12.624,endKitchen=89.969
export const southX=z=>center[0]+r*cos(turn)+Math.tan(turn)*(tangent[1]-z)
export const cafeFoot=[[cleave,115.498],[cleave,endKitchen],[southX(endKitchen),endKitchen],...SE]
export const stairX=-16.302,stairW=2.551,start=106.287,end=90.723
export const loft=[
 [stairX-stairW*.5,86.781],[southX(86.781),86.781],[southX(endKitchen),endKitchen],
 ...SE,[cleave,115.497],[cleave,end],[stairX-stairW*.5,end]
]
