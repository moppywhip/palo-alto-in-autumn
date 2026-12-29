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

const row=(x,X,Z)=>[[x,-9.144],[X,-9.144],[X,Z],[x,Z]].map(p=>inM(...p))
export const loro=boutique('Loro Piana','367A',row(25.143,37.562,-36.846),7.894,2.087,7.626,-2.235)
// Keep the initial camera clear of the tree behind the offset door.
loro.r.arrival=[...point(loro.q,6.477,8.855),loro.q.a-1.412]
export const brunello=boutique('Brunello Cucinelli','359A',row(37.562,49.951,-35.625),6.147,2.324,7.457,-1.873)
export const firstM=[loro,brunello]

const corner=[-267.65,11.103]
const clarion=[-267.65,-13.38]
export const sephora=boutique('Sephora at Stanford','355',[
 inM(49.951,-9.144),inM(55.855,-9.144),corner,clarion,[-275.01,-13.38],
 [-275.01,-12.012],[-281.971,-12.012],[-283.189,-10.77],[-284.569,-12.15],
 [-287.649,-9],inM(58.25,-52.176),inM(49.951,-52.176)
],4.256,1.923,5.149,-1.931)
export const lv=boutique('Louis Vuitton','353',[
 corner,[-263.68,11.103],[-263.68,13.22],[-252.02,13.22],[-252.02,-13.38],
 [-257.75,-13.38],[-257.75,-12.35],[-259.03,-12.35],[-259.03,-13.38],clarion
],1.973,2.382,6.436,-2.287)
firstM.push(sephora,lv)
