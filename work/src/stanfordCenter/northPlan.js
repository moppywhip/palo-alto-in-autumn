// The separate anchor across Arboretum. Axes follow the exposed back
// wall and the long display windows. All heights are full storey heights.
import {pi} from '../palette.js'
import {footprint,room,point,local,site,along} from '../stanfordMall/axis.js'
import {heights,well} from './nmPlan.js'

export const north=(b=null,y=.162)=>site(b,y).sub(-598.62,195.194,-.4684)
export const shopPoint=(x,z)=>local(...point(north(),x,z))
export const toShop=p=>p.map(t=>shopPoint(...t))
export const floor=[
 [-52.83,21.064],[-28.976,44.918],[-28.976,48.857],[-1.749,48.857],
 [-1.749,33.711],[30.284,33.711],[58.51,5.485],[58.51,-23.469],
 [37.421,-44.558],[19.456,-44.558],[7.209,-32.311],[-52.83,-32.311]
]
// The third sales floor steps back from the clay-tile eaves, leaving
// two lower equipment courts in the west wing.
export const attic=[
 [-39.702,-2.381],[-20.87,-2.381],[-20.87,22.655],[34.794,22.655],
 [43.321,14.128],[43.321,-29.634],[27.41,-29.634],[27.41,-23.159],
 [8.353,-23.159],[8.353,-13.231],[-39.702,-13.231]
]
export const wall=(p,i,k=0)=>along(north(null,heights[k]),p[i],p[(i+1)%p.length])
export const entries=[
 {edge:4,width:23.482,x:.673,depth:1.5,label:'Orchard Lane'},
 {edge:5,width:28.08,x:5.094,depth:7.516,label:'Ebar'},
 {edge:7,width:29.1,x:0,depth:6.12,label:'Arboretum Road'},
 {edge:9,width:12.274,x:0,depth:3.926,label:'Pick up'},
 {edge:0,width:27.064,x:0,depth:6.176,label:'Garage'}
]
for(const e of entries){
 const f=wall(floor,e.edge)
 e.q=f.sub(e.x,0)
 e.span=3.222
}
const front=entries[0].q
export const northRoom=room('Nordstrom',footprint(north(),floor),point(front,0,-2.494))
northRoom.address='550 Stanford Shopping Center'
northRoom.arrival=[...point(front,0,4.568),front.a-pi/2]
export const court=(k=0)=>north(null,heights[k]).sub(9.392,-.535,pi/2)
export const flights=[]
for(let from=0;from<2;from++)for(let s of [-1,1]){
 const {dx,width,run}=well
 const q=court(from).sub(s*dx,0,s===-1?0:pi)
 flights.push({q,from,to:from+1,width:width+.14,run})
}
