import {pi,atan2,hypot,cos,sin} from '../palette.js'
import {site,local,point,room,footprint,arc,along,range} from './axis.js'

// BB forms the east end of the new Garden Walk. The street curves around
// the second-storey office, while the two level-one elevations splay out
// toward Bloomingdale’s. Use tangent lines from the curved storefront.
export const eastA=.091676
export const head=[-8.986,17.213],radius=8.531
export const roundFront=arc(...head,radius,-pi/2,eastA,18)
export const tangent=roundFront.at(-1)
export const northZ=head[1]-radius
export const eastX=z=>tangent[0]-Math.tan(eastA)*(z-tangent[1])
export const NE=[head[0],northZ],SE=[eastX(66.143),66.143],NW=[-44.721,northZ],SW=[-44.251,67.939]
export const walls=[NW,...roundFront,SE,SW]
const len=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])
export const SS=len(SE,SW),EE=len(SE,tangent),WW=len(NW,SW)
export const sA=atan2(SE[1]-SW[1],SE[0]-SW[0])
export const eA=eastA-pi/2
export const wA=atan2(SW[1]-NW[1],SW[0]-NW[0])
export const gs=(b,y=.162)=>site(b,y)
export const east=(b,y=.162)=>gs(b,y).sub(...SE,eA)
export const south=(b,y=.162)=>gs(b,y).sub(...SW,sA)
export const west=(b,y=.162)=>gs(b,y).sub(...NW,wA)
export const front=(b,x,y=.162)=>gs(b,y).sub(x,northZ,pi)
export const at=(q,u,v)=>local(...point(q,u,v))
export const booth=([x,z,a],b,y=.162)=>gs(b,y).sub(x,z,a)
export const TFK=21.92,tfkSpan=20.91,tfkDoor=36.766
export const aloWest=-22.977
export const aloMain=-12.649,aloSide=45.396
export const aloGate=at(east(null),TFK+tfkSpan,0)
export const aloFoot=[[aloWest,northZ],...roundFront,aloGate,[aloWest,aloGate[1]]]
export const railsWest=-29.032
export const vuoriDoor=-36.117
export const railsDoor=-24.488
export function interior(name,addr,q,poly,door,z=-1.421,p=2.718){
 const r=room(name,footprint(q,poly),point(q,door,z),q.y)
 r.address=addr
 r.arrival=[...point(q,door,p),q.a-pi*.5]
 return r
}
export const unit=(name,n,q,x,X,d,door,z,p)=>interior(name,'180 El Camino Real, Suite '+n,q,range(x,-d,X,-.028),door,z,p)
export const aloInterior=interior('Alo Yoga','180 El Camino Real, Suite 1130A',front(null,0),aloFoot.map(([x,z])=>[-x,northZ-z]),-aloMain,-1.509,2.434)
export const railsInterior=interior('Rails','180 El Camino Real, Garden Walk',front(null,0),range(-aloWest,-15.228,-railsWest,-.053),-railsDoor)
export const vuoriInterior=unit('Vuori',1101,front(null,0),32.721,44.531,13.421,-vuoriDoor)
export const tfkD=19.571,tfkN=z=>tfkSpan+z*Math.tan(eastA)
export const tfkFoot=[[0,0],[tfkSpan,0],[tfkN(-tfkD),-tfkD],[0,-tfkD]]
export const tfk=(b,y=.162)=>east(b,y).sub(TFK,0)
export const trueInterior=interior('True Food Kitchen','180 El Camino Real, Suite 1140',tfk(null),tfkFoot,tfkDoor-TFK,-1.429,4.911)
