// The public outdoor stair runs along Birch. Long flat landings break the
// three flights and open onto the decks. Keep the street and cars below
// these landings on their own collision layer.
import {bounds} from './mesh.js'
import {cal,local} from './calBirchPlan.js'
import {square,ring} from './willowApproachCraft.js'
import {plan as galleries} from './stanfordMall/index.js'

const f=cal(null)
export const slab=.157
export const decks=[slab,slab+3.5052,slab+6.7564,slab+10.0076]
export const stairX=100.852,width=2.884
export const runs=[
 [61.351,67.616,21],
 [70.754,76.565,20],
 [84.68,90.464,20]
]
export const hallWest=9.023,hallEast=102.561,hallTop=57.654,hallEnd=96.298
const outline=ring(f,square((hallWest+hallEast)/2,(hallTop+hallEnd)/2,hallEast-hallWest,hallEnd-hallTop))
const [x,z,X,Z]=bounds(outline)
const room={
 outline,
 contains(x,z){
  const [u,v]=local(x,z)
  return u>=hallWest&&u<=hallEast&&v>=hallTop&&v<=hallEnd
 }
}
export const flights=runs.map(([a,b],i)=>({
 q:f.sub(stairX,(a+b)*.5,Math.PI),width,run:b-a,
 from:i,to:i+1,foot:i===0?1.71:1.273,head:i===2?1.26:1.369
}))
// The north span is one continuous sloping aisle between successive
// floors. Its two ends let a walker loop back without using the stair.
export const slopeL=21.444,slopeR=78.026,aisleN=63.916,aisleS=71.344
export const aisle=(aisleN+aisleS)/2
export const ramps=runs.map((_,i)=>({
 q:f.sub((slopeL+slopeR)/2,aisle,Math.PI/2),width:aisleS-aisleN,
 run:slopeR-slopeL,from:i,to:i+1,foot:1.704,head:1.712
}))
export const shermanHall={x,z,X,Z,room,upper:room,heights:decks,flights:flights.concat(ramps)}
export function registerSherman(){
 // Register on building placement. The doorway compiler and live return
 // routes both read this same hall through the multi-storey planner.
 if(!galleries.halls.includes(shermanHall))galleries.halls.push(shermanHall)
}
const [l,t,r,b]=bounds(ring(f,square((slopeL+stairX)/2,67,stairX-slopeL+4,13)))
// Only ground-level entries to the two inclines need to test for a
// transition. The existing collision layer stays active underneath.
export const shermanApproach=(x,z)=>z>=t&&z<=b&&x>=l&&x<=r
