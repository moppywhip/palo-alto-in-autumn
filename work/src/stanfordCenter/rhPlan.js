// Dimensions from A-RH7 through A-RH11 in the approved plans. Face the
// two courtyards down the long gallery with the kitchen to the east.
import {pi} from '../palette.js'
import {point,footprint,room,site,local} from '../stanfordMall/axis.js'
import {edge} from './leases.js'

export const origin=[-49.009,-176.627]
export const rise=16.5*.3048,levels=[.162,.162+rise,.162+rise*2]
export const span=133*.3048,half=70*.3048,gate=5.846,recess=6.562
export const galleryFrame=(batch,y=.162)=>site(batch,y).sub(...origin)
const q=galleryFrame(null)
const p=[[0,half],[span,half],[span,-half],[0,-half],[0,-gate],[recess,-gate],[recess,gate],[0,gate]]
const path=p.map(a=>local(...point(q,...a)))
const name='RH Palo Alto'
const r=room(name,footprint(q,p),point(q,recess+1.924,0))
r.address='180 El Camino Real'
r.arrival=[...point(q,recess-3.525,0),q.a]
export const gallery={q,r,p,path,main:5,name,entry:gate,width:2.684,frame:galleryFrame,w:span}
export const across=edge(q,p,1)
export const entry=edge(q,p,5)
// A paired staircase has two outside starts per level. They meet
// above the passage through the gallery, returning in one wide run.
export const stairX=24.484
export const leg=2.749,throat=1.482,turn=4.086,rail=5.828
export const radius=(rail-turn)/2
export const stairD=leg+radius*2
export const flights=[]
for(let from=0;from<2;from++)for(let side of [-1,1]){
 const frame=galleryFrame(null,levels[from]).sub(stairX,0)
 flights.push({q:frame,from,to:from+1,foot:1.405,head:1.785,width:radius*2,
  fork:{leg,radius,side,throat,turn},run:leg*2+turn-throat+pi*radius})
}
