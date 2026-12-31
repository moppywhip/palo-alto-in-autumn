// Crossarms on Lincoln, Emerson and Ramona. Spans have two independent ends
// in the survey frame so the sag follows each change in elevation.
// Service loops, fittings and attachments are illustrated estimates.
import {pi,hypot} from './palette.js'
import {fittings,post,sag,tips} from './lineHardware.js'
import {bryantLines} from './bryantLines.js'

const wire=0x494338,sheath=0x28241f
// x, z, highest arm, join type (double, junction, terminal), secondary height
const lincoln=[
 [-119.326,837.175,12.786,2,9.164],[-92.81,837.345,13.182,1,9.71],
 [-52.887,837.394,12.841,0,9.276],[-27.481,837.176,13.136,1,9.292],
 [-6.478,833.689,12.684,1,9.175],[5.837,834.633,16.03,3,10.721],[46.947,837.382,11.478,2,9.674],
 [92.342,837.661,13.209,4,11.756],[131.068,837.521,13.025,2,10.901],
 [179.236,837.651,14.757,2,10.046]
]
const emerson=[
 [5.654,749.161,13.092,1,8.865],[5.946,797.753,14.493,1,9.371],
 [5.837,834.633,14.679,-1,8.967],[5.772,883.59,16.951,1,10.306],
 [5.751,940.459,12.933,2,8.776],[6.12,972.742,13.153,1,8.947]
]
// The east verge is interrupted at Lincoln. Both runs turn onto one
// post with a projecting top crossarm. Its centre is well out over
// the road, displaced from the foot of the shared pole.
const ramona=[
 [89.968,773.962,12.93,1,9.611],[89.953,811.241,12.729,3,9.629],
 [92.342,837.661,14.168,-2,10.632],[89.843,866.512,15.64,2,11.302],
 [90.519,890.711,11.722,5,9.919]
]
export const postLines=[[lincoln,0],[emerson,pi/2],[ramona,pi/2]]

function span(b,[A,B,a],l){
 const f=fittings(b,A,a),g=fittings(b,B,a)
 const length=hypot(B[0]-A[0],B[1]-A[1])
 function hang(z,h,k,width,dip,paint){sag(b,f.p(0,h,z),g.p(0,k,z),width,length*dip,paint,l)}
 if(B[3]!==5){
  for(let z of tips)hang(z,A[2]+.322,B[2]+.322,.015,.0154,wire)
  for(let z of [-1.117,1.128])hang(z,A[4]+.315,B[4]+.315,.013,.0167,wire)
 }else{
  // Past the terminal arm there is just a narrow bundle above the verge.
  for(let dir of [-1,1])hang(dir*.241,A[4],B[4],.017,.0211,wire)
 }
 for(let side of [-1,1]){
  hang(.241*side,A[4]-2.37,B[4]-2.37,.022,.0219,sheath)
  if(l)hang(.211*side,A[4]-2.49,B[4]-2.49,.012,.0243,0x474339)
 }
}
export function neighborhoodLines(nav,insert,lights){
 lights.add(92.897,841.05,11.37,.759)
 for(const [run,a] of postLines){
  let last
  for(let row of run){
   let [x,z,h,kind]=row
   if(kind>=0)nav.disc(x,z,.221)
   insert(x,z,post,[row,a],h)
   if(last){
    const len=hypot(x-last[0],z-last[1])
    insert((last[0]+x)*.5,(last[1]+z)*.5,span,[last,row,a],len*.5+3)
   }
   last=row
  }
 }
 if(nav.city?.oldPaloAlto)bryantLines(nav,insert,lights)
}
