// @ts-check
/** @import {Vector} from '../types/geometry.js' */
// Rig dimensions in metres, before the individual animal's scale.
// Rest axes match the human skeleton (+x nose, +z right). The upper
// joint of the hind leg sits just forward of the base of the tail.
const breeds=[
 // shoulder, hip height, hip x, shoulder x, flank radius, neck reach, fore z
 [.48,.463,-.266,.23,.156,.204,.084],  // golden retriever
 [.472,.441,-.254,.218,.151,.179,.086], // black Labrador
 [.426,.411,-.247,.204,.139,.168,.077], // tricolor shepherd
 [.219,.224,-.218,.188,.125,.137,.069]  // red corgi
]
export const leadKey=118
export const companions=[114,115,116,117,leadKey]
export const handlerKey=119
export const handlers=[handlerKey,handlerKey+1,handlerKey+2,handlerKey+3]
export const garments=[23,27,31,28]
export const rigs=breeds.map(([y,h,H,S,r,n,z],i)=>{
 const size=[1,.975,.879,.773][i],low=i===3
 const paws=[S+.011,H-.055]
 /** @type {Vector} */
 const rest=[S+.023,y+.018,0]
 /** @type {Vector} */
 const crown=[rest[0]+n*.81,rest[1]+n*.777,0]
 /** @type {Vector} */
 const tail=[H-r*.736,h+r*.51,0]
 return /** @type {const} */ ({y,h,H,S,r,n,z,size,low,paws,rest,crown,tail,
  nose:[crown[0]+size*.214,crown[1]+size*.015,0],
  clip:[rest[0]-.017*size,rest[1]+.184*size,0],
  mid:[tail[0]-.174*size,tail[1]-.066*size,0],
  front:[[S,y],[S-.073*size,y*.63],[paws[0],size*.057]],
  back:[[H,h],[H+.064*size,h*.646],[H-.074*size,h*(low?.433:.32)],[paws[1],size*.057]]})
})
