// Building C sits under two shallow roof pitches. Garden Walk is
// along z=0 and the glass returns around the doorway at 10B.
import {pi,sin,cos,atan2,hypot} from '../palette.js'
import {site,point,local,range} from './axis.js'
import {suite} from './lease.js'
export const R=-.00954
export const garden=(b,y=.162)=>site(b,y).sub(-43.917,-6.235,R)
export const cpC=(x,z)=>local(...point(garden(null),x,z))
export const W=46.729,west=(68-6.235)/cos(R),east=(68-6.235+W*sin(R))/cos(R)
export const H=7.331,carriage=7.768
export const camino=(b,y=.162)=>garden(b,y).sub(W,0,-pi/2)
export const corner=[38.986,1.844],edge=[W,-5.604]
export const cut=atan2(edge[1]-corner[1],W-corner[0])
export const span=hypot(edge[1]-corner[1],W-corner[0])
export const A=15.249,B=27.367,F=34.574,C=20.992,G=24.064
export const front=[[0,0],[C,0],[G,2.49],[28.787,2.49],[29.366,1.844],corner,edge]
export const south=[...front,[W,-east],[0,-west]]
export const U=[6.451,13.269,18.827,26.459,30.912,38.191,49.252,east]
export const running=suite('On','6A',garden,0,0,0,A,30.961,7.426,2.628,2.394)
export const arcShop=suite('Arc’teryx',9,garden,A,0,0,B-A,30.515,3.084,2.233,2.298,-1.457,
 [[0,0],[C-A,0],[G-A,2.49],[B-A,2.49],[B-A,-30.515],[0,-30.515]])
export const breitling=suite('Breitling','10A',garden,B,1.844,0,F-B,8.198,3.772,1.941,2.296)
const uv=(x,z)=>[(x-corner[0])*cos(cut)+(z-corner[1])*sin(cut),(z-corner[1])*cos(cut)-(x-corner[0])*sin(cut)]
export const occFoot=[corner,edge,[W,-U[0]],[F,-U[0]],[F,1.844]]
export const occitane=suite("L’Occitane en Provence",'10B',garden,...corner,cut,span,7.942,4.398,2.061,2.372,-1.47,occFoot.map(p=>uv(...p)))
function lane(i,name,no,d,entry,width=2.036,reach=2.522,p=null){
 return suite(name,no,camino,U[i],0,0,U[i+1]-U[i],d,entry,width,reach,-1.389,p)
}
export const outer=lane(0,'Outerknown',11,18.912,3.202)
export const bacio=lane(1,'Bacio di Latte','11A',18.953,2.812,1.951)
export const cycle=lane(2,'SoulCycle',12,19.068,3.718)
export const berry=lane(3,'Pinkberry',14,12.381,1.906,1.776,2.542)
export const chipotle=lane(4,'Chipotle Mexican Grill','15A',21.371,3.579,2.192)
export const far=U[6],m=U[7]-far
// The rear of Urban Outfitters turns around the old central service
// riser and the short corridor at 16B. Keep the light volume off it.
export const uoFoot=[[0,0],[m,0],[west-far,-W],[31.917-far,-W],[31.917-far,-34.567],[37.077-far,-34.567],[37.077-far,-22.772],[-.022,-22.772]]
export const urban=lane(6,'Urban Outfitters',18,W,6.136,2.724,2.719,uoFoot)
export const firstRow=[running,arcShop,breitling,occitane]
export const caminoRow=[outer,bacio,cycle,berry,chipotle,urban]
