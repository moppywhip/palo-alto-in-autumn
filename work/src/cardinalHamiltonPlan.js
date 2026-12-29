// The Hamilton wing of the Cardinal. Qualia occupies the old dining
// room bay. The optician is in the thinner span next to reception.
import {pi} from './palette.js'

import {cardShop,shopWalls,corner,south,north,west,axis,hallWidth,hallEnd,hotelOutline} from './cardinalPlan.js'

const Q=7.688,B=west+Q,C=axis-hallWidth*.5-.827
export const qualia=cardShop('Qualia Contemporary Art',west+Q/2,south,0,Q,22.127,0,.634,1.571,[43,110,70,203,35,197],0x613d29)
export const lee=cardShop('Lee Optometrics',(B+C)*.5,south,0,C-B,hallEnd-.077,-1.973,1.005,1.297,[50.875,121,54,114,10,109],0x69482d,-1,2.327)
export const hamiltonWing=[qualia,lee]
export const gallerySplit=9.34,secondOpening=17.542
export const qualiaTracks=[2.034,5.611,8.114,11.477,15.437,19.324]
export const lensTracks=[1.528,3.232,5.216,7.414,9.721]
for(let d of qualiaTracks)for(let s of [-1,1]){
 qualia.lamp(s*2.356,d,3.437,4.409,1.337,0xfffbf4)
 qualia.lamp(s*3.266,d,2.75,2.797,.806,0xfff2e7)
}
for(let d of lensTracks)for(let s of [-1,1])lee.lamp(s*1.566,d,2.984,3.377,1.148,0xffe7bf)
lee.lamp(.066,1.771,2.121,1.956,.411,0xffebd4)
lee.lamp(-.344,5.638,1.775,2.537,.657,0xffe5b6)

export function hamiltonFoot(g){
 const {left}=hotelOutline
 g.poly([west,north,59.861,north,59.861,south-25.874,left,south-25.874,
   left,south-hallEnd,B,south-hallEnd,B,south-qualia.depth,west,south-qualia.depth],.076)
 g.wall(west,south,west,south-qualia.depth,.115)
 g.wall(B,south,B,south-qualia.depth,.111)
 g.wall(C,south,C,south-hallEnd,.111)
 g.wall(B,south-lee.depth,C,south-lee.depth,.093)
 g.rect(corner(null),C-axis+.414,-hallEnd*.5,.828,hallEnd,.025)
 for(let t of hamiltonWing)shopWalls(t,g)
 const f=qualia.frame(null)
 const box=(x,d,w,D)=>g.rect(f,x,-d,w,D,.031)
 for(let s of [-1,1]){
  box(s*2.421,gallerySplit,2.861,.226)
  box(s*2.827,secondOpening,2.15,.186)
  box(s*2.352,.514,2.892,.93)
 }
 box(-2.394,4.36,1.636,2.541)
 box(1.026,13.776,.796,2.151)
 box(-2.981,19.81,1.659,2.351)
 const p=lee.frame(null)
 const rect=(x,d,w,D)=>g.rect(p,x,-d,w,D,.031)
 for(let s of [-1,1])rect(2.527*s,2.976,.496,.505)
 rect(.723,.663,4.072,1.044)
 rect(1.049,1.826,2.664,1.385)
 rect(-2.463,5.827,.737,5.911)
 rect(2.438,5.813,.784,6.232)
 rect(-.071,5.71,1.028,2.746)
 rect(.692,5.716,.571,.722)
 rect(-.266,10.077,5.176,2.297)
}
export function hamiltonGuests(at){
 const f=qualia.frame(null)
 at(f,-2.843,-4.432,.384,2,27)
 at(f,2.093,-6.866,-.142,4,34)
 at(f,-2.453,-13.048,3.15,4,22)
 const p=lee.frame(null)
 at(p,.731,-5.708,pi,0,33)
 at(p,-.634,-9.893,1.45,1,32)
}
