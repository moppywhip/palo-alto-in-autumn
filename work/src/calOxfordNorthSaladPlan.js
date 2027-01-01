// The short frontage at 2051 follows El Camino. The interior walls,
// rear parking columns and sliding doors run parallel to Oxford.
// Local (0,0) is the northern corner of the public elevation.
import {M,pi} from './palette.js'
import {ash,apron} from './calAshPlan.js'
import {lot,row,tarmac} from './calYaleLots.js'

export const steel=0xb8b7ae,clad=0xacaeac,soot=0x47484b,storm=0x878b8d,
 silver=0xd5d4c9,edge=0x646665,milk=0xf3f1e9
export const oblique=pi/2+.2598
export const salon=f=>f.sub(-105.683,-357.126)
export const salad=q=>q.sub(0,0,oblique)
export const entry=[0,0,-.499,1.875,4.391,3.175,10.188,3.175,10.188,0]
// The kiosk and south stair share a party wall behind the counter.
export const retail=[-1.846,6.941,-3.748,14.097,1.908,14.097,
 1.908,12.239,7.391,12.239,7.391,8.419,3.719,8.419]
export const posts=[[12.821,9.971],[18.339,9.971],[18.339,.757]]
export const canopy=[0,0,-3.738,14.064,1.861,14.064,1.861,10.095,
 20.107,10.095,20.107,0]
export const penthouse=[2.604,1.312,.646,8.665,17.907,8.665,17.907,1.312]
export const light=[8.402,2.311]
export function saladPave(){
 const p=apron(),q=salon(ash(null))
 p.put(q,[0,0,-3.748,14.126,26.684,14.126,26.684,7.048,24.089,7.048,
  24.089,2.253,26.684,2.253,26.684,0],tarmac,0xb8b1a9,M.CONCRETE)
 p.put(q,[24.111,2.274,24.111,7.013,26.67,7.013,26.67,2.274],.164,0x695542,M.SOIL)
 return p
}
export const parking=lot(
 row(-94.139,-354.26,2.495,0,-pi/2,[[2,5],[0,12,true],0],5.082,false),
 row(-94.774,-345.7,2.909,0,pi/2,[[0,2],0],4.953,false),
 row(-82.455,-345.604,0,-2.483,0,[[8,10,true],[2,0]],5.116,false)
)
