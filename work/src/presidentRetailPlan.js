// President Barber Shop. Positive x runs west toward the entrance of
// the hotel. The pencil line on the survey is the face of the plaster,
// so all the door hardware sits behind it in the reveal.
import {Frame} from './mesh.js'
import {pi} from './palette.js'
import {swing} from './doors.js'

const x=486.4,z=11.527,y=.162
export const barber={
 name:'President Barber Shop',x,z,y,a:pi,half:2.204,depth:8.428,ceiling:3.378,
 grid:[483.647,9.608,46,89,10,2],
 contains:(u,v)=>Math.abs(u-x)<2.143&&v>z+.157&&v<z+8.41,
 lights:[]
}
export const width490=1.129,height490=2.233,entryX=1.503
export const atBarber=b=>new Frame(b,x,z,pi,y)
export const at490=b=>atBarber(b).sub(entryX,-.177)
export const cuttingD=[1.847,4.037,6.466]
export const waitingD=[3.024,3.927,5.809,6.714]
export const stripD=[1.215,3.152,5.112,7.101]
export const barberAt=[-.139,-4.491,2.497]
export function barberSeats(b,seat){
 const q=atBarber(b)
 for(let [j,d]of cuttingD.entries()){
  const a=[1.143,1.611,1.907][j]
  seat(q.sub(-.748,-d,a),j===1?49:0,true)
 }
 for(let [j,d]of waitingD.entries()){
  seat(q.sub(1.671,-d,pi/2),j===1?24:j===3?20:0,false)
 }
}
export function barberGuests(at){
 barberSeats(null,(q,k,high)=>{
  if(k)at(high?q.sub(0,0,0,.119):q,0,0,pi/2,0,k,1)
 })
 at(atBarber(null),...barberAt,2,44,1)
}
export function barberWalls(g){
 const f=atBarber(null)
 const rect=(u,d,w,h,r=.019)=>g.rect(f,u,-d,w,h,r)
 // The display sill doubles as the stand for the model cars.
 rect(-.653,.352,3.145,.694)
 rect(2.198,4.249,.263,8.512)
 rect(-2.186,4.236,.24,8.49)
 rect(-1.812,4.178,.677,7.438)
 rect(2.026,4.694,.205,7.274)
 rect(1.677,4.841,.721,.805)
 rect(-.78,8.068,2.042,.784)
 rect(0,8.514,4.42,.318)
 swing(at490(null),0,g,width490,height490,0,0,1)
 barberSeats(null,(q,k,high)=>{
  if(high)g.rect(q,0,.171,.869,1.155,.02)
  else g.rect(q,0,-.053,.843,.835,.021)
 })
 g.rect(f,barberAt[0],barberAt[1],.387,.439,.025)
}

for(let d of stripD){
 for(let s of [-1,1]){
  const p=atBarber(null).p(s*.961,2.827,-d)
  barber.lights.push([...p,2.952,s<0?.661:.516,0xfff2de])
 }
}
