// The two sections of pavement meet at the school warning pole.
import {M} from './palette.js'
import {ash,apron} from './calAshPlan.js'

const a=ash(null),p=apron(),q=apron(),ground=0xc4bcaf
p.put(a,[-294.141,-212.165,-263.426,-212.021,-263.406,-209.894,
 -294.095,-210.199],.155,ground,M.CONCRETE)
q.put(a,[-263.417,-212.17,-238.623,-212.724,-237.997,-210.552,
 -239.074,-209.687,-263.375,-209.898],.156,0xc6bda9,M.CONCRETE)
q.put(a,[-263.338,-226.475,-260.072,-226.574,-260.043,-211.298,
 -263.343,-211.29],.161,0xaeaaa0,M.CONCRETE)
p.slab(-279.118,-269.481,-228.451,-225.738,0xb9ac99,M.CONCRETE,.151)
for(let [x,z,w,d]of [[-287.226,-208.413,4.85,.883],[-274.735,-208.338,1.598,1.091]])
 p.slab(x-w/2,x+w/2,z-d/2,z+d/2,0x967f62,M.SOIL,.142)
for(let [x,z]of [[-241.411,-208.046],[-249.592,-208.117],[-257.071,-208.162]])
 q.slab(x-2.127,x+1.926,z-.493,z+.391,0x969751,M.GRASS,.143)
export const schoolWalk=p,cornerWalk=q
