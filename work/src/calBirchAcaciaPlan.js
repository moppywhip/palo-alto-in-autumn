// Acacia, 231 Grant. Ash-frame outline traced from the four arms of
// the finished structure. The tall public entrance faces Grant.
import {bounds,inside} from './mesh.js'
import {ring} from './willowApproachCraft.js'
import {cal} from './calBirchPlan.js'
export const plaza=.149,ledge=4.642,pitch=3.476,roof=15.243,top=16.757
export const facade=0xddd6cc,ivory=0xe8dfcf,mauve=0xaa7185,windowTrim=0x343638,cedar=0xa46543,bronze=0x4c3c35
export const west=142.1,W=177.23,E=192.32,east=219.48,north=212.82,south=212.93
export const shape=[
 128.57,219.45,128.57,253.62,149.36,253.62,149.36,226.43,159.31,226.43,
 159.31,249.06,180.93,249.06,180.93,228.24,186.44,228.24,186.44,249.06,
 208.22,249.06,208.22,226.42,213.78,226.42,213.78,253.72,235.12,253.72,
 235.12,219.59,224.88,219.59,224.88,220.34,east,220.34,east,south,E,south,
 E,215.4,187.27,215.4,187.27,221.37,W,221.37,W,north,west,north,
 west,220.29,138.36,220.29,138.36,219.45]
// Clip the two terraces to the back of the rounded city curbs. The
// long rectangle behind the wings is outside the playable street.
export const walk=[124.868,214.412,125.307,212.643,126.337,211.262,128.336,209.912,
 232.919,209.938,234.449,210.831,235.318,213.039,235.21,253.952,124.923,253.952]
const loop=ring(cal(null),walk)
export const extent=bounds(loop)
export const grade=(x,z)=>inside(x,z,loop)?plaza:null
// Positions also surveyed in geo/calBirchTrees.json. Allow passage
// between each pair of curb beds and keep the corner palm in its island.
export const trees=[[143.87,210.74],[151.95,210.83],[160.77,210.76],[169.05,210.81],
 [191.1,210.93],[198.58,210.94],[207.33,210.99],[218.5,211.02],[227.68,211.09]]
