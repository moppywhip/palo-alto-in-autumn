// The Coronet flight climbs toward Sherman. A separate return along the
// upper balcony leaves the original grade available underneath.
import {bounds,inside} from './mesh.js'
import {cal} from './calBirchPlan.js'
import {ring,square} from './willowApproachCraft.js'
import {plan as galleries} from './stanfordMall/index.js'

const f=cal(null)
export const entrance=.158,landing=3.025
export const stair={x:-159.399,base:91.132,top:95.568,width:1.531,count:17}
export const walkway={end:58.985,turn:90.947,outer:97.46,wall:-156.481,post:-158.321,stairPost:-160.289}
const {end,turn,outer,wall,post,stairPost}=walkway
const outline=ring(f,[post,end,post,turn,stairPost,turn,stairPost,outer,wall,outer,wall,end])
const [x,z,X,Z]=bounds(outline)
const room={outline,contains:(x,z)=>inside(x,z,outline)}
const flight={
 q:f.sub(stair.x,(stair.top+stair.base)/2,Math.PI),
 width:stair.width,run:stair.top-stair.base,from:0,to:1,foot:1.267,head:1.164
}
export const coronetHall={x,z,X,Z,room,upper:room,heights:[entrance,landing],flights:[flight]}
export function registerCoronet(){
 if(!galleries.halls.includes(coronetHall))galleries.halls.push(coronetHall)
}
const [left,near,right,far]=bounds(ring(f,square(stair.x,stair.base,stair.width+.427,1.417)))
export const coronetApproach=(x,z)=>z>=near&&z<=far&&x>=left&&x<=right
