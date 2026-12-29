// Three recessed banks of doors in the chamfered anchor, number 400.
// x faces the lawn and glass pavilion. The +z bank faces Orchard.
import {pi} from '../palette.js'
import {room,point,site,footprint,local} from '../stanfordMall/axis.js'

export const NM={x:-364.432,z:83.955,a:-.00618,r:34.154,d:14.994,gate:5.394,inset:1.956}
const {x,z,a,r,d,gate,inset}=NM
export const heights=[.162,5.209,10.256]
export const neiman=(b,y=heights[0])=>site(b,y).sub(x,z,a)
export const side=(k,y=heights[0])=>neiman(null,y).sub(0,0,(k-1)*pi/2).sub(0,r)
export const NMtoSite=([u,v])=>local(...point(neiman(null),u,v))
const outline=[]
for(let k=0;k<4;k++){
 const a=(k-1)*pi/2,c=Math.cos(a),s=Math.sin(a)
 const add=(u,v)=>outline.push([c*u-s*v,s*u+c*v])
 add(d,r)
 if(k!==3){add(gate,r);add(gate,r-inset);add(-gate,r-inset);add(-gate,r)}
 add(-d,r)
}
export const nmOutline=outline.map(NMtoSite)
export const nmRoom=room('Neiman Marcus',footprint(neiman(null),outline),point(side(0),0,-inset-2.02))
nmRoom.address='400 Stanford Shopping Center'
nmRoom.arrival=[...point(side(0),0,7.336),side(0).a-pi*.5]
// The centre well is open all the way up to the skylight. Adjacent
// narrow flights rise in opposite directions. Aisles wrap the well.
export const well={w:4.116,run:9.268,dx:1.982,width:1.176}
export const flights=[]
for(let from=0;from<2;from++)for(let s of [-1,1]){
 const {dx,width,run}=well
 const q=neiman(null,heights[from]).sub(s*dx,0,s===-1?0:pi)
 flights.push({q,from,to:from+1,width:width+.14,run})
}
