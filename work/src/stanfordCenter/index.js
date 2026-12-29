import {wood} from './canopy.js'
import {publicGround} from './public.js'

export function fitCenter(plan){
 publicGround(plan)
 for(const [x,z,k,h,r,d,sp,shape] of wood){
  plan.tree(x,z,k,h,r,d,sp)
  plan.trees.at(-1)[8]=[k,...shape]
 }
}
