// Seven 4.4 m bays on White Plaza. The frame origin is the centre of
// the glass line. Local +z looks out toward the Claw. Measurements are
// registered to the arches in w232805686-stanford-bookstore.
import {Frame} from '../mesh.js'
import {abs,pi,smooth,mix} from '../palette.js'
import {point,room,footprint,range} from '../stanfordMall/axis.js'
import {connected} from '../campusBoundary.js'

export const bookName='Stanford Bookstore'
export const base=11.23,rise=3.56,levels=[base,base+rise]
export const book=(b=null,k=0)=>new Frame(b,-2066.196,933.353,pi-.40916,levels[k])
export const door=8.8,doorSpan=2.35,half=22.95,end=27.616
export const wing=17.89,edge=5.784,rear=22.007
export const hub=-13.508,alcove=6.741,back=24.034
export const flight={leg:3.974,edge:1.31}
export const mouth=flight.edge+flight.leg,railEnd=hub-mouth
export const well=12.393,lip=8.809
const store=book(),loft=book(null,1)
export const flights=[-1,1].map(side=>({
 q:store.sub(0,hub),from:0,to:1,tee:{...flight,side},width:flight.edge*2,
 run:flight.leg*2+pi*flight.edge*.5,head:1.712,foot:1.477
}))
export const bookRoom=room(bookName,footprint(store,range(-half,-end,half,0)),point(store,door,-1.377),base)
export const cafeFloor=room(bookName,footprint(loft,[
 [-wing,-rear],[-alcove,-rear],[-alcove,-back],[alcove,-back],
 [alcove,-rear],[wing,-rear],[wing,-edge],[-wing,-edge]
]),point(loft,0,railEnd-1.7),levels[1])
bookRoom.address='519 Lasuen Mall'
bookRoom.arrival=[...point(store,door,3.253),store.a-pi/2]
export const campusRooms=connected?[bookRoom]:[]
export function onBookSite(x,z){
 if(!connected||x< -2092||x> -2025||z<918||z>976)return false
 const dx=x-store.x,dz=z-store.z
 const u=abs(dx*store.u+dz*store.v),v=dz*store.u-dx*store.v
 return v<8.531&&v> -end-.19&&u<(v<.105?half+.19:15.633)
}
export function bookstoreFloor(x,z){
 const v=(z-store.z)*store.u-(x-store.x)*store.v
 if(v<=5.571)return base
 // Five 530 mm treads, including the top pavement. At the foot
 // the plaza falls toward the east, making the last step higher.
 // Blend onto the actual grade across the bottom nosing. A frozen
 // height here would leave a colliding lip on the east approach.
 const y=base-Math.min(.594,(v-5.571)*.277)
 if(v<7.704)return y
 const apron=globalThis.stanfordGrade?.(x,z,10.39)??10.39
 return mix(y,apron,smooth(7.704,8.404,v))
}
export const bookExits=connected?[-door,door].map(x=>{
 const apron=point(store,x,8.298)
 const [u,v,w,h,i,j]=room(bookName,footprint(store,range(-half,-end,half,8.789)),apron,base).grid
 return {grid:[u,v,w,h,j*w+i],join:point(store,x,9.448),id:bookName+' '+x}
}):[]
export const bookSide=(x,z)=>bookExits[+((x-store.x)*store.u+(z-store.z)*store.v>=0)]
export function place(plan,f,radius,draw,settings){
 plan.blocks.push([f.x,f.z,(b,params,l)=>draw(new Frame(b,f.x,f.z,f.a,f.y),params,l),settings,radius])
}
export function wall(plan,q,a,b,x,z,r=.059){
 const [p,t]=point(q,a,b),[P,T]=point(q,x,z)
 plan.nav.push(g=>g.wall(p,t,P,T,r))
}
export function solid(plan,f,w,d,r=.035){
 plan.nav.push(g=>g.rect(f,0,0,w,d,r))
}
