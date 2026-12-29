import {pi} from '../palette.js'
import {point,local} from '../stanfordMall/axis.js'
import {appleFrame,boutique} from './leases.js'

// The skew at the southwest corner accommodates two separate shop
// entrances. Set this wing out square to the long Arboretum frontage.
const A=appleFrame(null)
export const inM=(x,z)=>local(...point(A,x,z))
export const rPanel=A.sub(.791,-52.893,pi)
export const rl=(x,z)=>local(...point(rPanel,x,z))
const west=[
 [0,0],[12.864,0],[19.534,-6.663],[19.534,-10.972],[9.708,-10.972],
 [9.708,-20.466],[4.324,-20.466],[4.324,-21.56],[-9.32,-21.56],[-9.32,-14.116],[0,-14.116]
]
export const ralph=boutique('Ralph Lauren','383A',west.map(p=>rl(...p)),4.689,2.377,5.81,-2.042,1)
export const coffee=boutique('Ralph’s Coffee','383A',[
 [19.534,-10.972],[19.534,-21.56],[4.324,-21.56],[4.324,-20.466],[9.708,-20.466],[9.708,-10.972]
].map(p=>rl(...p)),3.367,2.043,4.752)
export const rOutline=[[0,0],[12.864,0],[19.534,-6.663],[19.534,-21.56],[-9.32,-21.56],[-9.32,-14.116],[0,-14.116]]
export const rShops=[ralph,coffee]
