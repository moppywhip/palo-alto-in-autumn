import {cos,sin,pi} from '../palette.js'
import {site,grade,room,footprint,point} from './axis.js'

// The old Wells Fargo on the northwest end was divided from the rest
// of the pavilion before Shake Shack took the lease. The turn at u=40
// and the sloping southeast end are retained. +v looks out at Quarry.
export const bearing=.731,tip=[73.6,159.62],party=20.84,kink=39.96,lip=2.84,east=119.56
const c=cos(bearing),s=sin(bearing)
export const diag=(u,v)=>[tip[0]+c*u-s*v,tip[1]+s*u+c*v]
const uv=(x,z)=>[(x-tip[0])*c+(z-tip[1])*s,(z-tip[1])*c-(x-tip[0])*s]
export const quarryWalk=(b,y=grade)=>site(b,y).sub(...tip,bearing)
export const W=(b,y=.162)=>quarryWalk(b,y)
export const north=(b,y=.162)=>site(b,y).sub(92.1,tip[1],pi)
export const ECR=(b,y=.162)=>site(b,y).sub(east,204.69,-pi/2)
export const tipU=(east-tip[0]+s*lip)/c,tipZ=diag(tipU,lip)[1]
export const street=(b,y=.162)=>site(b,y).sub(east,tipZ,-pi/2)
const split=(158.28-tip[1]-party*s)/c
export const northEdge=[tip,[92.1,159.62],[92.1,158.28],diag(party,split)]
export const kitchenCorner=[[106.98,158.28],[106.98,164],[east,164]]
export const footprintW=[...northEdge,...kitchenCorner,[east,tipZ],diag(kink,lip),diag(kink,0)]
export const shackPoly=[[party,0],[0,0],...northEdge.slice(1).map(p=>uv(...p))]
export const bistroPoly=[[party,0],[party,split],...kitchenCorner.map(p=>uv(...p)),[tipU,lip],[kink,lip],[kink,0]]
export const glassDoor=11.764,driveDoor=8.171,hostess=28.318,carriage=tipZ-183.37
// Public sides of the prep line. Room edges mark where the floor and
// acoustic change happen, separate from chairs and other solids.
export const shakesFront=[[party,0],[0,0],...northEdge.slice(1,3).map(p=>uv(...p)),[15.672,-14.056],[15.672,-7.04],[party,-7.04]]
export const chinaFront=[[party,0],[party,-11.82],[40.52,-11.82],[40.52,-19.36],uv(east,174.57),[tipU,lip],[kink,lip],[kink,0]]
function unit(name,no,outline,f,x,d){
 const p=footprint(W(null),outline)
 const r=room(name,p,point(f,x,-.35))
 r.address=no+' Stanford Shopping Center'
 r.arrival=[...point(f,x,d),f.a-pi/2]
 return r
}
export const wRooms=[
 unit('Shake Shack',950,shakesFront,north(null),driveDoor,2.563),
 unit('P.F. Chang’s',900,chinaFront,W(null),hostess,5.657)
]
