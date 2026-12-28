// 400 University at Waverley. These two footprint strips meet under a
// living parapet. The footprint donor had a 43 to 54 cm fissure between
// the wings on a single parcel, although the raised roof edge is continuous.
import {Frame} from './mesh.js'
import {pi} from './palette.js'
export const west=352.784,join=373.498,east=388.937
export const front=11.43,tail=37.21,step=33.244
export const nearWidth=join-west,width=east-join,depth=tail-front
export const university=b=>new Frame(b,join,front,pi)
export const onward=b=>new Frame(b,east,front,pi)
export const waverley=b=>new Frame(b,west,front,pi/2)
export const rear=b=>new Frame(b,west,tail,0)
export const returnWall=b=>new Frame(b,join,tail,-pi/2)
export const eastRear=b=>new Frame(b,join,step,0)
export const nearH=7.225,eastH=7.404
export const hedge=[
 // Frame, x, z, length, width, height, foliage
 [waverley,4.48,.461,7.072,.719,.826,0x71803b],
 [waverley,20.958,.468,9.151,.724,1.018,0x465728],
 [university,18.652,.416,3.519,.591,.613,0x597330],
 [rear,2.463,.401,4.191,.623,.696,0x617532],
 [rear,15.021,.462,4.881,.694,.803,0x495e30]
]
export function survey400(data){
 const near=data.b.find(r=>r[0]===59695),far=data.b.find(r=>r[0]===59696)
 if(near){
  near[2]=nearH
  near[4]=[join,front,west,front,west,tail,join,tail]
 }
 if(far){
  far[2]=eastH
  far[4]=[east,step,east,front,join,front,join,step]
 }
}
export function bankNav(g){
 for(let [f,x,z,w,d] of hedge)g.rect(f(),x,z,w,d,.038)
}
