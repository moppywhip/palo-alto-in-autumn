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

// The space labelled vacant on the Ralph Lauren plan has become the
// B&O flagship. Both shops share the back of the forward display bay.
// Along this facade positive x in each room points toward Ralph Lauren.
const inside=points=>points.map(p=>inM(...p))
export const sound=boutique('Bang & Olufsen','383B',inside([
 [14.971,-52.893],[.791,-52.893],[.791,-38.777],[10.111,-38.777],
 [10.111,-31.333],[22.521,-31.333],[22.521,-32.256],[23.433,-32.256],
 [23.433,-36.221],[17.987,-36.221],[17.987,-45.164],[14.971,-45.164]
]),6.602,2.247,4.453,-1.657)
export const blowout=boutique('Drybar','385A',inside([
 [37.562,-52.176],[25.143,-52.176],[25.143,-40.561],[30.482,-40.561],
 [30.482,-39.311],[32.476,-39.311],[32.476,-38.002],[37.562,-38.002]
]),6.669,1.86,4.812,-1.676)
export const motors=boutique('Tesla','359B',inside([
 [49.951,-52.176],[37.562,-52.176],[37.562,-38.002],[39.223,-38.002],
 [39.223,-35.625],[49.951,-35.625]
]),6.183,10.75,4.843,-1.423)
export const cakes=boutique('Sprinkles','393',[
 inM(69.802,-52.176),inM(58.25,-52.176),[-287.649,-9],[-282.067,-14.666],[-282.067,-19.395]
],9.879,1.753,3.832,-1.196)
// Both grocers look toward Street Market Plaza on the other side of the
// mitre. The canopies step around the corner of the outdoor display.
export const schaub=boutique('Schaub’s Meat, Fish & Poultry','395',[
 [-271.037,-35.996],[-285.645,-35.996],inM(69.802,-52.176),
 [-282.067,-19.395],[-282.067,-14.666],[-278.292,-14.666],[-278.292,-17.276],[-271.037,-17.276]
],6.2,2.443,5.429,-1.724)
export const farmers=boutique('Sigona’s Farmers Market','399',[
 [-252.018,-35.996],[-271.037,-35.996],[-271.037,-17.276],[-270.841,-17.276],
 [-270.841,-14.666],[-256.331,-14.666],[-256.331,-19.838],[-252.018,-19.838]
],7.182,2.92,5.946,-1.626)
export const mShops=[sound,blowout,motors,cakes,schaub,farmers]
