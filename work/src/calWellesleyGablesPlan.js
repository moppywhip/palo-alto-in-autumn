// Roof fitting uses local x increasing away from Wellesley and local z
// increasing towards the park. Only the house axes turn with the ridges.
// The driveway apron and the south boundary stay in the Ash street frame.
import {M,pi} from './palette.js'
import {scales} from './mesh.js'
import {ash} from './calAshPlan.js'
import {pavement} from './willowApproachCraft.js'

export const main=f=>f.sub(-490,-133,.009)
export const lowFront=-.864,highFront=.783,highBack=8.086,lowBack=17.229
export const peak=8.853,northEave=-5.121,southEave=5.171,offset=2.172
export const leanFront=-.819,leanRear=17.336,rearJoin=7.548
export const pavementBase=pavement()
export const entry=(q,x,z)=>q.sub(x,z,pi/2)
export const shell=0xe4dfd6,trim=0xf2ece1,red=0x652a29,brown=0x4a3530,
 shingles=0x5b5550,soffit=0xccbaa2,stone=0x94826c,black=0x363029
export const slab=(p,y,c,m,b=.036)=>pavementBase.put(ash(null),p,y,c,m,b)

// A gable is a trapezoid, so default rectangle UVs would make each
// clapboard turn upward at the join between the two triangles.
export function boards(f,a,b,c,d){
 const scale=scales[M.CLAP]
 const uv=p=>[Math.hypot(p[0]-a[0],p[2]-a[2])/scale,p[1]/scale]
 const tri=(x,y,z)=>f.b.tri(x,y,z,shell,M.CLAP,null,[...uv(x),...uv(y),...uv(z)])
 tri(a,b,c)
 if(d)tri(a,c,d)
}
